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

function htmlTitle(body: string): string | null {
  const lower = body.toLowerCase();
  const titleStart = lower.indexOf("<title");
  const titleOpenEnd = lower.indexOf(">", titleStart);
  const titleEnd = lower.indexOf("</title>", titleOpenEnd + 1);
  if (titleStart < 0 || titleOpenEnd < 0 || titleEnd < 0) return null;
  return body
    .slice(titleOpenEnd + 1, titleEnd)
    .replace(/<[^>]*>/g, " ")
    .replace(/&amp;/gi, "&")
    .split(" ")
    .filter(Boolean)
    .join(" ")
    .slice(0, 180) || null;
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
      const data = asObject((() => {
        try {
          return JSON.parse(body) as unknown;
        } catch {
          return null;
        }
      })());
      return {
        ...base,
        serviceStatus: data?.["status"] ?? null,
        service: data?.["service"] ?? null,
        servedCommit: data?.["commit"] ?? null,
      };
    }

    if (target.path === "/api/public/clover-menu" || target.path === "/api/mobile/v1/catalog") {
      const data = asObject((() => {
        try {
          return JSON.parse(body) as unknown;
        } catch {
          return null;
        }
      })());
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
      hasBmbdBrand: /Bin Molle & Bin Dure/i.test(body),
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
    console.log(
      "BMBD_READONLY_SURFACE_SNAPSHOT " +
        JSON.stringify({ observedAt: new Date().toISOString(), method: "GET", results }),
    );
    expect(results).toHaveLength(hosts.length * targets.length);
  }, 90_000);
});
