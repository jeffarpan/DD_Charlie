import { ShellSection } from "@/components/layout/InnerPageShell";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { WipeReveal } from "@/components/motion/WipeReveal";
import { StaggerReveal } from "@/components/motion/StaggerReveal";
import { icon, logoSections, wordmark } from "@/content/logo";
import { ColorsLead, IconMark, RuleBlock, RuleGroup, SubTitle, WordmarkMark } from "./LogoParts";
import { IconClearSpace, WordmarkClearSpace } from "./Diagrams";

function Copy({ lines, className }: { lines: readonly string[]; className?: string }) {
  return (
    <div data-reveal className={className}>
      {lines.map((p, i) => (
        <p key={p} className={i > 0 ? "mt-[1.3em]" : undefined}>
          {p}
        </p>
      ))}
    </div>
  );
}

function InUse({ copy }: { copy: { title: string; body: string } }) {
  return (
    <RuleBlock>
      <SubTitle>{copy.title}</SubTitle>
      <p data-reveal className="mt-5 max-w-[589px] text-body">
        {copy.body}
      </p>
    </RuleBlock>
  );
}

/** Figma Wordmark 40000535:2587: title + lead, wordmark 867×266 (contain); Clear Space, Color Options, Wordmark in Use. */
export function WordmarkSection() {
  const s = logoSections[1];
  return (
    <ShellSection id={s.id} theme={s.theme}>
      <SectionTitle title={wordmark.title} lead={wordmark.lead} />
      <WipeReveal className="mt-10 flex h-[clamp(110px,22vw,266px)] items-center lg:mt-[60px]">
        <WordmarkMark label="Deer Designer wordmark" className="w-full text-green" />
      </WipeReveal>
      <RuleGroup>
        <RuleBlock>
          <SubTitle>{wordmark.clearSpace.title}</SubTitle>
          <Copy lines={wordmark.clearSpace.body} className="mt-5 max-w-[626px] text-body" />
          <div data-reveal className="mt-10 lg:mt-[60px]">
            <WordmarkClearSpace />
          </div>
        </RuleBlock>
        <RuleBlock>
          <SubTitle>{wordmark.colors.title}</SubTitle>
          <div className="mt-5">
            <ColorsLead copy={wordmark.colors} />
          </div>
          <div className="mt-10 grid max-w-[774px] gap-5 @min-[560px]:grid-cols-2 lg:mt-[60px]">
            {(["bg-light-1 text-green", "bg-green text-white"] as const).map((tone) => (
              <div key={tone} data-reveal className={`flex h-[114px] items-center justify-center rounded-card px-10 py-[30px] ${tone}`}>
                <WordmarkMark label="Deer Designer wordmark" className="h-full max-w-full" />
              </div>
            ))}
          </div>
        </RuleBlock>
        <InUse copy={wordmark.inUse} />
      </RuleGroup>
    </ShellSection>
  );
}

/** Figma Icon 40000535:2651 (tint): title + copy (509w) beside the deer 284×284; Clear Space, Color Options, In Use. */
export function IconSection() {
  const s = logoSections[2];
  return (
    <ShellSection id={s.id} theme={s.theme}>
      <div className="flex flex-col gap-10 @min-[780px]:flex-row @min-[780px]:items-start @min-[780px]:gap-[60px]">
        <StaggerReveal className="min-w-0 @min-[780px]:w-[509px] @min-[780px]:shrink-0">
          <SectionTitle title={icon.title} />
          <Copy lines={icon.lead} className="mt-5 text-body" />
        </StaggerReveal>
        <WipeReveal from="up" className="flex flex-1 justify-center">
          <IconMark label="Deer Designer icon" className="w-full max-w-[284px] text-green" />
        </WipeReveal>
      </div>
      <RuleGroup>
        <RuleBlock>
          <SubTitle>{icon.clearSpace.title}</SubTitle>
          <Copy lines={icon.clearSpace.body} className="mt-5 max-w-[768px] text-body" />
          <div data-reveal className="mt-10 lg:mt-[60px]">
            <IconClearSpace />
          </div>
        </RuleBlock>
        <RuleBlock>
          <SubTitle>{icon.colors.title}</SubTitle>
          <div className="mt-5">
            <ColorsLead copy={icon.colors} />
          </div>
          <div className="mt-10 grid max-w-[808px] gap-5 @min-[560px]:grid-cols-2 lg:mt-[60px]">
            {(["bg-light-1 text-green", "bg-green text-white"] as const).map((tone) => (
              <div key={tone} data-reveal className={`flex items-center justify-center rounded-card p-10 ${tone}`}>
                <IconMark label="Deer Designer icon" className="w-full max-w-[284px]" />
              </div>
            ))}
          </div>
        </RuleBlock>
        <InUse copy={icon.inUse} />
      </RuleGroup>
    </ShellSection>
  );
}
