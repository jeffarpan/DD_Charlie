import Image from "next/image";
import type { ReactNode } from "react";
import clsx from "clsx";
import { ShellSection } from "@/components/layout/InnerPageShell";
import { StaggerReveal } from "@/components/motion/StaggerReveal";
import { graphicElements, iconography, visualSections } from "@/content/visual-style";
import { SectionIntro } from "./SectionIntro";

const GAP = "gap-[clamp(12px,1.75vw,25px)]";

/** Figma Iconography 40000535:3027: hairline 55px under the copy (divider → edge), 16 icons in 40px boxes, gap 8. */
export function Iconography() {
  const s = visualSections[1];
  return (
    <ShellSection id={s.id} theme={s.theme}>
      <SectionIntro title={iconography.title} kicker={iconography.kicker} body={iconography.body} />
      <div className="relative mt-[55px] pt-[45px]">
        <span aria-hidden className="bleed-rule absolute top-0 -right-gutter -left-gutter h-px bg-current opacity-40 lg:-left-[48px]" />
        <StaggerReveal badgeStagger={0.04}>
          <ul data-reveal className="flex flex-wrap gap-xs">
            {iconography.icons.map((icon) => (
              <li key={icon.src} className="icon-badge flex size-10 items-center justify-center rounded-media">
                <Image src={icon.src} alt={icon.label} width={icon.size} height={icon.size} />
              </li>
            ))}
          </ul>
        </StaggerReveal>
      </div>
    </ShellSection>
  );
}

/** White panel with Light-stroke border, radius 24, 32/28 padding, SemiBold 18 title (Figma "Brush Blobs"). */
function Panel({ title, gap, className, children }: { title: string; gap: string; className?: string; children: ReactNode }) {
  return (
    <div data-reveal className={clsx("flex flex-col overflow-hidden rounded-tile border border-light-stroke bg-white px-5 py-7 text-ink sm:px-8", gap, className)}>
      <h3 className="text-body font-semibold">{title}</h3>
      {children}
    </div>
  );
}

/** Figma Graphic Elements & Shapes 40000535:3055: Brush Blobs (5 × 153×150), then Line Art & Quote Mark | Accents. */
export function GraphicElements() {
  const s = visualSections[2];
  const { blobs, lineArt, accents } = graphicElements;
  return (
    <ShellSection id={s.id} theme={s.theme}>
      <SectionIntro title={graphicElements.title} kicker={graphicElements.kicker} body={graphicElements.body} />
      <StaggerReveal className={clsx("mt-12 flex flex-col lg:mt-[100px]", GAP)} badgeStagger={0.08}>
        <Panel title={blobs.title} gap="gap-6">
          <ul aria-hidden className="grid grid-cols-3 gap-x-[9px] gap-y-4 sm:grid-cols-5">
            {blobs.items.map((src) => (
              <li key={src} className="icon-badge flex aspect-[153/150] items-center justify-center">
                <Image src={src} alt="" width={214} height={213} className="h-auto w-[70%] -rotate-[43.48deg]" />
              </li>
            ))}
          </ul>
        </Panel>
        <div className={clsx("flex flex-col md:flex-row", GAP)}>
          <Panel title={lineArt.title} gap="gap-12" className="flex-1">
            <div aria-hidden className="flex flex-wrap items-center gap-x-[clamp(24px,4.1vw,59px)] gap-y-7">
              <span className="icon-badge flex h-[35.35px] w-[45.08px] items-center justify-center">
                <Image src={lineArt.arrowGreen} alt="" width={44.08} height={24.64} className="max-w-none rotate-[22.62deg]" />
              </span>
              <span className="icon-badge flex h-[43.24px] w-[37.12px] items-center justify-center">
                <Image src={lineArt.arrowOrange} alt="" width={42.08} height={24.64} className="max-w-none rotate-[61.03deg] -scale-y-100" />
              </span>
              <Image src={lineArt.quoteOrange} alt="" width={37} height={30} className="icon-badge" />
              <Image src={lineArt.quoteGreen} alt="" width={37} height={30} className="icon-badge rotate-180 -scale-y-100" />
            </div>
          </Panel>
          <Panel title={accents.title} gap="gap-3" className="flex-1">
            <div aria-hidden className="flex items-center justify-center gap-[clamp(48px,6.9vw,100px)] px-5 py-[30px]">
              <span className="icon-badge relative h-[50px] w-[51px]">
                <Image src={accents.yellow} alt="" width={211} height={210} className="absolute top-1/2 left-1/2 h-[210px] w-[211px] max-w-none -translate-1/2" />
              </span>
              <span className="icon-badge relative size-[50px]">
                <Image src={accents.orange} alt="" width={210} height={210} className="absolute top-1/2 left-1/2 size-[210px] max-w-none -translate-1/2" />
              </span>
            </div>
          </Panel>
        </div>
      </StaggerReveal>
    </ShellSection>
  );
}
