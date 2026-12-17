import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { BRANDS } from "@/config/brands";
import { showsDemoAppPreview } from "@/lib/brand/demo-app-preview";

const read = (path: string) => readFileSync(new URL(path, import.meta.url), "utf8");
const appPreview = read("../app-preview.tsx");
const home = read("../../../routes/index.tsx");

describe("demo phone mock-up on franchise home pages", () => {
  it("is removed for OCRÊPE only (Matt, 2026-12-14: « retirer le contenu démo »)", () => {
    expect(showsDemoAppPreview("ocrepe")).toBe(false);
    const stillShown = BRANDS.filter((brand) => brand.id !== "ocrepe").map((brand) => brand.id);
    expect(stillShown.length).toBeGreaterThan(0);
    for (const id of stillShown) expect(showsDemoAppPreview(id)).toBe(true);
  });

  it("is not mounted at all when hidden, so its timers and install prompt never run", () => {
    expect(home).toContain("{showsDemoAppPreview(brand.id) && <AppPreview />}");
    expect(home).not.toMatch(/^\s*<AppPreview \/>\s*$/m);
  });

  it("keeps the honest caption wherever the sample cart is still shown", () => {
    expect(appPreview).toContain(
      `t("Web app preview · demo content", "Aperçu de l'app web · contenu démo")`,
    );
  });
});
