import { DEFAULT_BRAND_ID, KITCHENS, type Brand, type KitchenId } from "@/config/brands";
import { NDG_LOCATION_ID, SAINT_LEONARD_LOCATION_ID } from "@/config/locations";

export interface BrandKitchenOption {
  kitchen: KitchenId;
  locationId: string;
  labelEn: string;
  labelFr: string;
}

/**
 * Only owner-declared kitchens are selectable on franchise domains.
 * Deliberately excludes BMBD address, phone, hours, reviews and order URLs.
 */
export function brandKitchenOptions(brand: Pick<Brand, "kitchens">): BrandKitchenOption[] {
  const seen = new Set<KitchenId>();
  return brand.kitchens.flatMap(({ kitchen }) => {
    if (seen.has(kitchen)) return [];
    seen.add(kitchen);
    const facts = KITCHENS[kitchen];
    return [
      {
        kitchen,
        locationId: kitchen === "ndg" ? NDG_LOCATION_ID : SAINT_LEONARD_LOCATION_ID,
        labelEn: facts.labelEn,
        labelFr: facts.labelFr,
      },
    ];
  });
}

/**
 * A public location detail route is visible only when the location maps to a
 * kitchen explicitly declared by the brand.
 */
export function brandCanViewLocation(
  brand: Pick<Brand, "kitchens">,
  locationId: string,
): boolean {
  return brandKitchenOptions(brand).some((option) => option.locationId === locationId);
}

/**
 * Resolve a persisted shared-store selection to a kitchen actually declared
 * for this brand. If it does not belong to the brand, use its first declared
 * kitchen; if no kitchen is declared, retain the current value and fail closed
 * in the order-channel resolver.
 */
export function selectedBrandLocationId(
  brand: Pick<Brand, "id" | "kitchens">,
  selectedLocationId: string,
): string {
  if (brand.id === DEFAULT_BRAND_ID) return selectedLocationId;
  const options = brandKitchenOptions(brand);
  return (
    options.find((option) => option.locationId === selectedLocationId)?.locationId ??
    options[0]?.locationId ??
    selectedLocationId
  );
}

/**
 * Public location cards must follow the same brand kitchen allowlist as the
 * selector and /locations. BMBD/PPP retain the shared registry; franchises
 * fail closed to only their explicitly declared kitchens.
 */
export function locationsForBrand<T extends { id: string }>(
  brand: Pick<Brand, "id" | "kitchens">,
  locations: readonly T[],
): T[] {
  if (brand.id === "bmbd" || brand.id === DEFAULT_BRAND_ID) return [...locations];
  const allowed = new Set(brandKitchenOptions(brand).map((option) => option.locationId));
  return locations.filter((location) => allowed.has(location.id));
}
