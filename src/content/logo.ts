/** Our Logo copy. Source: Figma Logo 40000535:2521 (hero :2524 + popup 40000606:1048, sections 40000567:449, :2578 :2642 :2708 :2769 :2804). */

import type { SubNavSection } from "@/components/layout/SubNav";
import { routes } from "./site";

const IMG = "/images/logo";

export const logoHero = {
  title: "Our",
  accent: "Logo",
  popup: {
    title: "Download Logo Assets",
    body: "You can download the logo package here. Based from the brand rules and & how the the brand logo works.",
    cta: { label: "Download Logo Package", href: routes.theGoodStuff },
  },
  intro: [
    "Our logo is simple, confident, and a little bit playful, just like us. It’s designed to stand out without trying too hard and work everywhere we do, from a tiny browser tab to a big billboard.",
    "It’s one of the first things people see, so let’s make sure we’re using it right.",
  ],
} as const;

/** Figma hides "Our Logo" in the hero sub-menu; the list starts at The Deer & The Pencil. */
export const logoSections: SubNavSection[] = [
  { id: "deer-pencil", label: "The Deer & The Pencil", theme: "dark" },
  { id: "wordmark", label: "Wordmark", theme: "light" },
  { id: "icon", label: "Icon", theme: "tint" },
  { id: "minimum-size", label: "Minimum Size", theme: "dark" },
  { id: "placement", label: "Placement guidelines", theme: "light" },
  { id: "dos-donts", label: "Do's and Don'ts", theme: "tint" },
];

export const deerPencil = {
  title: "The Deer & The Pencil",
  deer: {
    title: "The Deer",
    body: [
      ["It’s more than just a deer."],
      ["The deer is a little wordplay on ", { bold: "“dear”" }, ", representing the relationship at the heart of what we do: the connection between client and designer."],
      ["We’re not just another design service. We’re here to build relationships, understand the people we work with, and create alongside them."],
    ],
  },
  pencil: {
    title: "The Pencil",
    body: [
      ["The pencil is where the design comes in."],
      [
        "Built into our logo, it represents the craft, creativity, and discipline behind every piece of work we make. Because great design isn’t just about having good ideas. It’s about knowing how to turn them into something that works.",
      ],
    ],
  },
} as const;

export const wordmark = {
  title: "Wordmark",
  lead: "We use our wordmark consistently across all our channels and touchpoints. Keep it recognizable, give it room to breathe, and let it do its job.",
  clearSpace: {
    title: "Clear Space",
    body: [
      "Good logos need a little breathing room.",
      "Always leave a minimum clear space around the wordmark equal to 1/4x, as shown here. Nothing should crowd it or compete with it.",
    ],
  },
  colors: { title: "Color Options", before: "Our wordmark comes in ", bold: "Sea Glass and White", after: " only.", rest: "No custom colors, gradients, effects, or creative experiments. Keep it clean and consistent." },
  inUse: {
    title: "Wordmark in Use",
    body: "The wordmark is our main brand signature. Use it when we want Deer Designer to be clearly seen and recognized.",
  },
} as const;

export const icon = {
  title: "Icon",
  lead: [
    "Need something smaller? That’s where the icon comes in.",
    "Use it when space is limited or when a more compact brand mark makes sense, such as app icons, social media profile, favicons, etc. For external communications, the wordmark should remain the go-to wherever there’s enough room.",
  ],
  clearSpace: {
    title: "Clear Space",
    body: ["The icon needs room to breathe too.", "Always leave a minimum clear space equal to 1/4x of the icon’s full height, as shown here."],
  },
  /** Figma repeats the wordmark copy here (kept verbatim, logged for Zoe). */
  colors: { title: "Color Options", before: "Our wordmark comes in ", bold: "Seaglass and White", after: " only.", rest: "No custom colors, gradients, effects, or creative experiments. Keep it clean and consistent." },
  inUse: {
    title: "Wordmark in Use",
    body: "The wordmark is our main brand signature. Use it when we want Deer Designer to be clearly seen and recognized.",
  },
} as const;

export const minimumSize = {
  title: "Minimum Size",
  lead: "To maintain clarity and legibility, the logo should never be displayed smaller than the recommended minimum size. This ensures that key details remain recognizable across desktop, tablet, and mobile applications.",
  subtitle: "Recommended minimum",
  digital: { label: ["Digital: 120 px wide"], size: 120, unit: "120mm" },
  small: { label: ["Small Digital applications:", "80 px wide, where necessary"], size: 80, unit: "80mm" },
} as const;

export const placement = {
  title: "Placement Guidelines",
  lead: "Always provide sufficient clear space around the logo to maintain visibility and visual impact. Position the logo consistently within the layout, keeping it away from edges, competing elements, and areas of visual clutter.",
  subtitle: "Recommended Placement",
  desktop: {
    label: "Desktop (Header Placement)",
    src: `${IMG}/placement-desktop.webp`,
    alt: "Deer Designer website header in a desktop browser with the logo top-left",
  },
  mobile: {
    label: "Mobile (Header Placement)",
    src: `${IMG}/placement-mobile.webp`,
    alt: "Deer Designer website on a phone with the logo top-left of the header",
  },
} as const;

export type DontKind = "stretch" | "colors" | "effects" | "rotate" | "busy" | "modify";

export const dosDonts = {
  title: "Do's and Don'ts",
  lead: "To keep our brand consistent and recognizable, please follow these guidelines on how to use the deerdesigner logo correctly",
  dos: {
    title: "Do’s",
    lead: "Use the logo as intended to maintain brand consistency, clarity, and visual impact across all touchpoints.",
    items: [
      { kind: "official", title: "Use the official logo", body: "Always use the logo in its original form and approved colors." },
      { kind: "contrast", title: "Ensure good contrast", body: "Use the logo on backgrounds that provide sufficient contrast for clear visibility." },
      { kind: "clean", title: "Use on clean backgrounds", body: "Place the logo on clean, non-distracting backgrounds to maintain legibility and brand integrity." },
    ],
  },
  donts: {
    title: "Dont’s",
    lead: "Avoid these incorrect uses to protect the integrity, readability, and professionalisen of the brand.",
    items: [
      { kind: "stretch", title: "Do not stretch or distort", body: "Do not change the logo's proportions in any way." },
      { kind: "colors", title: "Do not change colors", body: "Do not use unapproved colors or create custom color variations." },
      { kind: "effects", title: "Do not add effects", body: "Do not apply shadows, glows, outlines, or other effects." },
      { kind: "rotate", title: "Do not rotate", body: "Do not rotate or angle the logo at any degree." },
      { kind: "busy", title: "Do not place on busy backgrounds", body: "Avoid using the logo on cluttered images or patterns that reduce legibility." },
      { kind: "modify", title: "Do not modify the logo elements", body: "Do not redraw, rearrange, or alter any part of the logo." },
    ] satisfies { kind: DontKind; title: string; body: string }[],
  },
  images: {
    cleanBg: `${IMG}/dos-clean-bg.webp`,
    busyBg: `${IMG}/donts-busy-bg.webp`,
    colors: `${IMG}/donts-colors.webp`,
    modified: `${IMG}/donts-modified.webp`,
    check: `${IMG}/do-check.svg`,
    dontHeading: `${IMG}/dont-heading.svg`,
    dontBadge: `${IMG}/dont-badge.svg`,
  },
} as const;
