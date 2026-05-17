#!/usr/bin/env node
// `report` CLI: read config + rules + per-target extractions, run the
// engine, render HTML, optionally open in the browser. Per-target HTML
// is written to config.reportsDir.

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, relative, resolve } from "node:path";
import { loadConfig, findTarget } from "./config.js";
import { collectFiles } from "./context.js";
import { evaluate } from "./engine.js";
import { loadFlagSchema } from "./flag-schema.js";
import { loadRulesFromFile } from "./loader.js";
import { renderHtmlReport } from "./html-report.js";
import { openInBrowser } from "./open-browser.js";
import { computePromptHash } from "./prompt-hash.js";
import { validateExtraction } from "./validate.js";
import type { ExtractionFlags, Verdict } from "./types.js";
import type { Target } from "./config.js";

function takeOpt(argv: string[], flag: string): string | undefined {
  const i = argv.indexOf(flag);
  if (i === -1) return undefined;
  const v = argv[i + 1];
  argv.splice(i, 2);
  return v;
}
function takeFlag(argv: string[], flag: string): boolean {
  const i = argv.indexOf(flag);
  if (i === -1) return false;
  argv.splice(i, 1);
  return true;
}

const argv = process.argv.slice(2);
const configPath = takeOpt(argv, "--config") ?? "rule-engine.config.json";
const onlyTarget = takeOpt(argv, "--target");
const noOpen = takeFlag(argv, "--no-open");
const quiet = takeFlag(argv, "--quiet");

const skipValidate = takeFlag(argv, "--skip-validate");

const config = loadConfig(configPath);
const rules = loadRulesFromFile(config.rulesPath);
const schema = loadFlagSchema(config.flagSchemaPath);

mkdirSync(config.reportsDirPath, { recursive: true });

const targets: Target[] = onlyTarget
  ? [findTarget(config, onlyTarget)]
  : config.targets;

let worstExitCode = 0;
const summary: { target: Target; verdict: Verdict; reportPath: string }[] = [];

for (const target of targets) {
  const extractionPath = join(config.extractionsDirPath, `${target.id}.json`);
  if (!existsSync(extractionPath)) {
    console.error(
      `[report] missing extraction for '${target.id}': ${relative(config.configDir, extractionPath)}`,
    );
    console.error(
      `         run: npm run plan -- --target ${target.id}  (paste the prompt into your AI tool, save the JSON here)`,
    );
    worstExitCode = Math.max(worstExitCode, 2);
    continue;
  }

  let flags: ExtractionFlags;
  try {
    const parsed: unknown = JSON.parse(readFileSync(extractionPath, "utf8"));
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      console.error(
        `[report] extraction ${extractionPath} must be a JSON object (got ${parsed === null ? "null" : Array.isArray(parsed) ? "array" : typeof parsed})`,
      );
      worstExitCode = Math.max(worstExitCode, 2);
      continue;
    }
    flags = parsed as ExtractionFlags;
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    console.error(`[report] invalid JSON in ${extractionPath}: ${msg}`);
    worstExitCode = Math.max(worstExitCode, 2);
    continue;
  }

  // Recompute the prompt hash from CURRENT source + rules + schema.
  // Trusting only the sidecar (`prompts/<id>.hash.txt`) would let an
  // operator under deadline pressure paste the sidecar value into the
  // extraction's __prompt_hash to bypass staleness detection — the
  // sidecar is plain text. Recomputing means a real source-file change
  // always invalidates the extraction. Critic research/14 flagged this
  // as the highest-leverage fix in the post-validate workflow.
  //
  // Binding trigger = presence of `prompts/<id>.md` (the prompt file),
  // NOT the diagnostic sidecar. An operator who deletes the sidecar
  // must NOT thereby disable the staleness check (research/12 S2-2).
  // Single-shot / fixture flows that bypass the plan step have no
  // prompt file, so they keep the legacy no-binding behaviour.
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
      // Fail closed (Codex round 9 P1). If we can't recompute the prompt
      // hash but the prompt file exists, silently rendering would let a
      // stale extraction sneak through after source drift. Surface the
      // failure and skip the target rather than downgrade integrity.
      const msg = err instanceof Error ? err.message : String(err);
      console.error(
        `[report] ${target.id}: prompt file exists but source files are unreadable (${msg}). ` +
          `Cannot verify the extraction is not stale. Restore the sources or re-run 'npm run plan'.`,
      );
      worstExitCode = Math.max(worstExitCode, 2);
      continue;
    }
  }

  if (skipValidate) {
    console.error(
      `[report] WARNING: --skip-validate is set for '${target.id}'; validation gate disabled. This is for debugging only.`,
    );
  }

  if (!skipValidate) {
    const v = validateExtraction(flags as Record<string, unknown>, schema, {
      expectedPromptHash,
    });
    if (!v.ok) {
      console.error(
        `[report] ${target.id}: extraction failed validation (${v.errors.length} error(s)):`,
      );
      for (const e of v.errors) {
        console.error(`  ERROR ${e.code}${e.path ? ` (${e.path})` : ""}: ${e.message}`);
      }
      console.error(
        `[report] re-run with --skip-validate to render anyway, or fix the extraction and try again`,
      );
      worstExitCode = Math.max(worstExitCode, 2);
      continue;
    }
    if (!quiet && v.warnings.length > 0) {
      for (const w of v.warnings) {
        console.warn(`[report] ${target.id} warn ${w.code}${w.path ? ` (${w.path})` : ""}: ${w.message}`);
      }
    }
  }

  const result = evaluate(rules, flags);
  const html = renderHtmlReport(result, {
    rulesPath: relative(config.configDir, config.rulesPath),
    flagsPath: relative(config.configDir, extractionPath),
    flags,
    generatedAt: new Date().toISOString(),
    promptHash: expectedPromptHash,
  });
  const reportPath = join(config.reportsDirPath, `${target.id}.html`);
  writeFileSync(reportPath, html, "utf8");
  summary.push({ target, verdict: result.verdict, reportPath });

  if (!quiet) {
    console.log(
      `[report] ${target.id}: ${result.verdict.toUpperCase()} -> ${relative(config.configDir, reportPath)}`,
    );
  }
  if (result.verdict === "blocked") {
    worstExitCode = Math.max(worstExitCode, 1);
  }
}

if (!quiet && summary.length > 0) {
  console.log("");
  console.log("Summary:");
  for (const s of summary) {
    console.log(`  ${s.verdict.padEnd(20)} ${s.target.label}`);
  }
}

// Best-effort browser open. Only opens the first report when multiple
// targets are present; rest are linked from console paths.
if (config.openBrowser && !noOpen && summary.length > 0) {
  const first = resolve(summary[0]!.reportPath);
  const ok = await openInBrowser(first);
  if (!quiet) {
    console.log("");
    console.log(
      ok
        ? `[report] opened ${relative(config.configDir, first)} in default browser (best-effort)`
        : `[report] could not spawn a browser; open manually: file://${first}`,
    );
  }
}

process.exitCode = worstExitCode;
