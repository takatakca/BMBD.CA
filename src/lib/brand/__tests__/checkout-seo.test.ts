import { describe, expect, it } from "vitest";
import { checkoutSeoForBrand } from "@/lib/brand/checkout-seo";

describe("checkout SEO isolation across shared brand hosts", () => {
  it("preserves the existing BMBD checkout wording exactly", () => {
    const meta = checkoutSeoForBrand({ id: "bmbd", name: "Bin Molle & Bin Dure" });
    expect(meta.title).toBe("Checkout | Bin Molle & Bin Dure NDG");
    expect(meta.description).toBe(
      "Review your BMBD order, choose pickup or delivery and confirm your details before finishing your order with the Notre-Dame-de-Grâce kitchen.",
    );
    expect(meta.ogDescription).toBe(
      "Review your BMBD order and confirm pickup or delivery details.",
    );
  });

  it("identifies Pi Pita instead of BMBD in title and social metadata", () => {
    const meta = checkoutSeoForBrand({ id: "pipita", name: "Pi Pita" });
    expect(meta.title).toBe("Checkout | Pi Pita");
    expect(meta.description).toContain("Pi Pita order");
    expect(meta.ogDescription).toContain("Pi Pita order");
    expect(Object.values(meta).join(" ")).not.toMatch(/BMBD|Bin Molle|bmbd\.ca/i);
  });

  it("uses each other host brand rather than inheriting Pi Pita or BMBD", () => {
    const names = [
      { id: "popoulet", name: "Po Poulet" },
      { id: "ooeuf", name: "O'oeuf déjeuner" },
    ] as const;
    for (const brand of names) {
      const meta = checkoutSeoForBrand(brand);
      expect(meta.title).toBe(`Checkout | ${brand.name}`);
      expect(meta.description).toContain(brand.name);
      expect(meta.ogDescription).toContain(brand.name);
      expect(Object.values(meta).join(" ")).not.toMatch(/BMBD|Bin Molle|Pi Pita/);
    }
  });
});
