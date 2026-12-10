import { usePPP } from "@/context/ppp-store";
import { presenceCounts } from "@/config/presence-directory";

/**
 * Editorial hero for /around-the-web. Counts are derived from the presence
 * registry so they can never drift from what the page actually renders.
 */
export function AroundHero() {
  const { t } = usePPP();
  const counts = presenceCounts();

  const stats = [
    { value: counts.total, label: t("Live profiles", "Profils actifs") },
    { value: counts.ordering, label: t("Ordering channels", "Canaux de commande") },
    { value: counts.social, label: t("Social channels", "Réseaux sociaux") },
    { value: counts.reviews, label: t("Reviews & listings", "Avis et fiches") },
  ];

  return (
    <section className="mx-auto max-w-5xl">
      <div className="min-w-0">
        <p className="font-display text-[0.6rem] uppercase tracking-[0.35em] text-accent">
          {t("BMBD around the web", "BMBD partout sur le web")}
        </p>
        <h1 className="mt-2 font-display text-5xl uppercase leading-[0.85] sm:text-7xl">
          {t("Real places.", "Vrais endroits.")}
          <br />
          {t("Real reviews.", "Vrais avis.")}
          <br />
          <span className="text-flame">{t("Real BMBD.", "Vrai BMBD.")}</span>
        </h1>
        <p className="mt-4 max-w-lg text-sm text-muted-foreground">
          {t(
            "People find BMBD in more than one place. Here are the profiles, reviews and ordering pages that are actually ours — plus where the very first BMBD kitchen lives on in the record.",
            "On trouve BMBD à plus d'un endroit. Voici nos vrais profils, avis et pages de commande — et l'endroit où la toute première cuisine BMBD demeure inscrite en ligne.",
          )}
        </p>

        <dl className="mt-6 grid grid-cols-2 gap-y-4 border-t border-border pt-5 sm:grid-cols-4">
          {stats.map((s) => (
            <div
              key={s.label}
              className="border-l border-border pl-3 first:border-l-0 first:pl-0 sm:pl-4"
            >
              <dt className="sr-only">{s.label}</dt>
              <dd className="font-display text-4xl leading-none">{s.value}</dd>
              <p className="mt-1 text-[0.55rem] font-bold uppercase tracking-[0.25em] text-muted-foreground">
                {s.label}
              </p>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
