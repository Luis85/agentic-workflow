import { test, expect } from "vitest";
import { parseMarkdown } from "../../scripts/lib/markdown-parser.js";
import { collectAnchors } from "../../scripts/lib/markdown-links.js";
import { collectQualityMetrics } from "../../scripts/lib/quality-metrics.js";

// ──────────────────────────────────────────────────────────────────────────────
// Core parseMarkdown unit tests
// ──────────────────────────────────────────────────────────────────────────────

test("parseMarkdown: doc with frontmatter, links, and headings — all fields populated", () => {
  const input = [
    "---",
    "title: Test Document",
    "status: active",
    "---",
    "# Main Heading",
    "",
    "Some text with a [link one](./docs/file.md) inline.",
    "",
    "## Sub Heading",
    "",
    "Another [link two](https://example.com) here.",
  ].join("\n");

  const doc = parseMarkdown(input);

  expect(doc.frontmatterRaw).toBe("title: Test Document\nstatus: active");
  expect(doc.body).toContain("# Main Heading");

  expect(doc.headings).toHaveLength(2);
  expect(doc.headings[0]).toEqual({ level: 1, text: "Main Heading", line: 1 });
  expect(doc.headings[1]).toEqual({ level: 2, text: "Sub Heading", line: 5 });

  expect(doc.links).toHaveLength(2);
  expect(doc.links[0]).toMatchObject({ text: "link one", href: "./docs/file.md", line: 3 });
  expect(doc.links[1]).toMatchObject({ text: "link two", href: "https://example.com", line: 7 });
});

test("parseMarkdown: doc without frontmatter — frontmatterRaw is null, body equals full text", () => {
  const input = "# Heading\n\nNo frontmatter here. [link](./other.md)\n";

  const doc = parseMarkdown(input);

  expect(doc.frontmatterRaw).toBeNull();
  expect(doc.body).toBe(input.replace(/\r\n/g, "\n"));
  expect(doc.headings).toHaveLength(1);
  expect(doc.headings[0]).toMatchObject({ level: 1, text: "Heading" });
  expect(doc.links).toHaveLength(1);
  expect(doc.links[0]).toMatchObject({ href: "./other.md" });
});

test("parseMarkdown: doc with no links and no headings — empty arrays", () => {
  const input = "---\nkey: value\n---\nJust plain prose, no links or headings.\n";

  const doc = parseMarkdown(input);

  expect(doc.frontmatterRaw).toBe("key: value");
  expect(doc.links).toHaveLength(0);
  expect(doc.headings).toHaveLength(0);
  expect(doc.body).toBe("Just plain prose, no links or headings.\n");
});

test("parseMarkdown: incomplete frontmatter delimiter — treated as body", () => {
  const input = "---\ntitle: Unterminated\n\nParagraph without closing delimiter.";

  const doc = parseMarkdown(input);

  expect(doc.frontmatterRaw).toBeNull();
  expect(doc.body).toBe(input);
});

test("parseMarkdown: line numbers are one-based within the body", () => {
  const input = "---\nfm: yes\n---\nLine 1\n# Heading on line 2\n[link](./x.md) on line 3\n";

  const doc = parseMarkdown(input);

  expect(doc.headings[0].line).toBe(2);
  expect(doc.links[0].line).toBe(3);
});

test("parseMarkdown: multiple links on the same line", () => {
  const input = "[first](a.md) and [second](b.md)\n";

  const doc = parseMarkdown(input);

  expect(doc.links).toHaveLength(2);
  expect(doc.links[0]).toMatchObject({ href: "a.md", line: 1 });
  expect(doc.links[1]).toMatchObject({ href: "b.md", line: 1 });
});

test("parseMarkdown: heading levels 1–6 are all captured", () => {
  const lines = Array.from({ length: 6 }, (_, i) => `${"#".repeat(i + 1)} Level ${i + 1}`);
  const doc = parseMarkdown(lines.join("\n"));

  expect(doc.headings).toHaveLength(6);
  for (let i = 0; i < 6; i += 1) {
    expect(doc.headings[i].level).toBe(i + 1);
    expect(doc.headings[i].text).toBe(`Level ${i + 1}`);
  }
});

test("parseMarkdown: CRLF line endings are normalised", () => {
  const input = "---\r\nkey: val\r\n---\r\n# Title\r\n[link](file.md)\r\n";

  const doc = parseMarkdown(input);

  expect(doc.frontmatterRaw).toBe("key: val");
  expect(doc.headings[0].text).toBe("Title");
  expect(doc.links[0].href).toBe("file.md");
});

// ──────────────────────────────────────────────────────────────────────────────
// Live consumer verification — markdown-links (consumer #1)
// ──────────────────────────────────────────────────────────────────────────────

test("markdown-links consumer: collectAnchors delegates to parseMarkdown.headings", () => {
  // collectAnchors must produce the same anchor set whether or not the
  // document has frontmatter — parseMarkdown.headings drives the extraction.
  const withFrontmatter = "---\ntitle: Doc\n---\n# Title\n## Sub Section\n";
  const withoutFrontmatter = "# Title\n## Sub Section\n";

  const anchorsWithFm = collectAnchors(withFrontmatter);
  const anchorsWithout = collectAnchors(withoutFrontmatter);

  // Both should produce the same heading-derived anchors.
  expect(anchorsWithFm.has("title")).toBe(true);
  expect(anchorsWithFm.has("sub-section")).toBe(true);
  expect(anchorsWithout.has("title")).toBe(true);
  expect(anchorsWithout.has("sub-section")).toBe(true);
});

test("markdown-links consumer: collectAnchors handles duplicate headings via parseMarkdown", () => {
  const markdown = "# Alpha\n## Beta\n## Beta\n## Beta\n";

  const anchors = collectAnchors(markdown);

  expect(anchors.has("alpha")).toBe(true);
  expect(anchors.has("beta")).toBe(true);
  expect(anchors.has("beta-1")).toBe(true);
  expect(anchors.has("beta-2")).toBe(true);
});

// ──────────────────────────────────────────────────────────────────────────────
// Live consumer verification — quality-metrics (consumer #2)
// ──────────────────────────────────────────────────────────────────────────────

test("quality-metrics consumer: collectQualityMetrics returns non-empty workflow metrics", () => {
  // Calling collectQualityMetrics exercises the full collectEarsCoverage path
  // which now uses parseMarkdown(text).body internally. A clean return value
  // (no throw, non-empty arrays) confirms the consumer wiring is intact.
  const metrics = collectQualityMetrics({ feature: "quality-assurance-workflow" });

  expect(metrics).toBeDefined();
  expect(metrics.scope).toBe("feature:quality-assurance-workflow");
  expect(metrics.summary.workflowCount).toBeGreaterThanOrEqual(1);
});
