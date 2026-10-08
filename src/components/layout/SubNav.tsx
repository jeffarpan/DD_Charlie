"use client";

import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import { ScrollTrigger } from "@/lib/gsap";
import { useSmoothScroll } from "@/components/motion/SmoothScroll";

export type SubNavSection = { id: string; label: string; theme?: "light" | "dark" | "tint" };

type SubNavProps = { sections: SubNavSection[] };

function useActiveSection(sections: SubNavSection[]) {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const triggers = sections.map((s, i) =>
      ScrollTrigger.create({
        trigger: `#${s.id}`,
        start: "top 50%",
        end: "bottom 50%",
        onToggle: (self) => self.isActive && setActive(i),
      }),
    );
    return () => triggers.forEach((t) => t.kill());
  }, [sections]);
  return active;
}

/** Sticky section nav. Desktop: left sidebar list (Figma x 88 / y 245). < 1024px: horizontal chip bar. */
export function SubNav({ sections }: SubNavProps) {
  const active = useActiveSection(sections);
  const { scrollTo } = useSmoothScroll();
  const chipBar = useRef<HTMLDivElement>(null);
  const dark = sections[active]?.theme === "dark";

  useEffect(() => {
    const chip = chipBar.current?.querySelector<HTMLElement>(`[data-index="${active}"]`);
    chip?.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
  }, [active]);

  const go = (id: string) => scrollTo(`#${id}`, { offset: -24 });

  return (
    <>
      <aside className="pointer-events-none absolute inset-y-0 left-0 z-10 hidden w-sidebar lg:block">
        <nav aria-label="On this page" className="pointer-events-auto sticky top-[92px] px-gutter pt-[93px]">
          <ul className="flex flex-col gap-xs text-body">
            {sections.map((s, i) => (
              <li key={s.id}>
                <button
                  type="button"
                  onClick={() => go(s.id)}
                  aria-current={i === active ? "true" : undefined}
                  className={clsx(
                    "relative text-left transition-colors duration-300",
                    i === active ? (dark ? "text-orange" : "text-green") : dark ? "text-white" : "text-ink",
                  )}
                >
                  <span
                    aria-hidden
                    className={clsx(
                      "absolute top-1/2 -left-5 h-px w-3 origin-left bg-current transition-transform duration-500 ease-out-expo",
                      i === active ? "scale-x-100" : "scale-x-0",
                    )}
                  />
                  {s.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </aside>

      <div
        ref={chipBar}
        className="sticky top-0 z-20 flex gap-xs overflow-x-auto border-b border-ink/10 bg-white/90 px-gutter py-sm backdrop-blur-md [scrollbar-width:none] lg:hidden"
      >
        {sections.map((s, i) => (
          <button
            key={s.id}
            type="button"
            data-index={i}
            onClick={() => go(s.id)}
            aria-current={i === active ? "true" : undefined}
            className={clsx(
              "shrink-0 rounded-full border px-4 py-1.5 text-body-3 whitespace-nowrap transition-colors",
              i === active ? "border-green bg-green text-white" : "border-ink/20 text-ink",
            )}
          >
            {s.label}
          </button>
        ))}
      </div>
    </>
  );
}
