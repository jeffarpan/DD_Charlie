"use client";

import { useRef } from "react";
import Image from "next/image";
import clsx from "clsx";
import { gsap, useGSAP } from "@/lib/gsap";
import { ease } from "@/lib/motion";
import { ALPHABET, NUMERALS, type Specimen } from "@/content/typography";
import { Button } from "@/components/ui/Button";
import { Magnetic } from "@/components/motion/Magnetic";
import { RevealText } from "@/components/motion/RevealText";

const VARIANT = {
  dark: { card: "bg-linear-to-b from-grey-12 to-orange-7 border-white/8 text-white", line: "border-white/40", name: "text-orange", hover: "hover:text-orange" },
  tint: { card: "bg-light-1 border-green text-ink", line: "border-green/40", name: "text-green", hover: "hover:text-green" },
  white: { card: "bg-white border-green text-ink", line: "border-green/40", name: "text-green", hover: "hover:text-green" },
} as const;

const FONT = {
  serif: { family: "font-serif", name: "font-serif", gap: "gap-[33px]" },
  sans: { family: "font-sans hover:[&>span:hover]:font-bold", name: "font-sans font-bold", gap: "gap-5" },
  script: { family: "font-script", name: "font-script", gap: "gap-5" },
} as const;

/**
 * Figma specimen card (Primary 40000535:1062): radius 30, px60 py50; "Aa" 160 tall + font name 32; divider at
 * y267; alphabet (18 / 0.89, gap 15 / 25 / 40) | 60px title + body. "Download Font" outline button top-right.
 * Motion: "Aa" scales in, letters stagger in, hovering a letter grows it (ANIMATION_SPEC §6).
 */
export function SpecimenCard({ specimen }: { specimen: Specimen }) {
  const root = useRef<HTMLElement>(null);
  const v = VARIANT[specimen.variant];
  const f = FONT[specimen.font];

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top 75%", once: true } });
        tl.fromTo(".spec-aa", { scale: 0.4, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 1.3, ease: ease.out })
          .fromTo(".spec-name", { x: -20, autoAlpha: 0 }, { x: 0, autoAlpha: 1, duration: 0.8, ease: ease.soft }, 0.35)
          .fromTo(".spec-glyph", { y: 18, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.6, ease: ease.soft, stagger: 0.018 }, 0.3)
          .fromTo(".spec-line", { scaleX: 0 }, { scaleX: 1, duration: 1.1, ease: ease.out }, 0.1);
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <article ref={root} className={clsx("relative overflow-clip rounded-specimen border", v.card)}>
      <div className="relative flex flex-col gap-6 px-6 pt-8 pb-10 sm:px-[60px] sm:pt-[50px] sm:pb-[57px] min-[1300px]:block">
        <div className={clsx("flex flex-wrap items-end", f.gap)}>
          <Image
            src={specimen.aa.src}
            alt=""
            width={specimen.aa.width}
            height={specimen.aa.height}
            unoptimized
            className="spec-aa h-[100px] w-auto origin-bottom-left sm:h-[160px]"
          />
          <span className={clsx("spec-name text-[32px] leading-[0.89]", f.name, v.name)}>{specimen.fontName}</span>
        </div>
        <Magnetic className="self-start min-[1300px]:absolute min-[1300px]:top-[50px] min-[1300px]:right-[31px]">
          <Button href={specimen.cta.href} variant="outline">
            {specimen.cta.label}
          </Button>
        </Magnetic>
        <span aria-hidden className={clsx("spec-line absolute inset-x-0 bottom-0 origin-left border-b", v.line)} />
      </div>

      <div className="grid min-[1300px]:grid-cols-[422px_1fr]">
        <div
          aria-label={`${specimen.fontName} alphabet and numerals`}
          className={clsx("flex flex-col gap-10 px-6 pt-10 pb-10 text-[18px] leading-[0.89] sm:px-[60px] sm:pt-[44px] sm:pb-[50px] min-[1300px]:pr-[40px]", f.family)}
        >
          <div className="flex flex-col gap-[25px]">
            {ALPHABET.map((row, i) => (
              <div key={i} className="flex flex-wrap gap-x-[clamp(10px,2.5vw,15px)] gap-y-3 min-[1300px]:flex-nowrap">

                {row.map((g) => (
                  <span key={g} className={clsx("spec-glyph inline-block cursor-default transition-[scale,color] duration-300 hover:scale-150", v.hover)}>
                    {g}
                  </span>
                ))}
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-x-[clamp(10px,2.5vw,15px)]">
            {NUMERALS.map((n) => (
              <span key={n} className={clsx("spec-glyph inline-block cursor-default transition-[scale,color] duration-300 hover:scale-150", v.hover)}>
                {n}
              </span>
            ))}
          </div>
        </div>
        <div className={clsx("flex items-center border-t px-6 pt-10 pb-10 sm:px-[60px] min-[1300px]:border-t-0 min-[1300px]:border-l min-[1300px]:pt-[44px] min-[1300px]:pr-[60px] min-[1300px]:pb-[50px] min-[1300px]:pl-[46px]", v.line)}>
          <div className="flex flex-col gap-5">
            <RevealText as="h2" className="font-serif text-[clamp(40px,4.17vw,60px)] leading-[0.89]">
              {specimen.title}
            </RevealText>
            <RevealText as="p" mode="fade" delay={0.15} className="text-body">
              {specimen.body}
            </RevealText>
          </div>
        </div>
      </div>
    </article>
  );
}
