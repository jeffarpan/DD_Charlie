import clsx from "clsx";
import Image from "next/image";
import { TransitionLink } from "@/components/motion/TransitionLink";

type ButtonProps = {
  href: string;
  children: string;
  className?: string;
  fullWidth?: boolean;
};

/** Orange CTA with → (Figma "button" instance, h52 · px24 · radius 12 · Label-1 Bold). */
export function Button({ href, children, className, fullWidth }: ButtonProps) {
  return (
    <TransitionLink
      href={href}
      className={clsx(
        "group/btn relative isolate inline-flex h-[52px] items-center justify-center gap-xs overflow-hidden rounded-btn bg-orange px-lg py-sm text-label font-bold whitespace-nowrap text-white",
        fullWidth && "w-full",
        className,
      )}
    >
      <span
        aria-hidden
        className="absolute inset-0 -z-10 origin-left scale-x-0 bg-ink transition-transform duration-500 ease-out-expo group-hover/btn:scale-x-100"
      />
      <span>{children}</span>
      <span aria-hidden className="relative size-[18px] overflow-hidden">
        <Image
          src="/images/icons/arrow-left.svg"
          alt=""
          width={18}
          height={18}
          className="absolute inset-0 -scale-x-100 transition-transform duration-500 ease-out-expo group-hover/btn:translate-x-full"
        />
        <Image
          src="/images/icons/arrow-left.svg"
          alt=""
          width={18}
          height={18}
          className="absolute inset-0 -translate-x-full -scale-x-100 transition-transform duration-500 ease-out-expo group-hover/btn:translate-x-0"
        />
      </span>
    </TransitionLink>
  );
}
