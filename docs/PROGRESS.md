# Progress Tracker (Cursor: update after every task)

Status: ⬜ todo · 🟨 in progress · ✅ done · 🟪 draft (design not final)

## Setup
- ✅ Next.js 15.5 (App Router, src/, TS strict) + Tailwind v4 + gsap + @gsap/react + lenis + clsx
- ✅ Tokens in globals.css `@theme`, fonts loaded via next/font (DM Serif Display, Outfit, Mr Dafoe)
- ✅ `lib/gsap.ts` (ScrollTrigger + SplitText registered once), `lib/motion.ts` (ease/dur/stagger tokens)
- ✅ Media moved: `public/video/logo-reveal.mp4`, `public/audio/home.mp3`. `media/originals/` git-ignored.
- ✅ git init + remote `origin` → https://github.com/jeffarpan/DD_Charlie.git — pushed, `main` tracks `origin/main`
- ✅ Zoe reference video committed (`docs/reference/zoe-animation-reference.mp4`)
- ⬜ Connected to Vercel, link sent to Zoe — repo is Vercel-ready with zero config (Next.js preset auto-detected, `npm run build`, no env vars, `next.config.ts` empty)
- ⬜ Swap logo PNG → SVG (navbar, menu, hero lockup) — blocked: `public/svg/` is empty (see Open questions)

## Global
- ✅ Navbar `40000595:306` (+ hide on scroll down / show on up, blur backdrop) — `components/layout/Navbar.tsx`
- 🟪 Menu overlay `40000535:1817` + hover from `108:205` (others dim 40% + blur 3.1px, sub-links stagger in) — design not marked final
- ✅ Footer `40000595:423` (antler mask "draw" sweep on enter, magnetic Back to top → Lenis scrollTo 0)
- ✅ InnerPageShell (436px sidebar per Figma divider x=436, sticky SubNav, chip bar < 1024px), ShellSection, PageHero, Button, IconBadge/IconBadgeCard, MacPopup
- ✅ AudioToggle ("Play audio version" / "Pause audio version", equalizer bars, hidden where `audioByRoute` has no file)
- ⬜ Inner-page navbar variant (Figma inner pages: no bottom border, divider runs through navbar) — do with first inner page
- ✅ SmoothScroll (Lenis↔ScrollTrigger, `ScrollTrigger.refresh()` after fonts + window load), RevealText (SplitText line mask), Parallax, Magnetic, Cursor, Marquee (velocity, currently unused), PageTransition + TransitionLink — all reduced-motion aware
- ✅ No preloader (per ANIMATION_REFERENCE_ZOE — intro plays straight on the hero)

## Pages — FINAL status verified from Figma copy file (green 170x170 squares above frames)
Use copy file key `4w2uK0rUmTkmIiyWptJpz1` (same node IDs).
| Page | Node | Final? | Status |
|---|---|---|---|
| Final Homepage (+ Cards 2–4, One Brand `40000605:2701`) | 40000595:303 | ✅ | ✅ (awaiting Zoe review) |

### Homepage motion (ANIMATION_REFERENCE_ZOE §A–F)
- A `HomeHero`: grid lines draw → desk clip-wipe from left → collage wipe from right → lockup slides in from left inside mask → copy fades up (expo.out, 0.12s stagger).
- B hero pinned one viewport (`pinSpacing:false`) and dims/scales out while card 1 fades + rises over it.
- C `CardsStage`: folder-tab stack, all widths (strip 14px ≥1024, 10px below), next badge peeks at bottom, inner image parallax, `scrub:1`.
- D deck slides left while the headline travels in and rests on "…ways to use it." (velocity skew).
- E desktop: headline settles to the top, subtitle fades, principles rise (stagger, 40px). <1024: `WaysFlow` reveals them in flow after the pin.
- Reduced motion: `HomeStatic` (no pin, content in flow). Hover: card lift, image scale 1.05, magnetic CTAs.
| What We're About | 40000535:588 | ✅ | ⬜ |
| Who We Are | 40000535:724 | ✅ | ⬜ |
| How We Sound | 40000535:2003 | ✅ | ⬜ |
| How We Look | 40000535:2357 | ✅ | ⬜ |
| Our Logo | 40000535:2521 | ✅ | ⬜ |
| Brand Colors | 40000535:885 | ✅ | ⬜ |
| Typography | 40000535:1022 | ✅ | ⬜ |
| Visual Style | 40000535:2940 | ✅ | ⬜ |
| Brand Applications | 40000535:811 | ✅ | ⬜ |
| Social Media / Pitch Decks / Print Media | 40000575:727 / :777 / :877 | 🟪 not marked | ⬜ |
| The Good Stuff | 40000551:286 | 🟪 not marked | ⬜ |
| Menu | 40000535:1817 | 🟪 not marked (use component 108:205) | ⬜ |

## Open questions
- Downloadable files (font package, logos) for The Good Stuff — not received yet.
- Search icon in navbar — what does it search? (assume: page/section quick search)
- Menu component sub-links (copy file `108:205`) follow the OLD sitemap — confirm with Zoe which sub-links to show. **Current build:** child pages from SITEMAP.md (What We're About → Who We Are; How We Look → Logo/Colors/Typography/Visual Style/Brand Applications; How We Sound & The Good Stuff → none).
- Logo is only available as a 359×71 PNG in Figma (`Deer-Designer---Horizontal…` image fill) — looks soft at 2×/hero size. Need the **SVG logo** (green + white). Expected at `public/svg/logo-wordmark.svg` + `public/svg/logo-icon.svg` — folder is empty. A candidate exists at `~/Downloads/logo-green-transparent-1.svg` (viewBox 358.66×70.83, fill `#5bbba1` ≠ green token `#50a3a4`) — confirm before use. No antler-only SVG found.
- Mobile/tablet homepage has no Figma design — card stack layout (column, smaller padding/badges, 15px body) is our responsive call; Zoe to confirm.
- MacPopup bg in Figma is `#211C1D` (not a token) → built with Ink `#191516`. OK, or add a token?
- Who We Are card body uses Figma variable `text/muted #6B7280` — added as `--color-muted` (wasn't in DESIGN_TOKENS.md).
- Image alt texts aren't in Figma — written descriptively for accessibility; Zoe to confirm.
- Sidebar width: brief says 440px, Figma divider sits at x=436 → used 436.
- Font-size toggle component (`120:360`) exists — confirm if needed in navbar.
