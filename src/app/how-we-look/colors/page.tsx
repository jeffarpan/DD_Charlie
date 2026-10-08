import type { Metadata } from "next";
import { InnerPageShell } from "@/components/layout/InnerPageShell";
import { PageHero } from "@/components/layout/PageHero";
import { PrimaryPalette, SecondaryPalette, Neutrals } from "@/components/sections/colors/PaletteSections";
import { ColorRules } from "@/components/sections/colors/ColorRules";
import { colorsHero, colorsSections } from "@/content/colors";

export const metadata: Metadata = { title: "Brand Colors — Deer Designer Brand OS" };

export default function ColorsPage() {
  return (
    <main>
      <InnerPageShell
        sections={colorsSections}
        hero={<PageHero title={colorsHero.title} accent={colorsHero.accent} accentIndent="1.65em" intro={[...colorsHero.intro]} />}
      >
        <PrimaryPalette />
        <SecondaryPalette />
        <Neutrals />
        <ColorRules />
      </InnerPageShell>
    </main>
  );
}
