import Image from "next/image";
import { ShellSection } from "@/components/layout/InnerPageShell";
import { MacPopup } from "@/components/ui/MacPopup";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { RevealImage } from "@/components/motion/RevealImage";
import { ScaleToFit } from "@/components/ui/ScaleToFit";
import { specimens, theRule, typographyHero, typographySections } from "@/content/typography";
import { SpecimenCard } from "./SpecimenCard";

/** Figma hero lower row: Download Fonts popup (357 wide, x495) + right-aligned text (448 wide, ends x1352). */
export function TypographyHeroContent() {
  const { popup, aside } = typographyHero;
  return (
    <div className="flex flex-col gap-10 xl:flex-row xl:items-start xl:justify-between xl:pl-[7px]">
      <MacPopup title={popup.title} body={popup.body} cta={popup.cta} className="w-full max-w-[357px] xl:shrink-0" />
      <div className="min-w-0 max-w-[448px] text-body xl:pt-[22px] xl:text-right">
        <p className="font-bold">{aside.lead}</p>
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

/** Figma Rule monitor card 40000687:1208 — teal fill, rotated yellow blob, monitor crop. */
function RuleMonitor() {
  const { monitor, blob } = theRule.images;
  return (
    <div className="overflow-hidden rounded-media bg-green">
      <ScaleToFit width={307} height={533}>
        <div className="absolute top-[calc(50%-20px)] left-[calc(50%-6px)] flex h-[530px] w-[515px] -translate-x-1/2 -translate-y-1/2 items-center justify-center">
          <div className="h-[369px] w-[370px] origin-center -rotate-[132.68deg] skew-x-[1.65deg]">
            {/* Decorative brush shape exported from Figma; not a content image. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={blob} alt="" className="size-full" />
          </div>
        </div>
        <div className="absolute top-[42px] -left-[182px] h-[449px] w-[646px]">
          <Image src={monitor.src} alt={monitor.alt} fill sizes="646px" className="object-cover" />
        </div>
      </ScaleToFit>
    </div>
  );
}

/** Figma Rule 40000687:1190 — title + lead (bold 2nd sentence), 535|307 image grid with 25px gaps. */
export function TheRule() {
  const section = typographySections.find((x) => x.id === "the-rule") ?? typographySections[0];
  const { billboard, poster } = theRule.images;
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
          <RevealImage src={billboard.src} alt={billboard.alt} sizes="(min-width:1440px) 570px, (min-width:1024px) 40vw, 100vw" className="aspect-[535/321]" />
          <RevealImage
            src={poster.src}
            alt={poster.alt}
            sizes="(min-width:1440px) 570px, (min-width:1024px) 40vw, 100vw"
            className="aspect-[535/187]"
            delay={0.1}
          />
        </div>
        <div className="md:flex-[307]">
          <RuleMonitor />
        </div>
      </div>
    </ShellSection>
  );
}
