import Image from "next/image";
import clsx from "clsx";

export type TintTone = "cream" | "coral" | "lilac";

const toneBg: Record<TintTone, string> = { cream: "bg-cream/50", coral: "bg-light-3", lilac: "bg-light-2/50" };

type TintCardProps = {
  title: string;
  body: string;
  icon: { src: string; width: number; height: number };
  tone: TintTone;
  className?: string;
};

/** Figma tinted card (Creative DNA 40000535:700, Key Brand Messages :2324): radius 24, p30–32, 35px icon, H6 + muted body. */
export function TintCard({ title, body, icon, tone, className }: TintCardProps) {
  return (
    <article data-reveal className={clsx("flex flex-col gap-[10px] rounded-tile p-[30px] text-ink sm:p-8", toneBg[tone], className)}>
      <Image src={icon.src} alt="" width={icon.width} height={icon.height} />
      <h3 className="text-h6 font-semibold">{title}</h3>
      <p className="text-body-2 text-muted">{body}</p>
    </article>
  );
}
