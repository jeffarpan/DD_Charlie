import type { ReactNode } from "react";
import clsx from "clsx";
import { SvgMask, LOGO_ICON, LOGO_WORDMARK } from "@/components/ui/SvgMask";
import { StaggerReveal } from "@/components/motion/StaggerReveal";

/**
 * Figma Logo sub-sections are split by 1px rules (currentColor @ 40%) that bleed from the divider to the
 * viewport edge, plus a vertical rule 28px inside the content's right edge (x1324) down to the section end.
 */
export function RuleGroup({ children }: { children: ReactNode }) {
  return (
    <div className="relative xl:pr-[52px]">
      <span aria-hidden className="absolute top-0 right-[28px] -bottom-[120px] hidden w-px bg-current opacity-40 xl:block" />
      {children}
    </div>
  );
}

export function RuleBlock({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <StaggerReveal className={clsx("relative mt-12 pt-12 lg:mt-[50px] lg:pt-[50px]", className)}>
      <span aria-hidden className="bleed-rule absolute top-0 -right-gutter -left-gutter h-px bg-current opacity-40 lg:-left-[48px]" />
      {children}
    </StaggerReveal>
  );
}

/** DM Serif 32 / 0.89 in Orange (Clear Space, Color Options, …). */
export function SubTitle({ children, className }: { children: ReactNode; className?: string }) {
  return <h3 className={clsx("font-serif text-[clamp(26px,2.22vw,32px)] leading-[0.89] text-orange", className)}>{children}</h3>;
}

/** DM Serif 20 / 0.89 label (Desktop (Header Placement), Do's items). */
export function SmallTitle({ children, className }: { children: ReactNode; className?: string }) {
  return <h4 className={clsx("font-serif text-[20px] leading-[0.89]", className)}>{children}</h4>;
}

/** Figma "Group 3/4" dimension arrow: 1px line with a 3.4px head at each end. */
export function Measure({ length, vertical, className }: { length: number; vertical?: boolean; className?: string }) {
  const head = "absolute top-1/2 size-0 -translate-y-1/2 border-y-[2px] border-y-transparent";
  return (
    <span
      aria-hidden
      className={clsx("relative block h-[4.53px]", vertical && "origin-top-left rotate-90", className)}
      style={{ width: length }}
    >
      <span className="absolute inset-x-[1px] top-1/2 h-px -translate-y-1/2 bg-current" />
      <span className={clsx(head, "left-0 border-r-[3.4px] border-r-current")} />
      <span className={clsx(head, "right-0 border-l-[3.4px] border-l-current")} />
    </span>
  );
}

type GuideFrameProps = { width: number; height: number; band: [number, number]; className?: string };

/** Clear-space frame: faint box + 4 bands (Black 10%) + corner squares (guide grey 20%), ink/60 strokes. */
export function GuideFrame({ width, height, band: [bx, by], className }: GuideFrameProps) {
  const cell = "absolute border border-ink/60";
  return (
    <div aria-hidden className={clsx("absolute", className)} style={{ width, height }}>
      <span className={clsx(cell, "inset-0 bg-white/5")} />
      <span className={clsx(cell, "inset-y-0 left-0 bg-black/10")} style={{ width: bx }} />
      <span className={clsx(cell, "inset-y-0 right-0 bg-black/10")} style={{ width: bx }} />
      <span className={clsx(cell, "inset-x-0 top-0 bg-black/10")} style={{ height: by }} />
      <span className={clsx(cell, "inset-x-0 bottom-0 bg-black/10")} style={{ height: by }} />
      {(["top-0 left-0", "top-0 right-0", "bottom-0 left-0", "bottom-0 right-0"] as const).map((pos) => (
        <span key={pos} className={clsx(cell, pos, "bg-guide/20")} style={{ width: bx, height: by }} />
      ))}
    </div>
  );
}

/** Deer icon in a square box, sized like the Figma PNG (98.2% wide, centred). */
export function IconMark({ className, label }: { className?: string; label?: string }) {
  return (
    <span className={clsx("flex aspect-square items-center justify-center", className)}>
      <SvgMask {...LOGO_ICON} label={label} className="w-[98.2%]" />
    </span>
  );
}

export function WordmarkMark({ className, label }: { className?: string; label?: string }) {
  return <SvgMask {...LOGO_WORDMARK} label={label} className={className} />;
}

/** Bold-phrase lead used by the Color Options blocks. */
export function ColorsLead({ copy }: { copy: { before: string; bold: string; after: string; rest: string } }) {
  return (
    <p data-reveal className="text-body">
      {copy.before}
      <strong className="font-bold">{copy.bold}</strong>
      {copy.after}
      <br />
      {copy.rest}
    </p>
  );
}
