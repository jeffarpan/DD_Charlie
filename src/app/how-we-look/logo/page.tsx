import type { Metadata } from "next";
import { InnerPageShell } from "@/components/layout/InnerPageShell";
import { PageHero } from "@/components/layout/PageHero";
import { LogoHeroContent } from "@/components/sections/logo/LogoHeroContent";
import { DeerPencil } from "@/components/sections/logo/DeerPencil";
import { IconSection, WordmarkSection } from "@/components/sections/logo/MarkSections";
import { MinimumSize, Placement } from "@/components/sections/logo/UsageSections";
import { DosDonts } from "@/components/sections/logo/DosDonts";
import { logoHero, logoSections } from "@/content/logo";

export const metadata: Metadata = { title: "Our Logo — Deer Designer Brand OS" };

export default function LogoPage() {
  return (
    <main>
      <InnerPageShell
        sections={logoSections}
        hero={
          <PageHero
            title={logoHero.title}
            accent={logoHero.accent}
            inline
            titleIndent="lg:pl-[75px]"
            vline="left-[79%]"
            titleSize="lg:text-[clamp(56px,calc((73.7vw-435px)/4.15),160px)]"
          >
            <LogoHeroContent />
          </PageHero>
        }
      >
        <DeerPencil />
        <WordmarkSection />
        <IconSection />
        <MinimumSize />
        <Placement />
        <DosDonts />
      </InnerPageShell>
    </main>
  );
}
