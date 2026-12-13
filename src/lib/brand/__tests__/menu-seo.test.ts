import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { getBrand } from "@/config/brands";
import { menuPageTitles } from "@/lib/brand/menu-seo";

describe("menu page metadata isolation", () => {
  it("uses a French-first title and Open Graph title on Place Afrique", () => {
    const titles = menuPageTitles(getBrand("placeafrique"));
    expect(titles).toEqual({
      title: "Menu complet | Place Afrique Montréal",
      openGraphTitle: "Menu complet — Place Afrique Montréal",
    });
  });

  it("preserves the published titles of BMBD and inntime", () => {
    for (const id of ["bmbd", "inntime"] as const) {
      const brand = getBrand(id);
      expect(menuPageTitles(brand)).toEqual({
        title: `Full menu | ${brand.name} Montréal`,
        openGraphTitle: `Full Menu — ${brand.name} Montréal`,
      });
    }
  });

  it("wires the safe metadata helper into the public menu route", () => {
    const source = readFileSync(new URL("../../../routes/menu.tsx", import.meta.url), "utf8");
    expect(source).toContain("const { title, openGraphTitle } = menuPageTitles(brand)");
    expect(source).toContain('{ property: "og:title", content: openGraphTitle }');
  });
});
