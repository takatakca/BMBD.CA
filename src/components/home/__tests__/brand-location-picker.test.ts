import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const hero = readFileSync(new URL("../hero.tsx", import.meta.url), "utf8");
const locationSheet = readFileSync(
  new URL("../../layout/location-sheet.tsx", import.meta.url),
  "utf8",
);
const orderSheet = readFileSync(
  new URL("../../layout/order-sheet.tsx", import.meta.url),
  "utf8",
);
const mobileOrderBar = readFileSync(
  new URL("../../layout/mobile-order-bar.tsx", import.meta.url),
  "utf8",
);
const header = readFileSync(
  new URL("../../layout/ppp-header.tsx", import.meta.url),
  "utf8",
);
const orderYourWay = readFileSync(new URL("../order-your-way.tsx", import.meta.url), "utf8");

describe("franchise location picker", () => {
  it("shows the brand's selected kitchen rather than the shared BMBD NDG menu location", () => {
    expect(hero).toContain("brandKitchenOptions(brand)");
    expect(hero).toContain("selectedBrandKitchen.id");
    expect(hero).toContain('brand.id === "bmbd"');
    expect(locationSheet).toContain('brand.id === "bmbd" ?');
    expect(locationSheet).toContain("<BrandKitchenGroup");
    expect(locationSheet).toContain("brandKitchenOptions(brand)");
  });

  it("uses the resolved brand kitchen for order links and mobile direct-order availability", () => {
    expect(orderSheet).toContain("useSelectedBrandKitchenLocation()");
    expect(mobileOrderBar).toContain("useSelectedBrandKitchenLocation()");
    expect(header).toContain('isPPP && !location.ordering.direct ? "/locations" : "/order"');
    expect(orderYourWay).toContain("useSelectedBrandKitchenLocation()");
  });

  it("does not render BMBD addresses, hours, phones or reviews in franchise kitchen choices", () => {
    const start = locationSheet.indexOf("function BrandKitchenGroup(");
    expect(start).toBeGreaterThan(-1);
    const group = locationSheet.slice(start);
    expect(group).not.toContain("loc.address");
    expect(group).not.toContain("loc.phone");
    expect(group).not.toContain("dailySchedule");
    expect(group).not.toContain("loc.google");
  });
});
