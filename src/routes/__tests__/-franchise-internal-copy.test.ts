import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const source = (name: string) => readFileSync(new URL(name, import.meta.url), "utf8");
const about = source("../about.tsx");
const help = source("../help.tsx");
const faq = source("../faq.tsx");
const support = source("../support.index.tsx");
const contact = source("../contact.tsx");
const orderSheet = source("../../components/layout/order-sheet.tsx");
const locationStrip = source("../../components/home/location-strip.tsx");
const offers = source("../offers.tsx");
const menu = source("../menu.tsx");
const hero = source("../../components/home/hero.tsx");
const offersGrid = source("../../components/home/offers-grid.tsx");
const checkout = source("../checkout.tsx");
const orderYourWay = source("../../components/home/order-your-way.tsx");
const appPreview = source("../../components/home/app-preview.tsx");
const needHelp = source("../../components/home/need-help.tsx");
const dealBanner = source("../../components/marketing/deal-banner.tsx");
const promoTicker = source("../../components/marketing/promo-ticker.tsx");
const track = source("../track.tsx");
const supportOrder = source("../support.order.tsx");
const account = source("../account.tsx");
const aroundWeb = source("../around-the-web.tsx");
const orderRoute = source("../order.tsx");
const menuPage = source("../menu.tsx");
const itemSheet = source("../../components/order/item-sheet.tsx");
const productCard = source("../../components/menu/product-card.tsx");
const pppStore = source("../../context/ppp-store.tsx");
const checkoutRoute = source("../checkout.tsx");
const orderFunctions = source("../../lib/orders/orders.functions.ts");
const mostOrdered = source("../../components/home/most-ordered.tsx");
const categoryExplorer = source("../../components/home/category-explorer.tsx");
const homeIndex = source("../index.tsx");
const franchiseShell = source("../../components/franchise/franchise-shell.tsx");
const brandStore = source("../../components/franchise/brand-store.tsx");

describe("franchise internal pages do not claim BMBD-specific facts", () => {
  it("uses the resolved brand for about SEO, schema and franchise description", () => {
    expect(about).toContain("const brand = currentBrand()");
    expect(about).toContain("const brand = useBrand()");
    expect(about).toContain("name: brand.name, url: brandOrigin(brand)");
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

  it("does not expose the BMBD support router on a franchise domain", () => {
    expect(support).toContain("const brand = currentBrand()");
    expect(support).toContain("const brand = useBrand()");
    expect(support).toContain('if (brand.id !== "bmbd")');
    expect(support).toContain("const phone = brandPhone(brand)");
    expect(support).toContain("Support messages and order history are not connected");
    expect(support).toContain("<SupportRouter />");
  });

  it("keeps the BMBD corporate address and callback form off franchise contact pages", () => {
    expect(contact).toContain("const brand = currentBrand()");
    expect(contact).toContain("const brand = useBrand()");
    expect(contact).toContain('if (brand.id !== "bmbd")');
    expect(contact).toContain("Other contact addresses, social accounts and forms");
    expect(contact).toContain("pppBusiness.email");
  });

  it("filters homepage location cards through the approved brand kitchen list", () => {
    expect(locationStrip).toContain("locationsForBrand(brand, restaurantLocations)");
    expect(locationStrip).toContain("visibleLocations.map((loc, i)");
  });

  it("keeps BMBD-only phone offers and discounts off franchise pages", () => {
    expect(menu).toContain('brand.id === "bmbd" ? getPhonePickupOffers(locationId) : []');
    expect(offers).toContain('brand.id === "bmbd" ? getPhonePickupOffers(locationId) : []');
    expect(offers).toContain('brand.id === "bmbd" ? getDiscountedItems(locationId) : []');
    expect(hero).toContain(
      'brand.id === "bmbd" ? getDiscountedItems(locationId, 1)[0] : undefined',
    );
    expect(offersGrid).toContain('brand.id === "bmbd" ? getDiscountedItems(locationId) : []');
  });

  it("uses the selected brand kitchen and phone in shared homepage sections", () => {
    expect(orderYourWay).toContain('brand.id === "bmbd"');
    expect(orderYourWay).toContain("See the verified pickup and delivery options");
    expect(orderYourWay).not.toContain("NDG kitchen on Somerled");
    expect(appPreview).toContain("useSelectedBrandKitchenLocation");
    expect(appPreview).toContain("{selected.neighborhood}");
    expect(needHelp).toContain("const phone = brandPhone(brand)");
    expect(needHelp).toContain("tel:${phone.e164}");
  });

  it("keeps the BMBD discount ticker and campaign banner on BMBD only", () => {
    expect(dealBanner).toContain('brand.id === "bmbd" ? getDiscountedItems(locationId, 3) : []');
    expect(promoTicker).toContain('brand.id === "bmbd" ? getDiscountedItems(locationId, 6) : []');
  });

  it("keeps order tracking and support lookup isolated from BMBD franchises", () => {
    expect(track).toContain('if (brand.id !== "bmbd")');
    expect(track).toContain("brandPhoneNumber.e164");
    expect(track).not.toContain("Track your BMBD order");
    expect(supportOrder).toContain('if (brand.id !== "bmbd")');
    expect(supportOrder).toContain("brandPhoneNumber.e164");
  });

  it("does not reuse BMBD listings or account metadata on franchise routes", () => {
    expect(account).toContain("const brand = currentBrand()");
    expect(account).toContain("`My ${brand.name} Account`");
    expect(aroundWeb).toContain('if (brand.id !== "bmbd")');
    expect(aroundWeb).not.toContain("No BMBD listings are reused here.");
  });

  it("uses the resolved brand in offers and checkout metadata", () => {
    expect(offers).toContain("const brand = currentBrand()");
    expect(offers).toContain("${brand.name}");
    expect(checkout).toContain("const brand = currentBrand()");
    expect(checkout).toContain("${brand.name}");
  });

  it("keeps the shared cart limited to an approved NDG kitchen", () => {
    expect(orderSheet).toContain(
      "canUseIntegratedCart(brand.id, selected.id) && selected.ordering.direct",
    );
    expect(orderSheet).toContain(
      "Online checkout is not available for ${brand.name} at ${selected.neighborhood}.",
    );
    expect(orderSheet).toContain("orderingChannels.length > 0");
    expect(orderSheet).toContain('startOrder({ locationId, mode, channel: "direct" })');
    expect(orderRoute).toContain("if (!canUseCart)");
    expect(orderRoute).toContain("verifiedOrderingChannels.map((channel)");
    expect(orderRoute).toContain("brandPhoneNumber.e164");
    expect(orderFunctions).toContain("canUseIntegratedCart(currentBrandId(), data.locationId)");
    expect(pppStore).toContain("canUseIntegratedCart(currentBrandId(), state.selectedLocationId)");
    expect(orderYourWay).toContain("Available order options for ${brandLabel}");
  });

  it("removes the shared add-to-cart affordances outside an enabled NDG kitchen", () => {
    expect(menuPage).toContain("viewOnly={!canUseCart}");
    expect(menuPage).toContain("canUseIntegratedCart(brand.id, selectedKitchen.id)");
    expect(menuPage).toContain("{canUseCart && <CartPanel />}");
    expect(mostOrdered).toContain("viewOnly={!canUseCart}");
    expect(mostOrdered).toContain("orderAlternative ? { orderAlternative } : {}");
    expect(categoryExplorer).toContain("viewOnly={!canUseCart}");
    expect(categoryExplorer).toContain("orderAlternative ? { orderAlternative } : {}");
    expect(homeIndex).toContain("{canUseCart && <CartPanel />}");
    expect(franchiseShell).toContain("{canUseCart && <CartPanel />}");
    expect(brandStore).toContain("{canUseCart && <CartBar />}");
    expect(brandStore).toContain("const selectedStore = useSelectedRestaurantLocation()");
    expect(brandStore).toContain("canUseIntegratedCart(site.id, selectedStore.id)");
  });
});
