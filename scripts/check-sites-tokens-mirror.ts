/**
 * check:sites-tokens-mirror — verify the brand-token bridge `@import` reference.
 *
 * Implements SPEC-SITE-007 (REQ-SITE-008, REQ-SITE-015, REQ-SITE-020).
 *
 * Behaviour:
 *   1. If `sites/` is absent -> log skip line, exit 0 (REQ-SITE-020).
 *   2. Read `sites/src/styles/global.css`. Missing -> log + exit 1.
 *   3. Search every `@import` line; for each, resolve its argument relative
 *      to the file's directory and compare against the canonical absolute
 *      path of `.claude/skills/specorator-design/colors_and_type.css`.
 *   4. Match (after `path.normalize` on both sides) -> exit 0 with OK log.
 *   5. No match -> exit 1 with FAIL log.
 *
 * Stable log line formats are part of the contract (grep-tested by
 * `tests/scripts/check-sites-tokens-mirror.test.ts`).
 */
import fs from "node:fs";
import path from "node:path";
import { repoRoot } from "./lib/repo.js";

const HEADING = "check:sites-tokens-mirror";
const sitesDir = path.join(repoRoot, "sites");
const globalCssPath = path.join(repoRoot, "sites/src/styles/global.css");
const canonicalPath = path.normalize(
  path.join(repoRoot, ".claude/skills/specorator-design/colors_and_type.css"),
);

// Tolerate any combination of single/double quotes around the import argument
// and an optional trailing semicolon. Captures the bare path argument.
const IMPORT_PATTERN = /@import\s+(?:url\(\s*)?["']([^"']+)["']\s*\)?\s*;?/g;

function logOut(line: string): void {
  process.stdout.write(line + "\n");
}

function logErr(line: string): void {
  process.stderr.write(line + "\n");
}

if (!fs.existsSync(sitesDir)) {
  logOut(`[${HEADING}] sites/ not present, skipping import-reference check`);
  process.exit(0);
}

if (!fs.existsSync(globalCssPath)) {
  logErr(`[${HEADING}] missing sites/src/styles/global.css`);
  process.exit(1);
}

const css = fs.readFileSync(globalCssPath, "utf8");
const globalDir = path.dirname(globalCssPath);

let matched = false;
let resolvedRelative = "";

for (const match of css.matchAll(IMPORT_PATTERN)) {
  const argument = match[1];
  if (typeof argument !== "string" || argument.length === 0) continue;

  // Skip protocol-prefixed imports (e.g. `https://fonts.googleapis.com/…`)
  // and bare specifiers like `tailwindcss` — they cannot resolve to a
  // local file path under the repo root.
  if (/^[a-z]+:/i.test(argument)) continue;
  if (!argument.startsWith(".") && !path.isAbsolute(argument)) continue;

  const resolved = path.normalize(path.resolve(globalDir, argument));
  if (resolved === canonicalPath) {
    matched = true;
    resolvedRelative = path.relative(repoRoot, resolved).split(path.sep).join("/");
    break;
  }
}

if (matched) {
  logOut(`[${HEADING}] OK: import resolves to ${resolvedRelative}`);
  process.exit(0);
}

logErr(
  `[${HEADING}] FAIL: no @import in sites/src/styles/global.css resolves to .claude/skills/specorator-design/colors_and_type.css`,
);
process.exit(1);
