import { createFileRoute } from "@tanstack/react-router";
import { MessageCircleQuestion } from "lucide-react";
import { PPPHeader } from "@/components/layout/ppp-header";
import { PPPFooter } from "@/components/layout/ppp-footer";
import { MobileOrderBar } from "@/components/layout/mobile-order-bar";
import { SearchOverlay } from "@/components/search/search-overlay";
import { LocationSheet } from "@/components/layout/location-sheet";
import { OrderSheet } from "@/components/layout/order-sheet";
import { FaqList } from "@/components/support/faq-list";
import { usePPP } from "@/context/ppp-store";
import { canonicalUrl } from "@/config/site";
import { useBrand } from "@/context/brand";
import { currentBrand } from "@/lib/brand/current";
import { brandPhone } from "@/config/brands";

export const Route = createFileRoute("/faq")({
  head: () => {
    const brand = currentBrand();
    const title = `FAQ | ${brand.name}`;
    const description =
      brand.id === "bmbd"
        ? "Answers about ordering, pickup, delivery, third-party apps, accounts, rewards, gift cards, locations and careers at Bin Molle & Bin Dure."
        : `Questions about ${brand.name} in Montréal. Confirm ordering, pickup and delivery options with the restaurant before placing an order.`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      links: [{ rel: "canonical", href: canonicalUrl("/faq") }],
    };
  },
  component: FaqPage,
});

function FaqPage() {
  const { t } = usePPP();
  const brand = useBrand();
  const phone = brandPhone(brand);
  return (
    <div className="min-h-screen bg-background pb-16 lg:pb-0">
      <PPPHeader />
      <main className="pt-14 lg:pt-24">
        <section className="border-b border-border bg-card/40">
          <div className="mx-auto max-w-[110rem] px-3 py-6 sm:px-6 sm:py-12">
            <p className="flex items-center gap-1.5 font-display text-[0.6rem] uppercase tracking-[0.35em] text-accent">
              <MessageCircleQuestion className="h-3.5 w-3.5" />
              {t("Frequently asked questions", "Questions fréquentes")}
            </p>
            <h1 className="mt-1 font-display text-4xl uppercase leading-none sm:text-7xl">
              {t("FAQ", "FAQ")}
            </h1>
            <p className="mt-3 max-w-xl text-sm text-muted-foreground">
              {t(
                "Search or filter by category. Still stuck? Visit Support for order help.",
                "Recherchez ou filtrez par catégorie. Toujours coincé? Visitez Support pour l'aide aux commandes.",
              )}
            </p>
          </div>
        </section>
        <div className="mx-auto max-w-3xl px-3 py-6 sm:px-6 lg:py-12">
          {brand.id === "bmbd" ? (
            <FaqList />
          ) : (
            <section className="border border-border bg-card p-5 text-sm text-muted-foreground">
              <h2 className="font-display text-2xl uppercase text-foreground">
                {t(
                  "Confirm with the restaurant",
                  "À confirmer auprès du restaurant",
                  "Consulta con el restaurante",
                )}
              </h2>
              <p className="mt-3">
                {t(
                  "Answers about franchise-specific orders, pricing, rewards and gift cards are not verified yet. Use the menu or contact the restaurant before ordering.",
                  "Les réponses propres à cette franchise sur les commandes, les prix, la fidélité et les cartes-cadeaux ne sont pas encore vérifiées. Consultez le menu ou joignez le restaurant avant de commander.",
                  "Las respuestas sobre pedidos, precios, recompensas y tarjetas de regalo de esta marca aún no están verificadas. Consulta el menú o contacta con el restaurante antes de pedir.",
                )}
              </p>
              <a href={`tel:${phone.e164}`} className="mt-4 inline-block text-accent underline">
                {phone.display}
              </a>
            </section>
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
