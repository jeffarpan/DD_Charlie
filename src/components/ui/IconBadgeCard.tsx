import clsx from "clsx";
import { IconBadge, toneBg, type Tone } from "./IconBadge";

type IconBadgeCardProps = {
  title: string;
  body?: string;
  icon: string;
  tone?: Tone;
  ring?: Tone;
  className?: string;
  /** "large" = Figma Mission/Vision card (40000535:670): 100px badge, serif 40 title, px40 pt72 pb40. */
  size?: "default" | "large";
  iconSize?: { width: number; height: number };
};

/** Card with a circular icon badge overlapping the top edge (Figma 40000535:759 / 40000605:2653). */
export function IconBadgeCard({ title, body, icon, tone = "white", ring = "page", className, size = "default", iconSize }: IconBadgeCardProps) {
  const large = size === "large";
  return (
    <article
      className={clsx(
        "relative flex flex-col items-center gap-lg rounded-tile text-center",
        large ? "px-10 pt-xl6 pb-10" : "px-9 pt-xl6 pb-12",
        toneBg[tone],
        className,
      )}
    >
      <IconBadge
        icon={icon}
        ring={ring}
        variant={large ? "large" : "inner"}
        iconSize={iconSize}
        className={clsx("icon-badge absolute left-1/2 -translate-x-1/2", large ? "-top-[50px]" : "-top-10")}
      />
      <h3 className={clsx("font-serif text-balance whitespace-pre-line", large ? "text-[40px] leading-[0.89]" : "text-h5")}>{title}</h3>
      {body && <p className={clsx("text-muted", large ? "text-body-2" : "text-body-3")}>{body}</p>}
    </article>
  );
}
