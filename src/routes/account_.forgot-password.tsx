import { bolonHeadingEs } from "@/lib/brand/bolon-headings";
import { currentBrand } from "@/lib/brand/current";
import { storefrontArea, storefrontName } from "@/lib/brand/storefront-name";
import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { MailCheck } from "lucide-react";
import { AuthShell } from "@/components/account/auth-shell";
import { Field } from "@/components/account/field";
import { usePPP } from "@/context/ppp-store";
import { authRepository } from "@/lib/customer/repositories";
import { emailError, maskEmail } from "@/lib/customer/validation";
import { canonicalUrl } from "@/config/site";

export const Route = createFileRoute("/account_/forgot-password")({
  head: () => ({
    meta: [
      {
        title: `Reset your ${storefrontName()} password | ${storefrontName("Bin Molle & Bin Dure")} ${storefrontArea()}`,
      },
      {
        name: "description",
        content: `Request a secure password reset link for your ${storefrontName()} customer account.`,
      },
      { property: "og:title", content: `Reset your ${storefrontName()} password` },
      { property: "og:description", content: "Request a secure password reset link." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
    links: [{ rel: "canonical", href: canonicalUrl("/account/forgot-password") }],
  }),
  component: ForgotPasswordPage,
});

function ForgotPasswordPage() {
  const { t } = usePPP();
  const bolon = currentBrand().id === "bolon";
  const [email, setEmail] = useState("");
  const [touched, setTouched] = useState(false);
  const [pending, setPending] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [sentTo, setSentTo] = useState<string | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setTouched(true);
    if (emailError(email)) return;
    setPending(true);
    setNotice(null);
    const result = await authRepository.requestPasswordReset(email.trim());
    setPending(false);
    if (result.ok) setSentTo(email.trim());
    else setNotice(result.message);
  }

  return (
    <AuthShell
      eyebrow={t("Account help", "Aide au compte", bolon ? "Ayuda con la cuenta" : undefined)}
      title={t(
        "Reset your password",
        "Réinitialiser le mot de passe",
        bolonHeadingEs("forgotPassword"),
      )}
      intro={t(
        `Enter the email on your ${storefrontName()} account and we'll send a secure reset link.`,
        `Entrez le courriel de votre compte ${storefrontName()} et nous enverrons un lien sécurisé.`,
        bolon
          ? "Ingresa el correo de tu cuenta de Café Bolon y te enviaremos un enlace seguro."
          : undefined,
      )}
    >
      {sentTo ? (
        <div className="rise-in border border-border bg-card p-5">
          <MailCheck className="h-6 w-6 text-accent" />
          <p className="mt-3 text-sm text-muted-foreground">
            {t(
              "If that account exists, a reset link was sent to:",
              "Si ce compte existe, un lien a été envoyé à :",
              bolon ? "Si existe la cuenta, se envió un enlace a esta dirección:" : undefined,
            )}
          </p>
          <p className="mt-1 font-display text-2xl uppercase">{maskEmail(sentTo)}</p>
        </div>
      ) : (
        <form onSubmit={submit} className="grid gap-3" noValidate>
          <Field
            label={t("Email", "Courriel", bolon ? "Correo electrónico" : undefined)}
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            {...(touched && emailError(email) ? { error: emailError(email) } : {})}
          />
          {notice && (
            <p className="rise-in border border-border bg-card p-3 text-[0.75rem] text-muted-foreground">
              {notice}
            </p>
          )}
          <button
            type="submit"
            disabled={pending}
            className="press-tap bg-primary py-3.5 font-display text-xl uppercase leading-none text-primary-foreground disabled:opacity-60 focus-ppp"
          >
            {t("Send reset link", "Envoyer le lien", bolon ? "Enviar enlace" : undefined)}
          </button>
          <p className="text-center text-[0.65rem] uppercase tracking-widest text-muted-foreground">
            <Link to="/account/sign-in" className="text-accent underline focus-ppp">
              {t(
                "Back to sign in",
                "Retour à la connexion",
                bolon ? "Volver a iniciar sesión" : undefined,
              )}
            </Link>
          </p>
        </form>
      )}
    </AuthShell>
  );
}
