import { describe, expect, it } from "vitest";
import { cloverSnapshot } from "@/data/clover/overlay";
import { normalizeCloverInventory } from "@/lib/integration/providers/clover/catalog";
import { priceCloverCart } from "@/lib/integration/providers/clover/checkout";

const cat = { id: "C1", name: "Desserts" };
const item = {
  id: "CAKE",
  name: "Fixture cake",
  price: 1000,
  categories: { elements: [cat] },
  modifierGroups: { elements: [{ id: "G1" }] },
};
const options = [
  { id: "M1", name: "Vanilla", price: 0, available: true },
  { id: "M2", name: "Chocolate", price: 125, available: true },
];
const requiredGroup = {
  id: "G1",
  name: "Fixture flavour",
  minRequired: 2,
  maxAllowed: 2,
  modifiers: { elements: options },
};

function inventory(modifierGroups: unknown[]) {
  return normalizeCloverInventory(
    { items: [item], categories: [cat], modifierGroups },
    { source: "fixture", now: "2026-12-13T00:00:00Z" },
  );
}

function price(inv: ReturnType<typeof inventory>, selections: Record<string, string> = {}) {
  return priceCloverCart(
    [{ siteItemId: "fixture-cake", quantity: 1, notes: "", selections }],
    inv,
    () => "CAKE",
  );
}

describe("Clover required option availability", () => {
  it("keeps a valid merchant minimum and prices the selected options", () => {
    const inv = inventory([requiredGroup]);
    expect(inv.items[0]?.available).toBe(true);
    expect(inv.modifierGroups[0]).toMatchObject({ min: 2, max: 2 });
    expect(price(inv, { G1: "vanilla" })).toMatchObject({ ok: false, code: "menu_changed" });
    expect(price(inv, { G1: "vanilla,chocolate" })).toMatchObject({ ok: true, subtotal: 1125 });
  });

  it.each([
    ["missing", []],
    ["empty required", [{ ...requiredGroup, modifiers: { elements: [] } }]],
    [
      "too few available",
      [
        {
          ...requiredGroup,
          modifiers: { elements: [options[0], { ...options[1], available: false }] },
        },
      ],
    ],
    ["minimum exceeds maximum", [{ ...requiredGroup, maxAllowed: 1 }]],
    ["minimum exceeds total", [{ ...requiredGroup, minRequired: 3 }]],
  ] as const)("blocks a cake with an impossible %s group", (_reason, groups) => {
    const inv = inventory([...groups]);
    expect(inv.items[0]?.available).toBe(false);
    expect(price(inv)).toMatchObject({ ok: false, code: "item_unavailable" });
  });

  it("allows a known empty optional group without inventing a mandatory choice", () => {
    const inv = inventory([{ ...requiredGroup, minRequired: 0, modifiers: { elements: [] } }]);
    expect(inv.items[0]).toMatchObject({ available: true, modifierGroupIds: [] });
    expect(price(inv)).toMatchObject({ ok: true, subtotal: 1000 });
  });

  it("rejects an orphan reference in a previously normalized inventory", () => {
    const inv = inventory([requiredGroup]);
    expect(price({ ...inv, modifierGroups: [] })).toMatchObject({
      ok: false,
      code: "menu_changed",
    });
  });

  it("rejects a previously normalized minimum that would be reduced by projection", () => {
    const inv = inventory([requiredGroup]);
    const changed = {
      ...inv,
      modifierGroups: inv.modifierGroups.map((group) => ({
        ...group,
        modifiers: group.modifiers.map((modifier, index) => ({
          ...modifier,
          available: index === 0,
        })),
      })),
    };
    expect(price(changed, { G1: "vanilla" })).toMatchObject({
      ok: false,
      code: "item_unavailable",
    });
  });

  it("does not silently discard a mandatory group that the customer UI excludes", () => {
    const inv = inventory([{ ...requiredGroup, name: "Desserts suggérés" }]);
    expect(price(inv)).toMatchObject({ ok: false, code: "item_unavailable" });
  });

  it("leaves the committed merchant snapshot intact", () => {
    expect(cloverSnapshot.items).toHaveLength(198);
    expect(cloverSnapshot.categories).toHaveLength(18);
    expect(cloverSnapshot.modifierGroups).toHaveLength(226);
    const groups = new Map(cloverSnapshot.modifierGroups.map((group) => [group.id, group]));
    for (const entry of cloverSnapshot.items.filter((row) => row.available)) {
      for (const id of entry.modifierGroupIds) {
        const group = groups.get(id);
        expect(group, entry.id).toBeDefined();
        if (!group) continue;
        expect(group.min).toBeLessThanOrEqual(group.max);
        expect(group.min).toBeLessThanOrEqual(group.modifiers.filter((m) => m.available).length);
      }
    }
  });
});
