import Image from "next/image";
import { ShellSection } from "@/components/layout/InnerPageShell";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { dosDonts, logoSections } from "@/content/logo";
import { RuleBlock, RuleGroup, SmallTitle } from "./LogoParts";
import { DoTile, DontTile } from "./LogoTiles";

function Heading({ icon, size, title, lead, tone }: { icon: string; size: number; title: string; lead: string; tone: string }) {
  return (
    <>
      <h3 data-reveal className={`flex items-center gap-[10px] font-serif text-[clamp(26px,2.22vw,32px)] leading-[0.89] ${tone}`}>
        <Image src={icon} alt="" width={size} height={size} />
        {title}
      </h3>
      <p data-reveal className="mt-5 text-body">
        {lead}
      </p>
    </>
  );
}

/** Figma Do's and Don'ts 40000535:2804 (tint). */
export function DosDonts() {
  const s = logoSections[5];
  const { dos, donts, images } = dosDonts;
  return (
    <ShellSection id={s.id} theme={s.theme}>
      <SectionTitle title={dosDonts.title} lead={dosDonts.lead} />
      <RuleGroup>
        <RuleBlock>
          <Heading icon={images.check} size={27} title={dos.title} lead={dos.lead} tone="text-green" />
          <ul className="mt-10 flex flex-col gap-8 lg:mt-[60px]">
            {dos.items.map((item) => (
              <li key={item.kind} data-reveal className="flex flex-col gap-5 @min-[680px]:flex-row @min-[680px]:items-center @min-[680px]:gap-8">
                <div className="@min-[680px]:w-[377px] @min-[680px]:shrink-0">
                  <DoTile kind={item.kind} />
                </div>
                <div className="sm:max-w-[300px]">
                  <SmallTitle>{item.title}</SmallTitle>
                  <p className="mt-3 text-body-3">{item.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </RuleBlock>
        <RuleBlock>
          <Heading icon={images.dontHeading} size={26} title={donts.title} lead={donts.lead} tone="text-orange" />
          <ul className="mt-10 grid gap-x-8 gap-y-10 @min-[560px]:grid-cols-2 lg:mt-[60px] lg:pr-[60px]">
            {donts.items.map((item) => (
              <li key={item.kind} data-reveal>
                <DontTile kind={item.kind} />
                <SmallTitle className="mt-5">{item.title}</SmallTitle>
                <p className="mt-3 text-body-3">{item.body}</p>
              </li>
            ))}
          </ul>
        </RuleBlock>
      </RuleGroup>
    </ShellSection>
  );
}
