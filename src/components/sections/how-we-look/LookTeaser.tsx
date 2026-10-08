import type { ReactNode } from "react";
import { ShellSection } from "@/components/layout/InnerPageShell";
import type { SubNavSection } from "@/components/layout/SubNav";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Button } from "@/components/ui/Button";
import { Magnetic } from "@/components/motion/Magnetic";

type LookTeaserProps = {
  section: SubNavSection;
  title: string;
  lead?: string;
  cta: { label: string; href: string };
  children: ReactNode;
};

/** Figma How We Look section (e.g. Our Logo 40000535:2412): title + lead left, orange CTA bottom-right, 73px gap, bento below. */
export function LookTeaser({ section, title, lead, cta, children }: LookTeaserProps) {
  return (
    <ShellSection id={section.id} theme={section.theme}>
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-6">
        <SectionTitle title={title} lead={lead} />
        <Magnetic className="shrink-0">
          <Button href={cta.href}>{cta.label}</Button>
        </Magnetic>
      </div>
      <div className="mt-12 md:mt-[73px]">{children}</div>
    </ShellSection>
  );
}
