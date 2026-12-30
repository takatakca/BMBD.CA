import type { Brand } from "@/config/brands";
import { currentBrand } from "./current";

const GROUP_NAMES = /Bin Molle & Bin Dure|BMBD/g;

/** Storefront name slots in shared copy: BMBD keeps its long/short forms,
 * every other domain shows its own name. Never use it on contact details. */
export function storefrontName(original: "BMBD" | "Bin Molle & Bin Dure" = "BMBD"): string {
  const brand = currentBrand();
  return brand.id === "bmbd" ? original : brand.name;
}

/** Shared copy written for BMBD, reworded for the storefront being visited. */
export function forStorefront(text: string, brand: Pick<Brand, "id" | "name"> = currentBrand()) {
  return brand.id === "bmbd" ? text : text.replace(GROUP_NAMES, () => brand.name);
}

/** The neighbourhood a storefront may announce: its own first kitchen, not always NDG. */
export function storefrontArea(brand: Pick<Brand, "id" | "kitchens"> = currentBrand()): string {
  const kitchens = brand.kitchens.map((k) => k.kitchen);
  return brand.id !== "bmbd" && kitchens.length > 0 && !kitchens.includes("ndg")
    ? "Saint-Léonard"
    : "NDG";
}
