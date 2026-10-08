"use client";

import { useState } from "react";
import Image from "next/image";
import clsx from "clsx";
import { IconBadge } from "@/components/ui/IconBadge";

type WordsCardProps = {
  title: string;
  items: readonly string[];
  variant: "use" | "avoid";
};

const V = {
  use: {
    card: "bg-white",
    ring: "page",
    disc: "white",
    badge: { src: "/images/icons/check.svg", w: 35, h: 35 },
    row: "border-neutral-200 bg-neutral-100",
    hot: "border-green bg-green/8 font-bold text-green-dark",
  },
  avoid: {
    card: "bg-light-3",
    ring: "white",
    disc: "light-3",
    badge: { src: "/images/icons/close.svg", w: 35, h: 35 },
    row: "border-neutral-200 bg-white",
    hot: "border-orange bg-orange/8 font-bold text-orange-dark",
  },
} as const;

/**
 * Figma "Words we use / avoid" cards (40000535:2087 / :2137): radius 24, pt70 px30 pb30, serif 30 title, 100px badge
 * at top-left. Rows: radius 10, 1px border, gap 8. The highlighted row follows hover (Figma shows the last one).
 */
export function WordsCard({ title, items, variant }: WordsCardProps) {
  const v = V[variant];
  const [hot, setHot] = useState(items.length - 1);

  return (
    <div className={clsx("relative flex flex-col gap-lg rounded-tile px-[30px] pt-[70px] pb-[30px] text-ink", v.card)}>
      <IconBadge
        icon={v.badge.src}
        iconSize={{ width: v.badge.w, height: v.badge.h }}
        ring={v.ring}
        disc={v.disc}
        variant="large"
        className="icon-badge absolute -top-[50px] left-10"
      />
      <h3 className="font-serif text-[30px] leading-[0.89]">{title}</h3>
      <ul className="flex flex-col gap-xs" onMouseLeave={() => setHot(items.length - 1)}>
        {items.map((item, i) => (
          <li
            key={item}
            data-reveal
            onMouseEnter={() => setHot(i)}
            className={clsx(
              "flex items-center gap-2 rounded-media border p-[9px] text-body-3 transition-colors duration-300",
              i === hot ? v.hot : v.row,
            )}
          >
            {variant === "use" ? (
              <Image src="/images/icons/check-circle.svg" alt="" width={19.4247} height={19.4247} className="shrink-0" />
            ) : (
              <span className="flex size-[19.4px] shrink-0 items-center justify-center rounded-full bg-orange">
                <Image src="/images/icons/close-small-white.svg" alt="" width={10} height={10} />
              </span>
            )}
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
