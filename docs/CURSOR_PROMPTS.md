# Cursor Prompts — paste one at a time, in order

> Keep **Figma desktop app open in Dev Mode** with desktop MCP enabled (docs/FIGMA_DEV_MODE_MCP.md). Before each design prompt, SELECT that section in Figma. After each prompt: check localhost at 375 / 768 / 1440, then commit + push.

### 1. Setup
```
Read README.md and every file in docs/ and .cursor/rules/. Then set up the project exactly as in docs/TECH_STACK.md (Next.js 15, TS, Tailwind v4, gsap, @gsap/react, lenis, clsx). Put all tokens from docs/DESIGN_TOKENS.md into globals.css @theme, load the 3 fonts with next/font. Create lib/gsap.ts that registers ScrollTrigger + SplitText once, and lib/motion.ts from ANIMATION_SPEC.md. Don't build pages yet. Update docs/PROGRESS.md.
```

### 2. Motion foundation
```
Build components/motion/: SmoothScroll (Lenis synced with ScrollTrigger), RevealText (SplitText line mask reveal), Parallax, Magnetic, Cursor, Marquee (scroll-velocity reactive). Follow docs/ANIMATION_SPEC.md exactly, including prefers-reduced-motion. Use useGSAP. Add a /dev-motion test page showing each one.
```

### 3. Layout
```
Using Figma Desktop MCP (Dev Mode) get_design_context on Navbar 40000595:306, Menu 40000535:1817 and Footer 40000595:423 (select each in Figma Dev Mode one by one), build Navbar, Menu overlay and Footer with the animations in ANIMATION_SPEC.md §7. Adapt to our tokens—no raw hex, no absolute positioning soup. Fully responsive. Wire into app/layout.tsx.
```

### 4. Homepage
```
Build the homepage from Figma node 40000595:303 via Figma Desktop MCP — go section by section, I will select each section in Dev Mode (sections listed in docs/FIGMA_NODES.md). Export images to public/images/home. Copy text exactly into src/content/home.ts. Implement: hero collage reveal + parallax, the 4 sticky stacked cards (use Cards 2–4 frames for offsets, §5 in ANIMATION_SPEC.md), "ways to use it" marquee + 3 principle cards. Mobile: no sticky stacking.
```

### 5. Preloader / logo reveal
```
Build components/motion/Preloader per ANIMATION_SPEC.md §1, matching the timing of public/video/logo-reveal.mp4. Show once per session; skip button; reduced-motion = skip.
```

### 6. Inner page template + Colors
```
Create a reusable inner-page layout (PageHero + sticky left SubNav with active-section indicator + content column) from Figma Colors page 40000535:885. Then build the full Colors page with swatch cards (copy HEX on click + toast, tilt hover, number scramble) and Color Rules list. Dark sections should interpolate body bg on scroll.
```

### 7. Typography
```
Build Typography page from 40000535:1022 using the inner-page layout. Specimen cards for DM Serif Display, Outfit, Mr Dafoe; Download Font popup linking to /the-good-stuff. Animations per §6.
```

### 8. Remaining pages (one prompt per page)
```
Build <PAGE NAME> from Figma node <NODE ID> (see docs/FIGMA_NODES.md). Reuse existing components. Copy text exactly. If the frame isn't marked final in PROGRESS.md, build it but mark 🟪 draft.
```

### 9. Page transitions + polish
```
Add PageTransition (curtain wipe) between routes, run Lighthouse, fix CLS/perf issues, test every page at 375/768/1024/1440, and fix all overflow. Update PROGRESS.md.
```

### 10. Audio (Friday)
```
Add AudioToggle in navbar ("Play audio version" / "Pause audio version") that plays the page's audio from public/audio/<route>.mp3, with animated equalizer bars, persisting state across route changes.
```
