import { describe, expect, it } from "vitest";
import { BRANDS, DEFAULT_BRAND_ID, resolveBrandId } from "@/config/brands";

describe("BMBD seule marque servie", () => {
  it("ne sert que BMBD", () => {
    expect(BRANDS.map((b) => b.id)).toEqual(["bmbd"]);
    expect(DEFAULT_BRAND_ID).toBe("bmbd");
  });
  it("résout tous les hôtes vers BMBD", () => {
    for (const h of ["bmbd.ca", "www.bmbd.ca", "pppmtl.com", "localhost:3000", "", null]) {
      expect(resolveBrandId(h)).toBe("bmbd");
    }
  });
});
