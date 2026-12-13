import type { Brand } from "@/config/brands";

/** Checkout page copy must follow the requested host brand, never the server's default brand. */
export function checkoutSeoForBrand(brand: Pick<Brand, "id" | "name">) {
  if (brand.id === "bmbd") {
    return {
      title: "Checkout | Bin Molle & Bin Dure NDG",
      description:
        "Review your BMBD order, choose pickup or delivery and confirm your details before finishing your order with the Notre-Dame-de-Grâce kitchen.",
      ogDescription: "Review your BMBD order and confirm pickup or delivery details.",
    };
  }

  return {
    title: `Checkout | ${brand.name}`,
    description: `Review your ${brand.name} order, choose pickup or delivery, and confirm your details before continuing with the restaurant.`,
    ogDescription: `Review your ${brand.name} order and confirm pickup or delivery details.`,
  };
}
