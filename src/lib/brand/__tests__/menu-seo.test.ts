import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { getBrand } from "@/config/brands";
import { menuPageTitles, orderPageMeta } from "@/lib/brand/menu-seo";

describe("menu page metadata isolation", () => {
  it("uses a French-first title and Open Graph title on Place Afrique", () => {
    const titles = menuPageTitles(getBrand("placeafrique"));
    expect(titles).toEqual({
      title: "Menu complet | Place Afrique Montréal",
      openGraphTitle: "Menu complet — Place Afrique Montréal",
    });
  });

  it("uses French-first menu metadata for BMBD", () => {
    const brand = getBrand("bmbd");
    expect(menuPageTitles(brand)).toEqual({
      title: `Menu complet | ${brand.name} Montréal`,
      openGraphTitle: `Menu complet — ${brand.name} Montréal`,
    });
  });

  it("preserves existing menu titles on unaffected hosts", () => {
    for (const id of ["ppp", "inntime"] as const) {
      const brand = getBrand(id);
      expect(menuPageTitles(brand)).toEqual({
        title: `Full menu | ${brand.name} Montréal`,
        openGraphTitle: `Full Menu — ${brand.name} Montréal`,
      });
    }
  });

  it("localizes only BMBD order metadata and preserves other brands", () => {
    const bmbd = getBrand("bmbd");
    expect(orderPageMeta(bmbd)).toEqual({
      title: `Commander | ${bmbd.name} — Cueillette et livraison`,
      description: `Consultez le menu de ${bmbd.name} et vérifiez les options de cueillette ou de livraison disponibles avant de commander.`,
    });
    for (const id of ["ppp", "placeafrique", "inntime"] as const) {
      const brand = getBrand(id);
      expect(orderPageMeta(brand)).toEqual({
        title: `Order online | ${brand.name} — Pickup & Delivery`,
        description: `Browse the ${brand.name} menu. Check the available kitchen and pickup or delivery options before ordering.`,
      });
    }
  });

  it("wires the order metadata helper into the public order route", () => {
    const source = readFileSync(new URL("../../../routes/order.tsx", import.meta.url), "utf8");
    expect(source).toContain("const { title, description } = orderPageMeta(brand)");
  });

  it("wires the safe metadata helper into the public menu route", () => {
    const source = readFileSync(new URL("../../../routes/menu.tsx", import.meta.url), "utf8");
    expect(source).toContain("const { title, openGraphTitle } = menuPageTitles(brand)");
    expect(source).toContain('{ property: "og:title", content: openGraphTitle }');
  });
});
