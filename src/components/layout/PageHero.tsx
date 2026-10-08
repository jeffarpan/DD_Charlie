"use client";

import { useRef } from "react";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { dur, ease, stagger } from "@/lib/motion";

type PageHeroProps = {
  /** Line 1 (Ink) */
  title: string;
  /** Line 2 (Green) */
  accent: string;
  /** Left indent of the green line as % of title block (Figma: "Colors" sits ~266px right of "Brand"). */
  accentIndent?: string;
  intro: string[];
};

/** Inner page hero (Figma Colors hero 40000535:888) — giant 2-line serif title framed by grid lines. */
export function PageHero({ title, accent, accentIndent = "0%", intro }: PageHeroProps) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ delay: 0.2 });
        tl.from(".hero-hline", { scaleX: 0, duration: dur.lg, ease: ease.out, stagger: 0.15 })
          .from(".hero-vline", { scaleY: 0, duration: dur.lg, ease: ease.out }, "<0.2");

        const split = SplitText.create(".hero-line-1", { type: "chars", mask: "chars" });
        tl.from(
          split.chars,
          { yPercent: 110, rotateX: 40, transformOrigin: "50% 100%", duration: dur.lg, ease: ease.out, stagger: stagger.chars },
          0.2,
        )
          .from(".hero-line-2", { xPercent: 30, autoAlpha: 0, duration: dur.xl, ease: ease.out }, 0.45)
          .from(".hero-intro", { y: 24, autoAlpha: 0, duration: 0.8, ease: ease.soft }, 0.9);
        return () => split.revert();
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <header ref={root} className="relative overflow-hidden pt-10 pb-[88px] lg:pt-[93px]">
      <div className="relative py-10 lg:flex lg:h-[402px] lg:items-center lg:py-0">
        <span aria-hidden className="hero-hline absolute inset-x-0 top-0 h-px origin-left bg-ink/40" />
        <span aria-hidden className="hero-hline absolute inset-x-0 bottom-0 h-px origin-left bg-ink/40" />
        <span aria-hidden className="hero-vline absolute inset-y-0 right-gutter hidden w-px origin-top bg-ink/40 lg:block" />
        <h1 className="px-gutter font-serif text-[clamp(64px,11.11vw,160px)] leading-[1] [perspective:600px] lg:pl-[53px]">
          <span className="hero-line-1 block">{title}</span>
          <span className="hero-line-2 block text-green" style={{ paddingLeft: accentIndent }}>
            {accent}
          </span>
        </h1>
      </div>
      <div className="hero-intro mt-[57px] ml-auto max-w-[584px] px-gutter text-right text-body lg:px-0 lg:mr-gutter">
        {intro.map((p, i) => (
          <p key={i} className={i > 0 ? "mt-[1.4em]" : undefined}>
            {p}
          </p>
        ))}
      </div>
    </header>
  );
}
