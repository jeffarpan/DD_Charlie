# Progress Tracker (Cursor: update after every task)

Status: ⬜ todo · 🟨 in progress · ✅ done · 🟪 draft (design not final)

## Setup
- ✅ Next.js 15.5 (App Router, src/, TS strict) + Tailwind v4 + gsap + @gsap/react + lenis + clsx
- ✅ Tokens in globals.css `@theme`, fonts loaded via next/font (DM Serif Display, Outfit, Mr Dafoe)
- ✅ `lib/gsap.ts` (ScrollTrigger + SplitText registered once), `lib/motion.ts` (ease/dur/stagger tokens)
- ✅ Media moved: `public/video/logo-reveal.mp4`, `public/audio/home.mp3`. `media/originals/` git-ignored.
- ✅ git init + remote `origin` → https://github.com/jeffarpan/DD_Charlie.git (not pushed yet)
- ⬜ Connected to Vercel, link sent to Zoe

## Global
- ⬜ Navbar (+ hide/show on scroll)
- ⬜ Menu overlay
- ⬜ Footer (antler + back to top)
- ✅ SmoothScroll (Lenis↔ScrollTrigger), RevealText (SplitText line mask), Parallax, Magnetic, Cursor, Marquee (velocity), PageTransition + TransitionLink — all reduced-motion aware
- ⬜ Preloader / logo reveal
- ⬜ Audio toggle

## Pages — FINAL status verified from Figma copy file (green 170x170 squares above frames)
Use copy file key `4w2uK0rUmTkmIiyWptJpz1` (same node IDs).
| Page | Node | Final? | Status |
|---|---|---|---|
| Final Homepage (+ Cards 2–4, One Brand `40000605:2701`) | 40000595:303 | ✅ | ⬜ |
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
- Menu component sub-links (copy file `108:205`) follow the OLD sitemap — confirm with Zoe which sub-links to show.
- Font-size toggle component (`120:360`) exists — confirm if needed in navbar.
