import { ShellSection } from "@/components/layout/InnerPageShell";
import { RevealImage } from "@/components/motion/RevealImage";
import { photography, visualSections } from "@/content/visual-style";
import { SectionIntro } from "./SectionIntro";

const GAP = "gap-[clamp(12px,1.75vw,25px)]";

/**
 * Figma Photography & Image 40000535:2999 (dark): two 867-wide rows, 25px gaps, radius 10 (hero shot 16).
 * Row 1 (446): [329 col: 220 / 201] | 513. Row 2 (494): [601 col: (288 | 288) 174 / 295] | [241 col: 296 / 173].
 */
export function Photography() {
  const s = visualSections[0];
  const p = photography.photos;
  return (
    <ShellSection id={s.id} theme={s.theme}>
      <SectionIntro title={photography.title} kicker={photography.kicker} body={photography.body} />
      <div className={`mt-10 flex flex-col lg:mt-[60px] ${GAP}`}>
        <div className={`grid md:aspect-[867/446] md:grid-cols-[329fr_513fr] ${GAP}`}>
          <div className={`grid grid-cols-2 md:grid-cols-1 md:grid-rows-[220fr_201fr] ${GAP}`}>
            <RevealImage {...p.teamSofa} sizes="(min-width:768px) 329px, 50vw" className="aspect-[329/220] md:aspect-auto" />
            <RevealImage {...p.teamGroup} sizes="(min-width:768px) 329px, 50vw" className="aspect-[329/220] md:aspect-auto" delay={0.1} />
          </div>
          <div className="overflow-hidden rounded-popup">
            <RevealImage {...p.designerMonitor} sizes="(min-width:768px) 680px, 100vw" className="aspect-[513/446] md:aspect-auto md:h-full" delay={0.15} />
          </div>
        </div>
        <div className={`grid md:aspect-[867/494] md:grid-cols-[601fr_241fr] ${GAP}`}>
          <div className={`grid md:grid-rows-[174fr_295fr] ${GAP}`}>
            <div className={`grid grid-cols-2 ${GAP}`}>
              <RevealImage {...p.workshopWall} sizes="(min-width:768px) 288px, 50vw" className="aspect-[288/174] md:aspect-auto" />
              <RevealImage {...p.teamLaughing} sizes="(min-width:768px) 288px, 50vw" className="aspect-[288/174] md:aspect-auto" delay={0.1} />
            </div>
            <RevealImage {...p.laptopRequest} sizes="(min-width:768px) 601px, 100vw" className="aspect-[601/295] md:aspect-auto" delay={0.15} />
          </div>
          <div className={`grid grid-cols-2 md:grid-cols-1 md:grid-rows-[296fr_173fr] ${GAP}`}>
            <RevealImage
              {...p.videoCall}
              sizes="(min-width:768px) 241px, 50vw"
              crop={{ top: "-0.12%", left: "-49.29%", width: "184.67%", height: "100.07%" }}
              className="aspect-[241/296] md:aspect-auto"
              delay={0.2}
            />
            <RevealImage {...p.teamDesk} sizes="(min-width:768px) 262px, 80vw" className="aspect-[241/296] md:aspect-auto" delay={0.25} />
          </div>
        </div>
      </div>
    </ShellSection>
  );
}
