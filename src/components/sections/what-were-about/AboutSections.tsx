import clsx from "clsx";
import { TintCard } from "@/components/ui/TintCard";
import { ShellSection } from "@/components/layout/InnerPageShell";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { IconBadgeCard } from "@/components/ui/IconBadgeCard";
import { RevealImage } from "@/components/motion/RevealImage";
import { RevealText } from "@/components/motion/RevealText";
import { StaggerReveal } from "@/components/motion/StaggerReveal";
import { aboutSections, creativeDna, missionVision, whyWeDoIt } from "@/content/what-were-about";

/** Figma Why We Do It 40000535:643: title + lead (527w), 40px gap, 350-tall row: 445w photo card | body copy. */
export function WhyWeDoIt() {
  const s = aboutSections[1];
  return (
    <ShellSection id={s.id} theme={s.theme}>
      <SectionTitle title={whyWeDoIt.title} lead={whyWeDoIt.lead} className="max-w-[527px]" />
      <div className="mt-10 flex flex-col gap-[25px] @min-[700px]:h-[350px] @min-[700px]:flex-row @min-[700px]:items-center">
        <RevealImage
          src={whyWeDoIt.image.src}
          alt={whyWeDoIt.image.alt}
          sizes="(min-width:768px) 446px, 120vw"
          crop={{ top: "-44.96%", left: "0%", width: "100%", height: "174.82%" }}
          className="flex h-[350px] flex-col justify-end rounded-tile p-8 pt-[84px] text-white @min-[700px]:h-full @min-[700px]:w-[445px] @min-[700px]:shrink-0"
        >
          <span aria-hidden className="absolute inset-0 -z-[1] bg-linear-to-b from-transparent from-42% to-ink/95 to-93%" />
          <p className="text-body-2 font-medium">{whyWeDoIt.eyebrow}</p>
          <RevealText as="p" className="mt-sm font-serif text-h5" start="top 95%">
            {whyWeDoIt.pod.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </RevealText>
        </RevealImage>
        <RevealText as="div" mode="fade" className="flex-1 text-body" delay={0.2}>
          {whyWeDoIt.body.map((p, i) => (
            <p key={p} className={clsx(i > 0 && "mt-[1.25em]")}>
              {p}
            </p>
          ))}
        </RevealText>
      </div>
    </ShellSection>
  );
}

/** Figma Our Mission & Vision 40000535:660 (Light 1): title, 80px gap, two white cards with 100px icon badges. */
export function MissionVision() {
  const s = aboutSections[2];
  return (
    <ShellSection id={s.id} theme={s.theme}>
      <SectionTitle title={missionVision.title} />
      <StaggerReveal className="mt-[100px] flex flex-col gap-[90px] @min-[640px]:mt-20 @min-[640px]:flex-row @min-[640px]:gap-[25px]">
        {missionVision.cards.map((c) => (
          <div key={c.title} data-reveal className="flex-1">
            <IconBadgeCard title={c.title} body={c.body} icon={c.icon} iconSize={c.iconSize} size="large" className="h-full" />
          </div>
        ))}
      </StaggerReveal>
    </ShellSection>
  );
}

/** Figma Our Creative DNA 40000535:687: title + lead (776w), 80px gap, 2 tinted cards + 1 full-width card, gap 25. */
export function CreativeDna() {
  const s = aboutSections[3];
  return (
    <ShellSection id={s.id} theme={s.theme}>
      <SectionTitle title={creativeDna.title} lead={creativeDna.lead} className="max-w-[776px]" />
      <StaggerReveal className="mt-12 grid gap-[25px] md:mt-20 md:grid-cols-2">
        {creativeDna.cards.map((c, i) => (
          <TintCard key={c.title} {...c} className={clsx(i === 2 && "md:col-span-2")} />
        ))}
      </StaggerReveal>
    </ShellSection>
  );
}
