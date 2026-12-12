import { brandPhone, type Brand } from "@/config/brands";
import { pppBusiness } from "@/config/business";

/**
 * A phone-only offer is not a verified marketplace/checkout link.
 * Preserve BMBD's published instructions and fail closed for other brands:
 * tell visitors to confirm the offer with their own brand's phone number.
 */
export function phonePickupContact(brand: Brand) {
  if (brand.id === "bmbd") {
    return {
      href: pppBusiness.phone.href,
      display: pppBusiness.phone.display,
      copy: {
        en: "Prices before tax. Call BMBD NDG to order and confirm pickup.",
        fr: "Prix avant taxes. Appelez BMBD NDG pour commander et confirmer le lieu de ramassage.",
        es: "Precios antes de impuestos. Llama a BMBD NDG para pedir y confirmar el lugar de recogida.",
      },
    };
  }

  const phone = brandPhone(brand);
  return {
    href: `tel:${phone.e164}`,
    display: phone.display,
    copy: {
      en: `Prices before tax. Call ${brand.name} to confirm these offers and the pickup location.`,
      fr: `Prix avant taxes. Appelez ${brand.name} pour confirmer ces promotions et le lieu de ramassage.`,
      es: `Precios antes de impuestos. Llama a ${brand.name} para confirmar estas ofertas y el lugar de recogida.`,
    },
  };
}
