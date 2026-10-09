# Design Tokens (from Figma variables — exact values)

> Source: Figma `get_variable_defs` on node `40000595:303` + Colors page. Do NOT add new colors.

## Colors
| Token | Name in brand | Hex | Use |
|---|---|---|---|
| `--green` | Sea Glass (Primary) | `#50A3A4` | logo, accents, active nav, links |
| `--orange` | Hot Coral (Primary) | `#F95335` | primary buttons/CTA, highlights |
| `--purple` | Dusty Lilac (Secondary) | `#A288A6` | accents |
| `--yellow` | Marigold (Secondary) | `#F3B61F` | accents |
| `--black` | Ink (Neutral) | `#191516` | text, dark sections, footer |
| `--white` | White (Neutral) | `#FFFFFF` | cards, text on dark |
| `--light-gray` | — | `#E3E9EA` | card bg (What We're About) |
| `--light-1` | — | `#EEF6F6` | tinted section bg (green tint) |
| `--light-2` | — | `#EAE5FF` | card bg (How We Sound) |
| `--light-3` | — | `#FEEEEB` | card bg (The Good Stuff) |
| `--light-4` | — | `#FBE8BA` | card bg (How We Look) |
| `--bg-page` | — | `#F4F7F5` | page background |

Semantic: `text/primary = #191516`, `btn/primary/bg = #F95335`, `btn/primary/text = #FFFFFF`, `cards/default = #FFFFFF`.

Full swatch data (shown on Colors page):
- Sea Glass — RGB 80 163 164 · HSL 181 34% 48% · CMYK 51 1 0 36
- Hot Coral — RGB 249 83 53 · HSL 9 94% 59% · CMYK 0 67 79 2
- Dusty Lilac — RGB 162 136 166 · HSL 292 14% 59% · CMYK 2 18 0 35
- Marigold — RGB 243 182 31 · HSL 43 90% 54% · CMYK 0 25 87 5
- Ink — RGB 25 21 22 · HSL 345 9% 9% · CMYK 0 6 12 90
- White — RGB 255 255 255 · HSL 0 0% 100% · CMYK 0 0 0 0

## Typography
| Role | Font | Source | Notes |
|---|---|---|---|
| Primary / Headings | **DM Serif Display** | Google Fonts (`next/font/google`) | H1 huge (e.g. "Brand Colors", "Typography"), H2 section titles |
| Body / UI | **Outfit** | Google Fonts | body, labels, buttons, nav |
| Accent (sparingly) | **Mr Dafoe** | Google Fonts | script flourishes only |

Known text styles:
- `Heading/H5`: DM Serif Display, 24px / 30px, letter-spacing -0.15px
- `Label/Label-1/Bold`: Outfit Bold 700, 16px / 22px, letter-spacing -0.18px
- Hero display (H1): DM Serif Display, ~140–160px desktop → use `clamp(56px, 11vw, 160px)`; tight line-height ~0.9
- **All DM Serif is bold** (Chris, 9 Oct). The font only ships 400, so `.font-serif` sets weight 700 in `globals.css` and the browser synthesises the bold.
- Other sizes: pull exact values from Figma node when building each section.

## Spacing
`xs 8 · sm 12 · lg 24 · 3xl 24 · xl6 72` (px). Desktop page gutter = **88px** (cards start x=88 in a 1440 frame → content width 1264). Section vertical padding ≈ 88px.
Responsive gutter: `clamp(16px, 6vw, 88px)`.

## Layout
- Desktop design width: **1440px**. Max content width 1264px.
- Inner pages: left column (sub-nav) ≈ 440px wide, with a thin vertical divider line; content right.
- Thin 1px grid lines (`#191516` at low opacity / `#E3E9EA`) separate hero blocks — part of the look, keep them.
- Radii: cards ~16–24px, buttons pill/8px — confirm from Figma per component.

## Tailwind mapping (put in `tailwind.config.ts` / CSS `@theme`)
```ts
colors: {
  green: '#50A3A4', orange: '#F95335', purple: '#A288A6', yellow: '#F3B61F',
  ink: '#191516', white: '#FFFFFF', 'light-gray': '#E3E9EA',
  'light-1': '#EEF6F6', 'light-2': '#EAE5FF', 'light-3': '#FEEEEB', 'light-4': '#FBE8BA',
  page: '#F4F7F5',
},
fontFamily: { serif: ['var(--font-dm-serif)'], sans: ['var(--font-outfit)'], script: ['var(--font-mr-dafoe)'] },
```
