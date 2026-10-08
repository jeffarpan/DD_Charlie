# Zoe's Animation Reference (homepage) — HIGHEST PRIORITY

Source: Dianne's screen recording shared by Zoe (Oct 8). Video: `docs/reference/zoe-animation-reference.mp4` (24s). Frame sheets: `docs/reference/zoe-ref-*.png`.
Zoe: "an idea! feel free to change anything if you think of something better." → Follow this flow exactly, then polish it (smoother easing, extra micro-details). Where this conflicts with ANIMATION_SPEC.md, **this file wins**.

## Sequence observed

### A. Page load intro (~1.5s) — seen at 19–21s in the video
1. Navbar is visible immediately. Below it the **empty hero grid** appears (only the thin 1px lines, no content).
2. Top-left desk photo **slides/wipes in from the left** (clip-path `inset(0 100% 0 0)` → `inset(0)`).
3. "deerdesigner / Brand OS" logo block **slides in from the left behind a mask** (you first see the "S", then "rand OS", then the whole thing) → translateX(-100%) → 0 inside overflow-hidden.
4. Right collage photo **slides in from the right** at the same time (clip-path from the right edge).
5. Then the small texts ("This is how we do Deer Designer.", right paragraph) fade up.
Easing: `expo.out` / `power4.out`, ~0.9–1.1s each, stagger ~0.12s. (The old idea of a full black preloader is REPLACED by this. The logo-reveal video is only a timing reference for the logo mark.)

### B. Hero → first card (crossfade) — ~3–4s
- While scrolling, the hero content **fades out / dims** while the first card ("What We're About", Light Gray) **fades and rises in on top of it** — it doesn't hard-scroll; the two overlap for a moment. Card text starts at low opacity and sharpens to full.

### C. Stacked "folder tab" cards — ~4–10s (the main effect)
- 4 cards (What We're About → How We Sound → How We Look → The Good Stuff). Each card is pinned (sticky).
- The next card **slides up from below and covers the previous card**, but the previous card is **not fully hidden: a thin top strip (~12–16px) of each previous card stays visible above**, together with its **round icon badge** — so the icon badges **pile up vertically at the top-left** like folder tabs (1 badge → 2 → 3 → 4).
- Each card's own icon badge sits on its **top edge (top-left)**; the **next card's badge peeks at the bottom edge** of the current card before it arrives (visible at bottom-left of the card).
- Inside the incoming card, the photo moves slightly slower than the card (inner parallax).
- Offsets come from Figma Cards 2–4 (+50px per card in the static design; in the motion the visible strip is smaller ~14px — tune to look like the video).

### D. "One brand. Plenty of ways to use it." — ~10–14s
- Once The Good Stuff card is on top, the **whole card stack slides left out of view** while a **giant DM Serif line scrolls horizontally from the right**: "One brand. Plenty of ways to use it." (section is pinned; vertical scroll drives horizontal translate).
- The text ends left-aligned on "…ways to use it." with "One brand. Plenty of" off-screen to the left (matches the Figma static frame).

### E. Rules + principle cards — ~14–17s
- Subtitle "The rules are here to keep us consistent, not to kill the fun." fades in.
- 3 small cards (Know the foundations / Use your judgment / Make something good) **rise up with a stagger** from ~40px below, fading in; the icon badges sit on top edges.

### F. Footer — ~17–19s
- Ink footer with the giant antler line art; "Back to top ↑". Clicking scrolls smoothly to the top (Lenis), and the page then shows the intro state (A) again.

## Implementation notes
- GSAP ScrollTrigger + Lenis. One master `ScrollTrigger` timeline for B+C+D (pin a wrapper, scrub: 1) to keep it buttery; or pinned stack + separate pinned horizontal section.
- Cards: absolute stack inside a pinned 100vh container; for card i, animate `yPercent: 100 → 0` (offset top `i * strip`), previous cards stay put. Badges are part of each card, so the pile-up happens naturally.
- Mobile (< 768px): keep the tab-stack but smaller strips, OR fall back to plain vertical cards with reveal if performance is poor. Horizontal text still works (font-size `clamp`).
- Reduced motion: no pinning; content just fades in.
