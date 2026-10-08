import clsx from "clsx";
import Image from "next/image";

export type Tone = "white" | "page" | "light-gray" | "light-1" | "light-2" | "light-3" | "light-4";

const ringBg: Record<Tone, string> = {
  white: "bg-white",
  page: "bg-page",
  "light-gray": "bg-light-gray",
  "light-1": "bg-light-1",
  "light-2": "bg-light-2",
  "light-3": "bg-light-3",
  "light-4": "bg-light-4",
};

type IconBadgeProps = {
  icon: string;
  ring: Tone;
  className?: string;
  /**
   * "inner" = 80 ring + 56 white disc + 22 icon (tiles). "large" = 100 ring + 70 disc + ~35 icon (Mission/Vision,
   * values). "solid" = 80 tinted disc, 10px white border + 34 icon (homepage cards).
   */
  variant?: "inner" | "large" | "solid";
  iconInset?: boolean;
  /** Intrinsic icon size for the "large" variant (Figma icons vary 32–37px). */
  iconSize?: { width: number; height: number };
  /** Inner disc colour for the "large" variant (Figma Words we avoid: Light 3). */
  disc?: Tone;
};

export function IconBadge({ icon, ring, className, variant = "inner", iconInset, iconSize, disc = "white" }: IconBadgeProps) {
  if (variant === "large") {
    return (
      <div className={clsx("flex size-[100px] items-center justify-center rounded-full", ringBg[ring], className)}>
        <span className={clsx("flex size-[70px] items-center justify-center rounded-full", ringBg[disc])}>
          <Image src={icon} alt="" width={iconSize?.width ?? 35} height={iconSize?.height ?? 35} />
        </span>
      </div>
    );
  }
  if (variant === "solid") {
    return (
      <div
        className={clsx(
          "flex size-20 items-center justify-center rounded-full border-[10px] border-white",
          ringBg[ring],
          className,
        )}
      >
        <span className="relative block size-[34px]">
          <Image src={icon} alt="" fill sizes="34px" className={clsx(iconInset && "p-[8.33%]")} />
        </span>
      </div>
    );
  }
  return (
    <div className={clsx("flex size-20 items-center justify-center rounded-full", ringBg[ring], className)}>
      <span className="flex size-14 items-center justify-center rounded-full bg-white">
        <Image src={icon} alt="" width={22} height={22} />
      </span>
    </div>
  );
}

export const toneBg = ringBg;
