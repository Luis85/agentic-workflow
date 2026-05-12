import { test, expect } from "vitest";
import { extractFrontmatter, parseSimpleYaml, replaceGeneratedBlock, toPosix } from "../../scripts/lib/repo.js";

test("parseSimpleYaml handles repository frontmatter subset", () => {
  expect(parseSimpleYaml(`
title: "Example"
count: 3
empty: []
owner: null
labels: ["priority,high", "plain"]
artifacts:
  idea.md: complete
  spec.md: in-progress # inline comment
`)).toEqual({
      title: "Example",
      count: 3,
      empty: [],
      owner: null,
      labels: ["priority,high", "plain"],
      artifacts: {
        "idea.md": "complete",
        "spec.md": "in-progress",
      },
    });
});

test("extractFrontmatter splits raw YAML from body", () => {
  expect(extractFrontmatter("---\nid: TEST-ABC-001\n---\n# Body\n")).toEqual({
    raw: "id: TEST-ABC-001",
    body: "# Body\n",
  });
});

test("replaceGeneratedBlock replaces only named generated content", () => {
  const text = [
    "Before",
    "<!-- BEGIN GENERATED: sample -->",
    "old",
    "<!-- END GENERATED: sample -->",
    "After",
  ].join("\n");

  expect(replaceGeneratedBlock(text, "sample", "new\n")).toBe([
      "Before",
      "<!-- BEGIN GENERATED: sample -->",
      "new",
      "<!-- END GENERATED: sample -->",
      "After",
    ].join("\n"));
});

test("toPosix normalizes Windows separators", () => {
  expect(toPosix("docs\\adr\\README.md")).toBe("docs/adr/README.md");
});

test("parseSimpleYaml unescapes double-quoted strings with embedded quotes and backslashes", () => {
  expect(parseSimpleYaml(`
labels: ["plain", "has \\"quote\\"", "has \\\\ slash"]
title: "say \\"hello\\""
`)).toEqual({
      labels: ["plain", 'has "quote"', "has \\ slash"],
      title: 'say "hello"',
    });
});
