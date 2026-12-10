import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { menuItems } from "@/data/menu";
import { cloverPhotoUrl } from "@/data/clover/overlay";

describe("BMBD menu artwork", () => {
  it("shows dedicated photos for the six verified 14-inch subs in both sizes", () => {
    const subs = ["gyros", "pepperoni", "poulet", "steak", "tacos", "vegetarienne"];
    const distinct = new Set<string>();
    for (const sub of subs) {
      const item = menuItems.find((i) => i.id === `sous-marin-${sub}-14`);
      expect(item?.cloverItemId, sub).toBeTruthy();
      const id = item!.cloverItemId!;
      distinct.add(id);
      expect(item!.image).toBe(`/menu/clover/${id}-1200.webp`);
      for (const width of [400, 1200] as const) {
        const path = cloverPhotoUrl(id, width);
        expect(path).toBe(`/menu/clover/${id}-${width}.webp`);
        const bytes = readFileSync(join(process.cwd(), "public", path!));
        expect(bytes.toString("ascii", 0, 4)).toBe("RIFF");
        expect(bytes.toString("ascii", 8, 12)).toBe("WEBP");
        expect(bytes.readUInt32LE(4) + 8).toBe(bytes.length);
      }
    }
    expect(distinct.size).toBe(subs.length);
    expect(menuItems.filter((item) => item.image).length).toBeGreaterThanOrEqual(176);
  });
});
