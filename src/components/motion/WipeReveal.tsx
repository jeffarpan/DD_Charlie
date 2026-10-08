"use client";

import { useRef, type ReactNode } from "react";
import clsx from "clsx";
import { gsap, useGSAP } from "@/lib/gsap";
import { ease } from "@/lib/motion";

const FROM = {
  left: "inset(0% 100% 0% 0%)",
  up: "inset(100% 0% 0% 0%)",
} as const;

type WipeRevealProps = {
  children: ReactNode;
  className?: string;
  from?: keyof typeof FROM;
  delay?: number;
};

/** Logo artwork reveal: clip-path wipe on scroll-in (left → right or bottom → top). Static under reduced motion. */
export function WipeReveal({ children, className, from = "left", delay = 0 }: WipeRevealProps) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          root.current,
          { clipPath: FROM[from] },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.4,
            delay,
            ease: ease.out,
            scrollTrigger: { trigger: root.current, start: "top 85%", once: true },
          },
        );
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <div ref={root} className={clsx(className)}>
      {children}
    </div>
  );
}
