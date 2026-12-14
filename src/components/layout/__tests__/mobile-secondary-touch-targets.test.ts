import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const search = readFileSync(new URL("../../search/search-overlay.tsx", import.meta.url), "utf8");
const locationSheet = readFileSync(new URL("../location-sheet.tsx", import.meta.url), "utf8");
const itemSheet = readFileSync(new URL("../../order/item-sheet.tsx", import.meta.url), "utf8");
const menu = readFileSync(new URL("../../../routes/menu.tsx", import.meta.url), "utf8");
const checkout = readFileSync(new URL("../../../routes/checkout.tsx", import.meta.url), "utf8");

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

});
