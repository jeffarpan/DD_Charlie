/** Typography page copy. Source: Figma Typography 40000687:928 (hero :929, Usage :1163, Rule :1190). */

import type { SubNavSection } from "@/components/layout/SubNav";
import { routes } from "./site";

export const typographyHero = {
  title: "Typography",
  popup: {
    title: "Download Fonts",
    body: "You can download the fonts package here. Based from the brand rules and & how the the brand font works.",
    cta: { label: "Download Font Package", href: routes.theGoodStuff },
  },
  aside: {
    lead: "Make it look like us.",
    body: [
      "Our type system balances personality with clarity. From bold, attention-grabbing headings to easy-to-read body copy and expressive accent fonts, each typeface has a job to do.",
      "Use them with intention to keep every design unmistakably Deer Designer.",
    ],
  },
} as const;

export const typographySections: SubNavSection[] = [
  { id: "primary", label: "Primary", theme: "dark" },
  { id: "body", label: "Body", theme: "light" },
  { id: "accent", label: "Accent", theme: "tint" },
  { id: "usage", label: "Usage", theme: "dark" },
  { id: "the-rule", label: "The Rule", theme: "light" },
];

export type Specimen = {
  id: string;
  title: string;
  body: string;
  fontName: string;
  /** "Aa" vector exported from Figma */
  aa: { src: string; width: number; height: number };
  font: "serif" | "sans" | "script";
  variant: "dark" | "tint" | "white";
  cta: { label: string; href: string };
};

export const ALPHABET = [
  ["Aa", "Bb", "Cc", "Dd", "Ee", "Ff", "Gg", "Hh", "Ii"],
  ["Jj", "Kk", "Ll", "Mm", "Nn", "Oo", "Pp", "Qq", "Rr"],
  ["Ss", "Tt", "Uu", "Vv", "Ww", "Xx", "Yy", "Zz"],
] as const;
export const NUMERALS = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10"] as const;

const downloadFont = { label: "Download Font", href: routes.theGoodStuff };

export const specimens: Specimen[] = [
  {
    id: "primary",
    title: "Primary",
    body: "Our main typeface, used for headings and key statements. It’s where the brand gets loud.",
    fontName: "DM Serif Display",
    aa: { src: "/images/typography/aa-dm-serif-display.svg", width: 273, height: 160 },
    font: "serif",
    variant: "dark",
    cta: downloadFont,
  },
  {
    id: "body",
    title: "Body",
    body: "Our workhorse typeface, used for body copy, descriptions, and longer text. Clear, simple, and easy to read.",
    fontName: "Outfit",
    aa: { src: "/images/typography/aa-outfit.svg", width: 262, height: 160 },
    font: "sans",
    variant: "tint",
    cta: downloadFont,
  },
  {
    id: "accent",
    title: "Accent",
    body: "The personality piece. Used sparingly across graphics, highlights, and visual moments to add character and a little surprise.",
    fontName: "Mr Dafoe",
    aa: { src: "/images/typography/aa-mr-dafoe.svg", width: 219, height: 160 },
    font: "script",
    variant: "white",
    cta: downloadFont,
  },
];

/** Figma Usage 40000687:1163 — sample stack with a role callout on each line. */
export const typeUsage = {
  line1: "This is just a",
  script: "Placeholder Text",
  line2: "placeholder headline.",
  subhead: "This is just a placeholder headline.",
  body: "This is just placeholder text. Don’t be alarmed, this is just here to fill up space since your finalized copy isn’t ready yet. Once we have your content finalized, we’ll replace this placeholder text with your real content.",
  cta: "CTA Button",
  notes: [
    "Mr. Dafoe - Used for accents.",
    "DM Serif Display Bold - Used for headlines.",
    "DM Serif Display Bold - Used for headlines.",
    "Outfit - Used for paragraphs.",
    "Outfit Bold - Used for paragraphs.",
  ],
} as const;

export const theRule = {
  title: "The Rule",
  lead: "Know what each font is here to do. Mix them with intention, not just because they look good together.",
  leadBold: "Clear where it needs to be. Playful where it can be.",
  images: {
    billboard: { src: "/images/typography/rule-billboard.webp", alt: "Outdoor billboard that reads Your design team beside the Deer Designer team" },
    poster: { src: "/images/typography/rule-poster.webp", alt: "Poster quoting Stefani Harris: It’s too hard to pick just one" },
    monitor: { src: "/images/typography/rule-monitor.webp", alt: "Monitor reading Freelancers forget you between projects, on teal with a yellow brush shape" },
    blob: "/images/typography/rule-blob.svg",
  },
} as const;
