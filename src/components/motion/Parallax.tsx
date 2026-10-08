"use client";

import { useRef, type ReactNode } from "react";
import clsx from "clsx";
import { gsap, useGSAP } from "@/lib/gsap";

type ParallaxProps = {
  children: ReactNode;
  className?: string;
  /** yPercent travelled across the viewport, e.g. -20 moves the child up 20% while scrolling past. */
  speed?: number;
  /** Optional inner zoom-out (e.g. 1.15 → 1) while scrolling. */
  scaleFrom?: number;
};

export function Parallax({ children, className, speed = -15, scaleFrom }: ParallaxProps) {
  const wrap = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          inner.current,
          { yPercent: -speed / 2, scale: scaleFrom ?? 1 },
          {
            yPercent: speed / 2,
            scale: 1,
            ease: "none",
            scrollTrigger: { trigger: wrap.current, start: "top bottom", end: "bottom top", scrub: true },
          },
        );
      });
      return () => mm.revert();
    },
    { scope: wrap, dependencies: [speed, scaleFrom] },
  );

  return (
    <div ref={wrap} className={clsx("relative overflow-hidden", className)}>
      <div ref={inner} className="absolute -inset-y-[12%] inset-x-0 will-change-transform">
        {children}
      </div>
    </div>
  );
}
