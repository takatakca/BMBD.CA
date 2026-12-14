import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const search = readFileSync(new URL("../../search/search-overlay.tsx", import.meta.url), "utf8");
const locationSheet = readFileSync(new URL("../location-sheet.tsx", import.meta.url), "utf8");
const itemSheet = readFileSync(new URL("../../order/item-sheet.tsx", import.meta.url), "utf8");
const menu = readFileSync(new URL("../../../routes/menu.tsx", import.meta.url), "utf8");
const checkout = readFileSync(new URL("../../../routes/checkout.tsx", import.meta.url), "utf8");
const orderSheet = readFileSync(new URL("../order-sheet.tsx", import.meta.url), "utf8");
const cartPanel = readFileSync(new URL("../../order/cart-panel.tsx", import.meta.url), "utf8");
const categoriesSheet = readFileSync(
  new URL("../../order/all-categories-sheet.tsx", import.meta.url),
  "utf8",
);
const deliverySheet = readFileSync(
  new URL("../../order/delivery-address-sheet.tsx", import.meta.url),
  "utf8",
);
const orderRoute = readFileSync(new URL("../../../routes/order.tsx", import.meta.url), "utf8");
const categoryExplorer = readFileSync(
  new URL("../../home/category-explorer.tsx", import.meta.url),
  "utf8",
);
const faqList = readFileSync(new URL("../../support/faq-list.tsx", import.meta.url), "utf8");
const locationsSection = readFileSync(
  new URL("../../home/locations-section.tsx", import.meta.url),
  "utf8",
);
const productCard = readFileSync(new URL("../../menu/product-card.tsx", import.meta.url), "utf8");
const checkoutStyles = readFileSync(
  new URL("../../checkout/styles.ts", import.meta.url),
  "utf8",
);
const addressAutocomplete = readFileSync(
  new URL("../../order/address-autocomplete.tsx", import.meta.url),
  "utf8",
);
const deliveryAddressForm = readFileSync(
  new URL("../../order/delivery-address-form.tsx", import.meta.url),
  "utf8",
);
const askPpp = readFileSync(new URL("../../support/ask-ppp.tsx", import.meta.url), "utf8");
const marketingLoop = readFileSync(
  new URL("../../marketing/stay-in-the-loop.tsx", import.meta.url),
  "utf8",
);

describe("BMBD mobile secondary touch targets", () => {
  it("keeps search controls and recent-search actions at least 44px high", () => {
    expect(search).toContain("inline-flex h-11 w-11 items-center justify-center rounded-md");
    expect(search).toContain("inline-flex h-11 w-11 shrink-0 items-center justify-center");
    expect(search).toContain("min-h-11 shrink-0 border border-border bg-card");
    expect(search).toContain("inline-flex min-h-11 items-center px-2 text-xs");
    expect(search).toContain("min-h-11 w-full rounded-lg");
  });

  it("keeps location-sheet controls and actions at least 44px high", () => {
    expect(locationSheet).toContain("inline-flex h-11 w-11 items-center justify-center rounded-lg");
    expect(locationSheet).toContain("min-h-11 rounded-lg px-5 py-2");
    expect(locationSheet).toContain("flex min-h-11 flex-1 items-center justify-center");
  });

  it("keeps item-sheet icon controls at least 44px square", () => {
    expect(itemSheet).toContain("flex h-11 w-11 items-center justify-center border border-border");
    expect(itemSheet).toContain(
      "inline-flex h-11 w-11 items-center justify-center border border-border",
    );
    expect(
      itemSheet.match(/flex h-11 w-11 items-center justify-center focus-ppp/g)?.length,
    ).toBeGreaterThanOrEqual(2);
  });

  it("keeps menu category/search and checkout text-link targets at least 44px high", () => {
    expect(menu).toContain("press-tap inline-flex min-h-11 shrink-0 items-center");
    expect(menu).toContain("inline-flex min-h-11 shrink-0 items-center whitespace-nowrap");
    expect(checkout).toContain("inline-flex min-h-11 items-center gap-1.5 text-xs");
    expect(checkout).toContain("inline-flex min-h-11 items-center text-xs uppercase");
    expect(checkout).toContain("mt-3 flex min-h-11 items-center justify-center");
  });
  it("keeps the fixed mobile checkout action bar above the device safe area", () => {
    expect(checkout).toContain(
      "pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur lg:hidden",
    );
  });
  it("keeps order, cart, category and delivery overlay controls at least 44px", () => {
    expect(orderSheet).toContain("inline-flex h-11 w-11 items-center justify-center");
    expect(orderSheet).toContain("mt-2 flex min-h-11 w-full items-center");
    expect(orderSheet).toContain("mt-3 inline-flex min-h-11 items-center underline");

    expect(cartPanel).toContain("inline-flex h-11 w-11 items-center justify-center");
    expect(cartPanel).toContain("flex h-11 w-11 items-center justify-center focus-ppp");
    expect(cartPanel).toContain("inline-flex min-h-11 items-center gap-1.5 px-2");
    expect(cartPanel).toContain("flex min-h-11 items-center justify-center border border-border");
    expect(cartPanel).toContain("mt-3 min-h-11 w-full");

    expect(itemSheet).toContain("flex min-h-11 w-full items-center gap-3 px-3 py-2.5");
    expect(itemSheet).toContain("press-tap flex min-h-11 w-full items-center justify-center");

    expect(categoriesSheet).toContain("inline-flex h-11 w-11 items-center justify-center");
    expect(deliverySheet).toContain("inline-flex h-11 w-11 items-center justify-center");
  });

  it("keeps order search, home categories, FAQ filters and map disclosure at least 44px", () => {
    expect(orderRoute).toContain(
      "press-tap inline-flex min-h-11 items-center justify-center",
    );
    expect(orderRoute).toContain(
      "inline-flex h-11 w-11 items-center justify-center focus-ppp",
    );
    expect(categoryExplorer).toContain("inline-flex min-h-11 shrink-0 items-center");
    expect(categoryExplorer).toContain(
      "press-tap inline-flex min-h-11 shrink-0 items-center",
    );
    expect(faqList).toContain(
      "flex min-h-11 items-center gap-2 border border-border",
    );
    expect(faqList).toContain("press-tap inline-flex min-h-11 items-center border");
    expect(locationsSection).toContain(
      "flex min-h-11 cursor-pointer list-none items-center",
    );
  });
  it("keeps product favourite and mobile text-entry controls iOS-friendly", () => {
    expect(productCard).toContain(
      "z-20 flex h-11 w-11 items-center justify-center rounded-full",
    );
    expect(checkoutStyles).toContain("px-3 text-base outline-none");
    expect(checkoutStyles).toContain("sm:text-sm");
    expect(addressAutocomplete).toContain(
      "px-3 text-base outline-none focus-ppp sm:text-sm",
    );
    expect(deliveryAddressForm).toContain(
      "px-3 text-base outline-none focus-ppp sm:text-sm",
    );
    expect(itemSheet).toContain("px-3 py-2 text-base focus-ppp sm:text-sm");
    expect(orderRoute).toContain(
      "bg-transparent text-base outline-none sm:text-sm",
    );
    expect(faqList).toContain(
      "bg-transparent text-base outline-none sm:text-sm",
    );
    expect(askPpp).toContain(
      "bg-transparent text-base outline-none sm:text-sm",
    );
    expect(marketingLoop).toContain("px-3 py-3 text-base outline-none");
  });
  it("keeps bottom-aligned mobile overlays clear of the device safe area", () => {
    expect(locationSheet).toContain(
      "pb-[max(1.5rem,env(safe-area-inset-bottom))]",
    );
    expect(search).toContain(
      "pb-[max(2rem,env(safe-area-inset-bottom))]",
    );
    expect(itemSheet).toContain("pb-[env(safe-area-inset-bottom)]");
    expect(cartPanel).toContain("pb-[env(safe-area-inset-bottom)]");
    expect(orderSheet).toContain("pb-[env(safe-area-inset-bottom)]");
    expect(categoriesSheet).toContain(
      "pb-[env(safe-area-inset-bottom)]",
    );
    expect(deliverySheet).toContain("pb-[env(safe-area-inset-bottom)]");
  });
});
