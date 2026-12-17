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

  it.each([
    ["/menu", "Menu complet | Café Bolon Montréal", "Full menu | Café Bolon Montréal"],
    [
      "/locations",
      "Succursales de Café Bolon | Montréal et environs",
      "Café Bolon Locations | Montréal & Area",
    ],
    ["/track", "Suivre une commande | Café Bolon", "Track your order | Café Bolon"],
  ] as const)("switches back to FR and EN for %s", (path, fr, en) => {
    expect(bolonTabTitle(bolon, path, "fr")).toBe(fr);
    expect(bolonTabTitle(bolon, path, "en")).toBe(en);
  });
  it("uses Spanish on the tracking notice", () => {
    expect(bolonTabTitle(bolon, "/track/", "es")).toBe("Sigue tu pedido | Café Bolon");
  });

  it.each(["/", "/locations/ndg", "/locations/saint-leonard", "/offers"])(
    "leaves %s to its own route head",
    (path) => expect(bolonTabTitle(bolon, path, "es")).toBeUndefined(),
  );

  it.each(["bmbd.ca", "www.bmbd.ca", "example.org"])("does not override %s", (host) => {
    const brand = getBrand(resolveBrandId(host));
    for (const path of ["/menu", "/locations", "/track"]) {
      for (const lang of ["es", "fr", "en"] as const) {
        expect(bolonTabTitle(brand, path, lang)).toBeUndefined();
      }
    }
  });
});
