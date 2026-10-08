# Sitemap & Routes

Final sitemap from Zoe (Slack, Oct 7, 3:56 PM). **Do not add pages not listed here.**

```
DD Brand OS
├── Homepage
├── What We're About
│   └── Who We Are
├── How We Sound
├── How We Look
│   ├── Our Logo
│   ├── Brand Colors
│   ├── Typography
│   ├── Visual Style
│   └── Brand Applications   (sub: Social Media, Presentation & Pitch Decks, Print Media)
└── The Good Stuff            (assets / downloads)
```

## Routes (Next.js App Router)
| Page | Route | Figma frame |
|---|---|---|
| Homepage | `/` | Final Homepage |
| What We're About | `/what-were-about` | What We're About |
| Who We Are | `/what-were-about/who-we-are` | Who We Are |
| How We Sound | `/how-we-sound` | How We Sound |
| How We Look | `/how-we-look` | How We Look |
| Our Logo | `/how-we-look/logo` | Logo (visible one, `40000535:2521`) |
| Brand Colors | `/how-we-look/colors` | Colors |
| Typography | `/how-we-look/typography` | Typography |
| Visual Style | `/how-we-look/visual-style` | Visual Style |
| Brand Applications | `/how-we-look/brand-applications` | Brand Applications |
| ↳ Social Media | `/how-we-look/brand-applications/social-media` | Social Media |
| ↳ Pitch Decks | `/how-we-look/brand-applications/presentations` | Presentation & Pitch Decks |
| ↳ Print Media | `/how-we-look/brand-applications/print` | Print Media |
| The Good Stuff | `/the-good-stuff` | The Good Stuff |

## Shared layout (every page)
- **Navbar** (logo left, hamburger menu, "Play audio version" button + search right)
- **Full-screen Menu** overlay (Figma frame "Menu")
- **Left sticky sub-nav** on inner pages (e.g. Colors: Primary palette / Secondary / Neutrals / Color Rules) — highlights active section on scroll
- **Footer**: black, giant white deer-antler line illustration, "Back to top ↑"

## Homepage structure (Final Homepage)
1. Navbar
2. Hero — photo collage + "deerdesigner / Brand OS" logo (animated reveal) + "This is how we do Deer Designer." + intro copy
3. Cards — 4 big stacked cards (each a section link): What We're About (gray), How We Sound (lilac), How We Look (yellow), The Good Stuff (pink). Each: icon badge, H2, subtitle, body, orange CTA "Explore … →", photo. Frames "Cards 2–4" show the **stacking states** → sticky stacked-cards scroll effect.
4. "…ways to use it." — giant marquee headline + 3 principle cards (Know the foundations / Use your judgment / Make something good)
5. Footer
