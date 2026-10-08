import Image from "next/image";
import clsx from "clsx";
import { RevealImage } from "@/components/motion/RevealImage";
import { StaggerReveal } from "@/components/motion/StaggerReveal";
import type { Crop } from "@/components/ui/CropImage";
import { lookTeasers } from "@/content/how-we-look";

/** Figma bento gap 25 at 1440, tighter on small screens. */
const GAP = "gap-[clamp(12px,1.75vw,25px)]";

function Block({ className }: { className: string }) {
  return <span data-reveal aria-hidden className={clsx("block rounded-media", className)} />;
}

type SwatchRowProps = {
  top: string;
  bottom: string;
  image: { src: string; alt: string };
  crop: Crop;
};

/** Figma Frame 43 (867×446): colour column 146w [top flex-1 · bottom 100h] + image. */
function SwatchRow({ top, bottom, image, crop }: SwatchRowProps) {
  return (
    <div className={clsx("grid aspect-[867/446] grid-cols-[146fr_696fr]", GAP)}>
      <div className={clsx("flex flex-col", GAP)}>
        <Block className={clsx("flex-1", top)} />
        <Block className={clsx("h-[22.4%]", bottom)} />
      </div>
      <RevealImage {...image} sizes="(min-width:1024px) 700px, 80vw" crop={crop} className="h-full" delay={0.1} />
    </div>
  );
}

/** Figma 40000535:2418: sketches + wordmark grid (507×166 each) | icon construction on black (335×357). */
export function LogoBento() {
  const { sketches, wordmark, icon } = lookTeasers.logo;
  return (
    <div className={clsx("grid md:grid-cols-[507fr_335fr]", GAP)}>
      <div className={clsx("grid md:grid-rows-2", GAP)}>
        <RevealImage
          {...sketches}
          sizes="(min-width:768px) 507px, 100vw"
          crop={{ top: "-19.2%", left: "0%", width: "100%", height: "126.9%" }}
          className="aspect-[507/166] md:aspect-auto"
        />
        <RevealImage {...wordmark} sizes="(min-width:768px) 507px, 100vw" className="aspect-[507/166] bg-black md:aspect-auto" delay={0.1} />
      </div>
      <div className="relative aspect-[335/357] rounded-media bg-black">
        <div className="absolute top-[15.69%] left-[7.16%] h-[68.9%] w-[85.97%]">
          <RevealImage {...icon} sizes="(min-width:768px) 330px, 90vw" className="size-full" delay={0.2} />
        </div>
      </div>
    </div>
  );
}

/** Figma 40000535:2438 colour bento: swatch row + [fan photo / yellow] [UI gif · orange / table photo]. */
export function ColorsBento() {
  const { moodboard, fan, ui, table } = lookTeasers.colors;
  return (
    <StaggerReveal className={clsx("flex flex-col", GAP)}>
      <SwatchRow top="bg-green" bottom="bg-purple" image={moodboard} crop={{ top: "-14.48%", left: "-29.02%", width: "136.43%", height: "118.83%" }} />
      <div className={clsx("grid aspect-[867/494] grid-cols-[241fr_601fr]", GAP)}>
        <div className={clsx("flex flex-col", GAP)}>
          <RevealImage {...fan} sizes="(min-width:1024px) 241px, 30vw" className="flex-1" />
          <Block className="h-[18.6%] bg-yellow" />
        </div>
        <div className={clsx("grid grid-rows-2", GAP)}>
          <div className={clsx("grid grid-cols-[419fr_157fr]", GAP)}>
            <div data-reveal className="relative overflow-hidden rounded-media bg-ink">
              <Image src={ui.src} alt={ui.alt} fill unoptimized sizes="419px" className="object-cover motion-reduce:hidden" />
              <Image src={ui.still} alt={ui.alt} fill sizes="419px" className="hidden object-cover motion-reduce:block" />
            </div>
            <Block className="bg-orange" />
          </div>
          <RevealImage
            {...table}
            sizes="(min-width:1024px) 640px, 115vw"
            crop={{ top: "-68.59%", left: "-0.1%", width: "100%", height: "171.94%" }}
            delay={0.1}
          />
        </div>
      </div>
    </StaggerReveal>
  );
}

/** Figma 40000535:2508: yellow / lilac column + phone mockup. */
export function AppsBento() {
  return (
    <StaggerReveal>
      <SwatchRow
        top="bg-yellow"
        bottom="bg-purple"
        image={lookTeasers.applications.phone}
        crop={{ top: "-7.06%", left: "-16.97%", width: "116.96%", height: "182.52%" }}
      />
    </StaggerReveal>
  );
}
