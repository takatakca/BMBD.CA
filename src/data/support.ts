/**
 * Customer knowledge base + FAQ content for /support and /faq.
 *
 * Ground rules:
 * - Every fact traces to project config (business/locations/external-presence)
 *   or is written as a truthful "not confirmed yet" fallback.
 * - Nothing here repeats unverified legacy claims (24/7, exact loyalty rates,
 *   old cancellation windows, old phone numbers) as current fact.
 * - This file only describes content. It never calls a backend or AI model.
 */

import { orderingChannels } from "@/config/external-presence";
import { comingSoonLocations, pastLocations, restaurantLocations } from "@/config/locations";

export type FaqCategory =
  | "ordering"
  | "delivery"
  | "pickup"
  | "payment"
  | "allergens"
  | "locations"
  | "account"
  | "gift-cards"
  | "franchise"
  | "careers"
  | "privacy";

export interface FaqEntry {
  id: string;
  category: FaqCategory;
  questionEn: string;
  questionFr: string;
  answerEn: string;
  answerFr: string;
  tags: string[];
  /** Optional cross-link CTA shown under the answer (e.g. open provider support). */
  ctaEn?: string;
  ctaFr?: string;
  ctaHref?: string;
  ctaExternal?: boolean;
}

export const faqCategories: { id: FaqCategory; labelEn: string; labelFr: string }[] = [
  { id: "ordering", labelEn: "Ordering", labelFr: "Commander" },
  { id: "delivery", labelEn: "Delivery", labelFr: "Livraison" },
  { id: "pickup", labelEn: "Pickup", labelFr: "Cueillette" },
  { id: "payment", labelEn: "Payment", labelFr: "Paiement" },
  { id: "allergens", labelEn: "Allergens & nutrition", labelFr: "Allergènes et nutrition" },
  { id: "locations", labelEn: "Locations", labelFr: "Emplacements" },
  { id: "account", labelEn: "Account & rewards", labelFr: "Compte et récompenses" },
  { id: "gift-cards", labelEn: "Gift cards", labelFr: "Cartes-cadeaux" },
  { id: "franchise", labelEn: "Franchise", labelFr: "Franchise" },
  { id: "careers", labelEn: "Careers", labelFr: "Carrières" },
  { id: "privacy", labelEn: "Privacy", labelFr: "Confidentialité" },
];

const deliveryApps = orderingChannels.map((c) => c.name).join(", ");

export const faqEntries: FaqEntry[] = [
  // Ordering
  {
    id: "how-to-order",
    category: "ordering",
    questionEn: "How do I order from BMBD?",
    questionFr: "Comment commander chez BMBD?",
    answerEn: `Choose your location on the order page and select an available ordering option. You can also call the restaurant.`,
    answerFr: `Choisissez votre succursale sur la page de commande et sélectionnez une option disponible. Vous pouvez aussi appeler le restaurant.`,
    tags: ["order", "how to order", "start order"],
  },
  {
    id: "guest-order",
    category: "ordering",
    questionEn: "Can I order as a guest?",
    questionFr: "Puis-je commander comme invité?",
    answerEn: `Yes. You can order without creating a BMBD account.`,
    answerFr: `Oui. Vous pouvez commander sans créer de compte BMBD.`,
    tags: ["guest", "account required"],
  },
  {
    id: "change-location",
    category: "ordering",
    questionEn: "How do I change my location?",
    questionFr: "Comment changer d'emplacement?",
    answerEn:
      "Use the location selector in the header or on the order page to pick the BMBD kitchen you want to order from. Only open locations can take an order.",
    answerFr:
      "Utilisez le sélecteur d'emplacement dans l'en-tête ou sur la page de commande pour choisir la cuisine BMBD voulue. Seuls les emplacements ouverts peuvent traiter une commande.",
    tags: ["location", "switch store", "change store"],
  },
  {
    id: "which-apps",
    category: "delivery",
    questionEn: "Which delivery apps can I use?",
    questionFr: "Quelles applications de livraison puis-je utiliser?",
    answerEn: `Choose your location on the order page to check availability.${deliveryApps ? " Listed apps include " + deliveryApps + "." : ""}`,
    answerFr: `Choisissez votre succursale sur la page de commande pour voir les options disponibles.${deliveryApps ? " Vous trouverez sur ce site les liens vers " + deliveryApps + "." : ""}`,
    tags: [deliveryApps.toLowerCase(), "delivery app", "third party"],
  },
  ...orderingChannels
    .filter((c) => c.supportUrl.trim())
    .map(({ id, name, supportUrl }): FaqEntry => ({
      id: `third-party-${id}`,
      category: "delivery",
      questionEn: `How do I get help with a ${name} order?`,
      questionFr: `Comment obtenir de l’aide pour une commande ${name}?`,
      answerEn: `Open the order in ${name} and choose Help for refunds, delivery issues or order status.`,
      answerFr: `Ouvrez votre commande dans ${name} et choisissez Aide pour le suivi, les remboursements ou les problèmes de livraison.`,
      tags: [name.toLowerCase(), "support", "refund", "aide"],
      ctaEn: `Open ${name} support`,
      ctaFr: `Aide ${name}`,
      ctaHref: supportUrl,
      ctaExternal: true,
    })),
  {
    id: "direct-order-support",
    category: "ordering",
    questionEn: "Who do I contact about a BMBD Direct order?",
    questionFr: "Qui contacter pour une commande BMBD Direct?",
    answerEn: `Call the restaurant with the order number from your receipt. You can also request a callback by email from the support page.`,
    answerFr: `Appelez le restaurant avec le numéro de commande de votre reçu. Vous pouvez aussi demander un rappel par courriel depuis la page d’aide.`,
    tags: ["bmbd direct", "direct order", "my order"],
  },
  {
    id: "pickup-how",
    category: "pickup",
    questionEn: "How does pickup work?",
    questionFr: "Comment fonctionne la cueillette?",
    answerEn:
      "Order online or by phone, choose pickup, and pick up your order at the restaurant counter. Pickup time estimates are shown at checkout for locations that support BMBD Direct ordering.",
    answerFr:
      "Commandez en ligne ou par téléphone, choisissez la cueillette, puis récupérez votre commande au comptoir. Les délais estimés s'affichent au paiement pour les emplacements offrant la commande BMBD Direct.",
    tags: ["pickup", "takeout", "counter"],
  },
  {
    id: "delivery-how",
    category: "delivery",
    questionEn: "Do you deliver?",
    questionFr: "Livrez-vous?",
    answerEn:
      "Delivery is available through the third-party apps listed on each location's order page where a listing exists. Availability and delivery radius are set by each app.",
    answerFr:
      "La livraison est offerte via les applications tierces listées sur la page de commande de chaque emplacement lorsqu'une fiche existe. La disponibilité et le rayon de livraison sont déterminés par chaque application.",
    tags: ["delivery", "delivery zone", "delivery radius"],
  },
  {
    id: "payment-methods",
    category: "payment",
    questionEn: "What payment methods do you accept?",
    questionFr: "Quels modes de paiement acceptez-vous?",
    answerEn:
      "Accepted payment methods are shown at checkout and can vary by location and ordering channel. If you order through a delivery app, that app's payment options apply.",
    answerFr:
      "Les modes de paiement acceptés sont indiqués au moment du paiement et peuvent varier selon l'emplacement et le mode de commande. Si vous commandez via une application de livraison, ce sont ses options de paiement qui s'appliquent.",
    tags: ["payment", "credit card", "pay"],
  },
  {
    id: "allergens-info",
    category: "allergens",
    questionEn: "Do you have allergen or nutrition information?",
    questionFr: "Avez-vous de l'information sur les allergènes ou la valeur nutritive?",
    answerEn:
      "Detailed allergen and nutrition information is not published on the menu yet. If you have a food allergy or dietary restriction, please call the restaurant location directly before ordering.",
    answerFr:
      "L'information détaillée sur les allergènes et la valeur nutritive n'est pas encore publiée sur le menu. En cas d'allergie alimentaire ou de restriction, veuillez appeler l'emplacement directement avant de commander.",
    tags: ["allergy", "allergen", "nutrition", "gluten", "dietary"],
  },
  {
    id: "locations-list",
    category: "locations",
    questionEn: "Where are BMBD locations?",
    questionFr: "Où se trouvent les emplacements BMBD?",
    answerEn: `Open BMBD kitchens today are in ${restaurantLocations
      .filter((l) => l.lifecycleStatus === "open")
      .map((l) => l.neighborhood)
      .join(" and ")}. See the Locations section for addresses, phone numbers and directions.`,
    answerFr: `Les cuisines BMBD ouvertes aujourd'hui sont à ${restaurantLocations
      .filter((l) => l.lifecycleStatus === "open")
      .map((l) => l.neighborhood)
      .join(" et ")}. Consultez la section Emplacements pour les adresses, numéros et itinéraires.`,
    tags: ["locations", "where", "address"],
  },
  {
    id: "account-why",
    category: "account",
    questionEn: "Can I register for an account here?",
    questionFr: "Puis-je créer un compte ici?",
    answerEn: `New account registration is disabled on this site. Your cart and favourites are kept in this browser.`,
    answerFr: `L’inscription est désactivée sur ce site. Votre panier et vos favoris sont conservés dans ce navigateur.`,
    tags: ["account", "sign up", "why account"],
  },
  {
    id: "rewards-guest",
    category: "account",
    questionEn: "Can I earn rewards as a guest?",
    questionFr: "Puis-je accumuler des récompenses en tant qu'invité?",
    answerEn: `This site does not award loyalty points to guests.`,
    answerFr: `Ce site n’attribue pas de points de fidélité aux invités.`,
    tags: ["rewards", "loyalty", "points", "guest"],
  },
  {
    id: "gift-cards-how",
    category: "gift-cards",
    questionEn: "How do gift cards work?",
    questionFr: "Comment fonctionnent les cartes-cadeaux?",
    answerEn:
      "Online gift-card checkout and email delivery are not yet available on this site. The gift-card page is only a preview: no payment is taken and no card is issued. Call the restaurant to confirm available cards, purchase options and redemption terms.",
    answerFr:
      "L'achat et l'envoi des cartes-cadeaux en ligne ne sont pas encore disponibles sur ce site. La page est un aperçu seulement : aucun paiement n'est perçu et aucune carte n'est émise. Appelez le restaurant pour confirmer les cartes offertes, les façons de les acheter et les conditions d'utilisation.",
    tags: ["gift card", "gift certificate"],
  },
  {
    id: "franchise-info",
    category: "franchise",
    questionEn: "How do I ask about a BMBD franchise?",
    questionFr: "Comment me renseigner sur une franchise BMBD?",
    answerEn:
      "Use the franchise contact option on the Contact or Support page to send a request. A member of the BMBD team will follow up with next steps.",
    answerFr:
      "Utilisez l'option de contact franchise sur la page Contact ou Support pour envoyer une demande. Un membre de l'équipe BMBD fera un suivi avec les prochaines étapes.",
    tags: ["franchise", "own a bmbd", "franchising"],
  },
  {
    id: "careers-apply",
    category: "careers",
    questionEn: "How do I apply for a job at BMBD?",
    questionFr: "Comment postuler pour un emploi chez BMBD?",
    answerEn:
      "Use the careers contact option to reach out about kitchen, counter or delivery roles. Mention the location you'd like to work at.",
    answerFr:
      "Utilisez l'option de contact carrières pour vous informer sur les postes en cuisine, au comptoir ou en livraison. Mentionnez l'emplacement souhaité.",
    tags: ["careers", "job", "apply", "hiring"],
  },
  {
    id: "privacy-data",
    category: "privacy",
    questionEn: "How is my information used?",
    questionFr: "Comment mes renseignements sont-ils utilisés?",
    answerEn:
      "Account and order information is used to process orders, manage your account and, where applicable, track rewards. Contact BMBD support with any privacy question.",
    answerFr:
      "Les renseignements de compte et de commande servent à traiter les commandes, gérer votre compte et, le cas échéant, suivre vos récompenses. Contactez le support BMBD pour toute question de confidentialité.",
    tags: ["privacy", "data", "personal information"],
  },
  {
    id: "track-ppp-order",
    category: "ordering",
    questionEn: "How do I track my BMBD order?",
    questionFr: "Comment suivre ma commande BMBD?",
    answerEn:
      "For an order placed directly on this site (BMBD Direct), use the Track Order page and choose BMBD Direct. For a phone order, choose Phone order on the same page. Orders placed on a listed delivery app are tracked inside that app, not on this site.",
    answerFr:
      "Pour une commande passée directement sur ce site (BMBD Direct), utilisez la page Suivi de commande et choisissez BMBD Direct. Pour une commande par téléphone, choisissez Commande téléphonique sur la même page. Les commandes passées sur une application de livraison proposée se suivent dans cette application, pas sur ce site.",
    tags: ["track", "tracking", "where is my order", "status"],
    ctaEn: "Track my order",
    ctaFr: "Suivre ma commande",
    ctaHref: "/track",
  },
  {
    id: "phone-order-how",
    category: "ordering",
    questionEn: "How do I order by phone?",
    questionFr: "Comment commander par téléphone?",
    answerEn:
      "Call the BMBD location you'd like to order from and place your order with the team. Phone numbers are listed on each location's page — some newer locations don't have a published number yet.",
    answerFr:
      "Appelez l'emplacement BMBD où vous souhaitez commander et passez votre commande avec l'équipe. Les numéros sont indiqués sur la page de chaque emplacement — certains nouveaux emplacements n'ont pas encore de numéro publié.",
    tags: ["phone order", "call to order", "order by phone"],
    ctaEn: "Find a location's number",
    ctaFr: "Trouver le numéro d'un emplacement",
    ctaHref: "/contact",
  },
  {
    id: "callback-request",
    category: "ordering",
    questionEn: "Can I request a callback?",
    questionFr: "Puis-je demander un rappel?",
    answerEn: `On the support page, choose the callback option, enter your details and send the message from your email app.`,
    answerFr: `Sur la page d’aide, choisissez l’option de rappel, indiquez vos coordonnées et envoyez le message depuis votre application de courriel.`,
    tags: ["callback", "call me back", "request a call"],
    ctaEn: "Open support",
    ctaFr: "Ouvrir la page d’aide",
    ctaHref: "/support",
  },
  {
    id: "marketplace-vs-direct",
    category: "ordering",
    questionEn: "What's the difference between BMBD Direct and ordering through a delivery app?",
    questionFr: "Quelle est la différence entre BMBD Direct et une application de livraison?",
    answerEn: `For orders placed on this site or by phone, contact BMBD. For an order placed on a delivery app, use that app for tracking and refunds.`,
    answerFr: `Pour une commande sur ce site ou par téléphone, communiquez avec BMBD. Pour une commande via une application de livraison, utilisez cette application pour le suivi et les remboursements.`,
    tags: ["marketplace", "bmbd direct", "difference", "third party"],
  },
  {
    id: "refund-ppp-direct",
    category: "payment",
    questionEn: "How do I get a refund for a BMBD Direct order?",
    questionFr: "Comment obtenir un remboursement pour une commande BMBD Direct?",
    answerEn:
      "Call the location you ordered from with your order details. For a marketplace order, the refund must be requested in that app — BMBD cannot issue a refund on an order it doesn't control.",
    answerFr:
      "Appelez l'emplacement où vous avez commandé avec les détails de votre commande. Pour une commande sur une plateforme, le remboursement doit être demandé dans cette application — BMBD ne peut pas rembourser une commande qu'il ne contrôle pas.",
    tags: ["refund", "money back", "payment issue"],
  },
];

export function faqByCategory(category: FaqCategory) {
  return faqEntries.filter((f) => f.category === category);
}

export { comingSoonLocations, pastLocations };
