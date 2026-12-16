import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import {
  BMBD_LOGO_ORIGINAL,
  BMBD_LOGO_PNG,
  BMBD_LOGO_SRC,
  POPOULET_LOGO_PNG,
  POPOULET_LOGO_SRC,
  POPOULET_OG_IMAGE,
  brandLogoSrc,
  brandLogoPngSrc,
  brandOgImageSrc,
  hasLogoArtwork,
} from "@/components/brand/brand-mark";

const publicFile = (p: string) => resolve(__dirname, "../../../../public", p.replace(/^\//, ""));

describe("Logos officiels par marque", () => {
  it("associe chaque artwork à la bonne marque", () => {
    expect(hasLogoArtwork({ id: "bmbd" })).toBe(true);
    expect(brandLogoSrc({ id: "bmbd" })).toBe(BMBD_LOGO_SRC);
    expect(brandLogoSrc({ id: "popoulet" })).toBe(POPOULET_LOGO_SRC);
    expect(brandLogoPngSrc({ id: "popoulet" })).toBe(POPOULET_LOGO_PNG);
    expect(brandOgImageSrc({ id: "popoulet" })).toBe(POPOULET_OG_IMAGE);
    expect(hasLogoArtwork({ id: "popoulet" })).toBe(true);
    // 15 logos réels posés (2026-12-16); sans fichier réel = marque texte, jamais un logo IA.
    for (const id of [
      "ppp",
      "ooeuf",
      "dejeuner",
      "pipita",
      "pitalibanais",
      "mythos",
      "nutrishake",
      "ocrepe",
      "viennoise",
      "tacomontreal",
      "inntime",
      "bolon",
      "placeafrique",
    ] as const)
      expect(hasLogoArtwork({ id }), id).toBe(true);
    for (const id of ["pizzaalgerie", "pouletpoulet", "cubafood"] as const)
      expect(hasLogoArtwork({ id }), id).toBe(false);
  });

  it("a tous ses fichiers dans public/", () => {
    for (const p of [
      BMBD_LOGO_SRC,
      BMBD_LOGO_PNG,
      BMBD_LOGO_ORIGINAL,
      POPOULET_LOGO_SRC,
      POPOULET_LOGO_PNG,
      POPOULET_OG_IMAGE,
      "/favicon.png",
      "/brand/apple-touch-icon.png",
      "/brand/icon-192.png",
      "/brand/icon-512.png",
    ]) {
      expect(existsSync(publicFile(p)), p).toBe(true);
    }
  });

  it("le manifeste PWA pointe vers les icônes du logo", () => {
    const manifest = JSON.parse(readFileSync(publicFile("/manifest.webmanifest"), "utf8")) as {
      icons: { src: string; sizes: string; purpose: string }[];
    };
    for (const icon of manifest.icons)
      expect(existsSync(publicFile(icon.src)), icon.src).toBe(true);
    expect(manifest.icons.some((i) => i.purpose === "maskable" && i.sizes === "512x512")).toBe(
      true,
    );
  });
});
