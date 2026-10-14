# Figma Page Audit — full file check (Oct 8)

**Use this file key:** `4w2uK0rUmTkmIiyWptJpz1` (Designer League – Week 1 (Copy)) · Section "Updated Design" `40000535:587`.
Screenshots of every page: `docs/reference/01…15-*.png` — the visual target.

**FINAL = Zoe's green square** (170×170 rect above the frame). 10 pages are final.

---

## Common patterns (build ONCE, reuse everywhere)
1. **Navbar (homepage)** `40000595:306`: logo + green hamburger (3 bars, 28w, 4h, gap 5, radius 2) left; orange "Play audio version 🔈" button (h52, px24, radius 12, Outfit Bold 16) + 52px outlined search icon right; py 50, px 88; bottom border `rgba(17,17,17,.4)`.
2. **Inner-page shell**: 2 columns — left **sidebar 440px** (logo+hamburger at top, then sticky sub-nav list), right content (867px wide content, starts ~x 528). 1px vertical divider line full height. Search icon top-right.
3. **PageHero (inner)**: giant DM Serif title, 2 lines, line 1 Ink, line 2 **Green** (e.g. "What We're / About", "Brand / Colors", "Who We **Are**", "Visual **Style**", "Our **Logo**"). Framed by thin horizontal + vertical grid lines. Intro paragraph below, right-aligned, small Outfit.
4. **SubNav**: list of section names; active = Green (on light) / Orange (on dark sections). Same list repeated per section in Figma = it is ONE sticky nav.
5. **Section backgrounds alternate**: White · Ink `#191516` (dark, white text) · Light 1 `#EEF6F6`. Section title DM Serif ~48px, subtitle Outfit with **bold lead phrase**.
6. **Orange pill CTA** with "→" (e.g. "Who We Are →", "Logo Guidelines →", "Brand Colors →").
7. **Icon-badge cards**: white card, radius ~16, circular icon badge overlapping top edge (white ring), centered serif title + gray body.
8. **Footer**: Ink bg, huge white antler line-art (cropped), "Back to top ↑" DM Serif right. Height 510.
9. **Menu overlay** `40000535:1817` (not marked final but needed): **Green bg**, logo white + ✕ close, left 440 column with grid lines, 4 huge right-aligned DM Serif links (off-white). Hover behavior from component `108:205` (copy file Components page): hovered link full, others dim, sub-links show left.
10. **Mac-window popup card** (dark card with 3 traffic-light dots, title, text, orange button) — "Download Fonts", "Download Logo Assets" → link to The Good Stuff.

---

## 1. Homepage ✅ `40000595:303` (1440×5947)
- Navbar
- **Hero** `40000595:322`: photo top-left (desk sketch) + collage photo right (moodboard), grid lines; logo "deerdesigner" + **"Brand OS"** (node `40000595:331`, 681×224) — animated logo reveal; "This is how we do Deer Designer." + small text; right text "Whether you're designing a campaign…".
- **Cards** `40000595:448` — 4 cards 1264×755, radius ~16, bg: Light Gray / Light 2 / Light 4 / Light 3; icon badge top-left on edge; title, lead line, body, orange CTA; photo right (527×595):
  1. What We're About — "The thinking behind the brand." — CTA "Explore What We're About"
  2. How We Sound — "Say it like us." — "Explore How We Sound"
  3. How We Look — "Make it look like us." — "Explore How We Look"
  4. The Good Stuff — "Need the actual files?" — "Get the Good Stuff"
- **Cards 2 / 3 / 4** (`40000595:479`, `:721`, `:761`) = sticky stacking states, each next card offset **+50px** (88 → 138 → 188 → 238).
- **One Brand** `40000605:2701` = transition frame: stacked cards shrink to the left and giant "**One brand…**" text slides in from right → becomes the marquee "**…ways to use it.**" Build as ScrollTrigger pinned horizontal scroll: "One brand. Many ways to use it."
- "ways to use it" section `40000605:2652`: "The rules are here to keep us consistent, not to kill the fun." + 3 small cards (Know the foundations / Use your judgment / Make something good), tinted Light 1 / Light 3 / Light 2.
- Footer.

## 2. What We're About ✅ `40000535:588`
SubNav: Who We Are · Why We Do It · Our Mission & Vision · Our Creative DNA
- Who We Are (dark): text + CTA "Who We Are →" + photo grid (Thiago portrait with script "Thiago", team photo, orange & green color bars, small photo).
- Why We Do It (white): photo card with overlay "A dedicated pod — A creative director, 2 senior designers, 3 to 4 production designers, and a client success manager." + 2 paragraphs right.
- Our Mission & Vision (Light 1): 2 icon-badge cards Mission / Vision.
- Our Creative DNA (white): 3 tinted cards — Curious by Nature (yellow tint), Make it Matter (coral tint), Keep it Real (lilac tint, full width).

## 3. Who We Are ✅ `40000535:724`
SubNav: What We Stand For. Hero "Who We **Are**" + 2 paragraphs. "What We Stand For" (Light 1): 5 icon-badge cards (3 + 2): Radical transparency, Ego-free approach, Judgment over automation, Communication, Proactivity.

## 4. How We Sound ✅ `40000535:2003` (7443 tall)
SubNav: Voice & Tone · Writing Style · Words & Phrases We Use · Words & Phrases We Avoid · Messaging Principles · Key Brand Messages · Example Copy
- Tone of Voice (dark): **6 slider scales** (Formal↔Friendly, Careful↔Spontaneous, Traditional↔Progressive, Exclusive↔Accessible, Serious↔Playful/Humorous, Mainstream↔Edgy) on Light 1 card → animate knobs sliding to position on scroll.
- Writing Style: laptop mockup with app screen + **pagination dots 1–5** (carousel).
- Words We Use: green ✓ badge card, list items with green checks.
- Words We Avoid: coral ✕ badge card, red list.
- Messaging Principles (dark): chat-app mockup with lilac blob, script annotations "Be clear", "Be confident" (Mr Dafoe, coral/green), pagination 1–5 (carousel).
- Key Brand Messages + Example Copy: **placeholder copy** ("This is just a placeholder") + pagination 1–5.

## 5. How We Look ✅ `40000535:2357`
SubNav: Logo & Trademarks · Colors · Typography · Visual Style · Brand Applications
- Hero "How / We Look" + editorial collage of 4 images + 2 text blocks.
- Each section = overview teaser with orange CTA to the sub-page: Our Logo (dark, "Logo Guidelines"), Brand Colors (bento of color blocks + photos, "Brand Colors"), Typography (Light 1: specimen cards green/ink/coral — CTA now "Typography Guidelines"; Figma said "Logo Guidelines"), Visual Style (dark, "Elements Guidelines"), Brand Applications (phone mockup, "Brand Applications").

## 6. Our Logo ✅ `40000535:2521` (11232 tall — longest)
SubNav: Our Logo · The Deer & The Pencil · Wordmark · Icon · Minimum Size · Placement Guidelines · Dos and Don'ts
- Hero + "Download Logo Assets" mac popup.
- The Deer & The Pencil (dark): big icon on white card + 2 explanation columns.
- Wordmark: logo large, Clear Space diagram, Color Options (white bg / green bg), Wordmark in Use.
- Icon (Light 1): same structure for icon.
- Minimum Size (dark): digital vs print min sizes.
- Placement Guidelines: desktop browser mockup + mobile phone mockup.
- Dos and Don'ts (Light 1): Do's (3 good examples) + Don'ts grid (6 wrong examples with captions).

## 7. Brand Colors ✅ `40000535:885`
SubNav: Primary palette · Secondary palette · Neutrals · Color Rules. Swatch cards overlapped (Sea Glass/Hot Coral, Dusty Lilac/Marigold, Ink/White) with HEX/RGB/HSL/CMYK; Color Rules numbered list 1–5.

## 8. Typography ✅ `40000535:1022`
SubNav: Primary · Body · Accent · The Rule. Hero + "Download Fonts" popup + "Give it some personality." text. 3 specimen cards (DM Serif Display dark / Outfit Light 1 / Mr Dafoe white) each with big "Aa", alphabet+numbers, name, description, "Download Font" outline button. The Rule: photo collage + logo-construction image.

## 9. Visual Style ✅ `40000535:2940`
SubNav: Photography & Image Style · Iconography · Graphic Elements & Shapes
- Photography (dark): masonry grid of 9 photos.
- Iconography: row of ~17 icons.
- Graphic Elements (Light 1): Brush Blobs (5 colors), Line Art & Quote Mark, Accents (blurred color glows).
- ⚠️ Copy is placeholder text here.

## 10. Brand Applications ✅ `40000535:811`
SubNav: Put the brand to work. **Tabs**: Website · Social Media · Presentations & Pitch Decks · Print Media → each tab swaps the bento below. Website tab = 4 mockup images + paragraph.
- Tab contents = frames **Social Media** `40000575:727`, **Presentation & Pitch Decks** `40000575:777`, **Print Media** `40000575:877` (🟪 not marked final — build tabs, content may change).

## 11. The Good Stuff 🟪 `40000551:286` (not marked final)
Hero "The / Good Stuff". "What are you looking for?" + "Download All →" + search input + 3 dropdown filters (Category / Format / Use) + 8 asset cards (Logos 10 items, Colors 10, Typography 6, Icons 18, Custom visual expressions 20, Photography 55, Graphic Elements 24, Templates 76) each with image, count pill, desc, "View More →".

---

## ⚠️ Gaps / questions for Zoe
1. Placeholder copy: How We Sound (Key Brand Messages, Example Copy), Visual Style (all sections).
2. How We Look → Typography CTA said "Logo Guidelines" in Figma; the site now says "Typography Guidelines".
3. The Good Stuff, Menu, Brand-Applications tabs not marked final.
4. Asset files for downloads (logo pack, font pack) not received.
5. Search icon — behavior not designed.
6. No mobile designs exist → responsive layout is our call (sidebar collapses into top sticky chip-scroller on < 1024px).

## ⚠️ Asset export note
Figma MCP asset URLs (`figma.com/api/mcp/asset/...`) may be blocked on some networks. If download fails: in Figma Dev Mode select the image layer → Export (PNG/JPG 2x, SVG for logo/icons/antler) → save in `public/images/<page>/`. Never leave figma.com URLs in code.
