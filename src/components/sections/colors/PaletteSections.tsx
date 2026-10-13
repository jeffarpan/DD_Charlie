import { ShellSection } from "@/components/layout/InnerPageShell";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { colorsSections, neutrals, primary, secondary } from "@/content/colors";
import { SwatchCard } from "./SwatchCard";
import { SwatchGroup } from "./SwatchGroup";

const [sPrimary, sSecondary, sNeutrals] = colorsSections;

/** Figma Primary 40000535:926 — two 717×295 cards, second offset 150px right and overlapping by 107px. */
export function PrimaryPalette() {
  const [sea, coral] = primary.swatches;
  return (
    <ShellSection id={sPrimary.id} theme={sPrimary.theme}>
      <SectionTitle title={primary.title} lead={primary.lead} />
      <SwatchGroup className="mt-[73px] flex flex-col">
        <div className="swatch-fly relative z-0 -mb-10 sm:pr-[17.3%] lg:-mb-[107px]">
          <SwatchCard swatch={sea} className="justify-between pb-16! sm:items-start lg:h-[295px] lg:pb-10!" />
        </div>
        <div className="swatch-fly relative z-10 sm:pl-[17.3%]">
          <SwatchCard swatch={coral} nameFirst className="justify-between sm:items-end lg:h-[295px]" />
        </div>
      </SwatchGroup>
    </ShellSection>
  );
}

/** Figma Secondary 40000535:945 — 397×433 lilac + Marigold (flex-1, 279 tall) overlapping by 71px. */
export function SecondaryPalette() {
  const [lilac, marigold] = secondary.swatches;
  return (
    <ShellSection id={sSecondary.id} theme={sSecondary.theme}>
      <SectionTitle title={secondary.title} lead={secondary.lead} />
      <SwatchGroup className="mt-[60px] flex flex-col xl:flex-row xl:items-center">
        <div className="swatch-fly relative z-0 -mb-10 xl:mb-0 xl:-mr-[71px] xl:w-[397px] xl:shrink-0">
          <SwatchCard swatch={lilac} className="justify-between pb-20! sm:flex-col xl:h-[433px] xl:pb-10!" />
        </div>
        <div className="swatch-fly relative z-10 xl:flex-1">
          <SwatchCard swatch={marigold} nameFirst className="justify-between sm:items-center xl:h-[279px]" />
        </div>
      </SwatchGroup>
    </ShellSection>
  );
}

/** Figma Neutrals 40000535:963 — title left, Ink (218) over White (246) right, overlap 71px. */
export function Neutrals() {
  const [ink, white] = neutrals.swatches;
  return (
    <ShellSection id={sNeutrals.id} theme={sNeutrals.theme}>
      <div className="flex flex-col gap-[60px] min-[1400px]:flex-row min-[1400px]:items-center">
        <SectionTitle
          title={neutrals.title}
          lead={
            <>
              {neutrals.lead[0]}
              <span className="mt-[1.15em] block">{neutrals.lead[1]}</span>
            </>
          }
          className="min-[1400px]:flex-1"
        />
        <SwatchGroup className="flex w-full max-w-[404px] flex-col min-[1400px]:flex-1">
          <div className="swatch-fly relative z-10 -mb-[71px]">
            <SwatchCard swatch={ink} className="justify-between sm:items-start sm:h-[218px]" />
          </div>
          <div className="swatch-fly relative z-0">
            <SwatchCard swatch={white} nameFirst className="justify-between pt-[96px] sm:items-end sm:h-[246px] sm:pb-[23px]" />
          </div>
        </SwatchGroup>
      </div>
    </ShellSection>
  );
}
