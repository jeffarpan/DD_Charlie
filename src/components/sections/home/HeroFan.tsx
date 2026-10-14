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

function FanCard({ card, i, eager }: { card: (typeof CARDS)[number]; i: number; eager: boolean }) {
  return (
    <div
      className="hero-fan-card flex aspect-[247.19/382.18] w-[max(15.7vw,129px)] shrink-0 -mr-[max(6.22vw,51px)] items-center justify-center"
      style={{ zIndex: 20 - i }}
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
              <Image src={card.src} alt="" fill sizes="(min-width:1440px) 360px, 46vw" priority={eager} className="object-cover" />
            </div>
          ) : (
            <Image src={card.src} alt="" fill sizes="(min-width:1440px) 360px, 46vw" priority={eager} className="object-cover" />
          )}
        </div>
      </div>
    </div>
  );
}

/** Two copies of the fan so the row can slide forever without a gap. */
export function HeroFan({ className }: { className?: string }) {
  return (
    <div
      className={clsx("relative w-full overflow-hidden [@media(max-height:860px)]:!h-[min(300px,34dvh)]", className)}
      style={{ height: "calc(1.546 * max(15.7vw, 129px))" }}
    >
      <div aria-hidden className="hero-glow pointer-events-none absolute inset-y-0 left-0 z-30 w-[6%] bg-gradient-to-r from-white to-transparent" data-reveal />
      <div aria-hidden className="hero-glow pointer-events-none absolute inset-y-0 right-0 z-30 w-[20%] bg-gradient-to-l from-white from-[18%] to-transparent" data-reveal />
      <div className="hero-fan-track absolute top-0 left-1/2 flex will-change-transform">
        {[0, 1].flatMap((copy) =>
          CARDS.map((card, i) => (
            <FanCard key={`${copy}-${card.src}`} card={card} i={copy * CARDS.length + i} eager={copy === 0 && i < 6} />
          )),
        )}
      </div>
    </div>
  );
}
