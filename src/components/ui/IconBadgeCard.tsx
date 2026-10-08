import clsx from "clsx";
import { IconBadge, toneBg, type Tone } from "./IconBadge";

type IconBadgeCardProps = {
  title: string;
  body?: string;
  icon: string;
  tone?: Tone;
  ring?: Tone;
  className?: string;
};

/** Card with a circular icon badge overlapping the top edge (Figma 40000535:759 / 40000605:2653). */
export function IconBadgeCard({ title, body, icon, tone = "white", ring = "page", className }: IconBadgeCardProps) {
  return (
    <article
      className={clsx(
        "relative flex flex-col items-center gap-lg rounded-tile px-9 pt-xl6 pb-12 text-center",
        toneBg[tone],
        className,
      )}
    >
      <IconBadge icon={icon} ring={ring} className="absolute -top-10 left-1/2 -translate-x-1/2" />
      <h3 className="font-serif text-h5 text-balance">{title}</h3>
      {body && <p className="text-body-3 text-muted">{body}</p>}
    </article>
  );
}
