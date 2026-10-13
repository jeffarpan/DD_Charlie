import type { ReactNode } from "react";
import { ShellSection } from "@/components/layout/InnerPageShell";
import { Button } from "@/components/ui/Button";
import { typeUsage } from "@/content/typography";
import { routes } from "@/content/site";

function Callout({ note, children, align = "center" }: { note: string; children: ReactNode; align?: "center" | "start" }) {
  return (
    <div className={align === "start" ? "flex flex-col gap-2 lg:flex-row lg:items-start lg:gap-4" : "flex flex-col gap-2 lg:flex-row lg:items-center lg:gap-4"}>
      <div className="min-w-0 lg:max-w-[462px]">{children}</div>
      <span aria-hidden className="hidden h-px min-w-8 flex-1 bg-white lg:block" />
      <p className="text-[12px] leading-[15px] text-white lg:shrink-0">{note}</p>
    </div>
  );
}

/** Figma Usage 40000687:1163 — live type sample with a role callout on each line. */
export function UsageSection() {
  const [accent, display, sub, body, buttons] = typeUsage.notes;
  return (
    <ShellSection id="usage" theme="dark">
      <div className="flex flex-col text-white">
        <Callout note={accent}>
          <p className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="font-serif text-[clamp(32px,3.33vw,48px)] leading-[1.15]">{typeUsage.line1}</span>
            <span className="font-script text-[24px] leading-[0.89] text-orange">{typeUsage.script}</span>
          </p>
        </Callout>
        <Callout note={display}>
          <p className="font-serif text-[clamp(32px,3.33vw,48px)] leading-[1.15]">{typeUsage.line2}</p>
        </Callout>
        <div className="mt-[30px]">
          <Callout note={sub}>
            <p className="font-serif text-[24px] leading-[0.89]">{typeUsage.subhead}</p>
          </Callout>
        </div>
        <div className="mt-[30px]">
          <Callout note={body} align="start">
            <p className="max-w-[462px] text-body">{typeUsage.body}</p>
          </Callout>
        </div>
        <div className="mt-[30px]">
          <Callout note={buttons}>
            <div className="flex flex-wrap gap-[30px]">
              <Button href={routes.theGoodStuff} variant="outline">
                {typeUsage.cta}
              </Button>
              <Button href={routes.theGoodStuff}>{typeUsage.cta}</Button>
            </div>
          </Callout>
        </div>
      </div>
    </ShellSection>
  );
}
