/** Typography page copy. Source: Figma Typography 40000535:1022 (hero :1025 + popup 40000606:1085, cards :1062 / :1124 / :1186, Rule :1248). */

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
    lead: "Give it some personality.",
    body: [
      "Our graphics are where Deer Designer gets to have a little fun. They should feel bold, playful, and unmistakably ours, while still having a reason to be there.",
      "Think unexpected shapes, expressive details, and visual ideas that make people stop and look.",
    ],
  },
} as const;

export const typographySections: SubNavSection[] = [
  { id: "primary", label: "Primary", theme: "dark" },
  { id: "body", label: "Body", theme: "light" },
  { id: "accent", label: "Accent", theme: "tint" },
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

export const theRule = {
  title: "The Rule",
  lead: "Know what each font is here to do. Mix them with intention, not just because they look good together.",
  leadBold: "Clear where it needs to be. Playful where it can be.",
  images: {
    team: { src: "/images/typography/rule-team.webp", alt: "Deer Designer team working together around a studio table" },
    construction: { src: "/images/typography/rule-logo-construction.webp", alt: "Deer Designer logo construction grid in teal on black" },
  },
} as const;
