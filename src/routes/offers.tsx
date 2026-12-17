import { PhonePickupOffers } from "@/components/menu/phone-pickup-offers";
import { getPhonePickupOffers } from "@/data/phone-pickup-offers";
import { createFileRoute, Link } from "@tanstack/react-router";
import { PPPHeader } from "@/components/layout/ppp-header";
import { PPPFooter } from "@/components/layout/ppp-footer";
import { MobileOrderBar } from "@/components/layout/mobile-order-bar";
import { SearchOverlay } from "@/components/search/search-overlay";
import { LocationSheet } from "@/components/layout/location-sheet";
import { OrderSheet } from "@/components/layout/order-sheet";
import { MenuImage } from "@/components/menu/menu-item-image";
import { usePPP } from "@/context/ppp-store";
import { getDiscountedItems } from "@/lib/promotions";
import { localizedDescription, localizedName } from "@/lib/search";
import { orderSearch } from "@/lib/order-links";
import { canonicalUrl } from "@/config/site";
import { currentBrand } from "@/lib/brand/current";
import { useBrand } from "@/context/brand";

export const Route = createFileRoute("/offers")({
  head: () => {
    const brand = currentBrand();
    const brandLabel = brand.id === "bmbd" ? "BMBD" : brand.name;
    const title =
      brand.id === "bmbd"
        ? "Offres à emporter | Bin Molle & Bin Dure NDG Montréal"
        : `Offres à emporter | ${brand.name} Montréal`;
    const description =
      brand.id === "bmbd"
        ? "Découvrez les offres de pizza et de repas familiaux à emporter chez BMBD NDG. Commandez par téléphone et confirmez le lieu de ramassage."
        : `Consultez les offres actuellement confirmées pour ${brandLabel} à Montréal. Les options de commande sont indiquées selon leur disponibilité.`;
    const openGraphTitle =
      brand.id === "bmbd"
        ? "Offres à emporter | Bin Molle & Bin Dure NDG"
        : `Offres à emporter | ${brand.name}`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: openGraphTitle },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { property: "og:url", content: canonicalUrl("/offers") },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      links: [{ rel: "canonical", href: canonicalUrl("/offers") }],
    };
  },
  component: OffersPage,
});

function OffersPage() {
  const { lang, locationId, t } = usePPP();
  const brand = useBrand();
  // These three phone-only offers and the catalog discount ledger are approved
  // for BMBD only. Franchises fail closed until they have their own confirmed data.
  const deals = brand.id === "bmbd" ? getDiscountedItems(locationId) : [];
  const phone = brand.id === "bmbd" ? getPhonePickupOffers(locationId) : [];
  const brandLabel = brand.id === "bmbd" ? "BMBD" : brand.name;

  return (
    <div className="min-h-dvh bg-background pb-20 lg:pb-0">
      <PPPHeader />
      <main className="mx-auto max-w-[110rem] px-3 pt-24 sm:px-6 lg:pt-28">
        <h1 className="font-display text-5xl uppercase leading-[0.85] sm:text-7xl">
          {t(`${brandLabel} offers`, `Offres ${brandLabel}`, `Ofertas ${brandLabel}`)}
        </h1>
        <PhonePickupOffers offers={phone} heading="h2" />
        {phone.length + deals.length === 0 && (
          <p className="mt-6">
            {t("No offers today.", "Aucune offre aujourd’hui.", "No hay ofertas hoy.")}
          </p>
        )}
        {deals.length > 0 && (
          <ul className="mt-6 grid gap-2 sm:grid-cols-2 xl:grid-cols-3">
            {deals.map(({ item, percent, save }) => (
              <li key={item.id}>
                <Link
                  to="/order"
                  search={orderSearch({ item: item.id })}
                  className="press-tap flex h-full items-stretch gap-3 border border-border bg-card transition-colors hover:border-primary focus-ppp"
                >
                  <MenuImage src={item.image} alt={localizedName(item, lang)} variant="list" />
                  <span className="min-w-0 flex-1 py-3 pr-3">
                    <span className="inline-block bg-primary px-1.5 py-0.5 text-[0.55rem] font-bold uppercase tracking-widest text-primary-foreground">
                      −{percent}% · {t("save", "économisez", "ahorra")} ${save.toFixed(2)}
                    </span>
                    <span className="mt-1 block font-display text-lg uppercase leading-tight">
                      {localizedName(item, lang)}
                    </span>
                    <span className="mt-1 line-clamp-2 block text-xs text-muted-foreground">
                      {localizedDescription(item, lang)}
                    </span>
                    <span className="mt-2 flex items-baseline gap-2">
                      <span className="font-display text-2xl leading-none text-flame">
                        ${(item.price as number).toFixed(2)}
                      </span>
                      <span className="text-xs text-muted-foreground line-through">
                        ${(item.compareAtPrice as number).toFixed(2)}
                      </span>
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
        <Link
          to="/menu"
          className="mt-4 inline-flex min-h-11 items-center font-semibold underline focus-ppp"
        >
          {t("See the full menu", "Voir le menu complet", "Ver el menú completo")}
        </Link>
      </main>
      <PPPFooter />
      <MobileOrderBar />
      <SearchOverlay />
      <LocationSheet />
      <OrderSheet />
    </div>
  );
}
