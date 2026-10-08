import Image from "next/image";
import clsx from "clsx";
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
      <div className="mt-10 flex flex-col gap-[25px] md:h-[350px] md:flex-row md:items-center">
        <RevealImage
          src={whyWeDoIt.image.src}
          alt={whyWeDoIt.image.alt}
          sizes="(min-width:768px) 445px, 100vw"
          crop={{ top: "-44.96%", left: "0%", width: "100%", height: "174.82%" }}
          className="flex h-[350px] shrink-0 flex-col justify-end rounded-tile p-8 pt-[84px] text-white md:h-full md:w-[445px]"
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
      <StaggerReveal className="mt-[100px] flex flex-col gap-[90px] md:mt-20 md:flex-row md:gap-[25px]">
        {missionVision.cards.map((c) => (
          <div key={c.title} data-reveal className="flex-1">
            <IconBadgeCard title={c.title} body={c.body} icon={c.icon} iconSize={c.iconSize} size="large" className="h-full" />
          </div>
        ))}
      </StaggerReveal>
    </ShellSection>
  );
}

const dnaTone = { cream: "bg-cream/50", coral: "bg-light-3", lilac: "bg-light-2/50" } as const;

/** Figma Our Creative DNA 40000535:687: title + lead (776w), 80px gap, 2 tinted cards + 1 full-width card, gap 25. */
export function CreativeDna() {
  const s = aboutSections[3];
  return (
    <ShellSection id={s.id} theme={s.theme}>
      <SectionTitle title={creativeDna.title} lead={creativeDna.lead} className="max-w-[776px]" />
      <StaggerReveal className="mt-12 grid gap-[25px] md:mt-20 md:grid-cols-2">
        {creativeDna.cards.map((c, i) => (
          <article
            key={c.title}
            data-reveal
            className={clsx("flex flex-col gap-[10px] rounded-tile p-8", dnaTone[c.tone], i === 2 && "md:col-span-2")}
          >
            <Image src={c.icon.src} alt="" width={c.icon.width} height={c.icon.height} />
            <h3 className="text-h6 font-semibold">{c.title}</h3>
            <p className="text-body-2 text-muted">{c.body}</p>
          </article>
        ))}
      </StaggerReveal>
    </ShellSection>
  );
}
