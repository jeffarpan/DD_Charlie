import clsx from "clsx";
import type { HomeCard as HomeCardData } from "@/content/home";
import { Button } from "@/components/ui/Button";
import { CropImage } from "@/components/ui/CropImage";
import { IconBadge } from "@/components/ui/IconBadge";
import { Magnetic } from "@/components/motion/Magnetic";

const toneBg: Record<HomeCardData["tone"], string> = {
  "light-gray": "bg-light-gray",
  "light-2": "bg-light-2",
  "light-4": "bg-light-4",
  "light-3": "bg-light-3",
};

type HomeCardProps = {
  card: HomeCardData;
  /** In normal document flow (no parent height): the card sizes itself instead of filling its slot. */
  flow?: boolean;
  className?: string;
};

/**
 * Figma card frames 40000595:341 / :449 / :458 / :467 — 1264×755, p80, gap 50, radius 15, badge 80 on the top edge.
 * Fills its parent's height (the parent sizes it to the viewport in the stack).
 */
export function HomeCard({ card, flow = false, className }: HomeCardProps) {
  return (
    <article
      className={clsx(
        flow ? "lg:aspect-[1264/755]" : "h-full",
        "home-card group/card relative flex flex-col gap-5 rounded-card p-5 pt-10 transition-transform duration-700 ease-out-expo hover:-translate-y-1.5 sm:p-8 sm:pt-12 lg:flex-row lg:items-center lg:gap-[3.47vw] lg:p-[min(5.56vw,80px)]",
        toneBg[card.tone],
        className,
      )}
    >
      <IconBadge
        variant="solid"
        icon={card.icon.src}
        iconInset={card.icon.inset}
        ring={card.tone}
        className="card-badge absolute -top-7 left-5 size-14! border-[7px]! sm:-top-10 sm:left-8 sm:size-20! sm:border-[10px]! lg:left-[min(5.56vw,80px)]"
      />

      <div className="card-copy flex min-w-0 flex-col items-start gap-3 sm:gap-6 lg:flex-1 lg:gap-[clamp(28px,3.47vw,50px)]">
        <h2 className="font-serif text-[clamp(32px,4.17vw,60px)] leading-[0.89]">{card.title}</h2>
        <div className="max-w-[475px] text-[15px] sm:text-body">
          <p className={clsx(card.leadBold && "font-bold")}>{card.lead}</p>
          <p className="mt-[1.25em]">{card.body}</p>
        </div>
        <Magnetic>
          <Button href={card.cta.href}>{card.cta.label}</Button>
        </Magnetic>
      </div>

      <div
        className={clsx(
          "card-media relative min-h-0 w-full flex-1 overflow-hidden rounded-media lg:h-full",
          flow && "max-lg:aspect-[4/3] max-lg:flex-none",
        )}
      >
        <div className="card-media-inner absolute inset-0">
          <CropImage
            src={card.image.src}
            alt={card.image.alt}
            crop={card.image.crop}
            sizes="(min-width:1024px) 37vw, 100vw"
            eager={!flow}
            className="transition-transform duration-1000 ease-out-expo group-hover/card:scale-105"
          />
        </div>
      </div>
    </article>
  );
}
