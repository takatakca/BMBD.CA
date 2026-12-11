import { useRef } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { LifeBuoy, MapPin, MessageCircleQuestion, Phone } from "lucide-react";
import { AskPPP } from "@/components/support/ask-ppp";
import { CallbackSheet } from "@/components/support/callback-sheet";
import { SupportRouter } from "@/components/support/support-router";
import { usePPP } from "@/context/ppp-store";
import { restaurantLocations } from "@/config/locations";
import { canonicalUrl } from "@/config/site";
import { useBrand } from "@/context/brand";
import { currentBrand } from "@/lib/brand/current";
import { brandPhone } from "@/config/brands";

export const Route = createFileRoute("/support/")({
  head: () => {
    const brand = currentBrand();
    const title = `Support | ${brand.name}`;
    const description =
      brand.id === "bmbd"
        ? "Obtenez de l’aide pour votre commande BMBD en ligne, par téléphone ou sur une application de livraison."
        : `Pour une question sur ${brand.name}, contactez le restaurant. Les liens de commande et les plateformes doivent être confirmés par marque.`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      links: [{ rel: "canonical", href: canonicalUrl("/support") }],
    };
  },
  component: SupportIndexPage,
});

function SupportIndexPage() {
  const { t } = usePPP();
  const brand = useBrand();
  const routerRef = useRef<HTMLDivElement | null>(null);
  const openLocation = restaurantLocations.find((l) => l.lifecycleStatus === "open");

  // BMBD's callback form and support router are not verified for other merchants.
  if (brand.id !== "bmbd") {
    const phone = brandPhone(brand);
    return (
      <main className="mx-auto max-w-4xl px-4 py-24 sm:px-6 lg:py-32">
        <h1 className="font-display text-4xl uppercase leading-tight sm:text-6xl">
          {t(`Support — ${brand.name}`, `Soutien — ${brand.name}`, `Ayuda — ${brand.name}`)}
        </h1>
        <p className="mt-5 max-w-2xl text-sm text-muted-foreground">
          {t(
            "Support messages and order history are not connected for this brand yet. Contact the restaurant by phone, or use the delivery platform where an existing order was placed.",
            "Les messages de soutien et l’historique des commandes ne sont pas encore reliés à cette marque. Appelez le restaurant ou utilisez l’aide de la plateforme où une commande a été passée.",
            "Los mensajes de ayuda y el historial de pedidos todavía no están conectados a esta marca. Llama al restaurante o usa el soporte de la plataforma donde hiciste el pedido.",
          )}
        </p>
        <a href={`tel:${phone.e164}`} className="mt-6 inline-block text-accent underline">
          {phone.display}
        </a>
        <nav
          className="mt-8 flex gap-5 underline"
          aria-label={t("Support links", "Liens de soutien", "Enlaces de ayuda")}
        >
          <Link to="/help">{t("Help", "Aide", "Ayuda")}</Link>
          <Link to="/faq">{t("FAQ", "FAQ", "Preguntas")}</Link>
        </nav>
      </main>
    );
  }

  return (
    <main className="pt-14 lg:pt-24">
      {/* Editorial hero — restaurant brand energy, not documentation software */}
      <section className="relative overflow-hidden border-b border-border bg-gradient-to-b from-card/60 to-background">
        <div className="mx-auto max-w-[80rem] px-3 py-10 sm:px-6 sm:py-16">
          <p className="flex items-center gap-1.5 font-display text-[0.6rem] uppercase tracking-[0.35em] text-accent">
            <LifeBuoy className="h-3.5 w-3.5" />
            {t("BMBD support", "Support BMBD")}
          </p>
          <h1 className="mt-2 max-w-2xl font-display text-4xl uppercase leading-[0.9] sm:text-7xl">
            {t("How can we", "Comment pouvons-nous")}
            <br />
            <span className="text-flame">{t("help?", "vous aider?")}</span>
          </h1>
          <p className="mt-3 max-w-lg text-sm text-muted-foreground">
            {t(
              "Tell us where you ordered and what happened. We'll route you to BMBD directly or straight to the marketplace that owns your order — never a guess.",
              "Dites-nous où vous avez commandé et ce qui s'est passé. Nous vous dirigerons vers BMBD directement ou vers la plateforme responsable de votre commande — jamais une supposition.",
            )}
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() =>
                routerRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })
              }
              className="press-tap inline-flex items-center gap-2 bg-primary px-5 py-3 font-display text-sm uppercase tracking-widest text-primary-foreground focus-ppp"
            >
              {t("Start support", "Commencer")}
            </button>
            <Link
              to="/faq"
              className="press-tap inline-flex items-center gap-2 border border-border px-5 py-3 font-display text-sm uppercase tracking-widest hover:border-primary focus-ppp"
            >
              <MessageCircleQuestion className="h-4 w-4" />
              {t("Browse FAQ", "Voir la FAQ")}
            </Link>
            {openLocation?.phone && (
              <a
                href={`tel:${openLocation.phone.e164}`}
                className="press-tap inline-flex items-center gap-2 border border-border px-5 py-3 font-display text-sm uppercase tracking-widest hover:border-primary focus-ppp"
              >
                <Phone className="h-4 w-4" />
                {t("Call BMBD", "Appeler BMBD")}
              </a>
            )}
          </div>
        </div>
      </section>

      <div className="mx-auto grid max-w-[80rem] gap-4 px-3 py-6 sm:px-6 sm:py-10 lg:grid-cols-2 lg:gap-6">
        <AskPPP
          onEscalate={() =>
            routerRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })
          }
        />
        <div ref={routerRef}>
          <SupportRouter />
        </div>
      </div>

      <section className="border-t border-border bg-card/40">
        <div className="mx-auto max-w-[80rem] px-3 py-6 sm:px-6 sm:py-10">
          <p className="font-display text-[0.6rem] uppercase tracking-[0.35em] text-accent">
            {t("Good to know", "Bon à savoir")}
          </p>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <div className="border border-border bg-background p-4">
              <p className="font-display text-sm uppercase leading-tight">
                {t("BMBD handles", "BMBD s'occupe de")}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                {t(
                  "BMBD Direct orders, phone orders, restaurant/food questions, rewards, gift cards and location questions.",
                  "Commandes BMBD Direct, commandes par téléphone, questions sur le restaurant ou la nourriture, récompenses, cartes-cadeaux et emplacements.",
                )}
              </p>
            </div>
            <div className="border border-border bg-background p-4">
              <p className="font-display text-sm uppercase leading-tight">
                {t("The marketplace handles", "La plateforme s'occupe de")}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                {t(
                  "Tracking, courier issues, cancellations and refunds for orders placed in that app.",
                  "Le suivi, les problèmes de livraison, les annulations et les remboursements des commandes passées dans son application.",
                )}
              </p>
            </div>
          </div>
          <Link
            to="/contact"
            className="mt-4 inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-accent underline focus-ppp"
          >
            <MapPin className="h-3.5 w-3.5" />
            {t("Find a location's phone number", "Trouver le numéro d'un emplacement")}
          </Link>
          <div className="mt-4">
            <CallbackSheet />
          </div>
        </div>
      </section>
    </main>
  );
}
