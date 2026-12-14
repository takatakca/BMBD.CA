import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const footer = readFileSync(new URL("../ppp-footer.tsx", import.meta.url), "utf8");
const languageSwitcher = readFileSync(
  new URL("../../i18n/language-switcher.tsx", import.meta.url),
  "utf8",
);

describe("BMBD mobile footer touch targets", () => {
  it("gives footer navigation, phone and social links 44px minimum targets", () => {
    expect(
      footer.match(/inline-flex min-h-11 items-center text-sm/g)?.length,
    ).toBeGreaterThanOrEqual(5);
    expect(footer).toContain("flex min-h-11 items-center gap-2");
    expect(footer).toContain("inline-flex min-h-11 items-center gap-1.5");
  });

  it("keeps language controls at least 24px and menu language buttons at 44px", () => {
    expect(languageSwitcher).toContain("press-tap min-h-11 border py-3");
    expect(languageSwitcher).toContain("focus-ppp min-h-11");
  });
});
