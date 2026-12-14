import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const header = readFileSync(new URL("../ppp-header.tsx", import.meta.url), "utf8");

describe("BMBD mobile menu touch targets", () => {
  it("gives external ordering-channel links a 44px minimum target", () => {
    expect(header).toContain(
      'className="flex min-h-11 h-full items-center justify-center border border-border p-2 focus-ppp"',
    );
  });

  it("gives social links a 44px minimum target", () => {
    expect(header).toContain(
      'className="inline-flex min-h-11 items-center gap-1.5 border border-border px-3 py-2 text-[0.6rem] font-bold uppercase tracking-widest text-muted-foreground focus-ppp"',
    );
  });
});
