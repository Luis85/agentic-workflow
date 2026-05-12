/**
 * TEST-SITE-024 / TEST-SITE-010 — `sites/src/` contains zero hex literals
 * outside CSS comments, and the brand-token bridge in `global.css` references
 * `var(--ink)` (proves canonical brand tokens flow through the bridge).
 *
 * Verifies REQ-SITE-008: brand tokens at
 * `.claude/skills/specorator-design/colors_and_type.css` are the single source
 * of truth — no Astro file or stylesheet under `sites/src/` may declare a hex
 * literal at a value site (only `var(--…)` references are permitted).
 *
 *   1. Walk `sites/src/` for `.astro`, `.css`, `.ts`, `.tsx` files.
 *   2. Strip CSS / JS / Astro frontmatter comments.
 *   3. Match `#[0-9a-fA-F]{3,8}\b` on the remainder; fail when any hit found.
 *   4. Independently assert `sites/src/styles/global.css` contains
 *      `var(--ink)` (TEST-SITE-010).
 *
 * Owned by T-SITE-004 (qa scope; written by dev per the Batch B prompt's
 * TDD discipline directive). Goes red on a stub `global.css` that contains
 * a hex literal; goes green once T-SITE-005 lands the `@theme inline` bridge.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { describe, test } from "vitest";
import assert from "node:assert/strict";

const here = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(here, "..", "..");
const sitesSrc = path.join(repoRoot, "sites", "src");
const globalCssPath = path.join(sitesSrc, "styles", "global.css");

const HEX_PATTERN = /#[0-9a-fA-F]{3,8}\b/;

const SCAN_EXTENSIONS = new Set([".astro", ".css", ".ts", ".tsx"]);

function listFiles(dir: string): string[] {
  const out: string[] = [];
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      out.push(...listFiles(full));
    } else if (entry.isFile() && SCAN_EXTENSIONS.has(path.extname(entry.name))) {
      out.push(full);
    }
  }
  return out;
}

function preserveNewlines(text: string): string {
  return [...text].map((char) => (char === "\n" || char === "\r" ? char : "")).join("");
}

function stripDelimitedComments(text: string, open: string, close: string): string {
  let out = "";
  let index = 0;

  while (index < text.length) {
    const start = text.indexOf(open, index);
    if (start === -1) {
      out += text.slice(index);
      break;
    }

    out += text.slice(index, start);
    const contentStart = start + open.length;
    const end = text.indexOf(close, contentStart);
    if (end === -1) {
      out += preserveNewlines(text.slice(start));
      break;
    }

    const contentEnd = end + close.length;
    out += preserveNewlines(text.slice(start, contentEnd));
    index = contentEnd;
  }

  return out;
}

/**
 * Strip comments where hex literals are tolerated:
 *   - CSS / JS block comments `/* … *​/`
 *   - JS / TS line comments `// …`
 *   - Astro / HTML comments `<!-- … -->`
 * Astro frontmatter (between `---` fences) is treated as JS/TS for stripping.
 */
function stripComments(text: string): string {
  let out = stripDelimitedComments(text, "/*", "*/");
  out = stripDelimitedComments(out, "<!--", "-->");
  // Line comments (JS / TS in Astro frontmatter or .ts files).
  out = out.replace(/^[^\S\r\n]*\/\/.*$/gm, "");
  return out;
}

describe("stripComments", () => {
  test("removes CSS block, HTML, and line comments while preserving line numbers", () => {
    const input = [
      "before #123456",
      "/* tolerated #abcdef",
      "   comment */",
      "<!-- tolerated #aaaaaa -->",
      "  // tolerated #bbbbbb",
      "after #654321",
    ].join("\n");

    const stripped = stripComments(input);

    assert.equal(stripped.split("\n").length, input.split("\n").length);
    assert.ok(stripped.includes("before #123456"));
    assert.ok(stripped.includes("after #654321"));
    assert.equal(stripped.includes("#abcdef"), false);
    assert.equal(stripped.includes("#aaaaaa"), false);
    assert.equal(stripped.includes("#bbbbbb"), false);
  });

  test("strips malformed nested HTML comments through the first closing delimiter", () => {
    const stripped = stripComments("before <!-- tolerated <!-- #abcdef --> after #123456");

    assert.equal(stripped.includes("#abcdef"), false);
    assert.ok(stripped.includes("after #123456"));
  });
});

describe("TEST-SITE-024 no hex literals in sites/src/", () => {
  test("no .astro/.css/.ts file under sites/src declares a hex colour at a value site", () => {
    const files = listFiles(sitesSrc);
    const offenders: { file: string; line: number; match: string }[] = [];

    for (const file of files) {
      const raw = fs.readFileSync(file, "utf8");
      const stripped = stripComments(raw);
      const lines = stripped.split(/\r?\n/);
      lines.forEach((line, index) => {
        const match = line.match(HEX_PATTERN);
        if (match) {
          offenders.push({
            file: path.relative(repoRoot, file),
            line: index + 1,
            match: match[0],
          });
        }
      });
    }

    assert.equal(
      offenders.length,
      0,
      `expected zero hex literals in sites/src/ but found:\n${offenders
        .map((o) => `  ${o.file}:${o.line} -> ${o.match}`)
        .join("\n")}`,
    );
  });
});

describe("TEST-SITE-010 global.css references var(--ink)", () => {
  test("sites/src/styles/global.css contains a var(--ink) reference", () => {
    const css = fs.readFileSync(globalCssPath, "utf8");
    assert.ok(
      /var\(\s*--ink\s*\)/.test(css),
      "sites/src/styles/global.css must contain at least one `var(--ink)` reference (proves the @theme inline bridge wires the canonical brand-token through to Tailwind v4)",
    );
  });
});
