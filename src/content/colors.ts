/** Brand Colors page copy. Source: Figma Colors 40000535:885 (hero :888, Primary :926, Secondary :945, Neutrals :963, Rules :980). */

import type { SubNavSection } from "@/components/layout/SubNav";

export type Swatch = {
  name: string;
  /** Tailwind token name (bg-*) */
  token: "green" | "orange" | "purple" | "yellow" | "ink" | "white";
  hex: string;
  rgb: string[];
  hsl: string[];
  cmyk: string[];
  /** Text colour on the card (Figma) */
  onDark: boolean;
};

export const colorsHero = {
  title: "Brand",
  accent: "Colors",
  intro: [
    "Our color palette gives Deer Designer its personality and helps keep everything we make feeling connected.",
    "Use it boldly, but don’t use every color just because you can.",
  ],
} as const;

export const colorsSections: SubNavSection[] = [
  { id: "primary-palette", label: "Primary palette", theme: "dark" },
  { id: "secondary-palette", label: "Secondary palette", theme: "light" },
  { id: "neutrals", label: "Neutrals", theme: "tint" },
  { id: "color-rules", label: "Color Rules", theme: "light" },
];

export const primary = {
  title: "Primary Palette",
  lead: "The stars of the show. Use them for key brand moments, headlines, buttons, highlights, and calls to action.",
  swatches: [
    { name: "Sea Glass", token: "green", hex: "#50A3A4", rgb: ["80", "163", "164"], hsl: ["181", "34%", "48%"], cmyk: ["51", "1", "0", "36"], onDark: true },
    { name: "Hot Coral", token: "orange", hex: "#F95335", rgb: ["249", "83", "53"], hsl: ["9", "94%", "59%"], cmyk: ["0", "67", "79", "2"], onDark: true },
  ] satisfies Swatch[],
};

export const secondary = {
  title: "Secondary Palette",
  lead: "For variety, accents, and a little more personality.",
  swatches: [
    { name: "Dusty Lilac", token: "purple", hex: "#A288A6", rgb: ["162", "136", "166"], hsl: ["292", "14%", "59%"], cmyk: ["2", "18", "0", "35"], onDark: true },
    { name: "Marigold", token: "yellow", hex: "#F3B61F", rgb: ["243", "182", "31"], hsl: ["43", "90%", "54%"], cmyk: ["0", "25", "87", "5"], onDark: false },
  ] satisfies Swatch[],
};

export const neutrals = {
  title: "Neutrals",
  /** Two paragraphs in Figma Neutrals 40000535:967 (the old file repeated the Secondary lead). */
  lead: [
    "Balance the brighter colors and give our designs room to breathe.",
    "Use them for backgrounds, layouts, and supporting elements to keep things clear, balanced, and easy on the eyes.",
  ],
  swatches: [
    { name: "Ink", token: "ink", hex: "#191516", rgb: ["25", "21", "22"], hsl: ["345", "9%", "9%"], cmyk: ["0", "6", "12", "90"], onDark: true },
    { name: "White", token: "white", hex: "#ffffff", rgb: ["255", "255", "255"], hsl: ["0", "0%", "100%"], cmyk: ["0", "0", "0", "0"], onDark: false },
  ] satisfies Swatch[],
};

export const colorRules = {
  title: "Color Rules",
  rules: [
    "Stick to the approved palette. No rogue colors.",
    "Use color to create hierarchy, not noise.",
    "Keep text and UI elements accessible and easy to read.",
    "Let neutral space balance bolder colors.",
    "On social, have fun with the palette while keeping the overall look recognizably Deer Designer.",
  ],
  closing: "The goal: recognizable, balanced, and never boring.",
} as const;

/** ANIMATION_SPEC §6 — toast after copying a HEX. */
export const copyToast = (hex: string) => `Copied ${hex.toUpperCase()}`;
