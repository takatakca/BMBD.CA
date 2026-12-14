import { NDG_LOCATION_ID } from "@/config/locations";
import { getBrand, type BrandId } from "@/config/brands";
import { selectedBrandLocationId } from "@/lib/brand/selected-location";

/**
 * The shared Clover cart is available only to brands that explicitly declare
 * the NDG kitchen, and only while NDG is the selected storefront. Saint-Léonard
 * has no integrated Clover checkout; do not silently route it into the NDG cart.
 */
export function canUseIntegratedCart(
  brandId: BrandId,
  selectedLocationId: string | null | undefined,
): boolean {
  const brand = getBrand(brandId);
  const resolvedLocationId = selectedBrandLocationId(brand, selectedLocationId ?? "");
  return (
    resolvedLocationId === NDG_LOCATION_ID &&
    brand.kitchens.some((kitchen) => kitchen.kitchen === "ndg")
  );
}
