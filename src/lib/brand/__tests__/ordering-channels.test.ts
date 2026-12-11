import { describe, expect, it } from "vitest";
import { getBrand, liveLinks, orderLinkUrl } from "@/config/brands";
import { NDG_LOCATION_ID, locationById } from "@/config/locations";
import { orderingChannelsForSelectedLocation } from "@/context/brand";

const ndg = locationById(NDG_LOCATION_ID)!;
const saintLeonard = locationById("loc-saint-leonard")!;

describe("marketplace links only use the selected kitchen", () => {
  it("does not route Mythos NDG to its active Saint-Léonard Uber Eats store", () => {
    const mythos = getBrand("mythos");
    expect(liveLinks(mythos, "ndg")).toEqual([]);
    expect(liveLinks(mythos, "st-leonard")).toHaveLength(1);

    expect(orderingChannelsForSelectedLocation(mythos, "fr", ndg)).toEqual([]);

    const saintLinks = orderingChannelsForSelectedLocation(mythos, "fr", saintLeonard);
    expect(saintLinks.map((link) => link.id)).toEqual(["uber_eats"]);
    expect(saintLinks[0]?.orderingUrl).toBe(
      orderLinkUrl(liveLinks(mythos, "st-leonard")[0]!, "fr"),
    );
  });

  it("shows OOEUF's two NDG links but never its inactive Saint-Léonard links", () => {
    const ooeuf = getBrand("ooeuf");
    const ndgLinks = orderingChannelsForSelectedLocation(ooeuf, "fr", ndg);
    expect(ndgLinks.map((link) => link.id).sort()).toEqual(["doordash", "uber_eats"]);
    expect(ndgLinks.map((link) => link.orderingUrl).sort()).toEqual(
      liveLinks(ooeuf, "ndg").map((link) => orderLinkUrl(link, "fr")).sort(),
    );
    expect(orderingChannelsForSelectedLocation(ooeuf, "fr", saintLeonard)).toEqual([]);
  });

  it("uses different live store URLs for the same platform in different kitchens", () => {
    const nutritionShake = getBrand("nutrishake");
    const ndgUber = liveLinks(nutritionShake, "ndg").find(
      (link) => link.platform === "ubereats",
    );
    const saintUber = liveLinks(nutritionShake, "st-leonard").find(
      (link) => link.platform === "ubereats",
    );
    expect(ndgUber).toBeDefined();
    expect(saintUber).toBeDefined();

    const ndgLinks = orderingChannelsForSelectedLocation(nutritionShake, "fr", ndg);
    const saintLinks = orderingChannelsForSelectedLocation(
      nutritionShake,
      "fr",
      saintLeonard,
    );
    const ndgUrl = ndgLinks.find((link) => link.id === "uber_eats")?.orderingUrl;
    const saintUrl = saintLinks.find((link) => link.id === "uber_eats")?.orderingUrl;
    expect(ndgUrl).toBe(orderLinkUrl(ndgUber!, "fr"));
    expect(saintUrl).toBe(orderLinkUrl(saintUber!, "fr"));
    expect(ndgUrl).not.toBe(saintUrl);
  });

  it("does not invent a location or fall back to another kitchen", () => {
    const mythos = getBrand("mythos");
    expect(orderingChannelsForSelectedLocation(mythos, "fr")).toEqual([]);
    expect(
      orderingChannelsForSelectedLocation(mythos, "fr", {
        ...ndg,
        id: "unknown-location",
      }),
    ).toEqual([]);

    const popoulet = getBrand("popoulet");
    expect(orderingChannelsForSelectedLocation(popoulet, "fr", ndg)).toEqual([]);
  });

  it("retains BMBD's verified per-location ordering URLs", () => {
    const bmbd = getBrand("bmbd");
    const ndgLinks = orderingChannelsForSelectedLocation(bmbd, "fr", ndg);
    const saintLinks = orderingChannelsForSelectedLocation(bmbd, "fr", saintLeonard);
    expect(ndgLinks.map((link) => link.orderingUrl)).toEqual([ndg.ordering.uberEats]);
    expect(saintLinks.map((link) => link.orderingUrl)).toEqual([
      saintLeonard.ordering.uberEats,
    ]);
    expect(ndgLinks[0]?.orderingUrl).not.toBe(saintLinks[0]?.orderingUrl);
  });
});
