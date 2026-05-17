#!/usr/bin/env node
// `validate` CLI: parse each extraction, check against the flag schema
// + forbidden-fields list, surface issues. Exits 0 when every target
// is clean, 1 when any target has errors, 2 when any extraction is
// missing or unreadable. Intended as a pre-flight before `report`.

import { existsSync, readFileSync } from "node:fs";
import { join, relative } from "node:path";
import { loadConfig, findTarget } from "./config.js";
import { collectFiles } from "./context.js";
import { loadFlagSchema } from "./flag-schema.js";
import { loadRulesFromFile } from "./loader.js";
import { computePromptHash } from "./prompt-hash.js";
import { validateExtraction } from "./validate.js";
import type { Target } from "./config.js";

function takeOpt(argv: string[], flag: string): string | undefined {
  const i = argv.indexOf(flag);
  if (i === -1) return undefined;
  const v = argv[i + 1];
  argv.splice(i, 2);
  return v;
}

const argv = process.argv.slice(2);
const configPath = takeOpt(argv, "--config") ?? "rule-engine.config.json";
const onlyTarget = takeOpt(argv, "--target");

const config = loadConfig(configPath);
const schema = loadFlagSchema(config.flagSchemaPath);
const rules = loadRulesFromFile(config.rulesPath);

const targets: Target[] = onlyTarget
  ? [findTarget(config, onlyTarget)]
  : config.targets;

let worstExitCode = 0;
let cleanCount = 0;
let issueCount = 0;

for (const target of targets) {
  const extractionPath = join(config.extractionsDirPath, `${target.id}.json`);
  if (!existsSync(extractionPath)) {
    console.error(
      `[validate] missing extraction for '${target.id}': ${relative(config.configDir, extractionPath)}`,
    );
    worstExitCode = Math.max(worstExitCode, 2);
    continue;
  }
  let parsed: unknown;
  try {
    parsed = JSON.parse(readFileSync(extractionPath, "utf8"));
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    console.error(`[validate] invalid JSON in ${extractionPath}: ${msg}`);
    worstExitCode = Math.max(worstExitCode, 2);
    continue;
  }
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    const kind = parsed === null ? "null" : Array.isArray(parsed) ? "array" : typeof parsed;
    console.error(
      `[validate] extraction ${extractionPath} must be a JSON object (got ${kind})`,
    );
    worstExitCode = Math.max(worstExitCode, 2);
    continue;
  }
  // Recompute the prompt hash from current source rather than trusting
  // the sidecar — see report.ts and research/14.
  //
  // Binding trigger = presence of `prompts/<id>.md` (the prompt file),
  // NOT the diagnostic sidecar. Deleting the sidecar must NOT disable
  // the staleness check (research/12 S2-2). Single-shot / fixture flows
  // that have no prompt file keep the legacy no-binding behaviour.
  const promptPath = join(config.promptsDirPath, `${target.id}.md`);
  const promptFileExists = existsSync(promptPath);
  let expectedPromptHash: string | undefined;
  if (promptFileExists) {
    try {
      const files = collectFiles(target.paths, { baseDir: config.configDir });
      expectedPromptHash = computePromptHash({
        targetId: target.id,
        files,
        rules,
        flagSchema: schema,
      });
    } catch (err) {
      // Fail closed (Codex round 9 P1) — silently disabling the hash
      // check after a source-tree mutation would defeat the point.
      const msg = err instanceof Error ? err.message : String(err);
      console.error(
        `[validate] ${target.id}: prompt file exists but source files are unreadable (${msg}). ` +
          `Cannot verify the extraction is not stale. Restore the sources or re-run 'npm run plan'.`,
      );
      worstExitCode = Math.max(worstExitCode, 2);
      continue;
    }
  }
  const result = validateExtraction(
    parsed as Record<string, unknown>,
    schema,
    { expectedPromptHash },
  );
  if (result.ok && result.warnings.length === 0) {
    console.log(`[validate] ${target.id}: OK`);
    cleanCount++;
    continue;
  }
  console.log(
    `[validate] ${target.id}: ${result.errors.length} error(s), ${result.warnings.length} warning(s)`,
  );
  for (const e of result.errors) {
    console.log(`  ERROR ${e.code}${e.path ? ` (${e.path})` : ""}: ${e.message}`);
    issueCount++;
  }
  for (const w of result.warnings) {
    console.log(`  warn  ${w.code}${w.path ? ` (${w.path})` : ""}: ${w.message}`);
  }
  if (result.errors.length > 0) {
    worstExitCode = Math.max(worstExitCode, 1);
  } else {
    cleanCount++;
  }
}

console.log("");
console.log(`Summary: ${cleanCount}/${targets.length} clean, ${issueCount} error(s) total`);

process.exitCode = worstExitCode;
