import { describe, expect, it } from "vitest";
import { loadRulesFromString } from "../src/loader.js";

describe("loader", () => {
  it("rejects rules with no when clause", () => {
    expect(() =>
      loadRulesFromString(
        `
- id: r1
  priority: 1
  description: x
  then:
    verdict: blocked
    weight: 1
    actions: []
`,
        "no-when",
      ),
    ).toThrow(/missing 'when'/);
  });

  it("rejects rules with no priority", () => {
    expect(() =>
      loadRulesFromString(
        `
- id: r1
  description: x
  when:
    all:
      - flag: a
        eq: true
  then:
    verdict: blocked
    weight: 1
    actions: []
`,
        "no-priority",
      ),
    ).toThrow(/missing numeric 'priority'/);
  });

  it("rejects rules missing then.weight", () => {
    expect(() =>
      loadRulesFromString(
        `
- id: r1
  priority: 1
  description: x
  when:
    all:
      - flag: a
        eq: true
  then:
    verdict: blocked
    actions: []
`,
        "no-weight",
      ),
    ).toThrow(/invalid 'then\.weight'/);
  });

  it("rejects rules with a misspelled / unknown verdict", () => {
    expect(() =>
      loadRulesFromString(
        `
- id: r1
  priority: 1
  description: x
  when:
    all:
      - flag: a
        eq: true
  then:
    verdict: blokced
    weight: 1
    actions: []
`,
        "bad-verdict",
      ),
    ).toThrow(/unknown 'then\.verdict' 'blokced'/);
  });

  it("rejects rules with a non-array when.any", () => {
    expect(() =>
      loadRulesFromString(
        `
- id: r1
  priority: 1
  description: x
  when:
    any: true
  then:
    verdict: blocked
    weight: 1
    actions: []
`,
        "non-array-any",
      ),
    ).toThrow(/non-array 'when\.any'/);
  });

  it("rejects rules with an empty when.any", () => {
    expect(() =>
      loadRulesFromString(
        `
- id: r1
  priority: 1
  description: x
  when:
    any: []
  then:
    verdict: blocked
    weight: 1
    actions: []
`,
        "empty-any",
      ),
    ).toThrow(/empty 'when\.any'/);
  });

  it("rejects rules with an empty when.all", () => {
    expect(() =>
      loadRulesFromString(
        `
- id: r1
  priority: 1
  description: x
  when:
    all: []
  then:
    verdict: blocked
    weight: 1
    actions: []
`,
        "empty-all",
      ),
    ).toThrow(/empty 'when\.all'/);
  });

  it("rejects rules with a non-array when.all", () => {
    expect(() =>
      loadRulesFromString(
        `
- id: r1
  priority: 1
  description: x
  when:
    all:
      flag: a
      eq: true
  then:
    verdict: blocked
    weight: 1
    actions: []
`,
        "non-array-all",
      ),
    ).toThrow(/non-array 'when\.all'/);
  });

  it("rejects conditions with no operator", () => {
    expect(() =>
      loadRulesFromString(
        `
- id: r1
  priority: 1
  description: x
  when:
    all:
      - flag: ci_passing
        eqq: true
  then:
    verdict: blocked
    weight: 1
    actions: []
`,
        "no-op",
      ),
    ).toThrow(/has no operator/);
  });

  it("rejects conditions missing the flag field", () => {
    expect(() =>
      loadRulesFromString(
        `
- id: r1
  priority: 1
  description: x
  when:
    all:
      - eq: true
  then:
    verdict: blocked
    weight: 1
    actions: []
`,
        "no-flag",
      ),
    ).toThrow(/missing 'flag'/);
  });

  it("rejects exists:false combined with value operators", () => {
    expect(() =>
      loadRulesFromString(
        `
- id: r1
  priority: 1
  description: x
  when:
    all:
      - flag: ghost
        exists: false
        eq: 5
  then:
    verdict: blocked
    weight: 1
    actions: []
`,
        "exists-false-and-eq",
      ),
    ).toThrow(/combines 'exists: false' with value operators/);
  });

  it("rejects rules with weight: 0", () => {
    expect(() =>
      loadRulesFromString(
        `
- id: r1
  priority: 1
  description: x
  when:
    all:
      - flag: a
        eq: true
  then:
    verdict: blocked
    weight: 0
    actions: []
`,
        "weight-zero",
      ),
    ).toThrow(/invalid 'then\.weight' '0'/);
  });

  it("rejects rules with negative weight", () => {
    expect(() =>
      loadRulesFromString(
        `
- id: r1
  priority: 1
  description: x
  when:
    all:
      - flag: a
        eq: true
  then:
    verdict: blocked
    weight: -5
    actions: []
`,
        "weight-negative",
      ),
    ).toThrow(/invalid 'then\.weight'/);
  });

  it("rejects conditions with non-boolean 'exists'", () => {
    expect(() =>
      loadRulesFromString(
        `
- id: r1
  priority: 1
  description: x
  when:
    all:
      - flag: ghost
        exists: "false"
  then:
    verdict: blocked
    weight: 1
    actions: []
`,
        "exists-non-boolean",
      ),
    ).toThrow(/non-boolean 'exists'/);
  });

  it("rejects conditions with non-number 'gt'", () => {
    expect(() =>
      loadRulesFromString(
        `
- id: r1
  priority: 1
  description: x
  when:
    all:
      - flag: count
        gt: "7"
  then:
    verdict: blocked
    weight: 1
    actions: []
`,
        "gt-non-number",
      ),
    ).toThrow(/non-number 'gt'/);
  });

  it("rejects conditions with non-array 'in'", () => {
    expect(() =>
      loadRulesFromString(
        `
- id: r1
  priority: 1
  description: x
  when:
    all:
      - flag: a
        in: foo
  then:
    verdict: blocked
    weight: 1
    actions: []
`,
        "in-non-array",
      ),
    ).toThrow(/non-array 'in'/);
  });

  it("rejects conditions with invalid regex at load time", () => {
    expect(() =>
      loadRulesFromString(
        `
- id: r1
  priority: 1
  description: x
  when:
    all:
      - flag: branch
        regex: "["
  then:
    verdict: blocked
    weight: 1
    actions: []
`,
        "bad-regex",
      ),
    ).toThrow(/invalid regex/);
  });

  it("rejects rule files with duplicate rule ids", () => {
    expect(() =>
      loadRulesFromString(
        `
- id: dup
  description: a
  priority: 10
  when:
    all:
      - flag: x
        eq: true
  then:
    verdict: blocked
    weight: 1
    actions: []
- id: dup
  description: b
  priority: 5
  when:
    all:
      - flag: y
        eq: true
  then:
    verdict: needs-attention
    weight: 1
    actions: []
`,
        "dup-ids",
      ),
    ).toThrow(/Duplicate rule id 'dup'/);
  });

  it("rejects rules with non-string entries in then.actions", () => {
    expect(() =>
      loadRulesFromString(
        `
- id: r1
  priority: 1
  description: x
  when:
    all:
      - flag: a
        eq: true
  then:
    verdict: blocked
    weight: 1
    actions: ["valid-slug", 42]
`,
        "actions-non-string",
      ),
    ).toThrow(/invalid 'then\.actions\[1\]'/);
  });

  it("rejects rules with empty-string entries in then.actions", () => {
    expect(() =>
      loadRulesFromString(
        `
- id: r1
  priority: 1
  description: x
  when:
    all:
      - flag: a
        eq: true
  then:
    verdict: blocked
    weight: 1
    actions: [""]
`,
        "actions-empty-string",
      ),
    ).toThrow(/invalid 'then\.actions\[0\]'/);
  });

  it("rejects conditions with non-finite 'gt'", () => {
    expect(() =>
      loadRulesFromString(
        `
- id: r1
  priority: 1
  description: x
  when:
    all:
      - flag: count
        gt: .nan
  then:
    verdict: blocked
    weight: 1
    actions: [a]
`,
        "gt-nan",
      ),
    ).toThrow(/non-finite 'gt'/);
  });

  it("rejects conditions with infinite 'lt'", () => {
    expect(() =>
      loadRulesFromString(
        `
- id: r1
  priority: 1
  description: x
  when:
    all:
      - flag: count
        lt: .inf
  then:
    verdict: blocked
    weight: 1
    actions: [a]
`,
        "lt-inf",
      ),
    ).toThrow(/non-finite 'lt'/);
  });

  it("rejects rules with non-finite priority", () => {
    expect(() =>
      loadRulesFromString(
        `
- id: r1
  priority: .nan
  description: x
  when:
    all:
      - flag: a
        eq: true
  then:
    verdict: blocked
    weight: 1
    actions: [a]
`,
        "priority-nan",
      ),
    ).toThrow(/non-finite 'priority'/);
  });

  it("rejects rules with infinite priority", () => {
    expect(() =>
      loadRulesFromString(
        `
- id: r1
  priority: .inf
  description: x
  when:
    all:
      - flag: a
        eq: true
  then:
    verdict: blocked
    weight: 1
    actions: [a]
`,
        "priority-inf",
      ),
    ).toThrow(/non-finite 'priority'/);
  });

  it("assigns a stable content hash to each rule", () => {
    const ruleA = loadRulesFromString(
      `
- id: r1
  description: x
  priority: 1
  when:
    all:
      - flag: a
        eq: true
  then:
    verdict: blocked
    weight: 1
    actions: []
`,
      "hash-a",
    );
    const ruleB = loadRulesFromString(
      `
- id: r1
  description: y
  priority: 1
  when:
    all:
      - flag: a
        eq: true
  then:
    verdict: blocked
    weight: 1
    actions: []
`,
      "hash-b",
    );
    // Description is informational, not in the hash payload.
    expect(ruleA[0]!.hash).toBe(ruleB[0]!.hash);
  });
});
