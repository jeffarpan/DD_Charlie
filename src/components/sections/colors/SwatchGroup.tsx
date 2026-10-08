"use client";

import { useRef, type ReactNode } from "react";
import clsx from "clsx";
import { gsap, useGSAP } from "@/lib/gsap";
import { ease } from "@/lib/motion";

/** ANIMATION_SPEC §6: swatch cards fly in overlapping (2nd card +60px, rotate 4° → 0), numbers scramble in. */
export function SwatchGroup({ children, className }: { children: ReactNode; className?: string }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const cards = gsap.utils.toArray<HTMLElement>(".swatch-fly", root.current);
        const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top 75%", once: true } });
        tl.fromTo(cards[0], { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 1, ease: ease.out });
        if (cards[1]) {
          tl.fromTo(
            cards[1],
            { autoAlpha: 0, x: 60, y: 60, rotation: 4 },
            { autoAlpha: 1, x: 0, y: 0, rotation: 0, duration: 1.1, ease: ease.out },
            0.18,
          );
        }
        gsap.utils.toArray<HTMLElement>("[data-scramble]", root.current).forEach((n, i) => {
          tl.to(n, { duration: 0.9, scrambleText: { text: n.textContent ?? "", chars: "0123456789", speed: 0.6 } }, 0.3 + (i % 13) * 0.025);
        });
        // cards are hidden by their fromTo above, so the wrapper can be revealed without a flash
        gsap.set(root.current, { autoAlpha: 1 });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <div ref={root} className={clsx("[&_.swatch-fly]:will-change-transform", className)} data-reveal>
      {children}
    </div>
  );
}
