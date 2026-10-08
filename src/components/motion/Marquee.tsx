"use client";

import { useRef, type ReactNode } from "react";
import clsx from "clsx";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

type MarqueeProps = {
  children: ReactNode;
  className?: string;
  /** Pixels per second at rest. */
  speed?: number;
  /** Number of copies rendered (needs enough to cover 2× viewport). */
  repeat?: number;
  /** Max skew in degrees on fast scroll (spec: ±8). */
  maxSkew?: number;
};

/** Infinite marquee whose speed + direction follow scroll velocity, with velocity skew. */
export function Marquee({ children, className, speed = 80, repeat = 4, maxSkew = 8 }: MarqueeProps) {
  const root = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = track.current;
      if (!el) return;
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        let x = 0;
        let direction = 1;
        let boost = 0;
        const skewTo = gsap.quickTo(el, "skewX", { duration: 0.5, ease: "power3.out" });

        const st = ScrollTrigger.create({
          trigger: root.current,
          start: "top bottom",
          end: "bottom top",
          onUpdate: (self) => {
            const v = self.getVelocity();
            direction = self.direction;
            boost = Math.min(Math.abs(v) / 4, 1200);
            skewTo(gsap.utils.clamp(-maxSkew, maxSkew, v / -300));
          },
        });

        const tick = (_t: number, deltaMs: number) => {
          const half = el.scrollWidth / repeat;
          if (!half) return;
          x -= ((speed + boost) * direction * deltaMs) / 1000;
          boost *= 0.92;
          x = gsap.utils.wrap(-half, 0, x);
          gsap.set(el, { x });
          if (Math.abs(boost) < 1) skewTo(0);
        };
        gsap.ticker.add(tick);

        return () => {
          gsap.ticker.remove(tick);
          st.kill();
        };
      });

      return () => mm.revert();
    },
    { scope: root, dependencies: [speed, repeat, maxSkew] },
  );

  return (
    <div ref={root} className={clsx("overflow-hidden", className)}>
      <div ref={track} className="flex w-max will-change-transform">
        {Array.from({ length: repeat }, (_, i) => (
          <div key={i} aria-hidden={i > 0} className="shrink-0">
            {children}
          </div>
        ))}
      </div>
    </div>
  );
}
