"use client";

import { useRef } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { gsap, useGSAP } from "@/lib/gsap";
import { footer } from "@/content/site";
import { Magnetic } from "@/components/motion/Magnetic";
import { useSmoothScroll } from "@/components/motion/SmoothScroll";

/** Figma Footer 40000595:423 — Ink bg, cropped antler line art, "Back to top". */
export function Footer() {
  const root = useRef<HTMLElement>(null);
  const { scrollTo } = useSmoothScroll();
  const ruled = usePathname() !== "/";

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          ".footer-antler",
          { "--draw": "0deg" },
          {
            "--draw": "360deg",
            duration: 2.4,
            ease: "power2.inOut",
            immediateRender: false,
            scrollTrigger: { trigger: root.current, start: "top 85%", once: true },
          },
        );
        gsap.from(".footer-top", {
          y: 24,
          duration: 1,
          ease: "expo.out",
          immediateRender: false,
          scrollTrigger: { trigger: root.current, start: "top 80%", once: true },
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <footer
      ref={root}
      className="relative isolate flex h-[clamp(320px,35.42vw,510px)] items-center justify-end overflow-hidden bg-ink px-gutter"
    >
      {ruled && <span aria-hidden className="absolute inset-y-0 left-sidebar z-20 hidden w-px bg-white/40 lg:block" />}
      <div
        aria-hidden
        className="footer-antler pointer-events-none absolute top-[-14.83vw] left-[-32.78vw] z-0 aspect-[1512/1346] w-[105vw] max-lg:top-[-30vw] max-lg:left-[-70vw] max-lg:w-[170vw]"
        style={{
          WebkitMaskImage: "url(/svg/footer-antler.svg)",
          maskImage: "url(/svg/footer-antler.svg)",
          WebkitMaskSize: "100% 100%",
          maskSize: "100% 100%",
          background: "conic-gradient(from 200deg at 45% 60%, var(--color-white) var(--draw, 360deg), transparent 0)",
        }}
      />
      <Magnetic className="footer-top relative z-10">
        <button
          type="button"
          onClick={() => scrollTo(0)}
          className="group/top flex items-center gap-5 font-serif text-[clamp(24px,2.22vw,32px)] leading-[0.89] text-white lg:gap-10"
        >
          {footer.backToTop}
          <Image
            src="/images/icons/arrow-up.svg"
            alt=""
            width={24}
            height={24}
            className="transition-transform duration-500 ease-out-expo group-hover/top:-translate-y-1.5"
          />
        </button>
      </Magnetic>
    </footer>
  );
}
