"use client";

import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import { REDUCED_MOTION_QUERY } from "@/lib/motion";
import { BRAND_OS, LOGO_WORDMARK, SvgMask } from "@/components/ui/SvgMask";

const VIDEO = "/video/logo-reveal.mp4";
/** Starts with the hero intro's lockup slide (HomeHero: 0.25 + 2 × 0.12s). */
const PLAY_DELAY_MS = 490;

/**
 * "deerdesigner" wordmark + "Brand OS" (Figma 40000595:331, 680.9×224).
 * Plays Zoe's logo-reveal video (1920×1080, white bg). Its final-frame lockup spans x122–1742 / y292–760, which is
 * cropped onto Figma's visible lockup (top ~27.4px into the 224px frame); multiply blends the white away.
 * Mouse hover replays it once it has finished. Reduced motion or blocked autoplay → the static vector lockup.
 */
export function BrandLockup({ className, title }: { className?: string; title: string }) {
  const video = useRef<HTMLVideoElement>(null);
  const [staticLockup, setStaticLockup] = useState(false);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (window.matchMedia(REDUCED_MOTION_QUERY).matches) {
      setStaticLockup(true);
      return;
    }
    const id = window.setTimeout(() => {
      v.play().catch(() => setStaticLockup(true));
    }, PLAY_DELAY_MS);
    return () => window.clearTimeout(id);
  }, []);

  const replay = () => {
    const v = video.current;
    if (!v || !v.ended) return;
    v.currentTime = 0;
    v.play().catch(() => {});
  };

  return (
    <div
      className={clsx("brand-lockup relative aspect-[680.908/224]", className)}
      data-reveal
      onPointerEnter={(e) => e.pointerType === "mouse" && replay()}
    >
      <h1 className="sr-only">{title}</h1>
      {staticLockup ? (
        <>
          <div className="lockup-logo absolute top-0 left-0 flex h-[71.429%] w-[77.397%] items-center">
            <SvgMask {...LOGO_WORDMARK} className="w-full text-green" />
          </div>
          <SvgMask
            {...BRAND_OS}
            className="lockup-brand-os absolute top-[56.539%] left-[19.599%] w-[80.401%] text-ink"
          />
        </>
      ) : (
        <div aria-hidden className="absolute inset-x-0 top-[12.232%] aspect-[1620/468] overflow-hidden">
          <video
            ref={video}
            src={VIDEO}
            muted
            playsInline
            preload="auto"
            disablePictureInPicture
            className="absolute top-[-62.393%] left-[-7.531%] h-[230.769%] w-[118.519%] max-w-none mix-blend-multiply"
          />
        </div>
      )}
    </div>
  );
}
