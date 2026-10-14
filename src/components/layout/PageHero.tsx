"use client";

import { useRef, type ReactNode } from "react";
import clsx from "clsx";
import { gsap, useGSAP } from "@/lib/gsap";
import { dur, ease } from "@/lib/motion";

type PageHeroProps = {
  /** Line 1 (Ink) */
  title: string;
  /** Line 2 (Green) */
  accent?: string;
  /** Left indent of the green line, in em so it scales with the title (Figma Colors: 264px at 160px = 1.65em). */
  accentIndent?: string;
  intro?: string[];
  /** Replaces the right-aligned intro (e.g. Typography: popup + text). */
  children?: ReactNode;
  /** Desktop title size override for long single-word titles that must stay inside the right grid line. */
  titleSize?: string;
  /** Desktop left indent of the title from the divider (Figma: 48 on most pages, 75 on Who We Are). */
  titleIndent?: string;
  /** Accent on the same line as the title (Figma Who We Are: "Who We Are"). */
  inline?: boolean;
  /** Position of the vertical grid line (Figma: x1352 = right gutter on most pages; How We Sound x1176; Our Logo x1229). Omit with lg:hidden on pages that have no right rule. */
  vline?: string;
  /** Height of the title frame between the two horizontal rules. Figma is 402 (y245–y647); The Good Stuff is 384 (y629). */
  frameClass?: string;
};

const DEFAULT_TITLE_SIZE = "lg:text-[clamp(56px,calc((100vw-var(--spacing-sidebar))*0.16),160px)]";

/**
 * Inner page hero (Figma Colors hero 40000535:888): grid lines at y245 / y647 from the divider to the edge,
 * right line at x1352; title DM Serif 160 at x488; intro right-aligned 57px below. Lines reveal through masks.
 */
export function PageHero({
  title,
  accent,
  accentIndent = "0em",
  intro,
  children,
  titleSize = DEFAULT_TITLE_SIZE,
  titleIndent = "lg:pl-[48px]",
  inline,
  vline = "right-gutter",
  frameClass = "lg:h-[402px]",
}: PageHeroProps) {
  const root = useRef<HTMLElement>(null);
  const hasCopy = Boolean(children) || Boolean(intro?.length);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ delay: 0.15, defaults: { ease: ease.out } });
        tl.from(".hero-hline", { scaleX: 0, duration: dur.lg, stagger: 0.15 })
          .from(".hero-vline", { scaleY: 0, duration: dur.lg }, "<0.2")
          .from(".hero-title-line", { yPercent: 110, duration: dur.lg, stagger: 0.12 }, 0.25);
        if (hasCopy) tl.fromTo(".hero-copy", { y: 24, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.8, ease: ease.soft }, 0.8);
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <header ref={root} className={clsx("relative overflow-hidden pt-10 lg:pt-[245px]", hasCopy && "pb-xl6 lg:pb-[57px]")}>
      <span aria-hidden className="absolute inset-y-0 left-0 z-20 hidden w-px bg-ink/40 lg:block" />
      <div className={clsx("relative py-10 lg:flex lg:items-center lg:py-0", frameClass)}>
        <span aria-hidden className="hero-hline absolute inset-x-0 top-0 h-px origin-left bg-ink/40" />
        <span aria-hidden className="hero-hline absolute inset-x-0 bottom-0 h-px origin-left bg-ink/40" />
        <span aria-hidden className={clsx("hero-vline absolute inset-y-0 hidden w-px origin-top bg-ink/40 lg:block", vline)} />
        <h1 className={clsx("px-gutter font-serif text-[clamp(48px,15vw,96px)] leading-[0.84]", titleIndent, titleSize)}>
          <span className="block overflow-hidden pb-[0.38em] -mb-[0.38em]">
            <span className="hero-title-line block">
              {title}
              {inline && accent && <span className="text-green"> {accent}</span>}
            </span>
          </span>
          {accent && !inline && (
            <span className="block overflow-hidden pb-[0.38em] -mb-[0.38em]" style={{ paddingLeft: accentIndent }}>
              <span className="hero-title-line block text-green">{accent}</span>
            </span>
          )}
        </h1>
      </div>
      {hasCopy && (
        <div data-reveal className="hero-copy mt-10 px-gutter lg:mt-[57px] lg:pr-gutter lg:pl-[48px]">
          {children ?? (
            <div className="ml-auto max-w-[584px] text-right text-body">
              {intro?.map((p, i) => (
                <p key={i} className={i > 0 ? "mt-[1.4em]" : undefined}>
                  {p}
                </p>
              ))}
            </div>
          )}
        </div>
      )}
    </header>
  );
}
