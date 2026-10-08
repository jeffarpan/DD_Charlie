import Image from "next/image";
import clsx from "clsx";
import { RevealImage } from "@/components/motion/RevealImage";
import { StaggerReveal } from "@/components/motion/StaggerReveal";
import { lookTeasers } from "@/content/how-we-look";

const GAP = "gap-[clamp(12px,1.75vw,25px)]";

/**
 * Figma 40000535:2488: [iconography panel (Light 1, 2×8 icons 40px, gap 8) / brush panel (white, stroke, radius 24)] | photo (radius 16).
 * Icons and brush elements pop in one after another.
 */
export function VisualBento() {
  const { icons, brush, photo } = lookTeasers.visualStyle;
  return (
    <div className={clsx("grid xl:grid-cols-2", GAP)}>
      <StaggerReveal className={clsx("flex flex-col", GAP)} badgeStagger={0.04}>
        <div data-reveal className="rounded-media bg-light-1 px-[22px] py-[33.5px] text-ink">
          <ul className="mx-auto flex max-w-[376px] flex-wrap justify-center gap-x-xs gap-y-5 xl:mx-0 xl:justify-start">
            {icons.map((icon) => (
              <li key={icon.src} className="icon-badge flex size-10 items-center justify-center">
                <Image src={icon.src} alt={icon.label} width={icon.size} height={icon.size} />
              </li>
            ))}
          </ul>
        </div>
        <div data-reveal className="flex min-h-[166px] flex-1 items-center rounded-tile border border-light-stroke bg-white px-5 py-7 sm:px-8">
          <div className="flex w-full items-center justify-center gap-[9px]">
            {[brush.blobOrange, brush.blobGreen].map((src) => (
              <span key={src} aria-hidden className="icon-badge flex size-[60px] shrink-0 items-center justify-center sm:h-20 sm:w-[82px]">
                <Image src={src} alt="" width={57.25} height={56.97} className="h-auto w-[42px] -rotate-[43.34deg] sm:w-[57px]" />
              </span>
            ))}
            <div aria-hidden className="grid max-w-[173px] flex-1 grid-cols-2 place-items-center gap-x-2 gap-y-7">
              <Image src={brush.arrowGreen} alt="" width={44.08} height={24.64} className="icon-badge rotate-[22.62deg]" />
              <Image src={brush.arrowOrange} alt="" width={42.08} height={24.64} className="icon-badge rotate-[61.03deg] -scale-y-100" />
              <Image src={brush.quoteOrange} alt="" width={37} height={30} className="icon-badge" />
              <Image src={brush.quoteGreen} alt="" width={37} height={30} className="icon-badge rotate-180 -scale-y-100" />
            </div>
          </div>
        </div>
      </StaggerReveal>
      <div className="overflow-hidden rounded-popup">
        <RevealImage {...photo} sizes="(min-width:1280px) 640px, 115vw" className="aspect-[421/357] h-full rounded-none" delay={0.15} />
      </div>
    </div>
  );
}
