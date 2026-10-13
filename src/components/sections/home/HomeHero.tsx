"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { ease, REDUCED_MOTION_QUERY } from "@/lib/motion";
import { hero } from "@/content/home";
import { HeroFan } from "./HeroFan";

const STEP = 0.12;
const CARDS_IN_FAN = 10;

function fanMotion(root: HTMLElement) {
  const track = root.querySelector<HTMLElement>(".hero-fan-track");
  const cards = track?.querySelectorAll<HTMLElement>(".hero-fan-card");
  if (!track || !cards || cards.length <= CARDS_IN_FAN) return null;
  const distance = () => cards[CARDS_IN_FAN].offsetLeft - cards[0].offsetLeft;
  const origin = () => {
    const span = cards[CARDS_IN_FAN - 1].offsetLeft + cards[CARDS_IN_FAN - 1].offsetWidth - cards[0].offsetLeft;
    return -span / 2;
  };
  return { track, distance, origin };
}

/**
 * Figma Hero Opt 2 `40000709:362` (hero frame `40000709:379`).
 * Intro: wordmark mask-slides in, the card fan fades in and keeps sliding on a loop, copy fades up.
 * Scroll still dims the hero while the first card rises over it (ANIMATION_REFERENCE_ZOE §B).
 */
export function HomeHero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(REDUCED_MOTION_QUERY, () => {
        gsap.fromTo("[data-reveal]", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.2 });
        const fan = root.current && fanMotion(root.current);
        if (fan) gsap.set(fan.track, { x: fan.origin });
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: ease.out, duration: 1.1 } });
        tl.from(".hero-word", { xPercent: -105, autoAlpha: 0, duration: 1.15 }, 0.15)
          .from(".hero-fan-track", { autoAlpha: 0, duration: 0.9 }, 0.28)
          .from(".hero-glow", { autoAlpha: 0, duration: 0.9 }, 0.7)
          .from(".hero-copy", { y: 28, autoAlpha: 0, duration: 0.9, ease: ease.soft, stagger: STEP }, 0.85);

        const fan = root.current && fanMotion(root.current);
        if (fan) {
          gsap.set(fan.track, { x: fan.origin });
          const loop = gsap.to(fan.track, {
            x: () => fan.origin() - fan.distance(),
            duration: 32,
            ease: "none",
            repeat: -1,
          });
          ScrollTrigger.create({
            trigger: root.current,
            start: "top bottom",
            end: "bottom top",
            onToggle: (self) => loop.paused(!self.isActive),
          });
        }

        gsap.to(".hero-inner", {
          autoAlpha: 0,
          scale: 0.97,
          ease: "power1.in",
          scrollTrigger: {
            trigger: root.current,
            start: () => {
              const el = root.current;
              return el ? Math.max(0, el.getBoundingClientRect().bottom + window.scrollY - window.innerHeight) : 0;
            },
            end: "+=100%",
            invalidateOnRefresh: true,
            pin: true,
            pinSpacing: false,
            scrub: 1,
          },
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative z-0">
      <div className="hero-inner flex w-full min-w-0 origin-top flex-col items-center overflow-hidden pt-[clamp(28px,4.44vw,64px)] pb-[clamp(40px,6vw,88px)]">
        <div className="max-w-full overflow-hidden px-gutter">
          <h1 className="hero-word font-serif text-[clamp(48px,9.7vw,140px)] leading-none" data-reveal>
            {hero.title}
          </h1>
        </div>

        <HeroFan className="mt-[clamp(16px,4.2vw,48px)]" />

        <p
          className="hero-copy relative z-30 mx-auto mt-[clamp(4px,0.63vw,9px)] text-center font-serif text-[clamp(22px,2.22vw,32px)] leading-[0.89]"
          style={{ width: "min(calc(100vw - 32px), 463px)" }}
          data-reveal
        >
          {hero.taglineLead}
          <span className="text-green">{hero.taglineAccent}</span>
        </p>
        <p
          className="hero-copy relative z-30 mx-auto mt-4 text-center text-balance text-body"
          style={{ width: "min(calc(100vw - 32px), 425px)" }}
          data-reveal
        >
          {hero.intro}
        </p>
      </div>
    </section>
  );
}
