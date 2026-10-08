"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { ease } from "@/lib/motion";
import { toneOfVoice } from "@/content/how-we-sound";

const TRACK = 787;

/**
 * Figma Tone Sliders 40000544:3728: Light 1 card, radius 16, px40 py36; each row py14 gap14, labels Outfit Medium 20,
 * 1.5px ink track with a 24px green knob. Knobs glide from the centre to their position when the card enters.
 */
export function ToneSliders() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top 75%", once: true } });
        tl.fromTo(root.current, { y: 40, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1, ease: ease.out })
          .from(".tone-line", { scaleX: 0, duration: 1, ease: ease.out, stagger: 0.08 }, 0.15)
          .from(".tone-knob", { left: "50%", scale: 0, duration: 1.4, ease: "elastic.out(1, 0.6)", stagger: 0.1 }, 0.45);
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <div ref={root} data-reveal className="rounded-popup bg-light-1 px-6 py-6 text-ink sm:px-10 sm:py-9">
      <ul>
        {toneOfVoice.sliders.map((s) => {
          const pct = (s.at / TRACK) * 100;
          return (
            <li key={s.from} className="flex flex-col gap-[14px] py-[14px]">
              <div className="flex justify-between gap-4 text-[clamp(16px,1.4vw,20px)] font-medium">
                <span>{s.from}</span>
                <span className="text-right">{s.to}</span>
              </div>
              <div
                role="meter"
                aria-label={`${s.from} to ${s.to}`}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={Math.round(pct)}
                className="relative h-6"
              >
                <span aria-hidden className="tone-line absolute inset-x-0 top-[11.25px] h-[1.5px] origin-left bg-ink" />
                <span
                  aria-hidden
                  className="tone-knob absolute top-0 size-6 -translate-x-1/2 rounded-full bg-green"
                  style={{ left: `${pct}%` }}
                />
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
