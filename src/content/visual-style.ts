/** Visual Style copy. Source: Figma Visual Style 40000535:2940 (hero :2943, Photography :2992, Iconography :3021, Graphic Elements :3049). */

import type { SubNavSection } from "@/components/layout/SubNav";
import { lookTeasers } from "./how-we-look";

const IMG = "/images/visual-style";
const LOOK = "/images/how-we-look";

/** Figma placeholder copy, kept verbatim until Zoe sends the real text (logged in PROGRESS). */
const PLACEHOLDER =
  "This is just placeholder text. Don’t be alarmed, this is just here to fill up space since your finalized copy isn’t ready yet. Once we have your content finalized, we’ll replace this placeholder text with your real content.";
const PLACEHOLDER_2 = "Sometimes it’s nice to put in text just to get an idea of how text will fill in a space on your website.";

export const visualHero = {
  title: "Visual",
  accent: "Style",
  intro: [
    "Our graphics are where Deer Designer gets to have a little fun. They should feel bold, playful, and unmistakably ours, while still having a reason to be there.",
    "Think unexpected shapes, expressive details, and visual ideas that make people stop and look.",
  ],
} as const;

export const visualSections: SubNavSection[] = [
  { id: "photography", label: "Photography & Image Style", theme: "dark" },
  { id: "iconography", label: "Iconography", theme: "light" },
  { id: "graphic-elements", label: "Graphic Elements & Shapes", theme: "tint" },
];

export const photography = {
  title: "Photography & Image Style",
  lead: [PLACEHOLDER],
  photos: {
    teamSofa: { src: `${IMG}/photo-team-sofa.webp`, alt: "Designer showing work on a laptop to two colleagues on a sofa" },
    teamGroup: { src: `${IMG}/photo-team-group.jpg`, alt: "Creative team posing together in a colourful studio" },
    designerMonitor: { src: `${IMG}/photo-designer-monitor.webp`, alt: "Designer at a desk working on a poster on a large monitor" },
    workshopWall: { src: `${IMG}/photo-workshop-wall.webp`, alt: "Team mapping ideas on a whiteboard wall" },
    teamLaughing: { src: `${IMG}/photo-team-laughing.webp`, alt: "Designers laughing together over printed layouts" },
    laptopRequest: { src: `${IMG}/photo-laptop-request.webp`, alt: "Hands typing on a laptop showing the Deer Designer request form" },
    videoCall: { src: `${IMG}/photo-video-call.webp`, alt: "Video call with the team on a laptop" },
    teamDesk: { src: `${IMG}/photo-team-desk.webp`, alt: "Two designers collaborating at a desk" },
  },
} as const;

export const iconography = {
  title: "Iconography",
  lead: [PLACEHOLDER, PLACEHOLDER_2],
  icons: lookTeasers.visualStyle.icons,
} as const;

export const graphicElements = {
  title: "Graphic Elements & Shapes",
  lead: [PLACEHOLDER, PLACEHOLDER_2],
  blobs: {
    title: "Brush Blobs",
    items: [
      `${LOOK}/blob-orange.svg`,
      `${LOOK}/blob-green.svg`,
      `${IMG}/blob-yellow.svg`,
      `${IMG}/blob-purple.svg`,
      `${IMG}/blob-grey.svg`,
    ],
  },
  lineArt: { title: "Line Art & Quote Mark", ...lookTeasers.visualStyle.brush },
  accents: { title: "Accents", yellow: `${IMG}/accent-yellow.svg`, orange: `${IMG}/accent-orange.svg` },
} as const;
