# Tech Stack & Structure

## Allowed (do not add others without asking)
- **Next.js 15** (App Router) + **TypeScript** + **React 19**
- **Tailwind CSS v4**
- **GSAP 3** (`gsap`, ScrollTrigger, SplitText) + `@gsap/react`
- **Lenis** (`lenis`)
- `next/font/google` — DM Serif Display, Outfit, Mr Dafoe
- `clsx` (class merging)
- Deploy: **Vercel**

## Setup
```bash
npx create-next-app@latest . --ts --tailwind --eslint --app --src-dir --import-alias "@/*"
npm i gsap @gsap/react lenis clsx
```

## Folder structure
```
src/
  app/
    layout.tsx              # fonts, Navbar, Menu, Footer, SmoothScroll, Cursor, PageTransition
    page.tsx                # Homepage
    what-were-about/page.tsx
    what-were-about/who-we-are/page.tsx
    how-we-sound/page.tsx
    how-we-look/page.tsx
    how-we-look/{logo,colors,typography,visual-style,brand-applications}/page.tsx
    how-we-look/brand-applications/{social-media,presentations,print}/page.tsx
    the-good-stuff/page.tsx
    globals.css             # tokens (@theme)
  components/
    layout/   Navbar, Menu, Footer, SubNav, PageHero
    motion/   SmoothScroll, RevealText, Parallax, Magnetic, Cursor, PageTransition, Marquee, Preloader
    ui/       Button, Card, Swatch, FontSpecimen, Popup, AudioToggle, Toast
    sections/<page>/...     # one file per Figma section
  content/                  # page copy as typed TS objects (copied exactly from Figma)
  lib/        motion.ts, gsap.ts (register plugins once), utils.ts
public/
  images/<page>/            # exported from Figma
  video/                    # logo reveal mp4 (no-audio)
  audio/                    # audio versions (Friday)
  downloads/                # font package, logo zips (The Good Stuff)
```

## Conventions
- Content lives in `src/content/*.ts`, not hardcoded in JSX → easy for Zoe's text changes.
- Client components only where motion/interaction needed (`'use client'`).
- Breakpoints: Tailwind default (`sm 640, md 768, lg 1024, xl 1280, 2xl 1536`). Design at 1440.
