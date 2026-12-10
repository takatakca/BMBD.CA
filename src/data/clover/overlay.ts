/**
 * Real Clover data on the site's own items. The site keeps its ids, categories, rails, names and wording; each
 * slot gets the price, the options, the availability and the photo of the Clover item named in
 * `src/config/clover-item-map.ts`. Isomorphic (no secrets): the snapshot is the public menu.
 */
import snapshotJson from "./inventory.snapshot.json";
import { cloverPhotoIds } from "./photos.generated";
import { cloverItemMap } from "@/config/clover-item-map";
import type { GeneratedItem, ModifierGroup } from "@/data/catalog-types";
import type { CloverInventory, CloverItem } from "@/lib/integration/providers/clover/catalog";
import { siteGroupsFor } from "@/lib/integration/providers/clover/site-groups";

export const cloverSnapshot = snapshotJson as CloverInventory;

const itemsById = new Map(cloverSnapshot.items.map((i) => [i.id, i]));
const slotBySite = new Map(cloverItemMap.map((s) => [s.site, s]));
const photos = new Set(cloverPhotoIds);

/** The Clover item id a site item is sold as, or undefined when the slot is not mapped. */
export function cloverSlotFor(siteItemId: string): string | undefined {
  return slotBySite.get(siteItemId)?.clover;
}

/** The Clover item behind a site item, or undefined when the slot is not mapped. */
export function cloverItemForSite(siteItemId: string): CloverItem | undefined {
  const id = cloverSlotFor(siteItemId);
  return id ? itemsById.get(id) : undefined;
}

// The v3 master assigns the same photo to both sizes of these recipes.
// Only share the image. The separate 14" SKU keeps its own price and options.
// The vegetarian photo includes fries, so it is not used for the 14" listing.
const sharedRecipePhotos = new Map([
  ["MA94T8HJVCM40", "X2501K0GG3NEM"], // Pepperoni
  ["CH90NGA9NDR7W", "DMXXWSMB26250"], // Shawarma
  ["1K48X4WH0KPB0", "8QY1VZ96HGJKR"], // Shish taouk
  ["QFCRG1Q716GVR", "81JCAM9M1V9QJ"], // Steak
  ["55JQW3ETTZRHW", "0Z5KZ937VXPGW"], // Poulet
  ["XATXFN638RDTT", "YVZKRHA5SZWCP"], // Gyros
  ["F2P3J8SMZ6B2A", "9CJ0N85E1WPNY"], // Tacos
]);

export function cloverPhotoUrl(cloverItemId: string, size: 1200 | 400 = 1200): string | null {
  const photoId = photos.has(cloverItemId) ? cloverItemId : sharedRecipePhotos.get(cloverItemId);
  return photoId && photos.has(photoId) ? `/menu/clover/${photoId}-${size}.webp` : null;
}

/** The item's Clover option groups, as the site shows them (see site-groups.ts). */
export function siteModifierGroups(cloverItemId: string): ModifierGroup[] {
  return siteGroupsFor(cloverSnapshot, cloverItemId);
}

/** The old copy promised the kitchen would price the extras; Clover prices them now. */
const PRICED_BY_KITCHEN =
  /\s*(Extras are confirmed and priced by the kitchen\.|Les extras sont confirmés et facturés par la cuisine\.)/g;

export interface CloverMenuFields {
  /** Null = this site slot has no Clover item: it is shown as unavailable and cannot be ordered. */
  cloverItemId: string | null;
  isAvailable: boolean;
}

/** One site item with its Clover price, options, photo and availability. */
export function withClover<T extends GeneratedItem>(item: T): T & CloverMenuFields {
  const clover = cloverItemForSite(item.id);
  if (!clover) return { ...item, cloverItemId: null, isAvailable: false };
  return {
    ...item,
    price: clover.price / 100,
    compareAtPrice: null,
    descriptionFr: clover.description ?? item.descriptionFr.replace(PRICED_BY_KITCHEN, ""),
    descriptionEn: item.descriptionEn.replace(PRICED_BY_KITCHEN, ""),
    image: cloverPhotoUrl(clover.id) ?? item.image,
    modifierGroups: siteModifierGroups(clover.id),
    cloverItemId: clover.id,
    isAvailable: clover.available,
  };
}
