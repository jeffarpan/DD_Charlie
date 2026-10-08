import type { ReactNode } from "react";
import { ShellSection } from "@/components/layout/InnerPageShell";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { SlideCarousel } from "@/components/ui/SlideCarousel";
import { CropImage } from "@/components/ui/CropImage";
import { TintCard } from "@/components/ui/TintCard";
import { StaggerReveal } from "@/components/motion/StaggerReveal";
import {
  exampleCopy,
  keyMessages,
  messaging,
  SLIDE_COUNT,
  soundSections,
  toneOfVoice,
  wordsWeAvoid,
  wordsWeUse,
  writingStyle,
} from "@/content/how-we-sound";
import { ToneSliders } from "./ToneSliders";
import { WordsCard } from "./WordsCard";
import { ChatMockup } from "./ChatMockup";

const [voice, writing, use, avoid, principles, key, example] = soundSections;

function Lead({ bold, rest }: { bold: string; rest: string }): ReactNode {
  return (
    <>
      <strong className="font-bold">{bold}</strong>
      {rest}
    </>
  );
}

/** Figma Voice & Tone 40000535:2038 (dark): "Tone of Voice" + lead (783w, "In short:" bold), 73px gap, slider card. */
export function VoiceTone() {
  return (
    <ShellSection id={voice.id} theme={voice.theme}>
      <SectionTitle
        title={toneOfVoice.title}
        className="max-w-[783px]"
        lead={
          <>
            {toneOfVoice.lead}
            <span className="mt-[1.25em] block">
              <Lead bold={toneOfVoice.inShortLabel} rest={toneOfVoice.inShort} />
            </span>
          </>
        }
      />
      <div className="mt-[73px]">
        <ToneSliders />
      </div>
    </ShellSection>
  );
}

/** Figma Writing Style 40000535:2058: title + lead (669w), 40px gap, laptop mockup (867 × 573), pagination 1–5. */
export function WritingStyle() {
  return (
    <ShellSection id={writing.id} theme={writing.theme}>
      <SectionTitle title={writingStyle.title} className="max-w-[669px]" lead={<Lead bold={writingStyle.leadBold} rest={writingStyle.lead} />} />
      <StaggerReveal className="mt-10">
        <SlideCarousel
          label={writingStyle.title}
          count={SLIDE_COUNT}
          slides={[
            <div key="laptop" data-reveal className="relative aspect-[867/573] w-full">
              <CropImage
                src={writingStyle.image.src}
                alt={writingStyle.image.alt}
                sizes="(min-width:1024px) 867px, 100vw"
                crop={{ top: "-3.32%", left: "0%", width: "100%", height: "114.32%" }}
                imgClassName="object-contain"
              />
            </div>,
          ]}
        />
      </StaggerReveal>
    </ShellSection>
  );
}

/** Figma Words & Phrases We Use 40000535:2073 (Light 1) + Avoid :2123 (white): title + lead, 80px gap, words card. */
export function WordsSections() {
  return (
    <>
      {[
        { s: use, c: wordsWeUse, variant: "use" as const },
        { s: avoid, c: wordsWeAvoid, variant: "avoid" as const },
      ].map(({ s, c, variant }) => (
        <ShellSection key={s.id} id={s.id} theme={s.theme}>
          <SectionTitle title={c.title} className="max-w-[776px]" lead={<Lead bold={c.leadBold} rest={c.lead} />} />
          <StaggerReveal className="mt-[110px] md:mt-[130px]">
            <WordsCard title={c.cardTitle} items={c.items} variant={variant} />
          </StaggerReveal>
        </ShellSection>
      ))}
    </>
  );
}

/** Figma Messaging Principles 40000535:2177 (dark): title + lead (712w), 73px gap, chat mockup, pagination (orange). */
export function MessagingPrinciples() {
  return (
    <ShellSection id={principles.id} theme={principles.theme}>
      <SectionTitle title={messaging.title} className="max-w-[712px]" lead={<Lead bold={messaging.leadBold} rest={messaging.lead} />} />
      <SlideCarousel className="mt-[73px]" label={messaging.title} count={SLIDE_COUNT} tone="orange" slides={[<ChatMockup key="chat" />]} />
    </ShellSection>
  );
}

/** Figma Key Brand Messages 40000535:2310 + Example Copy :2330: title + lead, 80px gap, placeholder card, pagination. */
export function PlaceholderSections() {
  return (
    <>
      {[
        { s: key, c: keyMessages },
        { s: example, c: exampleCopy },
      ].map(({ s, c }) => (
        <ShellSection key={s.id} id={s.id} theme={s.theme}>
          <SectionTitle title={c.title} className="max-w-[776px]" lead={<Lead bold={c.leadBold} rest={c.lead} />} />
          <StaggerReveal className="mt-12 md:mt-20">
            <SlideCarousel
              label={c.title}
              count={SLIDE_COUNT}
              slides={[<TintCard key="p" title={c.card.title} body={c.card.body} icon={{ src: c.card.icon, width: 35, height: 35 }} tone="cream" />]}
            />
          </StaggerReveal>
        </ShellSection>
      ))}
    </>
  );
}
