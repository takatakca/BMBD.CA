import { NDG_LOCATION_ID } from "@/config/locations";
import { getBrand, type BrandId } from "@/config/brands";

/**
 * The shared Clover cart is available only to brands that explicitly declare
 * the NDG kitchen, and only while NDG is the selected storefront. Saint-Léonard
 * has no integrated Clover checkout; do not silently route it into the NDG cart.
 */
export function canUseIntegratedCart(
  brandId: BrandId,
  selectedLocationId: string | null | undefined,
): boolean {
  if (selectedLocationId !== NDG_LOCATION_ID) return false;
  return getBrand(brandId).kitchens.some((kitchen) => kitchen.kitchen === "ndg");
}
