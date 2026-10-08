/** How We Look copy. Source: Figma 40000535:2357 (hero :2360, sections :2405 :2425 :2454 :2476 :2495). */

import type { SubNavSection } from "@/components/layout/SubNav";

const IMG = "/images/how-we-look";
const ICON = "/images/icons/vs";

export const lookHero = {
  title: "How",
  accent: "We Look",
  intro: [
    ["We like good-looking things. Obviously. ", "But looking good isn’t the whole point. Our visual identity is designed to feel confident, playful, approachable, and unmistakably Deer Designer."],
    [
      "From our colors and typography to our layouts, imagery, and motion, these are the tools we use to make sure everything we put out feels like it came from the same place.",
      "Recognizable. Relevant. A little unexpected.",
    ],
  ],
  images: {
    sign: { src: `${IMG}/hero-sign.webp`, alt: "Deer Designer logo on a square shop sign outside a building" },
    monitor: { src: `${IMG}/hero-monitor.webp`, alt: "Deer Designer app open on a desktop monitor in a studio" },
    cards: { src: `${IMG}/hero-cards.webp`, alt: "Stack of green Deer Designer business cards" },
    tablet: { src: `${IMG}/hero-tablet.webp`, alt: "Hands holding a tablet showing the Deer Designer website" },
  },
} as const;

export const lookSections: SubNavSection[] = [
  { id: "logo", label: "Logo & Trademarks", theme: "dark" },
  { id: "colors", label: "Colors", theme: "light" },
  { id: "typography", label: "Typography", theme: "tint" },
  { id: "visual-style", label: "Visual Style", theme: "dark" },
  { id: "brand-applications", label: "Brand Applications", theme: "light" },
];

export const lookTeasers = {
  logo: {
    title: "Our Logo",
    lead: "Meet the face of Deer Designer.",
    cta: { label: "Logo Guidelines", href: "/how-we-look/logo" },
    sketches: { src: `${IMG}/logo-sketches.webp`, alt: "Sketchbook with deer logo sketches on a wooden desk" },
    wordmark: { src: `${IMG}/logo-wordmark-grid.webp`, alt: "Deer Designer wordmark with clear-space guides" },
    icon: { src: `${IMG}/logo-icon-grid.webp`, alt: "Deer icon construction grid" },
  },
  colors: {
    title: "Brand Colors",
    lead: "Color, with a purpose.",
    cta: { label: "Brand Colors", href: "/how-we-look/colors" },
    moodboard: { src: `${IMG}/colors-moodboard.webp`, alt: "Moodboard wall of fabric, paper and paint swatches" },
    fan: { src: `${IMG}/colors-fan.webp`, alt: "Hand holding a fanned colour swatch deck" },
    ui: { src: `${IMG}/colors-ui.webp`, still: `${IMG}/colors-ui-still.webp`, alt: "Deer Designer Colors palette interface" },
    table: { src: `${IMG}/colors-table.webp`, alt: "Two designers comparing colour swatches at a table" },
  },
  typography: {
    title: "Typography",
    lead: "Make it look like us.",
    /** Figma label reads "Logo Guidelines" (likely a typo, logged for Zoe) — kept verbatim. */
    cta: { label: "Logo Guidelines", href: "/how-we-look/typography" },
    primary: {
      sample: "AaBbCcDdEeFfGg",
      alphabet: ["abcdefghijklmnopqrstuvwxyz", "!?%#$@"],
      name: "DM Serif Display",
      role: "Primary Font",
    },
    hierarchy: {
      label: "TYPE HIERARCHY",
      aa: "Aa",
      headline: "Headline",
      sub: "Subheadline in Outfit",
      body: "Body copy stays clear, warm and easy to read.",
    },
    secondary: { alphabet: ["abcdefghijklmnopqrstuvwxyz", "!?%#$@"], name: "Outfit", role: "Secondary Font", sample: "AaBbCcDd" },
  },
  visualStyle: {
    title: "Visual Style",
    cta: { label: "Elements Guidelines", href: "/how-we-look/visual-style" },
    icons: [
      ["storefront", "Storefront"],
      ["buildings", "Buildings"],
      ["rocket", "Rocket"],
      ["users-four", "Team"],
      ["star", "Star"],
      ["check-circle", "Check"],
      ["lightning", "Lightning"],
      ["trophy", "Trophy"],
      ["seal-check", "Verified"],
      ["currency", "Currency"],
      ["house-line", "House"],
      ["building-office", "Office"],
      ["user-circle", "User"],
      ["infinity", "Infinity"],
      ["arrow-right", "Arrow"],
      ["clock-ccw", "History"],
    ].map(([name, label]) => ({
      src: `${ICON}/${name}.svg`,
      label,
      /** star, check-circle and arrow-right export as their 40px Figma containers. */
      size: ["star", "check-circle", "arrow-right"].includes(name) ? 40 : 24,
    })),
    brush: {
      blobOrange: `${IMG}/blob-orange.svg`,
      blobGreen: `${IMG}/blob-green.svg`,
      arrowGreen: `${IMG}/arrow-green.svg`,
      arrowOrange: `${IMG}/arrow-orange.svg`,
      quoteOrange: `${IMG}/quote-orange.svg`,
      quoteGreen: `${IMG}/quote-green.svg`,
    },
    photo: { src: `${IMG}/visual-desk.webp`, alt: "Designer working on a bold poster layout at a desktop computer" },
  },
  applications: {
    title: "Brand Applications",
    cta: { label: "Brand Applications", href: "/how-we-look/brand-applications" },
    phone: { src: `${IMG}/apps-phone.webp`, alt: "Phone showing the Deer Designer app login screen" },
  },
} as const;
