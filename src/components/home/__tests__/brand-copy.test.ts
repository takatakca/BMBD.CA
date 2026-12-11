import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const orderYourWay = readFileSync(new URL("../order-your-way.tsx", import.meta.url), "utf8");
const rewards = readFileSync(new URL("../rewards.tsx", import.meta.url), "utf8");
const giftCard = readFileSync(new URL("../gift-card-block.tsx", import.meta.url), "utf8");

describe("shared homepage brand isolation", () => {
  it("gets marketplace destinations from the selected brand, never BMBD's global list", () => {
    expect(orderYourWay).toContain("useOrderingChannels(lang)");
    expect(orderYourWay).toContain("channels.length > 0");
    expect(orderYourWay).not.toContain(
      'import { orderingChannels } from "@/config/external-presence"',
    );
  });

  it("uses the current brand in order, rewards and gift-card copy", () => {
    for (const source of [orderYourWay, rewards, giftCard]) {
      expect(source).toContain("useBrand()");
      expect(source).toContain('brand.id === "bmbd" ? "BMBD" : brand.name');
    }
    expect(orderYourWay).not.toContain("Order direct with BMBD");
    expect(rewards).not.toContain("BMBD Rewards is in preparation");
    expect(giftCard).not.toContain("Give BMBD.");
    expect(giftCard).toContain("{brand.name} · Montréal");
  });
});
