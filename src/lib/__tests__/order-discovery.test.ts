import { describe, expect, it } from "vitest";
import { getPhonePickupOffers } from "@/data/phone-pickup-offers";
import { canAddCartLine } from "@/lib/cart";
import { menuRepository } from "@/lib/menu-repository";
import {
  categoryLabel,
  dessertSearches,
  orderCategories,
  orderFilters,
  resolveOrderLink,
} from "@/lib/order-discovery";
import { orderSearch } from "@/lib/order-links";
import { searchMenu } from "@/lib/search";

const locationId = "loc-ndg-somerled";

describe("BMBD search and order links", () => {
  it("starts with desserts, retains all available categories and handles stale links", () => {
    const categories = orderCategories(locationId);
    expect(categories[0]?.id).toBe("cat-desserts");
    expect(categoryLabel(categories[0]!, "es")).toBe("Postres");
    expect(categories).toHaveLength(menuRepository.getCategories(locationId).length);
    expect(resolveOrderLink(orderSearch(), locationId).category).toBe("cat-desserts");
    expect(resolveOrderLink({ category: "obsolete" }, locationId).category).toBe("cat-desserts");
    for (const { id } of categories) {
      expect(resolveOrderLink(orderSearch({ category: id }), locationId)).toMatchObject({
        category: id,
        item: null,
        query: "",
      });
    }
  });

  it.each(["fr", "en", "es"] as const)("finds orderable items for every %s suggestion", (lang) => {
    for (const suggestion of dessertSearches) {
      const link = resolveOrderLink(orderSearch({ q: suggestion[lang] }), locationId);
      const results = searchMenu(link.query, { lang, locationId });
      expect(results.items.length).toBeGreaterThan(0);
      const hit = results.items[0]!;
      expect(hit.categoryId).toBe(suggestion.en === "Slush" ? "cat-drinks" : "cat-desserts");
      expect(resolveOrderLink(orderSearch({ item: hit.id }), locationId)).toMatchObject({
        category: hit.categoryId,
        item: { id: hit.id },
        query: "",
      });
    }
  });

  it("rejects every phone-only offer, unknown links and items at a different location", () => {
    const offers = getPhonePickupOffers(locationId);
    expect(offers).toHaveLength(3);
    for (const offer of offers) {
      expect(resolveOrderLink({ item: offer.id }, locationId).item).toBeNull();
      expect(canAddCartLine(offer, 1, {}, locationId)).toBe(false);
      expect(
        searchMenu(offer.nameFr, { lang: "fr", locationId }).items.map((i) => i.id),
      ).not.toContain(offer.id);
    }
    expect(resolveOrderLink({ item: "unknown" }, locationId).item).toBeNull();
    expect(resolveOrderLink({ item: "gaufre" }, "other-store").item).toBeNull();
  });

  it("only counts a real price reduction as a deal even when a stale badge exists", () => {
    const waffle = menuRepository.getItem("gaufre")!;
    const sale = { ...waffle, price: 5, compareAtPrice: 6 };
    const groups = orderFilters([
      { ...waffle, badges: ["deal"], price: 5, compareAtPrice: null },
      { ...waffle, price: 5, compareAtPrice: 5 },
      { ...waffle, price: 5, compareAtPrice: 4 },
      { ...waffle, price: null, compareAtPrice: 6 },
      sale,
    ]);
    expect(groups.all).toHaveLength(5);
    expect(groups.deals).toEqual([sale]);
  });
});
