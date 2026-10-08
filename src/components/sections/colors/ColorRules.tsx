"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { ease } from "@/lib/motion";
import { ShellSection } from "@/components/layout/InnerPageShell";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { RevealText } from "@/components/motion/RevealText";
import { colorRules, colorsSections } from "@/content/colors";

const section = colorsSections[3];

/**
 * Figma Color Rules 40000535:980 — Light 1 panel (stroke-1 border, radius 32, p40, gap 32); green 50px number
 * badges; DM Serif 24 rules; stroke-1 dividers. Rows reveal: badge spins in, divider draws (ANIMATION_SPEC §6).
 */
export function ColorRules() {
  const list = useRef<HTMLOListElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>(".rule-row", list.current).forEach((row) => {
          const tl = gsap.timeline({ scrollTrigger: { trigger: row, start: "top 85%", once: true } });
          tl.from(row.querySelector(".rule-badge"), { scale: 0, rotation: -180, duration: 0.8, ease: "back.out(1.8)" }).from(
            row.querySelector(".rule-text"),
            { autoAlpha: 0, x: -16, duration: 0.7, ease: ease.soft },
            0.15,
          );
          const line = row.querySelector(".rule-line");
          if (line) tl.from(line, { scaleX: 0, duration: 1, ease: ease.out }, 0.25);
        });
      });
      return () => mm.revert();
    },
    { scope: list },
  );

  return (
    <ShellSection id={section.id} theme={section.theme}>
      <SectionTitle title={colorRules.title} />
      <ol
        ref={list}
        className="mt-[60px] flex flex-col gap-8 rounded-panel border border-stroke-1 bg-light-1 p-6 text-ink sm:p-10"
      >
        {colorRules.rules.map((rule, i) => (
          <li key={rule} className="rule-row flex flex-col gap-8">
            <div className="flex items-center gap-5 sm:gap-8">
              <span
                aria-hidden
                className="rule-badge flex size-[50px] shrink-0 items-center justify-center rounded-btn bg-green font-serif text-[26.667px] leading-none tracking-[-0.25px] text-white"
              >
                {i + 1}
              </span>
              <p className="rule-text font-serif text-[clamp(20px,1.67vw,24px)] leading-[0.89]">{rule}</p>
            </div>
            {i < colorRules.rules.length - 1 && <span aria-hidden className="rule-line h-px origin-left bg-stroke-1" />}
          </li>
        ))}
      </ol>
      <RevealText as="p" mode="fade" className="mt-[60px] text-body">
        {colorRules.closing}
      </RevealText>
    </ShellSection>
  );
}
