import { describe, expect, it } from "vitest";
import { computePromptHash, hashSidecarPath } from "../src/prompt-hash.js";
import { loadRulesFromString } from "../src/loader.js";
import type { FlagSchema } from "../src/flag-schema.js";

const schema: FlagSchema = {
  foo: { type: "boolean", description: "foo", example: true },
};
const rules = loadRulesFromString(
  `
- id: r
  description: x
  priority: 1
  when:
    all:
      - flag: foo
        eq: true
  then:
    verdict: blocked
    weight: 1
    actions: []
`,
  "hash-test",
);
const files = [
  {
    absolutePath: "/abs/a.md",
    relativePath: "a.md",
    bytes: 5,
    truncated: false,
    content: "hello",
  },
  {
    absolutePath: "/abs/b.md",
    relativePath: "b.md",
    bytes: 5,
    truncated: false,
    content: "world",
  },
];

describe("computePromptHash", () => {
  it("produces the same hash for identical inputs", () => {
    const a = computePromptHash({ targetId: "t", files, rules, flagSchema: schema });
    const b = computePromptHash({ targetId: "t", files, rules, flagSchema: schema });
    expect(a).toBe(b);
  });

  it("is independent of input file order", () => {
    const a = computePromptHash({
      targetId: "t",
      files,
      rules,
      flagSchema: schema,
    });
    const b = computePromptHash({
      targetId: "t",
      files: [...files].reverse(),
      rules,
      flagSchema: schema,
    });
    expect(a).toBe(b);
  });

  it("changes when a file's content changes", () => {
    const a = computePromptHash({ targetId: "t", files, rules, flagSchema: schema });
    const b = computePromptHash({
      targetId: "t",
      files: [{ ...files[0]!, content: "different" }, files[1]!],
      rules,
      flagSchema: schema,
    });
    expect(a).not.toBe(b);
  });

  it("changes when the schema changes", () => {
    const a = computePromptHash({ targetId: "t", files, rules, flagSchema: schema });
    const b = computePromptHash({
      targetId: "t",
      files,
      rules,
      flagSchema: {
        ...schema,
        bar: { type: "number", description: "bar", example: 1 },
      },
    });
    expect(a).not.toBe(b);
  });

  it("changes when the target id changes", () => {
    const a = computePromptHash({ targetId: "t1", files, rules, flagSchema: schema });
    const b = computePromptHash({ targetId: "t2", files, rules, flagSchema: schema });
    expect(a).not.toBe(b);
  });
});

describe("hashSidecarPath", () => {
  it("swaps .md for .hash.txt", () => {
    expect(hashSidecarPath("/x/prompts/foo.md")).toBe("/x/prompts/foo.hash.txt");
  });
});
