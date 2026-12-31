# Ctrl+S UI — MCP server (Free)

**Model Context Protocol stdio server** for the Ctrl+S UI clean dual-theme component library (Product & Editorial).
Zero npm dependencies · zero API keys · zero network calls · Node ≥ 18 · newline-delimited JSON-RPC 2.0 over stdio.

This is the **free** server: it exposes the 10-component catalogue, both themes' token tables, the full design rulebook, ready-to-paste snippets for the **5 Free components**, plus the v0.2 Design System Intelligence tools — `get_tokens` (tokens.css + W3C DTCG JSON), `recommend_design_system` (6 industry presets with anti-patterns) and `scaffold_design_system` (MASTER.md + page overrides). The other 5 components are **Pro** — they appear in the catalogue with `locked: true` and return a short note instead of source code.

> 한국어 요약: 무료 컴포넌트 5종의 스니펫과 토큰 표, 디자인 규칙서, `tokens.css`·DTCG 토큰, 업종별 추천 프리셋, `MASTER.md` 생성 도구를 stdio MCP로 불러 쓰는 무의존성 서버입니다. Pro 5종은 목록에만 보이고 항상 잠금 상태로 응답합니다. `node server.mjs`로 실행하고 `node test/smoke-free.mjs`로 검증합니다.

---

## Quick start

```bash
cd mcp-server
node server.mjs                 # speaks JSON-RPC 2.0 on stdin/stdout; logs on stderr
node test/smoke-free.mjs        # 15-assertion leak / gating smoke test → PASS
node init_design_system.mjs --list   # industry presets
node init_design_system.mjs acme-dash --industry fintech --page home,checkout
node server.mjs --version       # 0.2.0
node server.mjs --help          # usage
```

> **Multi-component React pages:** load `tokens.css` once globally (`get_tokens({ format: "css" })` or the bundled `mcp-server/tokens.css`), then pull each component with `get_component({ format: "react-tailwind", includeTokens: false })`. Single-component pastes can keep the default `includeTokens: true`.

No `npm install` is required (`"dependencies": {}`).

### Add to Claude Desktop / Claude Code / Cursor

Use an absolute path to `server.mjs` (the server reads `registry.json` and `../DESIGN_RULES.md` relative to itself).

**Claude Desktop** (`~/Library/Application Support/Claude/claude_desktop_config.json` on macOS, `%APPDATA%\Claude\claude_desktop_config.json` on Windows):

```json
{
  "mcpServers": {
    "ctrl-s-ui": {
      "command": "node",
      "args": ["/absolute/path/to/ctrl-s-ui/mcp-server/server.mjs"]
    }
  }
}
```

**Claude Code** (one-liner):

```bash
claude mcp add ctrl-s-ui -- node /absolute/path/to/ctrl-s-ui/mcp-server/server.mjs
```

**Cursor** (`.cursor/mcp.json` or Settings → MCP):

```json
{
  "mcpServers": {
    "ctrl-s-ui": { "command": "node", "args": ["/absolute/path/to/ctrl-s-ui/mcp-server/server.mjs"] }
  }
}
```

Keep `mcp-server/` and `DESIGN_RULES.md` in the same repo root — `get_design_rules` reads `../DESIGN_RULES.md` (fallback: `mcp-server/DESIGN_RULES.md` if you copy the folder elsewhere).

---

## Tools

### 1. `list_components`

| Argument | Type | Default | Notes |
|---|---|---|---|
| `tier` | `"all" \| "free" \| "pro"` | `"all"` | Filter by tier |
| `query` | string | `""` | Case-insensitive match over id, name, Korean name, category, tags |
| `theme` | `"swiss" \| "product"` | — | Optional: include both light and dark token tables for that theme |

Returns id, index, name, tier, locked, category, tags, description, interaction notes. **No snippet code.**

### 2. `get_component`

| Argument | Type | Default | Notes |
|---|---|---|---|
| `id` | enum (10 ids) | **required** | See catalogue below |
| `theme` | `"swiss" \| "product"` | `"product"` | Design voice (`product` = Clean Product UI / 프로덕트, default; `swiss` = Editorial Monotone / 에디토리얼) |
| `mode` | `"light" \| "dark"` | `"light"` | Color mode |
| `format` | `"html" \| "react-tailwind"` | `"html"` | `html` = self-contained markup + CSS + a small inline vanilla `<script>` (paste into an empty .html file → works in a browser); `react-tailwind` = TSX with Tailwind arbitrary values |
| `lang` | `"en" \| "ko"` | `"en"` | Sample copy language. The 5 Free components ship English demo copy by default (`html` / `reactTailwind`) and a Korean sample for `lang: "ko"` (`htmlKo` / `reactTailwindKo`). Pro components are locked in this free server and ship no snippets. Every snippet's header comment names its sample language |
| `includeTokens` | `boolean` | `true` | `react-tailwind` only. `true` (default) inlines the token block for zero-config pastes; `false` omits `const TOKENS` + `<style>{TOKENS}</style>` so the component reads the global `tokens.css` |

The snippet source contains four placeholders that the server resolves on the fly for the requested `theme`/`mode`:

- `{{TOKENS}}` → the full CSS custom-property block (`--cs-paper: #F2F4F7; …`). In the React snippet it sits inside `[data-cs-theme="…"][data-cs-mode="…"] { … }`, so the variables land on the component root instead of an invalid selector-less `<style>` block.
- `{{THEME_LABEL}}` → e.g. `product · light`
- `{{THEME}}` → `product` or `swiss` (goes into `data-cs-theme="…"` on the component root)
- `{{MODE}}` → `light` or `dark` (goes into `data-cs-mode="…"` on the component root)

So the same source renders in all four theme × mode combinations, and two themes can share one page without variable collisions. React snippets set `box-shadow` inline (`style={{ boxShadow: 'var(--cs-shadow)' }}`) because Tailwind CSS v3 reads `shadow-[var(--cs-shadow)]` as a shadow colour.

Example call:

```json
{ "name": "get_component", "arguments": { "id": "command-palette", "theme": "product", "mode": "light", "format": "html" } }
```

Response (text content is pretty-printed JSON, also mirrored in `structuredContent`):

```json
{
  "id": "command-palette",
  "name": "Command Palette",
  "tier": "free",
  "locked": false,
  "theme": { "id": "product", "name": "Clean Product UI", "tagline": "Soft layered neutrals…" },
  "mode": "light",
  "format": "html",
  "tokens": { "--cs-paper": "#F2F4F7", "--cs-surface": "#FFFFFF", "--cs-accent": "#3182F6", "--cs-cta-bg": "#2563EB", "…": "…" },
  "tokenCss": "[data-cs-theme=\"product\"][data-cs-mode=\"light\"] {\n  --cs-paper: #F2F4F7;\n  …\n}",
  "snippet": "<!-- Ctrl+S UI · 01 Command Palette · product · light -->\n<style>…</style>\n<div class=\"cs-scope\">…</div\n<script>…</script>",
  "interactions": ["⌘K / Ctrl+K toggles the modal", "…"],
  "accessibility": ["role=listbox with aria-activedescendant", "…"],
  "tasteNotes": "No icon soup. A quiet group label, the command name, and a tabular shortcut…",
  "notes": ["{{TOKENS}}, {{THEME_LABEL}}, {{THEME}} and {{MODE}} are already resolved…", "…"]
}
```

For a Pro component, `locked` is `true`, there is **no** `snippet` field, and `message` explains that the component belongs to the Pro pack. The free server has no unlock flag and ships no Pro snippets.

**Sample copy language:** the 5 Free snippets carry English demo strings by default; passing `lang: "ko"` returns the Korean sample (`htmlKo` / `reactTailwindKo`). The response includes `lang` and `sampleCopyLanguage`, and `notes` repeats which sample language the snippet uses. Swap the strings for your own copy.

### 2b. `get_tokens`

| Argument | Type | Default | Notes |
|---|---|---|---|
| `format` | `"css" \| "dtcg" \| "json"` | `"css"` | `css` = the `tokens.css` string (all 4 theme × mode blocks, `[data-cs-theme][data-cs-mode]` selectors, `:root` = product/light) · `dtcg` = W3C Design Tokens Community Group JSON (layers `primitive → semantic → component`, `$value` / `$type`, mode named in `$description`) · `json` = raw token tables |
| `theme` / `mode` | `"product" \| "swiss"` / `"light" \| "dark"` | — | Only for `format: "json"`: filter the raw table |

### 2c. `recommend_design_system`

6 original industry presets — `fintech`, `beauty-commerce`, `b2b-saas`, `portfolio-editorial`, `wellness-lifestyle`, `developer-tooling`. Each returns the recommended theme (`product` / `swiss`), palette accents, typography pair, key components from the catalogue and concrete **anti-patterns** (e.g. no purple AI gradients on money screens, no body text under 12px).

| Argument | Type | Notes |
|---|---|---|
| `industry` | preset id | One preset |
| `query` | string | Keyword match over id, name, Korean name and keywords |

Call it with neither argument to list all 6.

### 2d. `scaffold_design_system`

Returns the Markdown for `design-system/<project>/MASTER.md` plus optional `pages/<page>.md` overrides, the CLI command, and the never-overwrite rules (`init_design_system.mjs` refuses to overwrite an existing `MASTER.md` unless `--force` is passed).

| Argument | Type | Notes |
|---|---|---|
| `project` | string (required) | kebab-case, e.g. `acme-dashboard` |
| `industry` | preset id | Uses the preset's recommended theme |
| `theme` | `"product" \| "swiss"` | Optional override |
| `pages` | string[] | Page names → `pages/<page>.md` |

CLI equivalent: `node init_design_system.mjs <project> --industry <id> --theme <product|swiss> --page home,checkout [--out dir] [--force]` — also `--list`, `--print`, `--help`.

### 3. `get_design_rules`

Return the design rulebook (`../DESIGN_RULES.md`) as Markdown.

| Argument | Type | Default | Notes |
|---|---|---|---|
| `section` | `"all" \| "banned" \| "tokens" \| "craft" \| "motion" \| "copy" \| "checklist"` | `"all"` | Slices the matching `<!-- SECTION:x -->` block |

---

## Component catalogue (5 Free / 5 Pro)

| # | id | Name | Tier |
|---|---|---|---|
| 01 | `command-palette` | Command Palette | **Free** |
| 02 | `segmented-tabs` | Segmented Tabs with Sliding Indicator | **Free** |
| 03 | `billing-toggle` | Pricing / Billing Toggle | **Pro** |
| 04 | `toast-stack` | Toast + Undo Stack | **Free** |
| 05 | `kanban-card` | Pipeline / Kanban Mini-Card | **Pro** |
| 06 | `chat-bubbles` | Authentic Chat / Reply Bubbles *(curved SVG tails)* | **Pro** |
| 07 | `metric-sparkline` | Metric Strip + Minimal Bar Sparkline | **Free** |
| 08 | `confirm-sheet` | Bottom / Side Confirm Sheet | **Pro** |
| 09 | `smart-input` | Smart Input with Inline Validation | **Pro** |
| 10 | `skeleton-reveal` | Skeleton → Reveal Toggle Card | **Free** |

**Tier gating (free build):** `list_components` always shows all 10 with `locked` flags. `get_component` returns snippets for the 5 Free components only; Pro components always return `locked: true` with a short note. Pro snippets live in the Pro pack.

---

## Themes & tokens

Two voices, one skeleton. Every snippet only references `--cs-*` custom properties; the server inlines the requested theme's block.

| | `swiss` — Editorial Monotone (에디토리얼) | `product` — Clean Product UI (프로덕트) |
|---|---|---|
| Paper / surface (light) | `#F6F6F4` / `#FFFFFF` | `#F2F4F7` / `#FFFFFF` |
| Ink (light) | `#111111` | `#191F28` |
| Accent (light / dark) | `#2563EB` / `#6A96FF` | `#3182F6` / `#4C91FF` |
| CTA fill `--cs-cta-bg` (light / dark) | `#2563EB` / `#6A96FF` | `#2563EB` / `#4C91FF` |
| Radii | `0 / 2 / 4 px` | `10 / 12 / 16 px` |
| Line | `1px` hairline, `--cs-shadow: none` | `1px` hairline, `--cs-shadow: 0 1px 2px rgba(0,0,0,.04)` |
| Motion | `cubic-bezier(.2,.7,.2,1)` · 110/180/300 ms | `cubic-bezier(.22,1,.36,1)` · 140/260/420 ms |
| Dark paper / surface | `#0E0E0D` / `#151514` | `#0C0E12` / `#14171C` |

Full 37-token tables for light + dark live in `registry.json → tokens` and in `../DESIGN_RULES.md` §2. An automated contrast check measured every visible text element rendered in `preview/index.html` across all four theme × mode blocks: body, caption and status text meet the WCAG AA contrast ratio ≥ 4.5:1 (lowest measured 4.60:1, `--cs-ink-3` on `--cs-surface-2` in Editorial dark). This is a colour-contrast measurement only — it is not a claim that the preview or components fully conform to WCAG. **Accent / CTA note:** the brand point colour `--cs-accent` stays `#3182F6` in Clean Product UI light (white text on it is 3.71:1 — large text and UI components only, not AA for normal-size text). Small accent-coloured text uses `--cs-accent-text` (`#1D4ED8` in the two light blocks) and text-field borders use `--cs-field-border` (≥ 3.10:1 against the surface behind them, WCAG 1.4.11). Small white text that sits on a solid CTA fill uses `--cs-cta-bg` (`#2563EB` in product light, **5.17:1** with `#FFFFFF` — meets the WCAG AA contrast ratio); in the other theme × mode blocks `--cs-cta-bg` equals the accent and also meets it. These contrast figures come from an automated contrast check, not a full WCAG conformance audit. Fonts embedded in `preview/index.html` are modified subsets of Inter (→ family `Ctrl+S Sans`) and Pretendard (→ `Ctrl+S Sans KR`), renamed per SIL OFL 1.1 FAQ 2.6 — see `../FONT_LICENSE_OFL.txt`.

---

## `registry.json` schema (free build)

```text
{
  name, displayName, version, stage, license, tagline, taglineKo, description, descriptionKo,
  brand { wordmark, handle, status },
  tierPolicy { free: [5 ids], pro: [5 ids] },
  themes { swiss { name, nameKo, summary, summaryKo }, product { … } },
  tokens { swiss { light {--cs-*}, dark {…} }, product { light {…}, dark {…} } },
  tokensCss,
  tokensDtcg { primitive, semantic { product|swiss → light|dark }, component { product|swiss → light|dark } },
  industryPresets [ { id, name, nameKo, keywords[], theme, themeReason, themeReasonKo, accentName, accentNameKo,
                      palette { accent, accentDark, cta, paper, ink, positive, danger }, typography[], typographyKo[],
                      components[], antiPatterns[], antiPatternsKo[] } × 6 ],
  scales { spacing, type, motion },
  designRules { file: "../DESIGN_RULES.md", sections: ["banned","tokens","craft","motion","copy","checklist"] },
  components [ { id, index, name, nameKo, tier, category, tags[], description, descriptionKo,
                 interactions[], accessibility[], tasteNotes,
                 snippets { html, reactTailwind }   // Free 5 only
                 locked: true                       // Pro 5 only — no snippets
               } × 10 ]
}
```

---

## Protocol details

- Transport: **stdio**, one JSON object per line (no embedded newlines), UTF-8.
- Methods: `initialize`, `notifications/initialized`, `ping`, `tools/list`, `tools/call`, `resources/list` (→ `{resources: []}`), `prompts/list` (→ `{prompts: []}`).
- Protocol versions: negotiates `2025-06-18` (preferred), `2025-03-26`, `2024-11-05`; echoes the client's version when supported.
- Errors: `-32700` parse error, `-32601` unknown method, `-32602` unknown tool, `-32603` internal; tool-level validation failures are returned as `{ isError: true, content: [...] }` per MCP convention.
- Capabilities: `{ tools: { listChanged: false } }`. No sampling/roots/resources required.
- stdout is reserved for protocol frames; diagnostics go to stderr only.

## Test

```bash
node test/smoke-free.mjs
```

## Files

```text
mcp-server/
├── package.json          # name ctrl-s-ui-mcp, type module, bin ctrl-s-ui-mcp + ctrl-s-ui-init, zero deps
├── server.mjs            # stdio JSON-RPC 2.0 server (6 tools, Pro always locked)
├── design_system.mjs     # MASTER.md / page-override generator helpers
├── init_design_system.mjs# CLI: design-system/<project>/MASTER.md + pages/<page>.md (refuses overwrite without --force)
├── registry.json         # 5 Free components × 2 snippet formats + all 10 metadata + tokens + presets
├── tokens.css            # standalone tokens (4 theme × mode blocks, [data-cs-theme][data-cs-mode])
├── tokens.dtcg.json      # W3C DTCG JSON (primitive → semantic → component)
├── test/smoke-free.mjs   # 15-assertion leak / gating smoke test
└── README.md
```

License: MIT for the free-tier code and docs — see the repository-root `LICENSE`.
