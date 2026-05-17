#!/usr/bin/env node
// `report` CLI: read config + rules + per-target extractions, run the
// engine, render HTML, optionally open in the browser. Per-target HTML
// is written to config.reportsDir.

import { mkdirSync, writeFileSync } from "node:fs";
import { join, relative, resolve } from "node:path";
import {
  loadCliBaseContext,
  loadExtractionForTarget,
  logExtractionError,
  parseStandardArgs,
  selectTargets,
  takeFlag,
} from "./cli-shared.js";
import { evaluate } from "./engine.js";
import { renderHtmlReport } from "./html-report.js";
import { openInBrowser } from "./open-browser.js";
import { validateExtraction } from "./validate.js";
import { loadActionGlossary, type ActionGlossary } from "./action-glossary.js";
import type { Target } from "./config.js";
import type { Verdict } from "./types.js";

const argv = process.argv.slice(2);
const { configPath, targetFilter, quiet, remaining } = parseStandardArgs(argv);
const noOpen = takeFlag(remaining, "--no-open");
const skipValidate = takeFlag(remaining, "--skip-validate");

const ctx = loadCliBaseContext(configPath);
mkdirSync(ctx.config.reportsDirPath, { recursive: true });

// Action glossary is optional: load when configured, tolerate absence
// or load failure with a stderr warning so the renderer falls back to
// slug-only rendering (research/18).
let actionGlossary: ActionGlossary | undefined;
if (ctx.config.actionGlossaryPath) {
  try {
    actionGlossary = loadActionGlossary(ctx.config.actionGlossaryPath);
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    console.error(
      `[report] WARNING: could not load action glossary at ${ctx.config.actionGlossaryPath}: ${msg}. Falling back to slug-only rendering.`,
    );
  }
}

const targets = selectTargets(ctx.config, targetFilter);

let worstExitCode = 0;
const summary: { target: Target; verdict: Verdict; reportPath: string }[] = [];

for (const target of targets) {
  const loaded = loadExtractionForTarget(target, ctx);
  if (loaded.kind !== "ok") {
    logExtractionError("report", loaded, ctx.config.configDir);
    worstExitCode = Math.max(worstExitCode, 2);
    continue;
  }
  const { flags, extractionPath, expectedPromptHash } = loaded;

  if (skipValidate) {
    console.error(
      `[report] WARNING: --skip-validate is set for '${target.id}'; validation gate disabled. This is for debugging only.`,
    );
  }

  if (!skipValidate) {
    const v = validateExtraction(flags as Record<string, unknown>, ctx.schema, {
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

  const result = evaluate(ctx.rules, flags);
  const html = renderHtmlReport(result, {
    rulesPath: relative(ctx.config.configDir, ctx.config.rulesPath),
    flagsPath: relative(ctx.config.configDir, extractionPath),
    flags,
    generatedAt: new Date().toISOString(),
    promptHash: expectedPromptHash,
    actionGlossary,
    validationStatus: skipValidate ? "skipped" : "validated",
  });
  const reportPath = join(ctx.config.reportsDirPath, `${target.id}.html`);
  writeFileSync(reportPath, html, "utf8");
  summary.push({ target, verdict: result.verdict, reportPath });

  if (!quiet) {
    console.log(
      `[report] ${target.id}: ${result.verdict.toUpperCase()} -> ${relative(ctx.config.configDir, reportPath)}`,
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
if (ctx.config.openBrowser && !noOpen && summary.length > 0) {
  const first = resolve(summary[0]!.reportPath);
  const ok = await openInBrowser(first);
  if (!quiet) {
    console.log("");
    console.log(
      ok
        ? `[report] opened ${relative(ctx.config.configDir, first)} in default browser (best-effort)`
        : `[report] could not spawn a browser; open manually: file://${first}`,
    );
  }
}

process.exitCode = worstExitCode;
