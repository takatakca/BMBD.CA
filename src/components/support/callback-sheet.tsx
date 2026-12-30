import { useState } from "react";
import { PhoneCall } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { usePPP } from "@/context/ppp-store";
import { forStorefront, storefrontName } from "@/lib/brand/storefront-name";
import { restaurantLocations } from "@/config/locations";
import { useBrand } from "@/context/brand";
import { locationsForBrand } from "@/lib/brand/selected-location";
import { pppBusiness } from "@/config/business";

type Reason = "order_issue" | "phone_order" | "general" | "franchise" | "other";

interface FormState {
  name: string;
  phone: string;
  locationSlug: string;
  reason: Reason;
  preferredTime: string;
}

const emptyForm: FormState = {
  name: "",
  phone: "",
  locationSlug: restaurantLocations[0]!.slug,
  reason: "order_issue",
  preferredTime: "",
};

const reasonLabels: Record<Reason, { en: string; fr: string; es: string }> = {
  order_issue: { en: "An order I placed", fr: "Une commande passée", es: "Un pedido realizado" },
  phone_order: {
    en: "I want to place a phone order",
    fr: "Je veux commander par téléphone",
    es: "Quiero pedir por teléfono",
  },
  general: { en: "General question", fr: "Question générale", es: "Consulta general" },
  franchise: { en: "Franchise", fr: "Franchise", es: "Franquicia" },
  other: { en: "Other", fr: "Autre", es: "Otro" },
};

/** Very small local phone sanity check — not a carrier validation. */
function isPlausiblePhone(v: string) {
  const digits = v.replace(/\D/g, "");
  return digits.length >= 10;
}

interface CallbackSheetProps {
  trigger?: React.ReactNode;
  defaultReason?: Reason;
  defaultLocationSlug?: string;
}

export function CallbackSheet({ trigger, defaultReason, defaultLocationSlug }: CallbackSheetProps) {
  const { t } = usePPP();
  const locations = locationsForBrand(useBrand(), restaurantLocations);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState<FormState>(() => ({
    ...emptyForm,
    reason: defaultReason ?? emptyForm.reason,
    locationSlug: defaultLocationSlug ?? locations[0]?.slug ?? emptyForm.locationSlug,
  }));
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [draftUrl, setDraftUrl] = useState("");

  function reset() {
    setForm({
      ...emptyForm,
      reason: defaultReason ?? emptyForm.reason,
      locationSlug: defaultLocationSlug ?? locations[0]?.slug ?? emptyForm.locationSlug,
    });
    setErrors({});
    setDraftUrl("");
  }

  function validate(): boolean {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (form.name.trim().length < 2) {
      next.name = t("Enter your name.", "Entrez votre nom.", "Escriba su nombre.");
    }
    if (!isPlausiblePhone(form.phone)) {
      next.phone = t(
        "Enter a valid phone number.",
        "Entrez un numéro de téléphone valide.",
        "Escriba un número de teléfono válido.",
      );
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    const location = locations.find((l) => l.slug === form.locationSlug);
    const reason = reasonLabels[form.reason];
    const subject = t(
      `${storefrontName()} callback request`,
      `Demande de rappel ${storefrontName()}`,
      `Solicitud de llamada de ${storefrontName()}`,
    );
    const lines = [
      form.name.trim(),
      `${t("Phone", "Téléphone", "Teléfono")}: ${form.phone.trim()}`,
      location ? forStorefront(location.displayName) : undefined,
      t(reason.en, reason.fr, reason.es),
      form.preferredTime.trim(),
    ].filter(Boolean);
    setDraftUrl(
      `mailto:${pppBusiness.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\r\n"))}`,
    );
  }

  return (
    <Sheet
      open={open}
      onOpenChange={(v) => {
        setOpen(v);
        if (!v) reset();
      }}
    >
      <SheetTrigger asChild>
        {trigger ?? (
          <button
            type="button"
            className="press-tap inline-flex items-center gap-2 border border-border px-4 py-2.5 font-display text-sm uppercase leading-none text-foreground hover:border-primary focus-ppp"
          >
            <PhoneCall className="h-4 w-4 text-primary" />
            {t("Request a callback", "Demander un rappel", "Solicitar una llamada")}
          </button>
        )}
      </SheetTrigger>
      <SheetContent side="right" className="flex w-full flex-col overflow-y-auto sm:max-w-md">
        <SheetHeader>
          <SheetTitle className="font-display text-2xl uppercase leading-none">
            {t("Request a callback", "Demander un rappel", "Solicitar una llamada")}
          </SheetTitle>
          <SheetDescription>
            {t(
              "Prepare an email to the restaurant with your callback details. You can review and send it in your email app.",
              "Préparez un courriel avec vos coordonnées de rappel. Vous pourrez le relire et l’envoyer dans votre messagerie.",
              "Prepare un correo con sus datos de contacto. Podrá revisarlo y enviarlo desde su aplicación de correo.",
            )}
          </SheetDescription>
        </SheetHeader>

        {draftUrl ? (
          <div className="mt-6 space-y-4 text-sm">
            <p aria-live="polite">
              {t(
                "Your draft is ready for",
                "Votre brouillon est prêt pour",
                "Su borrador está listo para",
              )}{" "}
              {pppBusiness.email}.
            </p>
            <a
              className="inline-block bg-primary px-5 py-3 font-bold text-primary-foreground focus-ppp"
              href={draftUrl}
            >
              {t("Open my email app", "Ouvrir ma messagerie", "Abrir mi correo")}
            </a>
            <p>
              {t("You can also call", "Vous pouvez aussi appeler le", "También puede llamar al")}{" "}
              <a className="underline focus-ppp" href={pppBusiness.phone.href}>
                {pppBusiness.phone.display}
              </a>
              .
            </p>
            <button type="button" className="underline focus-ppp" onClick={() => setDraftUrl("")}>
              {t("Edit my details", "Modifier mes coordonnées", "Editar mis datos")}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 flex flex-1 flex-col gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="cb-name">{t("Name", "Nom", "Nombre")}</Label>
              <Input
                id="cb-name"
                autoComplete="name"
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? "cb-name-error" : undefined}
                value={form.name}
                onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                placeholder={t("Your name", "Votre nom", "Su nombre")}
              />
              {errors.name && (
                <p id="cb-name-error" role="alert" className="text-xs text-destructive">
                  {errors.name}
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="cb-phone">{t("Phone", "Téléphone", "Teléfono")}</Label>
              <Input
                id="cb-phone"
                autoComplete="tel"
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={errors.phone ? "cb-phone-error" : undefined}
                type="tel"
                value={form.phone}
                onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                placeholder="(514) 555-0123"
              />
              {errors.phone && (
                <p id="cb-phone-error" role="alert" className="text-xs text-destructive">
                  {errors.phone}
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="cb-location">{t("Location", "Emplacement", "Sucursal")}</Label>
              <select
                id="cb-location"
                value={form.locationSlug}
                onChange={(e) => setForm((f) => ({ ...f, locationSlug: e.target.value }))}
                className="flex h-10 w-full border border-border bg-background px-3 text-sm focus-ppp"
              >
                {locations.map((l) => (
                  <option key={l.slug} value={l.slug}>
                    {forStorefront(l.displayName)}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="cb-reason">{t("Reason", "Raison", "Motivo")}</Label>
              <select
                id="cb-reason"
                value={form.reason}
                onChange={(e) => setForm((f) => ({ ...f, reason: e.target.value as Reason }))}
                className="flex h-10 w-full border border-border bg-background px-3 text-sm focus-ppp"
              >
                {(Object.keys(reasonLabels) as Reason[]).map((r) => (
                  <option key={r} value={r}>
                    {t(reasonLabels[r].en, reasonLabels[r].fr, reasonLabels[r].es)}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="cb-time">
                {t(
                  "Preferred callback time (optional)",
                  "Heure de rappel préférée (optionnel)",
                  "Horario preferido (opcional)",
                )}
              </Label>
              <Textarea
                id="cb-time"
                rows={2}
                value={form.preferredTime}
                onChange={(e) => setForm((f) => ({ ...f, preferredTime: e.target.value }))}
                placeholder={t(
                  "e.g. today after 5pm",
                  "ex. aujourd'hui après 17h",
                  "p. ej., hoy después de las 17 h",
                )}
              />
            </div>

            <SheetFooter className="mt-auto">
              <button
                type="submit"
                className="press-tap w-full bg-primary py-3 font-display text-lg uppercase leading-none text-primary-foreground focus-ppp"
              >
                {t("Prepare email", "Préparer le courriel", "Preparar el correo")}
              </button>
            </SheetFooter>
          </form>
        )}
      </SheetContent>
    </Sheet>
  );
}
