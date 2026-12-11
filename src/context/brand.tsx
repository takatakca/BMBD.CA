import { createContext, useContext, useMemo, type ReactNode } from "react";
import {
  DEFAULT_BRAND_ID,
  KITCHENS,
  getBrand,
  liveLinks,
  orderLinkUrl,
  PLATFORM_NAMES,
  type Brand,
  type BrandId,
  type BrandRail,
  type Kitchen,
  type OrderLink,
} from "@/config/brands";
import { itemForClover } from "@/lib/brand/facts";
import type { MenuItem } from "@/data/menu";

export { itemForClover };
import { orderingChannels, type OrderingChannelConfig } from "@/config/external-presence";
import {
  NDG_LOCATION_ID,
  SAINT_LEONARD_LOCATION_ID,
  locationById,
  type RestaurantLocation,
} from "@/config/locations";
import { useSelectedRestaurantLocation } from "@/context/ppp-store";
import { selectedBrandLocationId } from "@/lib/brand/selected-location";

const BrandContext = createContext<Brand>(getBrand(DEFAULT_BRAND_ID));

/** The brand picked by the domain (root route `beforeLoad`), for every component below. */
export function BrandProvider({ brandId, children }: { brandId: BrandId; children: ReactNode }) {
  const brand = useMemo(() => getBrand(brandId), [brandId]);
  return <BrandContext.Provider value={brand}>{children}</BrandContext.Provider>;
}

export function useBrand(): Brand {
  return useContext(BrandContext);
}

/**
 * The persisted selector is shared with BMBD. On franchise domains, resolve it
 * only to a kitchen listed by that brand; default to its first declared kitchen.
 */
export function useSelectedBrandKitchenLocation(): RestaurantLocation {
  const brand = useBrand();
  const selected = useSelectedRestaurantLocation();
  const selectedId = selectedBrandLocationId(brand, selected.id);
  return locationById(selectedId) ?? selected;
}

/** PPP keeps its own home page and links; every other brand uses the franchise front. */
export function useIsPPP(): boolean {
  return useBrand().id === DEFAULT_BRAND_ID;
}

export function railItems(rail: BrandRail): MenuItem[] {
  return rail.items.map(itemForClover).filter((i): i is MenuItem => i !== null);
}

/** The brand's own dishes, rail by rail. */
export function useBrandRails(): Array<{ rail: BrandRail; items: MenuItem[] }> {
  const brand = useBrand();
  return useMemo(() => brand.menu.map((rail) => ({ rail, items: railItems(rail) })), [brand]);
}

export interface BrandKitchenView {
  kitchen: Kitchen;
  links: Array<{ link: OrderLink; name: string; url: string }>;
}

/** The brand's kitchens with their live store links in the visitor's language. */
export function brandKitchens(brand: Brand, lang: "en" | "fr" | "es"): BrandKitchenView[] {
  return brand.kitchens.map(({ kitchen }) => ({
    kitchen: KITCHENS[kitchen],
    links: liveLinks(brand, kitchen).map((link) => ({
      link,
      name: PLATFORM_NAMES[link.platform],
      url: orderLinkUrl(link, lang),
    })),
  }));
}

const PLATFORM_TO_CHANNEL = { ubereats: "uber_eats", doordash: "doordash", skip: "skip" } as const;

/**
 * Resolve marketplace links for the *selected* restaurant, not for another kitchen
 * of the same brand. A missing/unknown selection fails closed: never fall back to
 * the first active merchant link from a different location.
 *
 * Kept pure so NDG/Saint-Léonard routing can be regression-tested without a browser.
 */
export function orderingChannelsForSelectedLocation(
  brand: Brand,
  lang: "en" | "fr" | "es",
  location?: RestaurantLocation,
): OrderingChannelConfig[] {
  if (!location) return [];

  // The selected store is from config/locations.ts; only these two ids map to kitchens.
  const kitchen: Kitchen["id"] | null =
    location.id === NDG_LOCATION_ID
      ? "ndg"
      : location.id === "loc-saint-leonard"
        ? "st-leonard"
        : null;
  if (!kitchen) return [];

  // BMBD retains its verified per-location links from the existing location registry.
  if (brand.id === DEFAULT_BRAND_ID) {
    const urls = {
      uber_eats: location.ordering.uberEats,
      doordash: location.ordering.doorDash,
      skip: location.ordering.skip,
    };
    return orderingChannels.flatMap((channel) => {
      const orderingUrl = urls[channel.id];
      return orderingUrl ? [{ ...channel, orderingUrl }] : [];
    });
  }

  // A franchise can advertise only live links belonging to its selected kitchen.
  // A closed/unavailable storefront is never substituted with another location.
  if (!brand.kitchens.some((store) => store.kitchen === kitchen)) return [];
  const seen = new Set<string>();
  const out: OrderingChannelConfig[] = [];
  for (const link of liveLinks(brand, kitchen)) {
    const id = PLATFORM_TO_CHANNEL[link.platform];
    if (seen.has(id)) continue;
    seen.add(id);
    const base = orderingChannels.find((c) => c.id === id);
    out.push({
      id,
      name: PLATFORM_NAMES[link.platform],
      orderingUrl: orderLinkUrl(link, lang),
      supportUrl: base?.supportUrl ?? "",
      trackingUrl: base?.trackingUrl ?? "",
      logo: base?.logo ?? null,
      labelEn: `Order on ${PLATFORM_NAMES[link.platform]}`,
      labelFr: `Commander sur ${PLATFORM_NAMES[link.platform]}`,
    });
  }
  return out;
}

/** Marketplace links from the selected kitchen, or none when unverified/unavailable. */
export function useOrderingChannels(
  lang: "en" | "fr" | "es",
  location?: RestaurantLocation,
): OrderingChannelConfig[] {
  const brand = useBrand();
  return useMemo(
    () => orderingChannelsForSelectedLocation(brand, lang, location),
    [brand, lang, location],
  );
}
