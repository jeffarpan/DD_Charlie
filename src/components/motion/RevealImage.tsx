"use client";

import { useRef, type ReactNode } from "react";
import clsx from "clsx";
import { gsap, useGSAP } from "@/lib/gsap";
import { ease } from "@/lib/motion";
import { CropImage, type Crop } from "@/components/ui/CropImage";

type RevealImageProps = {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
  delay?: number;
  /** Figma image-fill crop (see CropImage). */
  crop?: Crop;
  /** Overlay content (captions, script labels) rendered above the image. */
  children?: ReactNode;
};

/** ANIMATION_SPEC §6 image grids: clip reveal on enter + slow 1.05 zoom on hover. Size the box with `className`. */
export function RevealImage({ src, alt, sizes, className, delay = 0, crop, children }: RevealImageProps) {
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
    <div ref={root} className={clsx("group/img relative isolate overflow-hidden rounded-media", className)}>
      <div className="reveal-img-inner absolute inset-0 -z-10">
        <CropImage
          src={src}
          alt={alt}
          sizes={sizes}
          crop={crop}
          imgClassName="transition-transform duration-[1200ms] ease-out-expo group-hover/img:scale-105"
        />
      </div>
      {children}
    </div>
  );
}
