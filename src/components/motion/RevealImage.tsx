"use client";

import { useRef } from "react";
import Image from "next/image";
import clsx from "clsx";
import { gsap, useGSAP } from "@/lib/gsap";
import { ease } from "@/lib/motion";

type RevealImageProps = {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
  delay?: number;
};

/** ANIMATION_SPEC §6 image grids: clip reveal on enter + slow 1.05 zoom on hover. Size the box with `className`. */
export function RevealImage({ src, alt, sizes, className, delay = 0 }: RevealImageProps) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ delay, scrollTrigger: { trigger: root.current, start: "top 85%", once: true } });
        tl.fromTo(root.current, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.2, ease: ease.out })
          .from(".reveal-img-inner", { scale: 1.25, duration: 1.6, ease: ease.out }, 0);
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <div ref={root} className={clsx("group/img relative overflow-hidden rounded-media", className)}>
      <div className="reveal-img-inner absolute inset-0">
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          className="object-cover transition-transform duration-[1200ms] ease-out-expo group-hover/img:scale-105"
        />
      </div>
    </div>
  );
}
