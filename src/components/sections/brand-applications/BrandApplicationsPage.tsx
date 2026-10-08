import type { ReactNode } from "react";
import { InnerPageShell, ShellSection } from "@/components/layout/InnerPageShell";
import { PageHero } from "@/components/layout/PageHero";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { appsHero, appsIntro, appsSections, type AppTabId } from "@/content/brand-applications";
import { AppsTabs } from "./AppsTabs";
import { AppsBento } from "./AppsBento";
import { PresentationsPanel, PrintPanel, WebsitePanel } from "./AppsPanels";
import { PostCard, ProfileGrid } from "./SocialPosts";
import { StoryRetainers, StorySteps } from "./SocialStories";

const panels: Record<AppTabId, ReactNode> = {
  website: <WebsitePanel />,
  social: <AppsBento a={<StoryRetainers />} b={<PostCard />} c={<ProfileGrid />} d={<StorySteps />} />,
  presentations: <PresentationsPanel />,
  print: <PrintPanel />,
};

/** Figma Brand Applications 40000535:811 — one page, four tab URLs (SITEMAP) sharing the same hero + section. */
export function BrandApplicationsPage({ tab }: { tab: AppTabId }) {
  const s = appsSections[0];
  return (
    <main>
      <InnerPageShell
        sections={appsSections}
        hero={
          <PageHero
            title={appsHero.title}
            accent={appsHero.accent}
            accentIndent="-0.086em"
            titleSize="lg:text-[clamp(56px,calc((100vw-var(--spacing-sidebar))*0.151),151px)]"
            vline="lg:hidden!"
          />
        }
      >
        <ShellSection id={s.id} theme={s.theme}>
          <SectionTitle title={appsIntro.title} lead={<span className="block max-w-[425px]">{appsIntro.lead}</span>} />
          <AppsTabs initial={tab} panels={panels} />
        </ShellSection>
      </InnerPageShell>
    </main>
  );
}
