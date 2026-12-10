import { describe, expect, it } from "vitest";
import { getBrand, liveLinks, orderLinkUrl } from "@/config/brands";
import { dailySchedule, locationBySlug, supportsCart, NDG_LOCATION_ID } from "@/config/locations";
import { pppSocials } from "@/components/home/follow-ppp";
import { getPhonePickupOffers } from "@/data/phone-pickup-offers";
import { itemForClover } from "@/lib/brand/facts";
import { menuRepository } from "@/lib/menu-repository";

describe("BMBD public storefront", () => {
  const ndg = locationBySlug("ndg")!;
  const sl = locationBySlug("saint-leonard")!;
  it("keeps Saint-Léonard out of the NDG cart and links its own verified storefront", () => {
    expect(supportsCart(sl, NDG_LOCATION_ID)).toBe(false);
    expect(supportsCart(sl, sl.id)).toBe(false);
    expect(supportsCart(ndg, NDG_LOCATION_ID)).toBe(true);
    expect(supportsCart(ndg, null)).toBe(false);
    const link = liveLinks(getBrand("bmbd"), "st-leonard").find((l) => l.platform === "ubereats")!;
    expect(orderLinkUrl(link, "fr")).toBe(sl.ordering.uberEats);
    expect(sl.ordering.uberEats).toContain("saint-leonard/");
    expect(sl.ordering.uberEats).not.toEqual(ndg.ordering.uberEats);
  });
  it("uses all seven days and omits a daily claim if opening hours vary", () => {
    for (const store of [ndg, sl]) {
      expect(dailySchedule(store)?.fr).toBe("Tous les jours de 11 h à 23 h");
      expect(dailySchedule(store)?.schema).toBe("Mo-Su 11:00-23:00");
      expect(
        dailySchedule({ ...store, openingHours: { ...store.openingHours, sunday: [] } }),
      ).toBeNull();
    }
  });
  it("offers three pickup promotions outside the cart and uses active sweets", () => {
    const offers = getPhonePickupOffers(ndg.id);
    expect(offers.map((i) => i.price)).toEqual([16.99, 40.99, 59.99]);
    expect(offers.every((i) => !i.cloverItemId)).toBe(true);
    expect(menuRepository.getItems(ndg.id)).toHaveLength(192);
    for (const id of getBrand("bmbd").menu.flatMap((r) => r.items))
      expect(itemForClover(id), id).not.toBeNull();
  });
  it("renders social links only for configured destinations", () => {
    expect(pppSocials.length).toBeGreaterThan(0);
    for (const social of pppSocials) expect(social.href).toMatch(/^https:\/\//);
  });
});
