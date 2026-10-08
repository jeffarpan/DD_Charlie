import type { ReactNode } from "react";
import clsx from "clsx";
import { SubNav, type SubNavSection } from "./SubNav";

type InnerPageShellProps = {
  hero: ReactNode;
  sections: SubNavSection[];
  children: ReactNode;
};

/**
 * Inner page layout (Figma Colors 40000535:885): 436px sidebar with sticky sub-nav + content column,
 * 1px divider at x=436. Section backgrounds run full-bleed under the sidebar, so sections pad
 * themselves with `lg:pl-sidebar` (use <ShellSection>).
 */
export function InnerPageShell({ hero, sections, children }: InnerPageShellProps) {
  return (
    <div className="relative">
      <span aria-hidden className="absolute inset-y-0 left-sidebar z-20 hidden w-px bg-ink/40 lg:block" />
      <div className="lg:pl-sidebar">{hero}</div>
      <div className="relative">
        <SubNav sections={sections} />
        {children}
      </div>
    </div>
  );
}

const themeBg = { light: "bg-white", dark: "bg-ink text-white", tint: "bg-light-1" } as const;

type ShellSectionProps = {
  id: string;
  theme?: keyof typeof themeBg;
  className?: string;
  children: ReactNode;
};

export function ShellSection({ id, theme = "light", className, children }: ShellSectionProps) {
  return (
    <section id={id} className={clsx(themeBg[theme], "scroll-mt-16 lg:pl-sidebar")}>
      <div className={className ?? "px-gutter py-[88px] lg:pr-gutter lg:pl-[49px]"}>{children}</div>
    </section>
  );
}
