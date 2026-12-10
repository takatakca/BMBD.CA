import { menuRepository } from "@/lib/menu-repository";
import type { MenuItem } from "@/data/menu";

// Only these three offers from the BMBD master are approved for pickup by phone.
const copy = [
  {
    id: "promo-une-pizza-large-14-emporter-seulement",
    nameEn: 'Large 14" pizza',
    nameEs: "Pizza grande de 14 pulgadas",
    descriptionEn: "Choose cheese, pepperoni or mushroom.",
    descriptionEs: "Elige queso, pepperoni o champiñones.",
  },
  {
    id: "promo-repas-familial-emporter-seulement",
    nameEn: "Family meal",
    nameEs: "Comida familiar",
    descriptionEn:
      'One large 14" pizza (cheese, pepperoni, all-dressed or vegetarian), 6 pieces of fried chicken, fries, coleslaw and your choice of sauce.',
    descriptionEs:
      "Una pizza grande de 14 pulgadas (queso, pepperoni, especial con todo o vegetariana), 6 piezas de pollo frito, papas fritas, ensalada de col y una salsa a elegir.",
  },
  {
    id: "promo-super-familial-emporter-seulement",
    nameEn: "Super family meal",
    nameEs: "Comida súper familiar",
    descriptionEn:
      'Two large 14" pizzas (cheese, pepperoni, all-dressed or vegetarian), 6 pieces of fried chicken, fries, coleslaw, your choice of sauce and 4 drinks.',
    descriptionEs:
      "Dos pizzas grandes de 14 pulgadas (queso, pepperoni, especial con todo o vegetariana), 6 piezas de pollo frito, papas fritas, ensalada de col, una salsa a elegir y 4 bebidas.",
  },
];

export function getPhonePickupOffers(locationId: string | null): MenuItem[] {
  return copy.flatMap((offer) => {
    const item = menuRepository.getItem(offer.id);
    if (!item || item.cloverItemId || (locationId && !item.locationIds.includes(locationId)))
      return [];
    return [{ ...item, ...offer }];
  });
}
