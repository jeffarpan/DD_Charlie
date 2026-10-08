import type { CSSProperties, ReactNode } from "react";
import clsx from "clsx";

type ScaleToFitProps = {
  /** Figma frame size the children are laid out at (px). */
  width: number;
  height: number;
  children: ReactNode;
  className?: string;
};

/**
 * Renders a fixed-size Figma mockup and scales it down to the available width with pure CSS (no JS, no layout shift):
 * `tan(atan2(100cqw, W))` yields the unitless ratio container-width / design-width.
 */
export function ScaleToFit({ width, height, children, className }: ScaleToFitProps) {
  const ratio = `min(1, tan(atan2(100cqw, ${width}px)))`;
  return (
    <div className={clsx("w-full [container-type:inline-size]", className)}>
      <div className="relative" style={{ height: `calc(${height}px * ${ratio})` }}>
        <div
          className="absolute top-0 left-0 origin-top-left"
          style={{ width, height, scale: ratio } as CSSProperties}
        >
          {children}
        </div>
      </div>
    </div>
  );
}
