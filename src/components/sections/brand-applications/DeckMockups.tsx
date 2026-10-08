import Image from "next/image";
import { ScaleToFit } from "@/components/ui/ScaleToFit";
import { decks } from "@/content/brand-applications";

/** Absolutely placed artwork inside a Figma box (inset in % of the parent, like the export). */
function Art({ src, inset }: { src: string; inset: string }) {
  return (
    <span className="absolute" style={{ inset }}>
      <Image src={src} alt="" fill sizes="200px" unoptimized />
    </span>
  );
}

/**
 * Figma Frame 2087326697 (544×320): paper texture @ 38% on white + three slides fanned left → right.
 * Slide 1 is live layers (title SVGs + logo); slides 2/3 are flattened SVG exports incl. their drop shadow.
 */
export function DeckSlides() {
  const { slide1, slide2, slide3, texture } = decks;
  return (
    <div role="img" aria-label="Three Deer Designer pitch deck slides" className="overflow-hidden rounded-media bg-white">
      <ScaleToFit width={544} height={320}>
        <Image src={texture} alt="" fill sizes="(min-width:768px) 544px, 100vw" className="object-cover opacity-38" />
        <div className="absolute top-[41px] left-[-13px] h-[168px] w-[254px] overflow-hidden rounded-[5px] bg-white shadow-[0_4px_10.1px_rgb(0_0_0/0.16)]">
          <Art src={slide1.designThat} inset="50% 26% 31.29% 7.48%" />
          <Art src={slide1.feels} inset="67.69% 21.25% 18.03% 7.48%" />
          <Art src={slide1.logo} inset="8.5% 5.44% 84.01% 78%" />
          <Art src={slide1.ai} inset="86.44% 67.17% 10.14% 7.54%" />
        </div>
        <Image src={slide2} alt="" width={274} height={189} unoptimized className="absolute top-[98px] left-[209px] h-[189.2px] w-[274.2px] max-w-none" />
        <Image src={slide3} alt="" width={274} height={189} unoptimized className="absolute top-[180px] left-[441px] h-[189.2px] w-[274.2px] max-w-none" />
      </ScaleToFit>
    </div>
  );
}

const SECTIONS = [
  { top: 23, left: 29 },
  { top: 164, left: -11 },
  { top: 321, left: 29 },
] as const;

/** Figma Frame 2087326698 (303×519, Orange): three website-section slides (288×175, radius 10) zig-zagging. */
export function DeckSections() {
  return (
    <div className="overflow-hidden bg-orange">
      <ScaleToFit width={303} height={519}>
        {decks.sections.map((s, i) => (
          <div key={s.src} className="absolute h-[175px] w-[288px] overflow-hidden rounded-media" style={SECTIONS[i]}>
            <Image src={s.src} alt={s.alt} fill sizes="300px" className="object-cover" />
          </div>
        ))}
      </ScaleToFit>
    </div>
  );
}
