/**
 * Répertoire des endroits où trouver BMBD en ligne.
 *
 * Strictly derived from `external-presence.ts` and `locations.ts` — no URL,
 * rating or review text is invented here. Records tied to the old
 * Montréal-Nord / Léger identity are marked `status: "legacy"` and must never
 * be presented as current NDG truth.
 */

import { externalPresence } from "@/config/external-presence";
import { NDG_LOCATION_ID, restaurantLocations } from "@/config/locations";

export type PresenceCategory = "social" | "review" | "directory" | "ordering" | "legacy";
export type PresenceStatus = "active" | "legacy" | "unverified";
export type PresenceIconKey =
  | "facebook"
  | "instagram"
  | "tiktok"
  | "x"
  | "google"
  | "yelp"
  | "tripadvisor"
  | "birdeye"
  | "resto-en-ligne"
  | "trustindex"
  | "too-good-to-go"
  | "order-online"
  | "setmore"
  | "linktree"
  | "uber-eats"
  | "doordash"
  | "skip";

export interface PresenceRecord {
  id: string;
  name: string;
  category: PresenceCategory;
  url: string | null;
  /** "brand" or a `RestaurantLocation.id`. */
  locationScope: "brand" | string;
  status: PresenceStatus;
  blurbEn: string;
  blurbFr: string;
  iconKey: PresenceIconKey;
}

const ndg = restaurantLocations.find((l) => l.id === NDG_LOCATION_ID)!;
const saintLeonard = restaurantLocations.find((l) => l.id === "loc-saint-leonard")!;

/** Seulement ce que la fiche maître BMBD confirme (balayage public 2026-11-05). Aucune URL inventée. */
export const presenceDirectory: PresenceRecord[] = [
  {
    id: "social-facebook-brand",
    name: "Facebook",
    category: "social",
    url: externalPresence.social.facebook,
    locationScope: "brand",
    status: "active",
    blurbEn: "BMBD's Facebook page — news and offers.",
    blurbFr: "La page Facebook de BMBD — nouvelles et offres.",
    iconKey: "facebook",
  },
  {
    id: "social-linktree",
    name: "Linktree",
    category: "social",
    url: externalPresence.social.linktree,
    locationScope: "brand",
    status: "active",
    blurbEn: "All BMBD links in one place.",
    blurbFr: "Tous les liens de BMBD au même endroit.",
    iconKey: "linktree",
  },
  {
    id: "review-google-ndg",
    name: "Google Maps — NDG",
    category: "review",
    url: externalPresence.discovery.google,
    locationScope: NDG_LOCATION_ID,
    status: "active",
    blurbEn: "Our NDG listing on Google Maps: directions, hours and reviews.",
    blurbFr: "Notre fiche NDG sur Google Maps : itinéraire, heures et avis.",
    iconKey: "google",
  },
  {
    id: "directory-yellowpages-ndg",
    name: "Pages Jaunes — NDG",
    category: "directory",
    url: externalPresence.discovery.yellowPagesNdg,
    locationScope: NDG_LOCATION_ID,
    status: "active",
    blurbEn: "Our NDG listing in the Yellow Pages directory.",
    blurbFr: "Notre fiche NDG dans l'annuaire Pages Jaunes.",
    iconKey: "google",
  },
  {
    id: "directory-yellowpages-sl",
    name: "Pages Jaunes — Saint-Léonard",
    category: "directory",
    url: externalPresence.discovery.yellowPagesSaintLeonard,
    locationScope: "loc-saint-leonard",
    status: "active",
    blurbEn: "Our Saint-Léonard listing in the Yellow Pages directory.",
    blurbFr: "Notre fiche Saint-Léonard dans l'annuaire Pages Jaunes.",
    iconKey: "google",
  },
  {
    id: "ordering-uber-ndg",
    name: "Uber Eats — NDG",
    category: "ordering",
    url: externalPresence.ordering.uberEats,
    locationScope: NDG_LOCATION_ID,
    status: "active",
    blurbEn: "Order our NDG menu on Uber Eats.",
    blurbFr: "Commandez notre menu NDG sur Uber Eats.",
    iconKey: "uber-eats",
  },
  {
    id: "ordering-uber-sl",
    name: "Uber Eats — Saint-Léonard",
    category: "ordering",
    url: externalPresence.ordering.uberEatsSaintLeonard,
    locationScope: "loc-saint-leonard",
    status: "active",
    blurbEn: "Order our Saint-Léonard menu on Uber Eats.",
    blurbFr: "Commandez notre menu Saint-Léonard sur Uber Eats.",
    iconKey: "uber-eats",
  },
];

export function presenceByCategory(category: PresenceCategory) {
  return presenceDirectory.filter((p) => p.category === category);
}

export function activePresence() {
  return presenceDirectory.filter((p) => p.status !== "legacy");
}

export function legacyPresence() {
  return presenceDirectory.filter((p) => p.status === "legacy");
}

/** Records that are current AND actually have a destination to send people to. */
export function livePresence(category?: PresenceCategory) {
  return presenceDirectory.filter(
    (p) => p.status !== "legacy" && !!p.url && (!category || p.category === category),
  );
}

/** Factual counts for the page header — derived, never hardcoded. */
export function presenceCounts() {
  const live = livePresence();
  return {
    total: live.length,
    social: live.filter((p) => p.category === "social").length,
    ordering: live.filter((p) => p.category === "ordering").length,
    reviews: live.filter((p) => p.category === "review" || p.category === "directory").length,
  };
}

/** Short, human location context for a record ("NDG", "Montréal-Nord"…). */
export function presenceLocationLabel(record: PresenceRecord): string | null {
  if (record.locationScope === "brand") return null;
  return restaurantLocations.find((l) => l.id === record.locationScope)?.neighborhood ?? null;
}

export { ndg, saintLeonard };
