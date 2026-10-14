"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, useGSAP } from "@/lib/gsap";
import { ease } from "@/lib/motion";
import { ShellSection } from "@/components/layout/InnerPageShell";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Button } from "@/components/ui/Button";
import { Magnetic } from "@/components/motion/Magnetic";
import { RevealImage } from "@/components/motion/RevealImage";
import { aboutSections, whoWeAre } from "@/content/what-were-about";

/**
 * Figma Who We Are 40000535:618 (dark): title + lead (648w) with CTA bottom-right, 73px gap, 550-tall image row:
 * Thiago portrait 335w (script label + arrow) | team photo 300h over [green bar 40w | orange bar 40h / photo].
 */
export function WhoWeAreSection() {
  const root = useRef<HTMLDivElement>(null);
  const { thiago, team, working } = whoWeAre;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top 75%", once: true } });
        tl.from(".bar-v", { scaleY: 0, duration: 1.2, ease: ease.out }, 0.35)
          .from(".bar-h", { scaleX: 0, duration: 1.2, ease: ease.out }, 0.45)
          .from(".thiago-label", { autoAlpha: 0, y: 12, rotate: -14, duration: 0.9, ease: ease.pop }, 0.9)
          .from(".thiago-arrow", { autoAlpha: 0, scale: 0.4, duration: 0.6, ease: ease.pop }, 1.05);
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <ShellSection id={aboutSections[0].id} theme={aboutSections[0].theme}>
      <div className="flex flex-col gap-8 @min-[640px]:flex-row @min-[640px]:items-end @min-[640px]:justify-between">
        <SectionTitle title={whoWeAre.title} lead={whoWeAre.lead} className="max-w-[648px]" />
        <Magnetic className="shrink-0 self-start md:self-auto">
          <Button href={whoWeAre.cta.href}>{whoWeAre.cta.label}</Button>
        </Magnetic>
      </div>

      <div ref={root} className="mt-12 flex flex-col gap-[25px] @min-[640px]:mt-[73px] @min-[640px]:h-[550px] @min-[640px]:flex-row">
        <RevealImage
          src={thiago.src}
          alt={thiago.alt}
          sizes="(min-width:768px) 335px, 100vw"
          crop={{ top: "-4.55%", left: "-7.16%", width: "114.33%", height: "104.55%" }}
          className="h-[480px] bg-ink @min-[640px]:h-full @min-[640px]:w-[335px] @min-[640px]:shrink-0"
        >
          <span aria-hidden className="thiago-arrow absolute bottom-[105px] left-[68px] flex h-[26.656px] w-[20.033px] items-center justify-center">
            <Image src="/images/what-were-about/thiago-arrow.svg" alt="" width={30.5618} height={16.2297} className="h-[13.315px] w-[22.474px] max-w-none rotate-[69.14deg] -scale-y-100" />
          </span>
          <span aria-hidden className="thiago-label absolute bottom-[68px] left-[35px] -rotate-[7.62deg] font-script text-[35px] leading-[34px] text-green">
            {thiago.label}
          </span>
        </RevealImage>

        <div className="flex flex-1 flex-col gap-[25px]">
          <RevealImage src={team.src} alt={team.alt} sizes="(min-width:768px) 37vw, 100vw" className="h-[220px] sm:h-[300px]" delay={0.1} />
          <div className="flex h-[200px] gap-[25px] md:h-auto md:flex-1">
            <span aria-hidden className="bar-v w-10 shrink-0 origin-bottom rounded-media bg-green" />
            <div className="flex flex-1 flex-col gap-[25px]">
              <span aria-hidden className="bar-h h-10 shrink-0 origin-left rounded-media bg-orange" />
              <RevealImage
                src={working.src}
                alt={working.alt}
                sizes="(min-width:768px) 30vw, 100vw"
                crop={{ top: "-79.53%", left: "-12.27%", width: "126.96%", height: "236.73%" }}
                className="flex-1"
                delay={0.2}
              />
            </div>
          </div>
        </div>
      </div>
    </ShellSection>
  );
}
