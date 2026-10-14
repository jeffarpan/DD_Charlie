import type { Metadata } from "next";
import { InnerPageShell } from "@/components/layout/InnerPageShell";
import { PageHero } from "@/components/layout/PageHero";
import { StandFor } from "@/components/sections/who-we-are/StandFor";
import { whoHero, whoSections } from "@/content/who-we-are";

export const metadata: Metadata = { title: "Who We Are — Deer Designer Brand OS" };

export default function WhoWeArePage() {
  return (
    <main>
      <InnerPageShell
        sections={whoSections}
        hero={
          <PageHero
            title={whoHero.title}
            accent={whoHero.accent}
            inline
            titleIndent="lg:pl-[75px]"
            titleSize="lg:text-[clamp(56px,calc((100vw-563px)*0.178),156px)]"
            vline="lg:hidden!"
          >
            <div className="max-w-[789px] text-body lg:ml-auto lg:text-right">
              {whoHero.intro.map((p, i) => (
                <p key={p} className={i > 0 ? "mt-[1.4em]" : undefined}>
                  {p}
                </p>
              ))}
            </div>
          </PageHero>
        }
      >
        <StandFor />
      </InnerPageShell>
    </main>
  );
}
