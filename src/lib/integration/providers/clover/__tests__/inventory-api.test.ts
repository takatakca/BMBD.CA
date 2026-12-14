import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  recentIntegrationEvents,
  resetIntegrationLogForTests,
} from "@/lib/integration/core/logging";
import { fetchLiveInventory, resetCloverCachesForTests } from "../api.server";

const now = 1_000_000;
const rows: Record<string, unknown[]> = {
  items: [
    {
      id: "item-1",
      name: "Gaufre",
      price: 1300,
      categories: { elements: [{ id: "desserts", name: "Desserts" }] },
      modifierGroups: { elements: [] },
    },
  ],
  modifier_groups: [],
  categories: [{ id: "desserts", name: "Desserts" }],
};

function json(status: number, body: unknown) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

function mockInventory(override?: (resource: string, offset: number) => Response | undefined) {
  const fetchMock = vi.fn(async (url: string, init?: RequestInit) => {
    expect(init?.method).toBe("GET");
    expect(init?.body).toBeUndefined();
    const parsed = new URL(url);
    const resource = parsed.pathname.split("/").at(-1)!;
    const offset = Number(parsed.searchParams.get("offset"));
    return override?.(resource, offset) ?? json(200, { elements: rows[resource] });
  });
  vi.stubGlobal("fetch", fetchMock);
  return fetchMock;
}

describe("Clover live inventory completeness and safe failure diagnostics", () => {
  beforeEach(() => {
    resetCloverCachesForTests();
    resetIntegrationLogForTests();
    vi.stubEnv("CLOVER_ENV", "sandbox");
    vi.stubEnv("CLOVER_MERCHANT_ID", "fixture-merchant");
    vi.stubEnv("CLOVER_API_TOKEN", "fixture-rest-value");
    vi.stubEnv("CLOVER_API_KEY", "");
    vi.spyOn(console, "info").mockImplementation(() => {});
  });

  afterEach(() => {
    resetCloverCachesForTests();
    resetIntegrationLogForTests();
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it("reads all three collections, permits an empty modifier collection and caches success", async () => {
    const fetchMock = mockInventory();
    const inventory = await fetchLiveInventory(now);
    expect(inventory?.items).toMatchObject([{ id: "item-1", price: 1300 }]);
    expect(inventory?.modifierGroups).toEqual([]);
    expect(fetchMock).toHaveBeenCalledTimes(3);
    expect(await fetchLiveInventory(now + 1)).toEqual(inventory);
    expect(fetchMock).toHaveBeenCalledTimes(3);
    expect(recentIntegrationEvents()).toEqual([]);
  });

  it.each([
    ["items", "missing_elements"],
    ["modifier_groups", "invalid_elements"],
    ["categories", "malformed_json"],
  ] as const)(
    "rejects %s with %s instead of caching a partial inventory",
    async (resource, kind) => {
      let broken = true;
      const fetchMock = mockInventory((path) => {
        if (path !== resource || !broken) return undefined;
        if (kind === "malformed_json") return new Response("not-json", { status: 200 });
        return json(200, kind === "missing_elements" ? {} : { elements: "invalid" });
      });

      expect(await fetchLiveInventory(now)).toBeNull();
      expect(recentIntegrationEvents()[0]?.eventType).toBe(
        `inventory_read_${resource}_invalid_payload_200`,
      );
      broken = false;
      expect((await fetchLiveInventory(now + 1))?.items).toHaveLength(1);
      expect(fetchMock).toHaveBeenCalledTimes(6);
    },
  );

  it("records an HTTP refusal without exposing body, credentials or merchant ID", async () => {
    mockInventory((resource) =>
      resource === "items"
        ? json(403, { message: "fixture-rest-value fixture-merchant private-response" })
        : undefined,
    );
    expect(await fetchLiveInventory(now)).toBeNull();
    const events = recentIntegrationEvents();
    expect(events).toHaveLength(1);
    expect(events[0]?.eventType).toBe("inventory_read_items_http_error_403");
    const logged = JSON.stringify(events);
    for (const value of ["fixture-rest-value", "fixture-merchant", "private-response"]) {
      expect(logged).not.toContain(value);
    }
    expect(await fetchLiveInventory(now + 1)).toBeNull();
    expect(recentIntegrationEvents()).toHaveLength(1);
  });

  it("reports missing configuration without sending any request", async () => {
    vi.stubEnv("CLOVER_API_TOKEN", "");
    const fetchMock = mockInventory();
    expect(await fetchLiveInventory(now)).toBeNull();
    expect(fetchMock).not.toHaveBeenCalled();
    expect(recentIntegrationEvents()[0]?.eventType).toBe("inventory_read_config_missing_config_0");
  });

  it("distinguishes network failure from HTTP refusal", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("private network detail")));
    expect(await fetchLiveInventory(now)).toBeNull();
    const events = recentIntegrationEvents();
    expect(events).toHaveLength(3);
    expect(events.map((event) => event.eventType)).toContain("inventory_read_items_no_response_0");
    expect(JSON.stringify(events)).not.toContain("private network detail");
  });

  it("rejects a full final page at the pagination limit", async () => {
    const fetchMock = mockInventory((resource, offset) =>
      resource === "items"
        ? json(200, {
            elements: Array.from({ length: 1000 }, (_, i) => ({ id: `item-${offset + i}` })),
          })
        : undefined,
    );
    expect(await fetchLiveInventory(now)).toBeNull();
    expect(fetchMock).toHaveBeenCalledTimes(12);
    expect(recentIntegrationEvents()[0]?.eventType).toBe(
      "inventory_read_items_pagination_limit_200",
    );
  });
});
