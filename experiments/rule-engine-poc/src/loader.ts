import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import yaml from "js-yaml";
import { canonicalJson, sha256 } from "./hash.js";
import { VERDICTS } from "./types.js";
import type { LoadedRule, Rule } from "./types.js";

export function loadRulesFromFile(filePath: string): LoadedRule[] {
  const abs = resolve(filePath);
  const raw = readFileSync(abs, "utf8");
  const parsed = yaml.load(raw);
  if (!Array.isArray(parsed)) {
    throw new Error(`Rule file ${filePath} must be a YAML list of rules`);
  }
  const rules = parsed.map((rule, index) =>
    normalize(rule as Rule, abs, index),
  );
  assertUniqueIds(rules, abs);
  return rules;
}

export function loadRulesFromString(
  source: string,
  sourceLabel = "<inline>",
): LoadedRule[] {
  const parsed = yaml.load(source);
  if (!Array.isArray(parsed)) {
    throw new Error(`Rule source must be a YAML list of rules`);
  }
  const rules = parsed.map((rule, index) =>
    normalize(rule as Rule, sourceLabel, index),
  );
  assertUniqueIds(rules, sourceLabel);
  return rules;
}

function assertUniqueIds(rules: LoadedRule[], where: string): void {
  const seen = new Set<string>();
  for (const r of rules) {
    if (seen.has(r.id)) {
      throw new Error(`Duplicate rule id '${r.id}' in ${where}`);
    }
    seen.add(r.id);
  }
}

function normalize(
  rule: Rule,
  sourceFile: string,
  sourceIndex: number,
): LoadedRule {
  validate(rule, sourceFile, sourceIndex);
  const hashable = {
    id: rule.id,
    priority: rule.priority,
    when: rule.when,
    then: rule.then,
  };
  const hash = sha256(canonicalJson(hashable));
  return { ...rule, hash, sourceFile, sourceIndex };
}

function validate(
  rule: Rule,
  sourceFile: string,
  sourceIndex: number,
): void {
  const where = `${sourceFile}#${sourceIndex}`;
  if (!rule.id || typeof rule.id !== "string") {
    throw new Error(`Rule at ${where} missing required string 'id'`);
  }
  if (!rule.when || typeof rule.when !== "object") {
    throw new Error(`Rule '${rule.id}' missing 'when' clause`);
  }
  if (!rule.when.all && !rule.when.any && !rule.when.not) {
    throw new Error(
      `Rule '${rule.id}' must have at least one of 'when.all', 'when.any', 'when.not'`,
    );
  }
  for (const group of ["all", "any", "not"] as const) {
    const value = rule.when[group];
    if (value === undefined) continue;
    if (!Array.isArray(value)) {
      throw new Error(
        `Rule '${rule.id}' has non-array 'when.${group}' (got ${typeof value})`,
      );
    }
    if (value.length === 0) {
      // Empty `all` is vacuously true, empty `any` is vacuously false,
      // empty `not` is vacuously true — all surprising. Force the
      // author to express intent explicitly by omitting the group.
      throw new Error(
        `Rule '${rule.id}' has empty 'when.${group}' — omit the group instead`,
      );
    }
    validateConditions(value, group, rule.id);
  }
  if (!rule.then || typeof rule.then !== "object") {
    throw new Error(`Rule '${rule.id}' missing 'then' clause`);
  }
  if (!rule.then.verdict) {
    throw new Error(`Rule '${rule.id}' missing 'then.verdict'`);
  }
  if (!(VERDICTS as readonly string[]).includes(rule.then.verdict)) {
    throw new Error(
      `Rule '${rule.id}' has unknown 'then.verdict' '${rule.then.verdict}'. ` +
        `Expected one of: ${VERDICTS.join(", ")}.`,
    );
  }
  if (
    typeof rule.then.weight !== "number" ||
    !Number.isFinite(rule.then.weight) ||
    rule.then.weight <= 0
  ) {
    throw new Error(
      `Rule '${rule.id}' has invalid 'then.weight' '${String(rule.then.weight)}' — ` +
        `must be a positive finite number (a 'blocked' rule with weight 0 ` +
        `would contribute no tally and silently bypass the gate)`,
    );
  }
  if (!Array.isArray(rule.then.actions)) {
    throw new Error(`Rule '${rule.id}' missing 'then.actions' array`);
  }
  // Codex round 14 P2: every action must be a non-empty string slug.
  // Non-string entries flow into the HTML reporter as unrecognised
  // tokens that can't map to a glossary entry, undermining the
  // remediation guidance the verdict is meant to provide.
  for (let i = 0; i < rule.then.actions.length; i++) {
    const a = rule.then.actions[i];
    if (typeof a !== "string" || a.length === 0) {
      throw new Error(
        `Rule '${rule.id}' has invalid 'then.actions[${i}]' (got ${typeof a}); ` +
          `every action must be a non-empty string slug`,
      );
    }
  }
  if (typeof rule.priority !== "number") {
    throw new Error(`Rule '${rule.id}' missing numeric 'priority'`);
  }
  // Codex round 15 P2: NaN/Infinity priorities silently break the
  // documented sort order (b.priority - a.priority returns NaN, treated
  // as 0), reordering the audit trail unpredictably. Same fail-fast
  // discipline as weight + gt + lt.
  if (!Number.isFinite(rule.priority)) {
    throw new Error(
      `Rule '${rule.id}' has non-finite 'priority' (got ${String(rule.priority)})`,
    );
  }
}

const CONDITION_OPS = [
  "eq",
  "ne",
  "gt",
  "lt",
  "in",
  "regex",
  "exists",
] as const;

function validateConditions(
  conditions: unknown[],
  group: string,
  ruleId: string,
): void {
  for (let i = 0; i < conditions.length; i++) {
    const where = `condition #${i} in 'when.${group}'`;
    const c = conditions[i];
    if (!c || typeof c !== "object") {
      throw new Error(`Rule '${ruleId}' ${where} is not an object`);
    }
    const cond = c as Record<string, unknown>;
    if (typeof cond.flag !== "string" || cond.flag.length === 0) {
      throw new Error(`Rule '${ruleId}' ${where} missing 'flag' (string)`);
    }
    const opsPresent = CONDITION_OPS.filter((op) => cond[op] !== undefined);
    if (opsPresent.length === 0) {
      throw new Error(
        `Rule '${ruleId}' ${where} has no operator. ` +
          `Expected at least one of: ${CONDITION_OPS.join(", ")}.`,
      );
    }
    // `exists: false` asserts the flag is absent, so value operators on
    // the same condition would have no observation to apply to.
    // Reject the combination at load time rather than allow ambiguity.
    if (cond.exists === false && opsPresent.length > 1) {
      throw new Error(
        `Rule '${ruleId}' ${where} combines 'exists: false' with ` +
          `value operators (${opsPresent.filter((op) => op !== "exists").join(", ")}) ` +
          `— these are mutually exclusive`,
      );
    }
    if ("in" in cond && !Array.isArray(cond.in)) {
      throw new Error(
        `Rule '${ruleId}' ${where} has non-array 'in' (got ${typeof cond.in})`,
      );
    }
    if ("exists" in cond && typeof cond.exists !== "boolean") {
      throw new Error(
        `Rule '${ruleId}' ${where} has non-boolean 'exists' (got ${typeof cond.exists}) — must be true or false`,
      );
    }
    for (const numOp of ["gt", "lt"] as const) {
      if (numOp in cond) {
        const v = cond[numOp];
        if (typeof v !== "number") {
          throw new Error(
            `Rule '${ruleId}' ${where} has non-number '${numOp}' (got ${typeof v})`,
          );
        }
        // Codex round 14 P2: NaN and Infinity are technically `number`
        // but corrupt comparisons silently (every NaN comparison is
        // false). Reject at load time alongside other malformed input.
        if (!Number.isFinite(v)) {
          throw new Error(
            `Rule '${ruleId}' ${where} has non-finite '${numOp}' (got ${String(v)})`,
          );
        }
      }
    }
    if (typeof cond.regex === "string") {
      try {
        new RegExp(cond.regex);
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err);
        throw new Error(
          `Rule '${ruleId}' ${where} has invalid regex '${cond.regex}': ${msg}`,
        );
      }
    } else if ("regex" in cond) {
      throw new Error(
        `Rule '${ruleId}' ${where} has non-string 'regex' (got ${typeof cond.regex})`,
      );
    }
  }
}
