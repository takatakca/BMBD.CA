import type { BrandId } from "@/config/brands";

/**
 * Brands whose home page must not show the phone mock-up (`AppPreview`). Its cart is sample content
 * (« contenu démo »), so the section is removed rather than relabelled: dropping only the caption
 * would pass a sample cart off as a real one. Matt, 2026-12-14 (OCREPE): « retirer le contenu démo »
 * once ocrepe.ca/healthz proved this repository serves the site.
 */
const BRANDS_WITHOUT_DEMO_APP_PREVIEW: ReadonlySet<BrandId> = new Set<BrandId>(["ocrepe"]);

/** Whether the home page renders the demo phone mock-up for this brand. */
export function showsDemoAppPreview(brandId: BrandId): boolean {
  return !BRANDS_WITHOUT_DEMO_APP_PREVIEW.has(brandId);
}
