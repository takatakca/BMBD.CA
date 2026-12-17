import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const source = readFileSync(new URL("../need-help.tsx", import.meta.url), "utf8");

describe("homepage support CTA brand isolation", () => {
  it("uses the resolved brand's name rather than labeling all franchise phone links BMBD", () => {
    expect(source).toContain('import { useBrand } from "@/context/brand"');
    expect(source).toContain('brand.id === "bmbd" ? "BMBD" : brand.name');
    expect(source).toContain("t(`Call ${brandLabel}`, `Appeler ${brandLabel}`)");
    expect(source).not.toContain('t("Call BMBD", "Appeler BMBD")');
  });

  it("does not invent or change a merchant phone destination", () => {
    expect(source).toContain('import { brandPhone } from "@/config/brands"');
    expect(source).toContain("const phone = brandPhone(brand)");
    expect(source).toContain("href={`tel:${phone.e164}`}");
  });
});
