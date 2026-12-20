import { brandPhone, getBrand } from "@/config/brands";
import { NDG_LOCATION_ID } from "@/config/locations";
import { mythosPublicMenu } from "@/lib/brand/mythos-catalog";
import { mobileCatalog } from "./mobile-api.server";

/** The read-only menu for the existing Mythos aliases on BMBD. */
export function mythosMobileCatalog(origin: string) {
  const catalog = mobileCatalog(origin, { onlineOrdering: false, interac: false });
  const menu = mythosPublicMenu();
  const brand = getBrand("mythos");
  const phone = brandPhone(brand);
  const dishes = new Map(menu.items.map((item) => [item.id, item]));
  const items = catalog.items.flatMap((item) => {
    const copy = dishes.get(item.id);
    if (!copy) return [];
    return [
      {
        ...item,
        name: { en: copy.nameEn, fr: copy.nameFr, es: copy.nameEs },
        description: { en: copy.descriptionEn, fr: copy.descriptionFr, es: copy.descriptionEs },
        orderable: false,
        modifierGroups: copy.modifierGroups ?? [],
        search: [copy.nameEn, copy.nameFr, copy.nameEs ?? "", ...copy.aliasesEn, ...copy.aliasesFr]
          .join(" ")
          .toLowerCase(),
      },
    ];
  });
  const categories = menu.categories.map((category) => {
    const categoryItems = items.filter((item) => item.categoryId === category.id);
    return {
      id: category.id,
      slug: category.slug,
      name: { en: category.nameEn, fr: category.nameFr, es: category.nameEs },
      description: {
        en: category.descriptionEn,
        fr: category.descriptionFr,
        es: category.descriptionEs,
      },
      image: categoryItems[0]?.image ?? "",
      sortOrder: category.sortOrder,
      count: categoryItems.length,
    };
  });

  return {
    ...catalog,
    phone,
    categories,
    items,
    popularItemIds: catalog.popularItemIds.filter((id) => dishes.has(id)),
    offers: [],
    locations: catalog.locations
      .filter((location) => location.id === NDG_LOCATION_ID)
      .map((location) => ({
        ...location,
        name: `${brand.name} NDG`,
        phone: phone.e164,
        delivery: false,
        coords: null,
        mapsUrl: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(location.address)}`,
        rating: null,
        marketplaces: [],
      })),
    brands: catalog.brands
      .filter((entry) => entry.id === brand.id)
      .map((entry) => ({
        ...entry,
        url: origin,
      })),
    checkout: {
      ...catalog.checkout,
      deliveryFeeCents: null,
      deliveryLocationSlugs: [],
      deliveryAreas: [],
    },
  };
}
