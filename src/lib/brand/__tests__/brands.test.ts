import { describe, expect, it } from "vitest";
import {
  BRANDS,
  GROUP_BRANDS,
  KITCHENS,
  brandDishIds,
  isPreviewHost,
  orderLinkUrl,
  resolveBrandId,
  uuidToBase64Url,
  formatTime,
  listKitchens,
  defaultKitchen,
  facebookDomainVerificationForHost,
} from "@/config/brands";
import { cloverPhotoIds } from "@/data/clover/photos.generated";
import {
  brandExtras,
  brandSeo,
  h1Line,
  hasDelivery,
  brandsInKitchen,
  factualAbout,
  itemForClover,
  llmsTxt,
  hubLlmsTxt,
} from "@/lib/brand/facts";
import { brandJsonLd } from "@/lib/brand/schema";

const franchise = GROUP_BRANDS.filter((b) => b.id !== "bmbd" && b.id !== "ppp");

describe("brand registry", () => {
  it("has one brand per domain and unique ids", () => {
    expect(new Set(BRANDS.map((b) => b.id)).size).toBe(BRANDS.length);
    expect(new Set(BRANDS.map((b) => b.domain)).size).toBe(BRANDS.length);
  });

  it("gives every franchise brand 10 to 12 real dishes, each with a Clover slot and a photo", () => {
    for (const b of franchise) {
      const ids = brandDishIds(b);
      expect(ids.length, b.id).toBeGreaterThanOrEqual(10);
      expect(ids.length, b.id).toBeLessThanOrEqual(12);
      for (const id of [...ids, ...b.heroItems]) {
        expect(itemForClover(id), `${b.id} ${id}`).not.toBeNull();
        expect(cloverPhotoIds.includes(id), `${b.id} ${id} photo`).toBe(true);
      }
    }
  });

  it("never links or names Po Poulet NDG (DoorDash 27982486)", () => {
    const text = JSON.stringify(BRANDS);
    expect(text).not.toContain("27982486");
    const popoulet = GROUP_BRANDS.find((b) => b.id === "popoulet")!;
    expect(popoulet.kitchens.map((k) => k.kitchen)).toEqual(["st-leonard"]);
    expect(llmsTxt(popoulet)).not.toContain("Somerled");
    expect(JSON.stringify(brandJsonLd(popoulet))).not.toContain("Somerled");
  });

  it("never calls a brand a ghost, virtual or delivery-only kitchen", () => {
    const words = /ghost|virtu|delivery[- ]only|livraison seulement|cuisine fantôme/i;
    for (const b of BRANDS) {
      expect(words.test(JSON.stringify(b)), b.id).toBe(false);
      expect(words.test(llmsTxt(b)), b.id).toBe(false);
    }
  });

  it("uses colours made for white text on buttons", () => {
    for (const b of franchise) expect(b.primary, b.id).toMatch(/^#[0-9a-f]{6}$/i);
  });

  it("puts every brand in its kitchens (NDG et Saint-Léonard seulement, directive Matt 2026-12-05)", () => {
    // Clone PPP partout (2026-12-10) : toutes les marques sont servies par ce site.
    expect(brandsInKitchen("ndg").map((b) => b.id)).toContain("bmbd");
    expect(brandsInKitchen("st-leonard").map((b) => b.id)).toContain("bmbd");
    expect(brandsInKitchen("ndg").some((b) => b.id === "popoulet")).toBe(false);
    const popoulet = GROUP_BRANDS.find((b) => b.id === "popoulet")!;
    expect(listKitchens(popoulet)).toEqual(["st-leonard"]);
    expect(defaultKitchen(popoulet, "ndg")).toBe("st-leonard");
    expect(defaultKitchen(BRANDS.find((b) => b.id === "bmbd")!)).toBe("ndg");
  });
});

describe("fast food, late hours, dishes not in Clover yet", () => {
  it("never claims 24-hour opening anywhere", () => {
    const never = /24\s*h\b|24\s*\/\s*7|24-7|24 heures|24 hours|jour et nuit|day and night/i;
    for (const b of BRANDS) {
      const text = [
        JSON.stringify(b),
        llmsTxt(b),
        JSON.stringify(brandSeo(b)),
        JSON.stringify(brandJsonLd(b)),
      ].join(" ");
      expect(never.test(text), b.id).toBe(false);
    }
    expect(never.test(hubLlmsTxt())).toBe(false);
  });

  it("follows the keyword template: title ≤ 60, description ≤ 155, fast food in the H1 line, livraison only with a visible store", () => {
    for (const b of franchise) {
      const seo = brandSeo(b);
      expect(seo.title.length, b.id).toBeLessThanOrEqual(60);
      expect(seo.title, b.id).toContain(b.name);
      expect(seo.description.length, b.id).toBeLessThanOrEqual(155);
      expect(seo.description, b.id).toMatch(/ouvert/i);
      expect(h1Line(b, "fr"), b.id).toContain("fast food");
      expect(/livraison/i.test(seo.description), b.id).toBe(hasDelivery(b));
      expect(b.keywords.length, b.id).toBeGreaterThan(5);
    }
    const popoulet = GROUP_BRANDS.find((x) => x.id === "popoulet")!;
    expect(brandSeo(popoulet).description).not.toMatch(/à 3 h|tard/);
    expect(brandSeo(popoulet).description).toMatch(/ouvert tous les jours jusqu’à 23 h/);
  });

  it("publishes only owner-approved hours (11:00–23:00 aux deux cuisines ; exception PPP NDG 16:00–03:00)", () => {
    expect(KITCHENS.ndg.hours).toEqual({ opens: "11:00", closes: "23:00" });
    expect(KITCHENS["st-leonard"].hours).toEqual({ opens: "11:00", closes: "23:00" });
    for (const b of BRANDS) {
      const ld = JSON.stringify(brandJsonLd(b));
      const llms = llmsTxt(b);
      for (const late of ["03:15", "16:30", "09:00", "3 h 15", "16 h 30"]) {
        expect(ld, b.id).not.toContain(late);
        expect(llms, b.id).not.toContain(late);
      }
    }
  });

  it("shows OOEUF's breakfast and Nutrition Shake's drinks with real prices, in llms.txt and schema.org", () => {
    for (const id of ["ooeuf", "nutrishake"]) {
      const b = GROUP_BRANDS.find((x) => x.id === id)!;
      const extras = brandExtras(b);
      expect(extras.length, id).toBeGreaterThan(4);
      for (const x of extras)
        for (const size of x.sizes) expect(size.price, x.id).toBeGreaterThan(0);
      expect(llmsTxt(b)).toContain(extras[0]!.nameFr);
      expect(JSON.stringify(brandJsonLd(b))).toContain(extras[0]!.nameFr);
    }
  });
});

describe("domain → brand", () => {
  it("uses BMBD on its public and preview hosts", () => {
    expect(resolveBrandId("BMBD.CA:443")).toBe("bmbd");
    expect(resolveBrandId("www.bmbd.ca")).toBe("bmbd");
    expect(resolveBrandId("bmbd.localhost:3000")).toBe("bmbd");
    expect(isPreviewHost("bmbd.localhost:3000")).toBe(true);
    expect(isPreviewHost("bmbd.ca")).toBe(false);
  });

  it("resolves the 25 on2go.ca franchise subdomains (décision Matt 2026-12-11)", () => {
    const cases: Array<[string, string]> = [
      ["ppp.on2go.ca", "ppp"],
      ["ooeuf.on2go.ca", "ooeuf"],
      ["dejeunermontreal.on2go.ca", "dejeuner"],
      ["pipita.on2go.ca", "pipita"],
      ["pitalibanais.on2go.ca", "pitalibanais"],
      ["mythosgo.on2go.ca", "mythos"],
      ["nutrishake.on2go.ca", "nutrishake"],
      ["bmbd.on2go.ca", "bmbd"],
      ["ocrepe.on2go.ca", "ocrepe"],
      ["viennoise.on2go.ca", "viennoise"],
      ["tacomontreal.on2go.ca", "tacomontreal"],
      ["inntime.on2go.ca", "inntime"],
      ["pizzaalgerie.on2go.ca", "pizzaalgerie"],
      ["popoulet.on2go.ca", "popoulet"],
      ["pouletexpress.on2go.ca", "pouletpoulet"],
      ["bolon.on2go.ca", "bolon"],
      ["placeafrique.on2go.ca", "placeafrique"],
      ["pppmtl.on2go.ca", "ppp"],
      ["gateaumontreal.on2go.ca", "viennoise"],
      ["cremerie.on2go.ca", "bmbd"],
      ["dejetdinner.on2go.ca", "dejeuner"],
      ["pouletpoulet.on2go.ca", "pouletpoulet"],
      ["cubafood.on2go.ca", "cubafood"],
      ["delicesaden.on2go.ca", "delicesaden"],
      ["deliaden.on2go.ca", "delicesaden"],
    ];
    expect(cases).toHaveLength(25);
    for (const [host, id] of cases) {
      expect(resolveBrandId(host), host).toBe(id);
      expect(resolveBrandId(`www.${host}`), `www.${host}`).toBe(id);
    }
    expect(resolveBrandId("inconnu.on2go.ca")).toBe("bmbd");
    expect(resolveBrandId("ppp.on2go.ca.evil.example.com")).toBe("bmbd");
  });

  it("resolves the 8 .ca alias domains (clones PPP, 2026-12-11)", () => {
    const cases: Array<[string, string]> = [
      ["boloncafe.ca", "bolon"],
      ["nutritionshake.ca", "nutrishake"],
      ["dejeunermontreal.ca", "dejeuner"],
      ["pitalibanais.ca", "pitalibanais"],
      ["mythosgo.ca", "mythos"],
      ["pizzaalgerie.ca", "pizzaalgerie"],
      ["pouletexpress.ca", "pouletpoulet"],
      ["placeafrique.ca", "placeafrique"],
    ];
    for (const [host, id] of cases) {
      expect(resolveBrandId(host), host).toBe(id);
      expect(resolveBrandId(`www.${host}`), `www.${host}`).toBe(id);
    }
    expect(resolveBrandId("boloncafe.ca.evil.example.com")).toBe("bmbd");
  });

  it("falls back to BMBD for any other host", () => {
    expect(resolveBrandId("")).toBe("bmbd");
    expect(resolveBrandId("evil.example.com")).toBe("bmbd");
    expect(resolveBrandId("ooeuf.ca.evil.example.com")).toBe("bmbd");
  });
});

describe("Meta domain verification", () => {
  it("returns each domain's exact token, www included, and nothing for aliases", () => {
    const cases: Array<[string, string]> = [
      ["nutrishake.ca", "o3nlkhjz1m40tbeos4kg95yizmye7w"],
      ["bmbd.ca", "nz4xsgxi1zr1dwqskl3l06jjqqd4l8"],
      ["viennoise.ca", "mlwxkgo9mzri4ri366nsqwy45orkr2"],
      ["bolon.ca", "b4tuciszwr0fseyg9ven7edvy4i53z"],
      ["ocrepe.ca", "06gr9k6mebe0stf1736kwwn600kk5k"],
      ["tacomontreal.ca", "ke0zkrzwpnv00nfdko4xir4hiq6fsn"],
      ["pipita.ca", "7j4i83dzey5ubst1z23bx745wujt8l"],
      ["ooeuf.ca", "5xupiwp6spyd95eidvubs8xnlszqcs"],
      ["popoulet.ca", "fvx7cbl7l5gxznzrtu15jsjp6q9lfv"],
    ];
    for (const [host, token] of cases) {
      expect(facebookDomainVerificationForHost(host), host).toBe(token);
      expect(facebookDomainVerificationForHost(`www.${host}`), `www.${host}`).toBe(token);
    }
    expect(facebookDomainVerificationForHost("bmbd.on2go.ca")).toBeUndefined();
    expect(facebookDomainVerificationForHost("nutritionshake.ca")).toBeUndefined();
    expect(facebookDomainVerificationForHost("preview.bmbd.ca")).toBeUndefined();
    expect(facebookDomainVerificationForHost("bmbd.ca.evil.example.com")).toBeUndefined();
    expect(facebookDomainVerificationForHost("")).toBeUndefined();
  });
});

describe("links and facts", () => {
  it("builds the Uber Eats store id from the store uuid", () => {
    expect(uuidToBase64Url("3ca49ac1-fb4c-562d-b066-0389875f24eb")).toBe("PKSawftMVi2wZgOJh18k6w");
    expect(uuidToBase64Url("6cbb374c-c3a2-5951-b88c-11142bd5121a")).toBe("bLs3TMOiWVG4jBEUK9USGg");
    expect(orderLinkUrl({ platform: "doordash", store: "34525477", live: true }, "fr")).toBe(
      "https://www.doordash.com/fr-CA/store/34525477/",
    );
  });

  it("writes hours the Québec way", () => {
    expect(formatTime("16:30", "fr")).toBe("16 h 30");
    expect(formatTime("03:15", "en")).toBe("3:15 AM");
    expect(formatTime("09:00", "fr")).toBe("9 h");
  });

  it("gives the same address and phone in the page facts, llms.txt and schema.org", () => {
    const b = GROUP_BRANDS.find((x) => x.id === "ooeuf")!;
    const about = factualAbout(b, "fr");
    const llms = llmsTxt(b);
    const ld = JSON.stringify(brandJsonLd(b));
    for (const k of b.kitchens.map((x) => KITCHENS[x.kitchen])) {
      expect(about).toContain(k.street);
      expect(llms).toContain(k.street);
      expect(ld).toContain(k.street);
      expect(ld).toContain(k.postalCode);
    }
    expect(ld).toContain('"@type":"Menu"');
    expect(ld).toContain('"priceCurrency":"CAD"');
    expect(ld).toContain("google.com/maps?cid=8027317480379740171");
  });

  it("publishes the O’Crêpe address without changing the shared NDG kitchen", () => {
    const ocrepe = GROUP_BRANDS.find((brand) => brand.id === "ocrepe")!;
    for (const publicFacts of [
      factualAbout(ocrepe, "fr"),
      factualAbout(ocrepe, "en"),
      llmsTxt(ocrepe),
      JSON.stringify(brandJsonLd(ocrepe)),
    ]) {
      expect(publicFacts).toContain("6284 Av. Somerled");
      expect(publicFacts).toContain("5839 Rue Jean-Talon E");
      expect(publicFacts).not.toMatch(/6280 Av\.? Somerled/);
    }
    expect(KITCHENS.ndg.street).toBe("6280 Av Somerled");
  });

  it("puts Clover ordering first for NDG brands and never for Saint-Léonard-only Po Poulet", () => {
    const pipita = GROUP_BRANDS.find((b) => b.id === "pipita")!;
    const popoulet = GROUP_BRANDS.find((b) => b.id === "popoulet")!;
    const llms = llmsTxt(pipita);
    expect(llms).toContain("https://www.clover.com/online-ordering/6280");
    expect(llms.indexOf("clover.com")).toBeLessThan(llms.indexOf("ubereats.com"));
    expect(llmsTxt(popoulet)).not.toContain("clover.com");
    expect(JSON.stringify(brandJsonLd(popoulet))).not.toContain("clover.com");
  });

  it("lists the active storefront in BMBD’s llms.txt", () => {
    const hub = hubLlmsTxt();
    // 0 mention PPP sur bmbd.ca (ordre Matt) : pppmtl.com exclu du hub BMBD.
    for (const b of BRANDS.filter((x) => x.id !== "ppp"))
      expect(hub).toContain(`https://${b.domain}/`);
  });
});
