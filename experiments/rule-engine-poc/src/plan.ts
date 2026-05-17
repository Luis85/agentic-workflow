#!/usr/bin/env node
// `plan` CLI: read config, gather source content for each target, write
// one extraction prompt per target under config.promptsDir. The user
// pastes each prompt into an AI tool to get back structured JSON flags.

import { mkdirSync, writeFileSync } from "node:fs";
import { join, relative } from "node:path";
import { loadConfig, findTarget } from "./config.js";
import { collectFiles } from "./context.js";
import { diffSchemaCoverage, loadFlagSchema } from "./flag-schema.js";
import { loadRulesFromFile } from "./loader.js";
import { buildExtractionPrompt } from "./prompt-builder.js";
import { computePromptHash, hashSidecarPath } from "./prompt-hash.js";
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
const rules = loadRulesFromFile(config.rulesPath);
const schema = loadFlagSchema(config.flagSchemaPath);

// Collect every flag referenced by rules so we can warn on schema drift.
const ruleFlags = new Set<string>();
for (const rule of rules) {
  for (const group of ["all", "any", "not"] as const) {
    for (const c of rule.when[group] ?? []) ruleFlags.add(c.flag);
  }
}
const coverage = diffSchemaCoverage(schema, ruleFlags);
if (coverage.undocumented.length > 0) {
  console.warn(
    `[plan] WARNING: rules reference flags missing from schema: ${coverage.undocumented.join(", ")}`,
  );
}
if (coverage.unused.length > 0) {
  console.warn(
    `[plan] note: schema documents flags no rule references: ${coverage.unused.join(", ")}`,
  );
}

mkdirSync(config.promptsDirPath, { recursive: true });

const targets: Target[] = onlyTarget
  ? [findTarget(config, onlyTarget)]
  : config.targets;

for (const target of targets) {
  const files = collectFiles(target.paths, { baseDir: config.configDir });
  if (files.length === 0) {
    console.warn(
      `[plan] target '${target.id}' resolved zero readable files from paths: ${target.paths.join(", ")}`,
    );
  }
  const promptHash = computePromptHash({
    targetId: target.id,
    files,
    rules,
    flagSchema: schema,
  });
  const prompt = buildExtractionPrompt({
    targetId: target.id,
    targetLabel: target.label,
    flagSchema: schema,
    rules,
    files,
    promptHash,
  });
  const outPath = join(config.promptsDirPath, `${target.id}.md`);
  writeFileSync(outPath, prompt, "utf8");
  writeFileSync(hashSidecarPath(outPath), promptHash + "\n", "utf8");
  const totalBytes = files.reduce((sum, f) => sum + Buffer.byteLength(f.content, "utf8"), 0);
  console.log(
    `[plan] ${target.id}: ${files.length} files (${Math.round(totalBytes / 1024)} KB) -> ${relative(config.configDir, outPath)}  hash=${promptHash.slice(0, 12)}`,
  );
}

console.log("");
console.log("Next step: open each prompt, paste it into an AI tool, save the JSON response to:");
console.log(`  ${relative(config.configDir, config.extractionsDirPath)}/<target-id>.json`);
console.log("Then run: npm run report");
