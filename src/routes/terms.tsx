import { createFileRoute } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { useBrand } from "@/context/brand";
import { canonicalUrl } from "@/config/site";
import { storefrontName } from "@/lib/brand/storefront-name";
import {
  BMBD_TERMS_MANIFEST,
  isBmbdTermsManifestStructurallyApproved,
  verifyBmbdTermsManifest,
  type ApprovedBmbdTermsManifest,
} from "@/lib/legal/bmbd-terms-manifest";

export const Route = createFileRoute("/terms")({
  loader: async () => {
    if (!isBmbdTermsManifestStructurallyApproved(BMBD_TERMS_MANIFEST)) {
      return { approvedTerms: null };
    }
    const verified = await verifyBmbdTermsManifest(BMBD_TERMS_MANIFEST);
    return { approvedTerms: verified ? BMBD_TERMS_MANIFEST : null };
  },
  head: ({ loaderData }) => {
    const approvedTerms = loaderData?.approvedTerms ?? null;
    return {
      meta: [
        { title: `Conditions d’utilisation — ${storefrontName("Bin Molle & Bin Dure")}` },
        {
          name: "description",
          content: approvedTerms
            ? `Version ${approvedTerms.version} — entrée en vigueur ${approvedTerms.effectiveAt}.`
            : `Brouillon interne des rubriques à valider avant la publication des conditions d’utilisation de ${storefrontName("Bin Molle & Bin Dure")}.`,
        },
        { name: "robots", content: "noindex, nofollow" },
        {
          property: "og:title",
          content: `Conditions d’utilisation — ${storefrontName("Bin Molle & Bin Dure")}`,
        },
        {
          property: "og:description",
          content: approvedTerms
            ? `Conditions d’utilisation version ${approvedTerms.version} — ${storefrontName("Bin Molle & Bin Dure")}.`
            : "Brouillon interne non approuvé. Ne constitue pas des conditions applicables.",
        },
      ],
      links: [{ rel: "canonical", href: canonicalUrl("/terms") }],
    };
  },
  component: TermsPage,
});

/**
 * Internal drafting shell only.
 *
 * Do not remove the visible draft warning or replace placeholders with legal
 * terms until the authorized corporate representative and privacy/legal
 * reviewer approve the exact FR/EN/ES text. This route is not a consent flow.
 */
function TermsPage() {
  const brand = useBrand();
  const { approvedTerms } = Route.useLoaderData();

  if (brand.id !== "bmbd") {
    return (
      <div className="min-h-screen bg-background px-4 py-20 text-foreground">
        <main className="mx-auto max-w-3xl">
          <h1 className="text-3xl font-bold">Terms are not available for this brand</h1>
        </main>
      </div>
    );
  }

  if (approvedTerms) {
    return <ApprovedTermsPage manifest={approvedTerms} />;
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <main className="mx-auto max-w-4xl px-4 pb-16 pt-10 sm:px-6 lg:pt-12">
        <div
          role="alert"
          aria-live="assertive"
          className="mb-8 border-2 border-amber-500 bg-amber-950/40 p-4 text-amber-100"
        >
          <p className="font-bold uppercase tracking-wide">
            BROUILLON INTERNE — NON APPROUVÉ — NE PAS PUBLIER
          </p>
          <p className="mt-2 text-sm">
            Cette page est un canevas de rédaction. Elle ne constitue pas des conditions
            applicables, ne crée aucune obligation contractuelle et ne doit pas être utilisée comme
            avis juridique ou comme preuve de consentement.
          </p>
          <p className="mt-2 text-sm" lang="en">
            INTERNAL DRAFT — NOT APPROVED — NOT FOR CUSTOMER RELIANCE.
          </p>
          <p className="mt-1 text-sm" lang="es">
            BORRADOR INTERNO — NO APROBADO — NO DEBE USARSE COMO TÉRMINOS VIGENTES.
          </p>
        </div>

        <nav
          aria-label="Langues / Languages / Idiomas"
          className="mb-8 flex flex-wrap gap-4 text-sm"
        >
          <a className="underline underline-offset-4" href="#fr">
            Français
          </a>
          <a className="underline underline-offset-4" href="#en">
            English
          </a>
          <a className="underline underline-offset-4" href="#es">
            Español
          </a>
        </nav>

        <section id="fr" lang="fr-CA" aria-labelledby="terms-fr-title" className="space-y-5">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-amber-400">
            Version de travail — aucune date d’entrée en vigueur
          </p>
          <h1 id="terms-fr-title" className="text-3xl font-bold sm:text-4xl">
            Conditions d’utilisation — Bin Molle &amp; Bin Dure
          </h1>
          <p className="text-sm text-muted-foreground">
            Exploitant, identité juridique, adresse de notification et représentant autorisé : à
            confirmer par les documents corporatifs à jour.
          </p>

          <DraftSection title="1. Portée et admissibilité">
            Territoire, personnes admissibles, âge minimal et portée des services : à faire
            confirmer par le responsable juridique.
          </DraftSection>
          <DraftSection title="2. Menu, produits, prix et disponibilité">
            Source de vérité des produits, taxes, frais, substitutions, disponibilité, erreurs de
            prix et moment où un prix devient définitif : à confirmer avec le marchand.
          </DraftSection>
          <DraftSection title="3. Panier, commande et acceptation">
            Étapes de validation, moment exact de l’acceptation par le restaurant, confirmation,
            refus, rupture de stock et preuve de la version des conditions présentée : à définir.
            Aucun consentement n’est recueilli par ce brouillon.
          </DraftSection>
          <DraftSection title="4. Paiement, cueillette et livraison">
            Moyens de paiement réellement activés, fournisseur de paiement, autorisation,
            remboursement, délais, zones et frais de livraison : à confirmer; ne pas présumer qu’un
            canal est disponible.
          </DraftSection>
          <DraftSection title="5. Annulation, modification et remboursement">
            Règles approuvées par le marchand, délais, exceptions, commandes déjà préparées et
            traitement des remboursements : texte à fournir et à approuver.
          </DraftSection>
          <DraftSection title="6. Allergènes et sécurité alimentaire">
            Déclaration des allergènes, risques de contamination croisée, demandes spéciales et
            limites de personnalisation : validation écrite du responsable alimentaire requise.
          </DraftSection>
          <DraftSection title="7. Comptes, sécurité et disponibilité du service">
            Fonctions de compte réellement offertes, responsabilités, signalement d’incident,
            maintenance et limites du service : à valider contre le produit livré.
          </DraftSection>
          <DraftSection title="8. Renseignements personnels">
            Cette section doit correspondre à la politique de confidentialité approuvée, à
            l’inventaire des traitements, aux fournisseurs et à l’EFVP finale. Voir la{" "}
            <a className="underline" href="/privacy.html">
              politique de confidentialité
            </a>{" "}
            et la{" "}
            <a className="underline" href="/data-deletion.html">
              page de suppression des données
            </a>
            ; leur exactitude et leur approbation doivent aussi être confirmées.
          </DraftSection>
          <DraftSection title="9. Propriété intellectuelle et usage acceptable">
            Titulaire des droits, licences, restrictions et mécanisme de signalement : à faire
            confirmer par le représentant autorisé.
          </DraftSection>
          <DraftSection title="10. Responsabilité, différends et droit applicable">
            Clauses, limites permises, mécanisme de plainte, juridiction et droit applicable :
            rédaction et approbation par un conseiller juridique au Québec requises.
          </DraftSection>
          <DraftSection title="11. Modifications et coordonnées">
            Version, date d’entrée en vigueur, historique des changements et coordonnées officielles
            : à compléter après approbation et vérification de l’autorité.
          </DraftSection>
        </section>

        <hr className="my-12 border-border" />

        <section id="en" lang="en-CA" aria-labelledby="terms-en-title" className="space-y-5">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-amber-400">
            Working draft — no effective date
          </p>
          <h2 id="terms-en-title" className="text-3xl font-bold">
            Terms of Use — Bin Molle &amp; Bin Dure
          </h2>
          <p className="text-sm text-muted-foreground">
            Legal operator, registered identity, notice address and authorized representative:
            pending current corporate evidence.
          </p>
          <DraftSection title="1. Scope and eligibility">
            Service territory, eligible users and age requirements require legal review.
          </DraftSection>
          <DraftSection title="2. Menu, products, prices and availability">
            Merchant-approved product source, taxes, fees, substitutions, stock status and
            price-confirmation rules remain to be confirmed.
          </DraftSection>
          <DraftSection title="3. Cart, orders and acceptance">
            The exact point of restaurant acceptance, confirmations, refusal, stock changes and
            evidence of the terms version presented must be defined. This draft collects no consent.
          </DraftSection>
          <DraftSection title="4. Payment, pickup and delivery">
            Only merchant-confirmed active payment channels, delivery zones, fees and provider
            responsibilities may be described here.
          </DraftSection>
          <DraftSection title="5. Cancellation, changes and refunds">
            Merchant-approved rules, deadlines, exceptions and refund handling are pending.
          </DraftSection>
          <DraftSection title="6. Allergens and food safety">
            Allergen statements, cross-contact risks and customization limits require written
            food-operator approval.
          </DraftSection>
          <DraftSection title="7. Accounts, security and service availability">
            Account features, security responsibilities, incident reporting and service limits must
            match the released product.
          </DraftSection>
          <DraftSection title="8. Personal information">
            Must match the approved privacy policy, processing inventory, vendors and final privacy
            impact assessment. See the{" "}
            <a className="underline" href="/privacy.html">
              privacy policy
            </a>{" "}
            and the{" "}
            <a className="underline" href="/data-deletion.html">
              data deletion page
            </a>
            ; both also require verification and approval.
          </DraftSection>
          <DraftSection title="9. Intellectual property and acceptable use">
            Rights holder, licences, restrictions and reporting process require confirmation.
          </DraftSection>
          <DraftSection title="10. Liability, disputes and governing law">
            Counsel-approved wording and Québec-law review are required.
          </DraftSection>
          <DraftSection title="11. Changes and contact">
            Version number, effective date, change history and official contact details remain blank
            until approval.
          </DraftSection>
        </section>

        <hr className="my-12 border-border" />

        <section id="es" lang="es" aria-labelledby="terms-es-title" className="space-y-5">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-amber-400">
            Borrador de trabajo — sin fecha de vigencia
          </p>
          <h2 id="terms-es-title" className="text-3xl font-bold">
            Condiciones de uso — Bin Molle &amp; Bin Dure
          </h2>
          <p className="text-sm text-muted-foreground">
            Operador legal, identidad registrada, domicilio de notificación y representante
            autorizado: pendientes de documentación corporativa vigente.
          </p>
          <DraftSection title="1. Alcance y elegibilidad">
            Territorio del servicio, usuarios elegibles y edad mínima requieren revisión legal.
          </DraftSection>
          <DraftSection title="2. Menú, productos, precios y disponibilidad">
            La fuente de productos aprobada por el comercio, impuestos, cargos, sustituciones y
            disponibilidad deben confirmarse.
          </DraftSection>
          <DraftSection title="3. Carrito, pedidos y aceptación">
            Debe definirse cuándo el restaurante acepta el pedido, las confirmaciones, rechazos y la
            versión de condiciones presentada. Este borrador no recoge consentimiento.
          </DraftSection>
          <DraftSection title="4. Pago, recogida y entrega">
            Solo pueden describirse los métodos de pago, zonas, tarifas y proveedores confirmados
            como activos por el comercio.
          </DraftSection>
          <DraftSection title="5. Cancelaciones, cambios y reembolsos">
            Las reglas aprobadas por el comercio y el tratamiento de reembolsos están pendientes.
          </DraftSection>
          <DraftSection title="6. Alérgenos y seguridad alimentaria">
            Se requiere aprobación escrita sobre alérgenos, contaminación cruzada y personalización.
          </DraftSection>
          <DraftSection title="7. Cuentas, seguridad y disponibilidad">
            Las funciones, responsabilidades y límites deben coincidir con el producto publicado.
          </DraftSection>
          <DraftSection title="8. Datos personales">
            Debe coincidir con la política de privacidad aprobada, el inventario de tratamientos,
            los proveedores y la evaluación de impacto final. Consulte la{" "}
            <a className="underline" href="/privacy.html">
              política de privacidad
            </a>{" "}
            y la{" "}
            <a className="underline" href="/data-deletion.html">
              página de eliminación de datos
            </a>
            ; ambas también requieren verificación y aprobación.
          </DraftSection>
          <DraftSection title="9. Propiedad intelectual y uso aceptable">
            Titular de derechos, licencias, restricciones y proceso de notificación: por confirmar.
          </DraftSection>
          <DraftSection title="10. Responsabilidad, disputas y ley aplicable">
            Se requiere redacción aprobada por asesoría jurídica en Quebec.
          </DraftSection>
          <DraftSection title="11. Cambios y contacto">
            Número de versión, fecha de vigencia, historial y datos oficiales de contacto:
            pendientes de aprobación.
          </DraftSection>
        </section>

        <p className="mt-12 border-t border-border pt-6 text-xs text-muted-foreground">
          Internal drafting artifact only. Do not link from customer checkout or use as consent
          evidence until formally approved and released.
        </p>
      </main>
    </div>
  );
}

function ApprovedTermsPage({ manifest }: { manifest: ApprovedBmbdTermsManifest }) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <main className="mx-auto max-w-4xl px-4 pb-16 pt-10 sm:px-6 lg:pt-12">
        <p className="mb-8 text-sm text-muted-foreground">
          Version {manifest.version} · Entrée en vigueur / Effective date: {manifest.effectiveAt}
        </p>
        <section
          id="fr"
          lang="fr-CA"
          aria-labelledby="approved-terms-fr-title"
          className="space-y-5"
        >
          <h1 id="approved-terms-fr-title" className="text-3xl font-bold">
            Conditions d’utilisation — Bin Molle &amp; Bin Dure
          </h1>
          <div className="whitespace-pre-wrap text-sm leading-7">{manifest.content.frCA.text}</div>
          <p className="break-all text-xs text-muted-foreground">
            SHA-256: {manifest.content.frCA.sha256}
          </p>
        </section>
        <hr className="my-12 border-border" />
        <section
          id="en"
          lang="en-CA"
          aria-labelledby="approved-terms-en-title"
          className="space-y-5"
        >
          <h2 id="approved-terms-en-title" className="text-3xl font-bold">
            Terms of Use — Bin Molle &amp; Bin Dure
          </h2>
          <div className="whitespace-pre-wrap text-sm leading-7">{manifest.content.enCA.text}</div>
          <p className="break-all text-xs text-muted-foreground">
            SHA-256: {manifest.content.enCA.sha256}
          </p>
        </section>
      </main>
    </div>
  );
}

function DraftSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="border-b border-border pb-5">
      <h2 className="text-lg font-semibold">{title}</h2>
      <p className="mt-2 text-sm leading-7 text-muted-foreground">{children}</p>
    </section>
  );
}
