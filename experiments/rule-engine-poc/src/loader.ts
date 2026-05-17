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
  return parsed.map((rule, index) =>
    normalize(rule as Rule, abs, index),
  );
}

export function loadRulesFromString(
  source: string,
  sourceLabel = "<inline>",
): LoadedRule[] {
  const parsed = yaml.load(source);
  if (!Array.isArray(parsed)) {
    throw new Error(`Rule source must be a YAML list of rules`);
  }
  return parsed.map((rule, index) =>
    normalize(rule as Rule, sourceLabel, index),
  );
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
  if (typeof rule.then.weight !== "number") {
    throw new Error(`Rule '${rule.id}' missing numeric 'then.weight'`);
  }
  if (!Array.isArray(rule.then.actions)) {
    throw new Error(`Rule '${rule.id}' missing 'then.actions' array`);
  }
  if (typeof rule.priority !== "number") {
    throw new Error(`Rule '${rule.id}' missing numeric 'priority'`);
  }
}
