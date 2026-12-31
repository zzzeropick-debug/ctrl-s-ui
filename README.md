# Ctrl+S UI

**Two voices, one skeleton — clean, copy-paste UI components and finished screens, with a free MCP server your AI coding agent can call.**

Ctrl+S UI is a small, opinionated UI component library built on one set of `--cs-*` design tokens. Switch `data-theme` and the same components move between two deliberately different voices; switch `data-mode` and they flip to dark. Every HTML snippet is self-contained (CSS + a tiny vanilla `<script>`, no dependencies) — paste it into an empty `.html` file and it runs.

> **This repository ships the free tier (v0.2.0):** **5 Free components** (HTML + React/Tailwind snippets, English and Korean sample copy), the **free MCP server** (6 tools, zero dependencies), the complete **design rulebook** (`DESIGN_RULES.md`), a **single-file offline preview** (`preview/index.html`) plus a **static web preview** (`preview-web/`), and the v0.2 **Design System Intelligence** kit — `tokens.css` + W3C DTCG token JSON, **6 industry presets with anti-patterns**, and a `MASTER.md` + page-override generator.
> The other 5 components are **Pro**, and the **Pro Blocks v0.2** finished screens are in design preview — see [Pro & Pro Blocks v0.2](#pro--pro-blocks-v02). **Pro is coming soon.**

---

## At a glance (v0.2.0)

| | |
|---|---|
| Version | `0.2.0` (free tier) |
| Components in the catalogue | **10** — **5 Free** · **5 Pro** |
| Free snippets | **20** — 5 components × 2 formats (`html`, `react-tailwind`) × 2 sample languages (English default, Korean via `lang: "ko"`) |
| Themes × modes | 2 themes — **Clean Product UI** (`product`) and **Editorial Monotone** (`swiss`) — × 2 modes (light, dark) = 4 token blocks |
| Design tokens | **37** `--cs-*` custom properties per theme × mode |
| Rulebook | `DESIGN_RULES.md` — **15 banned patterns (B01–B15)**, token tables, motion, copy tone, 10-box ship checklist (English + Korean) |
| MCP server | `ctrl-s-ui-mcp` `0.2.0` · Node ≥ 18 · zero dependencies · **6 tools** |
| Token artefacts | `tokens.css` (4 blocks) · `tokens.dtcg.json` (W3C DTCG, `primitive → semantic → component`) · `includeTokens: false` for React |
| Design System Intelligence | 6 industry presets + anti-patterns · `MASTER.md` + `pages/<page>.md` generator (never overwrites without `--force`) |
| Preview | `preview/index.html` offline single file · `preview-web/` static hosting build (index.html < 50 KB, hashed-by-version assets, font preload) |
| Licence | MIT for the free-tier code and docs · fonts under SIL OFL 1.1 |

---

## Repository layout

```text
.
├── README.md
├── DESIGN_RULES.md          design rulebook (English + Korean)
├── LICENSE                  MIT — free-tier code and docs (with scope)
├── FONT_LICENSE_OFL.txt     SIL OFL 1.1 notice for the embedded font subsets
├── preview/
│   └── index.html           single-file offline preview (fonts, tokens, snippets inline)
├── preview-web/             static hosting build (GitHub Pages ready)
│   ├── index.html           markup + links only (< 50 KB)
│   └── assets/              app.css · tokens.css · app.js · registry.json · fonts/*.woff2
├── mcp-server/
│   ├── server.mjs           stdio JSON-RPC 2.0 MCP server (zero dependencies, 6 tools)
│   ├── design_system.mjs    MASTER.md / page-override generator helpers
│   ├── init_design_system.mjs  CLI: design-system/<project>/MASTER.md + pages/<page>.md
│   ├── registry.json        10 components' metadata, tokens, 5 Free snippet sets, tokensCss, tokensDtcg, presets
│   ├── tokens.css           standalone tokens (2 themes × 2 modes)
│   ├── tokens.dtcg.json     W3C Design Tokens Community Group JSON (3 layers)
│   ├── package.json         ctrl-s-ui-mcp · type: module · bin · zero deps
│   ├── test/smoke-free.mjs  16-assertion leak / gating smoke test
│   └── README.md            MCP setup and tool reference
└── docs/
    ├── ctrls_ui_demo.mp4    15-second real-click demo
    └── screenshots/         4 preview screenshots
```

---

## The 5 free components

| # | Component | `id` | What it does |
|---|---|---|---|
| 01 | **Command Palette** | `command-palette` | Opens as a modal on ⌘K / Ctrl+K, filters live as you type, moves with ↑/↓, runs on Enter and returns focus on Esc. |
| 02 | **Segmented Tabs with Sliding Indicator** | `segmented-tabs` | The indicator is measured from the active tab's real offset and width — a 2 px underline in Editorial, a sliding pill in Product. ←/→ and Home/End work. |
| 04 | **Toast + Undo Stack** | `toast-stack` | Stacked bottom-right, capped at three. **Undo really rewrites the toast to the restored state.** |
| 07 | **Metric Strip + Minimal Bar Sparkline** | `metric-sparkline` | Three plain-language metrics over a 14-day bar sparkline; hover or focus a bar to scrub the readout. One accent bar. |
| 10 | **Skeleton → Reveal Toggle Card** | `skeleton-reveal` | Neutral shimmer for ~1.1 s, then the real content rises in. Skeleton dimensions match the final layout. |

**Pro components (not in this repository):** `billing-toggle` (03) · `kanban-card` (05) · `chat-bubbles` (06) · `confirm-sheet` (08) · `smart-input` (09).

---

## Quick start

### 1. Open the preview

Open `preview/index.html` — one file, offline, no server or build step. It opens in **Clean Product UI · light · English**; Editorial, dark and Korean (`한국어`) are one click away. In the free build the 5 Free components are live with working **Copy code**; Pro cards show the live demo only (no snippet is shipped).

- **State is remembered.** Theme, mode, language and view live in the URL (`?theme=swiss&mode=dark&lang=ko&view=guide`) and in `localStorage` (`cs-ui-prefs`): URL → saved → OS dark mode. A tiny inline boot script sets the theme before CSS paints, so there is no flash of the wrong theme.
- **`preview-web/`** is the same preview as static files for hosting (GitHub Pages / Vercel): `index.html` under 50 KB, versioned `assets/app.js`, `assets/tokens.css`, `assets/registry.json` and preloaded `assets/fonts/*.woff2`.
- **React without duplicate tokens.** On a React card, switch to `React` and untick *Inline tokens* to copy TSX without the inlined token block, then load `tokens.css` (Guide step 3 → **Copy tokens.css**) once globally. Default stays zero-config (`includeTokens: true`).
- **Guide → Industry presets.** Six original presets map an industry to a recommended theme, palette, type pair, key components and anti-patterns; one click previews that theme.

### 2. Run the free MCP server

Requirements: **Node 18 or newer**. No `npm install`, no API key, no network calls.

```bash
cd mcp-server
node server.mjs               # newline-delimited JSON-RPC 2.0 over stdio
node test/smoke-free.mjs      # 12-assertion smoke test → PASS
```

Keep `mcp-server/` and `DESIGN_RULES.md` in the same folder — the server reads the rulebook from `../DESIGN_RULES.md`.

**Claude Code**

```bash
claude mcp add ctrl-s-ui -- node /absolute/path/to/ctrl-s-ui/mcp-server/server.mjs
```

**Cursor** — `.cursor/mcp.json`

```json
{
  "mcpServers": {
    "ctrl-s-ui": { "command": "node", "args": ["/absolute/path/to/ctrl-s-ui/mcp-server/server.mjs"] }
  }
}
```

**Claude Desktop** — `~/Library/Application Support/Claude/claude_desktop_config.json` (macOS) or `%APPDATA%\Claude\claude_desktop_config.json` (Windows):

```json
{
  "mcpServers": {
    "ctrl-s-ui": { "command": "node", "args": ["/absolute/path/to/ctrl-s-ui/mcp-server/server.mjs"] }
  }
}
```

Full setup notes and tool reference: [`mcp-server/README.md`](./mcp-server/README.md).

### 3. What the server exposes

| Tool | Arguments | Returns |
|---|---|---|
| `list_components` | `tier?` (`all` · `free` · `pro`), `query?`, `theme?` (`product` · `swiss`) | The catalogue: id, name, tier, category, tags, description, interaction notes. No snippet code. |
| `get_component` | `id`, `theme?`, `mode?` (`light` · `dark`), `format?` (`html` · `react-tailwind`), `lang?` (`en` · `ko`, default `en`), `includeTokens?` (default `true`) | Metadata, the resolved `--cs-*` token block and a ready-to-paste snippet. Free components return the snippet; Pro components always come back `locked: true`. `includeTokens: false` (React only) omits the inlined token block for multi-component pages. |
| `get_tokens` | `format?` (`css` · `dtcg` · `json`), `theme?`, `mode?` | `css` = `tokens.css` (4 blocks) · `dtcg` = W3C DTCG JSON (`primitive → semantic → component`, `$value`/`$type`, mode in `$description`) · `json` = raw token table. |
| `recommend_design_system` | `industry?`, `query?` | Industry presets: recommended theme, palette, type pair, key components and anti-patterns (EN + KO). |
| `scaffold_design_system` | `project`, `industry?`, `theme?`, `pages?` | Markdown for `design-system/<project>/MASTER.md` + `pages/<page>.md`, the CLI command and the never-overwrite rules. |
| `get_design_rules` | `section?` (`all` · `banned` · `tokens` · `craft` · `motion` · `copy` · `checklist`) | The matching section of `DESIGN_RULES.md`. |

A good agent loop: `list_components({ tier: "free" })` → `get_design_rules({ section: "banned" })` and `tokens` → `recommend_design_system({ query: "your industry" })` → `get_component({ id: "command-palette", theme: "product", mode: "light", format: "react-tailwind" })` → paste, then check the 10-box `checklist`.

**React page with 2+ components:** `get_tokens({ format: "css" })` once (or `mcp-server/tokens.css`), then `get_component({ id, format: "react-tailwind", includeTokens: false })` for each component.

### 4. Generate a design system (`MASTER.md`)

```bash
cd mcp-server
node init_design_system.mjs acme-dash --industry fintech --page home,checkout
# → design-system/acme-dash/MASTER.md + design-system/acme-dash/pages/{home,checkout}.md
node init_design_system.mjs acme-dash --industry fintech   # refuses to overwrite MASTER.md (exit 2) unless --force
node init_design_system.mjs --list                          # 6 industry presets
```

---

## Design system in one glance

| | `swiss` — Editorial Monotone | `product` — Clean Product UI |
|---|---|---|
| Paper / surface (light) | `#F6F6F4` / `#FFFFFF` | `#F2F4F7` / `#FFFFFF` |
| Ink (light) | `#111111` | `#191F28` |
| Accent (light / dark) | `#2563EB` / `#6A96FF` | `#3182F6` / `#4C91FF` |
| CTA fill `--cs-cta-bg` (light / dark) | `#2563EB` / `#6A96FF` | `#2563EB` / `#4C91FF` |
| Radii | `0 / 2 / 4 px` | `10 / 12 / 16 px` |
| Elevation | none — 1 px hairline | `0 1px 2px rgba(0,0,0,.04)` |
| Motion | `cubic-bezier(.2,.7,.2,1)` · 110 / 180 / 300 ms | `cubic-bezier(.22,1,.36,1)` · 140 / 260 / 420 ms |
| Typography | Inter → Pretendard fallback · display 800 / −0.022em | same stack · display 770 / −0.02em |

- **Accent vs CTA fill.** `--cs-accent` (`#3182F6` in Clean Product UI light) is the point colour for indicators, focus rings and selection; white on it is 3.71:1 (large text and UI components only, not enough contrast for normal-size text). Small white text on a solid CTA fill uses `--cs-cta-bg` `#2563EB` — **5.17:1**, which meets the WCAG AA contrast ratio for normal text. The other three theme × mode blocks also meet it. Small accent-coloured text (links, active toggles) uses `--cs-accent-text` (`#1D4ED8` in the two light blocks) and text-field borders use `--cs-field-border` — at least **3.10:1** against the surface behind them (the 3:1 non-text contrast ratio of WCAG 1.4.11).
- **Automated contrast check (not a full WCAG audit).** Every visible text element rendered in `preview/index.html` was measured with an automated contrast script across all four theme × mode blocks (components and guide views, dialogs and toasts): body, caption and status text all meet the WCAG AA contrast ratio (≥ 4.5:1 for normal text, ≥ 3:1 for large text), **lowest measured 4.60:1** (`--cs-ink-3` on `--cs-surface-2`, Editorial dark). These are colour-contrast measurements only — they do not mean the preview or the components fully conform to WCAG. Full conformance also covers keyboard operation, semantics, focus order and screen-reader behaviour, and has not been certified here.
- **Fonts.** Modified subsets of Inter (family `Ctrl+S Sans`) and Pretendard (family `Ctrl+S Sans KR`) are embedded in `preview/index.html` only, renamed per SIL OFL 1.1 FAQ 2.6 — see `FONT_LICENSE_OFL.txt`. Copied snippets carry the CSS font stack, not the font files.

---

## Pro & Pro Blocks v0.2

**Pro is coming soon. Pricing, licensing and availability will be announced at launch.**

Pro will add the other 5 components (`billing-toggle`, `kanban-card`, `chat-bubbles`, `confirm-sheet`, `smart-input`) with HTML + React/Tailwind snippets for all 10, plus the finished screens below. Free-tier code and docs in this repository stay MIT; Pro will be released under its own commercial licence, announced at launch.

| | Free (this repository) | Pro (coming soon) |
|---|---|---|
| Components | 5 Free | All 10 — adds `billing-toggle`, `kanban-card`, `chat-bubbles`, `confirm-sheet`, `smart-input` |
| Snippets | HTML + React/Tailwind for the 5 Free · English default, Korean `lang: "ko"` | HTML + React/Tailwind for all 10 |
| MCP server | Free server: 6 tools (components, tokens, presets, MASTER.md), Pro components locked | Announced at launch |
| Finished screens | — | **Pro Blocks v0.2** (in design preview) |
| Licence | MIT for free-tier code and docs | Separate commercial licence — announced at launch |

### Pro Blocks v0.2 — in design preview (not packaged or sold yet)

The next Pro step is **finished screens** built from the same 10 components and tokens — not a bigger pile of parts.

- **Dashboard Block** — app-shell sidebar, KPI strip, a 7 / 30 / 90-day interactive revenue chart, recent-projects list, plan-usage meters, ⌘K quick jump, real CSV export, and loading / empty / error states.
- **Pricing & Checkout Block** — a monthly / yearly billing toggle with a tweened price, an 8-row Free vs Pro comparison, order summary, 5 inline-validated payment fields (card number with Luhn check), pay → processing → success receipt, and a failed-payment recovery state. No real payment gateway or network call: the checkout is labelled as a test, and its amounts are demo numbers. **The monthly / yearly switch on this screen is a demo interaction only — it does not describe an actual Pro plan or price.**
- **Both blocks** — 2 themes × 2 modes × 2 languages, 4 states each (8 state variants), mobile layout down to 390 px, keyboard and screen-reader states.

**Why it is a step up from the free tier:** the free tier is single components; the blocks show those same components composed into believable product screens you can paste in whole — all five Free components are reused inside the Dashboard Block.

**Roadmap (direction only — not a purchased benefit):** a sign-in / sign-up block, an AI chat block and a project-management block. No dates are promised.

The design preview was checked with **132 automated assertions** — 0 console errors, 0 external requests, 0 horizontal overflow at 1440 px and 390 px across 16 theme × mode × language × screen combinations.

---

## Licence

- **Free components, free MCP server and docs — MIT.** Applies to the 5 Free HTML and React/Tailwind snippets, `mcp-server/`, `preview/index.html`, `DESIGN_RULES.md` and this `README.md` — see [LICENSE](./LICENSE).
- **Not covered by MIT:** Pro components, Pro snippets and the Pro MCP server (a separate commercial licence; none of their source code is in this repository), the Ctrl+S UI name, wordmark and demo brand assets, and the bundled fonts.
- **Fonts:** the embedded Inter and Pretendard subsets are under the SIL Open Font License 1.1 — see `FONT_LICENSE_OFL.txt`.

---

## What's checked (v0.2.0 free build)

| Check | Result |
|---|---|
| Preview — headless Chromium on `preview/index.html`, offline | 184 / 184 pass (10-component preview · includes the automated contrast text + field-border measurement) |
| Free snippets opened alone in a blank page + Copy code equals MCP output | 44 / 44 pass |
| Free React/Tailwind snippets — real Tailwind CSS v3 build | 21 / 21 combos pass |
| Free React snippets — TSX syntax + React 18 mount | 17 / 17 pass |
| Free MCP server smoke test (`mcp-server/test/smoke-free.mjs`) | 16 / 16 pass — 0 Pro snippet bytes, Pro always locked |
| Free bundle audit — file inventory, Pro snippet leak check, Playwright | 41 / 41 pass · 0 Pro snippets |
| Re-review checks — axe-core 4.14.1 (8 screens: 4 theme × mode × Components/Guide), reduced-motion scroll paths (1440 px, 390 px), version consistency | 59 / 59 pass — 0 `label-content-name-mismatch`, 0 WCAG-tagged violations, both scroll paths instant under reduced motion |
| Review-patch regression (i18n channel name, initial EN HTML, overlay scroll lock, 4 snippet fixes, version, PNG) | 133 / 133 pass — 0 Hangul in the initial EN DOM, 0 WCAG-tagged axe violations (EN + KO), 0 legacy scroll-lock paths |
| v0.2 feature verification (`tools/verify_v020_features.py`) — overlay stack, URL/localStorage/OS dark mode + FOUC guard, tokens.css + includeTokens:false, web target, DTCG JSON, presets, MASTER.md CLI, c02.p1, axe on preview-web | 186 / 186 pass — 0 WCAG-tagged axe violations on preview-web (EN + KO, 16 screens) |
| Console errors / external requests / horizontal overflow (1440 px, 390 px) | 0 |
| Automated contrast check — every visible text node in the preview, 4 theme × mode blocks | meets the AA ratio (≥ 4.5:1 normal, ≥ 3:1 large) · lowest 4.60:1 · 0 failures — contrast measurement only, not a full WCAG conformance audit |
| Automated contrast check — text-field border (`--cs-field-border`, WCAG 1.4.11 3:1 ratio) | lowest 3.10:1 · 0 failures |
| Preview inputs at 390 px (iOS focus-zoom guard) | 16 px · 0 smaller |

---

## Good to know

- **Not an npm package or a Figma library.** Components are plain HTML/CSS + a small vanilla script, and TSX with Tailwind arbitrary values, driven by `--cs-*` CSS custom properties. You paste them into your codebase and own the code.
- **MCP is optional.** Everything is also copyable from `preview/index.html`.
- **Sample copy is labelled.** Free snippets ship English demo copy by default; pass `lang: "ko"` (or switch the preview to 한국어) for Korean sample copy. Names, emails, card numbers and amounts in the previews are demo data.
- **Works with any MCP client** that speaks stdio JSON-RPC 2.0 (protocol `2025-06-18`, also `2025-03-26` and `2024-11-05`).
- **Not affiliated** with any app or brand it may draw inspiration from.

*Ctrl+S UI · v0.2.0 free tier*
