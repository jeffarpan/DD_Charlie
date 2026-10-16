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
- ✅ Logo PNG → SVG: `public/svg/logo-wordmark.svg` (from `~/Downloads/logo-green-transparent-1.svg`, verified = Figma navbar lockup), `brand-os.svg` (Figma 40000595:333), `footer-antler.svg` (Figma 40000535:723). Rendered via `ui/SvgMask` (CSS mask + token colour, size via CSS). No antler-only `logo-icon.svg` exists — MacPopup keeps `antler-watermark-white.png`.

## Push log
- `2a89082` feat(brand): SVG wordmark, Brand OS and footer antler replace PNG/per-letter assets
- `ada0cdd` feat(shell): inner page shell — sidebar navbar, sliding sub-nav, section colour transitions, mask-reveal hero, toast
- `e1127b6` feat(colors): Brand Colors page — swatch fly-in, tilt, copy HEX toast, scramble numbers, color rules
- `21a244b` feat(typography): Typography page — specimen cards, Aa scale-in, alphabet stagger, magnetic Download Font, The Rule image reveal
- `16d344c` docs(progress): typography log
- `053c0d4` feat(what-were-about): Who We Are / Why / Mission & Vision / Creative DNA, image clip reveals, staggered cards, pod card
- `ed28713` feat(who-we-are): hero intro + What We Stand For (5 icon cards, badge pop)
- `104b408` feat(how-we-sound): tone sliders (elastic knobs), words use/avoid cards, chat mockup sequence, carousels; sub-nav visible on dark under reduced motion
- `a8a516c` docs(progress)
- `c69a84f` feat(how-we-look): hero collage + 5 teaser sections (logo, colour bento w/ animated palette WebP, type cards, icon/brush panel, phone) — clip reveals, staggered blocks, icon pops, type samples slide in
- `8d872cd` feat(logo): Our Logo page — deer & pencil card (scale + deer wipe), wordmark/icon clear-space diagrams, colour tiles, minimum size, placement mockups, do's & don'ts tiles
- `edf9227` feat(visual-style): photography collage (clip reveals), iconography row (icon pop), brush blobs / line art / accents panels
- `9f09a69` feat(brand-applications): tabbed bento — Website, Social Media (live HTML story/post/profile mockups), Presentations & Pitch Decks, Print Media; ARIA tabs (arrows/Home/End), each tab has its SITEMAP URL (replaceState, no reload)
- `fd9cf22` feat(good-stuff): The Good Stuff (draft) — live search + Category filter over 8 asset cards (hidden-not-unmounted so reveals stay intact), Format/Use disabled, Download All aria-disabled
- `b336940` fix(navbar): all sizes driven by --nav-py/--nav-ctl/--nav-logo/--nav-gap = clamp(min, Figma/1440 vw, Figma) — exact Figma at ≥1440 (152px bar, logo 202×40 @x88, controls 52 @y50, label 16px); proportional below; <768 compact 65px bar (logo 31, icon-only audio 40, search 40). Gutter clamp(16px, 6.111vw, 88px) so 1440 = 88. Hero dim-pin start clamped to ≥0 (short heroes were pinned bottom-aligned → 63px gap at 1024). MacPopup watermark max-w-none (next/image warning). SpecimenCard ref was never attached → Typography GSAP 'target not found' + no specimen animation.
- `93bd292` fix(home) visual QA vs Figma 40000595:303 @1440 + smoothness pass: hero photos were ~16% over-zoomed (parallax wrappers 116% tall around pre-cropped images) → wrappers now exact Figma frames (desk 947×402, moodboard crop 749×477.8 @-14.48%), parallax = scrubbed scale 1→1.12 + 6% shift (scrub: 1) so no edge shows; same fix for card photos (incoming card: yPercent 8/scale 1.16 → 0/1). Headline 'One brand…' now slides in from BEHIND the leaving card stack (deck z-20) instead of over the photo, and rests at Figma x (-1918 vs -1919; was -1932). Principle titles use Figma line breaks (Know the/foundations · Use your/judgment · Make something/good). Stack card images load eager (were lazy behind transforms → pop-in on fast scroll); navbar icons eager. Hero dim-pin clamped (no gap when hero < viewport). Verified: 0 overflow at 375/768/1024/1280/1440/1920, console clean, load CLS 0, scroll p95 frame 16.7ms with 0 frames >50ms (slow + fast, both directions). Note: Chrome logs layout-shift entries at the two pin boundaries (rect 0×0 → full, i.e. fixed↔static switch); frame-by-frame capture shows no visual jump, and Lighthouse load CLS is unaffected.
- `7d1f90b` feat(home): hero 'deerdesigner / Brand OS' lockup now plays `public/video/logo-reveal.mp4` (Zoe's 'DD logo reveal - Brand OS', 5s, faststart 541KB) — starts with the lockup slide (+0.49s), plays once, holds the final frame. Video's final lockup (x122–1742/y292–760 of 1920×1080) cropped onto Figma's lockup box (±1px), white bg removed with mix-blend-multiply. Reduced motion / blocked autoplay → static vector lockup. h1 unchanged (sr-only).
- `8d34c63` perf(images): all 63 raster images in public/images → WebP at the SAME pixel size (photos q88, alpha q90 + lossless alpha, line-art lossless e.g. logo-wordmark-grid); quality verified PSNR ≥37 dB composited on white+black. Animated writing-style-laptop APNG 5.8MB → animated WebP 397KB (next/image serves animated files as-is). 3 small JPGs kept (WebP couldn't beat them without quality loss); next/image still delivers them as image/webp. Folder 27.7MB → 8.8MB; originals moved to media/originals/public-images-backup (git-ignored, also in git history). Blur audit (Playwright, DPR 2, 375/1440/1920, all 14 routes): CropImage now scales `sizes` by the Figma crop width (crops wider than the slot were fetched at ~40% of needed px); fixed hand-written `sizes` on Typography tall photo (22vw → 860px), rule images, Visual Style monitor/desk, About pod, How We Look sign/icon grid/visual desk, social story/grid tiles. Result: every image is served at ≥2× its displayed size unless the source file itself is smaller. ColorRules: guarded missing last .rule-line (GSAP null-target warning).
- `75c4c37` fix(home): 'One brand…' headline no longer touches / hides behind the leaving card stack — the stack exit and the headline entry now share one linear speed, headline starts one gutter + 5vw behind the last card, then travels on to the Figma rest x. Measured min gap while both visible: 153px @1440, 83px @768, 41px @375; 'O' never covered. End state unchanged.
- feat(home): hovering the hero lockup (mouse only) replays the logo-reveal video from the start once the intro play has finished; re-hovering mid-play doesn't restart it. Touch devices unchanged.
- style(type): all DM Serif text is bold site-wide (Chris, 9 Oct) — `.font-serif { font-weight: 700 }` in globals.css. DM Serif Display has no real bold, so it is browser-synthesised. Checked every route at 375/768/1024/1440/1920: every serif element computes 700, no page overflow, no titles clipped.
- feat(home): Hero Opt 2 (`40000709:379`) replaces the photo-collage lockup. "Brand OS" mask-slides in, 10 tilted cards open from the centre into the Figma fan (white edge glows, left card on top), tagline + intro fade up under the fan. Scroll dim pin unchanged. Reduced motion shows the settled frame. Fan photos are WebP. Old lockup video component is unused on the homepage. The fan opens from the centre first, then keeps sliding (32s loop, paused off-screen; reduced motion stays on the settled frame). On a short window (≤860px tall) the fan and padding shrink so the title, fan, and both lines stay on screen and sit centred under the nav. Section headings (e.g. Tone of Voice) no longer lose the top of the serif — the line mask pads for the synthetic bold, without negative margin, so multi-line copy stays stacked and section titles stay inside overflow-clipped sections (Good Stuff, How We Look).
- Brand Applications (`40000535:811` + tabs Social `40000575:727`, Decks `40000575:777`, Print `40000575:877`): lead is one line across the column, and “across different touchpoints” is bold. The four bentos were already the Updated Design frames.
- fix(menu): titles no longer sit against the top of a short window. The stack fills the space under the logo (Figma y105 / 656), type scales with vh, and the left rules track 31% / 78% instead of fixed 272 / 674.
- fix(hero): the g in “Our Logo” is no longer clipped by the title mask.
- fix(shell): sub-nav clicks land the section heading at the top of the page. The footer antler was behind the ink fill, so the footer read as an empty black block; it now sits above that fill with Back to top visible.
- fix(shell): white-to-black no longer fades the whole page through gray. Each section keeps its own background, and sidebar labels take the colour of the section behind them.
- fix(lines): the page rule sits at Figma x436 and continues through the footer. The right hero rule matches the frames that have one (Colors / How We Look / Visual Style at x1352, How We Sound at x1176, Our Logo at x1229). What We’re About, Who We Are, Brand Applications, and The Good Stuff have no right rule. The Good Stuff’s lower rule is at y629.
- fix(lines): section hairlines on Our Logo and Visual Style ran only as far as the 867px column, so past 1440 they stopped short of the section edge. They now run from the sidebar rule to the viewport edge. The Deer divider stops at the section edge on tablet (padding is 72 there, not 120). The homepage fan’s right edge fades out instead of ending on a hard cut.
- QA (14 Oct, 1440, not fixed yet): section-by-section pass vs the open Updated Design frames. One visual difference — homepage hero fan (40000709:362) fades the right cards into the page and crops the left card harder; live keeps them solid and slices the last card on the viewport. How We Look collage, Social, Decks, and Print match. Minimum Size px/mm, Sound placeholders, and Download All with no file are in the Figma frames.
- fix(home): hero fan fits the viewport so the end cards aren’t sliced, the looping copy stays behind the card to its left, the homepage navbar has no bottom rule, and Brand OS plus the tagline use DM Serif’s real 400 (the synthesised 700 made them look like different cuts).
- fix(logo): “Our Logo” stays left of the hero grid line (it was touching at 1280), and the Clear Space wordmark sits inside the 1/4x frame instead of running through the right edge.
- fix(apps): switching Brand Applications tabs no longer jumps the page to the top. The URL still updates; other routes still open at the top.
- fix(footer): the sidebar rule no longer continues through the footer. The fixed logo hides once the side menu slides up into it at the end of the page, so it doesn’t sit on the links above the footer.
- fix(home): the pinned card-stack scroll is slower (scroll distance ×1.5 instead of ×0.9) so the deck, headline, and principle cards don’t rush past. The three “ways” cards stay on one row from 640px up, instead of leaving the third card alone on the next line. The hero fan stays at the Figma card size (`15.7vw`). An earlier short-window shrink made the cards look small under Brand OS; the box is tall enough that the tilted frames are not cropped. The tagline sits 20–32px under the cards so it no longer touches them.
- fix(responsive): side-by-side blocks now follow the content column, not the viewport. Below the sidebar (1024) the column is only ~470px, so The Deer & The Pencil, Who We Are, Why We Do It, the icon row, and Do’s were overlapping or clipping. They stack until the column is wide enough, and the Deer divider sits in the gap (still x921 at 1440). Homepage principle cards wrap instead of overflowing. Checked 375 / 768 / 1024 / 1440: no page overflow; menu, chip jump, and the Good Stuff category filter still work.
- Updated Design check of What We’re About `40000535:588`, Who We Are `:724`, How We Sound `:2003`, How We Look `:2357`, Our Logo `:2521`, and Brand Colors `:885`: copy and section structure already matched the frames. The one delta was Neutrals, which had been repeating the Secondary lead; it now uses the two Figma paragraphs (“Balance the brighter colors…” / “Use them for backgrounds…”).
- Updated Design pass (file `SDvSE8XS8YE9IikJzCLoHD`, not pushed): Typography hero aside is now “Make it look like us.” + the type-system paragraphs, and a Usage section (`40000687:1163`) sits between Accent and The Rule (sub-nav included). The Rule photos are the Updated Design set (`40000687:1206`–`:1208`): the “Your design team” billboard, the Stefani Harris poster, and the teal monitor card with the yellow brush. Visual Style section leads replaced the placeholder paragraphs (Photography / Iconography / Graphic Elements). The Good Stuff grid adds Business Cards and Letterheads (`40000716:269`); Category, Format, and Use dropdowns use the Figma menus. How We Sound, Brand Applications, How We Look, What We’re About, and Our Logo copy already matched the Updated Design frames. Colors matched except the Neutrals lead, updated in the check above.

## Global
- ✅ Navbar `40000595:306` (+ hide on scroll down / show on up, blur backdrop) — `components/layout/Navbar.tsx`
- 🟪 Menu overlay `40000535:1817` + hover from `108:205` (others dim 40% + blur 3.1px, sub-links stagger in) — design not marked final
- ✅ Footer `40000595:423` (antler mask "draw" sweep on enter, magnetic Back to top → Lenis scrollTo 0)
- ✅ InnerPageShell (436px sidebar, divider, each section paints its own theme), ShellSection (data-theme light/dark/tint, content column is a container so rows stack when the column is narrow), SubNavSidebar (y245 → sticky y120, sliding indicator, green/orange, label colour follows the section behind it) + SubNavChips (< 1024px), PageHero (mask line reveal, optional accent line, custom content slot), SectionTitle, Toast (`showToast`), Button, IconBadge/IconBadgeCard, MacPopup
- ✅ AudioToggle ("Play audio version" / "Pause audio version", equalizer bars, hidden where `audioByRoute` has no file). Homepage file is Charlie’s script with BGM (`public/audio/home.mp3`, 1m 37s, from `Charlie - Website Script with BGM 1.oga`).
- ✅ Inner-page navbar variant ≥1024 (Figma 40000535:903): logo + hamburger fixed in the sidebar, search top-right (scrolls away), no audio/border. < 1024 = homepage bar.
- ℹ️ Prefetch 404s in console for `/what-were-about`, `/how-we-sound`, `/how-we-look`, `/the-good-stuff` until those pages exist.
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
| What We're About | 40000535:588 | ✅ | ✅ `/what-were-about` |
| Who We Are | 40000535:724 | ✅ | ✅ `/what-were-about/who-we-are` |
| How We Sound | 40000535:2003 | ✅ | ✅ `/how-we-sound` (slides 2–5 missing in Figma) |
| How We Look | 40000535:2357 | ✅ | ✅ `/how-we-look` |
| Our Logo | 40000535:2521 | ✅ | ✅ `/how-we-look/logo` |
| Brand Colors | 40000535:885 | ✅ | ✅ `/how-we-look/colors` (Neutrals lead is the two-paragraph Updated Design copy) |
| Typography | 40000687:928 | ✅ | ✅ `/how-we-look/typography` (Usage section, hero aside, Rule photos) |
| Visual Style | 40000535:2940 | ✅ | ✅ `/how-we-look/visual-style` |
| Brand Applications | 40000535:811 | ✅ | ✅ `/how-we-look/brand-applications` |
| Social Media / Pitch Decks / Print Media | 40000575:727 / :777 / :877 | 🟪 not marked | 🟨 draft — built from Figma as tabs (`/social-media`, `/presentations`, `/print`) |
| The Good Stuff | 40000551:286 | 🟪 not marked | 🟨 draft (10 cards, Category / Format / Use filters live) |
| Menu | 40000535:1817 | 🟪 not marked (use component 108:205) | ⬜ |

## Open questions
- **Higher-res originals (retina sharpness):** these are the largest files Figma has, but on a 2× screen ≥1440 they're served below 2×: home cards (1536px; need ~2600–2900), hero desk (1584; need 2750), hero moodboard (1376; need 2480), Logo placement desktop (1525; need 2390), writing-style laptop animation (900; need 1730). Sharp at 1×, slightly soft on large retina screens. Can Zoe share the original photos at ≥2800px wide?
- **Home hero logo video:** the video's green is #52C0AC (mint) vs brand Green #50A3A4 used everywhere else (incl. navbar logo right above it). Can Zoe re-export the reveal in #50A3A4, or confirm the mint is intended?
- Downloadable files (font package, logos) for The Good Stuff — not received yet. Typography "Download Font" ×3 + "Download Font Package" link to `/the-good-stuff` until real files exist.
- Typography popup copy looks like placeholder/typo, kept verbatim from Figma: "Based from the brand rules and & how the the brand font works."
- Typography hero aside is now the Updated Design copy (“Make it look like us.”). Usage sample CTAs (“CTA Button”) link to `/the-good-stuff` until a real destination exists.
- New tokens from Figma: `--color-grey-12 #221d1e`, `--color-orange-7 #15110f` (Primary card gradient), `--radius-specimen 30px`.
- Search icon in navbar — what does it search? (assume: page/section quick search)
- Menu component sub-links (copy file `108:205`) follow the OLD sitemap — confirm with Zoe which sub-links to show. **Current build:** child pages from SITEMAP.md (What We're About → Who We Are; How We Look → Logo/Colors/Typography/Visual Style/Brand Applications; How We Sound & The Good Stuff → none).
- Logo SVG resolved (rendered in token green `#50A3A4` per Arpan; source file fill was `#5bbba1`). Still missing: antler-only `logo-icon.svg`.
- Footer antler (40000535:723) is a filled outline, not a stroke — a true stroke-draw needs a centre-line stroke version from design; current reveal is a conic mask sweep.
- Mobile/tablet homepage has no Figma design — card stack layout (column, smaller padding/badges, 15px body) is our responsive call; Zoe to confirm.
- MacPopup bg in Figma is `#211C1D` (not a token) → built with Ink `#191516`. OK, or add a token?
- Who We Are card body uses Figma variable `text/muted #6B7280` — added as `--color-muted` (wasn't in DESIGN_TOKENS.md).
- Image alt texts aren't in Figma — written descriptively for accessibility; Zoe to confirm.
- ~~Sidebar width 436 vs 440~~ → resolved: 440 (Arpan).
- Tokens added from Figma variables/values (not in DESIGN_TOKENS.md): `stroke-1 #8AC1C2` (`stroke-fill/stroke-1`), `radius-swatch 20`, `radius-panel 32` (Colors page).
- Copy-HEX toast text "Copied #XXXXXX" comes from ANIMATION_SPEC §6 (not in Figma).
- Font-size toggle component (`120:360`) exists — confirm if needed in navbar.
- Who We Are: "Proactivity" icon in Figma is the search icon recoloured brown `#82615B` — reused as `search-brown.svg`; confirm or send the intended icon.
- How We Sound: carousel pagination (1–5) exists in Writing Style, Messaging Principles, Key Brand Messages and Example Copy, but only slide 1 is designed — dots 2–5 are disabled ("coming soon") until content arrives.
- How We Sound: Key Brand Messages and Example Copy cards are Figma placeholder ("This is just a placeholder.") — kept verbatim; need real copy.
- How We Sound: Writing Style laptop image exports at only 900px wide — request a 2× export of node `40000535:2071`.
- How We Sound: word-list rows bumped from Figma 11.65px to 14px (`text-body-3`) for readability.
- Tokens added from Figma values: `cream #fef8e9`, `neutral-100/200`, `green-dark #2f7f80`, `orange-dark #b8341a`, `dot #e1e8e9`, `dot-stroke #a9aeaf`, chat mockup `mock-*` colours.
- How We Look: Typography teaser CTA now reads "Typography Guidelines" (Figma said "Logo Guidelines"; Arpan corrected it). It still links to `/how-we-look/typography`.
- How We Look: palette UI tile is a 2.8MB GIF in Figma — converted to animated WebP (0.9MB) + static last frame for reduced motion. An MP4 export would be lighter still.
- Tokens added: `black #000` (logo construction card), `light-stroke #e3eeee` (brush panel border).
- Our Logo: Icon section repeats the wordmark copy ("Color Options — Our wordmark comes in Seaglass and White", "Wordmark in Use") — kept verbatim; needs icon-specific copy?
- Our Logo: Minimum Size labels say "120 px wide" / "80 px wide" but the dimension captions say "120mm" / "80mm" — which unit is right?
- Our Logo: "deedesigner" in the Do's and Don'ts lead is now "deerdesigner". "professionalisen" and "Dont’s" are still the Figma wording. Body copy in the ruled logo blocks stops 23px before the right vertical rule so it no longer runs through the line.
- Our Logo: logo artwork rendered from SVG masks in token green instead of the Figma PNGs (`#45b5a0`); "Do not rotate" example rebuilt from the icon + wordmark SVGs (Figma lost the rotation).
- Token added: `guide #d9d9d9` (clear-space corner squares).
- Visual Style: section leads now match Updated Design (bold kicker + body). Photography photos are unchanged.
- Visual Style: photos exported from Figma PNGs (1–2.4MB each) and saved as JPG at 2× slot size (50–115KB).
- Brand Applications: the three tab frames (Social / Decks / Print) aren't marked final — built from Figma as-is, status draft; confirm before launch.
- Brand Applications: Figma overlaps the second bento row by 61px; that only clears the paragraph at the full 867px column, so below 1440 the rows sit apart (no overlap).
- Brand Applications: social mockup copy ("No retainers. No surprises.", "12,480 followers", "248 posts", etc.) is mock content from Figma — confirm it's OK to publish.
- Tokens added: `mock-grey #6b6b6b`, `mock-paper #e9e9ea` (mockups), `stroke-primary #e0e0e0` (Figma `stroke-fill/primary`, tab buttons).

- **The Good Stuff:** frame isn't marked FINAL → built as draft from the current Figma copy.
- **The Good Stuff:** "Download All" has no file/URL — rendered as a non-interactive button (`aria-disabled`). Need the asset pack link.
- **The Good Stuff:** Format and Use menus now match Figma (`40000645:269`, `40000645:292`). The page frame does not tag a format or use on each card — tags are inferred (Logo/Icon chips SVG+PNG, photography JPG, print templates PDF, colors/type “Other”). Confirm with Zoe. Business Cards and Letterheads are filed under Category “Templates” and link to `/how-we-look/brand-applications/print`.
- **The Good Stuff:** "View More" has no target — assumed: Logos→Our Logo, Colors→Brand Colors, Typography→Typography, Icons/Photography/Graphic Elements/Custom visual expressions→Visual Style sections, Templates→Brand Applications, Business Cards + Letterheads→Print tab. Confirm or provide asset library URLs. Item counts (10/10/6/18/20/55/24/76/24/76) shown as-is from Figma. Business Cards reuses the Graphic Elements count (24) and Letterheads reuses the Templates count (76) in Figma.
- **The Good Stuff:** no empty-state copy for a search with no results (grid is just empty; screen readers hear "0 / 10"). Need a line from Zoe. Badge font in Figma is Roboto → rendered in Outfit (brand font).