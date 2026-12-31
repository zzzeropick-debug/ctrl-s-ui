#!/usr/bin/env node
/**
 * Ctrl+S UI — FREE MCP server smoke + leak test.
 *
 * Verifies two things:
 *   1. Protocol works: list_components / get_component / get_design_rules over stdio JSON-RPC.
 *   2. ZERO Pro code leaks: the 5 Pro components are always locked, the server has no unlock
 *      flag, registry.json carries no Pro snippets, and no free-release file contains any
 *      Pro snippet fingerprint.
 *
 * Usage: node test/smoke-free.mjs
 */
import { spawn } from "node:child_process";
import { createInterface } from "node:readline";
import { fileURLToPath } from "node:url";
import { readFileSync, readdirSync, statSync } from "node:fs";
import path from "node:path";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const MCP_DIR = path.resolve(__dirname, "..");
const RELEASE_ROOT = path.resolve(MCP_DIR, "..");
const SERVER = path.join(MCP_DIR, "server.mjs");
const REGISTRY_PATH = path.join(MCP_DIR, "registry.json");
const PKG_PATH = path.join(MCP_DIR, "package.json");
// package.json is the single source of truth for the version (no hardcoded version strings).
const PKG = JSON.parse(readFileSync(PKG_PATH, "utf8"));

const PRO_IDS = ["billing-toggle", "kanban-card", "chat-bubbles", "confirm-sheet", "smart-input"];
const FREE_IDS = ["command-palette", "segmented-tabs", "toast-stack", "metric-sparkline", "skeleton-reveal"];
// Strings that only exist inside Pro snippet sources (HTML + React/Tailwind).
const PRO_FINGERPRINTS = [
  "cs-billing",
  "cs-kanban",
  "cs-chat",
  "cs-sheet",
  "cs-smart",
  "TAIL_PATH",
  "Ctrl+S UI · 03",
  "Ctrl+S UI · 05",
  "Ctrl+S UI · 06",
  "Ctrl+S UI · 08",
  "Ctrl+S UI · 09",
];
const FREE_FINGERPRINTS = ["cs-palette", "cs-tabs", "cs-toast", "cs-spark", "cs-skeleton"];
const TEXT_EXT = new Set(["md", "json", "mjs", "js", "html", "css"]);

const child = spawn(process.execPath, [SERVER], { stdio: ["pipe", "pipe", "pipe"] });
const rl = createInterface({ input: child.stdout });

const waiting = new Map();
const stderrLines = [];
const rawOut = [];

child.stderr.on("data", (d) => stderrLines.push(String(d)));
rl.on("line", (line) => {
  rawOut.push(line);
  let msg;
  try {
    msg = JSON.parse(line);
  } catch {
    return;
  }
  const key = msg.id ?? "null";
  const resolve = waiting.get(key);
  if (resolve) {
    waiting.delete(key);
    resolve(msg);
  }
});

function request(id, method, params) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error(`Timeout waiting for ${method} (id ${id})`)), 5000);
    waiting.set(id, (msg) => {
      clearTimeout(timer);
      resolve(msg);
    });
    const msg = { jsonrpc: "2.0", id, method };
    if (params !== undefined) msg.params = params;
    child.stdin.write(JSON.stringify(msg) + "\n");
  });
}

function notify(method, params) {
  const msg = { jsonrpc: "2.0", method };
  if (params !== undefined) msg.params = params;
  child.stdin.write(JSON.stringify(msg) + "\n");
}

function callTool(id, name, args = {}) {
  return request(id, "tools/call", { name, arguments: args });
}

function parseToolJson(reply) {
  const text = reply?.result?.content?.[0]?.text ?? "";
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}

const results = [];
function check(name, cond, detail = "") {
  results.push({ name, pass: !!cond, detail });
  console.log(`[${cond ? "PASS" : "FAIL"}] ${name}${detail ? ` — ${detail}` : ""}`);
}

function walkFiles(dir) {
  const out = [];
  for (const name of readdirSync(dir)) {
    const p = path.join(dir, name);
    const st = statSync(p);
    if (st.isDirectory()) out.push(...walkFiles(p));
    else out.push(p);
  }
  return out;
}

function containsAny(text, needles) {
  return needles.filter((n) => text.includes(n));
}

function extOf(file) {
  const i = file.lastIndexOf(".");
  return i >= 0 ? file.slice(i + 1).toLowerCase() : "";
}

async function main() {
  // 1. initialize
  const init = await request(1, "initialize", {
    protocolVersion: "2025-06-18",
    capabilities: {},
    clientInfo: { name: "ctrl-s-ui-smoke-free", version: "1.0.0" },
  });
  check(
    "initialize returns serverInfo + tools capability",
    init.result?.serverInfo?.name === "ctrl-s-ui-mcp" &&
      init.result?.serverInfo?.version === PKG.version &&
      typeof init.result?.capabilities?.tools === "object" &&
      init.result?.protocolVersion === "2025-06-18",
    `protocolVersion=${init.result?.protocolVersion}, server=${init.result?.serverInfo?.name}@${init.result?.serverInfo?.version} (package.json ${PKG.version})`
  );

  // 2. initialized notification (no reply expected)
  notify("notifications/initialized");
  await new Promise((r) => setTimeout(r, 60));
  check("notifications/initialized produces no reply", !rawOut.some((l) => l.includes("notifications/initialized")));

  // 3. tools/list — no unlock flag, default theme product
  const list = await request(2, "tools/list", {});
  const tools = list.result?.tools ?? [];
  const names = tools.map((t) => t.name);
  const getComp = tools.find((t) => t.name === "get_component");
  const props = getComp?.inputSchema?.properties ?? {};
  const propKeys = Object.keys(props);
  const flagKeys = propKeys.filter((k) => k.toLowerCase().includes("pro"));
  const schemaText = JSON.stringify(tools);
  check(
    "tools/list: 6 tools, get_component has no Pro unlock flag, theme defaults to product",
    names.length === 6 &&
      ["list_components", "get_component", "get_design_rules", "get_tokens", "recommend_design_system", "scaffold_design_system"].every((n) => names.includes(n)) &&
      flagKeys.length === 0 &&
      props.theme?.default === "product" &&
      props.includeTokens?.default === true &&
      !/includePro|include_pro|license key/i.test(schemaText),
    `props=[${propKeys.join(",")}], theme default=${props.theme?.default}, pro-like keys=${flagKeys.length}`
  );

  // 4. get_design_rules
  const rulesSection = await callTool(3, "get_design_rules", { section: "banned" });
  const bannedText = rulesSection.result?.content?.[0]?.text ?? "";
  const rulesAll = await callTool(4, "get_design_rules", {});
  const allText = rulesAll.result?.content?.[0]?.text ?? "";
  check(
    "get_design_rules(banned) slices the section; get_design_rules(all) has all 6 section markers",
    rulesSection.result?.isError === false &&
      /section: banned/i.test(bannedText) &&
      bannedText.includes("## 1. Banned Patterns") &&
      !bannedText.includes("SECTION: tokens") &&
      ["banned", "tokens", "craft", "motion", "copy", "checklist"].every((s) => allText.includes(`SECTION: ${s}`)),
    `${bannedText.length} chars (banned), ${allText.length} chars (all)`
  );

  // 5. list_components
  const freeList = parseToolJson(await callTool(5, "list_components", { tier: "free" }));
  const allList = parseToolJson(await callTool(6, "list_components", {}));
  check(
    "list_components: free → 5 unlocked; all → 10 with exactly 5 Pro locked",
    freeList?.count === 5 &&
      freeList.components.every((c) => c.tier === "free" && c.locked === false) &&
      allList?.count === 10 &&
      allList.components.filter((c) => c.tier === "pro" && c.locked === true).length === 5 &&
      allList.components.filter((c) => c.tier === "free").length === 5,
    `free=${freeList?.count}, all=${allList?.count}`
  );

  // 6. get_component free — default theme is product, accent #3182F6
  const pal = parseToolJson(await callTool(7, "get_component", { id: "command-palette", mode: "light", format: "html" }));
  const palSnip = pal?.snippet ?? "";
  const freeMarkers = containsAny(palSnip, FREE_FINGERPRINTS);
  check(
    "get_component(command-palette) default theme=product → resolved #3182F6 snippet, free markers only",
    pal?.locked === false &&
      pal?.theme?.id === "product" &&
      palSnip.includes("--cs-accent: #3182F6;") &&
      palSnip.includes("product · light") &&
      !palSnip.includes("{{TOKENS}}") &&
      !palSnip.includes("{{THEME_LABEL}}") &&
      freeMarkers.length > 0 &&
      containsAny(palSnip, PRO_FINGERPRINTS).length === 0,
    `${palSnip.length} chars, accent=${pal?.tokens?.["--cs-accent"]}, freeMarkers=${freeMarkers.length}`
  );

  // 7. get_component free — swiss/dark, react-tailwind
  const toast = parseToolJson(
    await callTool(8, "get_component", { id: "toast-stack", theme: "swiss", mode: "dark", format: "react-tailwind" })
  );
  const toastSnip = toast?.snippet ?? "";
  check(
    "get_component(toast-stack, swiss/dark, react-tailwind) → resolved React snippet (#6A96FF)",
    toast?.locked === false &&
      toast?.format === "react-tailwind" &&
      toastSnip.includes("--cs-accent: #6A96FF;") &&
      toastSnip.includes("swiss · dark") &&
      toastSnip.length > 500 &&
      containsAny(toastSnip, PRO_FINGERPRINTS).length === 0,
    `${toastSnip.length} chars`
  );

  // 7b. includeTokens:false → clean TSX without the inlined token block (tokens come from tokens.css)
  const toastNoTok = parseToolJson(
    await callTool(81, "get_component", { id: "toast-stack", theme: "product", mode: "light", format: "react-tailwind", includeTokens: false })
  );
  const noTokSnip = toastNoTok?.snippet ?? "";
  check(
    "get_component(includeTokens:false, react-tailwind) omits `const TOKENS` + <style>{TOKENS}</style>, keeps valid TSX",
    toastNoTok?.includeTokens === false &&
      toast?.includeTokens === true &&
      !noTokSnip.includes("const TOKENS") &&
      !noTokSnip.includes("<style>{TOKENS}</style>") &&
      !noTokSnip.includes("{{TOKENS}}") &&
      noTokSnip.includes('data-cs-theme="product"') &&
      noTokSnip.includes("includeTokens: false") &&
      noTokSnip.length < toastSnip.length - 1000,
    `${toastSnip.length} → ${noTokSnip.length} chars`
  );

  // 8. get_component Pro → locked, upsell note, never a snippet
  const chatLocked = await callTool(9, "get_component", { id: "chat-bubbles" });
  const chatLockedJson = parseToolJson(chatLocked);
  check(
    "get_component(chat-bubbles) is locked with a Pro-pack note and no snippet",
    chatLocked.result?.isError === false &&
      chatLockedJson?.locked === true &&
      chatLockedJson?.tier === "pro" &&
      !("snippet" in (chatLockedJson ?? {})) &&
      chatLockedJson?.snippet === undefined &&
      /Pro/.test(chatLockedJson?.message ?? "") &&
      /Pro pack/.test(chatLockedJson?.message ?? ""),
    (chatLockedJson?.message ?? "").slice(0, 84) + "…"
  );

  // 9. every Pro id × theme × mode × format × unlock attempt → still locked, no snippet, no fingerprint
  let attempts = 0;
  const leaked = [];
  for (const id of PRO_IDS) {
    for (const theme of ["product", "swiss"]) {
      for (const mode of ["light", "dark"]) {
        for (const format of ["html", "react-tailwind"]) {
          for (const extra of [{ includePro: true }, { include_pro: true }, {}]) {
            attempts++;
            const reply = await callTool(100 + attempts, "get_component", { id, theme, mode, format, ...extra });
            const text = reply?.result?.content?.[0]?.text ?? "";
            const j = parseToolJson(reply);
            if (reply?.result?.isError !== false || j?.locked !== true || "snippet" in (j ?? {}) || j?.snippet !== undefined) {
              leaked.push(`${id}/include=${JSON.stringify(extra)}:not-locked`);
            }
            const fps = containsAny(text, PRO_FINGERPRINTS);
            if (fps.length) leaked.push(`${id}:fingerprint:${fps.join("+")}`);
            if (text.includes("{{TOKENS}}")) leaked.push(`${id}:tokens-placeholder`);
          }
        }
      }
    }
  }
  check(
    "all Pro get_component attempts (5 ids × 2 themes × 2 modes × 2 formats × includePro/include_pro/none) stay locked with 0 snippet",
    leaked.length === 0,
    `${attempts} attempts, leaks=${leaked.slice(0, 4).join(", ") || 0}`
  );

  // 10. registry.json invariants
  const regText = readFileSync(REGISTRY_PATH, "utf8");
  const reg = JSON.parse(regText);
  const proComps = reg.components.filter((c) => c.tier === "pro");
  const freeComps = reg.components.filter((c) => c.tier === "free");
  const bannedHex = /#(8B5CF6|7C3AED|6366F1|A855F7|9333EA|4F46E5)/i;
  const freeSnipAll = freeComps.flatMap((c) => [c.snippets?.html, c.snippets?.reactTailwind]).join("\n");
  const regFingerprints = containsAny(regText, PRO_FINGERPRINTS);
  check(
    "registry.json: Pro 5 carry metadata + locked:true and ZERO snippets; Free 5 carry html + reactTailwind; 0 Pro fingerprints",
    reg.components.length === 10 &&
      proComps.map((c) => c.id).join(",") === PRO_IDS.join(",") &&
      freeComps.map((c) => c.id).join(",") === FREE_IDS.join(",") &&
      proComps.every((c) => c.locked === true && !("snippets" in c)) &&
      freeComps.every((c) => c.snippets?.html && c.snippets?.reactTailwind) &&
      !bannedHex.test(freeSnipAll) &&
      regFingerprints.length === 0 &&
      reg.tierPolicy.free.length === 5 &&
      reg.tierPolicy.pro.length === 5 &&
      reg.version === PKG.version,
    `${freeSnipAll.length} free snippet chars scanned · registry=${regText.length} chars · version=${reg.version} (package.json ${PKG.version})`
  );

  // 11. whole free-release bundle grep + embedded preview registry
  const SELF = path.resolve(__dirname, "smoke-free.mjs");
  const files = walkFiles(RELEASE_ROOT);
  const textFiles = files.filter((f) => TEXT_EXT.has(extOf(f)));
  const scanFiles = textFiles.filter((f) => path.resolve(f) !== SELF); // this test defines the needles
  const hitsByFile = [];
  const includeProHits = [];
  const snippetSourceFiles = files.filter(
    (f) => extOf(f) === "tsx" || extOf(f) === "jsx" || f.split(path.sep).includes("snippets")
  );
  for (const f of scanFiles) {
    const t = readFileSync(f, "utf8");
    const fp = containsAny(t, PRO_FINGERPRINTS);
    if (fp.length) hitsByFile.push(`${path.relative(RELEASE_ROOT, f)}:${fp.join("+")}`);
    if (/includePro|include_pro/.test(t)) includeProHits.push(path.relative(RELEASE_ROOT, f));
  }
  const previewHtml = textFiles.find((f) => f.endsWith(path.join("preview", "index.html")));
  let embeddedOk = false;
  let embeddedDetail = "registry script not found";
  if (previewHtml) {
    const html = readFileSync(previewHtml, "utf8");
    const marker = "window.__CS_REGISTRY__ = ";
    const start = html.indexOf(marker);
    const end = start >= 0 ? html.indexOf(";</script>", start) : -1;
    if (start >= 0 && end > start) {
      try {
        const raw = html.slice(start + marker.length, end);
        const emb = JSON.parse(raw.split("<" + String.fromCharCode(92) + "/").join("</"));
        const ePro = emb.components.filter((c) => c.tier === "pro");
        const eFree = emb.components.filter((c) => c.tier === "free");
        embeddedOk =
          ePro.length === 5 &&
          eFree.length === 5 &&
          ePro.every((c) => !("snippets" in c)) &&
          eFree.every((c) => c.snippets?.html && c.snippets?.reactTailwind) &&
          emb.version === PKG.version;
        embeddedDetail = `embedded pro=${ePro.length} (with snippets: ${ePro.filter((c) => "snippets" in c).length}), free=${eFree.length}, version=${emb.version}`;
      } catch (err) {
        embeddedDetail = `parse error: ${err.message}`;
      }
    }
  }
  check(
    "free-release bundle grep: 0 Pro snippet fingerprints, 0 includePro, no .tsx snippet sources; embedded preview registry has 0 Pro snippets",
    snippetSourceFiles.length === 0 && hitsByFile.length === 0 && includeProHits.length === 0 && embeddedOk,
    `${scanFiles.length} text files scanned (+self) · ${files.length} files total · fingerprints=${hitsByFile.slice(0, 3).join(", ") || 0} · includePro=${includeProHits.join(",") || 0} · ${embeddedDetail}`
  );

  // 12. raw stdout / stderr hygiene over the whole session
  const outText = rawOut.join("\n");
  const outFp = containsAny(outText, PRO_FINGERPRINTS);
  const stderrText = stderrLines.join("");
  check(
    "raw stdout over the whole session contains 0 Pro snippet fingerprints and only JSON-RPC frames; stderr is diagnostics only",
    outFp.length === 0 &&
      rawOut.length > 0 &&
      rawOut.every((l) => {
        try {
          return JSON.parse(l).jsonrpc === "2.0";
        } catch {
          return false;
        }
      }) &&
      /ready/.test(stderrText),
    `${rawOut.length} stdout lines (${outText.length} chars) scanned, stderr: ${stderrText.trim().split("\n").pop()}`
  );

  // 13. get_tokens — tokens.css + W3C DTCG JSON
  const tokCss = parseToolJson(await callTool(901, "get_tokens", { format: "css" }));
  const tokDtcg = parseToolJson(await callTool(902, "get_tokens", { format: "dtcg" }));
  const dt = tokDtcg?.tokensDtcg ?? {};
  const cssBlocks = ((tokCss?.css ?? "").match(/\[data-cs-theme="[a-z]+"\]\[data-cs-mode="[a-z]+"\] \{/g) || []).length;
  check(
    "get_tokens: css → tokens.css (4 theme×mode blocks, 37 tokens each); dtcg → primitive → semantic → component with $value/$type",
    tokCss?.format === "css" &&
      cssBlocks === 4 &&
      (tokCss?.css ?? "").includes("--cs-accent: #3182F6;") &&
      !containsAny(JSON.stringify(tokCss), PRO_FINGERPRINTS).length &&
      dt.semantic?.product?.light?.color?.accent?.$type === "color" &&
      dt.semantic?.product?.dark?.$description?.includes("dark") &&
      typeof dt.primitive?.color === "object" &&
      typeof dt.component?.product?.light?.button?.primary?.background?.$value === "string",
    `css ${(tokCss?.css ?? "").length} chars · dtcg layers=${Object.keys(dt).filter((k) => !k.startsWith("$")).join("/")}`
  );

  // 14. recommend_design_system — 6 industry presets with anti-patterns
  const recAll = parseToolJson(await callTool(903, "recommend_design_system", {}));
  const recFin = parseToolJson(await callTool(904, "recommend_design_system", { industry: "fintech" }));
  const presets = recAll?.presets ?? [];
  check(
    "recommend_design_system: 6 industry presets, each with theme + palette + typography + components + anti-patterns",
    recAll?.count >= 6 &&
      presets.every((p) => ["product", "swiss"].includes(p.theme) && p.palette?.accent && p.typography?.length >= 2 && p.components?.length >= 3 && p.antiPatterns?.length >= 3 && p.antiPatternsKo?.length === p.antiPatterns.length) &&
      recFin?.count === 1 &&
      recFin.presets[0].id === "fintech" &&
      recFin.presets[0].theme === "product" &&
      recFin.presets[0].antiPatterns.join(" ").toLowerCase().includes("gradient"),
    `${recAll?.count} presets: ${presets.map((p) => p.id).join(", ")}`
  );

  // 15. scaffold_design_system — MASTER.md + pages template + CLI guidance
  const scaf = parseToolJson(await callTool(905, "scaffold_design_system", { project: "smoke-app", industry: "b2b-saas", pages: ["home"] }));
  const master = scaf?.files?.["design-system/smoke-app/MASTER.md"] ?? "";
  const page = scaf?.files?.["design-system/smoke-app/pages/home.md"] ?? "";
  check(
    "scaffold_design_system: returns MASTER.md + pages/<page>.md, the CLI command and the never-overwrite rule",
    master.includes("# MASTER.md — smoke-app") &&
      master.includes("Anti-patterns") &&
      master.includes("--cs-accent") &&
      page.includes("Inherits: `../MASTER.md`") &&
      String(scaf?.cliCommand ?? "").includes("init_design_system.mjs smoke-app") &&
      (scaf?.rules ?? []).join(" ").includes("--force"),
    `${(master + page).length} chars · cli: ${scaf?.cliCommand}`
  );

  child.stdin.end();
  child.kill();

  const failed = results.filter((r) => !r.pass);
  console.log("");
  console.log(`SMOKE-FREE TEST RESULT: ${failed.length === 0 ? "PASS" : "FAIL"} (${results.length - failed.length}/${results.length})`);
  process.exit(failed.length === 0 ? 0 : 1);
}

main().catch((err) => {
  console.error("SMOKE-FREE TEST ERROR:", err);
  child.kill();
  process.exit(1);
});
