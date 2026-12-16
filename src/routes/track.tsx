import { bolonHeadingEs } from "@/lib/brand/bolon-headings";
import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ExternalLink, Phone } from "lucide-react";
import { PPPHeader } from "@/components/layout/ppp-header";
import { PPPFooter } from "@/components/layout/ppp-footer";
import { MobileOrderBar } from "@/components/layout/mobile-order-bar";
import { SearchOverlay } from "@/components/search/search-overlay";
import { LocationSheet } from "@/components/layout/location-sheet";
import { OrderSheet } from "@/components/layout/order-sheet";
import { CallbackSheet } from "@/components/support/callback-sheet";
import { OrderTimeline } from "@/components/order/order-timeline";
import { usePPP, useSelectedRestaurantLocation } from "@/context/ppp-store";
import { trackExternalOrder, trackProviderSelected } from "@/lib/analytics";
import { orderingChannels } from "@/config/external-presence";
import { canonicalUrl } from "@/config/site";
import { listMyOrders, type OrderView } from "@/lib/orders/orders.functions";
import { currentBrand } from "@/lib/brand/current";
import { useBrand } from "@/context/brand";
import { brandPhone } from "@/config/brands";

export const Route = createFileRoute("/track")({
  head: () => {
    const brand = currentBrand();
    const title = `Track your order | ${brand.name}`;
    const description =
      brand.id === "bmbd"
        ? "Suivez une commande BMBD Direct, retrouvez une commande dans votre application de livraison ou appelez votre succursale."
        : `Pour suivre une commande ${brand.name}, consultez l'application où vous avez commandé ou contactez le restaurant.`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      links: [{ rel: "canonical", href: canonicalUrl("/track") }],
    };
  },
  component: TrackPage,
});

type Provider = "ppp_direct" | "phone" | "uber_eats" | "doordash" | "skip" | null;

const trackingChannels = orderingChannels.filter((channel) => channel.trackingUrl.trim());

function TrackPage() {
  const { t, lang } = usePPP();
  const brand = useBrand();
  const brandPhoneNumber = brandPhone(brand);
  const location = useSelectedRestaurantLocation();
  const [provider, setProvider] = useState<Provider>(null);
  const marketplace = trackingChannels.find((channel) => channel.id === provider);
  const [phone, setPhone] = useState("");
  const [code, setCode] = useState("");
  const [lookupTried, setLookupTried] = useState(false);
  const [lookupError, setLookupError] = useState<string | null>(null);
  const [foundOrder, setFoundOrder] = useState<OrderView | null>(null);

  if (brand.id !== "bmbd") {
    return (
      <div className="min-h-screen bg-background pb-16 lg:pb-0">
        <PPPHeader />
        <main className="mx-auto max-w-[70rem] px-3 pt-24 pb-24 sm:px-6 lg:pt-32">
          <h1 className="font-display text-4xl uppercase leading-none sm:text-6xl">
            {t(
              `Track a ${brand.name} order`,
              `Suivre une commande ${brand.name}`,
              bolonHeadingEs("track"),
            )}
          </h1>
          <p className="mt-4 max-w-xl text-sm text-muted-foreground">
            {t(
              `Online order lookup is not connected for ${brand.name} yet. Check the delivery app you ordered with, or contact the restaurant directly.`,
              `Le suivi en ligne n'est pas encore relié pour ${brand.name}. Consultez l'application utilisée pour commander ou contactez directement le restaurant.`,
              brand.id === "bolon"
                ? `El seguimiento en línea aún no está disponible para ${brand.name}. Consulta la aplicación donde hiciste el pedido o llama al restaurante.`
                : undefined,
            )}
          </p>
          <a
            href={`tel:${brandPhoneNumber.e164}`}
            className="mt-6 inline-flex items-center gap-2 bg-primary px-5 py-3 font-display text-lg uppercase text-primary-foreground"
          >
            <Phone className="h-4 w-4" />
            {brandPhoneNumber.display}
          </a>
          <div className="mt-5">
            <Link to="/menu" className="underline">
              {t("View the menu", "Voir le menu", brand.id === "bolon" ? "Ver el menú" : undefined)}
            </Link>
          </div>
        </main>
        <PPPFooter />
        <MobileOrderBar />
        <SearchOverlay />
        <LocationSheet />
        <OrderSheet />
      </div>
    );
  }

  function choose(p: Exclude<Provider, null>) {
    setProvider(p);
    setFoundOrder(null);
    setLookupError(null);
    setLookupTried(false);
    trackProviderSelected(p);
  }

  async function handleLookup(e: React.FormEvent) {
    e.preventDefault();
    setLookupTried(true);
    setFoundOrder(null);
    const digits = phone.replace(/\D/g, "");
    if (digits.length < 10 || code.trim().length < 4) {
      setLookupError(
        t(
          "Enter the phone number used for the order and the full order code.",
          "Entrez le numéro utilisé pour la commande et le code de commande complet.",
        ),
      );
      return;
    }
    setLookupError(null);
    try {
      const result = await listMyOrders({ data: { customerId: null, phone: digits } });
      const match = result.orders.find(
        (o) =>
          o.orderNumber?.toLowerCase() === code.trim().toLowerCase() ||
          o.id.toLowerCase().endsWith(code.trim().toLowerCase()),
      );
      if (match) setFoundOrder(match);
    } catch {
      /* leave not found */
    }
  }

  return (
    <div className="min-h-screen bg-background pb-16 lg:pb-0">
      <PPPHeader />
      <main className="pt-14 lg:pt-24">
        <section className="border-b border-border bg-card/40">
          <div className="mx-auto max-w-[70rem] px-3 py-6 sm:px-6 sm:py-12">
            <p className="font-display text-[0.6rem] uppercase tracking-[0.35em] text-accent">
              {t("Order status", "État de la commande")}
            </p>
            <h1 className="mt-1 font-display text-4xl uppercase leading-none sm:text-7xl">
              {t("Track your order", "Suivre votre commande")}
            </h1>
            <p className="mt-3 max-w-xl text-sm text-muted-foreground">
              {t(
                "Tell us how you ordered and we'll point you to the right place to check its status.",
                "Dites-nous comment vous avez commandé et nous vous dirigerons au bon endroit pour vérifier son état.",
              )}
            </p>
          </div>
        </section>

        <div className="mx-auto max-w-[70rem] px-3 py-6 sm:px-6 lg:py-12">
          <p className="mb-3 text-[0.65rem] font-bold uppercase tracking-[0.3em] text-muted-foreground">
            {t("How did you order?", "Comment avez-vous commandé?")}
          </p>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {(
              [
                { key: "ppp_direct", en: "BMBD Direct", fr: "BMBD Direct" },
                { key: "phone", en: "Phone", fr: "Téléphone" },
                ...trackingChannels.map(({ id, name }) => ({ key: id, en: name, fr: name })),
              ] as const
            ).map((p) => (
              <button
                key={p.key}
                type="button"
                onClick={() => choose(p.key)}
                className={`press-tap border px-3 py-3 text-center font-display text-sm uppercase leading-none focus-ppp ${
                  provider === p.key
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border text-muted-foreground hover:text-foreground"
                }`}
              >
                {t(p.en, p.fr)}
              </button>
            ))}
          </div>

          {provider === "ppp_direct" && (
            <div className="mt-8 border border-border p-5">
              <h2 className="font-display text-2xl uppercase leading-none">
                {t("Live BMBD Direct tracking", "Suivi BMBD Direct en direct")}
              </h2>
              <p className="mt-2 max-w-xl text-sm text-muted-foreground">
                {t(
                  "Enter the phone number and order code from your receipt to see the current status.",
                  "Entrez le numéro de téléphone et le code de commande de votre reçu pour voir l'état actuel.",
                )}
              </p>
              <form onSubmit={handleLookup} className="mt-5 grid max-w-md gap-3">
                <input
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  type="tel"
                  placeholder={t(
                    "Phone number used for the order",
                    "Numéro utilisé pour la commande",
                  )}
                  className="h-10 border border-border bg-background px-3 text-sm focus-ppp"
                />
                <input
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  placeholder={t("Order code", "Code de commande")}
                  className="h-10 border border-border bg-background px-3 text-sm focus-ppp"
                />
                {lookupError && <p className="text-xs text-destructive">{lookupError}</p>}
                {lookupTried && !lookupError && !foundOrder && (
                  <p className="border border-border bg-card/50 p-3 text-xs text-muted-foreground">
                    {t(
                      "No matching order is available here. Check the receipt code and use the browser or account you ordered with.",
                      "Aucune commande correspondante ici. Vérifiez le code du reçu et utilisez le navigateur ou le compte de la commande.",
                    )}
                  </p>
                )}
                <button
                  type="submit"
                  className="press-tap h-10 bg-primary font-display text-sm uppercase leading-none text-primary-foreground focus-ppp"
                >
                  {t("Check status", "Vérifier l'état")}
                </button>
              </form>

              {foundOrder && (
                <div className="mt-6 border border-border bg-card p-5">
                  <p className="font-display text-[0.6rem] uppercase tracking-[0.35em] text-accent">
                    {t("Order", "Commande")} #{foundOrder.orderNumber ?? foundOrder.id}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {new Date(foundOrder.createdAt).toLocaleString(
                      lang === "fr" ? "fr-CA" : lang === "es" ? "es" : "en-CA",
                    )}
                  </p>
                  <div className="mt-4">
                    <OrderTimeline status={foundOrder.status} />
                  </div>
                  <Link
                    to="/orders/$orderId"
                    params={{ orderId: foundOrder.id }}
                    className="mt-4 inline-block border border-border px-4 py-2 font-display text-sm uppercase leading-none focus-ppp hover:border-primary"
                  >
                    {t("View receipt", "Voir le reçu")}
                  </Link>
                </div>
              )}

              <div className="mt-6 flex flex-wrap gap-2">
                <Link
                  to="/order"
                  className="press-tap inline-flex items-center border border-border px-4 py-2.5 font-display text-sm uppercase leading-none hover:border-primary focus-ppp"
                >
                  {t("Place a BMBD Direct order", "Passer une commande BMBD Direct")}
                </Link>
                <CallbackSheet defaultReason="order_issue" />
              </div>
            </div>
          )}

          {provider === "phone" && (
            <div className="mt-8 border border-border p-5">
              <h2 className="font-display text-2xl uppercase leading-none">
                {t("Look up a phone order", "Consulter une commande téléphonique")}
              </h2>
              <p className="mt-2 max-w-xl text-sm text-muted-foreground">
                {t(
                  "Phone orders are not stored in BMBD online yet. For a real-time answer, please call the location directly.",
                  "Les commandes téléphoniques ne sont pas encore enregistrées en ligne chez BMBD. Pour une réponse en temps réel, veuillez appeler l'établissement directement.",
                )}
              </p>
              {location.phone && (
                <a
                  className="mt-4 inline-flex items-center gap-2 bg-primary px-4 py-3 font-bold text-primary-foreground focus-ppp"
                  href={`tel:${location.phone.e164}`}
                >
                  <Phone className="h-4 w-4" />
                  {t("Call BMBD", "Appeler BMBD", "Llamar a BMBD")} {location.phone.display}
                </a>
              )}
              <div className="mt-4 flex flex-wrap gap-2">
                <Link
                  to="/phone-order"
                  className="press-tap inline-flex items-center gap-2 border border-border px-4 py-2.5 font-display text-sm uppercase leading-none hover:border-primary focus-ppp"
                >
                  <Phone className="h-4 w-4 text-primary" />
                  {t("Phone ordering info", "Infos pour commander par téléphone")}
                </Link>
                <CallbackSheet defaultReason="order_issue" />
              </div>
            </div>
          )}

          {marketplace && (
            <div className="mt-8 border border-border p-5">
              <h2 className="font-display text-2xl uppercase leading-none">
                {t("Tracked on ", "Suivie sur ")}
                {marketplace.name}
              </h2>
              <p className="mt-2 max-w-xl text-sm text-muted-foreground">
                {t(
                  `Orders placed on ${marketplace.name} are tracked entirely in that app or on its website — BMBD does not have access to live status for marketplace orders.`,
                  `Les commandes passées sur ${marketplace.name} sont suivies entièrement dans cette application ou sur son site — BMBD n'a pas accès à l'état en direct des commandes de plateformes tierces.`,
                )}
              </p>
              <a
                href={marketplace.trackingUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackExternalOrder(marketplace.id, location.id, "/track")}
                className="press-tap mt-5 inline-flex items-center gap-2 border border-border px-4 py-2.5 font-display text-sm uppercase leading-none hover:border-primary focus-ppp"
              >
                {t(`Open ${marketplace.name} orders`, `Ouvrir les commandes ${marketplace.name}`)}
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          )}

          {!provider && (
            <p className="mt-8 max-w-xl text-sm text-muted-foreground">
              {t(
                "Pick an option above to continue, or leave it here if you'd rather call the location directly.",
                "Choisissez une option ci-dessus pour continuer, ou arrêtez-vous ici si vous préférez appeler l'établissement directement.",
              )}
            </p>
          )}
        </div>
      </main>
      <PPPFooter />
      <MobileOrderBar />
      <SearchOverlay />
      <LocationSheet />
      <OrderSheet />
    </div>
  );
}
