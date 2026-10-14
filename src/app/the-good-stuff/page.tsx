import type { Metadata } from "next";
import { InnerPageShell, ShellSection } from "@/components/layout/InnerPageShell";
import { PageHero } from "@/components/layout/PageHero";
import { RevealText } from "@/components/motion/RevealText";
import { SvgMask } from "@/components/ui/SvgMask";
import { ResourceLibrary } from "@/components/sections/good-stuff/ResourceLibrary";
import { goodHero, goodSections, library } from "@/content/good-stuff";

export const metadata: Metadata = { title: "The Good Stuff — Deer Designer Brand OS" };

const ARROW = { src: "/images/icons/arrow-left.svg", ratio: 1 };

/** Figma The Good Stuff 40000551:286 (not marked FINAL — status draft). */
export default function TheGoodStuffPage() {
  const s = goodSections[0];
  return (
    <main>
      <InnerPageShell
        sections={goodSections}
        hero={
          <PageHero
            title={goodHero.title}
            accent={goodHero.accent}
            accentIndent="-0.086em"
            titleSize="lg:text-[clamp(56px,calc((100vw-var(--spacing-sidebar))*0.151),151px)]"
            vline="lg:hidden!"
            frameClass="lg:h-[384px]"
          >
            <p className="ml-auto max-w-[584px] text-right text-body">{goodHero.intro[0]}</p>
          </PageHero>
        }
      >
        <ShellSection id={s.id} theme={s.theme}>
          <div className="flex flex-col items-start gap-[50px] lg:pr-10">
            <RevealText as="h2" className="font-serif text-[clamp(40px,4.17vw,60px)] leading-[0.89]">
              {library.title}
            </RevealText>
            <RevealText as="p" mode="fade" delay={0.15} className="text-body">
              {library.lead}
            </RevealText>
            {/* TODO: "Download All" has no file in Figma — wire the asset pack URL once Zoe provides it. */}
            <span
              role="link"
              aria-disabled="true"
              className="inline-flex h-[52px] cursor-not-allowed items-center gap-xs rounded-btn bg-orange px-lg py-sm text-label font-bold whitespace-nowrap text-white"
            >
              {library.downloadAll}
              <SvgMask {...ARROW} className="size-[18px] -scale-x-100" />
            </span>
          </div>
          <div className="mt-[60px] lg:border-r lg:border-ink lg:pr-10">
            <ResourceLibrary />
          </div>
        </ShellSection>
      </InnerPageShell>
    </main>
  );
}
