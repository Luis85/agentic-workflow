import { describe, expect, it } from "vitest";
import { buildExtractionPrompt } from "../src/prompt-builder.js";
import { loadRulesFromString } from "../src/loader.js";
import type { FlagSchema } from "../src/flag-schema.js";

const schema: FlagSchema = {
  ci_passing: {
    type: "boolean",
    description: "CI is green",
    example: true,
  },
};

const rules = loadRulesFromString(
  `
- id: gate
  description: blocks when ci fails
  priority: 10
  when:
    all:
      - flag: ci_passing
        eq: false
  then:
    verdict: blocked
    weight: 100
    actions: [kick-ci]
`,
  "prompt-builder-test",
);

const baseInput = {
  targetId: "alpha",
  targetLabel: "Alpha target",
  flagSchema: schema,
  rules,
  files: [
    {
      absolutePath: "/abs/alpha/README.md",
      relativePath: "alpha/README.md",
      bytes: 10,
      truncated: false,
      content: "Hello world\n",
    },
  ],
};

describe("buildExtractionPrompt", () => {
  it("includes the role, schema, and forbidden-fields list", () => {
    const prompt = buildExtractionPrompt(baseInput);
    expect(prompt).toContain("evidence extractor");
    expect(prompt).toContain("Do NOT include any of these fields");
    expect(prompt).toContain("`verdict`");
    expect(prompt).toContain("`assessment`");
    expect(prompt).toContain("`conclusion`");
  });

  it("ends with an open <output> tag as a forcing function", () => {
    const prompt = buildExtractionPrompt(baseInput);
    expect(prompt.trim().endsWith("<output>")).toBe(true);
  });

  it("inlines each file's content in its own fenced block", () => {
    const prompt = buildExtractionPrompt(baseInput);
    expect(prompt).toContain("alpha/README.md");
    expect(prompt).toContain("Hello world");
  });

  it("renders the response template using each flag's example value", () => {
    const prompt = buildExtractionPrompt(baseInput);
    expect(prompt).toContain('"ci_passing": true');
  });

  it("marks truncated files in the heading", () => {
    const prompt = buildExtractionPrompt({
      ...baseInput,
      files: [{ ...baseInput.files[0]!, truncated: true }],
    });
    expect(prompt).toContain("_(truncated)_");
  });
});
