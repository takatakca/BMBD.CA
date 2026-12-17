import type { ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { getBrand, resolveBrandId } from "@/config/brands";
import type { Lang } from "@/i18n/types";
import { BrandFooter } from "@/components/franchise/brand-footer";
import { PPPHeader } from "@/components/layout/ppp-header";

const state = vi.hoisted(() => ({ host: "bolon.ca", lang: "fr" as Lang }));

vi.mock("@tanstack/react-router", () => ({
  Link: ({ to, children }: { to: string; children: ReactNode }) => <a href={to}>{children}</a>,
}));
vi.mock("@/context/brand", () => ({
  useBrand: () => getBrand(resolveBrandId(state.host)),
  useOrderingChannels: () => [],
  useSelectedBrandKitchenLocation: () => ({ ordering: { direct: false } }),
}));
vi.mock("@/context/ppp-store", () => ({
  useSelectedRestaurantLocation: () => ({ ordering: { direct: false } }),
  usePPP: () => ({
    lang: state.lang,
    tr: (key: string) => key,
    t: (en: string, fr: string, es?: string) =>
      state.lang === "fr" ? fr : state.lang === "es" ? (es ?? en) : en,
  }),
}));
vi.mock("@/components/brand/ppp-logo", () => ({ PPPLogo: () => null }));
vi.mock("@/components/home/follow-ppp", () => ({ pppSocials: [] }));
vi.mock("@/components/i18n/language-switcher", () => ({
  LanguageSwitcher: ({ variant }: { variant: string }) => <span data-switch={variant} />,
}));
vi.mock("@/lib/customer/repositories", () => ({ backendEnabled: false }));

function render(host: string, lang: Lang) {
  Object.assign(state, { host, lang });
  return {
    header: renderToStaticMarkup(<PPPHeader />),
    footer: renderToStaticMarkup(<BrandFooter />),
  };
}

describe("Café Bolon navigation", () => {
  it.each(["bolon.ca", "www.bolon.ca", "bolon.on2go.ca"])(
    "routes customers on %s to the menu section and both addresses",
    (host) => {
      const { header, footer } = render(host, "fr");
      expect(header).toContain('href="/locations"');
      expect(footer).toContain('href="/#menu"');
      expect(footer).toContain('href="/locations"');
      expect(header + footer).not.toMatch(/href="\/#(nos-plats|commander|a-propos)"/);
    },
  );

  it.each([
    [
      "fr",
      "Navigation du pied de page",
      "Ouvrir le menu",
      "Nos plats",
      "Menu complet",
      "Commander en ligne",
      "Cartes-cadeaux",
      "Adresses",
    ],
    [
      "en",
      "Footer navigation",
      "Open menu",
      "Our dishes",
      "Full menu",
      "Order online",
      "Gift cards",
      "Addresses",
    ],
    [
      "es",
      "Navegación del pie de página",
      "Abrir el menú",
      "Nuestros platos",
      "Menú completo",
      "Pedir en línea",
      "Tarjetas de regalo",
      "Direcciones",
    ],
  ] as const)("names the navigation and all five links in %s", (lang, name, open, ...labels) => {
    const { header, footer } = render("bolon.ca", lang);
    expect(header).toContain(`aria-label="${open}"`);
    expect(header).toContain('aria-expanded="false"');
    expect(footer).toContain(`aria-label="${name}"`);
    const nav = footer.match(/<nav[^>]*>(.*?)<\/nav>/)?.[1] ?? "";
    expect(Array.from(nav.matchAll(/<a [^>]*>([^<]+)<\/a>/g), (m) => m[1])).toEqual(labels);
  });

  it("keeps the language selector in the mobile bar before opening the menu", () => {
    expect(render("bolon.ca", "fr").header.match(/data-switch="compact"/g)).toHaveLength(2);
    expect(render("example.org", "fr").header.match(/data-switch="compact"/g)).toHaveLength(1);
  });

  it("uses Spanish copy and existing hours for both kitchens", () => {
    const { footer } = render("www.bolon.ca", "es");
    expect(footer).toContain("Café Bolon ofrece");
    expect(footer.match(/Todos los días/g)).toHaveLength(2);
    expect(footer).not.toMatch(/Every day|Café Bolon offers|Full menu/);
  });

  it.each(["en", "fr", "es"] as const)("keeps other storefronts unchanged in %s", (lang) => {
    const { footer, header } = render("example.org", lang);
    expect(footer).toContain('href="/#nos-plats"');
    expect(footer).toContain('href="/#commander"');
    expect(footer).toContain('aria-label="Site"');
    expect(footer + header).not.toMatch(/Café Bolon|Nuestros platos|bolon-mobile/);
  });
});
