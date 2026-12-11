import { describe, expect, it } from "vitest";
import { getBrand, brandPhone } from "@/config/brands";
import { pppBusiness } from "@/config/business";
import { phonePickupContact } from "@/components/menu/phone-pickup-contact";

describe("phone-only pickup offers on shared brand domains", () => {
  it("preserves BMBD NDG wording and its existing published phone link", () => {
    const contact = phonePickupContact(getBrand("bmbd"));
    expect(contact.href).toBe(pppBusiness.phone.href);
    expect(contact.display).toBe(pppBusiness.phone.display);
    expect(contact.copy.en).toBe(
      "Prices before tax. Call BMBD NDG to order and confirm pickup.",
    );
    expect(contact.copy.fr).toContain("Appelez BMBD NDG");
    expect(contact.copy.es).toContain("Llama a BMBD NDG");
  });

  it("identifies Place Afrique, never BMBD or a guessed kitchen", () => {
    const brand = getBrand("placeafrique");
    const contact = phonePickupContact(brand);
    const phone = brandPhone(brand);
    expect(contact.href).toBe(`tel:${phone.e164}`);
    expect(contact.display).toBe(phone.display);
    expect(contact.copy.fr).toContain("Appelez Place Afrique");
    expect(contact.copy.en).toContain("Call Place Afrique");
    expect(contact.copy.es).toContain("Llama a Place Afrique");
    expect(Object.values(contact.copy).join(" ")).not.toMatch(
      /BMBD|Bin Molle|Bin Dure|PPP|NDG|Saint-Léonard/i,
    );
  });

  it("uses each other franchise's identity without inventing marketplace availability", () => {
    const brand = getBrand("popoulet");
    const contact = phonePickupContact(brand);
    expect(contact.href).toBe(`tel:${brandPhone(brand).e164}`);
    expect(contact.copy.fr).toContain(brand.name);
    expect(Object.values(contact.copy).join(" ")).not.toMatch(
      /BMBD|Bin Molle|Bin Dure|Uber Eats|DoorDash|Skip/i,
    );
  });
});
