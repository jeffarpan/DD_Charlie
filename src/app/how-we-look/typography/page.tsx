import type { Metadata } from "next";
import { InnerPageShell } from "@/components/layout/InnerPageShell";
import { PageHero } from "@/components/layout/PageHero";
import { SpecimenSections, TheRule, TypographyHeroContent } from "@/components/sections/typography/TypographySections";
import { UsageSection } from "@/components/sections/typography/TypeUsage";
import { typographyHero, typographySections } from "@/content/typography";

export const metadata: Metadata = { title: "Typography — Deer Designer Brand OS" };

export default function TypographyPage() {
  return (
    <main>
      <InnerPageShell
        sections={typographySections}
        hero={
          <PageHero title={typographyHero.title} titleSize="lg:text-[clamp(56px,calc((100vw-563px)*0.18),160px)]">
            <TypographyHeroContent />
          </PageHero>
        }
      >
        <SpecimenSections />
        <UsageSection />
        <TheRule />
      </InnerPageShell>
    </main>
  );
}
