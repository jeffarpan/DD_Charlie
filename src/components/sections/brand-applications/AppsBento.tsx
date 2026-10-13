import type { ReactNode } from "react";
import { appsIntro } from "@/content/brand-applications";

type BentoProps = { a: ReactNode; b: ReactNode; c: ReactNode; d: ReactNode };

/**
 * Shared Figma tab bento (867 × 977): [A 303×519 | B 544 card + paragraph] / [C 544×326 (pt 82) | D 303×519],
 * gap 20, second row pulled up 61px. The overlap only clears the paragraph at the full 867 column (≥1440),
 * so narrower layouts keep the two rows apart. Below md the cards stack; tall cards stay ≤ 303 wide.
 */
export function AppsBento({ a, b, c, d }: BentoProps) {
  return (
    <div className="flex flex-col gap-5">
      <div className="grid gap-5 md:grid-cols-[303fr_544fr] md:items-start">
        <div data-reveal className="mx-auto w-full max-w-[303px] md:max-w-none">
          {a}
        </div>
        <div className="flex flex-col gap-5 md:gap-10">
          <div data-reveal>{b}</div>
          <p data-reveal className="text-body">
            {appsIntro.bodyBefore}
            <strong className="font-bold">{appsIntro.bodyBold}</strong>
            {appsIntro.bodyAfter}
          </p>
        </div>
      </div>
      <div className="grid gap-5 md:grid-cols-[544fr_303fr] md:items-start min-[1440px]:-mt-[81px]">
        <div data-reveal className="min-[1440px]:pt-[82px]">
          {c}
        </div>
        <div data-reveal className="mx-auto w-full max-w-[303px] md:max-w-none">
          {d}
        </div>
      </div>
    </div>
  );
}
