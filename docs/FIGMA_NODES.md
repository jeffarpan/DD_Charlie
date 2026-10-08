# Figma Node Map

File key: `4w2uK0rUmTkmIiyWptJpz1` · Section "Updated Design": `40000535:587`
Use with **Figma Desktop Dev Mode MCP** (see FIGMA_DEV_MODE_MCP.md): select the node in Figma Dev Mode (or paste its link) → `get_design_context` → then adapt to our tokens/components (never paste raw absolute-positioned output).

> ⚠️ Only frames Zoe marked with a **green square** are FINAL. Confirm status in PROGRESS.md before building. Ask Arpan if unsure.

## Pages (top-level frames, 1440 wide)
| Page | Node ID | Sections (node IDs) |
|---|---|---|
| **Final Homepage** | `40000595:303` | Navbar `40000595:306` · Hero `40000595:322` · Cards `40000595:448` (card frames `40000595:341`, `:449`, `:458`, `:467`) · "Guidelines / ways to use it" `40000605:438` · Footer `40000595:423` |
| Cards stacking states | `40000595:479` (2), `40000595:721` (3), `40000595:761` (4), `40000605:215` (5) | reference for sticky stacking animation |
| Homepage 3 (alt, not final) | `40000535:1622` | ignore unless asked |
| Homepage 4 (alt, not final) | `40000535:1781` | ignore unless asked |
| **Menu** (overlay) | `40000535:1817` | |
| What We're About | `40000535:588` | Hero `:591` · Who We Are `:618` · Why We Do It `:643` · Mission & Vision `:660` · Creative DNA `:687` · Footer `:717` |
| Who We Are | `40000535:724` | Hero `:727` · Deer & Pencil `:752` · Footer `:804` |
| How We Sound | `40000535:2003` | (inspect children) |
| How We Look | `40000535:2357` | (inspect children) |
| Our Logo | `40000535:2521` | (inspect children). NOTE: `40000535:1830` is a HIDDEN old Logo frame — ignore |
| **Colors** | `40000535:885` | Hero `:888` · Primary `:919` · Secondary `:938` · Neutrals `:955` · Color Rules `:973` · Footer `:1015` |
| **Typography** | `40000535:1022` | Hero `:1025` · Primary `:1055` · Body `:1117` · Accent `:1179` · Rule `:1241` · Footer `:1260` |
| Visual Style | `40000535:2940` | (inspect children) |
| Brand Applications | `40000535:811` | Hero `:814` · Icon `:857` · Footer `:878` |
| ↳ Social Media | `40000575:727` | |
| ↳ Presentation & Pitch Decks | `40000575:777` | |
| ↳ Print Media | `40000575:877` | |
| The Good Stuff | `40000551:286` | Hero `40000551:289` · Icon/grid `40000551:332` · Footer `40000551:353` |

(`:xxx` = prefix `40000535:` unless written in full.)

Reference screenshots: `docs/reference/homepage.png`, `colors.png`, `typography.png`.

---
## Copy file (Dev Mode) — Components only
Link: https://www.figma.com/design/4w2uK0rUmTkmIiyWptJpz1/Designer-League---Week-1--Copy-?m=dev
File key: `4w2uK0rUmTkmIiyWptJpz1` · Only page: **Components** (`1:2`). It does NOT contain the page designs — those are in the main file above.

| Component | Node ID | Notes |
|---|---|---|
| Color swatches | `1:43` Green, `1:47` Orange, `1:44` Purple, `1:48` Yellow, `1:41`–`1:46` Light 1–4, `1:49` Black, `1:50` White | same values as DESIGN_TOKENS.md |
| **Menu** (component set) | `108:205` | 5 variants: `108:204` Our Brand (hover What We're About), `108:206` How We Speak (hover How We Sound), `108:217` How We Look, `108:227` Resources (hover The Good Stuff), `40000461:89` Variant5 (default — all white) |
| Font-size toggle | `120:360` | variants Default `120:359` / Hover `120:361` (navbar "Aa" accessibility control) |
| Thumbnail | `40000535:523` | file cover — ignore |

### Menu behavior (from variants)
- Dark bg `#191516`, 4 big DM Serif links stacked right-aligned: What We're About / How We Sound / How We Look / The Good Stuff.
- Default: all white. **On hover of one link: it stays white, others dim to ~35% opacity**, and its sub-links appear on the left in small Outfit text:
  - What We're About → Brand Personality, Offbeat Optimists, Strikingly Relevant, Straight Up
  - How We Sound → Our Voice, Misuse, Language, Rewrites
  - How We Look → Logo & Trademarks, Colors, Typography
  - The Good Stuff → Assets, Marketing Model
- ⚠️ These sub-links are from the OLD sitemap. Final sitemap (SITEMAP.md) wins for routes; ask Zoe whether menu sub-links should be updated (e.g. How We Look should also list Visual Style, Brand Applications).
- Animation: dimming = opacity 0.3s; sub-links stagger in (y 12→0, 0.04s stagger); left column crossfades between groups.
