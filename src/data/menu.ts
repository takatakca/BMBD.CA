const foodPizza =
  "https://raw.githubusercontent.com/takatakca/pppmtl/3569fd580ee84d69941e248d56e3a58cc8f4a5d7/src/assets/food-pizza.jpg"; // photo réelle PPP (raw épinglé, binaire non poussable via connecteur)
const foodChicken =
  "https://raw.githubusercontent.com/takatakca/pppmtl/3569fd580ee84d69941e248d56e3a58cc8f4a5d7/src/assets/food-chicken.jpg"; // photo réelle PPP (raw épinglé, binaire non poussable via connecteur)
const foodPoutine =
  "https://raw.githubusercontent.com/takatakca/pppmtl/3569fd580ee84d69941e248d56e3a58cc8f4a5d7/src/assets/food-poutine.jpg"; // photo réelle PPP (raw épinglé, binaire non poussable via connecteur)
const foodPita =
  "https://raw.githubusercontent.com/takatakca/pppmtl/3569fd580ee84d69941e248d56e3a58cc8f4a5d7/src/assets/food-pita.jpg"; // photo réelle PPP (raw épinglé, binaire non poussable via connecteur)
const foodBurger =
  "https://raw.githubusercontent.com/takatakca/pppmtl/3569fd580ee84d69941e248d56e3a58cc8f4a5d7/src/assets/food-burger.jpg"; // photo réelle PPP (raw épinglé, binaire non poussable via connecteur)
const foodDessert =
  "https://raw.githubusercontent.com/takatakca/pppmtl/3569fd580ee84d69941e248d56e3a58cc8f4a5d7/src/assets/food-dessert.jpg"; // photo réelle PPP (raw épinglé, binaire non poussable via connecteur)
const comboPita =
  "https://raw.githubusercontent.com/takatakca/pppmtl/3569fd580ee84d69941e248d56e3a58cc8f4a5d7/src/assets/combo-pita.jpg"; // photo réelle PPP (raw épinglé, binaire non poussable via connecteur)
const comboBurger =
  "https://raw.githubusercontent.com/takatakca/pppmtl/3569fd580ee84d69941e248d56e3a58cc8f4a5d7/src/assets/combo-burger.jpg"; // photo réelle PPP (raw épinglé, binaire non poussable via connecteur)
const menuRotisserie =
  "https://raw.githubusercontent.com/takatakca/pppmtl/3569fd580ee84d69941e248d56e3a58cc8f4a5d7/src/assets/menu-rotisserie.jpg"; // photo réelle PPP (raw épinglé, binaire non poussable via connecteur)

import { pppBusiness } from "@/config/business";
import { externalPresence } from "@/config/external-presence";
import { generatedCategories } from "@/data/catalog.generated";
import { v3Catalog } from "@/data/bmbd-v3";
import { mostOrderedItemIds } from "@/data/collections.generated";
import { withClover } from "@/data/clover/overlay";
import type { ModifierChoice, ModifierGroup } from "@/data/catalog-types";

export type { ModifierChoice, ModifierGroup };

export type { Lang } from "@/i18n/types";
export type OrderMode = "pickup" | "delivery";

export interface MenuCategory {
  id: string;
  slug: string;
  nameEn: string;
  nameFr: string;
  /** Optional Spanish name. Absent = the English name is shown. */
  nameEs?: string;
  descriptionEn: string;
  descriptionFr: string;
  /** Optional Spanish description. Absent = the English description is shown. */
  descriptionEs?: string;
  aliasesEn: string[];
  aliasesFr: string[];
  /** Optional Spanish search aliases; trilingual synonyms also come from food-terms. */
  aliasesEs?: string[];
  image: string;
  sortOrder: number;
}

export interface MenuItem {
  id: string;
  categoryId: string;
  nameEn: string;
  nameFr: string;
  /** Optional Spanish name. Absent = the English name is shown. */
  nameEs?: string;
  descriptionEn: string;
  descriptionFr: string;
  /** Optional Spanish description. Absent = the English description is shown. */
  descriptionEs?: string;
  aliasesEn: string[];
  aliasesFr: string[];
  /** Optional Spanish search aliases; trilingual synonyms also come from food-terms. */
  aliasesEs?: string[];
  image: string;
  /** CAD. null when pricing is configured per location and not confirmed here. */
  price: number | null;
  /** Struck-through reference price when a configured promo is active. */
  compareAtPrice?: number | null;
  isAvailable: boolean;
  badges: Array<"popular" | "new" | "deal">;
  locationIds: string[];
  /** Clover's option groups for this item (min / max and option prices from Clover). */
  modifierGroups?: ModifierGroup[];
  /**
   * The Clover inventory item behind this site slot (`src/config/clover-item-map.ts`); null when the slot has
   * none, and then the item cannot be ordered online.
   */
  cloverItemId?: string | null;
}

export interface Offer {
  id: string;
  titleEn: string;
  titleFr: string;
  descriptionEn: string;
  descriptionFr: string;
  /** Optional Spanish description. Absent = the English description is shown. */
  descriptionEs?: string;
  image: string;
  price: number | null;
  compareAtPrice?: number | null;
  locationIds: string[];
  modes: OrderMode[];
  startsAt: string | null;
  endsAt: string | null;
}

export interface Location {
  id: string;
  slug: string;
  name: string;
  address: string;
  city: string;
  province: string;
  postalCode: string | null;
  phone: string | null;
  /** null when hours are not confirmed for this location. */
  hours: string | null;
  services: string[];
  channels: Array<{ id: string; label: string; kind: "direct" | "marketplace" | "surplus" }>;
  status: "open" | "coming-soon";
  /**
   * Customer handoff destinations. Every value is per-location and configurable;
   * `null` means "not configured yet" and the UI hides the shortcut.
   */
  links: {
    directPickupUrl: string | null;
    directDeliveryUrl: string | null;
    uberEatsUrl: string | null;
    doorDashUrl: string | null;
    skipUrl: string | null;
    tooGoodToGoUrl: string | null;
    phoneOrderNumber: string | null;
  };
}

const NDG = "loc-ndg-somerled";

export const categories: MenuCategory[] = generatedCategories.map((c) => ({ ...c }));

/**
 * 175 published NDG items across 17 categories, generated from the restaurant's
 * live ordering menu. Facts (names, prices, promos, option groups) are real;
 * customer-facing wording is PPP's own.
 */
/** Clover enrichment for a v3 article: price stays the v3 price; options, photo and availability come from Clover. */
function withV3(item: (typeof v3Catalog)[number]) {
  const c = withClover(item);
  // Ce qui est affiché = ce qui est facturé : pour un article commandable en ligne, le prix est celui de Clover.
  // Écart Oréo réglé 2026-12-10 (décision Matt : même prix que les autres gâteaux, 7,99 $) : le v3 portait
  // 8,00 $ par erreur, Clover avait déjà 7,99 $ — le v3 a été aligné sur 7,99 $, plus aucun écart.
  const price = c.cloverItemId && c.isAvailable ? c.price : item.price;
  return {
    ...c,
    price,
    descriptionFr: item.descriptionFr,
    descriptionEn: item.descriptionEn,
    image: c.image || item.image,
  };
}

const popularSet = new Set(mostOrderedItemIds);

/**
 * Every site item carries its Clover item's real price, options, photo and availability (`withClover`); the
 * names, categories and placement stay the site's own.
 */
export const menuItems: MenuItem[] = v3Catalog.map((generated) => {
  const i = withV3(generated);
  return {
    ...i,
    badges: [
      ...(popularSet.has(i.id) ? (["popular"] as const) : []),
      ...(i.compareAtPrice ? (["deal"] as const) : []),
    ] as MenuItem["badges"],
    locationIds: [NDG],
  };
});

/** Offer cards show the real Clover price and photo of the item they promote. */
function fromItem(itemId: string, fallbackImage: string) {
  const item = menuItems.find((i) => i.id === itemId);
  return { price: item?.price ?? null, image: item?.image ?? fallbackImage };
}

export const offers: Offer[] = [
  {
    id: "off-3mcx",
    titleEn: "3 pc chicken + fries + coleslaw + Pepsi",
    titleFr: "3 MCX poulet + frites + salade de chou + Pepsi",
    descriptionEn: "The 3-piece fried chicken combo: fries, sauce, coleslaw and a Pepsi.",
    descriptionFr: "Le combo poulet frit 3 morceaux : frites, sauce, salade de chou et Pepsi.",
    ...fromItem("3-mcx-frites-sauce-salade-de-chou-pepsi", foodChicken),
    compareAtPrice: null,
    locationIds: [NDG],
    modes: ["pickup", "delivery"],
    startsAt: null,
    endsAt: null,
  },
  {
    id: "off-4mcx",
    titleEn: "4 pc chicken + fries + coleslaw + Pepsi",
    titleFr: "4 MCX poulet + frites + salade de chou + Pepsi",
    descriptionEn: "The 4-piece fried chicken combo: fries, sauce, coleslaw and a Pepsi.",
    descriptionFr: "Le combo poulet frit 4 morceaux : frites, sauce, salade de chou et Pepsi.",
    ...fromItem("4-mcx-frites-sauce-salade-de-chou-pepsi", foodChicken),
    compareAtPrice: null,
    locationIds: [NDG],
    modes: ["pickup", "delivery"],
    startsAt: null,
    endsAt: null,
  },
  {
    id: "off-poutine",
    titleEn: "Classic Poutine",
    titleFr: "Poutine classique",
    descriptionEn: "Fries, cheese curds and gravy — mini to large.",
    descriptionFr: "Frites, fromage en grains et sauce — mini à grande.",
    ...fromItem("poutine-classique", foodPoutine),
    compareAtPrice: null,
    locationIds: [NDG],
    modes: ["pickup", "delivery"],
    startsAt: null,
    endsAt: null,
  },
];

export const locations: Location[] = [
  {
    id: NDG,
    slug: "notre-dame-de-grace",
    name: `BMBD ${pppBusiness.shortLocationName}`,
    address: pppBusiness.address.line1,
    city: pppBusiness.address.city,
    province: pppBusiness.address.province,
    postalCode: pppBusiness.address.postalCode,
    phone: pppBusiness.phone.display,
    hours: null,
    services: ["Pickup", "Delivery", "Live music", "Sports", "Wi-Fi"],
    channels: [
      { id: "direct", label: "BMBD Direct", kind: "direct" },
      { id: "ubereats", label: "Uber Eats", kind: "marketplace" },
      { id: "doordash", label: "DoorDash", kind: "marketplace" },
      { id: "skip", label: "SkipTheDishes", kind: "marketplace" },
      { id: "tgtg", label: "Too Good To Go", kind: "surplus" },
    ],
    status: "open",
    links: {
      directPickupUrl: null,
      directDeliveryUrl: null,
      uberEatsUrl: externalPresence.ordering.uberEats,
      doorDashUrl: externalPresence.ordering.doorDash,
      skipUrl: externalPresence.ordering.skip,
      /** No confirmed NDG Too Good To Go listing — the MTL-Nord one is legacy. */
      tooGoodToGoUrl: null,
      phoneOrderNumber: pppBusiness.phone.e164,
    },
  },
];

export function categoryById(id: string) {
  return categories.find((c) => c.id === id);
}

export function itemsInCategory(categoryId: string) {
  return menuItems.filter((i) => i.categoryId === categoryId);
}
