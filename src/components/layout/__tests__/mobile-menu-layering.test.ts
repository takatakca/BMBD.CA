import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const header = readFileSync(new URL("../ppp-header.tsx", import.meta.url), "utf8");
const order = readFileSync(new URL("../../../routes/order.tsx", import.meta.url), "utf8");

describe("BMBD mobile navigation stacking", () => {
  it("keeps the expanded menu above the fixed mobile order bar", () => {
    expect(header).toContain('open ? "z-[75]" : "z-[60]"');
    expect(order).toContain("fixed inset-x-0 bottom-0 z-[70]");
  });

  it("announces the mobile menu toggle state to assistive technology", () => {
    expect(header).toContain(
      'aria-label={open ? t("Close menu", "Fermer le menu", "Cerrar menú") : t("Open menu", "Ouvrir le menu", "Abrir el menú")}',
    );
    expect(header).toContain("aria-expanded={open}");
  });
});
