import type { BrandId, Kitchen } from "@/config/brands";
import { NDG_LOCATION_ID, type RestaurantLocation } from "@/config/locations";

/** Public street address for a brand's location card, map or structured data. */
export function publicLocationStreet(
  brandId: BrandId,
  location: Pick<Kitchen, "id" | "street"> | Pick<RestaurantLocation, "id" | "address">,
): string {
  const restaurantLocation = "address" in location;
  const street = restaurantLocation ? location.address : location.street;
  const ndgId = restaurantLocation ? NDG_LOCATION_ID : "ndg";
  // COMPANY-INFORMATION.md specifies a separate public civic number for O’Crêpe.
  return brandId === "ocrepe" && location.id === ndgId ? "6284 Av. Somerled" : street;
}
