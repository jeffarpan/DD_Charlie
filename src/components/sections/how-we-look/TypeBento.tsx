"use client";

import { useRef } from "react";
import clsx from "clsx";
import { gsap, useGSAP } from "@/lib/gsap";
import { ease } from "@/lib/motion";
import { StaggerReveal } from "@/components/motion/StaggerReveal";
import { lookTeasers } from "@/content/how-we-look";

/** Cards keep Figma proportions; positions and sizes are in cqw of each card (Figma px ÷ card width). */
const CARD = "relative overflow-hidden rounded-media [container-type:inline-size]";

/**
 * Figma 40000565:431: DM Serif card (Green 867×300) over [Type Hierarchy (Ink 419×234.5) | Outfit card (Orange 423×234.5)].
 * The giant samples slide in from the right as the cards enter.
 */
export function TypeBento() {
  const root = useRef<HTMLDivElement>(null);
  const { primary, hierarchy, secondary } = lookTeasers.typography;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".type-sample", {
          xPercent: 18,
          duration: 1.6,
          ease: ease.out,
          stagger: 0.15,
          scrollTrigger: { trigger: root.current, start: "top 75%", once: true },
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <div ref={root}>
      <StaggerReveal className="flex flex-col gap-[clamp(12px,1.75vw,25px)]">
        <div data-reveal className={clsx(CARD, "aspect-[867/300] bg-green font-serif text-white")}>
          <p className="absolute top-[4.6cqw] left-[4.15cqw] text-[max(11px,2.31cqw)] leading-[0.89] opacity-50">
            {primary.alphabet[0]}
            <br />
            {primary.alphabet[1]}
          </p>
          <p className="absolute top-[4.6cqw] right-[4.15cqw] leading-[1.2]">
            <span className="block text-[max(13px,2.31cqw)]">{primary.name}</span>
            <span className="block font-sans text-[max(10px,1.38cqw)] font-light">{primary.role}</span>
          </p>
          <p aria-hidden className="type-sample absolute top-[24.34cqw] left-[calc(50%-53.46cqw)] text-[18.45cqw] leading-[0.89] whitespace-nowrap">
            {primary.sample}
          </p>
        </div>

        <div className="grid gap-[clamp(12px,1.75vw,25px)] sm:grid-cols-[419fr_423fr]">
          <div data-reveal className={clsx(CARD, "aspect-[419/234.5] bg-ink leading-normal text-white")}>
            <p className="absolute top-[6.68cqw] left-[7.64cqw] text-[max(10px,2.63cqw)] font-medium tracking-[0.12em] text-white/60">{hierarchy.label}</p>
            <p aria-hidden className="absolute top-[5.25cqw] right-[7.64cqw] font-serif text-[4.77cqw] text-yellow">
              {hierarchy.aa}
            </p>
            <p className="absolute top-[14.8cqw] left-[7.64cqw] font-serif text-[12.41cqw]">{hierarchy.headline}</p>
            <p className="absolute top-[32.7cqw] left-[7.64cqw] text-[max(14px,4.77cqw)] font-semibold text-green">{hierarchy.sub}</p>
            <p className="absolute top-[41.05cqw] left-[7.64cqw] text-[max(12px,3.34cqw)] text-white/80">{hierarchy.body}</p>
          </div>

          <div data-reveal className={clsx(CARD, "aspect-[423/234.5] bg-orange text-white")}>
            <p className="absolute top-[9.46cqw] left-[8.51cqw] text-[max(11px,3.55cqw)] leading-[1.27] text-white/85">
              {secondary.alphabet[0]}
              <br />
              {secondary.alphabet[1]}
            </p>
            <p className="absolute top-[8.51cqw] right-[8.51cqw] text-right leading-normal">
              <span className="block text-[max(14px,4.73cqw)] font-semibold">{secondary.name}</span>
              <span className="block text-[max(10px,2.84cqw)]">{secondary.role}</span>
            </p>
            <p aria-hidden className="type-sample absolute top-[26.48cqw] left-[-1.89cqw] text-[35.46cqw] leading-normal font-bold whitespace-nowrap">
              {secondary.sample}
            </p>
          </div>
        </div>
      </StaggerReveal>
    </div>
  );
}
