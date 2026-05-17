import { canonicalJson, sha256 } from "./hash.js";
import type {
  Condition,
  ConditionResult,
  ExtractionFlags,
  FlagValue,
  LoadedRule,
  RuleEvaluation,
  Verdict,
  VerdictResult,
  WeightedTally,
  WhenClause,
} from "./types.js";

// Bump on any change to evaluation semantics (operator interaction,
// conflict resolution, audit-trail shape) — see docs/extending.md.
export const ENGINE_VERSION = "0.2.0";

// Severity ordering: a higher-severity verdict wins over a lower-severity one,
// regardless of weight. Weight only breaks ties within a tier and informs
// action prioritisation. This mirrors the article's "scoring tier" idea —
// verdicts are categorical, not numeric.
const SEVERITY_ORDER: readonly Verdict[] = [
  "blocked",
  "needs-attention",
  "ready-to-progress",
  "unknown",
] as const;

function deepEqual(a: unknown, b: unknown): boolean {
  if (a === b) return true;
  if (Array.isArray(a) && Array.isArray(b)) {
    if (a.length !== b.length) return false;
    return a.every((v, i) => deepEqual(v, b[i]));
  }
  return false;
}

function evaluateCondition(
  c: Condition,
  flags: ExtractionFlags,
): ConditionResult {
  const present = Object.prototype.hasOwnProperty.call(flags, c.flag);
  const observed: FlagValue | undefined = present ? flags[c.flag] : undefined;

  const hasValueOp =
    c.eq !== undefined ||
    c.ne !== undefined ||
    c.gt !== undefined ||
    c.lt !== undefined ||
    c.in !== undefined ||
    c.regex !== undefined;

  let matched = true;
  let reason: string | undefined;

  // `exists` participates in the AND-chain rather than short-circuiting,
  // so `exists: true` combined with e.g. `eq: 5` correctly requires both.
  // `exists: false` is only ever valid alone — the loader rejects it
  // combined with value operators (which would have nothing to apply to).
  if (c.exists !== undefined) {
    matched = matched && present === c.exists;
    if (c.exists === false) {
      return { condition: c, matched, observed };
    }
  }

  if (hasValueOp && !present) {
    return {
      condition: c,
      matched: false,
      observed,
      reason: "flag missing in extraction",
    };
  }

  if (c.eq !== undefined) matched = matched && deepEqual(observed, c.eq);
  if (c.ne !== undefined) matched = matched && !deepEqual(observed, c.ne);

  // Numeric and regex operators that observe a wrong-typed value record
  // an explicit reason in the audit trail, so it's clear in the report
  // why the condition didn't match (vs the value just being out of range).
  if (c.gt !== undefined) {
    if (typeof observed !== "number") {
      matched = false;
      reason ??= `expected number for 'gt', got ${typeof observed}`;
    } else if (!(observed > c.gt)) {
      matched = false;
    }
  }
  if (c.lt !== undefined) {
    if (typeof observed !== "number") {
      matched = false;
      reason ??= `expected number for 'lt', got ${typeof observed}`;
    } else if (!(observed < c.lt)) {
      matched = false;
    }
  }
  if (c.in !== undefined) {
    matched = matched && c.in.some((v) => deepEqual(observed, v));
  }
  if (c.regex !== undefined) {
    if (typeof observed !== "string") {
      matched = false;
      reason ??= `expected string for 'regex', got ${typeof observed}`;
    } else if (!new RegExp(c.regex).test(observed)) {
      matched = false;
    }
  }

  return { condition: c, matched, observed, reason };
}

function evaluateWhen(
  when: WhenClause,
  flags: ExtractionFlags,
): { matched: boolean; conditions: ConditionResult[] } {
  const conditions: ConditionResult[] = [];
  let matched = true;

  if (when.all) {
    for (const c of when.all) {
      const r = evaluateCondition(c, flags);
      conditions.push(r);
      if (!r.matched) matched = false;
    }
  }
  if (when.any) {
    const anyResults = when.any.map((c) => evaluateCondition(c, flags));
    conditions.push(...anyResults);
    if (anyResults.length > 0 && !anyResults.some((r) => r.matched)) {
      matched = false;
    }
  }
  if (when.not) {
    for (const c of when.not) {
      const r = evaluateCondition(c, flags);
      // If the inner condition couldn't be evaluated because the flag
      // was missing, the 'not' clause cannot meaningfully invert it.
      // Surface the missing premise rather than silently firing the
      // rule on absence — the reviewer flagged this as silent firing.
      if (r.reason === "flag missing in extraction") {
        conditions.push(r);
        matched = false;
        continue;
      }
      // Record the inverted result so the audit trail shows what we required.
      conditions.push({ ...r, matched: !r.matched });
      if (r.matched) matched = false;
    }
  }

  return { matched, conditions };
}

function emptyTally(): WeightedTally {
  return {
    blocked: 0,
    "needs-attention": 0,
    "ready-to-progress": 0,
    unknown: 0,
  };
}

export function evaluate(
  rules: LoadedRule[],
  flags: ExtractionFlags,
): VerdictResult {
  // Deterministic evaluation order: priority desc, then id asc.
  const sorted = [...rules].sort((a, b) => {
    if (b.priority !== a.priority) return b.priority - a.priority;
    return a.id.localeCompare(b.id);
  });

  const evaluations: RuleEvaluation[] = [];
  const tally = emptyTally();
  const actionSet = new Set<string>();

  for (const rule of sorted) {
    const { matched, conditions } = evaluateWhen(rule.when, flags);
    const ev: RuleEvaluation = { rule, matched, conditions };
    if (matched) {
      tally[rule.then.verdict] += rule.then.weight;
      ev.contribution = {
        verdict: rule.then.verdict,
        weight: rule.then.weight,
        actions: rule.then.actions,
      };
      for (const a of rule.then.actions) actionSet.add(a);
    }
    evaluations.push(ev);
  }

  // Severity-first: pick the highest-severity tier with any weight.
  let verdict: Verdict = "unknown";
  for (const v of SEVERITY_ORDER) {
    if (tally[v] > 0) {
      verdict = v;
      break;
    }
  }

  const actions = [...actionSet].sort();

  const rulesetHash = sha256(
    canonicalJson(sorted.map((r) => ({ id: r.id, hash: r.hash }))),
  );
  const flagsHash = sha256(canonicalJson(flags));

  return {
    verdict,
    weightedTally: tally,
    actions,
    evaluations,
    rulesetHash,
    flagsHash,
    engineVersion: ENGINE_VERSION,
  };
}
