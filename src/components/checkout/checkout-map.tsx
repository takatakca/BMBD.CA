import { useState } from "react";
import { usePPP } from "@/context/ppp-store";

interface MapProps {
  query: string;
  title: string;
}

/** An edit must not pass the new address to a map opened for the old one. */
export function CheckoutMap(props: MapProps) {
  return <MapForAddress key={props.query} {...props} />;
}

function MapForAddress({ query, title }: MapProps) {
  const { t } = usePPP();
  const [open, setOpen] = useState(false);
  return (
    <div className="grid gap-2">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className="min-h-11 border border-border px-3 py-2 text-left text-sm focus-ppp hover:border-primary"
      >
        {open ? (
          t("Hide map", "Masquer la carte", "Ocultar mapa")
        ) : (
          <>
            <span className="block font-bold">
              {t("Show in Google Maps", "Afficher avec Google Maps", "Mostrar con Google Maps")}
            </span>
            <span className="block break-words text-xs text-muted-foreground">
              {t(
                "Google will receive this address.",
                "Google recevra cette adresse.",
                "Google recibirá esta dirección.",
              )}{" "}
              {query}
            </span>
          </>
        )}
      </button>
      {open && (
        <iframe
          title={title}
          src={`https://maps.google.com/maps?q=${encodeURIComponent(query)}&z=15&output=embed`}
          loading="lazy"
          referrerPolicy="no-referrer"
          className="h-44 w-full border border-border grayscale-[30%] sm:h-52"
        />
      )}
    </div>
  );
}
