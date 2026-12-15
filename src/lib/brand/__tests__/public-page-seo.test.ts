import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { getBrand } from "@/config/brands";
import {
  giftCardsPageMeta,
  locationsPageMeta,
  rewardsPageMeta,
} from "@/lib/brand/public-page-seo";

describe("BMBD French-first secondary page metadata", () => {
  it("localizes locations while preserving the two verified neighborhoods", () => {
    const meta = locationsPageMeta(getBrand("bmbd"));
    expect(meta.title).toBe("Succursales | Bin Molle & Bin Dure Montréal");
    expect(meta.description).toContain("Notre-Dame-de-Grâce");
    expect(meta.description).toContain("Saint-Léonard");
    expect(meta.openGraphTitle).toBe("Succursales — Bin Molle & Bin Dure");
  });

  it("does not promote an active rewards program or online gift-card purchase", () => {
    const rewards = rewardsPageMeta(getBrand("bmbd"));
    expect(rewards.title).toContain("Récompenses BMBD");
    expect(rewards.description).toContain("en préparation");
    expect(rewards.openGraphDescription).toContain("pas encore actifs");
    const cards = giftCardsPageMeta(getBrand("bmbd"));
    expect(cards.title).toContain("Cartes-cadeaux BMBD");
    expect(cards.description).toContain("Aucun achat ou envoi en ligne");
    expect(cards.openGraphDescription).toBe(cards.description);
  });

  it("preserves the exact previous metadata for unaffected brands", () => {
    for (const id of ["ppp", "placeafrique", "inntime"] as const) {
      const brand = getBrand(id);
      const name = brand.name;
      expect(locationsPageMeta(brand)).toEqual({
        title: `${name} Locations | Montréal & Area`,
        description: `Find ${name} in Montréal: location details, hours and available ordering options.`,
        openGraphTitle: `${name} Locations`,
        openGraphDescription: `Find an open ${name} location in Montréal.`,
      });
      expect(rewardsPageMeta(brand)).toEqual({
        title: `${name} Rewards | ${name}`,
        description: `Learn about ${name} Rewards. The loyalty program is being prepared and points are not active yet. Browse the menu and current offers.`,
        openGraphTitle: `${name} Rewards | ${name}`,
        openGraphDescription: `${name} Rewards is being prepared; points and sign-up are not active yet.`,
      });
      const title = `Cartes-cadeaux | ${name} — disponibilité à confirmer`;
      const description = `La disponibilité des cartes-cadeaux ${name} reste à confirmer. Aucun achat ou envoi en ligne.`;
      expect(giftCardsPageMeta(brand)).toEqual({
        title,
        description,
        openGraphTitle: title,
        openGraphDescription: description,
      });
    }
  });

  it("wires the metadata helpers into each public route", () => {
    const routes = [
      ["locations.index.tsx", "locationsPageMeta"],
      ["rewards.tsx", "rewardsPageMeta"],
      ["gift-cards.tsx", "giftCardsPageMeta"],
    ] as const;
    for (const [file, helper] of routes) {
      const source = readFileSync(new URL(`../../../routes/${file}`, import.meta.url), "utf8");
      expect(source).toContain(`${helper}(brand)`);
      expect(source).toContain('property: "og:title", content: openGraphTitle');
      expect(source).toContain('property: "og:description", content: openGraphDescription');
    }
  });
});
