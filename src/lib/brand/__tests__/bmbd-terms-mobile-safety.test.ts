import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const source = (path: string) => readFileSync(new URL(path, import.meta.url), "utf8");

describe("BMBD terms draft and mobile safety contracts", () => {
  it("keeps /terms visibly non-operative and out of search indexes", () => {
    const terms = source("../../../routes/terms.tsx");
    expect(terms).toContain('createFileRoute("/terms")');
    expect(terms).toContain("BMBD_TERMS_MANIFEST");
    expect(terms).toContain("isBmbdTermsManifestStructurallyApproved");
    expect(terms).toContain("verifyBmbdTermsManifest");
    expect(terms).toContain("loader: async");
    expect(terms).toContain("Route.useLoaderData()");
    expect(terms).toContain("const verified = await verifyBmbdTermsManifest(BMBD_TERMS_MANIFEST)");
    expect(terms).toContain("approvedTerms: verified ? BMBD_TERMS_MANIFEST : null");
    expect(terms).toContain("manifest.content.frCA.text");
    expect(terms).toContain("manifest.content.enCA.text");
    expect(terms).toContain('{ name: "robots", content: "noindex, nofollow" }');
    expect(terms).toContain("BROUILLON INTERNE — NON APPROUVÉ — NE PAS PUBLIER");
    expect(terms).toContain("INTERNAL DRAFT — NOT APPROVED");
    expect(terms).toContain("BORRADOR INTERNO — NO APROBADO");
    expect(terms).toContain('id="fr" lang="fr-CA"');
    expect(terms).toContain('id="en" lang="en-CA"');
    expect(terms).toContain('id="es" lang="es"');
    expect(terms).toContain('href="/privacy.html"');
    expect(terms).toContain('href="/data-deletion.html"');
    expect(terms).not.toContain("placeOrder");
    expect(terms).not.toContain("PPPHeader");
    expect(terms).not.toContain("PPPFooter");
    expect(terms).not.toContain("MobileOrderBar");
    expect(terms).not.toContain("openOrderSheet");
    expect(terms).not.toContain('type="checkbox"');
  });

  it("preserves the mobile navigation safe-area and minimum tap target", () => {
    const dock = source("../../../components/layout/mobile-order-bar.tsx");
    expect(dock).toContain('aria-label={t("Primary", "Principal")}');
    expect(dock).toContain("pb-[env(safe-area-inset-bottom)]");
    expect(dock).toContain("min-h-11");
    expect(dock).toContain("lg:hidden");
  });

  it("keeps checkout private and order submission behind an explicit action", () => {
    const checkout = source("../../../routes/checkout.tsx");
    expect(checkout).toContain('{ name: "robots", content: "noindex" }');
    const handler = checkout.indexOf("const finishOrder = async");
    const submit = checkout.indexOf("await submitOrderFn(", handler);
    const click = checkout.indexOf("onClick={() => void finishOrder()}", submit);
    expect(handler).toBeGreaterThan(-1);
    expect(submit).toBeGreaterThan(handler);
    expect(click).toBeGreaterThan(submit);
    expect(checkout).toContain("if (!ready || submitting) return;");
  });

  it("keeps the document viewport responsive", () => {
    const root = source("../../../routes/__root.tsx");
    expect(root).toContain('{ name: "viewport", content: "width=device-width, initial-scale=1" }');
  });
});
