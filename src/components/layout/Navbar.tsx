"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import clsx from "clsx";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { navbar, routes } from "@/content/site";
import { TransitionLink } from "@/components/motion/TransitionLink";
import { Magnetic } from "@/components/motion/Magnetic";
import { AudioToggle } from "@/components/ui/AudioToggle";

type NavbarProps = {
  menuOpen: boolean;
  onMenuToggle: (origin: { x: number; y: number }) => void;
};

/** Figma Navbar 40000595:306 — logo + hamburger left, audio + search right. Hides on scroll down. */
export function Navbar({ menuOpen, onMenuToggle }: NavbarProps) {
  const bar = useRef<HTMLElement>(null);
  const [scrolled, setScrolled] = useState(false);

  useGSAP(() => {
    const el = bar.current;
    if (!el) return;
    const st = ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => {
        const past = self.scroll() > el.offsetHeight;
        setScrolled(self.scroll() > 4);
        gsap.to(el, {
          yPercent: past && self.direction === 1 ? -100 : 0,
          duration: 0.5,
          ease: "power3.out",
          overwrite: "auto",
        });
      },
    });
    return () => st.kill();
  });

  return (
    <>
      <div aria-hidden className="h-[var(--nav-h)]" />
      <header
        ref={bar}
        className={clsx(
          "fixed inset-x-0 top-0 z-50 flex h-[var(--nav-h)] items-center justify-between border-b border-ink/40 px-gutter transition-colors duration-300",
          scrolled ? "bg-white/85 backdrop-blur-md" : "bg-white",
        )}
      >
        <div className="flex items-center gap-4 lg:gap-[29px]">
          <TransitionLink href={routes.home} aria-label={navbar.logoAlt} className="block">
            <Image
              src="/images/brand/logo-green.png"
              alt={navbar.logoAlt}
              width={202}
              height={40}
              priority
              className="h-[30px] w-auto lg:h-10"
            />
          </TransitionLink>
          <button
            type="button"
            aria-label={navbar.menuLabel}
            aria-expanded={menuOpen}
            aria-controls="site-menu"
            onClick={(e) => {
              const r = e.currentTarget.getBoundingClientRect();
              onMenuToggle({ x: r.left + r.width / 2, y: r.top + r.height / 2 });
            }}
            className="group/burger flex w-7 flex-col gap-[5px] py-1"
          >
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className={clsx(
                  "h-1 rounded-[2px] bg-green transition-[width] duration-300 ease-out-expo",
                  i === 1 ? "w-full group-hover/burger:w-1/2" : "w-full",
                )}
              />
            ))}
          </button>
        </div>
        <div className="flex items-center gap-2 sm:gap-[14px]">
          <Magnetic>
            <AudioToggle className="max-sm:h-11 max-sm:w-11" />
          </Magnetic>
          <button type="button" aria-label={navbar.searchLabel} className="size-11 shrink-0 sm:size-[52px]">
            <Image src="/images/icons/search.svg" alt="" width={52} height={52} />
          </button>
        </div>
      </header>
    </>
  );
}
