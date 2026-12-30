import { describe, expect, it, vi } from "vitest";
import { BRANDS, getBrand, resolveBrandId } from "@/config/brands";
import { currentBrand } from "../current";
import { forStorefront, storefrontArea, storefrontName } from "../storefront-name";

vi.mock("../current", () => ({ currentBrand: vi.fn() }));

describe("shared page names", () => {
  it.each(["bolon.ca", "www.bolon.ca", "BOLON.CA:443"])("uses Café Bolon on %s", (host) => {
    vi.mocked(currentBrand).mockReturnValue(getBrand(resolveBrandId(host)));
    expect(storefrontName()).toBe("Café Bolon");
    expect(storefrontName("Bin Molle & Bin Dure")).toBe("Café Bolon");
  });

  it.each(["bmbd.ca", "www.bmbd.ca", "example.org"])(
    "leaves both forms untouched on %s",
    (host) => {
      vi.mocked(currentBrand).mockReturnValue(getBrand(resolveBrandId(host)));
      expect(storefrontName()).toBe("BMBD");
      expect(storefrontName("Bin Molle & Bin Dure")).toBe("Bin Molle & Bin Dure");
    },
  );

  it.each(BRANDS.filter((b) => b.id !== "bmbd").map((b) => [b.id, b] as const))(
    "never shows BMBD on %s",
    (_id, brand) => {
      vi.mocked(currentBrand).mockReturnValue(brand);
      expect(storefrontName()).toBe(brand.name);
      expect(forStorefront("Bin Molle & Bin Dure — NDG, compte BMBD")).toBe(
        `${brand.name} — NDG, compte ${brand.name}`,
      );
    },
  );

  it("announces a neighbourhood the brand really serves", () => {
    expect(storefrontArea(getBrand("popoulet"))).toBe("Saint-Léonard");
    expect(storefrontArea(getBrand("bmbd"))).toBe("NDG");
    expect(storefrontArea(getBrand("pipita"))).toBe("NDG");
  });
});
