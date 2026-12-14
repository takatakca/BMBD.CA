import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const header = readFileSync(new URL("../ppp-header.tsx", import.meta.url), "utf8");
const order = readFileSync(new URL("../../../routes/order.tsx", import.meta.url), "utf8");
const orderSheet = readFileSync(new URL("../order-sheet.tsx", import.meta.url), "utf8");
const cartPanel = readFileSync(new URL("../../order/cart-panel.tsx", import.meta.url), "utf8");

describe("BMBD mobile navigation stacking", () => {
  it("keeps the mobile menu above the order bar and below modal layers", () => {
    expect(header).toContain('open ? "z-[75]" : "z-[60]"');
    expect(order).toContain("fixed inset-x-0 bottom-0 z-[70]");
    expect(orderSheet).toContain("z-[85]");
    expect(cartPanel).toContain("z-[88]");
  });

  it("announces the mobile menu toggle state to assistive technology", () => {
    expect(header).toContain("aria-label={");
    expect(header).toContain('t("Close menu", "Fermer le menu", "Cerrar menú")');
    expect(header).toContain('t("Open menu", "Ouvrir le menu", "Abrir el menú")');
    expect(header).toContain("aria-expanded={open}");
    expect(header).toContain('aria-controls="mobile-navigation"');
    expect(header).toContain('id="mobile-navigation"');
    expect(header).toContain("hidden={!open}");
  });

  it("closes the mobile menu with Escape and restores toggle focus", () => {
    expect(header).toContain('if (event.key === "Escape") setOpen(false)');
    expect(header).toContain("menuToggleRef.current?.focus()");
  });
});
