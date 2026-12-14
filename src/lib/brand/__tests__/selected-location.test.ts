import { describe, expect, it } from "vitest";
import { getBrand } from "@/config/brands";
import { NDG_LOCATION_ID, SAINT_LEONARD_LOCATION_ID } from "@/config/locations";
import {
  brandCanViewLocation,
  brandKitchenOptions,
  locationsForBrand,
  selectedBrandLocationId,
} from "@/lib/brand/selected-location";
import { canUseIntegratedCart } from "@/lib/brand/checkout-availability";

describe("franchise kitchen selector", () => {
  it("offers only kitchens declared for the selected brand, without BMBD store facts", () => {
    const placeAfrique = getBrand("placeafrique");
    const options = brandKitchenOptions(placeAfrique);

    expect(options).toEqual([
      {
        kitchen: "ndg",
        locationId: NDG_LOCATION_ID,
        labelEn: "NDG",
        labelFr: "NDG",
      },
      {
        kitchen: "st-leonard",
        locationId: SAINT_LEONARD_LOCATION_ID,
        labelEn: "Saint-Léonard",
        labelFr: "Saint-Léonard",
      },
    ]);
    expect(JSON.stringify(options)).not.toMatch(/address|postalCode|phone|hours|BMBD/i);
  });

  it("defaults a single-kitchen franchise to its declared kitchen, not persisted BMBD NDG", () => {
    const poPoulet = getBrand("popoulet");
    expect(brandKitchenOptions(poPoulet).map((option) => option.kitchen)).toEqual(["st-leonard"]);
    expect(selectedBrandLocationId(poPoulet, NDG_LOCATION_ID)).toBe(SAINT_LEONARD_LOCATION_ID);
  });

  it("filters public homepage locations to only this brand's approved kitchens", () => {
    const poPoulet = getBrand("popoulet");
    const locations = [
      { id: NDG_LOCATION_ID, neighborhood: "Notre-Dame-de-Grâce" },
      { id: SAINT_LEONARD_LOCATION_ID, neighborhood: "Saint-Léonard" },
    ];
    expect(locationsForBrand(poPoulet, locations)).toEqual([locations[1]]);
    expect(locationsForBrand(getBrand("bmbd"), locations)).toEqual(locations);
  });

  it("fails closed when a brand declares no public kitchen", () => {
    expect(brandCanViewLocation(getBrand("dejeuner"), SAINT_LEONARD_LOCATION_ID)).toBe(false);
  });

  it("allows only the Saint-Léonard detail route for Po Poulet", () => {
    const poPoulet = getBrand("popoulet");
    expect(brandCanViewLocation(poPoulet, SAINT_LEONARD_LOCATION_ID)).toBe(true);
    expect(brandCanViewLocation(poPoulet, NDG_LOCATION_ID)).toBe(false);
    expect(brandCanViewLocation(poPoulet, "unregistered-location")).toBe(false);
    expect(brandCanViewLocation(getBrand("bmbd"), NDG_LOCATION_ID)).toBe(true);
  });

  it("only enables the shared Clover cart for a declared NDG kitchen while NDG is selected", () => {
    expect(canUseIntegratedCart("bmbd", NDG_LOCATION_ID)).toBe(true);
    expect(canUseIntegratedCart("bmbd", SAINT_LEONARD_LOCATION_ID)).toBe(false);
    expect(canUseIntegratedCart("popoulet", SAINT_LEONARD_LOCATION_ID)).toBe(false);
    expect(canUseIntegratedCart("popoulet", NDG_LOCATION_ID)).toBe(false);
    expect(canUseIntegratedCart("placeafrique", NDG_LOCATION_ID)).toBe(true);
    // A stale persisted NDG value on a single-kitchen Po Poulet domain must resolve
    // to its declared Saint-Léonard kitchen, never to the shared NDG cart.
    expect(canUseIntegratedCart("popoulet", "stale-location-id")).toBe(false);
    // Multi-kitchen brands can use the cart only when NDG is the resolved selection.
    expect(canUseIntegratedCart("mythos", NDG_LOCATION_ID)).toBe(true);
    expect(canUseIntegratedCart("mythos", SAINT_LEONARD_LOCATION_ID)).toBe(false);
  });

  it("preserves a valid selected kitchen for a multi-kitchen franchise", () => {
    const mythos = getBrand("mythos");
    expect(selectedBrandLocationId(mythos, SAINT_LEONARD_LOCATION_ID)).toBe(
      SAINT_LEONARD_LOCATION_ID,
    );
    expect(selectedBrandLocationId(mythos, NDG_LOCATION_ID)).toBe(NDG_LOCATION_ID);
  });

  it("fails back to the first declared kitchen when the stored location is unknown", () => {
    const placeAfrique = getBrand("placeafrique");
    expect(selectedBrandLocationId(placeAfrique, "stale-location-id")).toBe(NDG_LOCATION_ID);
  });

  it("does not rewrite BMBD's own selected location", () => {
    const bmbd = getBrand("bmbd");
    expect(selectedBrandLocationId(bmbd, SAINT_LEONARD_LOCATION_ID)).toBe(
      SAINT_LEONARD_LOCATION_ID,
    );
  });
});
