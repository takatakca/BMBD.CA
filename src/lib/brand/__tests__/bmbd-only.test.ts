import { describe, expect, it } from "vitest";
import { BRANDS, DEFAULT_BRAND_ID, GROUP_BRANDS, resolveBrandId } from "@/config/brands";

// Ordre Matt 2026-12-10/11 : clone PPP partout — l'app sert toutes les
// marques (seul logo/nom change), BMBD reste la marque par défaut.
describe("Clone PPP toutes marques, BMBD par défaut", () => {
  it("sert toutes les marques du groupe", () => {
    expect(BRANDS.map((b) => b.id)).toEqual(GROUP_BRANDS.map((b) => b.id));
    expect(BRANDS.length).toBeGreaterThan(1);
    expect(DEFAULT_BRAND_ID).toBe("bmbd");
  });
  it("résout chaque hôte vers sa marque, inconnu vers BMBD", () => {
    expect(resolveBrandId("bmbd.ca")).toBe("bmbd");
    expect(resolveBrandId("www.bmbd.ca")).toBe("bmbd");
    expect(resolveBrandId("pppmtl.com")).toBe("ppp");
    expect(resolveBrandId("ooeuf.ca")).toBe("ooeuf");
    for (const h of ["localhost:3000", "", null]) {
      expect(resolveBrandId(h)).toBe("bmbd");
    }
  });
});
