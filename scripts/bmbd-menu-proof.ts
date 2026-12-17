import { readFile } from "node:fs/promises";

import { getBrand } from "../src/config/brands.ts";
import { locations } from "../src/data/menu.ts";
import { getPhonePickupOffers } from "../src/data/phone-pickup-offers.ts";
import { menuRepository } from "../src/lib/menu-repository.ts";
import { orderCategories } from "../src/lib/order-discovery.ts";

const sourceCommit = process.env.VERIFIED_SHA;
if (!sourceCommit || !/^[0-9a-f]{40}$/.test(sourceCommit)) {
  throw new Error("VERIFIED_SHA must be the exact 40-character CI-verified commit.");
}

const routeSource = await readFile(new URL("../src/routes/menu.tsx", import.meta.url), "utf8");
const storeSource = await readFile(
  new URL("../src/context/ppp-store.tsx", import.meta.url),
  "utf8",
);
const routeContract = [
  "`The full ${brand.name} menu`",
  "`Le menu ${brand.name} complet`",
  "`El menú completo de ${brand.name}`",
  "`${categories.length} categories · ${total} products`",
  "`${categories.length} catégories · ${total} produits`",
  "`${categories.length} categorías · ${total} productos`",
  "const categories = orderCategories(locationId);",
  `const phoneOffers = brand.id === "bmbd" ? getPhonePickupOffers(locationId) : [];`,
  "viewOnly={!canUseCart}",
  "const total = menuRepository.getItems(locationId).length + phoneOffers.length;",
];
for (const fragment of routeContract) {
  if (!routeSource.includes(fragment)) {
    throw new Error(`BMBD menu route changed; update the source-derived verifier: ${fragment}`);
  }
}
if (!storeSource.includes("locationId: locations[0]?.id ?? null,")) {
  throw new Error("BMBD menu default location no longer matches the verified storefront default.");
}

const brand = getBrand("bmbd");
const locationId = locations[0]?.id ?? null;
const categoryCount = orderCategories(locationId).length;
const availableItemCount = menuRepository.getItems(locationId).length;
const phoneOfferCount = getPhonePickupOffers(locationId).length;
const productCount = availableItemCount + phoneOfferCount;

if (
  brand.id !== "bmbd" ||
  !brand.name ||
  !Number.isSafeInteger(categoryCount) ||
  !Number.isSafeInteger(availableItemCount) ||
  !Number.isSafeInteger(phoneOfferCount) ||
  categoryCount < 1 ||
  productCount < 1
) {
  throw new Error("BMBD source did not produce a valid menu proof manifest.");
}

const variants = [
  {
    language: "en",
    heading: `The full ${brand.name} menu`,
    count: `${categoryCount} categories · ${productCount} products`,
  },
  {
    language: "fr",
    heading: `Le menu ${brand.name} complet`,
    count: `${categoryCount} catégories · ${productCount} produits`,
  },
  {
    language: "es",
    heading: `El menú completo de ${brand.name}`,
    count: `${categoryCount} categorías · ${productCount} productos`,
  },
];

process.stdout.write(
  JSON.stringify(
    {
      sourceCommit,
      brandId: brand.id,
      brandName: brand.name,
      locationId,
      categoryCount,
      availableItemCount,
      phoneOfferCount,
      productCount,
      variants,
    },
    null,
    2,
  ) + "\n",
);
