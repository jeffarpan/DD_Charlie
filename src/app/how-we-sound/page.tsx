import type { Metadata } from "next";
import { InnerPageShell } from "@/components/layout/InnerPageShell";
import { PageHero } from "@/components/layout/PageHero";
import {
  MessagingPrinciples,
  PlaceholderSections,
  VoiceTone,
  WordsSections,
  WritingStyle,
} from "@/components/sections/how-we-sound/SoundSections";
import { soundHero, soundSections } from "@/content/how-we-sound";

export const metadata: Metadata = { title: "How We Sound — Deer Designer Brand OS" };

export default function HowWeSoundPage() {
  return (
    <main>
      <InnerPageShell
        sections={soundSections}
        hero={
          <PageHero title={soundHero.title} accent={soundHero.accent} titleIndent="lg:pl-[75px]" vline="left-[73.7%]">
            <div className="max-w-[789px] text-body lg:ml-auto lg:text-right">
              {soundHero.intro.map((p, i) => (
                <p key={p} className={i > 0 ? "mt-[1.4em]" : undefined}>
                  {p}
                </p>
              ))}
            </div>
          </PageHero>
        }
      >
        <VoiceTone />
        <WritingStyle />
        <WordsSections />
        <MessagingPrinciples />
        <PlaceholderSections />
      </InnerPageShell>
    </main>
  );
}
