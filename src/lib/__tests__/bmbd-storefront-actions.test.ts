import { describe, expect, it } from "vitest";
import { locationBySlug } from "@/config/locations";
import { storefrontActions } from "@/lib/storefront-actions";

describe("BMBD cart and mobile order destinations", () => {
  const ndg = locationBySlug("ndg")!;
  const sl = locationBySlug("saint-leonard")!;

  it("keeps each restaurant's own Uber Eats store and only offers the integrated cart at NDG", () => {
    const north = storefrontActions(sl);
    const west = storefrontActions(ndg);
    expect(west.direct).toBe(true);
    expect(north.direct).toBe(false);
    expect(west.marketplaces.find((m) => m.id === "ubereats")?.href).toContain(
      "PKSawftMVi2wZgOJh18k6w",
    );
    expect(north.marketplaces.find((m) => m.id === "ubereats")?.href).toContain(
      "dlawVUjRX0ampyoNI2aMCw",
    );
    expect(north.marketplaces.some((m) => m.href === ndg.ordering.uberEats)).toBe(false);
  });

  it("does not invent a fallback store or open checkout for a closed restaurant", () => {
    const noLinks = {
      ...sl,
      ordering: { ...sl.ordering, uberEats: null, doorDash: null, skip: null },
    };
    expect(storefrontActions(noLinks).marketplaces).toEqual([]);
    expect(storefrontActions({ ...ndg, lifecycleStatus: "closed" }).direct).toBe(false);
  });
});
