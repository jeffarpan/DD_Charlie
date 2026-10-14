"use client";

import { createContext, useCallback, useContext, useEffect, useRef, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import { gsap } from "@/lib/gsap";
import { ease, prefersReducedMotion } from "@/lib/motion";
import { routes } from "@/content/site";

type TransitionApi = { navigate: (href: string) => void };

const TransitionContext = createContext<TransitionApi | null>(null);

export function usePageTransition(): TransitionApi {
  const ctx = useContext(TransitionContext);
  if (!ctx) throw new Error("usePageTransition must be used inside <PageTransition>");
  return ctx;
}

const brandTabs = (path: string) => path === routes.brandApplications || path.startsWith(`${routes.brandApplications}/`);

/** Green/coral curtain wipe between routes (~0.8s). Reduced motion → plain navigation. */
export function PageTransition({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const green = useRef<HTMLDivElement>(null);
  const coral = useRef<HTMLDivElement>(null);
  const busy = useRef(false);
  const first = useRef(true);
  const prevPath = useRef(pathname);

  const navigate = useCallback(
    (href: string) => {
      if (busy.current) return;
      if (prefersReducedMotion() || href === pathname) {
        router.push(href);
        return;
      }
      busy.current = true;
      gsap
        .timeline({ onComplete: () => router.push(href) })
        .set([coral.current, green.current], { yPercent: 100, autoAlpha: 1 })
        .to(coral.current, { yPercent: 0, duration: 0.45, ease: ease.inOut })
        .to(green.current, { yPercent: 0, duration: 0.45, ease: ease.inOut }, "-=0.3");
    },
    [pathname, router],
  );

  useEffect(() => {
    const from = prevPath.current;
    prevPath.current = pathname;
    if (first.current) {
      first.current = false;
      return;
    }
    // Tab URLs share one screen. Next still updates the path; don't jump back to the hero.
    if (brandTabs(from) && brandTabs(pathname)) return;
    window.scrollTo(0, 0);
    if (!busy.current) return;
    gsap
      .timeline({
        onComplete: () => {
          busy.current = false;
          gsap.set([coral.current, green.current], { autoAlpha: 0 });
        },
      })
      .to(green.current, { yPercent: -100, duration: 0.5, ease: ease.inOut, delay: 0.1 })
      .to(coral.current, { yPercent: -100, duration: 0.5, ease: ease.inOut }, "<0.08");
  }, [pathname]);

  return (
    <TransitionContext.Provider value={{ navigate }}>
      {children}
      <div aria-hidden className="pointer-events-none fixed inset-0 z-[90]">
        <div ref={coral} className="invisible absolute inset-0 bg-orange" />
        <div ref={green} className="invisible absolute inset-0 bg-green" />
      </div>
    </TransitionContext.Provider>
  );
}
