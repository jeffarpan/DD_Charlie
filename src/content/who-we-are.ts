/** Who We Are copy. Source: Figma 40000535:724 (hero :727, What We Stand For :752). */

import type { SubNavSection } from "@/components/layout/SubNav";

export const whoHero = {
  title: "Who We",
  accent: "Are",
  intro: [
    "Your dedicated pod (creative director, senior designers, and specialists) does the real work: reviews, refines, and signs off on everything before it reaches you.",
    "You're not getting an AI tool with a rubber stamp. You're getting a team that uses AI the way a good chef uses a knife sharpener: it makes the work faster, but it doesn't make the decisions.",
  ],
} as const;

export const whoSections: SubNavSection[] = [{ id: "what-we-stand-for", label: "What We Stand For", theme: "tint" }];

export const standFor = {
  title: "What We Stand For",
  values: [
    {
      title: "Radical transparency",
      body: "We tell you what's AI-assisted, what's not, and what we can't do. We keep the process open and only give timelines we can actually meet.",
      icon: "/images/icons/search-green.svg",
    },
    {
      title: "Ego-free\napproach",
      body: "Designers have big egos. That's why whenever we believe there's a better way, we'll deliver alternatives.",
      icon: "/images/icons/handshake.svg",
    },
    {
      title: "Judgment over automation",
      body: "AI does the repetitive work so your pod can spend its time on the part that actually needs a human: taste, context, and knowing your brand.",
      icon: "/images/icons/cog-automation.svg",
    },
    {
      title: "Communication",
      body: "It's better to hear it twice than not at all. The more we communicate, the more we learn and grow.",
      icon: "/images/icons/communication.svg",
    },
    {
      title: "Proactivity",
      body: "We take ownership of the creative process and make sure you get our best, sometimes before you even ask.",
      icon: "/images/icons/search-brown.svg",
    },
  ],
} as const;
