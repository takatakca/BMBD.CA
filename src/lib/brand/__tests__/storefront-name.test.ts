import { describe, expect, it, vi } from "vitest";
import { getBrand, resolveBrandId } from "@/config/brands";
import { currentBrand } from "../current";
import { storefrontName } from "../storefront-name";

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
});
