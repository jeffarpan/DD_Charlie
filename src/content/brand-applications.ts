/** Brand Applications copy. Source: Figma 40000535:811 (hero :814, Website tab :859) + tabs Social 40000575:727, Decks :777, Print :877. */

import type { SubNavSection } from "@/components/layout/SubNav";
import { routes } from "./site";

const IMG = "/images/brand-applications";

export const appsHero = { title: "Brand", accent: "Applications" } as const;

export const appsSections: SubNavSection[] = [{ id: "put-to-work", label: "Put the brand to work.", theme: "tint" }];

export const appsIntro = {
  title: "Put the brand to work.",
  lead: "A brand doesn’t live in a brand guide. It lives in the things people actually see, click, read, and use.",
  bodyBefore: "Here’s how Deer Designer comes to life ",
  bodyBold: "across different touchpoints",
  bodyAfter:
    ", from digital and social to presentations, marketing materials, and beyond. The goal is simple: stay recognizably Deer Designer wherever we show up.",
} as const;

export type AppTabId = "website" | "social" | "presentations" | "print";

export const appTabs: { id: AppTabId; label: string; icon: string; href: string }[] = [
  { id: "website", label: "Website", icon: `${IMG}/tab-browser.svg`, href: routes.brandApplications },
  { id: "social", label: "Social Media", icon: `${IMG}/tab-thumbs-up.svg`, href: `${routes.brandApplications}/social-media` },
  { id: "presentations", label: "Presentations & Pitch Decks", icon: `${IMG}/tab-presentation.svg`, href: `${routes.brandApplications}/presentations` },
  { id: "print", label: "Print Media", icon: `${IMG}/tab-book.svg`, href: `${routes.brandApplications}/print` },
];

export const website = {
  strip: { src: `${IMG}/web-site-strip.webp`, alt: "Deer Designer homepage scrolled as a long screenshot" },
  laptop: { src: `${IMG}/web-laptop-chair.webp`, alt: "Deer Designer website on a laptop resting on a chair" },
  desk: { src: `${IMG}/web-desk-monitor.webp`, alt: "Deer Designer request dashboard on a desktop monitor" },
} as const;

export const social = {
  storyPhoto: { src: `${IMG}/social-team-studio.jpg`, alt: "Deer Designer team in the studio" },
  postPhoto: { src: "/images/visual-style/photo-laptop-request.webp", alt: "Laptop showing the Deer Designer request form" },
  gridPhoto: { src: "/images/visual-style/photo-team-laughing.webp", alt: "Designers laughing over printed layouts" },
  handle: "deerdesigner",
  time: "2h",
  storyA: { title: ["No retainers.", "No surprises."], sub: "Just design that ships.", cta: "See how it works" },
  post: {
    name: "Deer Designer",
    meta: "12,480 followers · 1d",
    text: "Your design team: AI speed, human taste. No retainers, no surprises, just design that ships.",
    actions: ["Like", "Comment", "Repost", "Send"],
  },
  profile: { bio: "Your design team on demand. AI speed, human taste.", stats: ["248 posts", "12.4K followers"] },
  posts: {
    quote: { text: "“Design that gets us.”", by: "@deerdesigner" },
    steps: { big: "4", text: "steps to finished files" },
    tip: { label: "TIP TUESDAY", text: ["Say it", "short."] },
    teal: ["No retainers.", "No surprises."],
  },
  storyB: {
    title: ["From idea to", "finished file", "in 4 steps."],
    steps: ["Share your brief", "Meet your designer", "Review & revise", "Download your files"],
    url: "deerdesigner.com",
  },
} as const;

export const decks = {
  laptop: { src: `${IMG}/deck-laptop.webp`, alt: "Pitch deck slide on a laptop" },
  texture: `${IMG}/deck-paper-texture.jpg`,
  slide1: { designThat: `${IMG}/deck-design-that.svg`, feels: `${IMG}/deck-feels-like-us.svg`, ai: `${IMG}/deck-ai-speed.svg`, logo: `${IMG}/deck-logo.webp` },
  slide2: `${IMG}/deck-2.svg`,
  slide3: `${IMG}/deck-3.svg`,
  tablet: { src: `${IMG}/deck-tablet.webp`, alt: "Quote slide on a tablet: Let’s make something a little unexpected." },
  sections: [
    { src: `${IMG}/deck-results.webp`, alt: "Results slide" },
    { src: `${IMG}/deck-ai.webp`, alt: "AI does the grunt work slide" },
    { src: `${IMG}/deck-problem.webp`, alt: "You’ve tried everything slide" },
  ],
} as const;

export const print = {
  cards: { src: "/images/how-we-look/hero-cards.webp", alt: "Stack of Deer Designer business cards" },
  poster: { src: `${IMG}/print-poster.webp`, alt: "Framed poster: Your Brand Deserves Better Design" },
  sign: { src: `${IMG}/print-sign.webp`, alt: "Deer Designer logo on a wall-mounted sign" },
  book: { src: `${IMG}/print-book.webp`, alt: "Brochure cover: Where Ideas Become Design" },
} as const;
