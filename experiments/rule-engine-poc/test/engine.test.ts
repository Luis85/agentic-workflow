import { describe, expect, it } from "vitest";
import { evaluate, ENGINE_VERSION } from "../src/engine.js";
import { loadRulesFromString } from "../src/loader.js";
import type { ExtractionFlags } from "../src/types.js";

const sampleRules = `
- id: a-blocked-when-flag-false
  description: blocks when foo=false
  priority: 50
  when:
    all:
      - flag: foo
        eq: false
  then:
    verdict: blocked
    weight: 50
    actions: [fix-foo]

- id: b-ready-when-foo-true-and-count-gt-1
  description: ready when foo true and count > 1
  priority: 10
  when:
    all:
      - flag: foo
        eq: true
      - flag: count
        gt: 1
  then:
    verdict: ready-to-progress
    weight: 100
    actions: [advance]

- id: c-attention-when-tag-in-set
  description: needs attention if tag in list
  priority: 30
  when:
    all:
      - flag: tag
        in: [alpha, beta]
  then:
    verdict: needs-attention
    weight: 20
    actions: [review-tag]
`;

const rules = loadRulesFromString(sampleRules, "engine.test.ts");

describe("engine", () => {
  it("attaches engine version to the result", () => {
    const flags: ExtractionFlags = { foo: true, count: 2 };
    const result = evaluate(rules, flags);
    expect(result.engineVersion).toBe(ENGINE_VERSION);
  });

  it("picks blocked when blocking rule matches, regardless of weight", () => {
    const flags: ExtractionFlags = { foo: false, count: 5 };
    const result = evaluate(rules, flags);
    expect(result.verdict).toBe("blocked");
  });

  it("picks ready-to-progress when only positive rule matches", () => {
    const flags: ExtractionFlags = { foo: true, count: 5 };
    const result = evaluate(rules, flags);
    expect(result.verdict).toBe("ready-to-progress");
  });

  it("picks needs-attention over ready-to-progress (severity-first)", () => {
    const flags: ExtractionFlags = { foo: true, count: 5, tag: "alpha" };
    const result = evaluate(rules, flags);
    expect(result.verdict).toBe("needs-attention");
  });

  it("returns unknown when no rule matches", () => {
    const flags: ExtractionFlags = { foo: true, count: 0 };
    const result = evaluate(rules, flags);
    expect(result.verdict).toBe("unknown");
  });

  it("logs every rule in the audit trail in deterministic order", () => {
    const flags: ExtractionFlags = { foo: true, count: 5, tag: "alpha" };
    const result = evaluate(rules, flags);
    const order = result.evaluations.map((e) => e.rule.id);
    // priority desc, then id asc: a(50) -> c(30) -> b(10)
    expect(order).toEqual([
      "a-blocked-when-flag-false",
      "c-attention-when-tag-in-set",
      "b-ready-when-foo-true-and-count-gt-1",
    ]);
  });

  it("records 'flag missing' reason when extraction lacks a required flag", () => {
    const flags: ExtractionFlags = { foo: true };
    const result = evaluate(rules, flags);
    const ev = result.evaluations.find(
      (e) => e.rule.id === "b-ready-when-foo-true-and-count-gt-1",
    );
    const missing = ev?.conditions.find((c) => c.condition.flag === "count");
    expect(missing?.matched).toBe(false);
    expect(missing?.reason).toBe("flag missing in extraction");
  });

  it("sorts suggested actions alphabetically for determinism", () => {
    const ruleSet = loadRulesFromString(
      `
- id: rule-z
  description: z
  priority: 20
  when:
    all:
      - flag: x
        eq: true
  then:
    verdict: needs-attention
    weight: 10
    actions: [zeta, alpha]
- id: rule-a
  description: a
  priority: 10
  when:
    all:
      - flag: x
        eq: true
  then:
    verdict: needs-attention
    weight: 10
    actions: [mu]
`,
      "action-sort-test",
    );
    const result = evaluate(ruleSet, { x: true });
    expect(result.actions).toEqual(["alpha", "mu", "zeta"]);
  });
});

describe("reproducibility (North Star)", () => {
  // Verdict reproducibility rate is the strategist-recommended North Star:
  // the same flags + the same rule set must always produce the same verdict
  // AND the same audit trail byte-for-byte.
  it("produces an identical result on repeated evaluation", () => {
    const flags: ExtractionFlags = { foo: true, count: 5, tag: "alpha" };
    const a = evaluate(rules, flags);
    const b = evaluate(rules, flags);
    expect(JSON.stringify(a)).toBe(JSON.stringify(b));
  });

  it("rulesetHash changes when a rule changes", () => {
    const rulesV1 = loadRulesFromString(sampleRules, "v1");
    const rulesV2 = loadRulesFromString(
      sampleRules.replace("weight: 50", "weight: 51"),
      "v2",
    );
    const flags: ExtractionFlags = { foo: false, count: 5 };
    expect(evaluate(rulesV1, flags).rulesetHash).not.toBe(
      evaluate(rulesV2, flags).rulesetHash,
    );
  });

  it("flagsHash changes when any flag changes", () => {
    const a = evaluate(rules, { foo: true, count: 5 });
    const b = evaluate(rules, { foo: true, count: 6 });
    expect(a.flagsHash).not.toBe(b.flagsHash);
  });

  it("flagsHash is independent of JSON key ordering", () => {
    // Real extraction outputs may have arbitrary key order.
    // Canonical JSON should neutralise that.
    const a = evaluate(rules, { foo: true, count: 5, tag: "alpha" });
    const b = evaluate(rules, { tag: "alpha", count: 5, foo: true });
    expect(a.flagsHash).toBe(b.flagsHash);
  });
});

describe("exists operator interaction", () => {
  // `exists` participates in the AND-chain rather than short-circuiting.
  const r = loadRulesFromString(
    `
- id: presence-and-value
  description: flag must exist AND equal 5
  priority: 10
  when:
    all:
      - flag: count
        exists: true
        eq: 5
  then:
    verdict: needs-attention
    weight: 10
    actions: [check]
`,
    "exists-and-eq",
  );

  it("requires both exists:true AND the value operator to match", () => {
    expect(evaluate(r, { count: 5 }).verdict).toBe("needs-attention");
  });

  it("rejects when flag exists but value does not match", () => {
    expect(evaluate(r, { count: 6 }).verdict).toBe("unknown");
  });

  it("rejects when flag does not exist", () => {
    expect(evaluate(r, {}).verdict).toBe("unknown");
  });

  it("exists:false with no value op matches absent flag", () => {
    const r2 = loadRulesFromString(
      `
- id: absent-only
  description: flag must be absent
  priority: 10
  when:
    all:
      - flag: ghost
        exists: false
  then:
    verdict: needs-attention
    weight: 10
    actions: [a]
`,
      "exists-false",
    );
    expect(evaluate(r2, {}).verdict).toBe("needs-attention");
    expect(evaluate(r2, { ghost: "boo" }).verdict).toBe("unknown");
  });
});

describe("reason surfacing in audit trail", () => {
  it("emits explicit reason when gt receives a non-number", () => {
    const r = loadRulesFromString(
      `
- id: numeric
  description: numeric
  priority: 10
  when:
    all:
      - flag: count
        gt: 0
  then:
    verdict: blocked
    weight: 1
    actions: []
`,
      "gt-non-number",
    );
    const result = evaluate(r, { count: "five" as unknown as number });
    const ev = result.evaluations[0]!;
    const cond = ev.conditions[0]!;
    expect(cond.matched).toBe(false);
    expect(cond.reason).toMatch(/expected number for 'gt'/);
  });

  it("emits explicit reason when regex receives a non-string", () => {
    const r = loadRulesFromString(
      `
- id: regex
  description: regex
  priority: 10
  when:
    all:
      - flag: tag
        regex: "^x"
  then:
    verdict: blocked
    weight: 1
    actions: []
`,
      "regex-non-string",
    );
    const result = evaluate(r, { tag: 42 as unknown as string });
    const cond = result.evaluations[0]!.conditions[0]!;
    expect(cond.matched).toBe(false);
    expect(cond.reason).toMatch(/expected string for 'regex'/);
  });

  it("does not silently fire when.not against a missing flag", () => {
    const r = loadRulesFromString(
      `
- id: not-missing
  description: blocks unless x is true
  priority: 10
  when:
    not:
      - flag: x
        eq: true
  then:
    verdict: blocked
    weight: 1
    actions: []
`,
      "not-missing",
    );
    // Before fix: rule would fire because the inner eq=true returns matched=false
    // (missing), and not inverts to matched=true. Now we surface the missing reason.
    const result = evaluate(r, {});
    expect(result.verdict).toBe("unknown");
    const cond = result.evaluations[0]!.conditions[0]!;
    expect(cond.matched).toBe(false);
    expect(cond.reason).toMatch(/flag missing/);
  });
});

describe("when-clause operators", () => {
  it("matches 'any' when at least one condition matches", () => {
    const r = loadRulesFromString(
      `
- id: any-rule
  description: any
  priority: 10
  when:
    any:
      - flag: foo
        eq: true
      - flag: bar
        eq: true
  then:
    verdict: needs-attention
    weight: 10
    actions: [a]
`,
      "any-test",
    );
    expect(evaluate(r, { foo: false, bar: true }).verdict).toBe("needs-attention");
    expect(evaluate(r, { foo: false, bar: false }).verdict).toBe("unknown");
  });

  it("matches 'not' as inverse of inner condition", () => {
    const r = loadRulesFromString(
      `
- id: not-rule
  description: not
  priority: 10
  when:
    all:
      - flag: foo
        eq: true
    not:
      - flag: bar
        eq: true
  then:
    verdict: ready-to-progress
    weight: 10
    actions: [ok]
`,
      "not-test",
    );
    expect(evaluate(r, { foo: true, bar: false }).verdict).toBe("ready-to-progress");
    expect(evaluate(r, { foo: true, bar: true }).verdict).toBe("unknown");
  });

  it("regex operator matches string flags", () => {
    const r = loadRulesFromString(
      `
- id: regex-rule
  description: regex
  priority: 10
  when:
    all:
      - flag: slug
        regex: "^claude/"
  then:
    verdict: needs-attention
    weight: 10
    actions: [check-claude-branch]
`,
      "regex-test",
    );
    expect(evaluate(r, { slug: "claude/rule-engine-poc" }).verdict).toBe(
      "needs-attention",
    );
    expect(evaluate(r, { slug: "main" }).verdict).toBe("unknown");
  });
});
