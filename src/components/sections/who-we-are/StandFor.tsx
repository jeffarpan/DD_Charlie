import clsx from "clsx";
import { ShellSection } from "@/components/layout/InnerPageShell";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { IconBadgeCard } from "@/components/ui/IconBadgeCard";
import { StaggerReveal } from "@/components/motion/StaggerReveal";
import { standFor, whoSections } from "@/content/who-we-are";

/**
 * Figma What We Stand For 40000535:752 (Light 1): title, 73px gap, 3 × 275 cards then 2 × 423 cards (gap 20, rows 15).
 * Badges overlap the card top by 40px, so stacked rows get extra room below xl.
 */
export function StandFor() {
  const s = whoSections[0];
  return (
    <ShellSection id={s.id} theme={s.theme}>
      <SectionTitle title={standFor.title} />
      <StaggerReveal className="mt-[73px] grid gap-x-5 gap-y-[60px] sm:grid-cols-2 xl:grid-cols-6 xl:gap-y-[15px]">
        {standFor.values.map((v, i) => (
          <div key={v.title} data-reveal className={clsx(i < 3 ? "xl:col-span-2" : "xl:col-span-3", i === 4 && "sm:max-xl:col-span-2")}>
            <IconBadgeCard title={v.title} body={v.body} icon={v.icon} className="h-full" />
          </div>
        ))}
      </StaggerReveal>
    </ShellSection>
  );
}
