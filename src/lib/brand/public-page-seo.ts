import type { Brand } from "@/config/brands";

type PageMeta = {
  title: string;
  description: string;
  openGraphTitle: string;
  openGraphDescription: string;
};

export function locationsPageMeta(brand: Brand): PageMeta {
  if (brand.id === "bmbd") {
    return {
      title: "Succursales | Bin Molle & Bin Dure Montréal",
      description:
        "Découvrez les succursales Bin Molle & Bin Dure à Notre-Dame-de-Grâce et à Saint-Léonard, leurs adresses et leurs heures d'ouverture.",
      openGraphTitle: "Succursales — Bin Molle & Bin Dure",
      openGraphDescription:
        "Consultez les adresses et les heures d'ouverture des succursales BMBD à Montréal.",
    };
  }
  return {
    title: `${brand.name} Locations | Montréal & Area`,
    description: `Find ${brand.name} in Montréal: location details, hours and available ordering options.`,
    openGraphTitle: `${brand.name} Locations`,
    openGraphDescription: `Find an open ${brand.name} location in Montréal.`,
  };
}

export function rewardsPageMeta(brand: Brand): PageMeta {
  if (brand.id === "bmbd") {
    return {
      title: `Récompenses BMBD | ${brand.name}`,
      description:
        "Le programme de fidélité BMBD est en préparation. Aucun point ni inscription ne sont disponibles pour le moment. Consultez le menu et les offres.",
      openGraphTitle: `Récompenses BMBD | ${brand.name}`,
      openGraphDescription:
        "Le programme de récompenses BMBD est en préparation. Les points et les inscriptions ne sont pas encore actifs.",
    };
  }
  const title = `${brand.name} Rewards | ${brand.name}`;
  return {
    title,
    description: `Learn about ${brand.name} Rewards. The loyalty program is being prepared and points are not active yet. Browse the menu and current offers.`,
    openGraphTitle: title,
    openGraphDescription: `${brand.name} Rewards is being prepared; points and sign-up are not active yet.`,
  };
}

export function giftCardsPageMeta(brand: Brand): PageMeta {
  const title =
    brand.id === "bmbd"
      ? "Cartes-cadeaux BMBD | Notre-Dame-de-Grâce, Montréal"
      : `Cartes-cadeaux | ${brand.name} — disponibilité à confirmer`;
  const description =
    brand.id === "bmbd"
      ? "Aperçu des cartes-cadeaux Bin Molle & Bin Dure NDG. Aucun achat ou envoi en ligne pour le moment. Communiquez avec le restaurant pour confirmer les options."
      : `La disponibilité des cartes-cadeaux ${brand.name} reste à confirmer. Aucun achat ou envoi en ligne.`;
  return { title, description, openGraphTitle: title, openGraphDescription: description };
}
