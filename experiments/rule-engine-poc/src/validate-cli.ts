#!/usr/bin/env node
// `validate` CLI: parse each extraction, check against the flag schema
// + forbidden-fields list, surface issues. Exits 0 when every target
// is clean, 1 when any target has errors, 2 when any extraction is
// missing or unreadable. Intended as a pre-flight before `report`.

import {
  loadCliBaseContext,
  loadExtractionForTarget,
  logExtractionError,
  parseStandardArgs,
  selectTargets,
} from "./cli-shared.js";
import { validateExtraction } from "./validate.js";

const { configPath, targetFilter } = parseStandardArgs(process.argv.slice(2));

const ctx = loadCliBaseContext(configPath);
const targets = selectTargets(ctx.config, targetFilter);

let worstExitCode = 0;
let cleanCount = 0;
let issueCount = 0;

for (const target of targets) {
  const loaded = loadExtractionForTarget(target, ctx);
  if (loaded.kind !== "ok") {
    logExtractionError("validate", loaded, ctx.config.configDir);
    worstExitCode = Math.max(worstExitCode, 2);
    continue;
  }
  const result = validateExtraction(
    loaded.flags as Record<string, unknown>,
    ctx.schema,
    { expectedPromptHash: loaded.expectedPromptHash },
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
