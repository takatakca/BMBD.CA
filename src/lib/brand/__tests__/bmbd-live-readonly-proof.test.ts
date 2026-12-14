import { describe, expect, it } from "vitest";

type Health = {
  status?: string;
  service?: string;
  commit?: string;
};

type CloverFeed = {
  items?: unknown[];
  categories?: unknown[];
  modifierGroups?: unknown[];
  message?: string;
};

async function getAnonymous(host: string, path: string) {
  const response = await fetch(`https://${host}${path}`, {
    method: "GET",
    redirect: "manual",
    credentials: "omit",
    cache: "no-store",
    headers: { accept: "application/json, text/html;q=0.9, */*;q=0.8" },
    signal: AbortSignal.timeout(15000),
  });
  const body = await response.text();
  return { response, body };
}

describe("BMBD public live SHA and Clover read-only proof", () => {
  it("checks apex/www health SHA, Clover feed status and terms publication without writes", async () => {
    const hosts = ["bmbd.ca", "www.bmbd.ca"] as const;
    const observations = await Promise.all(
      hosts.map(async (host) => {
        const healthResult = await getAnonymous(host, "/healthz");
        expect(healthResult.response.status).toBe(200);
        const health = JSON.parse(healthResult.body) as Health;
        expect(health.status).toBe("ok");
        expect(health.service).toBe("bmbd");
        expect(health.commit).toMatch(/^[a-f0-9]{40}$/);

        const cloverResult = await getAnonymous(host, "/api/public/clover-menu");
        let clover: CloverFeed = {};
        try {
          clover = JSON.parse(cloverResult.body) as CloverFeed;
        } catch {
          clover = { message: cloverResult.body.slice(0, 300) };
        }
        expect([200, 503]).toContain(cloverResult.response.status);
        if (cloverResult.response.status === 200) {
          expect(Array.isArray(clover.items)).toBe(true);
          expect(Array.isArray(clover.categories)).toBe(true);
          expect(Array.isArray(clover.modifierGroups)).toBe(true);
          expect(clover.items!.length).toBeGreaterThan(0);
          expect(clover.categories!.length).toBeGreaterThan(0);
          expect(clover.modifierGroups!.length).toBeGreaterThan(0);
        }

        const termsResult = await getAnonymous(host, "/terms");
        expect(termsResult.response.status).toBe(404);

        return {
          host,
          health: { status: healthResult.response.status, ...health },
          clover: {
            status: cloverResult.response.status,
            itemCount: clover.items?.length ?? null,
            categoryCount: clover.categories?.length ?? null,
            modifierGroupCount: clover.modifierGroups?.length ?? null,
            message: clover.message ?? null,
          },
          terms: { status: termsResult.response.status },
        };
      }),
    );

    console.log("BMBD_LIVE_READONLY_PROOF", JSON.stringify(observations));
    expect(observations).toHaveLength(hosts.length);
    const apex = observations[0]!;
    const www = observations[1]!;
    expect(apex.health.commit).toBe(www.health.commit);
    expect(apex.clover.status).toBe(www.clover.status);
    if (apex.clover.status === 200) {
      expect(apex.clover).toEqual(www.clover);
    }
  }, 60000);
});
