import type { ReactNode } from "react";
import clsx from "clsx";
import { RevealText } from "@/components/motion/RevealText";

type SectionTitleProps = {
  title: string;
  lead?: ReactNode;
  className?: string;
};

/** Inner-page section "Title" frame (e.g. Colors 40000535:927): DM Serif 60 / 0.89, 20px gap, Outfit 18 lead. */
export function SectionTitle({ title, lead, className }: SectionTitleProps) {
  return (
    <div className={clsx("flex flex-col gap-5", className)}>
      <RevealText as="h2" className="font-serif text-[clamp(40px,4.17vw,60px)] leading-[0.89]">
        {title}
      </RevealText>
      {lead && (
        <RevealText as="p" mode="fade" delay={0.15} className="text-body">
          {lead}
        </RevealText>
      )}
    </div>
  );
}
