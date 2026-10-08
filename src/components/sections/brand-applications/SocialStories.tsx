import Image from "next/image";
import type { ReactNode } from "react";
import { ScaleToFit } from "@/components/ui/ScaleToFit";
import { SvgMask, LOGO_ICON } from "@/components/ui/SvgMask";
import { social } from "@/content/brand-applications";

const DOTS = ["bg-ink text-white", "bg-green text-white", "bg-yellow text-ink", "bg-purple text-white"] as const;

/** Instagram story frame (303×519, radius 10): progress bars, avatar, handle + time. */
function Story({ tone, label, children }: { tone: string; label: string; children: ReactNode }) {
  return (
    <div role="img" aria-label={label} className={`overflow-hidden rounded-media text-white ${tone}`}>
      <ScaleToFit width={303} height={519}>
        {[14, 107, 200].map((left) => (
          <span key={left} className="absolute top-[14px] h-[3px] w-[89px] rounded-[2px] bg-white/40" style={{ left }} />
        ))}
        <span className="absolute top-[14px] left-[14px] h-[3px] w-[53.4px] rounded-[2px] bg-white" />
        <span className="absolute top-[28px] left-[14px] flex size-[28px] items-center justify-center rounded-full bg-white text-green">
          <SvgMask {...LOGO_ICON} className="w-[15px]" />
        </span>
        <span className="absolute top-[34px] left-[48px] text-[12px] font-semibold">{social.handle}</span>
        <span className="absolute top-[35px] left-[128px] text-[11px] text-white/70">{social.time}</span>
        {children}
      </ScaleToFit>
    </div>
  );
}

/** Figma "Instagram Story – No retainers" 40000605:953 (Green). */
export function StoryRetainers() {
  const { storyA, storyPhoto } = social;
  return (
    <Story tone="bg-green" label={`Instagram story: ${storyA.title.join(" ")} ${storyA.sub}`}>
      <div className="absolute top-[76px] left-[24px] h-[226px] w-[255px] overflow-hidden rounded-[18px]">
        <Image src={storyPhoto.src} alt="" fill sizes="(min-width:768px) 255px, 80vw" className="object-cover" />
      </div>
      <p className="absolute top-[322px] left-[24px] w-[255px] font-serif text-[32px] leading-[36px]">
        {storyA.title[0]}
        <br />
        {storyA.title[1]}
      </p>
      <p className="absolute top-[402px] left-[24px] text-[15px] font-medium text-white/[0.92]">{storyA.sub}</p>
      <span className="absolute top-[442px] left-[24px] flex h-[38px] w-[150px] items-center justify-center rounded-full bg-orange text-[13px] font-semibold">
        {storyA.cta}
      </span>
    </Story>
  );
}

/** Figma "Instagram Story – 4 steps" 40000605:1004 (Orange). */
export function StorySteps() {
  const { storyB } = social;
  return (
    <Story tone="bg-orange" label={`Instagram story: ${storyB.title.join(" ")}`}>
      <p className="absolute top-[84px] left-[24px] w-[255px] font-serif text-[30px] leading-[34px]">
        {storyB.title.map((line, i) => (
          <span key={line} className="block">
            {line}
            {i < storyB.title.length - 1 && " "}
          </span>
        ))}
      </p>
      {storyB.steps.map((step, i) => (
        <div
          key={step}
          className="absolute left-[24px] flex h-[46px] w-[255px] items-center gap-[10px] rounded-[14px] bg-white pl-[10px] text-ink"
          style={{ top: 232 + i * 58 }}
        >
          <span className={`flex size-[26px] items-center justify-center rounded-full text-[13px] font-bold ${DOTS[i]}`}>{i + 1}</span>
          <span className="text-[14px] font-medium">{step}</span>
        </div>
      ))}
      <span className="absolute top-[480px] left-[24px] text-[13px] font-semibold">{storyB.url}</span>
    </Story>
  );
}
