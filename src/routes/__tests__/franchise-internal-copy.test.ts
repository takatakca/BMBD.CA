import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const source = (name: string) => readFileSync(new URL(name, import.meta.url), "utf8");
const about = source("../about.tsx");
const help = source("../help.tsx");
const faq = source("../faq.tsx");
const orderSheet = source("../../components/layout/order-sheet.tsx");

describe("franchise internal pages do not claim BMBD-specific facts", () => {
  it("uses the resolved brand for about SEO, schema and franchise description", () => {
    expect(about).toContain("const brand = currentBrand()");
    expect(about).toContain("const brand = useBrand()");
    expect(about).toContain('name: brand.name, url: brandOrigin(brand)');
    expect(about).toContain('if (brand.id !== "bmbd")');
    expect(about).toContain("brand.about[lang]");
    expect(about).not.toContain('getBrand("bmbd")');
  });

  it("restricts BMBD help knowledge and marketplace destinations to the BMBD branch", () => {
    expect(help).toContain("const brand = currentBrand()");
    expect(help).toContain("const brand = useBrand()");
    expect(help).toContain('if (brand.id !== "bmbd")');
    expect(help).toContain("const phone = brandPhone(brand)");
    expect(help).toContain("For an existing order on a delivery platform");
    expect(help).toContain("orderingChannels.map");
  });

  it("keeps the BMBD FAQ source off other franchise domains", () => {
    expect(faq).toContain("const brand = currentBrand()");
    expect(faq).toContain("const brand = useBrand()");
    expect(faq).toContain('brand.id === "bmbd" ? (');
    expect(faq).toContain("<FaqList />");
    expect(faq).toContain("Answers about franchise-specific orders");
  });

  it("uses neutral ordering copy on franchises without altering the existing checkout callback", () => {
    expect(orderSheet).toContain('brand.id === "bmbd"');
    expect(orderSheet).toContain("View online ordering options");
    expect(orderSheet).toContain("Available ordering options appear in the online menu.");
    expect(orderSheet).toContain("orderingChannels.length > 0");
    expect(orderSheet).toContain('startOrder({ locationId, mode, channel: "direct" })');
  });
});
