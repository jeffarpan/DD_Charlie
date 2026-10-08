"use client";

import { useRef, type MouseEvent, type PointerEvent } from "react";
import clsx from "clsx";
import { gsap } from "@/lib/gsap";
import { isTouchDevice, prefersReducedMotion } from "@/lib/motion";
import { copyToast, type Swatch } from "@/content/colors";
import { showToast } from "@/components/ui/Toast";

const bg: Record<Swatch["token"], string> = {
  green: "bg-green",
  orange: "bg-orange",
  purple: "bg-purple",
  yellow: "bg-yellow",
  ink: "bg-ink border border-ink",
  white: "bg-white border border-ink",
};

const ROWS = [
  ["HEX:", "hex"],
  ["RGB:", "rgb"],
  ["HSL:", "hsl"],
  ["CMYK:", "cmyk"],
] as const;

function Spec({ swatch }: { swatch: Swatch }) {
  return (
    <dl className="grid grid-cols-[auto_auto] gap-x-5 gap-y-[10px] text-body">
      {ROWS.map(([label, key]) => (
        <div key={key} className="contents">
          <dt className="font-bold">{label}</dt>
          <dd className="flex gap-5 uppercase">
            {(key === "hex" ? [swatch.hex] : swatch[key]).map((v, i) => (
              <span key={i} data-scramble className="tabular-nums">
                {v}
              </span>
            ))}
          </dd>
        </div>
      ))}
    </dl>
  );
}

type SwatchCardProps = {
  swatch: Swatch;
  /** Name before the spec table (Figma: Hot Coral, Marigold, White). */
  nameFirst?: boolean;
  className?: string;
};

/** Figma swatch card (e.g. 40000535:933): radius 20, p40, Outfit Bold 28 name + spec table. Click copies HEX. */
export function SwatchCard({ swatch, nameFirst = false, className }: SwatchCardProps) {
  const card = useRef<HTMLButtonElement>(null);

  const onMove = (e: PointerEvent<HTMLButtonElement>) => {
    const el = card.current;
    if (!el || prefersReducedMotion() || isTouchDevice()) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    gsap.to(el, { rotationY: px * 12, rotationX: -py * 12, y: -8, transformPerspective: 900, duration: 0.5, ease: "power3.out" });
  };
  const onLeave = () => {
    if (card.current) gsap.to(card.current, { rotationY: 0, rotationX: 0, y: 0, duration: 0.7, ease: "elastic.out(1,0.6)" });
  };

  const onClick = (e: MouseEvent<HTMLButtonElement>) => {
    navigator.clipboard?.writeText(swatch.hex.toUpperCase()).catch(() => undefined);
    showToast(copyToast(swatch.hex));
    const el = card.current;
    if (!el || prefersReducedMotion()) return;
    const r = el.getBoundingClientRect();
    const dot = document.createElement("span");
    dot.className = "pointer-events-none absolute size-4 -translate-1/2 rounded-full bg-current opacity-30";
    dot.style.left = `${e.clientX - r.left || r.width / 2}px`;
    dot.style.top = `${e.clientY - r.top || r.height / 2}px`;
    el.appendChild(dot);
    gsap.to(dot, { scale: (Math.max(r.width, r.height) / 16) * 2.2, opacity: 0, duration: 0.9, ease: "power2.out", onComplete: () => dot.remove() });
  };

  const name = <span className="text-[28px] leading-normal font-bold">{swatch.name}</span>;

  return (
    <button
      ref={card}
      type="button"
      data-cursor="Copy"
      aria-label={`${swatch.name} ${swatch.hex.toUpperCase()} — copy HEX`}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      onClick={onClick}
      className={clsx(
        "swatch-card relative flex w-full flex-wrap gap-6 overflow-hidden rounded-swatch p-6 text-left will-change-transform sm:flex-nowrap sm:p-10",
        bg[swatch.token],
        swatch.onDark ? "text-white" : "text-ink",
        className,
      )}
    >
      {nameFirst && name}
      <Spec swatch={swatch} />
      {!nameFirst && name}
    </button>
  );
}
