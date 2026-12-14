import { useEffect, useMemo, useRef, useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Bike, Mic, Phone, Search, ShoppingBag, X } from "lucide-react";
import { PPPHeader } from "@/components/layout/ppp-header";
import { PPPFooter } from "@/components/layout/ppp-footer";
import { LocationSheet } from "@/components/layout/location-sheet";
import { OrderSheet } from "@/components/layout/order-sheet";
import { SearchOverlay } from "@/components/search/search-overlay";
import { ItemSheet } from "@/components/order/item-sheet";
import { CartPanel } from "@/components/order/cart-panel";
import { AllCategoriesSheet } from "@/components/order/all-categories-sheet";
import { MenuImage } from "@/components/menu/menu-item-image";
import { DeliveryAddressSheet } from "@/components/order/delivery-address-sheet";
import { usePPP, useSelectedLocation } from "@/context/ppp-store";
import { menuRepository } from "@/lib/menu-repository";
import {
  categoryLabel,
  isDiscounted,
  orderCategories,
  orderFilters,
  resolveOrderLink,
} from "@/lib/order-discovery";
import { localizedDescription, localizedName } from "@/lib/search";
import { cartTotals } from "@/lib/cart";
import { useVoiceSearch } from "@/hooks/use-voice-search";
import type { MenuItem } from "@/data/menu";
import { pppBusiness } from "@/config/business";
import { canonicalUrl } from "@/config/site";
import { currentBrand } from "@/lib/brand/current";
import { useBrand, useOrderingChannels, useSelectedBrandKitchenLocation } from "@/context/brand";
import { brandPhone } from "@/config/brands";
import { MobileOrderBar } from "@/components/layout/mobile-order-bar";
import { canUseIntegratedCart } from "@/lib/brand/checkout-availability";

export const Route = createFileRoute("/order")({
  validateSearch: (
    search: Record<string, unknown>,
  ): { category?: string | undefined; item?: string | undefined; q?: string | undefined } => {
    const pick = (key: string) =>
      typeof search[key] === "string" && search[key] ? (search[key] as string) : undefined;
    return { category: pick("category"), item: pick("item"), q: pick("q") };
  },
  head: () => {
    const brand = currentBrand();
    const title = `Order online | ${brand.name} — Pickup & Delivery`;
    const description = `Browse the ${brand.name} menu. Check the available kitchen and pickup or delivery options before ordering.`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { property: "og:url", content: canonicalUrl("/order") },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      links: [{ rel: "canonical", href: canonicalUrl("/order") }],
    };
  },
  component: OrderPage,
});

function OrderPage() {
  const { locationId, mode, setMode, lang, t, openLocationSheet, openCart, cart } = usePPP();
  const search = Route.useSearch();
  const navigate = useNavigate({ from: "/order" });
  const location = useSelectedLocation();
  const brand = useBrand();
  const brandLabel = brand.id === "bmbd" ? "BMBD" : brand.name;
  const selectedKitchen = useSelectedBrandKitchenLocation();
  const verifiedOrderingChannels = useOrderingChannels(lang, selectedKitchen);
  const brandPhoneNumber = brandPhone(brand);
  const canUseCart =
    canUseIntegratedCart(brand.id, selectedKitchen.id) && selectedKitchen.ordering.direct;
  const categories = useMemo(() => orderCategories(locationId), [locationId]);
  const { category, item, q } = search;
  const link = useMemo(
    () => resolveOrderLink({ category, item, q }, locationId),
    [category, item, q, locationId],
  );
  const [activeCategory, setActiveCategory] = useState(link.category);
  const [query, setQuery] = useState(link.query);
  const [filter, setFilter] = useState<"all" | "popular" | "deals">("all");
  const [selected, setSelected] = useState<MenuItem | null>(link.item);
  const [allCategoriesOpen, setAllCategoriesOpen] = useState(false);
  const [addressOpen, setAddressOpen] = useState(false);
  const [deliveryAddress, setDeliveryAddress] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const totals = cartTotals(cart);

  // A link opened from the search overlay may target the page already being viewed.
  // Clearing consumed URL parameters must leave the visitor's local edits intact.
  useEffect(() => {
    if (!category && !item && !q) {
      setSelected(null);
      return;
    }
    setActiveCategory(link.category);
    setQuery(link.query);
    setSelected(link.item);
    setFilter("all");
  }, [link, category, item, q]);

  const clearDeepLink = () => {
    if (search.item || search.category || search.q) {
      void navigate({ search: {}, replace: true, resetScroll: false });
    }
  };

  const changeQuery = (text: string) => {
    setQuery(text);
    setFilter("all");
    clearDeepLink();
  };
  const chooseCategory = (id: string) => {
    changeQuery("");
    setActiveCategory(id);
    window.scrollTo({ top: 0, behavior: "auto" });
  };
  const voice = useVoiceSearch(lang, changeQuery);
  const listening = voice.status === "listening";
  const voiceUnavailable =
    voice.status === "denied" || voice.status === "unsupported" || voice.status === "error";

  const term = query.trim();
  const activeName = categories.find((c) => c.id === activeCategory) ?? categories[0];
  const categoryId = activeName?.id ?? "";
  const groups = useMemo(
    () =>
      orderFilters(
        term
          ? menuRepository.search({ query: term, language: lang, locationId }).items
          : menuRepository.getItemsInCategory(categoryId, locationId),
      ),
    [term, lang, locationId, categoryId],
  );
  const filters = (
    [
      ["all", t("All", "Tout", "Todo")],
      ["popular", t("Most ordered", "Plus commandés", "Más pedidos")],
      ["deals", t("On sale", "En rabais", "En oferta")],
    ] as const
  ).filter(
    ([id]) => id === "all" || (groups[id].length > 0 && groups[id].length < groups.all.length),
  );
  const currentFilter = filters.some(([id]) => id === filter) ? filter : "all";
  const results = groups[currentFilter];
  const popular = useMemo(() => menuRepository.getPopularItems(locationId, 10), [locationId]);
  const money = useMemo(
    () =>
      new Intl.NumberFormat(lang === "fr" ? "fr-CA" : lang === "es" ? "es-CA" : "en-CA", {
        style: "currency",
        currency: "CAD",
      }),
    [lang],
  );

  // Only brands with NDG declared may use the shared Clover cart, and only at NDG.
  if (!canUseCart) {
    return (
      <div className="min-h-dvh bg-background pb-20 lg:pb-0">
        <PPPHeader />
        <main className="mx-auto max-w-4xl px-4 pt-24 pb-24 sm:px-6 lg:pt-32">
          <p className="font-display text-[0.6rem] uppercase tracking-[0.35em] text-accent">
            {selectedKitchen.neighborhood}
          </p>
          <h1 className="mt-2 font-display text-4xl uppercase leading-none sm:text-6xl">
            {t(`Order ${brand.name}`, `Commander ${brand.name}`, `Pedir ${brand.name}`)}
          </h1>
          <p className="mt-5 max-w-2xl text-sm text-muted-foreground">
            {t(
              `Online checkout for ${brand.name} is not connected on this site yet. Use a verified delivery app below or contact the restaurant directly.`,
              `Le paiement en ligne pour ${brand.name} n'est pas relié à ce site pour le moment. Utilisez une application de livraison confirmée ci-dessous ou contactez directement le restaurant.`,
              `El pago en línea de ${brand.name} todavía no está conectado en este sitio. Usa una aplicación de entrega verificada o contacta directamente con el restaurante.`,
            )}
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href={`tel:${brandPhoneNumber.e164}`}
              className="inline-flex items-center gap-2 border border-border px-5 py-3 font-display text-lg uppercase leading-none hover:border-primary focus-ppp"
            >
              <Phone className="h-4 w-4 text-primary" />
              {brandPhoneNumber.display}
            </a>
            <Link
              to="/menu"
              className="inline-flex items-center border border-border px-5 py-3 font-display text-lg uppercase leading-none hover:border-primary focus-ppp"
            >
              {t("View the menu", "Voir le menu", "Ver el menú")}
            </Link>
          </div>
          {verifiedOrderingChannels.length > 0 ? (
            <section className="mt-10">
              <h2 className="font-display text-2xl uppercase leading-none">
                {t(
                  "Verified ordering apps",
                  "Applications de commande confirmées",
                  "Aplicaciones de pedido verificadas",
                )}
              </h2>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {verifiedOrderingChannels.map((channel) => (
                  <li key={channel.id}>
                    <a
                      href={channel.orderingUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between border border-border bg-card px-4 py-4 font-display text-lg uppercase hover:border-primary focus-ppp"
                    >
                      {channel.name}
                      <span className="text-xs font-bold text-muted-foreground">
                        {channel.labelFr}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          ) : (
            <p className="mt-8 border border-dashed border-border p-4 text-sm text-muted-foreground">
              {t(
                "No online ordering platform has been confirmed for this kitchen yet. Please call the restaurant.",
                "Aucune plateforme de commande en ligne n'est confirmée pour cette cuisine. Veuillez appeler le restaurant.",
                "Ninguna plataforma de pedido en línea está confirmada para esta cocina. Llama al restaurante.",
              )}
            </p>
          )}
        </main>
        <PPPFooter />
        <MobileOrderBar />
        <SearchOverlay />
        <LocationSheet />
        <OrderSheet />
      </div>
    );
  }

  return (
    <div className="min-h-dvh bg-background pb-28 lg:pb-0">
      <PPPHeader />
      <main className="mx-auto max-w-[110rem] px-3 pt-16 sm:px-6 lg:pt-28">
        <h1 className="font-display text-xl uppercase leading-none sm:text-4xl">
          {t("Order", "Commander", "Pedir")}{" "}
          <span className="text-flame">{pppBusiness.shortLocationName}</span>
        </h1>

        {/* Order terminal: mode + location + search + voice, always reachable */}
        <div className="sticky top-14 z-40 -mx-3 mt-2 border-y border-border bg-background/95 px-3 py-2 backdrop-blur-xl sm:-mx-6 sm:px-6 lg:top-24">
          <div className="grid gap-1.5 lg:grid-cols-[auto_minmax(0,1fr)_auto] lg:items-center">
            <div className="grid grid-cols-2 border border-border lg:w-56">
              {(["pickup", "delivery"] as const).map((m) => (
                <button
                  key={m}
                  onClick={() => {
                    setMode(m);
                    if (m === "delivery") setAddressOpen(true);
                  }}
                  aria-pressed={mode === m}
                  className={`press-tap inline-flex min-h-11 items-center justify-center gap-2 py-2 text-[0.65rem] font-bold uppercase tracking-widest transition-colors focus-ppp ${
                    mode === m ? "bg-primary text-primary-foreground" : "text-muted-foreground"
                  }`}
                >
                  {m === "pickup" ? (
                    <ShoppingBag className="h-3.5 w-3.5" />
                  ) : (
                    <Bike className="h-3.5 w-3.5" />
                  )}
                  {m === "pickup"
                    ? t("Pickup", "Cueillette", "Recoger")
                    : t("Delivery", "Livraison", "Entrega")}
                </button>
              ))}
            </div>

            <div className="flex min-w-0 items-center gap-2 border border-border px-3">
              <Search className="h-4 w-4 shrink-0 text-muted-foreground" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => changeQuery(e.target.value)}
                enterKeyHint="search"
                aria-label={t("Search the menu", "Rechercher au menu", "Buscar en el menú")}
                placeholder={t(
                  "Search waffles, cakes, drinks…",
                  "Chercher gaufres, gâteaux, boissons…",
                  "Buscar gofres, pasteles, bebidas…",
                )}
                className="h-12 min-w-0 flex-1 bg-transparent text-base outline-none sm:text-sm"
              />
              {query && (
                <button
                  onClick={() => changeQuery("")}
                  aria-label={t("Clear search", "Effacer", "Borrar búsqueda")}
                  className="inline-flex h-11 w-11 items-center justify-center focus-ppp"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
              {voice.supported && (
                <button
                  onClick={listening ? voice.stop : voice.start}
                  aria-label={t("Search by voice", "Rechercher par la voix", "Buscar por voz")}
                  className={`inline-flex h-11 w-11 items-center justify-center focus-ppp ${listening ? "listening-ring text-primary" : "text-primary"}`}
                >
                  <Mic className="h-4 w-4" />
                </button>
              )}
            </div>

            <button
              onClick={openLocationSheet}
              className="hidden truncate border border-border px-3 py-2.5 text-[0.65rem] font-bold uppercase tracking-widest text-muted-foreground hover:text-foreground focus-ppp lg:block"
            >
              {location?.name.replace(/^BMBD/, brandLabel) ??
                t("Choose a location", "Choisir un emplacement", "Elegir una sucursal")}
            </button>
          </div>

          {voiceUnavailable && (
            <p
              role="status"
              className="mt-2 text-[0.65rem] uppercase tracking-widest text-muted-foreground"
            >
              {t(
                "Voice unavailable — type your search instead.",
                "Voix indisponible — tapez votre recherche.",
                "La búsqueda por voz no está disponible. Escribe tu búsqueda.",
              )}
            </p>
          )}

          {mode === "delivery" && (
            <button
              onClick={() => setAddressOpen(true)}
              className="mt-1.5 block w-full truncate border border-dashed border-border px-3 py-1.5 text-left text-[0.62rem] font-bold uppercase tracking-widest text-muted-foreground focus-ppp"
            >
              {deliveryAddress
                ? `${t("Delivering to", "Livraison à", "Entrega en")} · ${deliveryAddress}`
                : t(
                    "Add a delivery address",
                    "Ajouter une adresse de livraison",
                    "Añadir una dirección de entrega",
                  )}
            </button>
          )}

          {/* Sticky category rail */}
          <div className="no-scrollbar mt-1.5 flex gap-1.5 overflow-x-auto pb-1">
            <button
              onClick={() => setAllCategoriesOpen(true)}
              className="sticky left-0 z-10 shrink-0 border border-primary bg-background px-3 py-1.5 text-[0.62rem] font-bold uppercase tracking-widest text-primary focus-ppp"
            >
              {t("All", "Tout", "Todo")} · {categories.length}
            </button>
            {categories.map((c) => (
              <button
                key={c.id}
                onClick={() => chooseCategory(c.id)}
                aria-pressed={!term && categoryId === c.id}
                className={`shrink-0 border px-3 py-1.5 text-[0.62rem] font-bold uppercase tracking-widest transition-colors focus-ppp ${
                  !term && categoryId === c.id
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border text-muted-foreground hover:text-foreground"
                }`}
              >
                {categoryLabel(c, lang)}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 grid grid-cols-[minmax(0,1fr)_auto] items-end gap-3">
          <h2 className="min-w-0 truncate font-display text-2xl uppercase leading-none text-muted-foreground">
            {term
              ? t(`Results for “${term}”`, `Résultats pour « ${term} »`, `Resultados de «${term}»`)
              : activeName
                ? categoryLabel(activeName, lang)
                : t("Menu", "Menu", "Menú")}
          </h2>
          <p
            role="status"
            aria-atomic="true"
            className="shrink-0 text-[0.65rem] font-bold uppercase tracking-widest text-muted-foreground"
          >
            {results.length}{" "}
            {results.length === 1
              ? t("item", "article", "artículo")
              : t("items", "articles", "artículos")}
          </p>
        </div>

        {filters.length > 1 && (
          <div className="mt-2 flex flex-wrap gap-1.5">
            {filters.map(([id, label]) => (
              <button
                key={id}
                onClick={() => setFilter(id)}
                aria-pressed={currentFilter === id}
                className={`border px-3 py-1.5 text-[0.6rem] font-bold uppercase tracking-widest transition-colors focus-ppp ${
                  currentFilter === id
                    ? "border-accent text-accent"
                    : "border-border text-muted-foreground hover:text-foreground"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        )}

        {results.length === 0 ? (
          <p className="mt-6 border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
            {t(
              "Nothing matched that search. Try a category above, or call the restaurant.",
              "Aucun résultat. Essayez une catégorie ci-dessus ou appelez le restaurant.",
              "Sin resultados. Prueba otra categoría o llama al restaurante.",
            )}
          </p>
        ) : (
          <ul className="mt-3 grid gap-1.5 sm:grid-cols-2 sm:gap-2 xl:grid-cols-3">
            {results.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => setSelected(item)}
                  className="press-tap food-motion flex w-full items-stretch gap-3 border-b border-border bg-card text-left transition-colors hover:border-primary focus-ppp sm:border"
                >
                  <span className="order-1 min-w-0 flex-1 py-2.5 pl-3 sm:order-last sm:pl-0 sm:pr-3">
                    {(item.badges.includes("popular") || isDiscounted(item)) && (
                      <span className="mb-1 flex flex-wrap gap-1">
                        {item.badges.includes("popular") && (
                          <span className="border border-accent px-1.5 py-0.5 text-[0.55rem] font-bold uppercase tracking-widest text-accent">
                            {t("Popular", "Populaire", "Popular")}
                          </span>
                        )}
                        {isDiscounted(item) && (
                          <span className="bg-primary px-1.5 py-0.5 text-[0.55rem] font-bold uppercase tracking-widest text-primary-foreground">
                            {t("On sale", "En rabais", "En oferta")}
                          </span>
                        )}
                      </span>
                    )}
                    <span className="line-clamp-2 block font-display text-base uppercase leading-tight sm:text-lg">
                      {localizedName(item, lang)}
                    </span>
                    <span className="mt-0.5 line-clamp-2 block text-[0.7rem] leading-snug text-muted-foreground">
                      {localizedDescription(item, lang)}
                    </span>
                    <span className="mt-1.5 flex items-baseline gap-2">
                      <span className="font-display text-xl leading-none text-flame">
                        {item.price !== null
                          ? money.format(item.price)
                          : t("See price", "Voir le prix", "Ver precio")}
                      </span>
                      {isDiscounted(item) && item.compareAtPrice != null && (
                        <span className="text-[0.7rem] text-muted-foreground line-through">
                          {money.format(item.compareAtPrice)}
                        </span>
                      )}
                    </span>
                  </span>
                  {/* Image sits right on mobile so names and prices scan first */}
                  <MenuImage
                    src={item.image}
                    alt=""
                    variant="list"
                    className="order-2 self-center sm:order-first sm:self-stretch"
                  />
                </button>
              </li>
            ))}
          </ul>
        )}

        {!term && currentFilter === "all" && popular.length > 0 && (
          <section className="mt-4">
            <h2 className="font-display text-xl uppercase leading-none text-muted-foreground sm:text-2xl">
              {t("Popular picks", "Choix populaires", "Opciones populares")}
            </h2>
            <ul className="no-scrollbar mt-2 flex gap-2 overflow-x-auto pb-1">
              {popular.map((item) => (
                <li key={item.id} className="shrink-0">
                  <button
                    onClick={() => setSelected(item)}
                    className="press-tap food-motion w-40 border border-border text-left transition-colors hover:border-primary focus-ppp sm:w-44"
                  >
                    <MenuImage src={item.image} alt="" variant="hero" className="h-24 w-full" />
                    <span className="block px-2.5 py-2">
                      <span className="line-clamp-1 block font-display text-base uppercase leading-tight">
                        {localizedName(item, lang)}
                      </span>
                      <span className="mt-1 block font-display text-lg leading-none text-flame">
                        {item.price !== null
                          ? money.format(item.price)
                          : t("See price", "Voir le prix", "Ver precio")}
                      </span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </section>
        )}

        <div className="mt-10 grid gap-2 border border-border p-5 sm:grid-cols-[1fr_auto] sm:items-center">
          <p className="text-sm text-muted-foreground">
            {t(
              "Prefer to talk it through? The kitchen takes orders by phone.",
              "Vous préférez parler à quelqu'un ? La cuisine prend les commandes par téléphone.",
              "¿Prefieres hablar con alguien? El restaurante acepta pedidos por teléfono.",
            )}
          </p>
          <a
            href={pppBusiness.phone.href}
            className="inline-flex items-center justify-center gap-2 border border-border px-5 py-3 font-display text-lg uppercase leading-none focus-ppp hover:border-primary"
          >
            <Phone className="h-4 w-4 text-primary" />
            {t("Call to order", "Appeler pour commander", "Llamar para pedir")}
          </a>
        </div>
      </main>

      <PPPFooter />

      {/* Contextual cart CTA replaces the home bottom bar inside the order flow */}
      <div className="fixed inset-x-0 bottom-0 z-[70] border-t border-border bg-background/95 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-xl lg:hidden">
        <button
          onClick={openCart}
          className="flex w-full items-center justify-between bg-primary px-4 py-3.5 focus-ppp"
          style={{ boxShadow: "var(--shadow-glow)" }}
        >
          <span className="font-display text-lg uppercase leading-none text-primary-foreground">
            {t("View order", "Voir la commande", "Ver pedido")} · {totals.itemCount}
          </span>
          <span className="font-display text-lg leading-none text-primary-foreground">
            {money.format(totals.knownSubtotal)}
          </span>
        </button>
      </div>

      <button
        onClick={openCart}
        className="fixed bottom-6 right-6 z-[70] hidden items-center gap-3 bg-primary px-5 py-4 focus-ppp lg:inline-flex"
        style={{ boxShadow: "var(--shadow-glow)" }}
      >
        <ShoppingBag className="h-5 w-5 text-primary-foreground" />
        <span className="font-display text-lg uppercase leading-none text-primary-foreground">
          {totals.itemCount} · {money.format(totals.knownSubtotal)}
        </span>
      </button>

      <AllCategoriesSheet
        open={allCategoriesOpen}
        onClose={() => setAllCategoriesOpen(false)}
        onSelect={chooseCategory}
      />
      <ItemSheet
        item={selected}
        onClose={() => {
          setSelected(null);
          clearDeepLink();
        }}
        onSelectItem={(next) => setSelected(next)}
      />
      <CartPanel />
      <DeliveryAddressSheet
        open={addressOpen}
        onClose={() => setAddressOpen(false)}
        onConfirm={setDeliveryAddress}
      />
      <SearchOverlay />
      <LocationSheet />
      <OrderSheet />
    </div>
  );
}
