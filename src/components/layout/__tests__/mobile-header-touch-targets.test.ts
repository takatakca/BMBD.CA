import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const header = readFileSync(new URL("../ppp-header.tsx", import.meta.url), "utf8");

describe("BMBD mobile header touch targets", () => {
  it("keeps logo, location, search and menu controls at least 44px on mobile", () => {
    expect(header).toContain(
      'className="flex min-h-11 min-w-11 shrink-0 items-center gap-2 focus-ppp"',
    );
    expect(header).toContain(
      'className="flex min-h-11 min-w-0 items-center gap-1.5 border border-border px-2 py-1.5 text-left lg:hidden focus-ppp"',
    );
    expect(header).toContain(
      'className="inline-flex h-11 items-center gap-2 border border-border px-2.5 text-sm text-muted-foreground transition-colors hover:text-foreground focus-ppp lg:h-10 lg:px-3"',
    );
    expect(header).toContain(
      'className="inline-flex h-11 w-11 items-center justify-center border border-border focus-ppp lg:hidden"',
    );
  });
});
