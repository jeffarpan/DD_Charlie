import clsx from "clsx";
import { RevealImage } from "@/components/motion/RevealImage";
import type { Crop } from "@/components/ui/CropImage";
import { decks, print, website } from "@/content/brand-applications";
import { AppsBento } from "./AppsBento";
import { DeckSections, DeckSlides } from "./DeckMockups";

type ShotProps = { src: string; alt: string; crop?: Crop; tall?: boolean; low?: boolean; tone?: string; delay?: number };

/** Figma bento image card: radius 10, tall = 303×519 (often on a brand-colour fill), wide = 544×320 / 544×326. */
function Shot({ src, alt, crop, tall, low, tone, delay }: ShotProps) {
  return (
    <RevealImage
      src={src}
      alt={alt}
      crop={crop}
      delay={delay}
      sizes={tall ? "(min-width:768px) 303px, 90vw" : "(min-width:768px) 544px, 100vw"}
      className={clsx(tall ? "aspect-[303/519]" : low ? "aspect-[544/326]" : "aspect-[544/320]", tone)}
    />
  );
}

export function WebsitePanel() {
  return (
    <AppsBento
      a={<Shot {...website.strip} tall tone="bg-green" crop={{ top: "-188.74%", left: "15.82%", width: "98.82%", height: "620.22%" }} />}
      b={<Shot {...website.laptop} crop={{ top: "-24.71%", left: "-11.33%", width: "122.72%", height: "163.7%" }} delay={0.1} />}
      c={<Shot {...website.desk} low />}
      d={<Shot {...website.strip} tall tone="bg-orange" crop={{ top: "-376.19%", left: "-19.32%", width: "99.69%", height: "625.72%" }} delay={0.1} />}
    />
  );
}

export function PresentationsPanel() {
  return (
    <AppsBento
      a={<Shot {...decks.laptop} tall tone="bg-green" crop={{ top: "-3.95%", left: "-57.67%", width: "246.86%", height: "108.09%" }} />}
      b={<DeckSlides />}
      c={<Shot {...decks.tablet} low crop={{ top: "-20.2%", left: "-11%", width: "122.12%", height: "152.72%" }} />}
      d={<DeckSections />}
    />
  );
}

export function PrintPanel() {
  return (
    <AppsBento
      a={<Shot {...print.cards} tall tone="bg-green" crop={{ top: "0%", left: "-64.19%", width: "228.38%", height: "100%" }} />}
      b={<Shot {...print.poster} crop={{ top: "-27.09%", left: "-9.56%", width: "119.12%", height: "151.87%" }} delay={0.1} />}
      c={<Shot {...print.sign} low />}
      d={<Shot {...print.book} tall tone="bg-mock-paper" crop={{ top: "5.91%", left: "-50.43%", width: "187.02%", height: "81.89%" }} delay={0.1} />}
    />
  );
}
