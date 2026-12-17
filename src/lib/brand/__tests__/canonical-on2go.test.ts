import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import {
  BRANDS,
  ON2GO_SUBDOMAIN_BRANDS,
  brandOrigin,
  canonicalOriginForHost,
  getBrand,
  resolveBrandId,
} from "@/config/brands";
import { brandJsonLd } from "@/lib/brand/schema";
import { llmsTxt } from "@/lib/brand/facts";

// Matt's 2026-12-11 instruction: unrenewed franchise domains now use ON2GO aliases.
// These eleven historical canonical domains differ from their current ON2GO host.
const oldCanonicalDomains = [
  ["ppp", "pppmtl.com"],
  ["ooeuf", "ooeuf.ca"],
  ["pipita", "pipita.ca"],
  ["nutrishake", "nutrishake.ca"],
  ["bmbd", "bmbd.ca"],
  ["ocrepe", "ocrepe.ca"],
  ["viennoise", "viennoise.ca"],
  ["tacomontreal", "tacomontreal.ca"],
  ["inntime", "inntime.ca"],
  ["popoulet", "popoulet.ca"],
  ["bolon", "bolon.ca"],
] as const;

describe("ON2GO public canonical origin", () => {
  it("keeps every one of the 25 registered ON2GO domains canonical on itself", () => {
    const cases = Object.entries(ON2GO_SUBDOMAIN_BRANDS);
    expect(cases).toHaveLength(25);
    for (const [alias, brandId] of cases) {
      const host = `${alias}.on2go.ca`;
      expect(resolveBrandId(host), host).toBe(brandId);
      expect(canonicalOriginForHost(host), host).toBe(`https://${host}`);
      expect(canonicalOriginForHost(`www.${host}`), host).toBe(`https://${host}`);
      expect(canonicalOriginForHost(`WWW.${host.toUpperCase()}:443`), host).toBe(`https://${host}`);
    }
  });

  it("corrects exactly the 11 historical domain mismatches, without changing the brand registry", () => {
    const actualMismatches = Object.entries(ON2GO_SUBDOMAIN_BRANDS)
      .filter(([alias, id]) => getBrand(id).domain !== `${alias}.on2go.ca`)
      .map(([alias]) => alias)
      .sort();
    expect(actualMismatches).toEqual(
      [
        ...oldCanonicalDomains.map(([alias]) => alias),
        "pppmtl",
        "gateaumontreal",
        "cremerie",
        "dejetdinner",
        "pouletpoulet",
        "cubafood",
        "deliaden",
      ].sort(),
    );

    for (const [alias, legacy] of oldCanonicalDomains) {
      const host = `${alias}.on2go.ca`;
      const brand = getBrand(ON2GO_SUBDOMAIN_BRANDS[alias]!);
      expect(brand.domain).toBe(legacy);
      expect(brandOrigin(brand)).toBe(`https://${legacy}`);
      expect(canonicalOriginForHost(host)).toBe(`https://${host}`);
    }
    expect(BRANDS).toHaveLength(19);
  });

  it("preserves direct brand domains and the distinct Cuba Food exception", () => {
    for (const host of ["bmbd.ca", "www.bmbd.ca", "ooeuf.ca", "pipita.ca"]) {
      expect(canonicalOriginForHost(host)).toBe(brandOrigin(getBrand(resolveBrandId(host))));
    }
    expect(canonicalOriginForHost("cubafood.ca")).toBe("https://cubafood.ca");
  });

  it("never treats an unregistered or injected Host value as a canonical URL", () => {
    for (const host of [
      "unknown.on2go.ca",
      "ppp.on2go.ca.evil.example.com",
      "ppp.on2go.ca@evil.example.com",
      "https://ppp.on2go.ca",
      "",
      "on2go.ca",
    ]) {
      expect(canonicalOriginForHost(host)).toBe("https://bmbd.ca");
    }
  });

  it("keeps structured data and llms.txt self links on the visited alias", () => {
    const brand = getBrand("ooeuf");
    const origin = canonicalOriginForHost("ooeuf.on2go.ca");
    const structured = JSON.stringify(brandJsonLd(brand, origin));
    expect(structured).toContain(`"${origin}/#website"`);
    expect(structured).toContain(`"${origin}/#menu"`);
    expect(structured).toContain(`"${origin}/"`);
    expect(structured).not.toContain('"https://ooeuf.ca/#website"');

    const publicFacts = llmsTxt(brand, origin);
    expect(publicFacts).toContain(`- Accueil et menu : ${origin}/`);
    expect(publicFacts).toContain(`- Menu complet et commande : ${origin}/order`);
    expect(publicFacts).toContain("https://www.clover.com/online-ordering/6280");
    // No marketplace URL or merchant account was changed by the canonical rewrite.
    const marketplace = llmsTxt(brand)
      .split("\n")
      .filter((line) => /Uber Eats|DoorDash|SkipTheDishes/.test(line));
    expect(
      publicFacts.split("\n").filter((line) => /Uber Eats|DoorDash|SkipTheDishes/.test(line)),
    ).toEqual(marketplace);
  });

  it("wires canonical, schema and route-level rendering to the request host", () => {
    const currentSource = readFileSync(new URL("../current.ts", import.meta.url), "utf8");
    const homeSource = readFileSync(new URL("../../../routes/index.tsx", import.meta.url), "utf8");
    const listingSource = readFileSync(
      new URL("../../../routes/around-the-web.tsx", import.meta.url),
      "utf8",
    );
    const llmsSource = readFileSync(
      new URL("../../../routes/llms[.]txt.ts", import.meta.url),
      "utf8",
    );
    expect(currentSource).toContain("return canonicalOriginForHost(host)");
    expect(currentSource).toContain("if (isPreviewHost(host) && host)");
    expect(homeSource).toContain("brandJsonLd(brand, currentOrigin())");
    expect(listingSource).toContain('const canonical = canonicalUrl("/around-the-web")');
    expect(listingSource).not.toContain('const CANONICAL = canonicalUrl("/around-the-web")');
    expect(llmsSource).toContain("llmsTxt(brand, currentOrigin())");
  });
});
