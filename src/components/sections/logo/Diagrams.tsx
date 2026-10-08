import { ScaleToFit } from "@/components/ui/ScaleToFit";
import { GuideFrame, IconMark, Measure, WordmarkMark } from "./LogoParts";

const LABEL = "absolute text-right text-[12px] leading-normal";

/** Figma Wordmark › Clear Space 40000535:2600 (687×213): wordmark 576×114 inside 1/4x bands. */
export function WordmarkClearSpace() {
  return (
    <div className="mx-auto max-w-[687px]">
      <ScaleToFit width={687} height={213.26}>
        <GuideFrame width={648.93} height={187.61} band={[37.16, 36.25]} className="top-[25.65px] left-[38.07px]" />
        <WordmarkMark label="Deer Designer wordmark with clear space" className="absolute top-[62px] left-[76px] w-[576px] text-green" />
        <Measure length={39.88} className="absolute top-[16.58px] left-[37.16px]" />
        <Measure length={39.88} vertical className="absolute top-[23.83px] left-[32.63px]" />
        <span className={`${LABEL} top-0 left-[28px] w-[39px]`}>1/4x</span>
        <span className={`${LABEL} top-[36px] -left-[5px] w-[26px]`}>1/4x</span>
      </ScaleToFit>
    </div>
  );
}

/** Figma Icon › Clear Space 40000535:2665 (358×356 + labels): deer 284×284 inside 36px bands. Canvas padded 47px each side to keep it centred. */
export function IconClearSpace() {
  return (
    <div className="mx-auto max-w-[452px]">
      <ScaleToFit width={452} height={386}>
        <GuideFrame width={357} height={356} band={[36.5, 36]} className="top-[30px] left-[47px]" />
        <IconMark label="Deer Designer icon with clear space" className="absolute top-[66px] left-[84px] w-[284px] text-green" />
        <Measure length={39.88} className="absolute top-[17.32px] left-[42.66px]" />
        <Measure length={39.88} vertical className="absolute top-[24.57px] left-[38.13px]" />
        <span className={`${LABEL} top-[0.74px] left-[33.5px] w-[39px]`}>1/4x</span>
        <span className={`${LABEL} top-[36.74px] left-[0.5px] w-[26px]`}>1/4x</span>
      </ScaleToFit>
    </div>
  );
}
