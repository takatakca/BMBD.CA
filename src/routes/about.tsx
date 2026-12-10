import { createFileRoute, Link } from "@tanstack/react-router";
import { FranchiseShell } from "@/components/franchise/franchise-shell";
import { MobileOrderBar } from "@/components/layout/mobile-order-bar";
import { getBrand } from "@/config/brands";
import { openLocations } from "@/config/locations";
import { canonicalUrl, SITE_URL } from "@/config/site";
import { usePPP } from "@/context/ppp-store";
import { itemForClover } from "@/lib/brand/facts";
import { localizedName } from "@/lib/search";

const TITLE_EN = "Our Story | Bin Molle & Bin Dure";
const DESC_EN =
  "Discover the slush, waffles, crêpes and cheesecakes at Bin Molle & Bin Dure in Notre-Dame-de-Grâce and Saint-Léonard, Montréal.";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: TITLE_EN },
      { name: "description", content: DESC_EN },
      { property: "og:title", content: TITLE_EN },
      { property: "og:description", content: DESC_EN },
      { property: "og:type", content: "website" },
      { property: "og:url", content: canonicalUrl("/about") },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: canonicalUrl("/about") }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "AboutPage",
              "@id": canonicalUrl("/about"),
              url: canonicalUrl("/about"),
              name: TITLE_EN,
              description: DESC_EN,
              about: { "@type": "Organization", name: "Bin Molle & Bin Dure", url: SITE_URL },
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: canonicalUrl("/") },
                {
                  "@type": "ListItem",
                  position: 2,
                  name: "Our Story",
                  item: canonicalUrl("/about"),
                },
              ],
            },
          ],
        }),
      },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  const { lang, t } = usePPP();
  const brand = getBrand("bmbd");
  const featured = itemForClover(brand.heroItems[0] ?? "");
  const paragraphs =
    lang === "es"
      ? [
          "Una granizada azul o roja, un gofre o una crepa con la salsa que elijas. Así se termina la cena en nuestro mostrador de postres.",
          "Para celebrar, tenemos cheesecake de Oreo o con chispas de chocolate, por porción o entero. También servimos root beer, cream soda y refrescos fríos.",
        ]
      : brand.about[lang];

  return (
    <FranchiseShell>
      <article className="mx-auto max-w-5xl px-4 pb-28 pt-24 sm:px-8 lg:pt-32">
        <div className="grid items-center gap-8 md:grid-cols-2">
          <div>
            <h1 className="font-display text-4xl leading-tight sm:text-6xl">
              {t(
                "Our dessert counter",
                "Notre comptoir à desserts",
                "Nuestro mostrador de postres",
              )}
            </h1>
            <p className="mt-2 font-semibold">{brand.name}</p>
            {paragraphs.map((paragraph) => (
              <p key={paragraph} className="mt-4 max-w-prose">
                {paragraph}
              </p>
            ))}
            <Link
              to="/menu"
              className="mt-6 inline-flex rounded-full bg-primary px-5 py-3 font-semibold text-primary-foreground focus-ppp"
            >
              {t("Explore the menu", "Voir le menu", "Ver el menú")}
            </Link>
          </div>
          {featured?.image && (
            <figure>
              <img
                src={featured.image}
                alt={localizedName(featured, lang)}
                width={600}
                height={450}
                className="aspect-[4/3] w-full rounded-2xl object-cover"
              />
            </figure>
          )}
        </div>
        <section className="mt-12 border-t border-border pt-8">
          <h2 className="font-display text-3xl">
            {t("Visit us in Montréal", "Nous trouver à Montréal", "Visítanos en Montreal")}
          </h2>
          <ul className="mt-4 grid gap-4 sm:grid-cols-2">
            {openLocations.map((location) => (
              <li key={location.id}>
                <Link
                  to="/locations/$slug"
                  params={{ slug: location.slug }}
                  className="block rounded-xl border border-border p-4 focus-ppp"
                >
                  <strong>{location.neighborhood}</strong>
                  <span className="mt-1 block">
                    {location.address}, {location.city} {location.postalCode}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
        <nav
          aria-label={t("More about BMBD", "En savoir plus sur BMBD", "Más sobre BMBD")}
          className="mt-8 flex flex-wrap gap-5 underline"
        >
          <Link to="/order">{t("Order", "Commander", "Pedir")}</Link>
          <Link to="/contact">{t("Contact us", "Nous joindre", "Contacto")}</Link>
          <Link to="/around-the-web">
            {t("Find us online", "Nos pages en ligne", "BMBD en línea")}
          </Link>
          <Link to="/careers">{t("Careers", "Carrières", "Empleo")}</Link>
          <Link to="/franchise">{t("Franchising", "Franchises", "Franquicias")}</Link>
        </nav>
      </article>
      <MobileOrderBar />
    </FranchiseShell>
  );
}
