import type { CSSProperties } from "react";
import clsx from "clsx";

type SvgMaskProps = {
  /** Single-colour SVG in /public used as an alpha mask; painted with the current text colour. */
  src: string;
  /** SVG width / height — keeps the asset's own ratio, size is set with CSS on `className`. */
  ratio: number;
  label?: string;
  className?: string;
};

export function SvgMask({ src, ratio, label, className }: SvgMaskProps) {
  const style: CSSProperties = {
    aspectRatio: ratio,
    WebkitMask: `url(${src}) center / contain no-repeat`,
    mask: `url(${src}) center / contain no-repeat`,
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
export const BRAND_OS = { src: "/svg/brand-os.svg", ratio: 547.455 / 97.348 } as const;
