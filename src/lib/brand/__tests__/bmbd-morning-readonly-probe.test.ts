/**
 * TEST ONLY — current public BMBD GET snapshot for 2026-12-15.
 * No credentials, login, redirects, POSTs, orders, payments or production writes.
 * Kept on a draft test branch; do not merge or deploy.
 */
import { describe, expect, it } from "vitest";

const hosts = ["bmbd.ca", "www.bmbd.ca"] as const;
const paths = ["/healthz", "/"] as const;

function safeError(error: unknown): string {
  if (!(error instanceof Error)) return "request-failed";
  const code = "code" in error && typeof error.code === "string" ? error.code : null;
  return code ? `${error.name}:${code}` : error.name;
}

async function readPublic(host: (typeof hosts)[number], path: (typeof paths)[number]) {
  const url = `https://${host}${path}`;
  try {
    const response = await fetch(url, {
      method: "GET",
      redirect: "manual",
      headers: {
        Accept: path === "/healthz" ? "application/json" : "text/html",
        "Cache-Control": "no-cache",
        "User-Agent": "BMBD-morning-readonly-audit/1.0",
      },
      signal: AbortSignal.timeout(12_000),
    });
    const body = await response.text();
    if (path === "/healthz") {
      let payload: Record<string, unknown> | null = null;
      try {
        const parsed: unknown = JSON.parse(body);
        if (typeof parsed === "object" && parsed !== null && !Array.isArray(parsed)) {
          payload = parsed as Record<string, unknown>;
        }
      } catch {
        payload = null;
      }
      return {
        host,
        path,
        httpStatus: response.status,
        bytes: body.length,
        serviceStatus: payload?.["status"] ?? null,
        service: payload?.["service"] ?? null,
        servedCommit: payload?.["commit"] ?? null,
        redirect: response.status >= 300 && response.status < 400,
      };
    }
    const title = body.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i)?.[1] ?? "";
    const normalisedTitle = title
      .replace(/<[^>]*>/g, " ")
      .replace(/\s+/g, " ")
      .trim();
    return {
      host,
      path,
      httpStatus: response.status,
      bytes: body.length,
      title: normalisedTitle.slice(0, 180) || null,
      hasBmbdBrand: /Bin Molle & Bin Dure/i.test(body),
      redirect: response.status >= 300 && response.status < 400,
    };
  } catch (error: unknown) {
    return { host, path, error: safeError(error) };
  }
}

describe("BMBD public production snapshot — GET only", () => {
  it("probes apex and www health and homepage without following redirects", async () => {
    const results = await Promise.all(
      hosts.flatMap((host) => paths.map((path) => readPublic(host, path))),
    );
    console.log(
      "BMBD_MORNING_GET_ONLY " +
        JSON.stringify({ observedAt: new Date().toISOString(), methods: ["GET"], results }),
    );
    expect(results).toHaveLength(4);
  }, 45_000);
});
