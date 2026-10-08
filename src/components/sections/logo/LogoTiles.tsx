import Image from "next/image";
import type { ReactNode } from "react";
import clsx from "clsx";
import { CropImage } from "@/components/ui/CropImage";
import { SvgMask, LOGO_ICON, LOGO_TEXT, LOGO_WORDMARK } from "@/components/ui/SvgMask";
import { dosDonts, type DontKind } from "@/content/logo";
import { WordmarkMark } from "./LogoParts";

const { images } = dosDonts;

/** Figma example tile: 114px tall, 40/30 padding, 10px radius; the artwork sits in a 277.5×54 box. */
type TileProps = { className?: string; bg?: string; badge?: boolean; children: ReactNode };

export function Tile({ className, bg, badge, children }: TileProps) {
  return (
    <div className={clsx("relative flex h-[114px] items-center justify-center overflow-hidden rounded-card px-6 py-[30px] sm:px-10", className)}>
      {bg && <Image src={bg} alt="" fill sizes="(min-width:640px) 420px, 90vw" className="object-cover" />}
      <div className="relative flex h-[54px] w-[277.5px] max-w-full items-center">{children}</div>
      {badge && <Image src={images.dontBadge} alt="" width={28} height={28} className="absolute top-[10px] left-[10px]" />}
    </div>
  );
}

export type DoKind = (typeof dosDonts.dos.items)[number]["kind"];

export function DoTile({ kind }: { kind: DoKind }) {
  const tone = kind === "contrast" ? "bg-green text-white" : "bg-white text-green";
  return (
    <Tile className={tone} bg={kind === "clean" ? images.cleanBg : undefined}>
      <WordmarkMark label="Deer Designer logo used correctly" className="w-full" />
    </Tile>
  );
}

/** Logo with the text rotated −8° while the deer stays upright (Figma "Do not rotate"). */
function RotatedLogo() {
  return (
    <div role="img" aria-label="Logo with the wordmark rotated" className="relative aspect-[358.66/70.83] w-full">
      <SvgMask {...LOGO_ICON} className="absolute top-0 left-0 w-[22.32%]" />
      <SvgMask {...LOGO_TEXT} className="absolute top-[28%] left-[25.44%] w-[74.56%] -rotate-[8deg]" />
    </div>
  );
}

function DontArt({ kind }: { kind: DontKind }) {
  switch (kind) {
    case "stretch":
      return <SvgMask {...LOGO_WORDMARK} fit="fill" label="Stretched logo" className="h-[85px] w-full shrink-0 text-green" />;
    case "colors":
      return <Image src={images.colors} alt="Logo in unapproved colours" fill sizes="280px" className="object-contain" />;
    case "effects":
      return (
        <span className="w-full text-green drop-shadow-[0_4px_4px_rgb(0_0_0/0.25)]">
          <WordmarkMark label="Logo with a drop shadow" className="w-full" />
        </span>
      );
    case "rotate":
      return (
        <span className="w-full text-green">
          <RotatedLogo />
        </span>
      );
    case "busy":
      return <WordmarkMark label="Logo on a busy photo" className="w-full text-green" />;
    case "modify":
      return (
        <div className="relative aspect-[277.5/74.13] w-full">
          <CropImage
            src={images.modified}
            alt="Logo with redrawn elements"
            sizes="280px"
            crop={{ top: "-13.16%", left: "0.34%", width: "100%", height: "125.25%" }}
          />
        </div>
      );
  }
}

export function DontTile({ kind }: { kind: DontKind }) {
  return (
    <Tile className="bg-white" bg={kind === "busy" ? images.busyBg : undefined} badge>
      <DontArt kind={kind} />
    </Tile>
  );
}
