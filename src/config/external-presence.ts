/**
 * Registre des destinations externes de Bin Molle & Bin Dure (BMBD).
 *
 * Vérité d'entreprise (adresse / téléphone) : `src/config/business.ts`. Rien ici ne la remplace.
 * Source : fiche maître BMBD (Drive), balayage public 2026-11-05. Tout ce qui n'est pas confirmé = null.
 * Aucun lien de PPP n'est repris ici.
 */

export type OrderingProvider = "direct" | "uber_eats" | "doordash" | "skip";
export type SocialProvider = "facebook" | "instagram" | "tiktok" | "x" | "google";

export interface OrderingChannelConfig {
  id: Exclude<OrderingProvider, "direct">;
  name: string;
  orderingUrl: string;
  supportUrl: string;
  trackingUrl: string;
  logo: string | null;
  labelEn: string;
  labelFr: string;
}

/** Uber Eats NDG (magasin nº 4, ouvert). DoorDash et Skip : aucun magasin BMBD actif confirmé, donc non listés. */
export const orderingChannels: OrderingChannelConfig[] = [
  {
    id: "uber_eats",
    name: "Uber Eats",
    orderingUrl:
      "https://www.ubereats.com/ca-fr/store/bin-molle-%26-bin-dure-ndg/PKSawftMVi2wZgOJh18k6w",
    supportUrl: "https://help.uber.com/ubereats",
    trackingUrl: "https://www.ubereats.com/orders",
    logo: "/brands/uber-eats.svg",
    labelEn: "Order on Uber Eats",
    labelFr: "Commander sur Uber Eats",
  },
];

export const externalPresence = {
  ordering: {
    direct: null as string | null,
    uberEats: orderingChannels[0]!.orderingUrl,
    uberEatsSaintLeonard:
      "https://www.ubereats.com/ca-fr/store/bin-molle-&-bin-dure-saint-leonard/dlawVUjRX0ampyoNI2aMCw",
    doorDash: null as string | null,
    skip: null as string | null,
  },
  social: {
    facebook: "https://www.facebook.com/profile.php?id=102910359249848",
    facebookNdg: null as string | null,
    instagram: null as string | null,
    tiktok: null as string | null,
    x: null as string | null,
    youtube: "https://www.youtube.com/@Bmbd_ca",
    linktree: "https://linktr.ee/bmbd.ca",
  },
  discovery: {
    google:
      "https://www.google.com/maps/place/Cremerie+Bin+Molle+Bin+Dure+(Notre+Dame+de+Grace)/@45.4706363,-73.6353467,17z/data=!3m1!4b1!4m6!3m5!1s0x4cc9175b1a2bc6a1:0x4f6f3873a6dad8d1!8m2!3d45.4706363!4d-73.6353467!16s%2Fg%2F11zc0p_3vw",
    birdeye: null as string | null,
    restoEnLigne: null as string | null,
    yellowPagesNdg:
      "https://www.yellowpages.ca/bus/Quebec/Montreal/Bin-Molle-Bin-Dure-NDG/104652276.html",
    yellowPagesSaintLeonard:
      "https://www.yellowpages.ca/bus/Quebec/Montreal/Bin-Molle-Bin-Dure-Saint-Leonard/105498759.html",
  },
  /** Anciennes identités (6241 boul. Léger, 3583 Sainte-Catherine E) : jamais présentées comme actuelles. */
  legacy: {} as Record<string, string>,
} as const;

/** Profils de marque publiables dans les données structurées. */
export const currentBrandSameAs = [
  externalPresence.social.facebook,
  externalPresence.social.youtube,
  externalPresence.social.linktree,
  externalPresence.discovery.google,
].filter((u) => Boolean(u)) as string[];
