import { describe, expect, it } from "vitest";
import { mythosMobileCatalog } from "@/lib/mobile/mythos-mobile-catalog.server";

describe("Read-only Mythos mobile catalogue", () => {
  it("returns the approved menu and kitchens with order and delivery capabilities disabled", () => {
    const origin = "https://mythosgo.on2go.ca";
    const catalog = mythosMobileCatalog(origin);

    expect(catalog.brands.map(({ id, url }) => ({ id, url }))).toEqual([
      { id: "mythos", url: origin },
    ]);
    expect(catalog.categories).toHaveLength(7);
    expect(Object.fromEntries(catalog.items.map(({ id, price }) => [id, price]))).toEqual({
      "assiette-gyros": 15.99,
      "assiette-souvlaki-porc": 16.99,
      "assiette-souvlaki-poulet": 16.99,
      "pita-wrap-gyros": 8.49,
      "pita-wrap-souvlaki-porc": 8.99,
      "pita-wrap-souvlaki-poulet": 8.99,
      "trio-12-2-assiettes-deux-brochettes-poulet-ou-porc-2": 39.99,
      "salade-grecque": 12.49,
      "poutine-gyros": 9,
      "pizza-gyros": 11.99,
      "sous-marin-gyros": 9.35,
      "2-fromage-feta": 2.79,
    });
    for (const item of catalog.items) {
      expect(item.orderable).toBe(false);
      expect(new URL(item.image).origin).toBe(origin);
      expect(item.name.es).toBeTruthy();
      expect(item.description.es).toBeTruthy();
    }
    expect(catalog.kitchens.map(({ id, hours }) => ({ id, hours }))).toEqual([
      { id: "ndg", hours: { opens: "11:00", closes: "23:00" } },
      { id: "st-leonard", hours: { opens: "11:00", closes: "23:00" } },
    ]);
    expect(catalog.locations.map(({ kitchen, delivery }) => ({ kitchen, delivery }))).toEqual([
      { kitchen: "ndg", delivery: false },
    ]);
    expect(catalog.offers).toEqual([]);
    expect(catalog.checkout).toMatchObject({
      onlineOrdering: false,
      card: false,
      interac: false,
      deliveryFeeCents: null,
      deliveryLocationSlugs: [],
      deliveryAreas: [],
    });
  });
});
