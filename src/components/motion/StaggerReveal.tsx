"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { ease, REDUCED_MOTION_QUERY } from "@/lib/motion";

type StaggerRevealProps = {
  children: ReactNode;
  className?: string;
  /** Selector (inside the wrapper) of the items to stagger. Mark them `data-reveal` so they stay hidden before hydration. */
  items?: string;
  start?: string;
};

/**
 * Card groups: items rise 40px + fade in with 0.12s stagger; any `.icon-badge` inside pops (scale 0 → 1, back.out).
 * Reduced motion: 0.2s fade only.
 */
export function StaggerReveal({ children, className, items = "[data-reveal]", start = "top 80%" }: StaggerRevealProps) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(REDUCED_MOTION_QUERY, () => {
        gsap.fromTo(items, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.2 });
      });
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start, once: true } });
        tl.fromTo(items, { y: 40, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1, ease: ease.out, stagger: 0.12 });
        if (root.current?.querySelector(".icon-badge")) {
          tl.from(".icon-badge", { scale: 0, duration: 0.7, ease: ease.pop, stagger: 0.12 }, 0.25);
        }
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <div ref={root} className={className}>
      {children}
    </div>
  );
}
