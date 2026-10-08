"use client";

import { useRef } from "react";
import Image from "next/image";
import clsx from "clsx";
import { gsap, useGSAP } from "@/lib/gsap";
import { ease } from "@/lib/motion";
import { messaging } from "@/content/how-we-sound";
import { ScaleToFit } from "@/components/ui/ScaleToFit";

const DOTS = ["bg-orange", "bg-yellow", "bg-green"] as const;

/**
 * Figma Messaging Principles image 40000535:2267, laid out on its 867px stage: 709-wide chat window (p23, radius 20,
 * grey-12 → orange-7 gradient), lilac brush blob behind it, script notes "Be clear" / "Be confident" with arrows.
 * Motion: window rises, messages arrive one by one, each note lands after its message.
 */
export function ChatMockup() {
  const root = useRef<HTMLDivElement>(null);
  const { chat, notes } = messaging;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top 70%", once: true } });
        tl.from(".chat-blob", { scale: 0.5, rotate: -80, autoAlpha: 0, duration: 1.4, ease: ease.out })
          .from(".chat-window", { y: 60, autoAlpha: 0, duration: 1.1, ease: ease.out }, 0.1)
          .from(".chat-msg", { y: 16, scale: 0.94, autoAlpha: 0, duration: 0.6, ease: ease.pop, stagger: 0.45 }, 0.6)
          .from(".note-clear", { x: 20, autoAlpha: 0, duration: 0.7, ease: ease.soft }, 1.25)
          .from(".note-confident", { y: 20, autoAlpha: 0, duration: 0.7, ease: ease.soft }, 2.15);
        gsap.to(".chat-blob", {
          yPercent: -12,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true },
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <div ref={root}>
      <ScaleToFit width={867} height={430}>
        <Image
          src="/images/how-we-sound/brush-blob-lilac.svg"
          alt=""
          width={370.947}
          height={369.125}
          className="chat-blob absolute top-[110px] -left-[90px] -rotate-[43.44deg]"
        />
        <div className="chat-window relative flex w-[709px] flex-col gap-[18px] overflow-clip rounded-swatch border border-white/8 bg-linear-to-b from-grey-12 to-orange-7 p-[23px] shadow-[0_50px_100px_-40px_rgb(0_0_0/0.7)]">
          <div className="flex items-center justify-between">
            <div className="flex gap-[7px]">
              {DOTS.map((c) => (
                <span key={c} className={clsx("size-[11px] rounded-full", c)} />
              ))}
            </div>
            <div className="flex items-center gap-1.5 text-[11px] leading-[17px] text-mock-url">
              <span className="size-2 rounded-full bg-yellow" />
              {chat.url}
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="flex size-6 items-center justify-center rounded-[6px] bg-green text-[8.5px] font-bold text-white">{chat.avatar}</span>
            <span className="flex flex-col gap-px">
              <span className="text-[11px] font-bold text-white">{chat.name}</span>
              <span className="text-[8.5px] text-mock-muted">{chat.role}</span>
            </span>
            <span className="ml-auto rounded-full bg-mock-pill px-[9px] py-1 text-[8.5px] text-mock-pill-text">{chat.status}</span>
          </div>
          <div className="flex flex-col gap-3">
            {chat.messages.map((m, i) => {
              const us = i % 2 === 1;
              return (
                <div key={i} className={clsx("chat-msg flex flex-col gap-[3px]", us ? "origin-bottom-right items-end" : "origin-bottom-left items-start")}>
                  <span className="text-[8px] text-mock-muted">{m.from}</span>
                  <p
                    className={clsx(
                      "w-[300px] rounded-[12px] px-[11px] py-2 text-[10.5px] leading-[14px]",
                      us ? "rounded-br-[3px] bg-yellow text-ink" : "rounded-bl-[3px] bg-mock-bubble text-mock-text",
                    )}
                  >
                    {m.text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
        <div aria-hidden className="note-clear absolute top-[153.9px] left-[674.5px]">
          <Image
            src="/images/how-we-sound/arrow-be-clear.svg"
            alt=""
            width={46.0108}
            height={18.3119}
            className="absolute top-[14px] left-0 max-w-none rotate-[167.1deg] -scale-x-100"
          />
          <span className="absolute top-0 left-[56px] block -rotate-2 font-script text-[35px] leading-[34px] whitespace-nowrap text-green">
            {notes.clear}
          </span>
        </div>
        <div aria-hidden className="note-confident absolute top-[358.4px] left-[539px]">
          <Image
            src="/images/how-we-sound/arrow-be-confident.svg"
            alt=""
            width={40.0226}
            height={18.5279}
            className="absolute top-2 left-[58px] max-w-none rotate-[115.92deg]"
          />
          <span className="absolute top-[31px] left-0 block -rotate-[1.48deg] font-script text-[35px] leading-[34px] whitespace-nowrap text-orange">
            {notes.confident}
          </span>
        </div>
      </ScaleToFit>
    </div>
  );
}
