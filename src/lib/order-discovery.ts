import type { Lang, MenuCategory, MenuItem } from "@/data/menu";
import { menuRepository } from "@/lib/menu-repository";
import type { orderSearch } from "@/lib/order-links";
import { localizedName } from "@/lib/search";

export const dessertSearches: Record<Lang, string>[] = [
  { en: "Waffle", fr: "Gaufre", es: "Gofre" },
  { en: "Crêpe", fr: "Crêpe", es: "Crepa" },
  { en: "Cheesecake", fr: "Cheesecake", es: "Cheesecake" },
  { en: "Cake", fr: "Gâteau", es: "Pastel" },
  { en: "Slush", fr: "Slush", es: "Granizado" },
];

const spanishCategories: Record<string, string> = {
  "cat-desserts": "Postres",
  "cat-drinks": "Bebidas",
  "cat-fried-chicken": "Pollo frito",
  "cat-wings-nuggets": "Alitas y nuggets",
  "cat-trios": "Tríos del 1 al 18",
  "cat-family-combos": "Combos familiares",
  "cat-pizza": "Pizza",
  "cat-double-pizza": "Dos pizzas",
  "cat-promo-pizza": "Promociones de pizza",
  "cat-subs": "Submarinos",
  "cat-fries-poutine": "Papas fritas y poutine",
  "cat-snack-bar": "Comida rápida",
  "cat-pita-plates": "Pitas, wraps y platos",
  "cat-salads": "Ensaladas",
  "cat-mexican": "Comida mexicana",
  "cat-pasta": "Espaguetis y lasaña",
  "cat-extras": "Extras",
};

export function categoryLabel(category: MenuCategory, lang: Lang) {
  return lang === "es"
    ? category.nameEs || spanishCategories[category.id] || category.nameEn
    : localizedName(category, lang);
}

// Promote the brand's specialties without changing the master catalogue or POS order.
export function orderCategories(locationId: string | null) {
  const priority = (id: string) => (id === "cat-desserts" ? 0 : id === "cat-drinks" ? 1 : 2);
  return menuRepository.getCategories(locationId).sort((a, b) => priority(a.id) - priority(b.id));
}

export function resolveOrderLink(
  search: ReturnType<typeof orderSearch>,
  locationId: string | null,
) {
  const categories = orderCategories(locationId);
  // getItem also includes phone-only offers. Only offer a sheet for an orderable local product.
  const item = search.item
    ? menuRepository.getItems(locationId).find((i) => i.id === search.item && i.cloverItemId)
    : undefined;
  const category =
    item?.categoryId ??
    categories.find((c) => c.id === search.category)?.id ??
    categories[0]?.id ??
    "";
  return {
    category,
    item: item ?? null,
    query: item || search.category ? "" : (search.q?.trim() ?? ""),
  };
}

export function isDiscounted(item: MenuItem) {
  return item.price !== null && item.compareAtPrice != null && item.compareAtPrice > item.price;
}

export function orderFilters(items: MenuItem[]) {
  const popular = items.filter((i) => i.badges.includes("popular"));
  const deals = items.filter(isDiscounted);
  return { all: items, popular, deals };
}
