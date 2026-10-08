/** What We're About copy. Source: Figma 40000535:588 (hero :591, Who We Are :618, Why :643, Mission :660, DNA :687). */

import type { SubNavSection } from "@/components/layout/SubNav";
import { routes } from "./site";

export const aboutHero = { title: "What We’re", accent: "About" } as const;

export const aboutSections: SubNavSection[] = [
  { id: "who-we-are", label: "Who We Are", theme: "dark" },
  { id: "why-we-do-it", label: "Why We Do It", theme: "light" },
  { id: "mission-vision", label: "Our Mission & Vision", theme: "tint" },
  { id: "creative-dna", label: "Our Creative DNA", theme: "light" },
];

export const whoWeAre = {
  title: "Who We Are",
  lead: "Deer Designer was created in 2018 by Thiago de Carvalho. The main idea was to give everyone a chance to have professional design help — reliable and always available. Our goal is to democratize design work and to make \"small\" look BIG.",
  cta: { label: "Who We Are", href: routes.whoWeAre },
  thiago: { src: "/images/what-were-about/thiago.webp", alt: "Thiago de Carvalho, founder of Deer Designer", label: "Thiago" },
  team: { src: "/images/what-were-about/team.webp", alt: "The Deer Designer team together in the studio" },
  working: { src: "/images/what-were-about/team-working.webp", alt: "Deer Designer designers working at their desks" },
} as const;

export const whyWeDoIt = {
  title: "Why We Do It",
  lead: "Good design shouldn't be a Fortune 500 privilege, or a coin flip on whichever freelancer happens to be free this week.",
  image: { src: "/images/what-were-about/dedicated-pod.webp", alt: "A Deer Designer pod reviewing printed work together" },
  eyebrow: "A dedicated pod",
  pod: ["A creative director,", "2 senior designers,", "3 to 4 production designers,", "and a client success manager."],
  body: [
    "We watched agencies and growing companies get squeezed: too much work for a solo freelancer, too little budget for a full in-house department, and nowhere good in between.",
    "So we built the in-between. A dedicated pod, the output of an in-house team, at a fraction of the cost, with AI doing the heavy lifting on production so your team spends its time on the part that actually needs a human: taste, context, and knowing your brand.",
  ],
} as const;

export const missionVision = {
  title: "Our Mission & Vision",
  cards: [
    {
      title: "Mission",
      body: "We give agencies and growing companies a design team they can actually rely on: fast, consistent, and built around AI-powered production with real human judgment on every output. No freelancer roulette, no waiting on one person's calendar.",
      icon: "/images/icons/mission.svg",
      iconSize: { width: 32, height: 35 },
    },
    {
      title: "Vision",
      body: "To become the default design team for agencies and companies who've outgrown freelancers but aren't ready to build a complete in-house department, and to prove that \"outsourced\" and \"dependable\" don't have to be opposites.",
      icon: "/images/icons/telescope.svg",
      iconSize: { width: 37, height: 37 },
    },
  ],
} as const;

export const creativeDna = {
  title: "Our Creative DNA",
  lead: "The principles behind how we think, create, and work. Three simple ideas that keep our creativity curious, purposeful, and human.",
  cards: [
    {
      title: "Curious by Nature",
      body: "We’re naturally nosy. We ask questions, explore possibilities, and poke at ideas until we find something worth pursuing. We’re always looking for a better, smarter, more interesting way to do things.",
      icon: { src: "/images/icons/application-window.svg", width: 35, height: 35 },
      tone: "cream",
    },
    {
      title: "Make it Matter",
      body: "We’re not here to make things pretty and call it a day. Every idea needs a reason to exist, whether it’s grabbing attention, solving a problem, or making something click. Good design should do something.",
      icon: { src: "/images/icons/star.svg", width: 36, height: 35 },
      tone: "coral",
    },
    {
      title: "Keep it Real",
      body: "No fluff. No fancy words for the sake of sounding clever. We believe in honest ideas, clear communication, and work that feels human. We say what we mean, make what works, and keep things grounded.",
      icon: { src: "/images/icons/people-team.svg", width: 35, height: 35 },
      tone: "lilac",
    },
  ],
} as const;
