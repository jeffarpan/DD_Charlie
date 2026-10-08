import Image from "next/image";
import clsx from "clsx";

/** Letter vectors of "Brand OS" positioned as in Figma node 40000595:333 (relative to the 680.9×224 lockup). */
const LETTERS = [
  { id: "b", left: "19.599%", top: "59.017%", width: "11.016%", height: "39.894%" },
  { id: "r", left: "31.444%", top: "68.931%", width: "8.153%", height: "29.981%" },
  { id: "a", left: "39.973%", top: "68.931%", width: "9.704%", height: "30.888%" },
  { id: "n", left: "50.047%", top: "68.931%", width: "10.718%", height: "29.981%" },
  { id: "d", left: "61.623%", top: "56.539%", width: "10.460%", height: "43.279%" },
  { id: "o", left: "77.292%", top: "57.929%", width: "12.528%", height: "42.071%" },
  { id: "s", left: "90.813%", top: "57.929%", width: "9.187%", height: "42.071%" },
] as const;

/**
 * "deerdesigner" logo + "Brand OS" (Figma 40000595:331, 680.9×224).
 * The visible logo starts 12.5% from the top (PNG is object-contain in a 527×160 box).
 */
export function BrandLockup({ className, title }: { className?: string; title: string }) {
  return (
    <div className={clsx("brand-lockup relative aspect-[680.908/224]", className)} data-reveal>
      <h1 className="sr-only">{title}</h1>
      <div className="lockup-logo absolute top-0 left-0 h-[71.429%] w-[77.397%]">
        <Image src="/images/brand/logo-green.png" alt="" fill priority sizes="530px" className="object-contain" />
      </div>
      {LETTERS.map((l) => (
        <span
          key={l.id}
          className="lockup-mask absolute overflow-hidden"
          style={{ left: l.left, top: l.top, width: l.width, height: l.height }}
        >
          <Image
            src={`/images/home/brand-os-${l.id}.svg`}
            alt=""
            fill
            priority
            unoptimized
            className="lockup-letter block"
          />
        </span>
      ))}
    </div>
  );
}
