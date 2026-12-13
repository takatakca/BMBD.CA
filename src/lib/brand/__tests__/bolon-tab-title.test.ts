import { describe, expect, it } from "vitest";
import { getBrand, resolveBrandId } from "@/config/brands";
import { bolonTabTitle } from "../bolon-tab-title";

describe("Café Bolon browser tab titles", () => {
  const bolon = getBrand("bolon");

  it.each(["bolon.ca", "www.bolon.ca", "bolon.on2go.ca"])(
    "localizes only the two Spanish index titles on %s",
    (host) => {
      const brand = getBrand(resolveBrandId(host));
      for (const slash of ["", "/"]) {
        expect(bolonTabTitle(brand, "/menu" + slash, "es")).toBe(
          "Menú completo | Café Bolon Montreal",
        );
        expect(bolonTabTitle(brand, "/locations" + slash, "es")).toBe(
          "Sucursales de Café Bolon | Montreal y alrededores",
        );
      }
    },
  );

  it.each(["en", "fr"] as const)("restores the original route titles in %s", (lang) => {
    expect(bolonTabTitle(bolon, "/menu", lang)).toBe("Full menu | Café Bolon Montréal");
    expect(bolonTabTitle(bolon, "/locations", lang)).toBe("Café Bolon Locations | Montréal & Area");
  });

  it.each(["/", "/locations/ndg", "/locations/saint-leonard", "/offers"])(
    "leaves %s to its own route head",
    (path) => expect(bolonTabTitle(bolon, path, "es")).toBeUndefined(),
  );

  it.each(["bmbd.ca", "www.bmbd.ca", "example.org"])("does not override %s", (host) => {
    const brand = getBrand(resolveBrandId(host));
    for (const path of ["/menu", "/locations"]) {
      for (const lang of ["es", "fr", "en"] as const) {
        expect(bolonTabTitle(brand, path, lang)).toBeUndefined();
      }
    }
  });
});
