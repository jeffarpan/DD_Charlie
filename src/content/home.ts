/** Homepage copy — copied exactly from Figma "Final Homepage" 40000595:303. */
import { routes } from "./site";

export const hero = {
  // node 40000595:331 — "deerdesigner" logo + "Brand OS" vector letters
  title: "Deer Designer Brand OS",
  tagline: "This is how we do Deer Designer.", // 40000595:324
  intro: "A guide to the ideas, words, visuals, and little details that make the brand feel like us.", // 40000595:325
  aside:
    "Whether you’re designing a campaign, writing a headline, building a presentation, or just wondering which logo to use, you’ll find what you need here.", // 40000595:323
  images: {
    desk: { src: "/images/home/hero-desk.webp", alt: "Sketchbook with deer logo sketches on a wooden desk" },
    moodboard: { src: "/images/home/hero-moodboard.webp", alt: "Moodboard wall of fabric swatches and colour studies" },
  },
} as const;

export type HomeCard = {
  id: string;
  title: string;
  lead: string;
  leadBold?: boolean;
  body: string;
  cta: { label: string; href: string };
  tone: "light-gray" | "light-2" | "light-4" | "light-3";
  icon: { src: string; alt: string; inset?: boolean };
  image: { src: string; alt: string; crop?: { top: string; left: string; width: string; height: string } };
};

export const cards: HomeCard[] = [
  {
    id: "what-were-about", // 40000595:341
    title: "What We’re About",
    lead: "The thinking behind the brand.",
    body: "Get to know who we are, what we stand for, why we do what we do, and the creative principles that guide our work",
    cta: { label: "Explore What We’re About", href: routes.whatWereAbout },
    tone: "light-gray",
    icon: { src: "/images/home/icon-circle-info.svg", alt: "" },
    image: {
      src: "/images/home/card-what-were-about.webp",
      alt: "Designers working together around a studio table",
      crop: { top: "-8.24%", left: "-18.59%", width: "181.58%", height: "108.24%" },
    },
  },
  {
    id: "how-we-sound", // 40000595:449
    title: "How We Sound",
    lead: "Say it like us.",
    body: "Our voice, writing style, messaging principles, and the words we use to sound clear, confident, and unmistakably Deer Designer.",
    cta: { label: "Explore How We Sound", href: routes.howWeSound },
    tone: "light-2",
    icon: { src: "/images/home/icon-person-voice.svg", alt: "" },
    image: { src: "/images/home/card-how-we-sound.webp", alt: "Team laughing over colour swatches and sketches" },
  },
  {
    id: "how-we-look", // 40000595:458
    title: "How We Look",
    lead: "Make it look like us.",
    body: "Our visual identity, from logos and colors to typography, graphics, layouts, and how the brand comes together in the real world.",
    cta: { label: "Explore How We Look", href: routes.howWeLook },
    tone: "light-4",
    icon: { src: "/images/home/icon-eye-speech.svg", alt: "" },
    image: {
      src: "/images/home/card-how-we-look.webp",
      alt: "The Deer Designer team posing together in the studio",
      crop: { top: "0%", left: "-34.06%", width: "179.19%", height: "100%" },
    },
  },
  {
    id: "the-good-stuff", // 40000595:467
    title: "The Good Stuff",
    lead: "Need the actual files?",
    leadBold: true,
    body: "Find the approved templates, logos, fonts, colors, graphics, and other brand assets you need to get moving.",
    cta: { label: "Get the Good Stuff", href: routes.theGoodStuff },
    tone: "light-3",
    icon: { src: "/images/home/icon-folder-files.svg", alt: "", inset: true },
    image: { src: "/images/home/card-the-good-stuff.webp", alt: "Designers at work in a busy creative studio" },
  },
];

export const ways = {
  headline: "One brand. Plenty of ways to use it.", // 40000605:2650 / 40000605:2776
  subline: "The rules are here to keep us consistent, not to kill the fun.", // 40000605:2651
  principles: [
    // 40000605:2652
    { title: "Know the\nfoundations", tone: "light-1", ring: "page", icon: "/images/home/icon-search.svg" },
    { title: "Use your\njudgment", tone: "light-3", ring: "light-3", icon: "/images/home/icon-handshake.svg" },
    { title: "Make something\ngood", tone: "light-2", ring: "light-2", icon: "/images/home/icon-cog.svg" },
  ],
} as const;
