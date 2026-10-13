"use client";

import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import { gsap, useGSAP } from "@/lib/gsap";
import { ease, prefersReducedMotion } from "@/lib/motion";
import { menu, navbar, routes } from "@/content/site";
import { TransitionLink } from "@/components/motion/TransitionLink";
import { LOGO_WORDMARK, SvgMask } from "@/components/ui/SvgMask";

type MenuProps = {
  open: boolean;
  origin: { x: number; y: number };
  onClose: () => void;
};

/** Full-screen menu (Figma 40000535:1817, hover behaviour from component 108:205). */
export function Menu({ open, origin, onClose }: MenuProps) {
  const root = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const [hovered, setHovered] = useState<number | null>(null);
  const originRef = useRef(origin);
  originRef.current = origin;
  const mounted = useRef(false);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      if (!mounted.current) {
        mounted.current = true;
        if (!open) return;
      }
      const show = open;
      const at = `at ${originRef.current.x}px ${originRef.current.y}px`;
      if (prefersReducedMotion()) {
        gsap.set(el, { autoAlpha: show ? 1 : 0, clipPath: "none" });
        return;
      }
      if (show) {
        gsap
          .timeline()
          .set(el, { autoAlpha: 1 })
          .fromTo(el, { clipPath: `circle(0% ${at})` }, { clipPath: `circle(150% ${at})`, duration: 0.9, ease: ease.inOut })
          .fromTo(".menu-link", { yPercent: 110 }, { yPercent: 0, duration: 1, ease: ease.out, stagger: 0.07 }, "-=0.45")
          .fromTo(".menu-line", { scale: 0 }, { scale: 1, duration: 1, ease: ease.out }, "<");
      } else {
        gsap.to(el, {
          clipPath: `circle(0% ${at})`,
          duration: 0.6,
          ease: ease.inOut,
          onComplete: () => {
            gsap.set(el, { autoAlpha: 0 });
          },
        });
      }
    },
    { scope: root, dependencies: [open], revertOnUpdate: false },
  );

  useEffect(() => {
    if (!open) return;
    setHovered(null);
    closeBtn.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const subLinks = hovered === null ? [] : menu[hovered].children;

  return (
    <div
      ref={root}
      id="site-menu"
      role="dialog"
      aria-modal="true"
      aria-hidden={!open}
      inert={!open}
      className="invisible fixed inset-0 z-[60] overflow-hidden bg-green text-white"
      data-lenis-prevent
    >
      <span aria-hidden className="menu-line absolute inset-y-0 left-[392px] hidden w-px origin-top bg-light-1/40 lg:block" />
      <span aria-hidden className="menu-line absolute top-[31%] left-0 hidden h-px w-[392px] origin-left bg-light-1/40 lg:block" />
      <span aria-hidden className="menu-line absolute top-[78%] left-0 hidden h-px w-[392px] origin-left bg-light-1/40 lg:block" />

      <div className="flex h-[var(--nav-h)] shrink-0 items-center gap-[24px] px-gutter">
        <TransitionLink href={routes.home} onClick={onClose} aria-label={navbar.logoAlt}>
          <SvgMask {...LOGO_WORDMARK} className="h-[var(--nav-logo)] text-white" />
        </TransitionLink>
        <button
          ref={closeBtn}
          type="button"
          onClick={onClose}
          aria-label={navbar.closeLabel}
          className="relative h-8 w-[38px] rounded-[3px] border border-white transition-colors hover:bg-white/15"
        >
          <span className="absolute top-1/2 left-1/2 h-[2px] w-[22px] -translate-1/2 rotate-[40.64deg] rounded-[2px] bg-white" />
          <span className="absolute top-1/2 left-1/2 h-[2px] w-[22px] -translate-1/2 -rotate-[40.64deg] rounded-[2px] bg-white" />
        </button>
      </div>

      <div className="flex h-[calc(100dvh-var(--nav-h))] min-h-0 gap-5 px-gutter pt-2 pb-8 lg:pr-[4.3vw] lg:pb-10" onPointerLeave={() => setHovered(null)}>
        <ul className="hidden w-[333px] shrink-0 flex-col justify-center gap-xs lg:flex" aria-label="Sub pages">
          {subLinks.map((link, i) => (
            <li key={link.href} className="menu-sub" style={{ animation: `menu-sub-in 0.4s ${i * 0.04}s both` }}>
              <TransitionLink href={link.href} onClick={onClose} className="text-[30px] hover:underline">
                {link.label}
              </TransitionLink>
            </li>
          ))}
        </ul>
        <nav className="flex min-h-0 flex-1 flex-col justify-between py-6 text-right lg:py-10">
          {menu.map((item, i) => (
            <div key={item.href} className="overflow-hidden py-[0.06em]">
              <TransitionLink
                href={item.href}
                onClick={onClose}
                onPointerEnter={() => setHovered(i)}
                onFocus={() => setHovered(i)}
                className={clsx(
                  "menu-link inline-block font-serif text-[clamp(32px,min(11vw,11vh),118px)] leading-none whitespace-nowrap text-light-1 transition-[opacity,filter] duration-300 lg:text-[clamp(40px,min(8.2vw,12vh),118px)]",
                  hovered !== null && hovered !== i && "opacity-40 blur-[3.1px]",
                )}
              >
                {item.label}
              </TransitionLink>
            </div>
          ))}
        </nav>
      </div>
    </div>
  );
}
