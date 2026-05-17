// Validates an extraction (pasted LLM JSON output) against the flag
// schema, the forbidden-fields list, and optionally a prompt-binding
// hash. Surfaces issues loudly rather than letting bad input launder
// into a hashed, replayable-looking verdict.
//
// This is the gate the critic (research/07) and analyst (research/10)
// independently flagged as the riskiest missing piece: without it,
// LLM output that drifts from the schema becomes a reproducible-looking
// audit trail of a bogus decision.

import type { FlagSchema, FlagType } from "./flag-schema.js";

// Verdict-shaped field names the LLM might "helpfully" emit. The engine
// produces the verdict, not the LLM — so seeing any of these is a sign
// the prompt wasn't followed.
export const FORBIDDEN_FIELDS = [
  "verdict",
  "assessment",
  "conclusion",
  "summary",
  "recommendation",
  "rationale",
  "analysis",
] as const;

// The magic field the LLM is asked to copy back so we can detect
// extractions produced against a stale prompt.
export const PROMPT_HASH_FIELD = "__prompt_hash";

export type ValidationSeverity = "error" | "warning";

export interface ValidationIssue {
  severity: ValidationSeverity;
  code: string;
  message: string;
  path?: string;
}

export interface ValidationResult {
  ok: boolean;
  errors: ValidationIssue[];
  warnings: ValidationIssue[];
}

export interface ValidateOptions {
  expectedPromptHash?: string;
}

export function validateExtraction(
  flags: Record<string, unknown>,
  schema: FlagSchema,
  options: ValidateOptions = {},
): ValidationResult {
  const errors: ValidationIssue[] = [];
  const warnings: ValidationIssue[] = [];

  for (const field of FORBIDDEN_FIELDS) {
    if (field in flags) {
      errors.push({
        severity: "error",
        code: "forbidden-field",
        path: field,
        message:
          `Field '${field}' is verdict-shaped — the engine produces the verdict, the LLM only emits flags. ` +
          `Re-run the AI extraction and ensure it does not include this field.`,
      });
    }
  }

  if (options.expectedPromptHash !== undefined) {
    const seen = flags[PROMPT_HASH_FIELD];
    if (seen === undefined) {
      errors.push({
        severity: "error",
        code: "missing-prompt-hash",
        path: PROMPT_HASH_FIELD,
        message:
          `Extraction is missing '${PROMPT_HASH_FIELD}'. Current prompt hash: ${options.expectedPromptHash}. ` +
          `Re-run 'npm run plan' and re-extract.`,
      });
    } else if (typeof seen !== "string" || seen !== options.expectedPromptHash) {
      errors.push({
        severity: "error",
        code: "stale-extraction",
        path: PROMPT_HASH_FIELD,
        message:
          `Extraction is stale: '${PROMPT_HASH_FIELD}' is '${String(seen)}', current prompt is '${options.expectedPromptHash}'. ` +
          `Source files or rules changed since extraction was produced — re-run 'npm run plan' and re-extract.`,
      });
    }
  }

  for (const [key, value] of Object.entries(flags)) {
    if ((FORBIDDEN_FIELDS as readonly string[]).includes(key)) continue;
    if (key === PROMPT_HASH_FIELD) continue;
    const entry = schema[key];
    if (!entry) {
      warnings.push({
        severity: "warning",
        code: "unknown-flag",
        path: key,
        message: `Flag '${key}' is not documented in flag-schema.yaml. The engine will ignore it.`,
      });
      continue;
    }
    if (value === null) {
      // Codex round 16 P1: previously a warning, but the engine's
      // `hasOwnProperty` presence check treats null as PRESENT — so
      // `exists`/`ne` rules behave differently against {flag: null}
      // than against {} despite the validator's old "null ≈ missing"
      // claim. The right fix is to refuse null at the gate so the
      // engine never sees it; LLMs are instructed to omit unknowns.
      errors.push({
        severity: "error",
        code: "null-value-not-allowed",
        path: key,
        message:
          `Flag '${key}' is null; omit the field instead. ` +
          `The engine's presence check treats null as PRESENT, which can ` +
          `silently change verdicts for rules using 'exists' or 'ne'.`,
      });
      continue;
    }
    const typeProblem = checkType(value, entry.type);
    if (typeProblem) {
      errors.push({
        severity: "error",
        code: "type-mismatch",
        path: key,
        message: `Flag '${key}' expected '${entry.type}', got ${typeProblem} (${formatObserved(value)}).`,
      });
      continue;
    }
    if (entry.allowed_values && !entry.allowed_values.some((v) => deepEqual(v, value))) {
      errors.push({
        severity: "error",
        code: "disallowed-value",
        path: key,
        message:
          `Flag '${key}' value ${JSON.stringify(value)} is not in allowed_values ${JSON.stringify(entry.allowed_values)}.`,
      });
    }
  }

  return { ok: errors.length === 0, errors, warnings };
}

function checkType(value: unknown, type: FlagType): string | null {
  switch (type) {
    case "boolean":
      return typeof value === "boolean" ? null : typeof value;
    case "number":
      if (typeof value !== "number") return typeof value;
      if (!Number.isFinite(value)) return "non-finite number (NaN or Infinity)";
      return null;
    case "string":
      return typeof value === "string" ? null : typeof value;
    case "string[]": {
      if (!Array.isArray(value)) return typeof value;
      const bad = value.findIndex((v) => typeof v !== "string");
      return bad === -1 ? null : `array with non-string at index ${bad}`;
    }
    default:
      return `unknown schema type '${type as string}'`;
  }
}

// Renders the observed value in a type-mismatch error message so the user
// can see what they actually emitted. Strings are quoted; arrays/objects
// are JSON-stringified and capped so a giant blob doesn't drown the message.
const OBSERVED_MAX_LEN = 80;
function formatObserved(value: unknown): string {
  if (typeof value === "string") return truncate(JSON.stringify(value));
  if (typeof value === "number" || typeof value === "boolean") return String(value);
  if (value === undefined) return "undefined";
  try {
    return truncate(JSON.stringify(value));
  } catch {
    return truncate(String(value));
  }
}

function truncate(s: string): string {
  if (s.length <= OBSERVED_MAX_LEN) return s;
  return `${s.slice(0, OBSERVED_MAX_LEN - 1)}…`;
}

function deepEqual(a: unknown, b: unknown): boolean {
  if (a === b) return true;
  if (Array.isArray(a) && Array.isArray(b)) {
    return a.length === b.length && a.every((v, i) => deepEqual(v, b[i]));
  }
  return false;
}
