import { describe, expect, it, vi } from "vitest";
import { GROUP_BRANDS, type BrandId } from "@/config/brands";
import { locationBySlug } from "@/config/locations";
import { brandCanViewLocation } from "@/lib/brand/selected-location";

// The domain being visited, as seen by the route (normally resolved from the request host).
const visit = vi.hoisted(() => ({ brandId: "popoulet" as BrandId, origin: "https://popoulet.ca" }));

vi.mock("@/lib/brand/current", async () => {
  const { getBrand } = await import("@/config/brands");
  return {
    currentBrand: () => getBrand(visit.brandId),
    currentOrigin: () => visit.origin,
  };
});

import { Route } from "@/routes/sitemap[.]xml";

const route = Route as unknown as {
  options: { server: { handlers: { GET: () => Promise<Response> } } };
};

/** Slugs of the /locations/<slug> pages listed in the sitemap served on this domain. */
async function sitemapLocationSlugs(brandId: BrandId, origin: string): Promise<string[]> {
  visit.brandId = brandId;
  visit.origin = origin;
  const xml = await (await route.options.server.handlers.GET()).text();
  return [...xml.matchAll(/<loc>[^<]*\/locations\/([^</]+)<\/loc>/g)].flatMap((match) =>
    match[1] ? [match[1]] : [],
  );
}

describe("sitemap.xml lists only the store pages the domain serves", () => {
  it("Po Poulet lists its Saint-Léonard store and never the NDG store", async () => {
    expect(await sitemapLocationSlugs("popoulet", "https://popoulet.ca")).toEqual([
      "saint-leonard",
    ]);
  });

  it("BMBD keeps both of its open stores", async () => {
    expect(await sitemapLocationSlugs("bmbd", "https://bmbd.ca")).toEqual(["ndg", "saint-leonard"]);
  });

  it("no franchise sitemap lists a store page that its detail route answers with 404", async () => {
    for (const brand of GROUP_BRANDS) {
      if (brand.id === "ppp") continue;
      for (const slug of await sitemapLocationSlugs(brand.id, `https://${brand.domain}`)) {
        const location = locationBySlug(slug);
        expect(location, `${brand.id}: unknown /locations/${slug}`).toBeDefined();
        expect(
          location ? brandCanViewLocation(brand, location.id) : false,
          `${brand.id}: /locations/${slug} is listed but not served`,
        ).toBe(true);
      }
    }
  });
});
