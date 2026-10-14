"use client";

import { useEffect, useLayoutEffect, useRef, useState, type RefObject } from "react";
import clsx from "clsx";
import { ScrollTrigger } from "@/lib/gsap";
import { useSmoothScroll } from "@/components/motion/SmoothScroll";

export type SectionTheme = "light" | "dark" | "tint";
export type SubNavSection = { id: string; label: string; theme?: SectionTheme };

type SubNavProps = { sections: SubNavSection[] };

function useActiveSection(sections: SubNavSection[]) {
  const [active, setActive] = useState(-1);
  useEffect(() => {
    const triggers = sections.map((s, i) =>
      ScrollTrigger.create({
        trigger: `#${s.id}`,
        start: "top 50%",
        end: "bottom 50%",
        onToggle: (self) => self.isActive && setActive(i),
        onLeaveBack: () => i === 0 && setActive(-1),
      }),
    );
    return () => triggers.forEach((t) => t.kill());
  }, [sections]);
  return active;
}

/**
 * Figma sub-menu (Colors 40000535:893): Outfit 18 · gap 8 at x88. Sits at y245 in the hero, then sticks at y120.
 * Inactive items inherit the page colour at 60%; active = Bold, Green on light/tint, Orange on dark. < 1024px: chip bar.
 */
/** Inactive labels sit on whatever section is behind them, so each one takes that section's ink. */
function useBehindDark(list: RefObject<HTMLUListElement | null>) {
  const [flags, setFlags] = useState<boolean[]>([]);
  useEffect(() => {
    const read = () => {
      const items = list.current?.querySelectorAll("li");
      if (!items?.length) return;
      const next = [...items].map((li) => {
        const r = li.getBoundingClientRect();
        const theme = document
          .elementsFromPoint(r.left + 12, r.top + r.height / 2)
          .map((el) => el.closest("[data-theme]"))
          .find(Boolean)
          ?.getAttribute("data-theme");
        return theme === "dark";
      });
      setFlags((prev) => (prev.length === next.length && prev.every((v, i) => v === next[i]) ? prev : next));
    };
    read();
    const trigger = ScrollTrigger.create({ start: 0, end: "max", onUpdate: read });
    window.addEventListener("scroll", read, { passive: true });
    window.addEventListener("resize", read);
    return () => {
      trigger.kill();
      window.removeEventListener("scroll", read);
      window.removeEventListener("resize", read);
    };
  }, [list]);
  return flags;
}

function useGoTo() {
  const { scrollTo } = useSmoothScroll();
  return (id: string) => {
    const section = document.getElementById(id);
    const heading = section?.querySelector("h1, h2");
    if (!(heading instanceof HTMLElement)) {
      scrollTo(`#${id}`);
      return;
    }
    const topGap = window.matchMedia("(min-width: 1024px)").matches ? 40 : 88;
    scrollTo(heading, { offset: -topGap });
  };
}

export function SubNavSidebar({ sections }: SubNavProps) {
  const active = useActiveSection(sections);
  const go = useGoTo();
  const list = useRef<HTMLUListElement>(null);
  const [bar, setBar] = useState({ y: 0, h: 0 });
  const onDark = useBehindDark(list);
  const dark = sections[active]?.theme === "dark";

  useLayoutEffect(() => {
    const item = list.current?.querySelector<HTMLElement>(`[data-index="${active}"]`);
    if (item) setBar({ y: item.offsetTop, h: item.offsetHeight });
  }, [active]);

  return (
      <aside className="pointer-events-none absolute inset-y-0 left-0 z-10 hidden w-sidebar lg:block">
        <nav aria-label="On this page" className="pointer-events-auto sticky top-[120px] mt-[245px] pl-gutter">
          <ul
            ref={list}
            className={clsx("relative flex flex-col gap-xs text-body", dark ? "motion-reduce:text-white" : "motion-reduce:text-ink")}
          >
            <span
              aria-hidden
              className={clsx(
                "absolute -left-4 w-0.5 rounded-full transition-[transform,height,opacity,background-color] duration-500 ease-out-expo",
                dark ? "bg-orange" : "bg-green",
                active < 0 && "opacity-0",
              )}
              style={{ height: bar.h, transform: `translateY(${bar.y}px)` }}
            />
            {sections.map((s, i) => (
              <li key={s.id} data-index={i}>
                <button
                  type="button"
                  onClick={() => go(s.id)}
                  aria-current={i === active ? "true" : undefined}
                  className={clsx(
                    "text-left",
                    i === active
                      ? clsx("font-bold", dark ? "text-orange" : "text-green")
                      : onDark[i]
                        ? "text-white/60 hover:text-white"
                        : "text-ink/60 hover:text-ink",
                  )}
                >
                  {s.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </aside>
  );
}

export function SubNavChips({ sections }: SubNavProps) {
  const active = useActiveSection(sections);
  const go = useGoTo();
  const chipBar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const chip = chipBar.current?.querySelector<HTMLElement>(`[data-index="${active}"]`);
    const bar = chipBar.current;
    if (!chip || !bar) return;
    bar.scrollTo({ left: chip.offsetLeft - (bar.clientWidth - chip.offsetWidth) / 2, behavior: "smooth" });
  }, [active]);

  return (
      <div
        ref={chipBar}
        className="sticky top-0 z-20 flex gap-xs overflow-x-auto border-b border-ink/10 bg-white/90 px-gutter py-sm text-ink backdrop-blur-md [scrollbar-width:none] lg:hidden"
      >
        {sections.map((s, i) => (
          <button
            key={s.id}
            type="button"
            data-index={i}
            onClick={() => go(s.id)}
            aria-current={i === active ? "true" : undefined}
            className={clsx(
              "min-h-11 shrink-0 rounded-full border px-4 text-body-3 whitespace-nowrap transition-colors",
              i === active ? "border-green bg-green text-white" : "border-ink/20",
            )}
          >
            {s.label}
          </button>
        ))}
      </div>
  );
}
