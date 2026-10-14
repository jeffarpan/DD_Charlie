import type { Metadata } from "next";
import { InnerPageShell } from "@/components/layout/InnerPageShell";
import { PageHero } from "@/components/layout/PageHero";
import { WhoWeAreSection } from "@/components/sections/what-were-about/WhoWeAreSection";
import { CreativeDna, MissionVision, WhyWeDoIt } from "@/components/sections/what-were-about/AboutSections";
import { aboutHero, aboutSections } from "@/content/what-were-about";

export const metadata: Metadata = { title: "What We’re About — Deer Designer Brand OS" };

export default function WhatWereAboutPage() {
  return (
    <main>
      <InnerPageShell
        sections={aboutSections}
        hero={<PageHero title={aboutHero.title} accent={aboutHero.accent} accentIndent="0.06em" vline="lg:hidden!" />}
      >
        <WhoWeAreSection />
        <WhyWeDoIt />
        <MissionVision />
        <CreativeDna />
      </InnerPageShell>
    </main>
  );
}
