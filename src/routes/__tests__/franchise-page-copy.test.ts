import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const root = readFileSync(new URL("../__root.tsx", import.meta.url), "utf8");
const menu = readFileSync(new URL("../menu.tsx", import.meta.url), "utf8");
const giftCards = readFileSync(new URL("../gift-cards.tsx", import.meta.url), "utf8");

describe("franchise metadata and non-transactional offers", () => {
  it("does not overwrite franchise titles with BMBD titles during hydration", () => {
    expect(root).toContain(
      'const title = bmbdPageTitle(pathname, lang as "en" | "fr" | "es")',
    );
    expect(root).toContain('if (brand.id === "bmbd" && title) document.title = title;');
    expect(root).toContain("const brand = useBrand()");
  });

  it("uses the selected franchise for menu SEO and headings", () => {
    expect(menu).toContain("const brand = currentBrand()");
    expect(menu).toContain("const brand = useBrand()");
    expect(menu).toContain('import { menuPageTitles } from "@/lib/brand/menu-seo";');
    expect(menu).toContain("const { title, openGraphTitle } = menuPageTitles(brand)");
    expect(menu).toContain("Le menu ${brand.name} complet");
    expect(menu).not.toContain("Le menu BMBD complet");
  });

  it("does not offer a BMBD gift-card preview as a franchise gift card", () => {
    expect(giftCards).toContain('if (brand.id !== "bmbd")');
    expect(giftCards).toContain("No online purchase, card issuance or delivery is available here.");
    expect(giftCards).toContain("const brand = currentBrand()");
    expect(giftCards).toContain("const brand = useBrand()");
  });
});
