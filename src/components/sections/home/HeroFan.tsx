import Image from "next/image";
import clsx from "clsx";

/** Figma Cards 40000709:718 — 10 tilted frames, left card on top. */
const CARDS: { src: string; rim: string; crop?: { top: string; left: string; width: string; height: string } }[] = [
  { src: "/images/home/hero-fan-1.webp", rim: "border-light-1", crop: { top: "-24.71%", left: "-11.33%", width: "122.72%", height: "163.7%" } },
  { src: "/images/home/hero-fan-2.webp", rim: "border-light-3" },
  { src: "/images/home/hero-fan-3.webp", rim: "border-light-4" },
  { src: "/images/home/hero-fan-4.webp", rim: "border-light-2" },
  { src: "/images/home/hero-fan-5.webp", rim: "border-light-1" },
  { src: "/images/home/hero-fan-6.webp", rim: "border-light-3" },
  { src: "/images/home/hero-fan-7.webp", rim: "border-light-3" },
  { src: "/images/home/hero-fan-8.webp", rim: "border-light-4" },
  { src: "/images/home/hero-fan-9.webp", rim: "border-light-2" },
  { src: "/images/home/hero-fan-10.webp", rim: "border-light-3" },
];

/** Fan row from Figma: 1608 wide, each slot 247×382, overlap 98px, rotate 23.81° / skew 23.93° / scaleY 0.91. */
export function HeroFan({ className }: { className?: string }) {
  return (
    <div className={clsx("relative w-full overflow-hidden", className)} style={{ height: "calc(0.238 * max(111.65vw, 920px))" }}>
      <div aria-hidden className="hero-glow pointer-events-none absolute inset-y-0 left-0 z-20 w-[24%] bg-gradient-to-r from-white to-transparent" data-reveal />
      <div aria-hidden className="hero-glow pointer-events-none absolute inset-y-0 right-0 z-20 w-[24%] bg-gradient-to-l from-white to-transparent" data-reveal />
      <div className="absolute top-0 left-1/2 flex w-[max(111.65vw,920px)] -translate-x-1/2 items-center">
        {CARDS.map((card, i) => (
          <div
            key={card.src}
            className="hero-fan-card flex aspect-[247.19/382.18] w-[15.375%] shrink-0 items-center justify-center -mr-[6.096%] last:mr-0"
            style={{ zIndex: CARDS.length - i }}
          >
            <div className="w-[109%] rotate-[23.81deg] skew-x-[23.93deg] scale-y-[0.91]">
              <div
                className={clsx(
                  "relative aspect-[269.556/273.35] overflow-hidden rounded-swatch border-t-8 border-r-10 shadow-[21px_-14px_19.6px_-3px] shadow-ink/25",
                  card.rim,
                )}
              >
                {card.crop ? (
                  <div className="absolute overflow-hidden" style={card.crop}>
                    <Image src={card.src} alt="" fill sizes="(min-width:1440px) 360px, 46vw" priority className="object-cover" />
                  </div>
                ) : (
                  <Image
                    src={card.src}
                    alt=""
                    fill
                    sizes="(min-width:1440px) 360px, 46vw"
                    priority={i < 6}
                    className="object-cover"
                  />
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
