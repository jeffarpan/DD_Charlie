"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { ease } from "@/lib/motion";
import { ShellSection } from "@/components/layout/InnerPageShell";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { StaggerReveal } from "@/components/motion/StaggerReveal";
import { deerPencil, logoSections } from "@/content/logo";
import { IconMark } from "./LogoParts";

type Run = string | { readonly bold: string };

function Paragraphs({ body }: { body: readonly (readonly Run[])[] }) {
  return body.map((runs, i) => (
    <p key={i} className={i > 0 ? "mt-[1.15em]" : undefined}>
      {runs.map((r, j) => (typeof r === "string" ? r : <strong key={j} className="font-bold">{r.bold}</strong>))}
    </p>
  ));
}

/**
 * Figma 40000567:449 (dark): title, white card 861×549 with the deer (447 wide), rule at +106 with a centre
 * divider, then The Deer | The Pencil (DM Serif 28 + Outfit 14). The card scales in and the deer wipes up.
 */
export function DeerPencil() {
  const card = useRef<HTMLDivElement>(null);
  const { deer, pencil } = deerPencil;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: card.current, start: "top 80%", once: true } });
        tl.from(card.current, { scale: 0.94, autoAlpha: 0, duration: 1, ease: ease.out })
          .fromTo(".deer-mark", { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.4, ease: ease.out }, 0.3)
          .from(".deer-mark", { y: 40, duration: 1.4, ease: ease.out }, 0.3);
      });
      return () => mm.revert();
    },
    { scope: card },
  );

  return (
    <ShellSection id={logoSections[0].id} theme={logoSections[0].theme} className="lg:pt-[106px]">
      <SectionTitle title={deerPencil.title} />
      <div
        ref={card}
        className="group/deer mt-10 flex aspect-[861/549] items-center justify-center rounded-card bg-white text-green lg:mt-[60px]"
      >
        <IconMark label="Deer Designer deer icon" className="deer-mark w-[51.9%] transition-transform duration-700 ease-out-expo group-hover/deer:scale-[1.04]" />
      </div>
      <StaggerReveal className="relative mt-16 grid gap-12 pt-16 md:grid-cols-2 md:gap-0 lg:mt-[106px] lg:pt-[114px]">
        <span aria-hidden className="absolute top-0 -right-gutter -left-gutter h-px bg-current opacity-40 lg:-left-[48px]" />
        <span aria-hidden className="absolute top-0 left-1/2 -bottom-[120px] hidden w-px bg-current opacity-40 md:block" />
        {[deer, pencil].map((col, i) => (
          <div key={col.title} data-reveal className={i === 0 ? "md:pr-10 lg:pl-[7px]" : "md:pl-10 lg:pl-[62px]"}>
            <h3 className="font-serif text-[28px] leading-[0.89]">{col.title}</h3>
            <div className="mt-[18px] max-w-[369px] text-body-3">
              <Paragraphs body={col.body} />
            </div>
          </div>
        ))}
      </StaggerReveal>
    </ShellSection>
  );
}
