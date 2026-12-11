import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const orderYourWay = readFileSync(new URL("../order-your-way.tsx", import.meta.url), "utf8");
const rewards = readFileSync(new URL("../rewards.tsx", import.meta.url), "utf8");
const giftCard = readFileSync(new URL("../gift-card-block.tsx", import.meta.url), "utf8");
const socialBand = readFileSync(new URL("../fresh-from-ppp.tsx", import.meta.url), "utf8");
const hero = readFileSync(new URL("../hero.tsx", import.meta.url), "utf8");
const locationSheet = readFileSync(
  new URL("../../layout/location-sheet.tsx", import.meta.url),
  "utf8",
);
const rewardsRoute = readFileSync(new URL("../../../routes/rewards.tsx", import.meta.url), "utf8");
const orderRoute = readFileSync(new URL("../../../routes/order.tsx", import.meta.url), "utf8");
const orderSheet = readFileSync(
  new URL("../../layout/order-sheet.tsx", import.meta.url),
  "utf8",
);
const mobileOrderBar = readFileSync(
  new URL("../../layout/mobile-order-bar.tsx", import.meta.url),
  "utf8",
);
const hero = readFileSync(new URL("../hero.tsx", import.meta.url), "utf8");
const locationSheet = readFileSync(
  new URL("../../layout/location-sheet.tsx", import.meta.url),
  "utf8",
);
const orderSheet = readFileSync(
  new URL("../../layout/order-sheet.tsx", import.meta.url),
  "utf8",
);
const mobileOrderBar = readFileSync(
  new URL("../../layout/mobile-order-bar.tsx", import.meta.url),
  "utf8",
);

describe("shared homepage brand isolation", () => {
  it("gets marketplace destinations from the selected brand, never BMBD's global list", () => {
    expect(orderYourWay).toContain("useOrderingChannels(lang, selected)");
    expect(orderYourWay).toContain("channels.length > 0");
    expect(orderYourWay).not.toContain(
      'import { orderingChannels } from "@/config/external-presence"',
    );
  });

  it("uses the current brand in order, rewards and gift-card copy", () => {
    for (const source of [orderYourWay, rewards, giftCard]) {
      expect(source).toContain("useBrand()");
      expect(source).toContain('brand.id === "bmbd" ? "BMBD" : brand.name');
    }
    expect(orderYourWay).not.toContain("Order direct with BMBD");
    expect(rewards).not.toContain("BMBD Rewards is in preparation");
    expect(giftCard).not.toContain("Give BMBD.");
    expect(giftCard).toContain("{brand.name} · Montréal");
  });

  it("never shows BMBD-only social posts or ratings on another brand's site", () => {
    expect(socialBand).toContain('if (brand.id !== "bmbd") return null;');
    expect(hero).toContain('brand.id === "bmbd" && pppBusiness.googleProfile.rating != null');
    expect(hero).toContain("KITCHENS[kitchen].labelFr");
  });

  it("uses the current domain brand in location labels and page metadata", () => {
    expect(locationSheet).toContain("t(`Your ${brandLabel}`, `Votre ${brandLabel}`)");
    expect(rewardsRoute).toContain("currentBrand()");
    expect(rewardsRoute).toContain("useBrand()");
    expect(orderRoute).toContain("currentBrand()");
    expect(orderRoute).not.toContain("Order Online | Bin Molle & Bin Dure NDG");

  it("never presents the shared BMBD NDG selector on a franchise domain", () => {
    expect(hero).toContain("brandKitchenOptions(brand)");
    expect(hero).toContain("selectedBrandKitchen.id");
    expect(hero).toContain('brand.id === "bmbd"');
    expect(locationSheet).toContain('brand.id === "bmbd" ?');
    expect(locationSheet).toContain("<BrandKitchenGroup");
    expect(locationSheet).toContain("brandKitchenOptions(brand)");
    expect(locationSheet).toContain("option.labelFr");
    expect(orderSheet).toContain("useSelectedBrandKitchenLocation()");
    expect(mobileOrderBar).toContain("useSelectedBrandKitchenLocation()");
    expect(orderYourWay).toContain("useSelectedBrandKitchenLocation()");
  });
  it("uses brand-declared kitchens instead of the shared BMBD NDG selector", () => {
    expect(hero).toContain("brandKitchenOptions(brand)");
    expect(hero).toContain("selectedBrandKitchen.id");
    expect(hero).toContain('brand.id === "bmbd"');
    expect(locationSheet).toContain('brand.id === "bmbd" ?');
    expect(locationSheet).toContain("<BrandKitchenGroup");
    expect(locationSheet).toContain("brandKitchenOptions(brand)");
    expect(orderSheet).toContain("useSelectedBrandKitchenLocation()");
    expect(mobileOrderBar).toContain("useSelectedBrandKitchenLocation()");
    expect(orderYourWay).toContain("useSelectedBrandKitchenLocation()");
  });
  });
});
