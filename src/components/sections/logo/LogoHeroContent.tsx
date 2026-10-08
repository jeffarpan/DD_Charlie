import { MacPopup } from "@/components/ui/MacPopup";
import { logoHero } from "@/content/logo";

/** Figma hero: Download Logo Assets popup (40000606:1048, 357w at x495) + right-aligned intro (448w, 46px lower). */
export function LogoHeroContent() {
  const { popup, intro } = logoHero;
  return (
    <div className="flex flex-col gap-10 xl:flex-row xl:items-start xl:justify-between xl:pl-[7px]">
      <MacPopup title={popup.title} body={popup.body} cta={popup.cta} className="w-full max-w-[357px]" />
      <div className="max-w-[448px] text-body xl:pt-[46px] xl:text-right">
        {intro.map((p, i) => (
          <p key={p} className={i > 0 ? "mt-[1.3em]" : undefined}>
            {p}
          </p>
        ))}
      </div>
    </div>
  );
}
