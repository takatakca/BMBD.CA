/**
 * BMBD menu master v3 (catalogue maître, 199 articles) — la loi des prix et de la liste d'articles.
 * Les prix affichés sont les prix en magasin (livraison = ×1,20 côté plateformes, flux Merchant).
 * Chaque article garde son créneau Clover (photo, options, disponibilité, commande en ligne) quand un article
 * du catalogue de base correspond ; sinon il est affiché sans commande en ligne (commande par téléphone).
 * Menu en ligne : 196 articles — les 3 bols Choix du Chef sont exclus (décision Matt 2026-12-10, voir
 * ONLINE_MENU_EXCLUDED ci-dessous) ; le catalogue maître v3 reste à 199 articles.
 */
import v3Json from "./menu.v3.json";
import { generatedItems } from "@/data/catalog.generated";
import { cloverItemForSite, cloverPhotoUrl, siteModifierGroups } from "@/data/clover/overlay";
import type { GeneratedItem } from "@/data/catalog-types";

interface V3Item {
  id: string;
  title: string;
  description: string;
  category: string;
  price_store: number | null;
  price_delivery: number | null;
  image?: string | null;
}

const CATEGORY_BY_V3: Record<string, string> = {
  "Promo Pizza": "cat-promo-pizza",
  "Trios #1 à #18": "cat-trios",
  "Pita / Wrap / Assiette": "cat-pita-plates",
  Mexicain: "cat-mexican",
  "Sous-Marins": "cat-subs",
  "Casse-Croûte": "cat-snack-bar",
  Desserts: "cat-desserts",
  Pizza: "cat-pizza",
  "FRITES/POUTINES": "cat-fries-poutine",
  EXTRA: "cat-extras",
  Breuvages: "cat-drinks",
  Salades: "cat-salads",
  "Ailes de Poulet ou Croquettes": "cat-wings-nuggets",
  "Poulet frit": "cat-fried-chicken",
  "Family Combos": "cat-family-combos",
  "Double 2x Pizza": "cat-double-pizza",
  "Menu promotionnel": "cat-promo-pizza",
  "Spaghetti / Lasagne": "cat-pasta",
  "Bol Choix du Chef": "cat-salads",
};

const norm = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/\([^)]*\)/g, "")
    .replace(/gaz(eux|euse)/g, "")
    .replace(/boisson/g, "breuvage")
    .replace(/\bail\b/g, "aile")
    .replace(/choux/g, "chou")
    .replace(/haricots? noirs?/g, "haricots noir")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();

const siteById = new Map(generatedItems.map((i) => [i.id, i]));
const siteByName = new Map(generatedItems.map((i) => [norm(i.nameFr), i]));

/** The base item a v3 article reuses (same id, same name, or the 7" size of a sub that Clover sells as one size). */
function baseFor(v: V3Item): GeneratedItem | undefined {
  const byId = siteById.get(v.id);
  if (byId) return byId;
  const byName = siteByName.get(norm(v.title));
  if (byName) return byName;
  const seven = /^(.*) — 7"$/.exec(v.title);
  if (seven) return siteByName.get(norm(seven[1] ?? ""));
  return undefined;
}

export const v3Items = (v3Json as { items: V3Item[] }).items;

export interface V3Resolved {
  item: GeneratedItem;
  base: GeneratedItem | undefined;
}

/**
 * Décision Matt 2026-12-10 : les 3 bols Choix du Chef sont des promotions / du marketing —
 * ils n'apparaissent PAS dans le menu en ligne et ne sont pas créés dans Clover pour la commande
 * en ligne (ils existent déjà dans Clover, catégorie « Bol Choix du Chef », mais restent hors ligne).
 * Ils restent dans le catalogue maître v3 (199 articles) avec leurs prix magasin.
 */
const ONLINE_MENU_EXCLUDED = new Set([
  "bol-choix-du-chef-salade-reguliere",
  "bol-choix-du-chef-salade-cesar",
  "bol-choix-du-chef-salade-grecque",
]);

/** One catalogue item per v3 article, ordered as in the master. */
export const v3Catalog: GeneratedItem[] = (() => {
  const used = new Set<string>();
  return v3Items
    .filter((v) => !ONLINE_MENU_EXCLUDED.has(v.id))
    .map((v) => {
      let base = baseFor(v);
      if (base && used.has(base.id)) base = undefined; // a Clover slot fills one article only
      if (base) used.add(base.id);
      const id = base ? base.id : v.id;
      const clover = cloverItemForSite(id);
      return {
        id,
        categoryId: base?.categoryId ?? CATEGORY_BY_V3[v.category] ?? "cat-extras",
        nameEn: v.title,
        nameFr: v.title,
        descriptionEn: v.description,
        descriptionFr: v.description,
        aliasesEn: base?.aliasesEn ?? [],
        aliasesFr: base?.aliasesFr ?? [],
        price: v.price_store,
        compareAtPrice: null,
        image:
          (clover && cloverPhotoUrl(clover.id)) ||
          (v.image?.startsWith("https://cloverstatic.com/") ? v.image : ""),
        modifierGroups: clover ? siteModifierGroups(clover.id) : [],
      } satisfies GeneratedItem;
    });
})();
