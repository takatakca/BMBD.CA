import { describe, expect, it, vi } from "vitest";
import { getBrand, resolveBrandId } from "@/config/brands";
import { currentBrand } from "../current";
import { bolonHeadingEs } from "../bolon-headings";

vi.mock("../current", () => ({ currentBrand: vi.fn() }));

describe("Café Bolon Spanish page headings", () => {
  it.each(["bolon.ca", "www.bolon.ca", "bolon.on2go.ca"])(
    "supplies the Spanish copy on %s",
    (host) => {
      const brand = getBrand(resolveBrandId(host));
      vi.mocked(currentBrand).mockReturnValue(brand);
      expect(`${bolonHeadingEs("craving")} ${brand.name}?`).toBe("¿Antojo de Café Bolon?");
      expect(bolonHeadingEs("locations")).toBe("Nuestras sucursales");
      expect(bolonHeadingEs("track")).toBe("Sigue tu pedido");
      expect(bolonHeadingEs("accountsSoon")).toBe("Cuentas disponibles pronto");
      expect(bolonHeadingEs("forgotPassword")).toBe("Restablece tu contraseña");
    },
  );

  it.each(["bmbd.ca", "www.bmbd.ca", "example.org"])(
    "keeps the existing fallback on %s",
    (host) => {
      vi.mocked(currentBrand).mockReturnValue(getBrand(resolveBrandId(host)));
      for (const key of [
        "craving",
        "locations",
        "track",
        "accountsSoon",
        "forgotPassword",
      ] as const) {
        expect(bolonHeadingEs(key)).toBeUndefined();
      }
    },
  );
});
