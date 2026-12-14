import { describe, expect, it } from "vitest";
import { bmbdPageTitle } from "@/lib/brand/mobile-page-titles";

describe("BMBD localized mobile page titles", () => {
  it("localizes the order page in English, French and Spanish", () => {
    expect(bmbdPageTitle("/order", "en")).toBe(
      "Order online | Bin Molle & Bin Dure — Pickup & Delivery",
    );
    expect(bmbdPageTitle("/order", "fr")).toBe(
      "Commander en ligne | Bin Molle & Bin Dure — Cueillette et livraison",
    );
    expect(bmbdPageTitle("/order", "es")).toBe(
      "Pedir en línea | Bin Molle & Bin Dure — Recogida y entrega",
    );
  });

  it("localizes the checkout page in English, French and Spanish", () => {
    expect(bmbdPageTitle("/checkout", "en")).toBe(
      "Checkout | Bin Molle & Bin Dure NDG",
    );
    expect(bmbdPageTitle("/checkout", "fr")).toBe(
      "Paiement | Bin Molle & Bin Dure NDG",
    );
    expect(bmbdPageTitle("/checkout", "es")).toBe(
      "Pago | Bin Molle & Bin Dure NDG",
    );
  });

  it("normalizes trailing slashes and preserves existing home and menu titles", () => {
    expect(bmbdPageTitle("/order/", "fr")).toBe(
      "Commander en ligne | Bin Molle & Bin Dure — Cueillette et livraison",
    );
    expect(bmbdPageTitle("/", "fr")).toBe(
      "Bin Molle & Bin Dure | Gaufres et desserts à Montréal",
    );
    expect(bmbdPageTitle("/menu", "fr")).toBe(
      "Menu complet | Bin Molle & Bin Dure Montréal",
    );
    expect(bmbdPageTitle("/support", "fr")).toBeUndefined();
  });
});
