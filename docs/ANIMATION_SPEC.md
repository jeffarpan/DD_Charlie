# Animation Spec — "Nazar na hate"

Goal: cinematic, buttery, editorial motion (think Klarna brand site + award-winning agency sites). Every scroll should reward the eye. **But:** 60fps, no layout shift, never block reading.

Libraries: **GSAP 3 + ScrollTrigger + SplitText** (all free now), **Lenis** for smooth scroll. No other animation libs.

## Global motion tokens (`lib/motion.ts`)
```ts
export const ease = { out: 'expo.out', inOut: 'power4.inOut', soft: 'power3.out' };
export const dur  = { xs: 0.3, sm: 0.6, md: 0.9, lg: 1.2, xl: 1.6 };
export const stagger = { chars: 0.025, words: 0.06, lines: 0.1, items: 0.08 };
```

## 1. Preloader + Logo reveal (homepage only, first visit per session)
- Black (#191516) screen → deer-antler line SVG **draws itself** (stroke-dashoffset, 1.2s) → antler morphs/scales into the "deerdesigner" logo in green → "Brand OS" (DM Serif) chars rise from mask (`yPercent:110 → 0`, stagger 0.025) → whole panel **clip-path wipes up** (`inset(0 0 100% 0)`), revealing hero. Total ≤ 2.8s. Match Zoe's `DD logo reveal - Brand OS` video timing.
- Skip button + `sessionStorage` flag so it shows once.

## 2. Smooth scroll
- Lenis (`lerp: 0.1`, `smoothWheel: true`), synced to ScrollTrigger (`lenis.on('scroll', ScrollTrigger.update)` + gsap.ticker). Disabled on touch → native.

## 3. Text reveals (everywhere)
- **H1/H2:** SplitText into lines → each line in overflow-hidden mask, `yPercent 100 → 0`, `expo.out`, 1.2s, stagger 0.1. On scroll-in (start: "top 85%").
- **Hero H1 ("Brand Colors", "Typography"):** chars stagger + slight `rotateX` 40°→0, the second word ("Colors") in green slides from right.
- **Body text:** fade + y 24 → 0, 0.8s.
- **Giant marquee** ("…ways to use it."): infinite horizontal marquee; speed + direction react to scroll velocity (skew ±8° on fast scroll).

## 4. Homepage hero
- Photo collage tiles: clip-path reveal `inset(100% 0 0 0) → inset(0)` staggered, inner image scale 1.3 → 1 (parallax).
- On scroll: images parallax at different speeds (`yPercent` -10 to -30).
- Thin grid lines **draw in** (scaleX/scaleY 0 → 1 from origin).

## 5. Stacked cards (homepage centerpiece) — Figma "Cards 2–4"
- Each of the 4 cards is `position: sticky; top: 88px + i*50px` (matches Figma offsets 88/138/188/238).
- As next card arrives, previous card **scales to 0.92–0.95 and dims** (brightness 0.85) → deck-stacking feel.
- Inside each card: image has inner parallax + scale 1.15 → 1; icon badge pops (scale 0 → 1, `back.out(2)`).
- Mobile: disable sticky stacking → simple reveal cards.

## 6. Inner pages
- **Sticky left sub-nav**: active item turns green/orange with a sliding indicator; click → Lenis `scrollTo` section.
- **Section color transitions:** dark sections (black bg) — body bg color interpolates as you scroll in (ScrollTrigger `onEnter` tween of `--bg`), so page "turns dark" smoothly.
- **Color swatch cards** (Colors page): cards fly in overlapping (2nd card from offset +60px, rotate 4° → 0). Hover: lift + tilt (3D, max 6°). **Click → copy HEX** with toast "Copied #50A3A4" + ripple in that color. HEX/RGB numbers count/scramble in.
- **Typography page:** giant "Aa" scales in; alphabet grid letters stagger in; hover on a letter cycles weight/size; "Download Font" button magnetic.
- **Color Rules / numbered lists:** each row reveals with number badge spinning in + line drawing under it.
- **Image grids:** clip reveal + hover zoom 1.05 with slow ease.

## 7. Micro-interactions
- **Custom cursor** (desktop only): small dot + ring; grows over links/cards; shows "View" over cards, "Copy" over swatches. Blend mode difference.
- **Magnetic buttons** (CTA, Back to top, audio button): follow cursor ±12px.
- **Buttons:** arrow slides out right and re-enters; bg fill sweeps from left.
- **Navbar:** hide on scroll down, show on scroll up; blur backdrop.
- **Menu overlay:** clip-path circle expands from hamburger; links stagger in with big serif text; hover shows preview image following cursor.
- **Page transitions:** green/coral panel wipe between routes (curtain up/down) ~0.8s, then new page heading reveals.
- **Footer:** antler illustration strokes draw on enter; "Back to top" magnetic + Lenis scroll to 0.
- **Audio button:** animated equalizer bars while playing.

## Performance rules
- Animate only `transform`, `opacity`, `clip-path`, `filter` (sparingly).
- `gsap.context()` in every component + revert on unmount (React 18/19 strict mode safe) — use `@gsap/react` `useGSAP`.
- `ScrollTrigger.refresh()` after images/fonts load.
- Images via `next/image` with sizes; hero images `priority`.
- Lighthouse target: Perf ≥ 85 mobile, CLS < 0.05.

## Accessibility
- `prefers-reduced-motion: reduce` → no Lenis, no parallax, no preloader, reveals become simple 0.2s fades.
- Custom cursor hidden on touch & reduced motion.
- All interactive elements keyboard-focusable with visible focus ring (green).
