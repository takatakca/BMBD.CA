import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { getBrand } from "@/config/brands";
import { brandCanViewLocation, brandKitchenOptions } from "@/lib/brand/selected-location";

const read = (path: string) => readFileSync(new URL(path, import.meta.url), "utf8");
const homeLocations = read("../locations-section.tsx");
const reviews = read("../what-people-say.tsx");
const locationsIndex = read("../../../routes/locations.index.tsx");
const locationDetail = read("../../../routes/locations.$slug.tsx");

describe("Po Poulet brand isolation on shared location surfaces", () => {
  it("uses only the owner-declared Saint-Léonard kitchen", () => {
    expect(brandKitchenOptions(getBrand("popoulet")).map((option) => option.kitchen)).toEqual([
      "st-leonard",
    ]);
  });

  it("selects the active brand's kitchen and does not inherit BMBD's branded Google listing", () => {
    expect(homeLocations).toContain("useSelectedBrandKitchenLocation()");
    expect(homeLocations).toContain('brand.id === "bmbd"');
    expect(homeLocations).toContain("listingUrl: null");
    expect(homeLocations).toContain("reviewsUrl: null");
    expect(homeLocations).toContain("${store.address}, ${store.city}");
  });

  it("does not display BMBD Google reviews on franchise domains", () => {
    expect(reviews).toContain('if (brand.id !== "bmbd") return null;');
  });

  it("limits the locations index to kitchens declared for the current domain", () => {
    expect(locationsIndex).toContain("brandKitchenOptions(brand)");
    expect(locationsIndex).toContain("openLocations.filter");
    expect(locationsIndex).toContain("comingSoonLocations.filter");
    expect(locationsIndex).toContain("pastLocations.filter");
    expect(locationsIndex).toContain(
      'const name = brand.id === "bmbd" ? "Bin Molle & Bin Dure" : brand.name;',
    );
  });

  it("rejects non-owned location URLs and renders brand-specific titles and ordering links", () => {
    expect(locationDetail).toContain("brandCanViewLocation(brand, loc.id)");
    expect(locationDetail).toContain(
      "if (!loc || !brandCanViewLocation(brand, loc.id)) throw notFound();",
    );
    expect(brandCanViewLocation(getBrand("popoulet"), "loc-saint-leonard")).toBe(true);
    expect(brandCanViewLocation(getBrand("popoulet"), "loc-ndg-somerled")).toBe(false);
    expect(locationDetail).toContain("${brandName} — ${loc.neighborhood}");
    expect(locationDetail).toContain("orderingChannelsForSelectedLocation(brand, lang, loc)");
    expect(locationDetail).toContain('brand.id === "bmbd"');
    expect(locationDetail).toContain("listingUrl: null");
  });
});
