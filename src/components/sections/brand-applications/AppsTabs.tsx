"use client";

import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import clsx from "clsx";
import { useSmoothScroll } from "@/components/motion/SmoothScroll";
import { StaggerReveal } from "@/components/motion/StaggerReveal";
import { SvgMask } from "@/components/ui/SvgMask";
import { appTabs, type AppTabId } from "@/content/brand-applications";

type AppsTabsProps = { initial: AppTabId; panels: Record<AppTabId, ReactNode> };

/**
 * Figma tab row 40000575:563 (Buttons: px16 py12, radius 12, stroke-fill/primary border, Label-2 14/20).
 * Active = Green fill + white. Each tab has its own URL (SITEMAP); switching swaps the bento in place and
 * updates the address bar without a navigation, so the hero and scroll position stay put.
 */
export function AppsTabs({ initial, panels }: AppsTabsProps) {
  const [active, setActive] = useState<AppTabId>(initial);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const { scrollTo } = useSmoothScroll();

  const select = (i: number) => {
    const tab = appTabs[i];
    const y = window.scrollY;
    setActive(tab.id);
    refs.current[i]?.focus({ preventScroll: true });
    window.history.replaceState(null, "", tab.href);
    // Next scrolls to the top when the tab URL changes. Put the page back where it was.
    const restore = () => scrollTo(y, { immediate: true });
    restore();
    requestAnimationFrame(restore);
    window.setTimeout(restore, 0);
    window.setTimeout(restore, 50);
  };

  const onKey = (e: KeyboardEvent, i: number) => {
    const last = appTabs.length - 1;
    const next = { ArrowRight: i === last ? 0 : i + 1, ArrowLeft: i === 0 ? last : i - 1, Home: 0, End: last }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    select(next);
  };

  return (
    <>
      <div role="tablist" aria-label="Brand applications" className="mt-5 flex flex-wrap gap-xs">
        {appTabs.map((tab, i) => {
          const on = tab.id === active;
          return (
            <button
              key={tab.id}
              ref={(el) => {
                refs.current[i] = el;
              }}
              id={`tab-${tab.id}`}
              role="tab"
              type="button"
              aria-selected={on}
              aria-controls={`panel-${tab.id}`}
              tabIndex={on ? 0 : -1}
              onClick={() => select(i)}
              onKeyDown={(e) => onKey(e, i)}
              className={clsx(
                "flex items-center gap-xs rounded-btn border border-stroke-primary px-4 py-sm text-body-3 tracking-[-0.16px] transition-colors duration-300",
                on ? "bg-green text-white" : "text-ink hover:border-green hover:text-green",
              )}
            >
              <SvgMask src={tab.icon} ratio={1} className="size-5" />
              {tab.label}
            </button>
          );
        })}
      </div>
      <div role="tabpanel" id={`panel-${active}`} aria-labelledby={`tab-${active}`} className="mt-10 lg:mt-[60px]">
        <StaggerReveal key={active}>{panels[active]}</StaggerReveal>
      </div>
    </>
  );
}
