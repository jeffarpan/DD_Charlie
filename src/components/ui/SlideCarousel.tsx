"use client";

import { useState, type ReactNode } from "react";
import clsx from "clsx";

type SlideCarouselProps = {
  slides: ReactNode[];
  /** Number of dots shown in Figma (pages without a slide yet are disabled). */
  count: number;
  label: string;
  /** Active dot colour: green on light sections, orange on dark (Figma Ellipse 12). */
  tone?: "green" | "orange";
  className?: string;
};

/** Figma pagination (40000594:1818): 40px dots, gap 5, Inter 14; active 80% green / orange, others light grey. */
export function SlideCarousel({ slides, count, label, tone = "green", className }: SlideCarouselProps) {
  const [active, setActive] = useState(0);

  return (
    <div role="region" aria-roledescription="carousel" aria-label={label} className={clsx("flex flex-col items-center gap-10", className)}>
      <div className="grid w-full">
        {slides.map((slide, i) => (
          <div
            key={i}
            aria-hidden={i !== active}
            className={clsx(
              "col-start-1 row-start-1 transition-[opacity,translate] duration-700 ease-out-expo",
              i === active ? "opacity-100" : "pointer-events-none translate-y-4 opacity-0",
            )}
          >
            {slide}
          </div>
        ))}
      </div>
      <div className="flex items-center gap-px">
        {Array.from({ length: count }, (_, i) => {
          const available = i < slides.length;
          const current = i === active;
          return (
            <button
              key={i}
              type="button"
              disabled={!available}
              aria-current={current ? "true" : undefined}
              aria-label={available ? `Slide ${i + 1}` : `Slide ${i + 1} (coming soon)`}
              onClick={() => setActive(i)}
              className="group/dot flex size-11 items-center justify-center rounded-full disabled:cursor-not-allowed"
            >
              <span
                className={clsx(
                  "flex size-10 items-center justify-center rounded-full border text-body-3 transition-[background-color,scale] duration-300 group-enabled/dot:group-hover/dot:scale-110",
                  current
                    ? clsx("border-transparent text-white", tone === "orange" ? "bg-orange/80" : "bg-green/80")
                    : "border-dot-stroke/80 bg-dot/80 text-ink",
                )}
              >
                {i + 1}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
