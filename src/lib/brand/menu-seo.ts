import type { Brand } from "@/config/brands";

/**
 * BMBD and Place Afrique use a French-first public presentation.
 * Do not silently change the metadata of the other brands sharing BMBD.
 */
export function menuPageTitles(brand: Brand): {
  title: string;
  openGraphTitle: string;
} {
  if (brand.id === "bmbd" || brand.id === "placeafrique") {
    return {
      title: `Menu complet | ${brand.name} Montréal`,
      openGraphTitle: `Menu complet — ${brand.name} Montréal`,
    };
  }

  return {
    title: `Full menu | ${brand.name} Montréal`,
    openGraphTitle: `Full Menu — ${brand.name} Montréal`,
  };
}


/** Match BMBD's French-default order page without changing other host brands. */
export function orderPageMeta(brand: Brand): { title: string; description: string } {
  if (brand.id === "bmbd") {
    return {
      title: `Commander | ${brand.name} — Cueillette et livraison`,
      description: `Consultez le menu de ${brand.name} et vérifiez les options de cueillette ou de livraison disponibles avant de commander.`,
    };
  }
  return {
    title: `Order online | ${brand.name} — Pickup & Delivery`,
    description: `Browse the ${brand.name} menu. Check the available kitchen and pickup or delivery options before ordering.`,
  };
}
