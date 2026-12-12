import { currentBrand } from "./current";

/** Only for storefront name slots in legacy shared copy. Keep the original
 * long/short forms for other domains, and never rewrite contact details. */
export function storefrontName(original: "BMBD" | "Bin Molle & Bin Dure" = "BMBD"): string {
  const brand = currentBrand();
  return brand.id === "bolon" ? brand.name : original;
}
