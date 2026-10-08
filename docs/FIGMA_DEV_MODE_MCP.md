# Figma → Code via Figma DESKTOP app (Dev Mode MCP)

We use the **local Figma Desktop Dev Mode MCP server**, NOT the remote/cloud Figma MCP.

## One-time setup
1. Open the **Figma desktop app** (latest version) → open file **Designer League – Week 1**.
2. Switch to **Dev Mode** (toggle top-right, or `Shift + D`).
3. In the right Inspect panel → **MCP server** section → **Enable desktop MCP server**
   (or Figma menu → Preferences → Enable Dev Mode MCP Server).
   It runs at `http://127.0.0.1:3845/mcp`.
4. Cursor reads `.cursor/mcp.json` (already in this repo). Check **Cursor Settings → MCP** → "Figma Desktop" shows green.
   - If not picked up, add the same JSON to `~/.cursor/mcp.json` and restart Cursor.

## How to use (per section)
1. In Figma Dev Mode, **select the frame/section** (node IDs in `docs/FIGMA_NODES.md`; or right-click → Copy link to selection).
2. In Cursor prompt: *"Use Figma Desktop MCP on my current selection"* — or paste the node link.
3. Tools Cursor should call, in order:
   - `get_design_context` (a.k.a. get_code) → reference code for the selection
   - `get_variable_defs` → tokens used (must match `docs/DESIGN_TOKENS.md`)
   - `get_screenshot` → visual check
   - `get_metadata` → only for big frames (structure first, then drill into child sections)
4. **Select one section at a time** (Hero, Primary, etc.), not a whole 5000px page — big selections = truncated output = hallucination.
5. Output is a REFERENCE: convert to our Tailwind tokens + components. No absolute positioning, no raw hex.

## Images / assets
- Desktop MCP serves image assets from `http://127.0.0.1:3845/assets/...` — **download them into `public/images/<page>/`** and reference locally. Never ship localhost URLs.
- For SVGs (logo, antler line art): in Dev Mode select layer → Export SVG → `public/svg/`.

## Troubleshooting
- Tools not visible → Figma desktop must be open with Dev Mode MCP enabled; restart Cursor.
- "No selection" → select a layer in Figma first, or pass the node link.
- Needs a Dev/Full seat on a paid Figma plan for Dev Mode.
