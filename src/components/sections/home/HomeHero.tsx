"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { ease, REDUCED_MOTION_QUERY } from "@/lib/motion";
import { hero } from "@/content/home";
import { CropImage } from "@/components/ui/CropImage";
import { BrandLockup } from "./BrandLockup";

const MOODBOARD_CROP = { top: "-14.48%", left: "-29.02%", width: "136.43%", height: "118.83%" };
const STEP = 0.12;

/**
 * Figma Hero 40000595:322 (1440×1015) — desktop proportions in vw of the 1440 frame.
 * Intro per ANIMATION_REFERENCE_ZOE §A; holds + dims while the first card rises over it (§B).
 */
export function HomeHero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(REDUCED_MOTION_QUERY, () => {
        gsap.fromTo("[data-reveal]", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.2 });
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: ease.out, duration: 1 } });
        tl.set(".hero-desk, .hero-mood, .brand-lockup", { autoAlpha: 1 })
          .from(".hero-line-x", { scaleX: 0, duration: 0.8, stagger: STEP }, 0)
          .from(".hero-line-y", { scaleY: 0, duration: 0.8 }, 0.1)
          .fromTo(".hero-desk", { clipPath: "inset(0% 100% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.1 }, 0.25)
          .from(".hero-desk .hero-photo-inner", { scale: 1.2, xPercent: -6, duration: 1.6 }, 0.25)
          .fromTo(".hero-mood", { clipPath: "inset(0% 0% 0% 100%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.1 }, 0.25 + STEP)
          .from(".hero-mood .hero-photo-inner", { scale: 1.2, xPercent: 6, duration: 1.6 }, 0.25 + STEP)
          .from(".brand-lockup", { xPercent: -100, duration: 1.1 }, 0.25 + STEP * 2)
          .fromTo(
            ".hero-copy",
            { y: 24, autoAlpha: 0 },
            { y: 0, autoAlpha: 1, duration: 0.9, ease: ease.soft, stagger: STEP },
            0.25 + STEP * 5,
          );

        // Wrappers match the Figma frames exactly; scale ≥ 1 + 2·|shift| so no edge is ever exposed.
        gsap.fromTo(
          ".hero-photo-parallax",
          { yPercent: 0, scale: 1 },
          {
            yPercent: (i) => (i === 0 ? 6 : -6),
            scale: 1.12,
            ease: "none",
            scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: 1 },
          },
        );

        // §B — hold the hero for one viewport while the first card rises over it, dimming it out.
        gsap.to(".hero-inner", {
          autoAlpha: 0,
          scale: 0.97,
          ease: "power1.in",
          scrollTrigger: {
            trigger: root.current,
            // "bottom bottom", clamped to 0: a hero shorter than the viewport must not be pinned bottom-aligned.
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
      <div className="hero-inner origin-top border-b border-ink/40 lg:grid lg:grid-cols-[65.764%_34.236%]">
        {/* Left column */}
        <div className="relative">
          <div className="hero-desk relative aspect-[947/402] overflow-hidden max-lg:aspect-[4/3]" data-reveal>
            <div className="hero-photo-parallax absolute inset-0">
              <CropImage
                className="hero-photo-inner"
                src={hero.images.desk.src}
                alt={hero.images.desk.alt}
                sizes="(min-width:1024px) 66vw, 100vw"
                priority
              />
            </div>
          </div>
          <span aria-hidden className="hero-line-x block h-px origin-left bg-ink/40" />

          <div className="overflow-hidden px-gutter py-10 lg:h-[22.29vw] lg:px-0 lg:pt-[2.08vw] lg:pb-0 lg:pl-[7.15vw]">
            <BrandLockup title={hero.title} className="w-full max-w-[520px] lg:w-[47.28vw] lg:max-w-none" />
          </div>
          <span aria-hidden className="hero-line-x block h-px origin-left bg-ink/40" />

          <div className="px-gutter py-10 lg:h-[20.28vw] lg:px-0 lg:pt-[6.53vw] lg:pb-0 lg:pl-[6.74vw]">
            <p className="hero-copy font-serif text-[clamp(26px,2.22vw,32px)] leading-[0.89]" data-reveal>
              {hero.tagline}
            </p>
            <p className="hero-copy mt-[23px] max-w-[425px] text-body" data-reveal>
              {hero.intro}
            </p>
          </div>
        </div>

        {/* Right column */}
        <div className="relative max-lg:border-t max-lg:border-ink/40 lg:pt-[15.83vw]">
          <span
            aria-hidden
            className="hero-line-y absolute top-[27.92vw] bottom-0 left-0 hidden w-px origin-top bg-ink/40 lg:block"
          />
          <div className="hero-mood relative aspect-[4/3] overflow-hidden lg:aspect-auto lg:h-[27.92vw]" data-reveal>
            <div className="hero-photo-parallax absolute inset-0 lg:right-auto lg:w-[111.36%]">
              <CropImage
                className="hero-photo-inner"
                src={hero.images.moodboard.src}
                alt={hero.images.moodboard.alt}
                sizes="(min-width:1024px) 38vw, 100vw"
                crop={MOODBOARD_CROP}
                priority
              />
            </div>
          </div>
          <p
            className="hero-copy px-gutter py-10 text-body lg:max-w-[calc(370px+2.43vw)] lg:px-0 lg:pt-[3.61vw] lg:pl-[2.43vw]"
            data-reveal
          >
            {hero.aside}
          </p>
        </div>
      </div>
    </section>
  );
}
