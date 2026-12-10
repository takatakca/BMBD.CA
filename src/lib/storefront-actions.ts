import { NDG_LOCATION_ID, type RestaurantLocation } from "@/config/locations";

/** Only NDG has an integrated cart. Marketplace URLs come from the selected storefront. */
export function storefrontActions(store: RestaurantLocation) {
  const { ordering } = store;
  const marketplaces = [
    { id: "ubereats", label: "Uber Eats", href: ordering.uberEats },
    { id: "doordash", label: "DoorDash", href: ordering.doorDash },
    { id: "skip", label: "SkipTheDishes", href: ordering.skip },
  ].flatMap((c) => (c.href ? [{ ...c, href: c.href }] : []));
  return {
    direct: store.id === NDG_LOCATION_ID && store.lifecycleStatus === "open" && ordering.direct,
    marketplaces,
  };
}
