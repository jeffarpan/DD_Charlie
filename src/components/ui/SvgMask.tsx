import type { CSSProperties } from "react";
import clsx from "clsx";

type SvgMaskProps = {
  /** Single-colour SVG in /public used as an alpha mask; painted with the current text colour. */
  src: string;
  /** SVG width / height — keeps the asset's own ratio, size is set with CSS on `className`. */
  ratio: number;
  label?: string;
  className?: string;
  /** `fill` stretches the mask to the box (Our Logo "Do not stretch" example). */
  fit?: "contain" | "fill";
};

export function SvgMask({ src, ratio, label, className, fit = "contain" }: SvgMaskProps) {
  const size = fit === "fill" ? "100% 100%" : "contain";
  const style: CSSProperties = {
    aspectRatio: fit === "fill" ? undefined : ratio,
    WebkitMask: `url(${src}) center / ${size} no-repeat`,
    mask: `url(${src}) center / ${size} no-repeat`,
  };
  return (
    <span
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={clsx("block bg-current", className)}
      style={style}
    />
  );
}

export const LOGO_WORDMARK = { src: "/svg/logo-wordmark.svg", ratio: 358.66 / 70.83 } as const;
export const LOGO_ICON = { src: "/svg/logo-icon.svg", ratio: 80.05 / 70.87 } as const;
export const LOGO_TEXT = { src: "/svg/logo-text.svg", ratio: 267.41 / 37.66 } as const;
export const BRAND_OS = { src: "/svg/brand-os.svg", ratio: 547.455 / 97.348 } as const;
