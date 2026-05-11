/**
 * Drift check for docs/backlog/.
 *
 * - validates frontmatter schema (errors → exit 1)
 * - warns on feature_slug pointing at missing specs/<slug>/
 * - warns on specs/<slug>/ with no backlog file referencing it
 *
 * Usage:
 *   npm run check:backlog
 *   npm run check:backlog -- --json
 *
 * @module check-backlog
 */
import fs from "node:fs";
import path from "node:path";
import { repoRoot } from "./lib/repo.js";
import { extractFrontmatter } from "./lib/repo.js";
import {
  parseBacklogFrontmatter,
  validateBacklogFrontmatter,
} from "./lib/backlog-frontmatter.js";

const wantsJson = process.argv.includes("--json");
const errors: string[] = [];
const warnings: string[] = [];

const backlogDir = path.join(repoRoot, "docs", "backlog");
const specsDir = path.join(repoRoot, "specs");

const featureSlugsReferenced = new Set<string>();

if (fs.existsSync(backlogDir)) {
  for (const entry of fs.readdirSync(backlogDir)) {
    if (!entry.endsWith(".md") || entry === "README.md" || entry.startsWith(".")) continue;
    const filePath = path.join(backlogDir, entry);
    const text = fs.readFileSync(filePath, "utf8");
    const fm = extractFrontmatter(text);
    if (!fm) {
      errors.push(`${entry}: no frontmatter`);
      continue;
    }
    let parsed: ReturnType<typeof parseBacklogFrontmatter>;
    try {
      parsed = parseBacklogFrontmatter(fm.raw);
    } catch (err) {
      errors.push(`${entry}: frontmatter parse error: ${(err as Error).message}`);
      continue;
    }
    const fmErrors = validateBacklogFrontmatter(parsed);
    for (const e of fmErrors) {
      errors.push(`${entry}: ${e}`);
    }
    // Warn when filename number prefix drifts from frontmatter.number (skip 0000-*.md placeholders).
    const numberPrefix = parseInt(entry, 10);
    if (
      !isNaN(numberPrefix) &&
      numberPrefix !== 0 &&
      parsed.number !== null &&
      parsed.number !== 0 &&
      numberPrefix !== parsed.number
    ) {
      warnings.push(
        `${entry}: filename number ${numberPrefix} does not match frontmatter number ${parsed.number}`,
      );
    }
    if (parsed.feature_slug != null) {
      if (typeof parsed.feature_slug !== "string") {
        errors.push(`${entry}: feature_slug must be a string or null`);
      } else {
        featureSlugsReferenced.add(parsed.feature_slug);
        const specPath = path.join(specsDir, parsed.feature_slug);
        if (!fs.existsSync(specPath)) {
          warnings.push(
            `${entry}: feature_slug "${parsed.feature_slug}" has no specs/${parsed.feature_slug}/ directory`,
          );
        }
      }
    }
  }
}

if (fs.existsSync(specsDir)) {
  for (const slug of fs.readdirSync(specsDir)) {
    const specPath = path.join(specsDir, slug);
    if (!fs.statSync(specPath).isDirectory()) continue;
    if (!featureSlugsReferenced.has(slug)) {
      warnings.push(`specs/${slug}/: no backlog file references this spec`);
    }
  }
}

if (wantsJson) {
  console.log(JSON.stringify({ errors, warnings }, null, 2));
} else {
  for (const e of errors) console.error(`error  ${e}`);
  for (const w of warnings) console.warn(`warn   ${w}`);
  console.log(`\ncheck:backlog: ${errors.length} error(s), ${warnings.length} warning(s)`);
}

process.exit(errors.length > 0 ? 1 : 0);
