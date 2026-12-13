import type { Brand } from "@/config/brands";

/**
 * Place Afrique uses the owner's French-first ON2GO presentation.
 * Do not silently change the metadata of the other brands sharing BMBD.
 */
export function menuPageTitles(brand: Brand): {
  title: string;
  openGraphTitle: string;
} {
  if (brand.id === "placeafrique") {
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
