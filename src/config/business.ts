/**
 * Canonical customer-facing business record for this PPP website.
 *
 * Single source of truth: no component may hardcode the address, phone,
 * Google identity or social URLs. Values marked `null` are NOT confirmed and
 * must render as a truthful fallback rather than an invented value.
 */

import { currentBrandSameAs } from "@/config/external-presence";

export interface GoogleProfileSnapshot {
  /** Owner-supplied Google listing values. Replace with a live sync later. */
  rating: number | null;
  reviewCount: number | null;
  priceRange: string | null;
  /** ISO date of the last verified read of the Google listing. */
  lastSyncedAt: string | null;
}

export type DayKey =
  "monday" | "tuesday" | "wednesday" | "thursday" | "friday" | "saturday" | "sunday";

export interface HoursConfig {
  /** null = weekly hours not confirmed yet. Never invent a schedule. */
  weekly: Record<DayKey, { opens: string; closes: string }[]> | null;
  specialHours: Array<{ date: string; opens: string; closes: string }> | null;
  holidayHours: Array<{ date: string; label: string; closed: boolean }> | null;
  temporaryClosure: { from: string; to: string | null; reason: string } | null;
  /** Short status string as last seen on the Google listing. */
  currentStatusNote: string | null;
}

const e164 = "+14509994999";

export const pppBusiness = {
  brandName: "Bin Molle & Bin Dure",
  locationName: "Notre Dame de Grace",
  shortLocationName: "NDG",
  displayName: "Bin Molle & Bin Dure (Notre-Dame-de-Grâce)",
  neighbourhood: "Notre-Dame-de-Grâce",

  address: {
    line1: "6280 Av. Somerled",
    city: "Montréal",
    province: "QC",
    postalCode: "H3X 2B6",
    country: "Canada",
    get oneLine() {
      return "6280 Av. Somerled, Montréal, QC H3X 2B6";
    },
  },

  phone: {
    display: "(450) 999-4999",
    e164,
    href: `tel:${e164}`,
  },

  /** Dedicated AI ordering line — null until provisioned. */
  aiOrderPhone: null as { display: string; e164: string; href: string } | null,

  email: "bmbd.ca@gmail.com",
  website: "https://bmbd.ca/",

  google: {
    fid: "0x4cc9175b1a2bc6a1:0x4f6f3873a6dad8d1",
    ludocid: "5723855720782944465",
    /** Canonical Google entity for this restaurant. */
    listingUrl: "https://www.google.com/maps?cid=5723855720782944465",
    reviewsUrl: "https://www.google.com/maps?cid=5723855720782944465",
    directionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=" +
      encodeURIComponent("Bin Molle & Bin Dure, 6280 Av. Somerled, Montréal, QC H3X 2B6"),
    embedUrl:
      "https://www.google.com/maps?q=" +
      encodeURIComponent("Bin Molle & Bin Dure, 6280 Av. Somerled, Montréal, QC H3X 2B6") +
      "&output=embed",
  },

  /** Owner-supplied listing snapshot. Sync from Google Business Profile later. */
  googleProfile: {
    rating: null as number | null,
    reviewCount: null as number | null,
    priceRange: null as string | null,
    lastSyncedAt: null as string | null,
  } satisfies GoogleProfileSnapshot,

  hours: {
    weekly: null, // 11:00–23:00 tous les jours (COMPANY-INFORMATION v3) : affiché via KITCHENS
    specialHours: null,
    holidayHours: null,
    temporaryClosure: null,
    currentStatusNote: null,
  } satisfies HoursConfig,

  /** Confirmed by the Google listing. */
  serviceOptions: [
    { id: "pickup", en: "Pickup", fr: "Cueillette" },
    { id: "delivery", en: "Delivery", fr: "Livraison" },
  ],

  social: {
    instagram: null,
    facebook: "https://www.facebook.com/profile.php?id=102910359249848",
    x: null,
    pinterest: null,
  },

  /**
   * Listed on Google but named for Montréal-Nord — kept as a legacy external
   * link only. NOT the canonical NDG ordering menu.
   */
  legacyExternalMenuUrl: null,
} as const;

/**
 * Only current BMBD profiles. Legacy Montréal-Nord directory records are
 * deliberately excluded so NDG structured data stays unambiguous.
 */
export const businessSameAs = [pppBusiness.website, ...currentBrandSameAs];

/** Restaurant / LocalBusiness JSON-LD built only from confirmed fields. */
export function businessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: pppBusiness.displayName,
    url: pppBusiness.website,
    telephone: pppBusiness.phone.e164,
    priceRange: pppBusiness.googleProfile.priceRange ?? undefined,
    servesCuisine: ["Crèmerie", "Poulet frit", "Burgers", "Pizza", "Desserts"],
    address: {
      "@type": "PostalAddress",
      streetAddress: pppBusiness.address.line1,
      addressLocality: pppBusiness.address.city,
      addressRegion: pppBusiness.address.province,
      postalCode: pppBusiness.address.postalCode,
      addressCountry: "CA",
    },
    hasMap: pppBusiness.google.listingUrl,
    sameAs: businessSameAs,
    aggregateRating:
      pppBusiness.googleProfile.rating && pppBusiness.googleProfile.reviewCount
        ? {
            "@type": "AggregateRating",
            ratingValue: pppBusiness.googleProfile.rating,
            reviewCount: pppBusiness.googleProfile.reviewCount,
          }
        : undefined,
  };
}
