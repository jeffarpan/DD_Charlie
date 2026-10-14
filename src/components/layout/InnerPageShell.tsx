import clsx from "clsx";
import type { ReactNode } from "react";
import { SubNavChips, SubNavSidebar, type SectionTheme, type SubNavSection } from "./SubNav";

type InnerPageShellProps = {
  hero: ReactNode;
  sections: SubNavSection[];
  children: ReactNode;
};

/**
 * Inner page layout (Figma Colors 40000535:885): sidebar to the rule at x436, content column, and a 1px
 * divider. Each section paints its own theme. A page-wide colour fade passed through gray type on a gray field.
 */
export function InnerPageShell({ hero, sections, children }: InnerPageShellProps) {
  return (
    <div className="relative">
      <SubNavSidebar sections={sections} />
      <div className="lg:pl-sidebar">{hero}</div>
      <SubNavChips sections={sections} />
      {children}
    </div>
  );
}

const themeBg: Record<SectionTheme, string> = { light: "bg-white text-ink", dark: "bg-ink text-white", tint: "bg-light-1 text-ink" };

type ShellSectionProps = {
  id: string;
  theme?: SectionTheme;
  className?: string;
  /** Wide card layout (Typography specimens): column starts 37px right of the divider, 879 wide. */
  wide?: boolean;
  children: ReactNode;
};

/** Figma section frame: content column starts 48px right of the divider, 867 wide, 120px vertical padding. */
export function ShellSection({ id, theme = "light", className, wide, children }: ShellSectionProps) {
  return (
    <section id={id} data-theme={theme} className={clsx(themeBg[theme], "relative scroll-mt-16 overflow-x-clip lg:pl-sidebar")}>
      <span aria-hidden className="absolute inset-y-0 left-sidebar z-20 hidden w-px bg-current/40 lg:block" />
      <div className={clsx("px-gutter py-xl6 lg:py-[120px] lg:pr-gutter", wide ? "lg:pl-[37px]" : "lg:pl-[48px]", className)}>
        <div className={clsx("@container", wide ? "max-w-[879px]" : "max-w-[867px]")}>{children}</div>
      </div>
    </section>
  );
}
