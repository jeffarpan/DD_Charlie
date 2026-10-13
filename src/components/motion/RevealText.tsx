"use client";

import { useRef, type ElementType, type ReactNode } from "react";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { dur, ease, stagger as staggerTokens, REDUCED_MOTION_QUERY } from "@/lib/motion";

type RevealTextProps = {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  /** "lines" = SplitText line-mask reveal (headings). "fade" = fade + y for body copy. */
  mode?: "lines" | "fade";
  delay?: number;
  /** Play immediately instead of on scroll (e.g. above-the-fold). */
  immediate?: boolean;
  start?: string;
};

export function RevealText({
  as: Tag = "div",
  children,
  className,
  mode = "lines",
  delay = 0,
  immediate = false,
  start = "top 85%",
}: RevealTextProps) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();

      mm.add(REDUCED_MOTION_QUERY, () => {
        gsap.fromTo(el, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.2, delay });
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const scrollTrigger = immediate ? undefined : { trigger: el, start, once: true };

        if (mode === "fade") {
          gsap.fromTo(
            el,
            { autoAlpha: 0, y: 24 },
            { autoAlpha: 1, y: 0, duration: 0.8, ease: ease.soft, delay, scrollTrigger },
          );
          return;
        }

        gsap.set(el, { autoAlpha: 1 });
        const split = SplitText.create(el, {
          type: "lines",
          mask: "lines",
          linesClass: "split-line",
          autoSplit: true,
          onSplit: (self) =>
            gsap.from(self.lines, {
              yPercent: 100,
              duration: dur.lg,
              ease: ease.out,
              stagger: staggerTokens.lines,
              delay,
              scrollTrigger,
            }),
        });
        return () => split.revert();
      });

      return () => mm.revert();
    },
    { scope: ref, dependencies: [mode, delay, immediate, start] },
  );

  return (
    <Tag ref={ref} className={className} data-reveal="">
      {children}
    </Tag>
  );
}
