// Shared CLI scaffolding for the multi-target CLIs (plan, report,
// validate-cli). The single-shot `cli.ts` uses a different argv shape
// and is intentionally NOT a consumer of this module.
//
// Why this exists: the defensive-IO surface around extraction files
// (JSON-root validation, prompt-file presence as the binding trigger,
// fail-closed on hash-recompute failure) was duplicated across
// `report.ts` and `validate-cli.ts`. Codex caught the JSON-root issue
// twice and the fail-closed issue twice — once in each CLI — because
// the fix only landed where it was reviewed. Concentrating the bug
// surface here means the next fix lands in one place.

import { existsSync, readFileSync } from "node:fs";
import { join, relative } from "node:path";
import {
  findTarget,
  loadConfig,
  type ResolvedConfig,
  type Target,
} from "./config.js";
import { collectFiles } from "./context.js";
import { loadFlagSchema, type FlagSchema } from "./flag-schema.js";
import { loadRulesFromFile } from "./loader.js";
import { computePromptHash } from "./prompt-hash.js";
import type { ExtractionFlags, LoadedRule } from "./types.js";

// ---------------------------------------------------------------------------
// 1. Argv parsing
// ---------------------------------------------------------------------------

export function takeOpt(argv: string[], flag: string): string | undefined {
  const i = argv.indexOf(flag);
  if (i === -1) return undefined;
  const v = argv[i + 1];
  // Codex round 11 P2: if `--target` (or any --opt) is followed by nothing
  // or by another flag, the caller almost certainly fat-fingered the
  // command. Failing silently makes `--target` default to "all targets",
  // which can overwrite multiple outputs unexpectedly. Throw instead so
  // the CLI exits with a clear error before doing any work.
  if (v === undefined || v.startsWith("-")) {
    throw new Error(
      `Missing value for option '${flag}'. Expected: '${flag} <value>'.`,
    );
  }
  argv.splice(i, 2);
  return v;
}

export function takeFlag(argv: string[], flag: string): boolean {
  const i = argv.indexOf(flag);
  if (i === -1) return false;
  argv.splice(i, 1);
  return true;
}

export interface StandardArgs {
  configPath: string;
  targetFilter: string | undefined;
  quiet: boolean;
  remaining: string[];
}

// Parse the three standard flags every multi-target CLI accepts:
// `--config`, `--target`, `--quiet`. The remaining argv (post-mutation
// by `takeOpt` / `takeFlag`) is returned so the caller can pull off
// its own command-specific flags.
export function parseStandardArgs(argv: string[]): StandardArgs {
  const configPath = takeOpt(argv, "--config") ?? "rule-engine.config.json";
  const targetFilter = takeOpt(argv, "--target");
  const quiet = takeFlag(argv, "--quiet");
  return { configPath, targetFilter, quiet, remaining: argv };
}

// ---------------------------------------------------------------------------
// 2. Context loading
// ---------------------------------------------------------------------------

export interface CliBaseContext {
  config: ResolvedConfig;
  rules: LoadedRule[];
  schema: FlagSchema;
}

export function loadCliBaseContext(configPath: string): CliBaseContext {
  const config = loadConfig(configPath);
  const rules = loadRulesFromFile(config.rulesPath);
  const schema = loadFlagSchema(config.flagSchemaPath);
  return { config, rules, schema };
}

// ---------------------------------------------------------------------------
// 3. Target selection
// ---------------------------------------------------------------------------

export function selectTargets(
  config: ResolvedConfig,
  targetFilter?: string,
): Target[] {
  return targetFilter ? [findTarget(config, targetFilter)] : config.targets;
}

// ---------------------------------------------------------------------------
// 4. Extraction IO with discriminated-union result
// ---------------------------------------------------------------------------

export type ExtractionLoadResult =
  | {
      kind: "ok";
      flags: ExtractionFlags;
      extractionPath: string;
      promptFileExists: boolean;
      expectedPromptHash: string | undefined;
    }
  | { kind: "missing"; targetId: string; extractionPath: string }
  | {
      kind: "invalid-json";
      targetId: string;
      extractionPath: string;
      error: string;
    }
  | {
      kind: "non-object";
      targetId: string;
      extractionPath: string;
      got: string;
    }
  | {
      kind: "hash-unrecomputable";
      targetId: string;
      promptPath: string;
      error: string;
    };

export type ExtractionLoadError = Exclude<
  ExtractionLoadResult,
  { kind: "ok" }
>;

// Load the per-target extraction file, validate it's a JSON object,
// and recompute the prompt hash if a prompt file exists.
//
// Binding trigger = presence of `prompts/<id>.md` (the prompt file),
// NOT the diagnostic sidecar. An operator who deletes the sidecar
// must NOT thereby disable the staleness check (research/12 S2-2).
// Single-shot / fixture flows that bypass the plan step have no
// prompt file, so they keep the legacy no-binding behaviour.
//
// Recomputing the hash (rather than trusting the sidecar) ensures a
// real source-file change always invalidates the extraction. The
// sidecar is plain text and would be trivially pasteable into the
// extraction's __prompt_hash by an operator under deadline pressure
// (critic research/14).
//
// Fail-closed semantics for `hash-unrecomputable` (Codex round 9 P1):
// if the prompt file exists but we cannot read its sources, we surface
// the failure as a distinct error kind rather than silently downgrading
// integrity. The caller is expected to treat this as exit code 2.
export function loadExtractionForTarget(
  target: Target,
  ctx: CliBaseContext,
): ExtractionLoadResult {
  const { config, rules, schema } = ctx;
  const extractionPath = join(
    config.extractionsDirPath,
    `${target.id}.json`,
  );

  if (!existsSync(extractionPath)) {
    return { kind: "missing", targetId: target.id, extractionPath };
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(readFileSync(extractionPath, "utf8"));
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    return {
      kind: "invalid-json",
      targetId: target.id,
      extractionPath,
      error: msg,
    };
  }

  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    const got =
      parsed === null
        ? "null"
        : Array.isArray(parsed)
          ? "array"
          : typeof parsed;
    return {
      kind: "non-object",
      targetId: target.id,
      extractionPath,
      got,
    };
  }

  const flags = parsed as ExtractionFlags;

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
      const msg = err instanceof Error ? err.message : String(err);
      return {
        kind: "hash-unrecomputable",
        targetId: target.id,
        promptPath,
        error: msg,
      };
    }
  }

  return {
    kind: "ok",
    flags,
    extractionPath,
    promptFileExists,
    expectedPromptHash,
  };
}

// ---------------------------------------------------------------------------
// 5. Error-logging helper
// ---------------------------------------------------------------------------

// Emit the per-kind stderr message for a non-`ok` extraction load.
// Message text is preserved byte-for-byte from the original CLIs
// because `test/report-flow.test.ts` and Codex's review comments
// assert specific phrasing. The `name` parameter is the bracketed CLI
// tag ("report" or "validate") — the original strings used these tags.
export function logExtractionError(
  name: string,
  err: ExtractionLoadError,
  configDir: string,
): void {
  switch (err.kind) {
    case "missing": {
      console.error(
        `[${name}] missing extraction for '${err.targetId}': ${relative(configDir, err.extractionPath)}`,
      );
      if (name === "report") {
        console.error(
          `         run: npm run plan -- --target ${err.targetId}  (paste the prompt into your AI tool, save the JSON here)`,
        );
      }
      return;
    }
    case "invalid-json": {
      console.error(
        `[${name}] invalid JSON in ${err.extractionPath}: ${err.error}`,
      );
      return;
    }
    case "non-object": {
      console.error(
        `[${name}] extraction ${err.extractionPath} must be a JSON object (got ${err.got})`,
      );
      return;
    }
    case "hash-unrecomputable": {
      console.error(
        `[${name}] ${err.targetId}: prompt file exists but source files are unreadable (${err.error}). ` +
          `Cannot verify the extraction is not stale. Restore the sources or re-run 'npm run plan'.`,
      );
      return;
    }
  }
}
