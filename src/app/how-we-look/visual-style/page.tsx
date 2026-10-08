import type { Metadata } from "next";
import { InnerPageShell } from "@/components/layout/InnerPageShell";
import { PageHero } from "@/components/layout/PageHero";
import { Photography } from "@/components/sections/visual-style/Photography";
import { GraphicElements, Iconography } from "@/components/sections/visual-style/ElementSections";
import { visualHero, visualSections } from "@/content/visual-style";

export const metadata: Metadata = { title: "Visual Style — Deer Designer Brand OS" };

export default function VisualStylePage() {
  return (
    <main>
      <InnerPageShell
        sections={visualSections}
        hero={
          <PageHero title={visualHero.title} accent={visualHero.accent} inline titleIndent="lg:pl-[71px]">
            <div className="ml-auto max-w-[789px] text-right text-body">
              {visualHero.intro.map((p, i) => (
                <p key={p} className={i > 0 ? "mt-[1.4em]" : undefined}>
                  {p}
                </p>
              ))}
            </div>
          </PageHero>
        }
      >
        <Photography />
        <Iconography />
        <GraphicElements />
      </InnerPageShell>
    </main>
  );
}
