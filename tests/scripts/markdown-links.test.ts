import { test, expect } from "vitest";
import {
  collectAnchors,
  githubSlug,
  isCodeFenceDelimiter,
  linkDiagnostic,
  safeDecode,
  shouldIgnoreTarget,
  slugVariants,
  stripCodeRegions,
  stripInlineCode,
} from "../../scripts/lib/markdown-links.js";

test("collectAnchors follows GitHub-style duplicate heading suffixes", () => {
  const anchors = collectAnchors("# Title\n## A `Code` Heading\n## A Code Heading\n");
  expect(anchors.has("title")).toBe(true);
  expect(anchors.has("a-code-heading")).toBe(true);
  expect(anchors.has("a-code-heading-1")).toBe(true);
});

test("linkDiagnostic returns structured link failure details", () => {
  expect(linkDiagnostic("LINK_ANCHOR", "docs/example.md", 12, "./target.md#missing")).toEqual({
    code: "LINK_ANCHOR",
    path: "docs/example.md",
    line: 12,
    message: "links to missing anchor ./target.md#missing",
  });
});

test("slugVariants covers Unicode dash variants used in existing docs", () => {
  expect([...slugVariants("Alpha — Beta")].sort()).toEqual(["alpha---beta", "alpha--beta"].sort());
});

test("githubSlug removes Markdown punctuation", () => {
  expect(githubSlug("Use `verify` now!")).toBe("Use-verify-now");
});

test("safeDecode reports malformed URI escapes without throwing", () => {
  expect(safeDecode("%E0%A4%A")).toEqual({ ok: false, value: "%E0%A4%A" });
});

test("shouldIgnoreTarget skips external and template-placeholder links", () => {
  expect(shouldIgnoreTarget("https://example.com")).toBe(true);
  expect(shouldIgnoreTarget("specs/<feature-slug>/workflow-state.md")).toBe(true);
  expect(shouldIgnoreTarget("./local.md")).toBe(false);
});

test("stripCodeRegions blanks fenced code blocks while preserving line numbers", () => {
  const input = [
    "before",
    "```",
    "see [text](missing.md) here",
    "```",
    "after [real](./real.md)",
  ].join("\n");
  const stripped = stripCodeRegions(input).split("\n");
  expect(stripped.length).toBe(5);
  expect(stripped[0]).toBe("before");
  expect(stripped[1]).toBe("");
  expect(stripped[2]).toBe("");
  expect(stripped[3]).toBe("");
  expect(stripped[4]).toBe("after [real](./real.md)");
});

test("stripCodeRegions blanks tilde fences and respects fence length", () => {
  const input = ["~~~~", "[x](y.md)", "~~~", "still inside [a](b.md)", "~~~~", "out"].join("\n");
  const stripped = stripCodeRegions(input).split("\n");
  expect(stripped).toEqual(["", "", "", "", "", "out"]);
});

test("stripCodeRegions blanks inline code spans without shifting columns", () => {
  const stripped = stripCodeRegions("see `0027-adopt-shape-b.md` and [real](./real.md)");
  expect(stripped.length).toBe("see `0027-adopt-shape-b.md` and [real](./real.md)".length);
  expect(stripped.includes("0027-adopt-shape-b.md")).toBe(false);
  expect(stripped.endsWith("[real](./real.md)")).toBe(true);
});

test("stripCodeRegions handles nested backtick runs in inline code", () => {
  const stripped = stripCodeRegions("text ``with ` backtick (foo.md)`` rest");
  expect(stripped.includes("foo.md")).toBe(false);
  expect(stripped.startsWith("text ")).toBe(true);
  expect(stripped.endsWith(" rest")).toBe(true);
});

test("stripCodeRegions leaves unmatched backticks alone", () => {
  const stripped = stripCodeRegions("a ` lone backtick and [link](./real.md)");
  expect(stripped).toBe("a ` lone backtick and [link](./real.md)");
});

test("stripCodeRegions treats escaped backticks as literals, not code-span delimiters", () => {
  const stripped = stripCodeRegions("\\`[bad](missing.md)\\` real");
  expect(stripped, "escaped backticks must not blank the link target between them").toBe("\\`[bad](missing.md)\\` real");
});

test("stripCodeRegions still strips spans when an escape is itself escaped", () => {
  const input = "leading \\\\`code (foo.md)` trailing";
  const stripped = stripCodeRegions(input);
  expect(stripped.length).toBe(input.length);
  expect(stripped.includes("foo.md"), "double-backslash leaves backtick unescaped").toBe(false);
  expect(stripped.startsWith("leading \\\\")).toBe(true);
  expect(stripped.endsWith(" trailing")).toBe(true);
});

test("stripCodeRegions blanks fenced blocks nested in block quotes", () => {
  const input = ["> ```", "> [x](missing.md)", "> ```", "after [real](./real.md)"].join("\n");
  const stripped = stripCodeRegions(input).split("\n");
  expect(stripped.length).toBe(4);
  expect(stripped[0]).toBe("");
  expect(stripped[1]).toBe("");
  expect(stripped[2]).toBe("");
  expect(stripped[3]).toBe("after [real](./real.md)");
});

test("stripCodeRegions does not pair backticks across setext underlines or thematic breaks", () => {
  const acrossSetext = ["Title `", "===", "See [bad](missing.md) and `ok`."].join("\n");
  const stripped1 = stripCodeRegions(acrossSetext);
  expect(stripped1.includes("[bad](missing.md)"), "stray backtick before a setext underline must not pair across blocks").toBe(true);
  expect(stripped1.includes("ok")).toBe(false);

  const acrossThematic = ["paragraph `", "---", "after [bad](missing.md) `tail`"].join("\n");
  const stripped2 = stripCodeRegions(acrossThematic);
  expect(stripped2.includes("[bad](missing.md)")).toBe(true);
  expect(stripped2.includes("tail")).toBe(false);

  const acrossThematicAsterisks = ["lead `", "***", "[real](./real.md) `code`"].join("\n");
  const stripped3 = stripCodeRegions(acrossThematicAsterisks);
  expect(stripped3.includes("[real](./real.md)")).toBe(true);
  expect(stripped3.includes("code")).toBe(false);
});

test("stripCodeRegions does not pair backticks across heading or blank-line boundaries", () => {
  const acrossHeading = ["# Title `", "See [bad](missing.md) and `ok`."].join("\n");
  const stripped1 = stripCodeRegions(acrossHeading);
  expect(stripped1.includes("[bad](missing.md)"), "stray backtick in heading must not consume a link in the paragraph below").toBe(true);
  expect(stripped1.includes("ok"), "real inline code in the paragraph is still stripped").toBe(false);

  const acrossBlank = ["leading `paragraph", "", "[real](./real.md) paired `tail"].join("\n");
  const stripped2 = stripCodeRegions(acrossBlank);
  expect(stripped2.includes("[real](./real.md)"), "backticks must not pair across a blank line").toBe(true);
});

test("stripCodeRegions handles inline code spans that cross line boundaries", () => {
  const input = ["before `code", "[x](missing.md)", "end` after"].join("\n");
  const stripped = stripCodeRegions(input);
  expect(stripped.length).toBe(input.length);
  expect(stripped.includes("missing.md"), "link inside multi-line span is blanked").toBe(false);
  expect(stripped.startsWith("before ")).toBe(true);
  expect(stripped.endsWith(" after")).toBe(true);
  expect(stripped.split("\n").length, "newlines are preserved across the span").toBe(3);
});

test("stripCodeRegions rejects backtick fence openers whose info string contains backticks", () => {
  const input = ["```js `inline` style explainer", "after [real](./real.md)"].join("\n");
  const stripped = stripCodeRegions(input).split("\n");
  expect(stripped.length).toBe(2);
  expect(stripped[1], "a backtick line with backtick info string must not open a fence").toBe("after [real](./real.md)");
});

test("isCodeFenceDelimiter identifies opening and closing fenced code block markers", () => {
  expect(isCodeFenceDelimiter("```")).toBe(true);
  expect(isCodeFenceDelimiter("```typescript")).toBe(true);
  expect(isCodeFenceDelimiter("~~~")).toBe(true);
  expect(isCodeFenceDelimiter("~~~~")).toBe(true);
  expect(isCodeFenceDelimiter("``")).toBe(false);
  expect(isCodeFenceDelimiter("not a fence")).toBe(false);
  expect(isCodeFenceDelimiter("  ```")).toBe(false);
});

test("stripInlineCode removes backtick-delimited code spans from a line", () => {
  expect(stripInlineCode("`[text](missing.md)`")).toBe("");
  expect(stripInlineCode("See `[text](path.md)` for details")).toBe("See  for details");
  expect(stripInlineCode("``double-backtick``")).toBe("");
  expect(stripInlineCode("[real](link.md) and `[fake](missing.md)`")).toBe("[real](link.md) and ");
});

test("bare path inside a code fence is not flagged as a broken link (isCodeFenceDelimiter + stripInlineCode guard)", () => {
  const fencedBlock = "```\n[broken](no-such-file.md)\n```";
  const lines = fencedBlock.split("\n");
  const linkPattern = /!?\[[^\]]*?\]\(([^)\s]+(?:\s+"[^"]*")?)\)/g;
  let inFence = false;
  const matches: string[] = [];
  for (const line of lines) {
    if (isCodeFenceDelimiter(line)) { inFence = !inFence; continue; }
    if (inFence) continue;
    for (const m of stripInlineCode(line).matchAll(linkPattern)) matches.push(m[1]);
  }
  expect(matches).toEqual([]);
});

test("stripCodeRegions does not pair backticks across indented code block lines", () => {
  const input = ["lead `", "    indented code", "[bad](missing.md) `ok`"].join("\n");
  const stripped = stripCodeRegions(input);
  expect(stripped.includes("[bad](missing.md)"), "stray opener before indented code must not consume a link after it").toBe(true);
  expect(stripped.includes("ok"), "real inline code after the block is still stripped").toBe(false);
});
