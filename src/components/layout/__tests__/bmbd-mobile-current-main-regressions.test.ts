import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const read = (path: string) => readFileSync(new URL(path, import.meta.url), "utf8");
const expectFragments = (source: string, fragments: string[]) => {
  for (const fragment of fragments) expect(source).toContain(fragment);
};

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
    expectFragments(header, [
      'open ? "z-[75]" : "z-[60]"',
      "menuToggleRef.current?.focus()",
      'if (event.key === "Escape") setOpen(false)',
      'aria-controls="mobile-navigation"',
      'id="mobile-navigation"',
      "hidden={!open}",
      't("Close menu", "Fermer le menu", "Cerrar menú")',
    ]);
  });

  it("keeps mobile header, footer and language controls at least 44px", () => {
    expectFragments(header, [
      'className="flex min-h-11 min-w-11 shrink-0 items-center gap-2 focus-ppp"',
      "flex min-h-11 min-w-0 items-center gap-1.5 border border-border",
      "inline-flex h-11 items-center gap-2",
      "inline-flex h-11 w-11 items-center justify-center border border-border",
      "flex min-h-11 h-full items-center justify-center border border-border",
      "inline-flex min-h-11 items-center gap-1.5",
    ]);
    expectFragments(footer, [
      "flex min-h-11 items-center gap-2",
      "inline-flex min-h-11 items-center text-sm",
    ]);
    expectFragments(languageSwitcher, [
      "press-tap min-h-11 border py-3",
      "focus-ppp min-h-11",
    ]);
  });

  it("keeps core mobile overlays and route controls at least 44px", () => {
    expectFragments(search, ["inline-flex h-11 w-11 items-center justify-center rounded-md"]);
    expectFragments(locationSheet, ["inline-flex h-11 w-11 items-center justify-center rounded-lg"]);
    expectFragments(orderSheet, ["inline-flex h-11 w-11 items-center justify-center"]);
    expectFragments(itemSheet, ["flex h-11 w-11 items-center justify-center border border-border"]);
    expectFragments(cartPanel, ["flex h-11 w-11 items-center justify-center focus-ppp"]);
    expectFragments(categoriesSheet, ["inline-flex h-11 w-11 items-center justify-center"]);
    expectFragments(deliverySheet, ["inline-flex h-11 w-11 items-center justify-center"]);
    expectFragments(productCard, ["z-20 flex h-11 w-11 items-center justify-center rounded-full"]);
    expectFragments(categoryExplorer, ["press-tap inline-flex min-h-11 shrink-0 items-center"]);
    expectFragments(menuRoute, ["inline-flex min-h-11 shrink-0 items-center whitespace-nowrap"]);
    expectFragments(orderRoute, ["press-tap inline-flex min-h-11 items-center justify-center"]);
    expectFragments(checkoutRoute, ["inline-flex min-h-11 items-center gap-1.5 text-xs"]);
    expectFragments(faqList, ["press-tap inline-flex min-h-11 items-center border"]);
  });

  it("keeps bottom-aligned mobile surfaces clear of the device safe area", () => {
    expectFragments(search, ["pb-[max(2rem,env(safe-area-inset-bottom))]"]);
    expectFragments(locationSheet, ["pb-[max(1.5rem,env(safe-area-inset-bottom))]"]);
    for (const source of [orderSheet, itemSheet, cartPanel, categoriesSheet, deliverySheet]) {
      expect(source).toContain("pb-[env(safe-area-inset-bottom)]");
    }
    expectFragments(checkoutRoute, ["pb-[max(0.75rem,env(safe-area-inset-bottom))]"]);
  });

  it("keeps public mobile text-entry controls at 16px before desktop breakpoints", () => {
    expectFragments(orderRoute, ["bg-transparent text-base outline-none sm:text-sm"]);
    expectFragments(itemSheet, ["px-3 py-2 text-base focus-ppp sm:text-sm"]);
    expectFragments(faqList, ["bg-transparent text-base outline-none sm:text-sm"]);
    expectFragments(askPpp, ["bg-transparent text-base outline-none sm:text-sm"]);
    expectFragments(marketingLoop, ["px-3 py-3 text-base outline-none"]);
    expectFragments(checkoutStyles, ["px-3 text-base outline-none", "sm:text-sm"]);
    expectFragments(addressAutocomplete, ["px-3 text-base outline-none focus-ppp sm:text-sm"]);
    expectFragments(deliveryAddressForm, ["px-3 text-base outline-none focus-ppp sm:text-sm"]);
    expectFragments(locationsSection, ["flex min-h-11 cursor-pointer list-none items-center"]);
  });
});
