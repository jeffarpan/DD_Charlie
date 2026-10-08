import clsx from "clsx";
import Image from "next/image";
import { Button } from "./Button";

type MacPopupProps = {
  title: string;
  body: string;
  cta: { label: string; href: string };
  className?: string;
};

/** Dark "Mac window" card with traffic-light dots (Figma 40000606:1085 — Download Fonts). */
export function MacPopup({ title, body, cta, className }: MacPopupProps) {
  return (
    <div
      className={clsx(
        "relative isolate flex flex-col gap-lg overflow-hidden rounded-popup border-[0.5px] border-white/8 bg-ink p-5",
        className,
      )}
    >
      <Image
        src="/images/brand/antler-watermark-white.webp"
        alt=""
        width={502}
        height={300}
        className="pointer-events-none absolute -right-[110px] -bottom-16 -z-10 h-[300px] w-[502px] max-w-none object-cover object-bottom opacity-6"
      />
      <div aria-hidden className="flex gap-[10px]">
        <span className="size-[10px] rounded-full bg-orange" />
        <span className="size-[10px] rounded-full bg-light-gray" />
        <span className="size-[10px] rounded-full bg-light-gray" />
      </div>
      <div className="flex flex-col gap-lg">
        <div className="flex flex-col gap-xs text-white">
          <h3 className="text-h6 font-semibold">{title}</h3>
          <p className="text-body-2 opacity-60">{body}</p>
        </div>
        <Button href={cta.href} fullWidth>
          {cta.label}
        </Button>
      </div>
    </div>
  );
}
