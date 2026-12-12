import { useBrand } from "@/context/brand";
import { usePPP } from "@/context/ppp-store";
import { pppBusiness } from "@/config/business";
import { localizedDescription, localizedName } from "@/lib/search";
import type { MenuItem } from "@/data/menu";

export function PhonePickupOffers({
  offers,
  heading: Heading,
}: {
  offers: MenuItem[];
  heading: "h2" | "h3";
}) {
  const { lang, t } = usePPP();
  const brand = useBrand();
  const label = brand.id === "bolon" ? brand.name : "BMBD";
  if (!offers.length) return null;
  const ItemHeading = Heading === "h2" ? "h3" : "h4";
  const priceFormat = new Intl.NumberFormat(
    lang === "en" ? "en-CA" : lang === "fr" ? "fr-CA" : "es-CA",
    {
      style: "currency",
      currency: "CAD",
    },
  );

  return (
    <div className={Heading === "h3" ? "mx-auto max-w-[110rem] px-3 pb-5 sm:px-6" : "mt-6 pb-5"}>
      <Heading className="font-display text-2xl uppercase">
        {t(
          "Pickup offers by phone",
          "Promotions à emporter par téléphone",
          "Promociones para recoger por teléfono",
        )}
      </Heading>
      <p className="mt-1 text-sm text-muted-foreground">
        {t(
          `Prices before tax. Call ${label} NDG to order and confirm pickup.`,
          `Prix avant taxes. Appelez ${label} NDG pour commander et confirmer le lieu de ramassage.`,
          `Precios antes de impuestos. Llama a ${label} NDG para pedir y confirmar el lugar de recogida.`,
        )}
      </p>
      <ul className="mt-3 grid gap-2 md:grid-cols-3">
        {offers.map((item) => (
          <li key={item.id} className="border border-border bg-card p-4">
            <ItemHeading className="font-bold">{localizedName(item, lang)}</ItemHeading>
            {item.price !== null && (
              <p className="mt-1 font-bold">{priceFormat.format(item.price)}</p>
            )}
            <p className="mt-1 text-sm text-muted-foreground">{localizedDescription(item, lang)}</p>
          </li>
        ))}
      </ul>
      <a
        className="mt-3 inline-block bg-primary px-4 py-3 font-bold text-primary-foreground focus-ppp"
        href={pppBusiness.phone.href}
      >
        {t("Call", "Appeler", "Llamar al")} {pppBusiness.phone.display}
      </a>
    </div>
  );
}
