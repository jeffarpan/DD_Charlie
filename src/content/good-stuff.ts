/** The Good Stuff copy. Source: Figma 40000551:286 (hero :289, library :334, cards through 40000716:269).
 *  Filter menus: Category 40000643:258, Format 40000645:269, Use 40000645:292.
 *  The page frame does not tag a format or use on each card. Tags below follow the Logo/Icon asset-card chips (SVG, PNG) and each card’s own line (“digital and print”, photographs, print templates). */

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

/** Open-menu labels. "All" is the closed field’s reset (the control itself reads Category / Format / Use). */
export const categoryFilters = [
  { value: "logos", label: "Logos" },
  { value: "colors", label: "Colors" },
  { value: "typography", label: "Typography" },
  { value: "icons", label: "Icons" },
  { value: "illustrations", label: "Illustrations" },
  { value: "photography", label: "Photography" },
  { value: "graphic-elements", label: "Graphic Elements" },
  { value: "templates", label: "Templates" },
] as const;

export const formatFilters = ["SVG", "PNG", "JPG", "PDF", "AI", "EPS", "Figma", "PSD", "Other"] as const;
export const useFilters = ["Digital", "Print", "Both"] as const;

export type Resource = {
  id: string;
  title: string;
  count: number;
  body: string;
  image: string;
  alt: string;
  href: string;
  /** Matches a Category menu value. Business Cards and Letterheads sit under Templates. */
  category: (typeof categoryFilters)[number]["value"];
  formats: readonly string[];
  /** "Both" also matches a Digital or Print filter. */
  uses: readonly ("Digital" | "Print" | "Both")[];
};

const PRINT = `${routes.brandApplications}/print`;

/** "View More" has no target in Figma — each card links to the guideline page that covers it (logged in PROGRESS). */
export const resources: Resource[] = [
  { id: "logos", title: "Logos", count: 10, body: "Access approved logo files for consistent use across digital and print materials.", image: `${IMG}/card-logos.webp`, alt: "Deer Designer logo printed on a card", href: routes.logo, category: "logos", formats: ["SVG", "PNG"], uses: ["Both"] },
  { id: "colors", title: "Colors", count: 10, body: "Explore approved colors with the values you need for accurate brand application.", image: `${IMG}/card-colors.webp`, alt: "Printed colour palette sheet with swatches", href: routes.colors, category: "colors", formats: ["Other"], uses: ["Both"] },
  { id: "typography", title: "Typography", count: 6, body: "Find our brand typefaces and guidance for creating consistent, recognizable designs.", image: `${IMG}/card-typography.webp`, alt: "Typography specimen sheets on a desk", href: routes.typography, category: "typography", formats: ["Other"], uses: ["Both"] },
  { id: "icons", title: "Icons", count: 18, body: "Browse approved icons designed to complement our visual language.", image: `${IMG}/card-icons.webp`, alt: "Icon set displayed on a desktop monitor", href: `${routes.visualStyle}#iconography`, category: "icons", formats: ["SVG", "PNG"], uses: ["Digital"] },
  { id: "illustrations", title: "Custom visual expressions", count: 20, body: "Illustrations that bring personality to the brand.", image: `${IMG}/card-illustrations.webp`, alt: "Illustration library displayed on a desktop monitor", href: `${routes.visualStyle}#graphic-elements`, category: "illustrations", formats: ["SVG", "PNG"], uses: ["Both"] },
  { id: "photography", title: "Photography", count: 55, body: "Photography that captures the brand’s look and feel.", image: `${IMG}/card-photography.webp`, alt: "Photography library on a monitor next to a camera", href: `${routes.visualStyle}#photography`, category: "photography", formats: ["JPG"], uses: ["Both"] },
  { id: "graphic-elements", title: "Graphic Elements", count: 24, body: "Find patterns, shapes, textures, and other graphic elements to enhance your designs.", image: `${IMG}/card-graphic-elements.webp`, alt: "Graphic elements library on a desktop monitor", href: `${routes.visualStyle}#graphic-elements`, category: "graphic-elements", formats: ["SVG", "PNG"], uses: ["Both"] },
  { id: "templates", title: "Templates", count: 76, body: "Ready-to-use templates for consistent, on-brand communication.", image: `${IMG}/card-templates.webp`, alt: "Social media templates on a monitor and phone", href: routes.brandApplications, category: "templates", formats: ["Figma", "PDF"], uses: ["Both"] },
  { id: "business-cards", title: "Business Cards", count: 24, body: "Find approved business card templates, brand assets, and ready-to-use files.", image: `${IMG}/card-business-cards.webp`, alt: "Hand holding green and white Deer Designer business cards", href: PRINT, category: "templates", formats: ["PDF", "PNG"], uses: ["Print"] },
  { id: "letterheads", title: "Letterheads", count: 76, body: "Find approved letterhead templates and professional, on-brand business letters.", image: `${IMG}/card-letterheads.webp`, alt: "Deer Designer letterhead and an Our Approach sheet on a woven tray", href: PRINT, category: "templates", formats: ["PDF"], uses: ["Print"] },
];
