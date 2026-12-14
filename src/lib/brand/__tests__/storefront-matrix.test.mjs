/**
 * Temporary observation only, PR 50. No deployment. Public hostnames from the
 * approved brand list only. Never follow a redirect or read a private endpoint.
 * Read status fields and aggregate counts, never log bodies or request headers.
 */
import { createHash } from "node:crypto";
import { resolve4 } from "node:dns/promises";
import { expect, it } from "vitest";

const names = {
  ppp: "PPP Pizzeria",
  ooeuf: "OOEUF",
  dejeunermontreal: "Déjeuner Montréal",
  pipita: "Pi Pita",
  pitalibanais: "Pita Libanais",
  mythosgo: "Mythos & Go",
  nutrishake: "Nutrition Shake",
  bmbd: "BMBD",
  ocrepe: "OCRÊPE",
  viennoise: "Gâteau Montréal",
  tacomontreal: "Taco Mexican",
  pizzaalgerie: "Pizza Algérie",
  popoulet: "Po Poulet",
  pouletexpress: "Poulet Poulet",
  bolon: "Café Bolon",
  placeafrique: "Place Afrique",
};

const storefronts = [
  "bmbd",
  "ooeuf",
  "viennoise",
  "pipita",
  "popoulet",
  "tacomontreal",
  "ocrepe",
  "nutrishake",
  "bolon",
];
const aliases = [
  "boloncafe",
  "nutritionshake",
  "dejeunermontreal",
  "pitalibanais",
  "mythosgo",
  "pizzaalgerie",
  "pouletexpress",
  "placeafrique",
];
const both = (host) => [host, "www." + host];
const targets = [
  ...both("pppmtl.com").map((host) => [host, "ppp"]),
  ...storefronts.flatMap((brand) => both(brand + ".ca").map((host) => [host, brand])),
  ...Object.keys(names).map((brand) => [brand + ".on2go.ca", brand]),
];
const forDns = aliases.flatMap((name) => both(name + ".ca"));
const publicPaths = ["/healthz", "/", "/menu", "/order", "/api/mobile/v1/catalog"];

const clean = (s) =>
  s
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, " ")
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]*>/g, " ")
    .replace(/&amp;|&#38;/gi, "&")
    .replace(/\s+/g, " ")
    .trim();
const key = (s) =>
  s
    .normalize("NFKD")
    .toLowerCase()
    .replace(/œ/g, "oe")
    .replace(/[^a-z0-9]/g, "");
const size = (a) => (Array.isArray(a) ? a.length : null);
const bool = (x) => (typeof x === "boolean" ? x : null);

// Compare only public, host-independent catalogue business fields. URLs,
// timestamps, logos and checkout flags are intentionally separate observations.
function stable(value) {
  if (Array.isArray(value)) return value.map(stable);
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.keys(value)
        .sort()
        .map((k) => [k, stable(value[k])]),
    );
  }
  return value;
}
const byId = (a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0);
const validId = (x) => typeof x === "string" && x.length > 0;
const validPrice = (x) => x === null || (typeof x === "number" && Number.isFinite(x));
const bilingual = (x) => typeof x?.fr === "string" && typeof x?.en === "string";

function catalogFingerprint(data) {
  if (!Array.isArray(data?.items) || !Array.isArray(data?.categories)) {
    return { valid: false, reason: "missing-arrays" };
  }
  const { items, categories } = data;
  if (!items.length || !categories.length) return { valid: false, reason: "empty-catalog" };
  if (
    !items.every(
      (x) =>
        x &&
        validId(x.id) &&
        validId(x.categoryId) &&
        bilingual(x.name) &&
        validPrice(x.price) &&
        validPrice(x.compareAtPrice) &&
        typeof x.orderable === "boolean" &&
        Array.isArray(x.modifierGroups),
    )
  ) {
    return { valid: false, reason: "invalid-item" };
  }
  if (
    !categories.every(
      (x) => x && validId(x.id) && bilingual(x.name) && Number.isInteger(x.count) && x.count > 0,
    )
  ) {
    return { valid: false, reason: "invalid-category" };
  }
  if (
    new Set(items.map((x) => x.id)).size !== items.length ||
    new Set(categories.map((x) => x.id)).size !== categories.length
  ) {
    return { valid: false, reason: "duplicate-id" };
  }
  const counts = new Map(categories.map((x) => [x.id, 0]));
  for (const item of items) {
    if (!counts.has(item.categoryId)) return { valid: false, reason: "orphan-item" };
    counts.set(item.categoryId, counts.get(item.categoryId) + 1);
  }
  if (categories.some((x) => counts.get(x.id) !== x.count)) {
    return { valid: false, reason: "category-count-mismatch" };
  }
  const business = {
    items: items
      .map(({ id, categoryId, name, price, compareAtPrice, orderable, modifierGroups }) => ({
        id,
        categoryId,
        name,
        price,
        compareAtPrice,
        orderable,
        modifierGroups,
      }))
      .sort(byId),
    categories: categories.map(({ id, name, count }) => ({ id, name, count })).sort(byId),
  };
  return {
    valid: true,
    sha256: createHash("sha256")
      .update(JSON.stringify(stable(business)))
      .digest("hex"),
  };
}

it("fingerprints complete business fields and rejects incomplete or inconsistent catalogues offline", () => {
  const a = {
    id: "a",
    categoryId: "c",
    name: { fr: "A", en: "A" },
    price: 4,
    compareAtPrice: null,
    orderable: true,
    modifierGroups: [{ id: "g", options: [{ id: "o", price: 1 }] }],
  };
  const b = { ...a, id: "b", price: 5 };
  const c = { id: "c", name: { fr: "Desserts", en: "Desserts" }, count: 2 };
  const base = { items: [a, b], categories: [c] };
  const digest = catalogFingerprint(base);
  expect(digest.valid).toBe(true);
  expect(
    catalogFingerprint({
      ...base,
      generatedAt: "different",
      items: [
        { ...b, image: "https://example.com/b" },
        { ...a, image: "https://example.org/a" },
      ],
    }),
  ).toEqual(digest);
  for (const change of [
    { price: 6 },
    { orderable: false },
    { name: { en: "B", fr: "Autre" } },
    { modifierGroups: [{ id: "g", options: [{ id: "o", price: 2 }] }] },
  ]) {
    const changed = catalogFingerprint({ ...base, items: [{ ...a, ...change }, b] });
    expect(changed.valid).toBe(true);
    expect(changed.sha256).not.toBe(digest.sha256);
  }
  expect(catalogFingerprint({ ...base, items: [a, a] }).reason).toBe("duplicate-id");
  expect(catalogFingerprint({ ...base, items: [{ ...a, categoryId: "unknown" }, b] }).reason).toBe(
    "orphan-item",
  );
  expect(catalogFingerprint({ ...base, categories: [{ ...c, count: 1 }] }).reason).toBe(
    "category-count-mismatch",
  );
  expect(
    catalogFingerprint({ ...base, items: [{ ...a, modifierGroups: undefined }, b] }).reason,
  ).toBe("invalid-item");
  expect(catalogFingerprint({ items: [a] }).reason).toBe("missing-arrays");
});

async function get(host, path) {
  try {
    const res = await fetch("https://" + host + path, {
      method: "GET",
      redirect: "manual",
      credentials: "omit",
      headers: { "Cache-Control": "no-cache", "User-Agent": "BMBD-storefront-verification/1.0" },
      signal: AbortSignal.timeout(path === "/api/public/clover-menu" ? 20000 : 8000),
    });
    if (!res.ok) {
      await res.body?.cancel();
      return [res.status, "", null];
    }
    const raw = await res.text();
    if (res.headers.get("content-type")?.includes("application/json")) {
      return [res.status, "", JSON.parse(raw)];
    }
    return [res.status, raw, null];
  } catch (error) {
    const known = ["TimeoutError", "AbortError", "SyntaxError", "TypeError"];
    const reason = known.includes(error?.name) ? error.name : "unknown";
    console.log("STORE_ERROR " + JSON.stringify({ host, path, reason }));
    return [0, "", null];
  }
}

async function observe([host, brand]) {
  const row = { host, observedAt: new Date().toISOString(), status: [] };
  for (const path of publicPaths) {
    const [status, html, data] = await get(host, path);
    row.status.push(status);
    if (path === "/healthz") {
      row.service = ["bmbd", "pppmtl"].includes(data?.service) ? data.service : null;
      row.healthy = data?.status === "ok";
      row.sha = /^[a-f0-9]{40}$/.test(data?.commit) ? data.commit : null;
    } else if (path === "/api/mobile/v1/catalog") {
      row.items = size(data?.items);
      row.categories = size(data?.categories);
      row.catalogFingerprint =
        status === 200 ? catalogFingerprint(data) : { valid: false, reason: "http-unavailable" };
      row.checkout = ["onlineOrdering", "card", "interac"].map((field) =>
        bool(data?.checkout?.[field]),
      );
    } else {
      const text = clean(html);
      if (path === "/") {
        row.nameInHtmlText = key(text).includes(key(names[brand]));
        row.homeCount = text.match(/\b(\d{2,3})\s+(?:articles|items)\b/i)?.[1] ?? null;
      }
      if (path === "/menu") row.menuPrice = /434[.,]88/.test(text);
      if (brand !== "bmbd" && /\bBMBD\b/i.test(text)) (row.bmbdText ??= []).push(path);
      if (brand !== "ppp" && /\bPPP (Pizzeria|Direct)\b/i.test(text))
        (row.pppText ??= []).push(path);
    }
  }
  console.log("STORE_RESULT " + JSON.stringify(row));
  return row;
}

// Sample apex and www serially, never sending cookies or invoking checkout.
async function inventory(host, pass) {
  const started = Date.now();
  const [http, , feed] = await get(host, "/api/public/clover-menu");
  const sections = [feed?.items, feed?.categories, feed?.modifierGroups];
  const counts = sections.map(size);
  const digest = sections.every(Array.isArray)
    ? createHash("sha256").update(JSON.stringify(sections)).digest("hex")
    : null;
  const at = new Date().toISOString();
  const ms = Date.now() - started;
  console.log("MENU_FEED " + JSON.stringify({ host, pass, at, ms, http, counts, digest }));
}

it("observes every approved storefront and checks undelegated aliases via DNS only", async () => {
  expect(new Set(targets.map(([host]) => host)).size).toBe(36);
  expect(new Set(forDns).size).toBe(16);
  console.log("STORE_START " + new Date().toISOString() + " " + publicPaths.join(" "));
  for (const host of forDns) {
    const result = await resolve4(host)
      .then((a) => a.length)
      .catch((e) =>
        ["ENOTFOUND", "ENODATA", "ESERVFAIL", "ETIMEOUT"].includes(e.code) ? e.code : "unknown",
      );
    console.log("ALIAS_DNS " + JSON.stringify({ host, result }));
  }
  const feeds = [...both("pppmtl.com"), ...both("bmbd.ca")];
  for (const host of feeds) await inventory(host, 1);
  const observations = [];
  for (let i = 0; i < targets.length; i += 3) {
    observations.push(...(await Promise.all(targets.slice(i, i + 3).map(observe))));
  }
  const baseline = observations.find((row) => row.host === "bmbd.ca");
  const reference =
    baseline?.service === "bmbd" && baseline?.healthy && baseline?.catalogFingerprint?.valid
      ? baseline.catalogFingerprint.sha256
      : null;
  const rows = observations.filter((row) => !["pppmtl.com", "www.pppmtl.com"].includes(row.host));
  const comparable = rows.filter(
    (row) => row.service === "bmbd" && row.healthy && row.catalogFingerprint?.valid,
  );
  console.log(
    "CATALOG_PARITY " +
      JSON.stringify({
        at: new Date().toISOString(),
        scope: "BMBD shared storefronts; not Clover inventory certification",
        baseline: reference,
        total: rows.length,
        comparable: comparable.length,
        matching:
          reference === null
            ? null
            : comparable.filter((row) => row.catalogFingerprint.sha256 === reference).length,
        differingHosts:
          reference === null
            ? []
            : comparable
                .filter((row) => row.catalogFingerprint.sha256 !== reference)
                .map((row) => row.host),
        unverifiedHosts: rows.filter((row) => !comparable.includes(row)).map((row) => row.host),
      }),
  );
  for (const host of feeds.reverse()) await inventory(host, 2);
  console.log("STORE_END " + new Date().toISOString());
}, 180000);
