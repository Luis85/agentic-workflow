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
    ).toThrow(/missing numeric 'then.weight'/);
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
