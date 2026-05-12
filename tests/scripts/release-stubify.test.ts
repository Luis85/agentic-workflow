import { test, expect } from "vitest";
import {
  stubifyDoc,
  STUB_FRONTMATTER_KEYS,
  STUB_TODO_MARKER,
} from "../../scripts/lib/release-stubify.js";

const BUILT_UP_DOC = `---
title: Branching model
folder: docs
description: How topic branches integrate.
entry_point: false
---

# Branching model

A small, opinionated model designed to make automated review work without surprises.

## The branches

Pick **one** of the two shapes below for your project.

### Shape A — single integration branch

Long built-up content with examples here.

\`\`\`
# This is shell, not a heading
\`\`\`

## Verify gate

Run \`npm run verify\` before push.
`;

test("stubifyDoc emits frontmatter with all required keys", () => {
  const result = stubifyDoc({ path: "docs/branching.md", text: BUILT_UP_DOC });
  for (const key of STUB_FRONTMATTER_KEYS) {
    expect(result.text, `expected frontmatter key \`${key}\``).toMatch(new RegExp(`^${key}:`, "m"));
  }
});

test("stubifyDoc preserves frontmatter title when present", () => {
  const result = stubifyDoc({ path: "docs/branching.md", text: BUILT_UP_DOC });
  expect(result.text).toMatch(/^title: ['"]?Branching model['"]?$/m);
});

test("stubifyDoc derives folder from the path", () => {
  const result = stubifyDoc({ path: "docs/glossary/agent.md", text: "# Agent\n\nlong content\n" });
  expect(result.text).toMatch(/^folder: ['"]?docs\/glossary['"]?$/m);
});

test("stubifyDoc folder for a top-level docs/ doc", () => {
  const result = stubifyDoc({ path: "docs/specorator.md", text: "# Specorator\n\nbody\n" });
  expect(result.text).toMatch(/^folder: ['"]?docs['"]?$/m);
});

test("stubifyDoc emits a top-level `# ` heading", () => {
  const result = stubifyDoc({ path: "docs/branching.md", text: BUILT_UP_DOC });
  expect(result.text).toMatch(/^# Branching model$/m);
});

test("stubifyDoc emits the TODO stub marker", () => {
  const result = stubifyDoc({ path: "docs/branching.md", text: BUILT_UP_DOC });
  expect(result.text.includes(STUB_TODO_MARKER)).toBeTruthy();
});

test("stubifyDoc preserves `## ` section headings", () => {
  const result = stubifyDoc({ path: "docs/branching.md", text: BUILT_UP_DOC });
  expect(result.text).toMatch(/^## The branches$/m);
  expect(result.text).toMatch(/^## Verify gate$/m);
});

test("stubifyDoc replaces section bodies with TODO markers", () => {
  const result = stubifyDoc({ path: "docs/branching.md", text: BUILT_UP_DOC });
  // Original built-up body is gone
  expect(result.text).not.toMatch(/A small, opinionated model/);
  expect(result.text).not.toMatch(/Pick \*\*one\*\* of the two shapes/);
});

test("stubifyDoc drops `### ` and deeper headings", () => {
  const result = stubifyDoc({ path: "docs/branching.md", text: BUILT_UP_DOC });
  expect(result.text).not.toMatch(/^### Shape A/m);
});

test("stubifyDoc ignores `# ` lines inside fenced code blocks", () => {
  const text = `# Real heading

\`\`\`
# This is shell, not a heading
\`\`\`

## Section
`;
  const result = stubifyDoc({ path: "docs/sample.md", text });
  // Title is from the real `# `, not from the code-block line.
  expect(result.text).toMatch(/^title: ['"]?Real heading['"]?$/m);
});

test("stubifyDoc derives title from first `# ` heading when no frontmatter", () => {
  const text = "# Verify gate\n\nbody content\n";
  const result = stubifyDoc({ path: "docs/verify-gate.md", text });
  expect(result.text).toMatch(/^title: ['"]?Verify gate['"]?$/m);
});

test("stubifyDoc falls back to filename-derived title", () => {
  const text = "Body without any heading or frontmatter.\n";
  const result = stubifyDoc({
    path: "docs/some-other-page.md",
    text,
  });
  expect(result.text).toMatch(/^title: ['"]?Some other page['"]?$/m);
});

test("stubifyDoc preserves frontmatter description when present", () => {
  const result = stubifyDoc({ path: "docs/branching.md", text: BUILT_UP_DOC });
  expect(result.text).toMatch(/^description: ['"]?How topic branches integrate\.['"]?$/m);
});

test("stubifyDoc synthesises description when missing", () => {
  const text = "# Verify gate\n\nbody\n";
  const result = stubifyDoc({ path: "docs/verify-gate.md", text });
  expect(result.text).toMatch(/^description: /m);
});

test("stubifyDoc emits `entry_point: false` by default", () => {
  const result = stubifyDoc({ path: "docs/branching.md", text: BUILT_UP_DOC });
  expect(result.text).toMatch(/^entry_point: false$/m);
});

test("stubifyDoc preserves explicit `entry_point: true` from frontmatter", () => {
  const text = `---
title: ADR Index
folder: docs/adr
description: All accepted ADRs.
entry_point: true
---

# ADR Index

content
`;
  const result = stubifyDoc({ path: "docs/adr/README.md", text });
  expect(result.text).toMatch(/^entry_point: true$/m);
});

test("stubifyDoc appends the stub trailer", () => {
  const result = stubifyDoc({ path: "docs/branching.md", text: BUILT_UP_DOC });
  expect(result.text).toMatch(/## How to use this stub/);
});

test("stubifyDoc handles a doc with no `## ` sections", () => {
  const text = `# Glossary entry

A single paragraph entry.
`;
  const result = stubifyDoc({ path: "docs/glossary/agent.md", text });
  // Still emits the frontmatter, top heading, intent TODO, trailer.
  for (const key of STUB_FRONTMATTER_KEYS) {
    expect(result.text).toMatch(new RegExp(`^${key}:`, "m"));
  }
  expect(result.text).toMatch(/^# Glossary entry$/m);
  expect(result.text.includes(STUB_TODO_MARKER)).toBeTruthy();
});

test("stubifyDoc handles CRLF line endings", () => {
  const text = "---\r\ntitle: Branching\r\nfolder: docs\r\ndescription: x\r\nentry_point: false\r\n---\r\n\r\n# Branching\r\n\r\nbuilt-up content\r\n\r\n## Section\r\n\r\nbuilt-up section content\r\n";
  const result = stubifyDoc({ path: "docs/branching.md", text });
  expect(result.text).toMatch(/^# Branching$/m);
  expect(result.text).toMatch(/^## Section$/m);
  expect(result.text.includes(STUB_TODO_MARKER)).toBeTruthy();
});
