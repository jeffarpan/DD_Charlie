import type { Metadata } from "next";
import { InnerPageShell } from "@/components/layout/InnerPageShell";
import { PageHero } from "@/components/layout/PageHero";
import { LookHeroCollage } from "@/components/sections/how-we-look/LookHeroCollage";
import { LookTeaser } from "@/components/sections/how-we-look/LookTeaser";
import { AppsBento, ColorsBento, LogoBento } from "@/components/sections/how-we-look/LookBentos";
import { TypeBento } from "@/components/sections/how-we-look/TypeBento";
import { VisualBento } from "@/components/sections/how-we-look/VisualBento";
import { lookHero, lookSections, lookTeasers } from "@/content/how-we-look";

export const metadata: Metadata = { title: "How We Look — Deer Designer Brand OS" };

const [logo, colors, typography, visual, apps] = lookSections;

export default function HowWeLookPage() {
  const t = lookTeasers;
  return (
    <main>
      <InnerPageShell
        sections={lookSections}
        hero={
          <PageHero
            title={lookHero.title}
            accent={lookHero.accent}
            titleSize="lg:text-[clamp(56px,calc((100vw-576px)*0.2315),200px)] lg:leading-[0.75]"
          >
            <LookHeroCollage />
          </PageHero>
        }
      >
        <LookTeaser section={logo} title={t.logo.title} lead={t.logo.lead} cta={t.logo.cta}>
          <LogoBento />
        </LookTeaser>
        <LookTeaser section={colors} title={t.colors.title} lead={t.colors.lead} cta={t.colors.cta}>
          <ColorsBento />
        </LookTeaser>
        <LookTeaser section={typography} title={t.typography.title} lead={t.typography.lead} cta={t.typography.cta}>
          <TypeBento />
        </LookTeaser>
        <LookTeaser section={visual} title={t.visualStyle.title} cta={t.visualStyle.cta}>
          <VisualBento />
        </LookTeaser>
        <LookTeaser section={apps} title={t.applications.title} cta={t.applications.cta}>
          <AppsBento />
        </LookTeaser>
      </InnerPageShell>
    </main>
  );
}
