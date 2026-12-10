import { existsSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { MenuImage } from "@/components/menu/menu-item-image";
import { cloverPhotoUrl, cloverSnapshot } from "@/data/clover/overlay";
import { menuItems } from "@/data/menu";
import master from "@/data/menu.v3.json";

describe("BMBD recipe photos", () => {
  it("shares the verified recipe, never the smaller SKU, price or modifiers", () => {
    const base = cloverSnapshot.items.filter(
      (i) => i.name.startsWith("Sous-marin ") && !i.name.includes(" — "),
    );
    expect(base).toHaveLength(8);
    for (const small of base) {
      const title = small.name + ' — 14"';
      const large = cloverSnapshot.items.find((i) => i.name === title)!;
      const card = menuItems.find((i) => i.cloverItemId === large.id)!;
      expect(card.nameFr).toBe(title);
      expect(card.price).toBe(large.price / 100);
      expect(card.modifierGroups).toHaveLength(0);
      if (!["CH90NGA9NDR7W", "1K48X4WH0KPB0"].includes(large.id)) {
        expect(card.image).toBe(`/menu/clover/${large.id}-1200.webp`);
        continue;
      }
      const smallPhoto = master.items.find((i) => i.title === small.name + ' — 7"')?.image;
      expect(smallPhoto).toBeTruthy();
      expect(master.items.find((i) => i.title === title)?.image).toBe(smallPhoto);
      const option = cloverSnapshot.modifierGroups
        .filter((group) => small.modifierGroupIds.includes(group.id))
        .flatMap((group) => group.modifiers)
        .find((modifier) => modifier.name === "14 POUCE");
      expect(option?.available).toBe(true);
      expect(small.price + option!.price).toBe(large.price);
      for (const width of [400, 1200] as const) {
        const url = cloverPhotoUrl(large.id, width);
        expect(url).toBe(cloverPhotoUrl(small.id, width));
        expect(existsSync("public" + url)).toBe(true);
      }
      expect(card.image).toBe(cloverPhotoUrl(large.id));
    }
    expect(menuItems.filter((i) => i.image).length).toBeGreaterThanOrEqual(178);
  });

  it("omits absent images without attributing a product to NDG", () => {
    expect(cloverPhotoUrl("unknown")).toBeNull();
    expect(renderToStaticMarkup(<MenuImage src="" alt="Extra" />)).toBe("");
    const html = renderToStaticMarkup(
      <MenuImage src={cloverPhotoUrl("CH90NGA9NDR7W")} alt="Shawarma" variant="hero" />,
    );
    expect(html).toContain("DMXXWSMB26250-400.webp 400w");
    expect(html).toContain("DMXXWSMB26250-1200.webp 1200w");
  });
});
