import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { PPPProvider, usePPP } from "../context/ppp-store";
import { CustomerSessionProvider } from "../lib/customer/session";
import { AcquisitionPopup } from "../components/acquisition/acquisition-popup";
import { PoPouletFraudAlert } from "../components/security/po-poulet-fraud-alert";
import { isPoPouletSensitivePath } from "../lib/security/po-poulet-sensitive-path";
import { htmlLangFor } from "../i18n/types";
import { bolonTabTitle } from "../lib/brand/bolon-tab-title";
import { bmbdPageTitle } from "../lib/brand/mobile-page-titles";
import { BrandProvider, useBrand } from "../context/brand";
import {
  currentBrand,
  currentBrandId,
  currentHost,
  currentIsPreview,
  isMythosPublicAlias,
} from "../lib/brand/current";
import { brandLogoPngSrc, brandOgImageSrc, brandMarkDataUrl } from "../components/brand/brand-mark";
import { brandSeo } from "../lib/brand/facts";
import { facebookDomainVerificationForHost, type Brand, type BrandId } from "../config/brands";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

/** Brand colours over the PPP theme (styles.css): buttons, focus ring, gradient words. */
function brandCss(brand: Brand): string {
  return (
    `:root{--primary:${brand.primary};--ring:${brand.primary};--accent:${brand.accent};` +
    `--gradient-flame:linear-gradient(100deg,${brand.accent},${brand.accent2});` +
    `--shadow-glow:0 0 0 1px ${brand.primary}59,0 18px 50px -18px ${brand.primary}99}`
  );
}

/** Head of a franchise brand (PPP keeps its own head, pppHead below). */
function franchiseHead(brand: Brand, preview: boolean, host: string) {
  const facebookDomainVerification = facebookDomainVerificationForHost(host);
  const { title, description } = brandSeo(brand);
  const logoPng = brandLogoPngSrc(brand);
  const ogImage = brandOgImageSrc(brand);
  return {
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      ...(facebookDomainVerification
        ? [{ name: "facebook-domain-verification", content: facebookDomainVerification }]
        : []),
      { title },
      { name: "description", content: description },
      { name: "author", content: brand.name },
      { property: "og:site_name", content: brand.name },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "fr_CA" },
      ...(ogImage
        ? [
            { property: "og:image", content: `https://${brand.domain}${ogImage}` },
            ...(brand.id === "popoulet"
              ? [
                  { property: "og:image:width", content: "1200" },
                  { property: "og:image:height", content: "630" },
                ]
              : brand.id === "bmbd"
                ? [
                    { property: "og:image:width", content: "1024" },
                    { property: "og:image:height", content: "1024" },
                  ]
                : []),
            { property: "og:image:alt", content: brand.name },
          ]
        : []),
      { name: "twitter:card", content: "summary_large_image" },
      { name: "theme-color", content: "#0a0a0a" },
      { name: "apple-mobile-web-app-capable", content: "yes" },
      { name: "apple-mobile-web-app-title", content: brand.name },
      { name: "apple-mobile-web-app-status-bar-style", content: "black-translucent" },
      ...(preview ? [{ name: "robots", content: "noindex, nofollow" }] : []),
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      ...(brand.id === "bmbd"
        ? [
            { rel: "icon", type: "image/png", sizes: "64x64", href: "/favicon.png" },
            { rel: "apple-touch-icon", sizes: "180x180", href: "/brand/apple-touch-icon.png" },
            { rel: "manifest", href: "/manifest.webmanifest" },
          ]
        : logoPng
          ? [
              { rel: "icon", type: "image/png", sizes: "256x256", href: logoPng },
              { rel: "apple-touch-icon", sizes: "256x256", href: logoPng },
            ]
          : [{ rel: "icon", type: "image/svg+xml", href: brandMarkDataUrl(brand) }]),
    ],
    styles: [{ children: brandCss(brand) }],
  };
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient; brandId?: BrandId }>()({
  // The domain picks the brand (src/config/brands.ts); every page reads it from the router context.
  beforeLoad: () => ({ brandId: currentBrandId() }),
  // Preview addresses (sslip.io, preview.<domain>, localhost) are never indexed.
  headers: () => (currentIsPreview() ? { "X-Robots-Tag": "noindex, nofollow" } : undefined),
  head: () => {
    const brand = currentBrand();
    if (brand.id !== "ppp") return franchiseHead(brand, currentIsPreview(), currentHost());
    return pppHead();
  },
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function pppHead() {
  return {
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Bin Molle & Bin Dure NDG | Poulet, Pizza & Poutine" },
      {
        name: "description",
        content:
          "Order Bin Molle & Bin Dure (Notre-Dame-de-Grâce) for pickup or delivery. Rotisserie chicken, pizza, poutine, shawarma combos, BMBD Rewards and gift cards.",
      },
      { name: "author", content: "Bin Molle & Bin Dure" },
      { property: "og:title", content: "Bin Molle & Bin Dure NDG | Poulet, Pizza & Poutine" },
      {
        property: "og:description",
        content:
          "Order pickup or delivery from 6280 Av. Somerled, Notre-Dame-de-Grâce, and earn BMBD Rewards.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "theme-color", content: "#0a0a0a" },
      { name: "apple-mobile-web-app-capable", content: "yes" },
      { name: "apple-mobile-web-app-title", content: "PPP Pizzeria" },
      { name: "apple-mobile-web-app-status-bar-style", content: "black-translucent" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", type: "image/png", href: "/favicon.png" },
      { rel: "apple-touch-icon", href: "/favicon.png" },
      { rel: "manifest", href: "/manifest.webmanifest" },
    ],
  };
}

function RootShell({ children }: { children: ReactNode }) {
  // French first on the franchise domains (Québec); PPP's site keeps English first.
  const { brandId } = Route.useRouteContext();
  return (
    <html lang={brandId && brandId !== "ppp" ? "fr-CA" : "en"} suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function BrandSecurityAlerts() {
  const brand = useBrand();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  if (brand.id !== "popoulet" || !isPoPouletSensitivePath(pathname)) return null;
  return <PoPouletFraudAlert />;
}

function RootComponent() {
  const { queryClient, brandId } = Route.useRouteContext();
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const showReadOnlyMenu = (pathname === "/menu" || pathname === "/menu/") && isMythosPublicAlias();

  return (
    <QueryClientProvider client={queryClient}>
      <BrandProvider brandId={brandId ?? "ppp"}>
        <PPPProvider hideCartRecovery={showReadOnlyMenu}>
          <CustomerSessionProvider>
            <HtmlLangSync />
            {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
            <Outlet />
            <BrandSecurityAlerts />
            {/* BMBD sign-up popup (trilingue, sans montant de rabais : aucun montant canonique trouvé). */}
            {(brandId ?? "bmbd") === "bmbd" && <AcquisitionPopup />}
          </CustomerSessionProvider>
        </PPPProvider>
      </BrandProvider>
    </QueryClientProvider>
  );
}

/**
 * Keeps <html lang> in sync with the active app language. Runs client-side only
 * (after hydration) so SSR output stays deterministic ("en") and hydration-safe.
 */

function HtmlLangSync() {
  const { lang } = usePPP();
  const brand = useBrand();
  // Wait for the committed route head before localizing its title on client navigation.
  const pathname = useRouterState({
    select: (s) =>
      brand.id === "bolon"
        ? (s.matches.at(-1)?.pathname ?? s.location.pathname)
        : s.location.pathname,
  });

  // Le titre d'onglet suit la langue choisie (pages listées ci-dessus ; les autres gardent leur titre).
  useEffect(() => {
    const bolonTitle = bolonTabTitle(brand, pathname, lang);
    if (bolonTitle) {
      document.title = bolonTitle;
      return;
    }
    const title = bmbdPageTitle(pathname, lang as "en" | "fr" | "es");
    // Franchise titles already use the resolved brand in their route head.
    // Only explicitly mapped BMBD pages receive a localized browser-tab title.
    if (brand.id === "bmbd" && title) document.title = title;
  }, [lang, pathname, brand]);

  useEffect(() => {
    document.documentElement.lang = htmlLangFor(lang);
    // Short cross-fade so switching language reads as one smooth change of copy
    // rather than a flicker. State (cart, location, account) is never touched.
    const root = document.documentElement;
    root.classList.add("lang-swap");
    const timer = window.setTimeout(() => root.classList.remove("lang-swap"), 260);
    return () => {
      window.clearTimeout(timer);
      root.classList.remove("lang-swap");
    };
  }, [lang]);

  return null;
}
