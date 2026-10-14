import clsx from "clsx";
import { ways } from "@/content/home";
import { IconBadgeCard } from "@/components/ui/IconBadgeCard";

/** Figma Container 40000605:2652 — 3 × 275px tiles, gap 30. */
export function PrincipleCards({ className }: { className?: string }) {
  return (
    <div className={clsx("flex flex-wrap items-stretch justify-center gap-10 sm:gap-[30px]", className)}>
      {ways.principles.map((p) => (
        <IconBadgeCard
          key={p.title}
          className="principle-card w-full max-w-[275px]"
          title={p.title}
          icon={p.icon}
          tone={p.tone}
          ring={p.ring}
        />
      ))}
    </div>
  );
}
