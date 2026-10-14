"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import clsx from "clsx";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { navbar, routes } from "@/content/site";
import { TransitionLink } from "@/components/motion/TransitionLink";
import { Magnetic } from "@/components/motion/Magnetic";
import { AudioToggle } from "@/components/ui/AudioToggle";
import { LOGO_WORDMARK, SvgMask } from "@/components/ui/SvgMask";

type NavbarProps = {
  menuOpen: boolean;
  onMenuToggle: (origin: { x: number; y: number }) => void;
};

function LogoAndBurger({ menuOpen, onMenuToggle }: NavbarProps) {
  return (
    <div className="flex items-center gap-[var(--nav-gap)]">
      <TransitionLink href={routes.home} aria-label={navbar.logoAlt} className="block">
        <SvgMask {...LOGO_WORDMARK} className="h-[var(--nav-logo)] text-green" />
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
  );
}

function SearchButton() {
  return (
    <button type="button" aria-label={navbar.searchLabel} className="size-[var(--nav-ctl)] shrink-0">
      <Image src="/images/icons/search.svg" alt="" width={52} height={52} loading="eager" className="size-full" />
    </button>
  );
}

/**
 * Figma Navbar 40000595:306 — logo + hamburger left, audio + search right. Hides on scroll down.
 * Inner pages ≥1024 (Figma 40000535:903): logo + hamburger sit fixed in the sidebar, search scrolls away top-right.
 */
export function Navbar(props: NavbarProps) {
  const bar = useRef<HTMLElement>(null);
  const logoWrap = useRef<HTMLDivElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [logoClear, setLogoClear] = useState(true);
  const inner = usePathname() !== routes.home;

  useGSAP(() => {
    const el = bar.current;
    if (!el) return;
    const st = ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => {
        const past = self.scroll() > el.offsetHeight;
        setScrolled(self.scroll() > 4);
        const nav = document.querySelector("aside nav");
        const logo = logoWrap.current;
        if (nav && logo) {
          const hit = nav.getBoundingClientRect().top < logo.getBoundingClientRect().bottom - 2;
          setLogoClear((clear) => (clear === !hit ? clear : !hit));
        }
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
      <div aria-hidden className={clsx("h-[var(--nav-h)]", inner && "lg:hidden")} />
      <header
        ref={bar}
        className={clsx(
          "fixed inset-x-0 top-0 z-50 flex h-[var(--nav-h)] items-center justify-between px-gutter transition-colors duration-300",
          scrolled ? "bg-white/85 backdrop-blur-md" : "bg-white",
          inner && "lg:hidden",
        )}
      >
        <LogoAndBurger {...props} />
        <div className="flex items-center gap-[clamp(8px,0.972vw,14px)]">
          <Magnetic>
            <AudioToggle />
          </Magnetic>
          <SearchButton />
        </div>
      </header>

      {inner && (
        <>
          <div
            ref={logoWrap}
            className={clsx(
              "fixed top-[calc(var(--nav-py)+(var(--nav-ctl)-var(--nav-logo))/2)] left-gutter z-50 hidden transition-opacity duration-300 lg:block",
              logoClear ? "opacity-100" : "pointer-events-none opacity-0",
            )}
          >
            <LogoAndBurger {...props} />
          </div>
          <div className="absolute top-[var(--nav-py)] right-gutter z-40 hidden lg:block">
            <SearchButton />
          </div>
        </>
      )}
    </>
  );
}
