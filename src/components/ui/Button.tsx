import clsx from "clsx";
import { TransitionLink } from "@/components/motion/TransitionLink";
import { SvgMask } from "./SvgMask";

type ButtonProps = {
  href: string;
  children: string;
  className?: string;
  fullWidth?: boolean;
  /** primary = orange fill (btn/primary), outline = green stroke (btn/secondary, e.g. "Download Font"). */
  variant?: "primary" | "outline";
};

const ARROW = { src: "/images/icons/arrow-left.svg", ratio: 1 };

/** Figma "button" instance: h52 · px24 · radius 12 · Label-1 Bold · → icon. */
export function Button({ href, children, className, fullWidth, variant = "primary" }: ButtonProps) {
  const outline = variant === "outline";
  return (
    <TransitionLink
      href={href}
      className={clsx(
        "group/btn relative isolate inline-flex h-[52px] items-center justify-center gap-xs overflow-hidden rounded-btn px-lg py-sm text-label font-bold whitespace-nowrap transition-colors duration-500",
        outline ? "border border-green text-green hover:text-white" : "bg-orange text-white",
        fullWidth && "w-full",
        className,
      )}
    >
      <span
        aria-hidden
        className={clsx(
          "absolute inset-0 -z-10 origin-left scale-x-0 transition-transform duration-500 ease-out-expo group-hover/btn:scale-x-100",
          outline ? "bg-green" : "bg-ink",
        )}
      />
      <span>{children}</span>
      <span aria-hidden className="relative size-[18px] overflow-hidden">
        <SvgMask
          {...ARROW}
          className="absolute inset-0 -scale-x-100 transition-transform duration-500 ease-out-expo group-hover/btn:translate-x-full"
        />
        <SvgMask
          {...ARROW}
          className="absolute inset-0 -translate-x-full -scale-x-100 transition-transform duration-500 ease-out-expo group-hover/btn:translate-x-0"
        />
      </span>
    </TransitionLink>
  );
}
