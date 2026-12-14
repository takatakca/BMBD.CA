import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const header = readFileSync(new URL("../ppp-header.tsx", import.meta.url), "utf8");
const order = readFileSync(new URL("../../../routes/order.tsx", import.meta.url), "utf8");

describe("BMBD mobile navigation stacking", () => {
  it("keeps the expanded menu above the fixed mobile order bar", () => {
    expect(header).toContain('open ? "z-[75]" : "z-[60]"');
    expect(order).toContain("fixed inset-x-0 bottom-0 z-[70]");
  });
});
