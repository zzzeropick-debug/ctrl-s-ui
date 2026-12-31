#!/usr/bin/env node
/**
 * Ctrl+S UI — MASTER.md + page override generator (zero dependencies, Node ≥ 18).
 *
 * Generates:
 *   design-system/<project>/MASTER.md        global single source of truth
 *   design-system/<project>/pages/<page>.md  per-page overrides (with --page)
 *
 * Safety: an existing MASTER.md (or page file) is NEVER overwritten unless --force is passed explicitly.
 *
 * Usage:
 *   node init_design_system.mjs <project> [--industry <id>] [--theme product|swiss]
 *                                        [--page home,checkout] [--out <dir>] [--force]
 *   node init_design_system.mjs <project> --list
 *   node init_design_system.mjs <project> --print
 */
import { mkdirSync, existsSync, writeFileSync } from "node:fs";
import path from "node:path";
import {
  loadRegistry,
  listIndustries,
  isValidProject,
  isValidPage,
  buildMasterMd,
  buildPageMd,
} from "./design_system.mjs";

function parseArgs(argv) {
  const out = { pages: [], force: false, list: false, print: false, help: false, project: null, industry: null, theme: null, out: "." };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--force" || a === "-f") out.force = true;
    else if (a === "--list") out.list = true;
    else if (a === "--print") out.print = true;
    else if (a === "--help" || a === "-h") out.help = true;
    else if (a === "--industry" || a === "--theme" || a === "--out" || a === "--page") {
      const v = argv[++i];
      if (v === undefined) throw new Error(`missing value for ${a}`);
      if (a === "--industry") out.industry = v;
      else if (a === "--theme") out.theme = v;
      else if (a === "--out") out.out = v;
      else out.pages.push(...v.split(",").map((s) => s.trim()).filter(Boolean));
    } else if (a.startsWith("--")) {
      throw new Error(`unknown option ${a}`);
    } else if (!out.project) {
      out.project = a;
    } else {
      throw new Error(`unexpected argument ${a}`);
    }
  }
  return out;
}

const HELP = `Ctrl+S UI · init_design_system — generate design-system/<project>/MASTER.md + pages/<page>.md

Usage:
  node init_design_system.mjs <project> [options]

Options:
  --industry <id>       Industry preset (run --list to see the ids). Default: none (theme only)
  --theme <id>          product | swiss. Default: the preset's recommended theme, else product
  --page <a,b>          Also create design-system/<project>/pages/<page>.md for each page
  --out <dir>           Output root (default: current directory)
  --force, -f           Allow overwriting an existing MASTER.md / page file
  --list                List the industry presets and exit
  --print               Print MASTER.md (and pages) to stdout instead of writing files
  --help, -h            Show this help

Exit codes: 0 ok · 1 usage error · 2 refused (file exists, pass --force to overwrite)
`;

function main() {
  let args;
  try {
    args = parseArgs(process.argv.slice(2));
  } catch (err) {
    process.stderr.write(`[init_design_system] ${err.message}\n\n${HELP}`);
    process.exit(1);
  }
  if (args.help) {
    process.stdout.write(HELP);
    return;
  }
  const registry = loadRegistry();

  if (args.list) {
    const rows = listIndustries(registry).map((p) => `  ${p.id.padEnd(20)} ${p.theme.padEnd(8)} ${p.accent}  ${p.name} / ${p.nameKo}`);
    process.stdout.write(`Industries (${rows.length}):\n${rows.join("\n")}\n`);
    return;
  }
  if (!args.project) {
    process.stderr.write(`[init_design_system] missing <project>\n\n${HELP}`);
    process.exit(1);
  }
  if (!isValidProject(args.project)) {
    process.stderr.write(`[init_design_system] invalid project "${args.project}" — use lowercase letters, digits and hyphens (max 48 chars)\n`);
    process.exit(1);
  }
  if (args.industry && !(registry.industryPresets ?? []).some((p) => p.id === args.industry)) {
    process.stderr.write(`[init_design_system] unknown industry "${args.industry}". Valid: ${listIndustries(registry).map((p) => p.id).join(", ")}\n`);
    process.exit(1);
  }
  if (args.theme && !["product", "swiss"].includes(args.theme)) {
    process.stderr.write(`[init_design_system] unknown theme "${args.theme}". Use "product" or "swiss".\n`);
    process.exit(1);
  }
  for (const pg of args.pages) {
    if (!isValidPage(pg)) {
      process.stderr.write(`[init_design_system] invalid page "${pg}" — use lowercase letters, digits and hyphens\n`);
      process.exit(1);
    }
  }

  const theme = args.theme ?? (registry.industryPresets ?? []).find((p) => p.id === args.industry)?.theme ?? "product";
  const masterMd = buildMasterMd({ registry, project: args.project, industry: args.industry, theme });
  const pages = args.pages.map((page) => ({
    page,
    md: buildPageMd({ registry, project: args.project, industry: args.industry, theme, page }),
  }));

  if (args.print) {
    process.stdout.write(masterMd);
    for (const p of pages) {
      process.stdout.write(`\n--- pages/${p.page}.md ---\n\n${p.md}`);
    }
    return;
  }

  const root = path.resolve(args.out, "design-system", args.project);
  const masterPath = path.join(root, "MASTER.md");
  const pagesDir = path.join(root, "pages");

  if (existsSync(masterPath) && !args.force) {
    process.stderr.write(
      `[init_design_system] refusing to overwrite ${masterPath} — MASTER.md already exists (pass --force to regenerate).\n`
    );
    process.exit(2);
  }
  mkdirSync(pagesDir, { recursive: true });
  writeFileSync(masterPath, masterMd, "utf8");
  process.stdout.write(`wrote ${path.relative(process.cwd(), masterPath) || masterPath}\n`);

  for (const p of pages) {
    const pagePath = path.join(pagesDir, `${p.page}.md`);
    if (existsSync(pagePath) && !args.force) {
      process.stdout.write(`skipped ${path.relative(process.cwd(), pagePath)} (exists — pass --force to overwrite)\n`);
      continue;
    }
    writeFileSync(pagePath, p.md, "utf8");
    process.stdout.write(`wrote ${path.relative(process.cwd(), pagePath)}\n`);
  }
}

main();
