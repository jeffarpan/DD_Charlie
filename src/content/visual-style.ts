/** Visual Style copy. Source: Figma Visual Style 40000535:2940 (hero :2943, Photography :2992, Iconography :3021, Graphic Elements :3049). */

import type { SubNavSection } from "@/components/layout/SubNav";
import { lookTeasers } from "./how-we-look";

const IMG = "/images/visual-style";
const LOOK = "/images/how-we-look";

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
  kicker: "Real work. Real personality.",
  body: "Our imagery captures the people, ideas, and creative process behind Deer Designer. Keep it candid, warm, and full of character. Show genuine collaboration, thoughtful work, and the humans behind the designs. Avoid stiff poses and overly polished stock-photo vibes.",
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
  kicker: "Keep it clear. Keep it consistent.",
  body: "Our icons make information easier to understand at a glance. Keep them simple, cohesive, and purposeful. Every icon should help communicate, not just fill space.",
  icons: lookTeasers.visualStyle.icons,
} as const;

export const graphicElements = {
  title: "Graphic Elements & Shapes",
  kicker: "Give it some character.",
  body: "Our graphic elements add personality and a little surprise to the brand. Use them to grab attention, add emphasis, and make designs feel unmistakably Deer Designer.",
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
