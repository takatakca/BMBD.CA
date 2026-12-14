import { describe, expect, it } from "vitest";

// Temporary observational proof only. No order, login, cookie, redirect, or payment.
const hosts = ["bmbd.ca", "www.bmbd.ca"] as const;
const paths = ["/checkout", "/terms"] as const;

describe("BMBD public checkout and terms observation", () => {
  it("records both hosts with anonymous GET only", async () => {
    const results = await Promise.all(
      hosts.flatMap((host) =>
        paths.map(async (path) => {
          try {
            const response = await fetch(`https://${host}${path}`, {
              method: "GET",
              redirect: "manual",
              credentials: "omit",
              signal: AbortSignal.timeout(8000),
            });
            const html = await response.text();
            const title = html.match(/<title[^>]*>([^<]*)<\/title>/i)?.[1]?.trim() ?? "";
            return {
              host,
              path,
              status: response.status,
              title: title.slice(0, 120),
              brand: /Bin Molle|BMBD/i.test(title),
            };
          } catch {
            return { host, path, status: null, error: "GET failed or timed out" };
          }
        }),
      ),
    );
    console.log("BMBD_CHECKOUT_PUBLIC_PROOF", JSON.stringify(results));
    // Transport errors and non-200 responses are evidence, not successful readiness.
    // A passing observational test only confirms that all targets were attempted.
    expect(results).toHaveLength(hosts.length * paths.length);
  }, 20000);
});
