"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import clsx from "clsx";
import { usePathname } from "next/navigation";
import { audioByRoute, navbar } from "@/content/site";

const BARS = [0, 0.2, 0.4, 0.1];

/** "Play/Pause audio version" (Figma 40000595:314). Hidden on routes without an audio file. */
export function AudioToggle({ className }: { className?: string }) {
  const pathname = usePathname();
  const src = audioByRoute[pathname];
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const el = audio.current;
    return () => {
      el?.pause();
      setPlaying(false);
    };
  }, [pathname]);

  if (!src) return null;

  const label = playing ? navbar.audio.pause : navbar.audio.play;

  const toggle = async () => {
    const el = audio.current;
    if (!el) return;
    if (el.paused) {
      try {
        await el.play();
      } catch {
        setPlaying(false);
      }
    } else {
      el.pause();
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={toggle}
        aria-pressed={playing}
        aria-label={label}
        className={clsx(
          "group/audio relative isolate flex h-[var(--nav-ctl)] min-w-[var(--nav-ctl)] items-center justify-center gap-xs overflow-hidden rounded-btn bg-orange px-[clamp(10px,1.667vw,24px)] text-[clamp(14px,1.1112vw,16px)] leading-[22px] font-bold tracking-[-0.18px] whitespace-nowrap text-white",
          className,
        )}
      >
        <span
          aria-hidden
          className="absolute inset-0 -z-10 origin-left scale-x-0 bg-ink transition-transform duration-500 ease-out-expo group-hover/audio:scale-x-100"
        />
        <span className="hidden md:inline">{label}</span>
        <span aria-hidden className="relative flex size-5 items-center justify-center">
          {playing ? (
            <span className="flex h-[14px] items-end gap-[3px]">
              {BARS.map((delay, i) => (
                <span
                  key={i}
                  className="h-full w-[3px] origin-bottom rounded-full bg-white"
                  style={{ animation: `eq-bar 0.9s ${delay}s ease-in-out infinite` }}
                />
              ))}
            </span>
          ) : (
            <Image src="/images/icons/volume.svg" alt="" width={20} height={20} loading="eager" />
          )}
        </span>
      </button>
      <audio
        ref={audio}
        src={src}
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
      />
    </>
  );
}
