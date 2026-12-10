import { createFileRoute, notFound, redirect } from "@tanstack/react-router";
import { FranchiseShell } from "@/components/franchise/franchise-shell";
import { BrandStorePage } from "@/components/franchise/brand-store";
import { BRANDS, GROUP_BRANDS, brandOrigin, type Brand } from "@/config/brands";
import { brandJsonLd } from "@/lib/brand/schema";
import { brandSeo } from "@/lib/brand/facts";
import { currentOrigin } from "@/lib/brand/current";

function findBrand(id: string): Brand | undefined {
  return BRANDS.find((b) => b.id === id && b.id !== "ppp");
}

/**
 * A brand's store page inside any of the group's sites (same cart, same checkout). Its canonical address is the
 * brand's own domain, so search engines index one page per brand.
 */
export const Route = createFileRoute("/marques/$brandId")({
  beforeLoad: ({ params }) => {
    if (findBrand(params.brandId)) return;
    const previous = GROUP_BRANDS.find((brand) => brand.id === params.brandId);
    if (!previous) throw notFound();
    const path = previous.id === "ppp" ? "/" : `/marques/${previous.id}`;
    throw redirect({ href: `https://pppmtl.com${path}`, statusCode: 301 });
  },
  head: ({ params }) => {
    const brand = findBrand(params.brandId);
    if (!brand) return {};
    const { title, description } = brandSeo(brand);
    const canonical = `${brandOrigin(brand)}/`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:url", content: canonical },
      ],
      links: [{ rel: "canonical", href: canonical }],
      scripts: [{ type: "application/ld+json", children: JSON.stringify(brandJsonLd(brand)) }],
    };
  },
  component: BrandPage,
});

function BrandPage() {
  const { brandId } = Route.useParams();
  const brand = findBrand(brandId)!;
  return (
    <FranchiseShell>
      <BrandStorePage brand={brand} origin={currentOrigin()} />
    </FranchiseShell>
  );
}
