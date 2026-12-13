import type { Brand } from "@/config/brands";
import type { Lang } from "@/i18n/types";

/** The route head supplies the original title until the saved language is known. */
export function bolonTabTitle(brand: Pick<Brand, "id" | "name">, pathname: string, lang: Lang) {
  if (brand.id !== "bolon") return undefined;
  switch (pathname.replace(/\/+$/, "")) {
    case "/menu":
      return lang === "es"
        ? `Menú completo | ${brand.name} Montreal`
        : `Full menu | ${brand.name} Montréal`;
    case "/locations":
      return lang === "es"
        ? `Sucursales de ${brand.name} | Montreal y alrededores`
        : `${brand.name} Locations | Montréal & Area`;
    default:
      return undefined;
  }
}
