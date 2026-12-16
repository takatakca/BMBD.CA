import type { Brand } from "@/config/brands";
import type { Lang } from "@/i18n/types";

/** The route head supplies the original title until the saved language is known. */
export function bolonTabTitle(brand: Pick<Brand, "id" | "name">, pathname: string, lang: Lang) {
  if (brand.id !== "bolon") return undefined;
  switch (pathname.replace(/\/+$/, "")) {
    case "/track":
      if (lang === "fr") return `Suivre une commande | ${brand.name}`;
      if (lang === "es") return `Sigue tu pedido | ${brand.name}`;
      return `Track your order | ${brand.name}`;
    case "/menu":
      if (lang === "fr") return `Menu complet | ${brand.name} Montréal`;
      return lang === "es"
        ? `Menú completo | ${brand.name} Montreal`
        : `Full menu | ${brand.name} Montréal`;
    case "/locations":
      if (lang === "fr") return `Succursales de ${brand.name} | Montréal et environs`;
      return lang === "es"
        ? `Sucursales de ${brand.name} | Montreal y alrededores`
        : `${brand.name} Locations | Montréal & Area`;
    default:
      return undefined;
  }
}
