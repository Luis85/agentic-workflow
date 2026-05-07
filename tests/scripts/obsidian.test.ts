import { test, expect } from "vitest";
import { fixObsidianFrontmatter, fixObsidianFrontmatterBlock, obsidianDiagnosticsForFrontmatter } from "../../scripts/lib/obsidian.js";

test("obsidian frontmatter accepts readable repository YAML", () => {
  expect(obsidianDiagnosticsForFrontmatter(
      "specs/example/workflow-state.md",
      [
        "feature: example",
        "status: active",
        "artifacts:",
        "  idea.md: complete",
        "  requirements.md: in-progress",
        "tags: [workflow, quality]",
      ].join("\n"),
    )).toEqual([]);
});

test("obsidian frontmatter rejects duplicate and malformed properties", () => {
  expect(obsidianDiagnosticsForFrontmatter(
      "docs/example.md",
      [
        "title: Example",
        "title: Duplicate",
        "bad key: value",
        "owner:value",
        "  too: deep",
        "link: [[Unquoted Link]]",
        "links: [trace, [[Inline Link]]]",
        "refs:",
        "  - [[List Link]]",
        "  - task # [[Comment Link]]",
        "apostrophe_links: [don't [[Apostrophe Link]]]",
      ].join("\n"),
    )).toEqual([
      {
        code: "OBS_PROPERTY_DUPLICATE",
        path: "docs/example.md",
        line: 3,
        message: "property title duplicates the property on line 2",
      },
      {
        code: "OBS_PROPERTY_NAME",
        path: "docs/example.md",
        line: 4,
        message: "property names must use only letters, numbers, underscores, or hyphens",
      },
      {
        code: "OBS_PROPERTY_SYNTAX",
        path: "docs/example.md",
        line: 5,
        message: "property names must be followed by a colon and a space",
      },
      {
        code: "OBS_PROPERTY_LINK_QUOTE",
        path: "docs/example.md",
        line: 7,
        message: "internal links in property values must be quoted for Obsidian Properties",
      },
      {
        code: "OBS_PROPERTY_LINK_QUOTE",
        path: "docs/example.md",
        line: 8,
        message: "internal links in list property values must be quoted for Obsidian Properties",
      },
      {
        code: "OBS_PROPERTY_LINK_QUOTE",
        path: "docs/example.md",
        line: 10,
        message: "internal links in list property values must be quoted for Obsidian Properties",
      },
      {
        code: "OBS_PROPERTY_LINK_QUOTE",
        path: "docs/example.md",
        line: 12,
        message: "internal links in list property values must be quoted for Obsidian Properties",
      },
    ]);
});

test("obsidian frontmatter rejects JSON-style metadata", () => {
  expect(obsidianDiagnosticsForFrontmatter("docs/example.md", '{"title":"Example"}')).toEqual([
    {
      code: "OBS_FRONTMATTER_JSON",
      path: "docs/example.md",
      line: 2,
      message: "frontmatter must use readable YAML properties, not JSON-style metadata",
    },
  ]);
});

test("fixObsidianFrontmatterBlock quotes scalar wikilinks and preserves comments", () => {
  expect(fixObsidianFrontmatterBlock(
      [
        "title: Example",
        "related: [[Some Note]] # human context",
        "aliases: [trace, [[Inline Link]], \"[[Already safe]\"]]",
        "apostrophe_links: [don't [[Apostrophe Link]]]",
        "refs:",
        "  - [[List Link]] # list context",
        "  - task # [[Comment Link]]",
        "nested:",
        "  link: [[Nested Note]]",
      ].join("\n"),
    )).toBe([
      "title: Example",
      "related: \"[[Some Note]]\" # human context",
      "aliases: [trace, \"[[Inline Link]]\", \"[[Already safe]\"]]",
      "apostrophe_links: [don't \"[[Apostrophe Link]]\"]",
      "refs:",
      "  - \"[[List Link]]\" # list context",
      "  - task # [[Comment Link]]",
      "nested:",
      "  link: [[Nested Note]]",
    ].join("\n"));
});

test("fixObsidianFrontmatter rewrites only valid frontmatter blocks", () => {
  expect(fixObsidianFrontmatter("---\nlink: [[Note]]\n---\n# Body\n")).toEqual({
    text: "---\nlink: \"[[Note]]\"\n---\n# Body\n",
    changed: true,
  });

  expect(fixObsidianFrontmatter("# Body\nlink: [[Note]]\n")).toEqual({
    text: "# Body\nlink: [[Note]]\n",
    changed: false,
  });
});

test("fixObsidianFrontmatter preserves CRLF when no metadata changes", () => {
  const text = "---\r\ntitle: Example\r\n---\r\n# Body\r\n";

  expect(fixObsidianFrontmatter(text)).toEqual({
    text,
    changed: false,
  });
});

test("fixObsidianFrontmatter preserves CRLF when repairing metadata", () => {
  expect(fixObsidianFrontmatter("---\r\nlink: [[Note]]\r\n---\r\n# Body\r\n")).toEqual({
    text: "---\r\nlink: \"[[Note]]\"\r\n---\r\n# Body\r\n",
    changed: true,
  });
});
