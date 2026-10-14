"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { ease } from "@/lib/motion";
import { cards, ways } from "@/content/home";
import { HomeCard } from "./HomeCard";
import { PrincipleCards } from "./PrincipleCards";

const LAST = cards.length - 1;
/** Extra space (× viewport width) between the leaving card stack and the incoming headline. */
const GAP = 0.05;
/** Headline travel after the stack has left — ≈ the remaining distance at the exit speed (1 viewport per 1.6). */
const TRAVEL = 2.2;

/**
 * ANIMATION_REFERENCE_ZOE §B–§E: card rises over the dimming hero → folder-tab stack (previous cards keep a
 * strip + badge visible, next badge peeks at the bottom) → stack slides left while "One brand. Plenty of
 * ways to use it." travels in from the right → (desktop) principles rise in inside the pin.
 */
export function CardsStage() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(
        { motion: "(prefers-reduced-motion: no-preference)", lg: "(min-width: 1024px)" },
        (ctx) => {
          const { motion, lg } = ctx.conditions as { motion: boolean; lg: boolean };
          const el = root.current;
          const wraps = gsap.utils.toArray<HTMLElement>(".deck-card", el);
          const track = el?.querySelector<HTMLElement>(".ways-track");
          const text = el?.querySelector<HTMLElement>(".ways-text");
          if (!motion || !el || !track || !text) return;

          const vh = () => el.clientHeight;
          const peek = () => parseFloat(getComputedStyle(el).getPropertyValue("--deck-strip"));
          // k = card currently on top: the next one peeks (badge visible), later ones wait off-screen.
          const waitY = (i: number, k: number) => {
            if (i <= k) return 0;
            if (i === k + 1) return vh() - peek() - wraps[i].offsetTop;
            return vh() + 60 - wraps[i].offsetTop;
          };

          // §B — first card fades + rises over the hero as the stage scrolls in.
          gsap.fromTo(
            wraps[0],
            { autoAlpha: 0.15, yPercent: 12 },
            { autoAlpha: 1, yPercent: 0, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "top top", scrub: 1 } },
          );
          gsap.fromTo(
            wraps[0].querySelector(".card-copy"),
            { autoAlpha: 0.3 },
            { autoAlpha: 1, ease: "none", scrollTrigger: { trigger: el, start: "top 60%", end: "top top", scrub: 1 } },
          );

          const tl = gsap.timeline({ defaults: { ease: "none" } });
          wraps.forEach((w, i) => tl.set(w, { y: () => waitY(i, 0) }, 0));
          tl.set(track, { y: () => vh() * 0.42 - text.offsetHeight / 2 }, 0);
          if (lg) tl.set(".ways-content > p, .principle-card", { autoAlpha: 0, y: 40 }, 0);

          // §C — folder-tab stack
          for (let k = 1; k <= LAST; k++) {
            const at = k - 1;
            tl.to(wraps[k], { y: 0, duration: 1, ease: "power1.inOut" }, at);
            tl.fromTo(wraps[k].querySelector(".card-media-inner"), { yPercent: 8, scale: 1.16 }, { yPercent: 0, scale: 1, duration: 1 }, at);
            if (wraps[k + 1]) tl.to(wraps[k + 1], { y: () => waitY(k + 1, k), duration: 1, ease: "power1.inOut" }, at);
          }

          // §D — stack slides out left with the headline following at the same speed, so a fixed gap (one gutter + GAP)
          // separates the last card's edge from "One"; once the stack is gone the headline keeps that speed and rests on
          // "…ways to use it."
          const W = () => window.innerWidth;
          const EXIT = 1.6;
          tl.set(track, { x: () => W() * (1 + GAP) }, 0);
          tl.to(".deck", { x: () => -W(), duration: EXIT }, LAST);
          tl.to(track, { x: () => W() * GAP, duration: EXIT }, LAST);
          tl.to(track, { x: () => W() * (1342 / 1440) - text.offsetWidth, duration: TRAVEL }, LAST + EXIT);
          const settle = LAST + EXIT + TRAVEL;

          // §E — desktop: headline settles to the top, subtitle fades in, principles rise with a stagger.
          if (lg) {
            tl.to(track, { y: () => vh() * (118 / 809), duration: 0.8, ease: ease.soft }, settle);
            tl.to(".ways-content > p", { autoAlpha: 1, y: 0, duration: 0.5, ease: ease.soft }, settle + 0.3);
            tl.to(".principle-card", { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.15, ease: ease.soft }, settle + 0.5);
            tl.to({}, { duration: 0.4 });
          }

          const skewTo = gsap.quickTo(text, "skewX", { duration: 0.4, ease: "power3.out" });
          ScrollTrigger.create({
            animation: tl,
            trigger: el,
            start: "top top",
            end: () => `+=${tl.duration() * vh() * 1.5}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => skewTo(gsap.utils.clamp(-8, 8, self.getVelocity() / -500)),
            onScrubComplete: () => skewTo(0),
          });
        },
      );
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      aria-label={ways.headline}
      className="relative z-10 h-svh overflow-hidden [--deck-bottom:20px] [--deck-strip:10px] [--deck-top:40px] motion-reduce:hidden sm:[--deck-top:52px] lg:[--deck-bottom:28px] lg:[--deck-strip:14px] lg:[--deck-top:56px]"
    >
      <div className="deck absolute inset-0 z-20">
        {cards.map((card, i) => (
          <div
            key={card.id}
            className="deck-card absolute inset-x-gutter lg:inset-x-[6.11vw]"
            style={{
              zIndex: i,
              top: `calc(var(--deck-top) + ${i} * var(--deck-strip))`,
              height: `calc(100% - var(--deck-top) - ${LAST} * var(--deck-strip) - var(--deck-bottom))`,
            }}
          >
            <HomeCard card={card} />
          </div>
        ))}
      </div>

      <div className="ways-track absolute top-0 left-0 z-10">
        <p className="ways-text font-serif text-[clamp(72px,14.58vw,210px)] leading-[0.89] whitespace-nowrap">{ways.headline}</p>
      </div>

      <div className="ways-content absolute inset-x-0 top-[calc(389/809*100%)] z-10 hidden flex-col items-center gap-[clamp(48px,10.4vh,84px)] px-gutter lg:flex">
        <p className="text-center text-[20px] leading-[32px]">{ways.subline}</p>
        <PrincipleCards />
      </div>
    </section>
  );
}
