import { currentBrand } from "./current";

const headings = {
  // The hero adds the brand name and closing question mark on its second line.
  craving: "¿Antojo de",
  locations: "Nuestras sucursales",
  track: "Sigue tu pedido",
  accountsSoon: "Cuentas disponibles pronto",
  forgotPassword: "Restablece tu contraseña",
} as const;

/** Only supply the Spanish argument to t() for the Café Bolon storefront. */
export function bolonHeadingEs(key: keyof typeof headings): string | undefined {
  return currentBrand().id === "bolon" ? headings[key] : undefined;
}
