import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { MenuImage } from "@/components/menu/menu-item-image";

describe("BMBD menu image fallback", () => {
  it("does not invent an NDG label when a product has no image", () => {
    expect(renderToStaticMarkup(<MenuImage src="" alt="Produit sans photo" />)).toBe("");
    expect(renderToStaticMarkup(<MenuImage src={null} alt="Produit sans photo" />)).toBe("");
  });
});
