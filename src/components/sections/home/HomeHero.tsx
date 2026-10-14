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
  const cards = track ? [...track.querySelectorAll<HTMLElement>(".hero-fan-card")] : [];
  if (!track || cards.length <= CARDS_IN_FAN) return null;
  const distance = () => cards[CARDS_IN_FAN].offsetLeft - cards[0].offsetLeft;
  const origin = () => {
    const span = cards[CARDS_IN_FAN - 1].offsetLeft + cards[CARDS_IN_FAN - 1].offsetWidth - cards[0].offsetLeft;
    return -span / 2;
  };
  return { track, cards, distance, origin };
}

/**
 * Figma Hero Opt 2 `40000709:362` (hero frame `40000709:379`).
 * Intro: wordmark mask-slides in, the card fan opens from the centre, copy fades up.
 * After that entrance the fan keeps sliding. Scroll still dims the hero (ANIMATION_REFERENCE_ZOE §B).
 */
export function HomeHero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(REDUCED_MOTION_QUERY, () => {
        gsap.fromTo("[data-reveal]", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.2 });
        const fan = root.current && fanMotion(root.current);
        if (fan) {
          gsap.set(fan.track, { x: fan.origin });
          gsap.set(fan.cards.slice(CARDS_IN_FAN), { autoAlpha: 0 });
        }
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const fan = root.current && fanMotion(root.current);
        if (fan) {
          gsap.set(fan.track, { x: fan.origin });
          gsap.set(fan.cards.slice(CARDS_IN_FAN), { autoAlpha: 0 });
        }

        const tl = gsap.timeline({ defaults: { ease: ease.out, duration: 1.1 } });
        tl.from(".hero-word", { xPercent: -105, autoAlpha: 0, duration: 1.15 }, 0.15);
        if (fan) {
          tl.from(
            fan.cards.slice(0, CARDS_IN_FAN),
            {
              x: (i: number) => (4.5 - i) * 118,
              y: 24,
              scale: 0.84,
              autoAlpha: 0,
              duration: 1.25,
              stagger: { each: 0.04, from: "center" },
            },
            0.28,
          );
        }
        tl.from(".hero-glow", { autoAlpha: 0, duration: 0.9 }, 0.95).from(
          ".hero-copy",
          { y: 28, autoAlpha: 0, duration: 0.9, ease: ease.soft, stagger: STEP },
          1.05,
        );

        if (fan) {
          let started = false;
          const loop = gsap.to(fan.track, {
            x: () => fan.origin() - fan.distance(),
            duration: 32,
            ease: "none",
            repeat: -1,
            paused: true,
          });
          ScrollTrigger.create({
            trigger: root.current,
            start: "top bottom",
            end: "bottom top",
            onToggle: (self) => {
              if (started) loop.paused(!self.isActive);
            },
          });
          tl.add(() => {
            started = true;
            gsap.set(fan.cards.slice(CARDS_IN_FAN), { autoAlpha: 1 });
            const el = root.current;
            const inView = el ? el.getBoundingClientRect().bottom > 0 && el.getBoundingClientRect().top < window.innerHeight : false;
            loop.paused(!inView);
          }, 1.95);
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
    <section
      ref={root}
      className="relative z-0 flex min-h-[calc(100svh-var(--nav-h))] flex-col justify-center [--hero-pad-top:clamp(28px,4.44vw,64px)] [--hero-title:clamp(48px,9.7vw,140px)] [--hero-gap:clamp(16px,4.2vw,48px)] [--hero-after:calc(clamp(4px,0.63vw,9px)+clamp(22px,2.22vw,32px)+16px+4.5rem+24px)] [--hero-card-w:min(max(15.7vw,129px),max(72px,calc((100svh-var(--nav-h)-var(--hero-pad-top)-var(--hero-title)-var(--hero-gap)-var(--hero-after))/1.546)))] [@media(max-height:860px)]:[--hero-pad-top:28px] [@media(max-height:860px)]:[--hero-gap:16px]"
    >
      <div className="hero-inner flex w-full min-w-0 origin-top flex-col items-center overflow-hidden pt-[var(--hero-pad-top)] pb-[clamp(40px,6vw,88px)] [@media(max-height:860px)]:pb-7">
        <div className="max-w-full overflow-hidden px-gutter">
          <h1
            className="hero-word font-serif text-[length:var(--hero-title)] leading-none"
            style={{ fontWeight: 400, fontSynthesis: "none" }}
            data-reveal
          >
            {hero.title}
          </h1>
        </div>

        <HeroFan className="mt-[var(--hero-gap)]" />

        <p
          className="hero-copy relative z-30 mx-auto mt-[clamp(4px,0.63vw,9px)] text-center font-serif text-[clamp(22px,2.22vw,32px)] leading-[0.89]"
          style={{ width: "min(calc(100vw - 32px), 463px)", fontWeight: 400, fontSynthesis: "none" }}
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
