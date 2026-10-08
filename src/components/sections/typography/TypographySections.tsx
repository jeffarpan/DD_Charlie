import { ShellSection } from "@/components/layout/InnerPageShell";
import { MacPopup } from "@/components/ui/MacPopup";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { RevealImage } from "@/components/motion/RevealImage";
import { specimens, theRule, typographyHero, typographySections } from "@/content/typography";
import { SpecimenCard } from "./SpecimenCard";

/** Figma hero lower row: Download Fonts popup (357 wide, x495) + right-aligned text (448 wide, ends x1352). */
export function TypographyHeroContent() {
  const { popup, aside } = typographyHero;
  return (
    <div className="flex flex-col gap-10 xl:flex-row xl:items-start xl:justify-between xl:pl-[7px]">
      <MacPopup title={popup.title} body={popup.body} cta={popup.cta} className="w-full max-w-[357px]" />
      <div className="max-w-[448px] text-body xl:pt-[22px] xl:text-right">
        <p className="text-[22px] font-semibold">{aside.lead}</p>
        {aside.body.map((p) => (
          <p key={p} className="mt-[1.3em]">
            {p}
          </p>
        ))}
      </div>
    </div>
  );
}

/** Figma Primary / Body / Accent sections: 879-wide specimen card starting 37px right of the divider. */
export function SpecimenSections() {
  return specimens.map((s) => {
    const section = typographySections.find((x) => x.id === s.id);
    return (
      <ShellSection key={s.id} id={s.id} theme={section?.theme} wide>
        <SpecimenCard specimen={s} />
      </ShellSection>
    );
  });
}

/** Figma Rule 40000535:1248 — title + lead (bold 2nd sentence), 535|307 image grid with 25px gaps. */
export function TheRule() {
  const section = typographySections[3];
  const { team, construction } = theRule.images;
  return (
    <ShellSection id={section.id} theme={section.theme}>
      <SectionTitle
        title={theRule.title}
        lead={
          <>
            {theRule.lead}
            <br />
            <strong className="font-bold">{theRule.leadBold}</strong>
          </>
        }
      />
      <div className="mt-[60px] flex flex-col gap-[25px] md:flex-row">
        <div className="flex flex-col gap-[25px] md:flex-[535]">
          <RevealImage src={team.src} alt={team.alt} sizes="(min-width:1440px) 570px, (min-width:1024px) 40vw, 100vw" className="aspect-[535/321]" />
          <RevealImage
            src={construction.src}
            alt={construction.alt}
            sizes="(min-width:1440px) 570px, (min-width:1024px) 40vw, 100vw"
            className="aspect-[535/187]"
            delay={0.1}
          />
        </div>
        <RevealImage src={team.src} alt={team.alt} sizes="(min-width:1024px) 860px, 240vw" className="aspect-[307/533] md:flex-[307]" delay={0.2} />
      </div>
    </ShellSection>
  );
}
