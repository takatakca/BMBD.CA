/**
 * Temporary, read-only production snapshot for BMBD operators.
 *
 * This is intentionally an observational test: external outages, missing DNS,
 * Clover 503 responses and unapproved legal pages are facts to report, not CI
 * excuses to trigger writes. Never submit orders, payments, logins or admin calls.
 *
 * TEST-ONLY PR. Do not merge or deploy this file into production.
 */
import { resolve4 } from "node:dns/promises";
import { describe, expect, it } from "vitest";

const endpoints = [
  { name: "bmbd-apex-health", url: "https://bmbd.ca/healthz", kind: "health" },
  { name: "bmbd-www-health", url: "https://www.bmbd.ca/healthz", kind: "health" },
  {
    name: "place-afrique-alias-health",
    url: "https://placeafrique.on2go.ca/healthz",
    kind: "health",
  },
  { name: "bmbd-live-clover-menu", url: "https://bmbd.ca/api/public/clover-menu", kind: "clover" },
  { name: "bmbd-mobile-catalog", url: "https://bmbd.ca/api/mobile/v1/catalog", kind: "catalog" },
  { name: "bmbd-terms", url: "https://bmbd.ca/terms", kind: "terms" },
  { name: "place-afrique-menu", url: "https://placeafrique.on2go.ca/menu", kind: "brand-page" },
  { name: "po-poulet-home", url: "https://popoulet.on2go.ca/", kind: "brand-page" },
] as const;

const dnsNames = [
  "bmbd.ca",
  "www.bmbd.ca",
  "placeafrique.ca",
  "www.placeafrique.ca",
  "boloncafe.ca",
  "nutritionshake.ca",
  "dejeunermontreal.ca",
  "pitalibanais.ca",
  "mythosgo.ca",
  "pizzaalgerie.ca",
  "pouletexpress.ca",
] as const;

function object(value: unknown): Record<string, unknown> | null {
  return typeof value === "object" && value !== null && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : null;
}

function arrayLength(value: unknown): number | null {
  return Array.isArray(value) ? value.length : null;
}

function safeError(error: unknown): string {
  if (!(error instanceof Error)) return "request-failed";
  const code = "code" in error && typeof error.code === "string" ? error.code : null;
  return code ? `${error.name}:${code}` : error.name;
}

async function probeEndpoint(target: (typeof endpoints)[number]) {
  try {
    const response = await fetch(target.url, {
      method: "GET",
      headers: {
        Accept:
          target.kind === "brand-page" || target.kind === "terms"
            ? "text/html"
            : "application/json",
        "Cache-Control": "no-cache",
        "User-Agent": "BMBD-public-readonly-audit/1.0",
      },
      redirect: "manual",
      signal: AbortSignal.timeout(12_000),
    });

    const text = await response.text();
    const base = { name: target.name, status: response.status, bytes: text.length };
    if (target.kind === "brand-page") {
      return {
        ...base,
        leaksBmbdLabel: /(?:Appeler BMBD|Appelez BMBD|Call BMBD|BMBD NDG)/i.test(text),
      };
    }
    if (target.kind === "terms") {
      return { ...base, available: response.ok };
    }
    const parsed: unknown = (() => {
      try {
        return JSON.parse(text) as unknown;
      } catch {
        return null;
      }
    })();
    const data = object(parsed);
    if (target.kind === "health") {
      return {
        ...base,
        statusField: data?.["status"] ?? null,
        service: data?.["service"] ?? null,
        commit: data?.["commit"] ?? null,
      };
    }
    if (target.kind === "catalog") {
      const catalog = object(data?.["catalog"]);
      const checkout = object(data?.["checkout"]);
      return {
        ...base,
        itemCount: arrayLength(data?.["items"]) ?? arrayLength(catalog?.["items"]),
        categoryCount: arrayLength(data?.["categories"]) ?? arrayLength(catalog?.["categories"]),
        checkout: {
          onlineOrdering: checkout?.["onlineOrdering"] ?? null,
          card: checkout?.["card"] ?? null,
          interac: checkout?.["interac"] ?? null,
        },
      };
    }
    return {
      ...base,
      cloverItems: arrayLength(data?.["items"]),
      cloverCategories: arrayLength(data?.["categories"]),
      cloverModifierGroups: arrayLength(data?.["modifierGroups"]),
      unavailable: response.status === 503,
    };
  } catch (error: unknown) {
    return { name: target.name, error: safeError(error) };
  }
}

async function probeDns(name: (typeof dnsNames)[number]) {
  try {
    return { name, addresses: await resolve4(name) };
  } catch (error: unknown) {
    return { name, error: safeError(error) };
  }
}

describe("temporary public GET-only BMBD observation (no production writes)", () => {
  it("collects BMBD HTTP, DNS, SHA and Clover status without writes", async () => {
    const [http, dns] = await Promise.all([
      Promise.all(endpoints.map(probeEndpoint)),
      Promise.all(dnsNames.map(probeDns)),
    ]);
    console.log(
      "BMBD_LIVE_READONLY_AUDIT " +
        JSON.stringify({
          timestamp: new Date().toISOString(),
          expectedMainAtCreation: "8908e5521e9ed7910f884c521c1562fa53b697b7",
          http,
          dns,
        }),
    );
    // An HTTP 503 or DNS failure must be shown in the audit rather than
    // masked as proof of LIVE success or used to trigger a remote mutation.
    expect(http).toHaveLength(endpoints.length);
    expect(dns).toHaveLength(dnsNames.length);
  }, 45_000);
});
