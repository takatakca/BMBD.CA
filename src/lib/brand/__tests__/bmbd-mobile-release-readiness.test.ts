import { describe, expect, it } from "vitest";

type Health = { status?: string; service?: string; commit?: string };
type MobileCatalog = {
  items?: unknown[];
  categories?: unknown[];
  brands?: unknown[];
  checkout?: { onlineOrdering?: boolean; card?: boolean; interac?: boolean };
};
type CloverFeed = {
  items?: unknown[];
  categories?: unknown[];
  modifierGroups?: unknown[];
  message?: string;
};

async function getAnonymous(
  host: string,
  path: string,
  accept = "application/json, text/html;q=0.9",
) {
  const response = await fetch(`https://${host}${path}`, {
    method: "GET",
    redirect: "manual",
    credentials: "omit",
    cache: "no-store",
    headers: {
      accept,
      "user-agent":
        "Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 Chrome/158 Mobile Safari/537.36",
    },
    signal: AbortSignal.timeout(15000),
  });
  return { response, body: await response.text() };
}

function parseJson<T>(body: string): T {
  return JSON.parse(body) as T;
}

describe("BMBD mobile exact-SHA release-readiness probe", () => {
  it("collects anonymous GET-only evidence for apex and www", async () => {
    const expectedSha = process.env["BMBD_EXPECTED_LIVE_SHA"]?.trim().toLowerCase() || null;
    const requireClover = process.env["BMBD_REQUIRE_CLOVER"] === "1";
    const requireTerms = process.env["BMBD_REQUIRE_TERMS"] === "1";
    if (expectedSha) expect(expectedSha).toMatch(/^[a-f0-9]{40}$/);

    const hosts = ["bmbd.ca", "www.bmbd.ca"] as const;
    const routes = ["/", "/menu", "/order", "/checkout"] as const;

    const observations = await Promise.all(
      hosts.map(async (host) => {
        const healthResult = await getAnonymous(host, "/healthz");
        expect(healthResult.response.status).toBe(200);
        const health = parseJson<Health>(healthResult.body);
        expect(health.status).toBe("ok");
        expect(health.service).toBe("bmbd");
        expect(health.commit).toMatch(/^[a-f0-9]{40}$/);
        if (expectedSha) expect(health.commit).toBe(expectedSha);

        const catalogResult = await getAnonymous(host, "/api/mobile/v1/catalog");
        expect(catalogResult.response.status).toBe(200);
        const catalog = parseJson<MobileCatalog>(catalogResult.body);
        expect(Array.isArray(catalog.items)).toBe(true);
        expect(Array.isArray(catalog.categories)).toBe(true);
        expect(Array.isArray(catalog.brands)).toBe(true);

        const cloverResult = await getAnonymous(host, "/api/public/clover-menu");
        expect([200, 503]).toContain(cloverResult.response.status);
        const clover = (() => {
          try {
            return parseJson<CloverFeed>(cloverResult.body);
          } catch {
            return { message: cloverResult.body.slice(0, 300) } as CloverFeed;
          }
        })();
        if (requireClover) expect(cloverResult.response.status).toBe(200);
        if (cloverResult.response.status === 200) {
          expect(clover.items?.length ?? 0).toBeGreaterThan(0);
          expect(clover.categories?.length ?? 0).toBeGreaterThan(0);
          expect(clover.modifierGroups?.length ?? 0).toBeGreaterThan(0);
        }

        const termsResult = await getAnonymous(host, "/terms", "text/html, */*;q=0.8");
        expect([200, 404]).toContain(termsResult.response.status);
        if (requireTerms) expect(termsResult.response.status).toBe(200);

        const pages = await Promise.all(
          routes.map(async (path) => {
            const result = await getAnonymous(host, path, "text/html, */*;q=0.8");
            expect(result.response.status).toBe(200);
            expect(result.body).toContain('name="viewport"');
            expect(result.body).toContain("width=device-width, initial-scale=1");
            return {
              path,
              status: result.response.status,
              title: result.body.match(/<title>(.*?)<\/title>/i)?.[1] ?? null,
              htmlLang: result.body.match(/<html[^>]*lang="([^"]+)"/i)?.[1] ?? null,
            };
          }),
        );

        return {
          host,
          health,
          mobileCatalog: {
            itemCount: catalog.items?.length ?? null,
            categoryCount: catalog.categories?.length ?? null,
            brandCount: catalog.brands?.length ?? null,
            checkout: catalog.checkout ?? null,
          },
          clover: {
            status: cloverResult.response.status,
            itemCount: clover.items?.length ?? null,
            categoryCount: clover.categories?.length ?? null,
            modifierGroupCount: clover.modifierGroups?.length ?? null,
            message: clover.message ?? null,
          },
          terms: { status: termsResult.response.status },
          pages,
        };
      }),
    );

    console.log(
      "BMBD_MOBILE_RELEASE_READINESS",
      JSON.stringify({ expectedSha, requireClover, requireTerms, observations }),
    );

    expect(observations[0]!.health.commit).toBe(observations[1]!.health.commit);
    expect(observations[0]!.mobileCatalog).toEqual(observations[1]!.mobileCatalog);
    expect(observations[0]!.clover.status).toBe(observations[1]!.clover.status);
    expect(observations[0]!.terms.status).toBe(observations[1]!.terms.status);
  }, 90000);
});
