"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { ease } from "@/lib/motion";
import { ways } from "@/content/home";
import { PrincipleCards } from "./PrincipleCards";

/** < 1024px: subtitle + principles follow the pinned stage in flow (desktop shows them inside the pin). */
export function WaysFlow() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference) and (max-width: 1023px)", () => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top 80%", once: true } });
        tl.from(".ways-subline", { autoAlpha: 0, y: 24, duration: 0.8, ease: ease.soft }).from(
          ".principle-card",
          { autoAlpha: 0, y: 40, duration: 0.9, ease: ease.soft, stagger: 0.12 },
          0.2,
        );
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} className="px-gutter pt-6 pb-[88px] motion-reduce:hidden lg:hidden">
      <p className="ways-subline text-center text-[20px] leading-[32px]">{ways.subline}</p>
      <PrincipleCards className="mt-16" />
    </section>
  );
}
