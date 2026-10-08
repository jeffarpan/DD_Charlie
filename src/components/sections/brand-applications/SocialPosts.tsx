import Image from "next/image";
import { CropImage } from "@/components/ui/CropImage";
import { ScaleToFit } from "@/components/ui/ScaleToFit";
import { SvgMask, LOGO_ICON } from "@/components/ui/SvgMask";
import { social } from "@/content/brand-applications";

/** Figma "Post card" 40000605:970 (544×314, white, radius 14). */
export function PostCard() {
  const { post, postPhoto } = social;
  return (
    <div role="img" aria-label={`Social post: ${post.text}`} className="overflow-hidden rounded-[14px] bg-white text-ink">
      <ScaleToFit width={544} height={314}>
        <div className="flex size-full flex-col gap-5 px-4 py-[13px]">
          <div className="flex min-h-0 flex-1 flex-col gap-[7px]">
            <div className="flex items-center gap-[7px]">
              <span className="flex size-[35px] items-center justify-center rounded-full bg-green text-white">
                <SvgMask {...LOGO_ICON} className="w-[15px]" />
              </span>
              <div className="w-[96px]">
                <p className="text-[14px] font-semibold">{post.name}</p>
                <p className="text-[11px] text-mock-grey">{post.meta}</p>
              </div>
            </div>
            <p className="text-[13px] leading-[18px]">{post.text}</p>
            <div className="relative min-h-0 flex-1 overflow-hidden rounded-media">
              <CropImage src={postPhoto.src} alt="" sizes="(min-width:768px) 512px, 100vw" crop={{ top: "-35.16%", left: "0%", width: "100%", height: "203.17%" }} />
            </div>
          </div>
          <p className="text-[12px] whitespace-pre text-mock-grey">{post.actions.join("        ")}</p>
        </div>
      </ScaleToFit>
    </div>
  );
}

const TILE = "absolute size-[165.33px] overflow-hidden rounded-[8px]";
const COL = [16, 189.33, 362.67];
const ROW = [94, 267.33];

/** Figma "Instagram Profile Grid" 40000605:983 (544×326, Black): header + 3×2 posts (bottom row cropped). */
export function ProfileGrid() {
  const { handle, profile, posts, gridPhoto, storyPhoto } = social;
  return (
    <div role="img" aria-label={`Instagram profile @${handle}: ${profile.bio}`} className="overflow-hidden rounded-media bg-ink text-white">
      <ScaleToFit width={544} height={326.27}>
        <span className="absolute top-[20px] left-[22px] flex size-[40px] items-center justify-center rounded-full bg-green">
          <SvgMask {...LOGO_ICON} className="w-[24px]" />
        </span>
        <p className="absolute top-[20px] left-[78px] text-[15px] font-semibold">{handle}</p>
        <p className="absolute top-[42px] left-[78px] text-[12px] text-white/70">{profile.bio}</p>
        <p className="absolute top-[60px] left-[78px] text-[12px] whitespace-pre text-white/70">{profile.stats.join("      ")}</p>

        <div className={`${TILE} bg-yellow text-ink`} style={{ left: COL[0], top: ROW[0] }}>
          <p className="absolute top-[24px] left-[14px] w-[137px] font-serif text-[22px] leading-[26px]">{posts.quote.text}</p>
          <p className="absolute top-[141px] left-[14px] text-[10px] text-ink/70">{posts.quote.by}</p>
        </div>
        <div className={TILE} style={{ left: COL[1], top: ROW[0] }}>
          <Image src={gridPhoto.src} alt="" fill sizes="170px" className="object-cover" />
        </div>
        <div className={`${TILE} bg-orange`} style={{ left: COL[2], top: ROW[0] }}>
          <p className="absolute top-[6px] left-[14px] font-serif text-[64px]">{posts.steps.big}</p>
          <p className="absolute top-[117px] left-[14px] w-[137px] text-[13px] font-medium">{posts.steps.text}</p>
        </div>
        <div className={`${TILE} bg-purple`} style={{ left: COL[0], top: ROW[1] }}>
          <p className="absolute top-[14px] left-[14px] text-[10px] font-semibold">{posts.tip.label}</p>
          <p className="absolute top-[36px] left-[14px] font-serif text-[26px] leading-[28px]">
            {posts.tip.text[0]}
            <br />
            {posts.tip.text[1]}
          </p>
        </div>
        <div className={`${TILE} bg-green`} style={{ left: COL[1], top: ROW[1] }}>
          <p className="absolute top-[105px] left-[14px] w-[137px] font-serif text-[18px] leading-[22px]">
            {posts.teal[0]}
            <br />
            {posts.teal[1]}
          </p>
        </div>
        <div className={TILE} style={{ left: COL[2], top: ROW[1] }}>
          <Image src={storyPhoto.src} alt="" fill sizes="170px" className="object-cover" />
        </div>
      </ScaleToFit>
    </div>
  );
}
