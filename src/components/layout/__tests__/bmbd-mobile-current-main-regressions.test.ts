import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const read = (path: string) => readFileSync(new URL(path, import.meta.url), "utf8");

const header = read("../ppp-header.tsx");
const footer = read("../ppp-footer.tsx");
const languageSwitcher = read("../../i18n/language-switcher.tsx");
const search = read("../../search/search-overlay.tsx");
const locationSheet = read("../location-sheet.tsx");
const orderSheet = read("../order-sheet.tsx");
const itemSheet = read("../../order/item-sheet.tsx");
const cartPanel = read("../../order/cart-panel.tsx");
const categoriesSheet = read("../../order/all-categories-sheet.tsx");
const deliverySheet = read("../../order/delivery-address-sheet.tsx");
const productCard = read("../../menu/product-card.tsx");
const categoryExplorer = read("../../home/category-explorer.tsx");
const faqList = read("../../support/faq-list.tsx");
const askPpp = read("../../support/ask-ppp.tsx");
const marketingLoop = read("../../marketing/stay-in-the-loop.tsx");
const checkoutStyles = read("../../checkout/styles.ts");
const addressAutocomplete = read("../../order/address-autocomplete.tsx");
const deliveryAddressForm = read("../../order/delivery-address-form.tsx");
const locationsSection = read("../../home/locations-section.tsx");
const menuRoute = read("../../../routes/menu.tsx");
const orderRoute = read("../../../routes/order.tsx");
const checkoutRoute = read("../../../routes/checkout.tsx");

describe("BMBD current-main mobile regression contracts", () => {
  it("keeps the open mobile menu above the order bar and keyboard-accessible", () => {
    expect(header).toContain('open ? "z-[75]" : "z-[60]"');
    expect(header).toContain("menuToggleRef.current?.focus()");
    expect(header).toContain('if (event.key === "Escape") setOpen(false)');
    expect(header).toContain('aria-controls="mobile-navigation"');
    expect(header).toContain('id="mobile-navigation"');
    expect(header).toContain("hidden={!open}");
    expect(header).toContain(
      't("Close menu", "Fermer le menu", "Cerrar menú")',
    );
  });

  it("keeps mobile header, footer and language controls at least 44px", () => {
    expect(header).toContain(
      'className="flex min-h-11 min-w-11 shrink-0 items-center gap-2 focus-ppp"',
    );
    expect(header).toContain(
      "flex min-h-11 min-w-0 items-center gap-1.5 border border-border",
    );
    expect(header).toContain("inline-flex h-11 items-center gap-2");
    expect(header).toContain(
      "inline-flex h-11 w-11 items-center justify-center border border-border",
    );
    expect(header).toContain(
      "flex min-h-11 h-full items-center justify-center border border-border",
    );
    expect(header).toContain("inline-flex min-h-11 items-center gap-1.5");
    expect(footer).toContain("flex min-h-11 items-center gap-2");
    expect(footer).toContain("inline-flex min-h-11 items-center text-sm");
    expect(languageSwitcher).toContain("press-tap min-h-11 border py-3");
    expect(languageSwitcher).toContain("focus-ppp min-h-11");
  });

  it("keeps core mobile overlays and route controls at least 44px", () => {
    expect(search).toContain(
      "inline-flex h-11 w-11 items-center justify-center rounded-md",
    );
    expect(locationSheet).toContain(
      "inline-flex h-11 w-11 items-center justify-center rounded-lg",
    );
    expect(orderSheet).toContain(
      "inline-flex h-11 w-11 items-center justify-center",
    );
    expect(itemSheet).toContain(
      "flex h-11 w-11 items-center justify-center border border-border",
    );
    expect(cartPanel).toContain(
      "flex h-11 w-11 items-center justify-center focus-ppp",
    );
    expect(categoriesSheet).toContain(
      "inline-flex h-11 w-11 items-center justify-center",
    );
    expect(deliverySheet).toContain(
      "inline-flex h-11 w-11 items-center justify-center",
    );
    expect(productCard).toContain(
      "z-20 flex h-11 w-11 items-center justify-center rounded-full",
    );
    expect(categoryExplorer).toContain(
      "press-tap inline-flex min-h-11 shrink-0 items-center",
    );
    expect(menuRoute).toContain(
      "inline-flex min-h-11 shrink-0 items-center whitespace-nowrap",
    );
    expect(orderRoute).toContain(
      "press-tap inline-flex min-h-11 items-center justify-center",
    );
    expect(checkoutRoute).toContain(
      "inline-flex min-h-11 items-center gap-1.5 text-xs",
    );
    expect(faqList).toContain(
      "press-tap inline-flex min-h-11 items-center border",
    );
  });

  it("keeps bottom-aligned mobile surfaces clear of the device safe area", () => {
    expect(search).toContain(
      "pb-[max(2rem,env(safe-area-inset-bottom))]",
    );
    expect(locationSheet).toContain(
      "pb-[max(1.5rem,env(safe-area-inset-bottom))]",
    );
    expect(orderSheet).toContain("pb-[env(safe-area-inset-bottom)]");
    expect(itemSheet).toContain("pb-[env(safe-area-inset-bottom)]");
    expect(cartPanel).toContain("pb-[env(safe-area-inset-bottom)]");
    expect(categoriesSheet).toContain("pb-[env(safe-area-inset-bottom)]");
    expect(deliverySheet).toContain("pb-[env(safe-area-inset-bottom)]");
    expect(checkoutRoute).toContain(
      "pb-[max(0.75rem,env(safe-area-inset-bottom))]",
    );
  });

  it("keeps public mobile text-entry controls at 16px before desktop breakpoints", () => {
    expect(orderRoute).toContain(
      "bg-transparent text-base outline-none sm:text-sm",
    );
    expect(itemSheet).toContain(
      "px-3 py-2 text-base focus-ppp sm:text-sm",
    );
    expect(faqList).toContain(
      "bg-transparent text-base outline-none sm:text-sm",
    );
    expect(askPpp).toContain(
      "bg-transparent text-base outline-none sm:text-sm",
    );
    expect(marketingLoop).toContain("px-3 py-3 text-base outline-none");
    expect(checkoutStyles).toContain("px-3 text-base outline-none");
    expect(checkoutStyles).toContain("sm:text-sm");
    expect(addressAutocomplete).toContain(
      "px-3 text-base outline-none focus-ppp sm:text-sm",
    );
    expect(deliveryAddressForm).toContain(
      "px-3 text-base outline-none focus-ppp sm:text-sm",
    );
    expect(locationsSection).toContain(
      "flex min-h-11 cursor-pointer list-none items-center",
    );
  });
});
