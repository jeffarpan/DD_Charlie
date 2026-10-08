"use client";

import { useRef, type ReactNode } from "react";
import clsx from "clsx";
import { gsap, useGSAP } from "@/lib/gsap";
import { SubNavChips, SubNavSidebar, type SectionTheme, type SubNavSection } from "./SubNav";

type InnerPageShellProps = {
  hero: ReactNode;
  sections: SubNavSection[];
  children: ReactNode;
};

const THEME_VARS: Record<SectionTheme, [bg: string, fg: string]> = {
  light: ["--color-white", "--color-ink"],
  dark: ["--color-ink", "--color-white"],
  tint: ["--color-light-1", "--color-ink"],
};

/**
 * Inner page layout (Figma Colors 40000535:885): 440px sidebar with sticky sub-nav + content column and a 1px
 * divider. Sections run full-bleed under the sidebar (use <ShellSection>). With motion on, the page colour is
 * interpolated between section themes as each one scrolls in (ANIMATION_SPEC §6).
 */
export function InnerPageShell({ hero, sections, children }: InnerPageShellProps) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const css = getComputedStyle(document.documentElement);
        const colors = (t: SectionTheme) => {
          const [bg, fg] = THEME_VARS[t];
          return { backgroundColor: css.getPropertyValue(bg).trim(), color: css.getPropertyValue(fg).trim() };
        };
        el.classList.add("shell-live");
        gsap.set(el, colors("light"));

        let prev: SectionTheme = "light";
        gsap.utils.toArray<HTMLElement>("[data-theme]", el).forEach((sec) => {
          const cur = (sec.dataset.theme ?? "light") as SectionTheme;
          if (cur !== prev) {
            gsap.fromTo(el, colors(prev), {
              ...colors(cur),
              ease: "none",
              immediateRender: false,
              scrollTrigger: { trigger: sec, start: "top 65%", end: "top 20%", scrub: true },
            });
          }
          prev = cur;
        });
        return () => el.classList.remove("shell-live");
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <div ref={root} className="relative">
      <span aria-hidden className="absolute inset-y-0 left-sidebar z-20 hidden w-px bg-current/40 lg:block" />
      <SubNavSidebar sections={sections} />
      <div className="lg:pl-sidebar">{hero}</div>
      <SubNavChips sections={sections} />
      {children}
    </div>
  );
}

const themeBg: Record<SectionTheme, string> = { light: "bg-white text-ink", dark: "bg-ink text-white", tint: "bg-light-1 text-ink" };

type ShellSectionProps = {
  id: string;
  theme?: SectionTheme;
  className?: string;
  /** Wide card layout (Typography specimens): column starts 37px right of the divider, 879 wide. */
  wide?: boolean;
  children: ReactNode;
};

/** Figma section frame: content column starts 48px right of the divider, 867 wide, 120px vertical padding. */
export function ShellSection({ id, theme = "light", className, wide, children }: ShellSectionProps) {
  return (
    <section id={id} data-theme={theme} className={clsx(themeBg[theme], "scroll-mt-16 overflow-x-clip lg:pl-sidebar")}>
      <div className={clsx("px-gutter py-xl6 lg:py-[120px] lg:pr-gutter", wide ? "lg:pl-[37px]" : "lg:pl-[48px]", className)}>
        <div className={wide ? "max-w-[879px]" : "max-w-[867px]"}>{children}</div>
      </div>
    </section>
  );
}
