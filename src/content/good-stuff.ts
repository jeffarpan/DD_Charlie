/** The Good Stuff copy. Source: Figma 40000551:286 (hero :289, library :334). */

import type { SubNavSection } from "@/components/layout/SubNav";
import { routes } from "./site";

const IMG = "/images/good-stuff";

export const goodHero = {
  title: "The",
  accent: "Good Stuff",
  intro: ["This is the place to find our approved brand assets, templates, and resources to help you create on-brand work."],
} as const;

export const goodSections: SubNavSection[] = [{ id: "resources", label: "Your creative resources.", theme: "tint" }];

export const library = {
  title: "What are you looking for?",
  lead: "Search our library for approved templates, brand assets, files, and resources.",
  downloadAll: "Download All",
  search: { placeholder: "Search Assets", icon: `${IMG}/icon-search.svg` },
  filters: [
    { id: "category", label: "Category", icon: `${IMG}/icon-category.svg` },
    { id: "format", label: "Format", icon: `${IMG}/icon-format.svg` },
    { id: "use", label: "Use", icon: `${IMG}/icon-use.svg` },
  ],
  caret: `${IMG}/icon-caret.svg`,
  viewMore: "View More",
} as const;

export type Resource = { id: string; title: string; count: number; body: string; image: string; alt: string; href: string };

/** "View More" has no target in Figma — each card links to the guideline page that covers it (logged in PROGRESS). */
export const resources: Resource[] = [
  { id: "logos", title: "Logos", count: 10, body: "Access approved logo files for consistent use across digital and print materials.", image: `${IMG}/card-logos.webp`, alt: "Deer Designer logo printed on a card", href: routes.logo },
  { id: "colors", title: "Colors", count: 10, body: "Explore approved colors with the values you need for accurate brand application.", image: `${IMG}/card-colors.webp`, alt: "Printed colour palette sheet with swatches", href: routes.colors },
  { id: "typography", title: "Typography", count: 6, body: "Find our brand typefaces and guidance for creating consistent, recognizable designs.", image: `${IMG}/card-typography.webp`, alt: "Typography specimen sheets on a desk", href: routes.typography },
  { id: "icons", title: "Icons", count: 18, body: "Browse approved icons designed to complement our visual language.", image: `${IMG}/card-icons.webp`, alt: "Icon set displayed on a desktop monitor", href: `${routes.visualStyle}#iconography` },
  { id: "illustrations", title: "Custom visual expressions", count: 20, body: "Illustrations that bring personality to the brand.", image: `${IMG}/card-illustrations.webp`, alt: "Illustration library displayed on a desktop monitor", href: `${routes.visualStyle}#graphic-elements` },
  { id: "photography", title: "Photography", count: 55, body: "Photography that captures the brand’s look and feel.", image: `${IMG}/card-photography.webp`, alt: "Photography library on a monitor next to a camera", href: `${routes.visualStyle}#photography` },
  { id: "graphic-elements", title: "Graphic Elements", count: 24, body: "Find patterns, shapes, textures, and other graphic elements to enhance your designs.", image: `${IMG}/card-graphic-elements.webp`, alt: "Graphic elements library on a desktop monitor", href: `${routes.visualStyle}#graphic-elements` },
  { id: "templates", title: "Templates", count: 76, body: "Ready-to-use templates for consistent, on-brand communication.", image: `${IMG}/card-templates.webp`, alt: "Social media templates on a monitor and phone", href: routes.brandApplications },
];
