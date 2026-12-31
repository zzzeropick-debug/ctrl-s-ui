#!/usr/bin/env node
/**
 * Ctrl+S UI — Free MCP stdio server (5 Free / 5 Pro)
 *
 * The free build ships snippets for the 5 Free components only. Pro components are
 * always locked and return a short note instead of source code.
 *
 * A zero-dependency Model Context Protocol server that speaks newline-delimited
 * JSON-RPC 2.0 over stdio. No API keys, no network calls, no npm install.
 *
 * Tools (v0.2):
 *   - list_components          : browse the 10-component catalogue (5 Free / 5 Pro)
 *   - get_component            : fetch metadata + resolved snippet (HTML or React-Tailwind; includeTokens:false for TSX)
 *   - get_design_rules         : read the design rulebook (or one section of it)
 *   - get_tokens               : tokens.css / W3C DTCG JSON / raw token table (all 4 theme × mode blocks)
 *   - recommend_design_system  : industry presets — recommended theme, palette, type pair, components, anti-patterns
 *   - scaffold_design_system   : MASTER.md + pages/<page>.md templates for design-system/<project>/
 *
 * Run:      node server.mjs
 * Smoke:    node test/smoke-free.mjs
 */

import { createInterface } from "node:readline";
import { readFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { recommendDesignSystem, buildMasterMd, buildPageMd, isValidProject, isValidPage } from "./design_system.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SERVER_NAME = "ctrl-s-ui-mcp";
const SUPPORTED_PROTOCOLS = ["2025-06-18", "2025-03-26", "2024-11-05"];

function loadJson(relPath) {
  return JSON.parse(readFileSync(path.join(__dirname, relPath), "utf8"));
}

// package.json is the single source of truth for the server version.
let SERVER_VERSION;
try {
  SERVER_VERSION = loadJson("package.json").version;
  if (typeof SERVER_VERSION !== "string" || !SERVER_VERSION) throw new Error("missing version field");
} catch (err) {
  process.stderr.write(`[ctrl-s-ui-mcp] Failed to read the version from package.json: ${err.message}\n`);
  process.exit(1);
}

let registry;
try {
  registry = loadJson("registry.json");
} catch (err) {
  process.stderr.write(`[ctrl-s-ui-mcp] Failed to load registry.json: ${err.message}\n`);
  process.exit(1);
}

const COMPONENTS = registry.components;
const COMPONENT_IDS = COMPONENTS.map((c) => c.id);
const THEMES = Object.keys(registry.tokens);
const MODES = ["light", "dark"];

/* ------------------------------------------------------------------ */
/* Token + snippet helpers                                             */
/* ------------------------------------------------------------------ */

export function getTokens(theme, mode) {
  const block = registry.tokens[theme]?.[mode];
  if (!block) {
    const valid = THEMES.flatMap((t) => MODES.map((m) => `${t}/${m}`)).join(", ");
    throw new Error(`Unknown theme/mode "${theme}/${mode}". Valid: ${valid}`);
  }
  return block;
}

export function tokenCssLines(theme, mode) {
  return Object.entries(getTokens(theme, mode))
    .map(([name, value]) => `  ${name}: ${value};`)
    .join("\n");
}

export function resolveSnippet(raw, theme, mode) {
  return raw
    .replaceAll("{{TOKENS}}", tokenCssLines(theme, mode))
    .replaceAll("{{THEME_LABEL}}", `${theme} · ${mode}`)
    .replaceAll("{{THEME}}", theme)
    .replaceAll("{{MODE}}", mode);
}

/** Remove the inlined token block from a React-Tailwind snippet (includeTokens:false).
 *  The tokens then come from the global tokens.css (get_tokens({ format: "css" })). */
export function stripReactTokens(raw) {
  let out = String(raw);
  out = out.replace(/\n?const TOKENS = `[\s\S]*?`;\n+/, "\n");
  out = out.replace(/[ \t]*<style>\{TOKENS\}<\/style>\r?\n?/g, "");
  const note = '// Tokens omitted (includeTokens: false). Load tokens.css once globally — MCP get_tokens({ format: "css" }) or Copy tokens.css in the preview Guide.';
  const lines = out.split("\n");
  let head = 0;
  while (head < lines.length && /^\/\//.test(lines[head])) head++;
  lines.splice(head, 0, note);
  return lines.join("\n");
}

/* ------------------------------------------------------------------ */
/* Design rules                                                        */
/* ------------------------------------------------------------------ */

const RULES_PATH = path.resolve(__dirname, registry.designRules?.file ?? "../DESIGN_RULES.md");
const RULES_FALLBACK = path.join(__dirname, "DESIGN_RULES.md");

function loadDesignRules() {
  const file = existsSync(RULES_PATH) ? RULES_PATH : RULES_FALLBACK;
  if (!existsSync(file)) return null;
  return readFileSync(file, "utf8");
}

export function getDesignRules(section = "all") {
  const md = loadDesignRules();
  if (!md) {
    return {
      isError: true,
      text: "DESIGN_RULES.md was not found next to the server (looked for ../DESIGN_RULES.md). Reinstall the mcp-server folder together with DESIGN_RULES.md.",
    };
  }
  const sections = registry.designRules.sections;
  if (section === "all" || !section) {
    return { isError: false, text: md };
  }
  if (!sections.includes(section)) {
    return {
      isError: true,
      text: `Unknown section "${section}". Valid sections: all, ${sections.join(", ")}`,
    };
  }
  const re = new RegExp(`<!--\\s*SECTION:\\s*${section}\\s*-->([\\s\\S]*?)<!--\\s*/\\s*SECTION:\\s*${section}\\s*-->`);
  const match = md.match(re);
  if (!match) {
    return { isError: true, text: `Section "${section}" is marked in the section list but missing in DESIGN_RULES.md.` };
  }
  const header = `# Ctrl+S UI — Design Rules · section: ${section}\n\n`;
  return { isError: false, text: header + match[1].trim() + "\n" };
}

/* ------------------------------------------------------------------ */
/* Tool implementations                                                */
/* ------------------------------------------------------------------ */

function summarize(c, { locked }) {
  return {
    id: c.id,
    index: c.index,
    name: c.name,
    nameKo: c.nameKo,
    tier: c.tier,
    locked,
    category: c.category,
    tags: c.tags,
    description: c.description,
    descriptionKo: c.descriptionKo,
    interactions: c.interactions,
  };
}

function toolListComponents(args = {}) {
  const tier = args.tier ?? "all";
  const query = (args.query ?? "").trim().toLowerCase();
  if (!["all", "free", "pro"].includes(tier)) {
    return { isError: true, text: `Invalid tier "${tier}". Use "all", "free" or "pro".` };
  }
  if (args.theme !== undefined && !THEMES.includes(args.theme)) {
    return { isError: true, text: `Invalid theme "${args.theme}". Use one of: ${THEMES.join(", ")}` };
  }

  let list = COMPONENTS;
  if (tier !== "all") list = list.filter((c) => c.tier === tier);
  if (query) {
    list = list.filter((c) =>
      [c.id, c.name, c.nameKo, c.category, ...(c.tags ?? [])]
        .join(" ")
        .toLowerCase()
        .includes(query)
    );
  }

  const payload = {
    kit: registry.displayName,
    version: registry.version,
    stage: registry.stage,
    themeRequested: args.theme ?? null,
    count: list.length,
    tierSplit: { free: registry.tierPolicy.free, pro: registry.tierPolicy.pro },
    components: list.map((c) => summarize(c, { locked: c.tier === "pro" })),
    next: "Call get_component({ id, theme, mode, format, lang }) for metadata + a ready-to-paste snippet. Free components return snippets directly (English sample copy by default, lang:\"ko\" for Korean). Pro components are locked in the Free server and return a short note instead of source code.",
  };
  if (args.theme) {
    payload.tokensPreview = {
      theme: registry.themes[args.theme].name,
      light: registry.tokens[args.theme].light,
      dark: registry.tokens[args.theme].dark,
    };
  }
  return { isError: false, text: JSON.stringify(payload, null, 2), structured: payload };
}

function toolGetComponent(args = {}) {
  const id = args.id ?? args.component_id ?? args.componentId;
  if (!id) {
    return { isError: true, text: `Missing "id". Valid ids: ${COMPONENT_IDS.join(", ")}` };
  }
  const comp = COMPONENTS.find((c) => c.id === id);
  if (!comp) {
    return { isError: true, text: `Unknown component "${id}". Valid ids: ${COMPONENT_IDS.join(", ")}` };
  }

  const theme = args.theme ?? "product";
  const mode = args.mode ?? "light";
  if (!THEMES.includes(theme)) {
    return { isError: true, text: `Invalid theme "${theme}". Use one of: ${THEMES.join(", ")}` };
  }
  if (!MODES.includes(mode)) {
    return { isError: true, text: `Invalid mode "${mode}". Use "light" or "dark".` };
  }
  const format = args.format ?? "html";
  if (!["html", "react-tailwind", "reactTailwind"].includes(format)) {
    return { isError: true, text: `Invalid format "${format}". Use "html" or "react-tailwind".` };
  }
  const fmtKey = format === "html" ? "html" : "reactTailwind";
  const lang = args.lang ?? "en";
  if (!["en", "ko"].includes(lang)) {
    return { isError: true, text: `Invalid lang "${lang}". Use "en" or "ko".` };
  }
  const locked = comp.tier === "pro" || comp.locked === true;
  const includeTokens = !(args.includeTokens === false || args.include_tokens === false);

  const meta = {
    id: comp.id,
    index: comp.index,
    name: comp.name,
    nameKo: comp.nameKo,
    tier: comp.tier,
    category: comp.category,
    tags: comp.tags,
    description: comp.description,
    descriptionKo: comp.descriptionKo,
    interactions: comp.interactions,
    accessibility: comp.accessibility,
    tasteNotes: comp.tasteNotes,
  };

  if (locked) {
    const payload = {
      ...meta,
      locked: true,
      message:
        "This is a Pro-tier component. The Free MCP server ships snippets only for the 5 Free components " +
        "(command-palette, segmented-tabs, toast-stack, metric-sparkline, skeleton-reveal). " +
        "Pro components (billing-toggle, kanban-card, chat-bubbles, confirm-sheet, smart-input) " +
        "are part of the Pro pack — their snippets are not included in this free build.",
      theme: { id: theme, name: registry.themes[theme].name },
      mode,
      node: "Call get_design_rules({ section: 'checklist' }) to see the craft checklist this component satisfies.",
    };
    return { isError: false, text: JSON.stringify(payload, null, 2), structured: payload };
  }

  const snippetKey = lang === "ko" && comp.snippets?.[`${fmtKey}Ko`] ? `${fmtKey}Ko` : fmtKey;
  const raw = comp.snippets?.[snippetKey];
  if (!raw) {
    return { isError: true, text: `No ${snippetKey} snippet stored for "${id}".` };
  }
  const sampleLang = snippetKey.endsWith("Ko") || comp.tier !== "free" ? "ko" : "en";
  const tokens = getTokens(theme, mode);
  const isReact = fmtKey !== "html";
  const tokensIncluded = isReact ? includeTokens : true; // HTML snippets are self-contained (tokens live inside .cs-scope)
  const snippetSource = isReact && includeTokens === false ? stripReactTokens(raw) : raw;
  const payload = {
    ...meta,
    locked: false,
    theme: { id: theme, name: registry.themes[theme].name, tagline: registry.themes[theme].summary },
    mode,
    lang,
    sampleCopyLanguage: sampleLang,
    format: fmtKey === "html" ? "html" : "react-tailwind",
    includeTokens: tokensIncluded,
    tokens,
    tokenCss: `[data-cs-theme="${theme}"][data-cs-mode="${mode}"] {\n${tokenCssLines(theme, mode)}\n}`,
    snippet: resolveSnippet(snippetSource, theme, mode),
    notes: [
      "{{TOKENS}}, {{THEME_LABEL}}, {{THEME}} and {{MODE}} are already resolved in the snippet above.",
      "Sample copy language: " + (sampleLang === "en"
        ? "English demo strings (the default for the Free components; pass lang:\"ko\" for the Korean sample). Swap the strings for your own copy."
        : "Korean demo strings. Swap the strings for your own copy."),
      "The HTML snippet is self-contained markup + CSS + a small vanilla <script> (no external dependencies): paste it into an empty .html file and open it in a browser. The React snippet is the React/Tailwind equivalent: its token CSS is scoped to [data-cs-theme=\"…\"][data-cs-mode=\"…\"] and its root element carries the same data attributes, so several themes can sit on one page without collisions. Shadows are set inline (style={{ boxShadow: 'var(--cs-shadow)' }}) because Tailwind v3 reads shadow-[var(--cs-shadow)] as a shadow colour.",
      tokensIncluded
        ? "Zero-config mode (includeTokens: true, default): the React snippet inlines its token block, so it works pasted on its own. Using 2+ components on one page? Load tokens.css once globally (get_tokens({ format: \"css\" })) and call get_component with includeTokens:false to get the TSX without the duplicate token block."
        : "Tokens omitted (includeTokens: false): load tokens.css once globally — get_tokens({ format: \"css\" }) — then every React component on the page reads the same --cs-* variables via [data-cs-theme][data-cs-mode].",
      "Before shipping, run get_design_rules({ section: 'checklist' }) and verify all 10 boxes.",
    ],
  };
  return { isError: false, text: JSON.stringify(payload, null, 2), structured: payload };
}

function toolGetTokens(args = {}) {
  const format = String(args.format ?? "css").toLowerCase();
  if (!["css", "dtcg", "json"].includes(format)) {
    return { isError: true, text: `Invalid format "${args.format}". Use "css" (tokens.css), "dtcg" (W3C DTCG JSON) or "json" (raw token table).` };
  }
  if (format === "css") {
    if (!registry.tokensCss) return { isError: true, text: "registry.json has no tokensCss field — rebuild with tools/build_registry.py." };
    const payload = {
      format: "css",
      file: "tokens.css",
      selectors: '[data-cs-theme="product"|"swiss"][data-cs-mode="light"|"dark"] (:root = product/light)',
      blocks: THEMES.length * MODES.length,
      tokensPerBlock: Object.keys(registry.tokens.product.light).length,
      usage: "Save as tokens.css and import it once in your app (e.g. import \"./tokens.css\"). Then call get_component with format:\"react-tailwind\", includeTokens:false.",
      css: registry.tokensCss,
    };
    return { isError: false, text: JSON.stringify(payload, null, 2), structured: payload };
  }
  if (format === "dtcg") {
    if (!registry.tokensDtcg) return { isError: true, text: "registry.json has no tokensDtcg field — rebuild with tools/build_registry.py." };
    const payload = {
      format: "dtcg",
      file: "tokens.dtcg.json",
      specification: "W3C Design Tokens Community Group (DTCG) — $value / $type, layers primitive → semantic → component",
      tokensDtcg: registry.tokensDtcg,
    };
    return { isError: false, text: JSON.stringify(payload, null, 2), structured: payload };
  }
  const theme = args.theme;
  const mode = args.mode;
  if (theme !== undefined && !THEMES.includes(theme)) return { isError: true, text: `Invalid theme "${theme}". Use one of: ${THEMES.join(", ")}` };
  if (mode !== undefined && !MODES.includes(mode)) return { isError: true, text: `Invalid mode "${mode}". Use "light" or "dark".` };
  const payload = {
    format: "json",
    themes: theme ? [theme] : THEMES,
    modes: mode ? [mode] : MODES,
    tokens: Object.fromEntries((theme ? [theme] : THEMES).map((th) => [th, Object.fromEntries((mode ? [mode] : MODES).map((md) => [md, registry.tokens[th][md]]))])),
  };
  return { isError: false, text: JSON.stringify(payload, null, 2), structured: payload };
}

function toolRecommendDesignSystem(args = {}) {
  const out = recommendDesignSystem(registry, args);
  if (out.isError) return { isError: true, text: out.text };
  const payload = {
    ...out.payload,
    next: "Pick a preset, then call get_tokens({ format: \"css\" }) once + get_component({ id, theme, includeTokens: false }), or scaffold_design_system to write design-system/<project>/MASTER.md.",
  };
  return { isError: false, text: JSON.stringify(payload, null, 2), structured: payload };
}

function toolScaffoldDesignSystem(args = {}) {
  const project = args.project ?? args.name;
  if (!isValidProject(project)) {
    return { isError: true, text: `Missing or invalid "project". Use lowercase letters, digits and hyphens (max 48 chars), e.g. "acme-dashboard".` };
  }
  const industry = args.industry ?? null;
  if (industry && !(registry.industryPresets ?? []).some((p) => p.id === industry)) {
    return { isError: true, text: `Unknown industry "${industry}". Valid: ${(registry.industryPresets ?? []).map((p) => p.id).join(", ")}` };
  }
  const theme = args.theme ?? (registry.industryPresets ?? []).find((p) => p.id === industry)?.theme ?? "product";
  if (!THEMES.includes(theme)) return { isError: true, text: `Invalid theme "${theme}". Use one of: ${THEMES.join(", ")}` };
  const pagesArg = args.pages ?? args.page ?? [];
  const pages = (Array.isArray(pagesArg) ? pagesArg : String(pagesArg).split(",")).map((s) => String(s).trim()).filter(Boolean);
  const bad = pages.filter((p) => !isValidPage(p));
  if (bad.length) return { isError: true, text: `Invalid page name(s): ${bad.join(", ")}. Use lowercase letters, digits and hyphens.` };
  const masterMd = buildMasterMd({ registry, project, industry, theme });
  const pageFiles = Object.fromEntries(pages.map((pg) => [`design-system/${project}/pages/${pg}.md`, buildPageMd({ registry, project, industry, theme, page: pg })]));
  const cli = `node mcp-server/init_design_system.mjs ${project}${industry ? ` --industry ${industry}` : ""} --theme ${theme}${pages.length ? ` --page ${pages.join(",")}` : ""}`;
  const payload = {
    project,
    industry,
    theme,
    files: { [`design-system/${project}/MASTER.md`]: masterMd, ...pageFiles },
    cliCommand: cli,
    rules: [
      "Write MASTER.md only if design-system/<project>/MASTER.md does not exist yet.",
      "Never overwrite an existing MASTER.md unless the user explicitly approves it (the CLI refuses without --force and exits 2).",
      "Page files are diffs against MASTER.md — list only what changes on that page.",
    ],
  };
  return { isError: false, text: JSON.stringify(payload, null, 2), structured: payload };
}

function toolGetDesignRules(args = {}) {
  const section = args.section ?? "all";
  const out = getDesignRules(section);
  if (out.isError) return { isError: true, text: out.text };
  return { isError: false, text: out.text };
}

const TOOLS = [
  {
    name: "list_components",
    description:
      "List the Ctrl+S UI component catalogue (10 components, 5 Free / 5 Pro) with tier, category, tags and interaction notes. Optional filters: tier, query, theme token preview.",
    inputSchema: {
      type: "object",
      properties: {
        tier: { type: "string", enum: ["all", "free", "pro"], default: "all", description: "Filter by tier." },
        query: { type: "string", description: "Case-insensitive filter over id, name, Korean name, category and tags." },
        theme: { type: "string", enum: ["swiss", "product"], description: "Optional: include both light and dark token tables for this theme." },
      },
      additionalProperties: false,
    },
  },
  {
    name: "get_component",
    description:
      "Get one Ctrl+S UI component: metadata, theme tokens, and a ready-to-paste snippet (format: html or react-tailwind) with tokens resolved for the chosen theme + mode. Free components return English sample copy by default (lang: \"ko\" for Korean). Pro components are always locked in this Free server and return a short note instead of a snippet. React multi-component pages: load tokens.css once globally via get_tokens({ format: \"css\" }) and pass includeTokens:false to get clean TSX without the inlined token block (default includeTokens:true keeps zero-config snippets).",
    inputSchema: {
      type: "object",
      properties: {
        id: { type: "string", enum: COMPONENT_IDS, description: "Component id from list_components." },
        theme: { type: "string", enum: THEMES, default: "product", description: "product = Clean Product UI (default); swiss = Editorial Monotone (에디토리얼)." },
        mode: { type: "string", enum: MODES, default: "light" },
        format: { type: "string", enum: ["html", "react-tailwind"], default: "html" },
        lang: { type: "string", enum: ["en", "ko"], default: "en", description: "Sample copy language. The 5 Free components ship English demo copy by default and a Korean sample for lang=ko; Pro components ship Korean demo copy." },
        includeTokens: { type: "boolean", default: true, description: "React-Tailwind only. true (default) = the snippet inlines its token block (zero-config). false = omit the token block and rely on the global tokens.css from get_tokens({ format: \"css\" })." },
      },
      required: ["id"],
      additionalProperties: false,
    },
  },
  {
    name: "get_tokens",
    description:
      "Get the Ctrl+S UI design tokens. format \"css\" returns tokens.css (all 4 theme × mode blocks, [data-cs-theme][data-cs-mode] selectors, load once globally); \"dtcg\" returns the W3C DTCG JSON (primitive → semantic → component, $value/$type, mode named in $description); \"json\" returns the raw token tables (optional theme/mode filter).",
    inputSchema: {
      type: "object",
      properties: {
        format: { type: "string", enum: ["css", "dtcg", "json"], default: "css", description: "css = tokens.css string · dtcg = W3C DTCG JSON object · json = raw token tables." },
        theme: { type: "string", enum: THEMES, description: "Only for format \"json\": filter to one theme." },
        mode: { type: "string", enum: MODES, description: "Only for format \"json\": filter to one mode." },
      },
      additionalProperties: false,
    },
  },
  {
    name: "recommend_design_system",
    description:
      "Recommend a Ctrl+S UI design system for an industry: recommended theme (product / swiss), palette accents, typography pair, key components and concrete anti-patterns. Pass industry (preset id) for one preset, query to keyword-match, or neither to list all presets.",
    inputSchema: {
      type: "object",
      properties: {
        industry: { type: "string", enum: (registry.industryPresets ?? []).map((p) => p.id), description: "Industry preset id." },
        query: { type: "string", description: "Keyword filter over id, name, Korean name and keywords (e.g. \"fintech\", \"뷰티\", \"docs\")." },
      },
      additionalProperties: false,
    },
  },
  {
    name: "scaffold_design_system",
    description:
      "Return the Markdown for design-system/<project>/MASTER.md plus optional pages/<page>.md override files, generated from the recommended theme/industry preset, together with the CLI command (init_design_system.mjs). Existing MASTER.md files must never be overwritten without explicit user approval (the CLI refuses without --force).",
    inputSchema: {
      type: "object",
      properties: {
        project: { type: "string", description: "kebab-case project name, e.g. \"acme-dashboard\"." },
        industry: { type: "string", enum: (registry.industryPresets ?? []).map((p) => p.id), description: "Optional industry preset id (sets the recommended theme)." },
        theme: { type: "string", enum: THEMES, description: "Optional theme override (default: the preset's recommended theme, else product)." },
        pages: { type: "array", items: { type: "string" }, description: "Optional page names to generate pages/<page>.md overrides for." },
      },
      required: ["project"],
      additionalProperties: false,
    },
  },
  {
    name: "get_design_rules",
    description:
      "Read the Ctrl+S UI design rulebook (Markdown). Sections: banned (banned patterns), tokens (token tables), craft (component craft checklist), motion, copy, checklist (ship checklist) — or all.",
    inputSchema: {
      type: "object",
      properties: {
        section: {
          type: "string",
          enum: ["all", ...(registry.designRules?.sections ?? [])],
          default: "all",
          description: "Which part of DESIGN_RULES.md to return.",
        },
      },
      additionalProperties: false,
    },
  },
];

/* ------------------------------------------------------------------ */
/* JSON-RPC plumbing                                                   */
/* ------------------------------------------------------------------ */

const SERVER_INSTRUCTIONS = [
  "Ctrl+S UI is a clean dual-theme component library with two themes: 'product' (Clean Product UI — 프로덕트, the default: 10–16px radii, soft 0 1px 2px rgba(0,0,0,.04) elevation, cubic-bezier(.22,1,.36,1) motion, #3182F6 accent in light mode) and 'swiss' (Editorial Monotone — 에디토리얼: 1px hairlines, 0–4px radii, zero shadows, one #2563EB accent).",
  "Workflow: call list_components → get_design_rules(section='banned' | 'tokens' | 'checklist') → get_component for the snippet. For a multi-component React page, load get_tokens({ format: 'css' }) once globally and call get_component({ format: 'react-tailwind', includeTokens: false }) for each component; single-component pastes keep the default includeTokens:true. Never introduce purple/indigo gradients, neon glow, nested rounded cards, fake SaaS badges, sparkle decorations or triangle chat tails.",
  "Design System Intelligence (v0.2): recommend_design_system({ industry | query }) returns an industry preset (recommended theme, palette, type pair, key components, anti-patterns); get_tokens({ format: 'dtcg' }) returns the W3C DTCG token JSON (primitive → semantic → component); scaffold_design_system({ project, industry, pages }) returns design-system/<project>/MASTER.md + pages/<page>.md templates — never overwrite an existing MASTER.md without explicit approval (the CLI init_design_system.mjs refuses without --force).",
].join(" ");

function send(msg) {
  process.stdout.write(JSON.stringify(msg) + "\n");
}

function reply(id, result) {
  send({ jsonrpc: "2.0", id, result });
}

function replyError(id, code, message, data) {
  const error = { code, message };
  if (data !== undefined) error.data = data;
  send({ jsonrpc: "2.0", id, error });
}

function handleToolCall(params = {}) {
  const name = params.name;
  const args = params.arguments ?? {};
  let out;
  switch (name) {
    case "list_components":
      out = toolListComponents(args);
      break;
    case "get_component":
      out = toolGetComponent(args);
      break;
    case "get_design_rules":
      out = toolGetDesignRules(args);
      break;
    case "get_tokens":
      out = toolGetTokens(args);
      break;
    case "recommend_design_system":
      out = toolRecommendDesignSystem(args);
      break;
    case "scaffold_design_system":
      out = toolScaffoldDesignSystem(args);
      break;
    default:
      return { rpcError: { code: -32602, message: `Unknown tool "${name}". Available: ${TOOLS.map((t) => t.name).join(", ")}` } };
  }
  const result = {
    content: [{ type: "text", text: out.text }],
    isError: out.isError === true,
  };
  if (out.structured && !out.isError) result.structuredContent = out.structured;
  return { result };
}

function handleMessage(msg) {
  if (msg === null || typeof msg !== "object" || msg.jsonrpc !== "2.0" || typeof msg.method !== "string") {
    if (msg && typeof msg === "object" && "id" in msg) {
      replyError(msg.id ?? null, -32600, "Invalid Request");
    }
    return;
  }
  const { id, method, params } = msg;
  const isNotification = id === undefined || id === null;

  try {
    switch (method) {
      case "initialize": {
        const requested = params?.protocolVersion;
        const protocolVersion = SUPPORTED_PROTOCOLS.includes(requested) ? requested : SUPPORTED_PROTOCOLS[0];
        if (isNotification) return;
        reply(id, {
          protocolVersion,
          capabilities: { tools: { listChanged: false } },
          serverInfo: { name: SERVER_NAME, title: "Ctrl+S UI", version: SERVER_VERSION },
          instructions: SERVER_INSTRUCTIONS,
        });
        return;
      }
      case "notifications/initialized":
      case "notifications/cancelled":
      case "initialized":
        return; // notifications never get a reply
      case "ping":
        if (!isNotification) reply(id, {});
        return;
      case "tools/list":
        if (!isNotification) reply(id, { tools: TOOLS });
        return;
      case "tools/call": {
        const { result, rpcError } = handleToolCall(params ?? {});
        if (isNotification) return;
        if (rpcError) replyError(id, rpcError.code, rpcError.message);
        else reply(id, result);
        return;
      }
      case "resources/list":
        if (!isNotification) reply(id, { resources: [] });
        return;
      case "prompts/list":
        if (!isNotification) reply(id, { prompts: [] });
        return;
      default:
        if (!isNotification) replyError(id, -32601, `Method not found: ${method}`);
    }
  } catch (err) {
    process.stderr.write(`[ctrl-s-ui-mcp] ${method} failed: ${err.stack ?? err.message}\n`);
    if (!isNotification) replyError(id, -32603, err.message ?? "Internal error");
  }
}

function handleLine(line) {
  const trimmed = line.trim();
  if (!trimmed) return;
  let parsed;
  try {
    parsed = JSON.parse(trimmed);
  } catch (err) {
    replyError(null, -32700, `Parse error: ${err.message}`);
    return;
  }
  if (Array.isArray(parsed)) {
    for (const item of parsed) handleMessage(item);
  } else {
    handleMessage(parsed);
  }
}

function main(argv = process.argv.slice(2)) {
  if (argv.includes("--help") || argv.includes("-h")) {
    process.stdout.write(
      [
        `${SERVER_NAME} ${SERVER_VERSION} — Ctrl+S UI MCP stdio server`,
        "",
        "Usage: node server.mjs",
        "Transport: stdio (newline-delimited JSON-RPC 2.0)",
        `Tools: ${TOOLS.map((t) => t.name).join(", ")}`,
        "Docs: see README.md · Smoke test: node test/smoke.mjs",
        "",
      ].join("\n")
    );
    return;
  }
  if (argv.includes("--version") || argv.includes("-v")) {
    process.stdout.write(`${SERVER_VERSION}\n`);
    return;
  }

  const rl = createInterface({ input: process.stdin, crlfDelay: Infinity });
  rl.on("line", handleLine);
  rl.on("close", () => {
    process.stderr.write("[ctrl-s-ui-mcp] stdin closed, exiting.\n");
    process.exit(0);
  });
  process.stderr.write(
    `[ctrl-s-ui-mcp] ready · ${COMPONENTS.length} components · protocols ${SUPPORTED_PROTOCOLS.join(", ")}\n`
  );
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) main();

export { TOOLS, handleLine, handleMessage };
