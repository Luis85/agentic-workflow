/**
 * Generate schema.json for each plugin from its manifest.md frontmatter.
 *
 * Usage:
 *   tsx scripts/generate-plugin-schemas.ts              # write all 12 schema.json files
 *   tsx scripts/generate-plugin-schemas.ts --check      # exit non-zero if any file is stale
 *   tsx scripts/generate-plugin-schemas.ts --dry-run <dir>  # print generated JSON for one plugin
 */

import fs from "node:fs";
import path from "node:path";
import { parse as parseYaml } from "yaml";
import { extractFrontmatter, failIfErrors, readText, repoRoot, writeText } from "./lib/repo.js";

const PLUGINS_DIR = path.join(repoRoot, "plugins");

/**
 * Return sorted list of plugin directory paths.
 */
function pluginDirs(): string[] {
  return fs
    .readdirSync(PLUGINS_DIR, { withFileTypes: true })
    .filter((entry: fs.Dirent) => entry.isDirectory())
    .map((entry: fs.Dirent) => path.join(PLUGINS_DIR, entry.name))
    .sort();
}

/**
 * Parse manifest.md frontmatter YAML and return it as a plain JS object.
 */
function parseFrontmatter(manifestPath: string): Record<string, unknown> {
  const text = readText(manifestPath);
  const block = extractFrontmatter(text);
  if (!block) {
    throw new Error(`No frontmatter found in ${manifestPath}`);
  }
  const parsed = parseYaml(block.raw) as Record<string, unknown>;
  if (!parsed || typeof parsed !== "object") {
    throw new Error(`Failed to parse frontmatter YAML in ${manifestPath}`);
  }
  return parsed;
}

/**
 * Generate the schema.json content (pretty-printed JSON + trailing newline).
 */
function generateSchema(pluginDir: string): string {
  const manifestPath = path.join(pluginDir, "manifest.md");
  const data = parseFrontmatter(manifestPath);
  const withSchema = { "$schema": "https://json-schema.org/draft-07/schema#", ...data };
  return JSON.stringify(withSchema, null, 2) + "\n";
}

/**
 * Handle --dry-run <dir>: generate for one plugin and print to stdout.
 * Accepts an absolute path, a bare plugin name ("core-lifecycle"), or a
 * repo-relative path ("plugins/core-lifecycle"). The leading "plugins/"
 * prefix is stripped before resolving from PLUGINS_DIR so both forms work
 * without double-nesting to plugins/plugins/<name>.
 */
function runDryRun(dirArg: string): void {
  let pluginDir: string;
  if (path.isAbsolute(dirArg)) {
    pluginDir = dirArg;
  } else {
    // Normalize separators and strip leading "./" so repo-relative paths like
    // "plugins/core-lifecycle", "./plugins/core-lifecycle", or the Windows form
    // "plugins\core-lifecycle" resolve the same as bare names like "core-lifecycle".
    const posix = dirArg.replace(/\\/g, "/").replace(/^\.\//, "");
    const name = posix.startsWith("plugins/") ? posix.slice("plugins/".length) : posix;
    pluginDir = path.resolve(PLUGINS_DIR, name);
  }
  const output = generateSchema(pluginDir);
  process.stdout.write(output);
}

/**
 * Handle --check: generate in-memory and diff against committed files.
 * Exit non-zero if any schema.json is stale.
 */
function runCheck(): void {
  const errors: string[] = [];
  for (const pluginDir of pluginDirs()) {
    const schemaPath = path.join(pluginDir, "schema.json");
    const generated = generateSchema(pluginDir);
    if (!fs.existsSync(schemaPath)) {
      errors.push(`${schemaPath}: missing — run \`npm run generate:schemas\` to create it`);
      continue;
    }
    const committed = readText(schemaPath).replace(/\r\n/g, "\n");
    if (generated !== committed) {
      const pluginName = path.basename(pluginDir);
      errors.push(
        `plugins/${pluginName}/schema.json is stale — run \`npm run generate:schemas\` to regenerate`,
      );
    }
  }
  failIfErrors(errors, "check:schemas");
}

/**
 * Default: write all schema.json files.
 */
function runGenerate(): void {
  for (const pluginDir of pluginDirs()) {
    const schemaPath = path.join(pluginDir, "schema.json");
    const generated = generateSchema(pluginDir);
    writeText(schemaPath, generated);
    const pluginName = path.basename(pluginDir);
    console.log(`wrote plugins/${pluginName}/schema.json`);
  }
}

const args = process.argv.slice(2);

if (args[0] === "--dry-run") {
  const dirArg = args[1];
  if (!dirArg) {
    console.error("Usage: generate-plugin-schemas.ts --dry-run <plugin-dir>");
    process.exit(1);
  }
  runDryRun(dirArg);
} else if (args[0] === "--check") {
  runCheck();
} else {
  runGenerate();
}
