import { bolonHeadingEs } from "@/lib/brand/bolon-headings";
import { createFileRoute, Link } from "@tanstack/react-router";
import { MapPin } from "lucide-react";
import { PPPHeader } from "@/components/layout/ppp-header";
import { PPPFooter } from "@/components/layout/ppp-footer";
import { MobileOrderBar } from "@/components/layout/mobile-order-bar";
import { SearchOverlay } from "@/components/search/search-overlay";
import { LocationSheet } from "@/components/layout/location-sheet";
import { OrderSheet } from "@/components/layout/order-sheet";
import { usePPP } from "@/context/ppp-store";
import { useBrand } from "@/context/brand";
import {
  canOrder,
  dailySchedule,
  comingSoonLocations,
  openLocations,
  pastLocations,
} from "@/config/locations";
import { canonicalUrl } from "@/config/site";
import { currentBrand } from "@/lib/brand/current";
import { brandKitchenOptions } from "@/lib/brand/selected-location";
import { Locations72Section } from "@/components/locations/locations-72-section";

export const Route = createFileRoute("/locations/")({
  head: () => {
    const brand = currentBrand();
    const name = brand.id === "bmbd" ? "Bin Molle & Bin Dure" : brand.name;
    const description =
      brand.id === "bmbd"
        ? "Every Bin Molle & Bin Dure location: open restaurants in Notre-Dame-de-Grâce and Saint-Léonard."
        : `Find ${name} in Montréal: location details, hours and available ordering options.`;
    return {
      meta: [
        { title: `${name} Locations | Montréal & Area` },
        { name: "description", content: description },
        { property: "og:title", content: `${name} Locations` },
        {
          property: "og:description",
          content:
            brand.id === "bmbd"
              ? "Find an open BMBD, see what's coming soon, and read our location history."
              : `Find an open ${name} location in Montréal.`,
        },
        { property: "og:type", content: "website" },
        { property: "og:url", content: canonicalUrl("/locations") },
        { name: "twitter:card", content: "summary" },
      ],
      links: [{ rel: "canonical", href: canonicalUrl("/locations") }],
    };
  },
  component: LocationsPage,
});

function LocationsPage() {
  const { t } = usePPP();
  const brand = useBrand();
  const visibleLocationIds = new Set(brandKitchenOptions(brand).map((option) => option.locationId));
  const brandOpenLocations = openLocations.filter((location) =>
    visibleLocationIds.has(location.id),
  );
  const brandComingSoonLocations = comingSoonLocations.filter((location) =>
    visibleLocationIds.has(location.id),
  );
  const brandPastLocations = pastLocations.filter((location) =>
    visibleLocationIds.has(location.id),
  );

  return (
    <div className="min-h-dvh bg-background pb-20 lg:pb-0">
      <PPPHeader />
      <main className="mx-auto max-w-[110rem] px-3 pt-24 sm:px-6 lg:pt-28">
        <h1
          className="font-display text-5xl uppercase leading-[0.85] sm:text-7xl"
          style={brand.id === "bolon" ? { overflowWrap: "anywhere" } : undefined}
        >
          {t("Our locations", "Nos emplacements", bolonHeadingEs("locations"))}
        </h1>
        <p className="mt-3 max-w-2xl text-sm text-muted-foreground">
          {t(
            "Choose a location for hours, directions and ordering options.",
            "Choisissez une succursale pour connaître ses heures, obtenir un itinéraire ou commander.",
            "Elige una sucursal para consultar horarios, indicaciones y opciones de pedido.",
          )}
        </p>

        <Section
          title={t("Montréal locations", "Succursales à Montréal", "Sucursales en Montreal")}
          locations={brandOpenLocations}
          badgeClass="border-primary text-foreground"
        />
        <Section
          title={t("Coming soon", "Bientôt ouvert")}
          locations={brandComingSoonLocations}
          badgeClass="border-accent text-accent"
        />
        <Section
          title={t("Past locations", "Anciens emplacements")}
          locations={brandPastLocations}
          badgeClass="border-border text-muted-foreground"
        />
        <Locations72Section />
      </main>
      <PPPFooter />
      <MobileOrderBar />
      <SearchOverlay />
      <LocationSheet />
      <OrderSheet />
    </div>
  );
}

function Section({
  title,
  locations,
  badgeClass,
}: {
  title: string;
  locations: typeof openLocations;
  badgeClass: string;
}) {
  const { t, lang } = usePPP();
  if (locations.length === 0) return null;

  return (
    <section className="mt-10">
      <h2 className="font-display text-2xl uppercase leading-none">{title}</h2>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {locations.map((l) => (
          <li key={l.id} className="border border-border bg-card p-4">
            <div className="flex items-start justify-between gap-2">
              <p className="font-display text-xl uppercase leading-tight">{l.neighborhood}</p>
              <span
                className={`shrink-0 border px-2 py-0.5 text-[0.55rem] font-bold uppercase tracking-widest ${badgeClass}`}
              >
                {l.lifecycleStatus === "open"
                  ? t("Location", "Succursale", "Sucursal")
                  : l.lifecycleStatus === "coming_soon"
                    ? t("Coming soon", "Bientôt")
                    : t("Closed", "Fermé")}
              </span>
            </div>
            <p className="mt-2 flex items-start gap-2 text-sm text-muted-foreground">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <span>
                {l.address}, {l.city} ({l.province})
              </span>
            </p>
            <p className="mt-2 text-sm">{dailySchedule(l)?.[lang]}</p>
            <Link
              to="/locations/$slug"
              params={{ slug: l.slug }}
              className="mt-3 inline-block border border-border px-4 py-2 text-xs font-bold uppercase tracking-widest focus-ppp hover:border-primary"
            >
              {canOrder(l)
                ? t("Order / details", "Commander / détails")
                : t("View details", "Voir les détails")}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
