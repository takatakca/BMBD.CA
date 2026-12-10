import { useBrand } from "@/context/brand";
import { BMBD_LOGO_SRC, brandMarkSvg, hasLogoArtwork } from "@/components/brand/brand-mark";

/**
 * The brand mark of the site being visited. Bin Molle & Bin Dure shows its official logo (BMBD_LOGO_SRC, see
 * brand-mark.ts); the other franchise brands picked by the domain (src/config/brands.ts) show their text-logo mark.
 */

export type PPPLogoVariant = "header" | "footer" | "appIcon" | "promo" | "account";

const MARK_BOX: Record<PPPLogoVariant, string> = {
  header: "h-9 w-9 sm:h-10 sm:w-10",
  footer: "h-12 w-12",
  appIcon: "h-8 w-8",
  promo: "h-24 w-24 sm:h-32 sm:w-32",
  account: "h-14 w-14",
};

export function PPPLogo({
  variant = "header",
  className = "",
  withWordmark = false,
}: {
  variant?: PPPLogoVariant;
  className?: string;
  withWordmark?: boolean;
}) {
  const brand = useBrand();
  // Logo officiel BMBD (Drive « TAKATAK — Logos et images officiels / Logos », voir BLOCKERS.md).
  return (
    <span className="flex items-center gap-2">
      {hasLogoArtwork(brand) ? (
        <img
          src={BMBD_LOGO_SRC}
          alt={brand.name}
          width={256}
          height={256}
          loading={variant === "header" ? "eager" : "lazy"}
          decoding="async"
          className={`${MARK_BOX[variant]} object-contain ${className}`}
        />
      ) : (
        <span
          className={`block shrink-0 [&>svg]:h-full [&>svg]:w-full ${MARK_BOX[variant]} ${className}`}
          // Built from the brand config only (no user input).
          dangerouslySetInnerHTML={{ __html: brandMarkSvg(brand) }}
        />
      )}
      {withWordmark && (
        <span className="font-display text-lg uppercase leading-none tracking-wide">
          {brand.name}
        </span>
      )}
    </span>
  );
}
