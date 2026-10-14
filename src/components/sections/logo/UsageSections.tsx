import { ShellSection } from "@/components/layout/InnerPageShell";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { CropImage } from "@/components/ui/CropImage";
import { logoSections, minimumSize, placement } from "@/content/logo";
import { IconMark, Measure, RuleBlock, RuleGroup, SmallTitle, SubTitle, WordmarkMark } from "./LogoParts";

type SizeSpec = { readonly label: readonly string[]; readonly size: number; readonly unit: string };

/** One Figma "Recommended minimum" column: serif label (2 lines) · wordmark + icon at the minimum width with dimension arrows. */
function SizeColumn({ spec }: { spec: SizeSpec }) {
  const caption = "text-center text-[12px] leading-normal";
  return (
    <div data-reveal className="flex flex-col gap-10">
      <SmallTitle className="min-h-[1.78em]">
        {spec.label.map((l, i) => (
          <span key={l}>
            {i > 0 && <br />}
            {l}
          </span>
        ))}
      </SmallTitle>
      <div className="flex items-start gap-10">
        <div className="flex flex-col items-center gap-[6px]" style={{ width: spec.size + 0.84 }}>
          <WordmarkMark label={`Wordmark at ${spec.size}px`} className="w-full text-green" />
          <Measure length={spec.size + 0.4} />
          <p className={caption}>{spec.unit}</p>
        </div>
        <div className="flex flex-col items-center gap-[6px]" style={{ width: spec.size + 0.84 }}>
          <IconMark label={`Icon at ${spec.size}px`} className="w-full text-green" />
          <Measure length={spec.size + 0.4} />
          <p className={caption}>{spec.unit}</p>
        </div>
      </div>
    </div>
  );
}

/** Figma Minimum Size 40000535:2717 (dark). */
export function MinimumSize() {
  const s = logoSections[3];
  return (
    <ShellSection id={s.id} theme={s.theme}>
      <SectionTitle title={minimumSize.title} lead={minimumSize.lead} className="lg:pr-[100px]" />
      <RuleGroup>
        <RuleBlock>
          <SubTitle>{minimumSize.subtitle}</SubTitle>
          <div className="mt-10 grid max-w-[838px] gap-12 @min-[560px]:grid-cols-2 @min-[560px]:gap-8 lg:mt-[60px]">
            <SizeColumn spec={minimumSize.digital} />
            <SizeColumn spec={minimumSize.small} />
          </div>
        </RuleBlock>
      </RuleGroup>
    </ShellSection>
  );
}

/** Figma Placement Guidelines 40000535:2778: desktop browser (820×543, Purple 30% stroke) + phone (441×581). */
export function Placement() {
  const s = logoSections[4];
  const { desktop, mobile } = placement;
  return (
    <ShellSection id={s.id} theme={s.theme}>
      <SectionTitle title={placement.title} lead={placement.lead} className="lg:pr-[60px]" />
      <RuleGroup>
        <RuleBlock>
          <SubTitle>{placement.subtitle}</SubTitle>
          <SmallTitle className="mt-5">{desktop.label}</SmallTitle>
          <div data-reveal className="relative mt-10 aspect-[820/543] max-w-[820px] overflow-hidden rounded-card border border-purple/30 lg:mt-[60px]">
            <CropImage
              src={desktop.src}
              alt={desktop.alt}
              sizes="(min-width:1024px) 820px, 100vw"
              crop={{ top: "0.07%", left: "-0.09%", width: "146.07%", height: "145.8%" }}
            />
          </div>
        </RuleBlock>
        <RuleBlock>
          <SmallTitle>{mobile.label}</SmallTitle>
          <div data-reveal className="relative mt-10 aspect-[441/581] max-w-[441px] lg:mt-[60px]">
            <CropImage
              src={mobile.src}
              alt={mobile.alt}
              sizes="(min-width:768px) 441px, 90vw"
              crop={{ top: "-7.41%", left: "-0.2%", width: "100%", height: "167.65%" }}            />
          </div>
        </RuleBlock>
      </RuleGroup>
    </ShellSection>
  );
}
