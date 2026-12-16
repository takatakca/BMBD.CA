/**
 * TEST ONLY — BMBD public surface snapshot on apex and www.
 * Unauthenticated GET requests only; never follows redirects or submits actions.
 * No secrets, login, orders, payments, POSTs or production writes.
 * Do not merge or deploy this test branch.
 */
import { describe, expect, it } from "vitest";

const hosts = ["bmbd.ca", "www.bmbd.ca"] as const;
const targets = [
  { path: "/healthz", accept: "application/json" },
  { path: "/", accept: "text/html" },
  { path: "/api/public/clover-menu", accept: "application/json" },
  { path: "/api/mobile/v1/catalog", accept: "application/json" },
  { path: "/terms", accept: "text/html" },
  { path: "/checkout", accept: "text/html" },
  { path: "/menu", accept: "text/html" },
  { path: "/order", accept: "text/html" },
] as const;

function safeError(error: unknown): string {
  if (!(error instanceof Error)) return "request-failed";
  const code = "code" in error && typeof error.code === "string" ? error.code : null;
  return code ? `${error.name}:${code}` : error.name;
}

function asObject(value: unknown): Record<string, unknown> | null {
  if (typeof value !== "object" || value === null || Array.isArray(value)) return null;
  return value as Record<string, unknown>;
}

function count(value: unknown): number | null {
  return Array.isArray(value) ? value.length : null;
}

function parseJsonObject(body: string): Record<string, unknown> | null {
  try {
    return asObject(JSON.parse(body) as unknown);
  } catch {
    return null;
  }
}

function htmlTitle(body: string): string | null {
  const lower = body.toLowerCase();
  const titleStart = lower.indexOf("<title");
  const titleOpenEnd = lower.indexOf(">", titleStart);
  const titleEnd = lower.indexOf("</title>", titleOpenEnd + 1);
  if (titleStart < 0 || titleOpenEnd < 0 || titleEnd < 0) return null;
  const title = body
    .slice(titleOpenEnd + 1, titleEnd)
    .replace(/<[^>]*>/g, " ")
    .replace(/&amp;/gi, "&")
    .split(" ")
    .filter(Boolean)
    .join(" ");
  return title.slice(0, 180) || null;
}

async function probe(host: (typeof hosts)[number], target: (typeof targets)[number]) {
  try {
    const response = await fetch(`https://${host}${target.path}`, {
      method: "GET",
      redirect: "manual",
      headers: {
        Accept: target.accept,
        "Cache-Control": "no-cache",
        "User-Agent": "BMBD-readonly-surface-audit/1.0",
      },
      signal: AbortSignal.timeout(15_000),
    });
    const body = await response.text();
    const base = {
      host,
      path: target.path,
      status: response.status,
      bytes: body.length,
      redirect: response.status >= 300 && response.status < 400,
    };

    if (target.path === "/healthz") {
      const data = parseJsonObject(body);
      return {
        ...base,
        serviceStatus: data?.["status"] ?? null,
        service: data?.["service"] ?? null,
        servedCommit: data?.["commit"] ?? null,
      };
    }

    if (target.path === "/api/public/clover-menu" || target.path === "/api/mobile/v1/catalog") {
      const data = parseJsonObject(body);
      if (target.path === "/api/public/clover-menu") {
        return {
          ...base,
          items: count(data?.["items"]),
          categories: count(data?.["categories"]),
          modifierGroups: count(data?.["modifierGroups"]),
          error: data?.["error"] ?? null,
        };
      }
      const catalog = asObject(data?.["catalog"]);
      const checkout = asObject(data?.["checkout"]);
      return {
        ...base,
        items: count(data?.["items"]) ?? count(catalog?.["items"]),
        categories: count(data?.["categories"]) ?? count(catalog?.["categories"]),
        checkout: {
          onlineOrdering: checkout?.["onlineOrdering"] ?? null,
          card: checkout?.["card"] ?? null,
          interac: checkout?.["interac"] ?? null,
        },
      };
    }

    return {
      ...base,
      title: htmlTitle(body),
      hasBmbdBrand: /Bin Molle (?:&|&amp;) Bin Dure/i.test(htmlTitle(body) ?? ""),
    };
  } catch (error: unknown) {
    return { host, path: target.path, error: safeError(error) };
  }
}

describe("BMBD public surfaces — GET-only apex/www snapshot", () => {
  it("records health, pages, Clover feed and mobile checkout flags without writes", async () => {
    const results = await Promise.all(
      hosts.flatMap((host) => targets.map((target) => probe(host, target))),
    );
    const blockers: string[] = [];
    const revisions = new Set<string>();
    for (const result of results) {
      const key = result.host + result.path;
      if (!("status" in result)) throw new Error(key + " did not respond");
      expect(result.redirect, key).toBe(false);
      expect(result.bytes, key).toBeGreaterThan(0);
      // A snapshot may document unavailable services. Never treat that as checkout readiness.
      if (result.status !== 200) {
        blockers.push(key + " HTTP " + result.status);
        continue;
      }
      if ("servedCommit" in result) {
        expect(result.service, key).toBe("bmbd");
        expect(result.serviceStatus, key).toBe("ok");
        expect(result.servedCommit, key).toMatch(/^[a-f0-9]{40}$/);
        revisions.add(String(result.servedCommit));
      } else if ("checkout" in result) {
        expect(result.items, key).toBeGreaterThan(0);
        for (const [name, enabled] of Object.entries(result.checkout)) {
          expect(typeof enabled, key + " " + name).toBe("boolean");
          if (!enabled) blockers.push(key + " " + name + " disabled");
        }
      } else if ("modifierGroups" in result) {
        expect(result.items, key).toBeGreaterThan(0);
      } else {
        expect(result.hasBmbdBrand, key).toBe(true);
      }
    }
    console.log(
      "BMBD_READONLY_SURFACE_SNAPSHOT " +
        JSON.stringify({ observedAt: new Date().toISOString(), method: "GET", blockers, results }),
    );
    expect(results).toHaveLength(hosts.length * targets.length);
    expect(revisions.size, "apex/www release mismatch or unavailable").toBe(1);
    for (const host of hosts) {
      expect(results.find((r) => r.host === host && r.path === "/healthz")).toMatchObject({
        status: 200,
      });
    }
    expect(blockers, "BMBD public readiness blockers").toEqual([]);
  }, 90_000);
});
