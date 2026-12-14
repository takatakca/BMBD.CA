import { createHash } from "node:crypto";
import { describe, expect, it } from "vitest";

type MobileModifierChoice = {
  id: string;
  labelEn: string;
  labelFr: string;
  priceDelta: number | null;
};

type MobileModifierGroup = {
  id: string;
  labelEn: string;
  labelFr: string;
  required: boolean;
  min?: number;
  max?: number;
  choices: MobileModifierChoice[];
};

type MobileCatalog = {
  version: number;
  generatedAt: string;
  site: string;
  categories: Array<{
    id: string;
    slug: string;
    name: { en: string; fr: string };
    description: { en: string; fr: string };
    sortOrder: number;
    count: number;
  }>;
  items: Array<{
    id: string;
    categoryId: string;
    name: { en: string; fr: string };
    description: { en: string; fr: string };
    price: number | null;
    compareAtPrice: number | null;
    badges: unknown[];
    orderable: boolean;
    modifierGroups: MobileModifierGroup[];
    search: string;
  }>;
  popularItemIds: string[];
  brands: Array<{
    id: string;
    name: string;
    heroItemIds: string[];
    rails: Array<{ title: string; itemIds: string[]; extras: unknown[] }>;
  }>;
  checkout: {
    onlineOrdering: boolean;
    card: boolean;
    interac: boolean;
  };
};

type CatalogObservation = {
  host: string;
  status: number;
  bytes: number;
  sha256: string;
  contractSha256: string;
  itemCount: number;
  categoryCount: number;
  brandCount: number;
  orderableCount: number;
  orderableWithoutModifiers: number;
  orderableWithoutModifierItems: Array<{
    id: string;
    categoryId: string;
    name: { fr: string; en: string };
    price: number | null;
  }>;
  itemInventory?: Array<{
    id: string;
    categoryId: string;
    nameFr: string;
    price: number | null;
    orderable: boolean;
    modifierGroupIds: string[];
  }>;
  checkout: MobileCatalog["checkout"];
  contract: unknown;
};

async function observeCatalog(host: string): Promise<CatalogObservation> {
  const response = await fetch(`https://${host}/api/mobile/v1/catalog`, {
    method: "GET",
    redirect: "manual",
    credentials: "omit",
    cache: "no-store",
    headers: { accept: "application/json" },
    signal: AbortSignal.timeout(20000),
  });
  const bytes = Buffer.from(await response.arrayBuffer());
  const sha256 = createHash("sha256").update(bytes).digest("hex");
  if (response.status !== 200) {
    throw new Error(
      `${host} mobile catalogue GET returned HTTP ${response.status}; bytes=${bytes.length}; sha256=${sha256}`,
    );
  }

  const catalog = JSON.parse(bytes.toString("utf8")) as MobileCatalog;
  expect(catalog.version).toBe(1);
  expect(Number.isFinite(Date.parse(catalog.generatedAt))).toBe(true);
  expect(new URL(catalog.site).hostname).toBe(host);
  expect(Array.isArray(catalog.items)).toBe(true);
  expect(Array.isArray(catalog.categories)).toBe(true);
  expect(catalog.items.length).toBeGreaterThan(0);
  expect(catalog.categories.length).toBeGreaterThan(0);
  expect(catalog.brands.some((brand) => brand.id === "bmbd")).toBe(true);
  expect(typeof catalog.checkout.onlineOrdering).toBe("boolean");
  expect(typeof catalog.checkout.card).toBe("boolean");
  expect(typeof catalog.checkout.interac).toBe("boolean");

  const itemIds = catalog.items.map((item) => item.id);
  const categoryIds = catalog.categories.map((category) => category.id);
  expect(new Set(itemIds).size).toBe(itemIds.length);
  expect(new Set(categoryIds).size).toBe(categoryIds.length);
  const categoryIdSet = new Set(categoryIds);
  expect(catalog.items.every((item) => categoryIdSet.has(item.categoryId))).toBe(true);
  expect(
    catalog.items.every(
      (item) =>
        typeof item.id === "string" &&
        item.id.length > 0 &&
        typeof item.name?.fr === "string" &&
        item.name.fr.trim().length > 0 &&
        typeof item.name?.en === "string" &&
        item.name.en.trim().length > 0 &&
        (item.price === null || (typeof item.price === "number" && Number.isFinite(item.price))) &&
        typeof item.orderable === "boolean" &&
        Array.isArray(item.modifierGroups) &&
        (!item.orderable || typeof item.price === "number"),
    ),
  ).toBe(true);
  expect(
    catalog.items.every((item) => {
      const groupIds = item.modifierGroups.map((group) => group.id);
      return (
        new Set(groupIds).size === groupIds.length &&
        item.modifierGroups.every((group) => {
          const min = group.min ?? (group.required ? 1 : 0);
          const max = group.max ?? 1;
          const choiceIds = group.choices.map((choice) => choice.id);
          return (
            typeof group.id === "string" &&
            group.id.length > 0 &&
            typeof group.labelEn === "string" &&
            group.labelEn.trim().length > 0 &&
            typeof group.labelFr === "string" &&
            group.labelFr.trim().length > 0 &&
            typeof group.required === "boolean" &&
            Number.isSafeInteger(min) &&
            min >= 0 &&
            Number.isSafeInteger(max) &&
            max >= min &&
            max <= group.choices.length &&
            group.required === min > 0 &&
            group.choices.length > 0 &&
            new Set(choiceIds).size === choiceIds.length &&
            group.choices.every(
              (choice) =>
                typeof choice.id === "string" &&
                choice.id.length > 0 &&
                typeof choice.labelEn === "string" &&
                choice.labelEn.trim().length > 0 &&
                typeof choice.labelFr === "string" &&
                choice.labelFr.trim().length > 0 &&
                (choice.priceDelta === null ||
                  (typeof choice.priceDelta === "number" &&
                    Number.isFinite(choice.priceDelta) &&
                    choice.priceDelta >= 0)),
            )
          );
        })
      );
    }),
  ).toBe(true);

  const computedCounts = new Map<string, number>();
  for (const item of catalog.items) {
    computedCounts.set(item.categoryId, (computedCounts.get(item.categoryId) ?? 0) + 1);
  }
  expect(
    catalog.categories.every((category) => category.count === computedCounts.get(category.id)),
  ).toBe(true);
  expect(catalog.categories.reduce((sum, category) => sum + category.count, 0)).toBe(
    catalog.items.length,
  );
  expect(catalog.popularItemIds.every((id) => itemIds.includes(id))).toBe(true);
  const brandIds = catalog.brands.map((brand) => brand.id);
  expect(new Set(brandIds).size).toBe(brandIds.length);
  expect(
    catalog.brands.every(
      (brand) =>
        brand.heroItemIds.every((id) => itemIds.includes(id)) &&
        brand.rails.every(
          (rail) => rail.itemIds.every((id) => itemIds.includes(id)) && Array.isArray(rail.extras),
        ),
    ),
  ).toBe(true);
  expect(catalog.checkout.card).toBe(catalog.checkout.onlineOrdering);
  expect(!catalog.checkout.interac || catalog.checkout.onlineOrdering).toBe(true);

  // Compare customer-visible menu and checkout contracts across apex/www while
  // excluding origin-specific absolute URLs and generatedAt timestamps.
  const contract = {
    version: catalog.version,
    categories: catalog.categories.map(({ id, slug, name, description, sortOrder, count }) => ({
      id,
      slug,
      name,
      description,
      sortOrder,
      count,
    })),
    items: catalog.items.map(
      ({
        id,
        categoryId,
        name,
        description,
        price,
        compareAtPrice,
        badges,
        orderable,
        modifierGroups,
        search,
      }) => ({
        id,
        categoryId,
        name,
        description,
        price,
        compareAtPrice,
        badges,
        orderable,
        modifierGroups,
        search,
      }),
    ),
    popularItemIds: catalog.popularItemIds,
    brands: catalog.brands.map(({ id, name, heroItemIds, rails }) => ({
      id,
      name,
      heroItemIds,
      rails,
    })),
    checkout: catalog.checkout,
  };
  const contractSha256 = createHash("sha256").update(JSON.stringify(contract)).digest("hex");
  const orderableItems = catalog.items.filter((item) => item.orderable);
  const orderableWithoutModifierItems = orderableItems
    .filter((item) => item.modifierGroups.length === 0)
    .map(({ id, categoryId, name, price }) => ({ id, categoryId, name, price }));

  return {
    host,
    status: response.status,
    bytes: bytes.length,
    sha256,
    contractSha256,
    itemCount: catalog.items.length,
    categoryCount: catalog.categories.length,
    brandCount: catalog.brands.length,
    orderableCount: orderableItems.length,
    orderableWithoutModifiers: orderableWithoutModifierItems.length,
    orderableWithoutModifierItems,
    ...(host === "bmbd.ca"
      ? {
          itemInventory: catalog.items.map(
            ({ id, categoryId, name, price, orderable, modifierGroups }) => ({
              id,
              categoryId,
              nameFr: name.fr,
              price,
              orderable,
              modifierGroupIds: modifierGroups.map((group) => group.id).sort(),
            }),
          ),
        }
      : {}),
    checkout: catalog.checkout,
    contract,
  };
}

describe("BMBD public mobile catalogue proof", () => {
  it("reads the complete JSON catalogue on apex and www using anonymous GET only", async () => {
    const [apex, www] = await Promise.all([
      observeCatalog("bmbd.ca"),
      observeCatalog("www.bmbd.ca"),
    ]);
    console.log(
      "BMBD_MOBILE_CATALOG_PROOF",
      JSON.stringify([
        { ...apex, contract: undefined },
        { ...www, contract: undefined },
      ]),
    );
    expect(apex.contract).toEqual(www.contract);
    expect(apex.contractSha256).toBe(www.contractSha256);
    expect(apex.itemInventory).toHaveLength(apex.itemCount);
  }, 60000);
});
