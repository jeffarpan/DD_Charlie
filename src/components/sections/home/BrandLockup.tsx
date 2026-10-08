import clsx from "clsx";
import { BRAND_OS, LOGO_WORDMARK, SvgMask } from "@/components/ui/SvgMask";

/**
 * "deerdesigner" wordmark + "Brand OS" (Figma 40000595:331, 680.9×224).
 * Logo box 527×160 at top-left (wordmark centred in it); "Brand OS" vectors 40000595:333 bottom-right.
 */
export function BrandLockup({ className, title }: { className?: string; title: string }) {
  return (
    <div className={clsx("brand-lockup relative aspect-[680.908/224]", className)} data-reveal>
      <h1 className="sr-only">{title}</h1>
      <div className="lockup-logo absolute top-0 left-0 flex h-[71.429%] w-[77.397%] items-center">
        <SvgMask {...LOGO_WORDMARK} className="w-full text-green" />
      </div>
      <SvgMask
        {...BRAND_OS}
        className="lockup-brand-os absolute top-[56.539%] left-[19.599%] w-[80.401%] text-ink"
      />
    </div>
  );
}
