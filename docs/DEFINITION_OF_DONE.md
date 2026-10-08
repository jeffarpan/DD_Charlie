# Definition of Done — the agent may stop ONLY when every box is checked

## Per page (all 11: Home, What We're About, Who We Are, How We Sound, How We Look, Our Logo, Brand Colors, Typography, Visual Style, Brand Applications (+3 tabs), The Good Stuff)
- [ ] Every section from PAGE_AUDIT.md exists, in Figma order
- [ ] All text copied exactly from Figma (spot-check 5 strings per page via Figma Desktop MCP)
- [ ] Every image/SVG in place, local file, correct crop (no figma.com URLs: `grep -r "figma.com" src` = empty)
- [ ] Side-by-side with docs/reference/<page>.png at 1440: layout, spacing, colors, fonts match (≤ ~8px drift)
- [ ] Animations from ANIMATION_SPEC.md §6 (+ ANIMATION_REFERENCE_ZOE.md for home) working, smooth, no jump on load
- [ ] Sticky sub-nav highlights the right section while scrolling; clicking scrolls there
- [ ] 375 / 768 / 1024 / 1440 / 1920: no horizontal overflow, nothing clipped, text readable, tap targets ≥ 44px
- [ ] prefers-reduced-motion: page fully usable and static
- [ ] Keyboard: tab order sane, visible focus, menu closes on Esc

## Global
- [ ] All routes from SITEMAP.md work; menu, homepage CTAs, How We Look CTAs, popups, Back to top all navigate correctly
- [ ] No 404s, no console errors/warnings on any page
- [ ] `npm run lint` and `npm run build` pass with 0 errors
- [ ] Lighthouse (mobile) on Home + 1 inner page: Performance ≥ 85, Accessibility ≥ 90, CLS < 0.05
- [ ] Audio toggle works on home; hidden elsewhere
- [ ] Meta: title/description per page, favicon (antler), OG image
- [ ] Pushed to GitHub `main`; Vercel production deploy is green and the live URL renders every page
- [ ] docs/PROGRESS.md: every page ✅, open questions listed for Zoe
