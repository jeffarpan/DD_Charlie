/** Global copy. Source: Figma Navbar 40000595:306, Menu 40000535:1817 / 108:205, Footer 40000595:423. */

export type NavLink = { label: string; href: string };
export type MenuItem = NavLink & { children: NavLink[] };

export const routes = {
  home: "/",
  whatWereAbout: "/what-were-about",
  whoWeAre: "/what-were-about/who-we-are",
  howWeSound: "/how-we-sound",
  howWeLook: "/how-we-look",
  logo: "/how-we-look/logo",
  colors: "/how-we-look/colors",
  typography: "/how-we-look/typography",
  visualStyle: "/how-we-look/visual-style",
  brandApplications: "/how-we-look/brand-applications",
  theGoodStuff: "/the-good-stuff",
} as const;

export const navbar = {
  logoAlt: "Deer Designer",
  menuLabel: "Open menu",
  closeLabel: "Close menu",
  searchLabel: "Search",
  audio: {
    play: "Play audio version",
    pause: "Pause audio version",
  },
} as const;

/** Audio version per route. Pages without an entry hide the AudioToggle. */
export const audioByRoute: Record<string, string> = {
  [routes.home]: "/audio/home.mp3",
};

/**
 * Menu sub-links: Figma component 108:205 uses the OLD sitemap (Brand Personality, Our Voice, …).
 * Until Zoe confirms (see PROGRESS.md › Open questions) we show the child pages from the final sitemap.
 */
export const menu: MenuItem[] = [
  {
    label: "What We’re About",
    href: routes.whatWereAbout,
    children: [{ label: "Who We Are", href: routes.whoWeAre }],
  },
  { label: "How We Sound", href: routes.howWeSound, children: [] },
  {
    label: "How We Look",
    href: routes.howWeLook,
    children: [
      { label: "Our Logo", href: routes.logo },
      { label: "Brand Colors", href: routes.colors },
      { label: "Typography", href: routes.typography },
      { label: "Visual Style", href: routes.visualStyle },
      { label: "Brand Applications", href: routes.brandApplications },
    ],
  },
  { label: "The Good Stuff", href: routes.theGoodStuff, children: [] },
];

export const footer = {
  backToTop: "Back to top",
} as const;
