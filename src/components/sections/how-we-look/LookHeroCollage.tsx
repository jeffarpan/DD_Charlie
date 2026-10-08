import { RevealImage } from "@/components/motion/RevealImage";
import { lookHero } from "@/content/how-we-look";

function Copy({ lines, className }: { lines: readonly string[]; className?: string }) {
  return (
    <div className={className}>
      {lines.map((p, i) => (
        <p key={p} className={i > 0 ? "mt-[1.4em]" : undefined}>
          {p}
        </p>
      ))}
    </div>
  );
}

/**
 * Figma How We Look hero collage 40000535:2376 (855 wide, 142px under the grid line):
 * [copy 428w + sign 491×343 | monitor 339×405] / [cards 283×487 | right copy 532w + tablet 545×269], 25px gaps, bottom-aligned.
 */
export function LookHeroCollage() {
  const { intro, images } = lookHero;
  return (
    <div className="flex flex-col gap-[25px] pb-10 lg:ml-auto lg:max-w-[855px] lg:pt-[85px] lg:pb-[99px]">
      <div className="grid gap-[25px] md:grid-cols-[491fr_339fr] md:items-end">
        <div className="flex flex-col gap-[34px]">
          <Copy lines={intro[0]} className="max-w-[428px] text-body" />
          <RevealImage {...images.sign} sizes="(min-width:768px) 491px, 100vw" className="aspect-[491/343]" />
        </div>
        <RevealImage
          {...images.monitor}
          sizes="(min-width:768px) 339px, 100vw"
          crop={{ top: "0%", left: "-32.45%", width: "199.12%", height: "100%" }}
          className="aspect-[339/405]"
          delay={0.1}
        />
      </div>
      <div className="grid gap-[25px] md:grid-cols-[283fr_545fr] md:items-end">
        <RevealImage
          {...images.cards}
          sizes="(min-width:768px) 283px, 100vw"
          crop={{ top: "0%", left: "-64.19%", width: "228.38%", height: "100%" }}
          className="order-2 aspect-[339/405] md:order-none md:aspect-[283/487]"
        />
        <div className="flex flex-col gap-[25px] md:items-end md:gap-[45px]">
          <Copy lines={intro[1]} className="max-w-[532px] text-body md:text-right" />
          <RevealImage {...images.tablet} sizes="(min-width:768px) 545px, 100vw" className="aspect-[545/269] w-full" delay={0.1} />
        </div>
      </div>
    </div>
  );
}
