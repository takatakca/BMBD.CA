export type BmbdPageLanguage = "en" | "fr" | "es";

const BMBD_PAGE_TITLES: Record<string, Record<BmbdPageLanguage, string>> = {
  "/": {
    en: "Bin Molle & Bin Dure | Waffles & desserts in Montréal",
    fr: "Bin Molle & Bin Dure | Gaufres et desserts à Montréal",
    es: "Bin Molle & Bin Dure | Gofres y postres en Montreal",
  },
  "/menu": {
    en: "Full menu | Bin Molle & Bin Dure Montréal",
    fr: "Menu complet | Bin Molle & Bin Dure Montréal",
    es: "Menú completo | Bin Molle & Bin Dure Montreal",
  },
  "/order": {
    en: "Order online | Bin Molle & Bin Dure — Pickup & Delivery",
    fr: "Commander en ligne | Bin Molle & Bin Dure — Cueillette et livraison",
    es: "Pedir en línea | Bin Molle & Bin Dure — Recogida y entrega",
  },
  "/checkout": {
    en: "Checkout | Bin Molle & Bin Dure NDG",
    fr: "Paiement | Bin Molle & Bin Dure NDG",
    es: "Pago | Bin Molle & Bin Dure NDG",
  },
};

/** Return a localized BMBD browser-tab title for explicitly supported routes. */
export function bmbdPageTitle(pathname: string, language: BmbdPageLanguage): string | undefined {
  const path = pathname.replace(/\/+$/, "") || "/";
  return BMBD_PAGE_TITLES[path]?.[language];
}
