import { test, expect } from "vitest";
import { rewriteBody } from "../../scripts/lib/backlog-body-rewrite.js";

const index = new Map<number, string>([
  [123, "123-some-feature"],
  [456, "456-other-thing"],
]);

test("rewriteBody replaces #N with wikilink when target exists", () => {
  expect(rewriteBody("see #123 for context", index)).toBe(
    "see [[123-some-feature]] for context",
  );
});

test("rewriteBody leaves #N untouched when target missing", () => {
  expect(rewriteBody("see #999 for context", index)).toBe("see #999 for context");
});

test("rewriteBody replaces full GitHub URLs", () => {
  expect(
    rewriteBody(
      "see https://github.com/Luis85/agentic-workflow/issues/123 for context",
      index,
    ),
  ).toBe("see [[123-some-feature]] for context");
  expect(
    rewriteBody(
      "see https://github.com/Luis85/agentic-workflow/pull/456 for context",
      index,
    ),
  ).toBe("see [[456-other-thing]] for context");
});

test("rewriteBody does not double-rewrite an existing wikilink", () => {
  expect(rewriteBody("see [[123-some-feature]] then", index)).toBe(
    "see [[123-some-feature]] then",
  );
});

test("rewriteBody does not match #N inside a fenced code block", () => {
  const input = ["```", "git checkout #123", "```", "", "and #123"].join("\n");
  const output = rewriteBody(input, index);
  expect(output).toBe(
    ["```", "git checkout #123", "```", "", "and [[123-some-feature]]"].join("\n"),
  );
});

test("rewriteBody does not match #N inside an inline code span", () => {
  expect(rewriteBody("the `#123` symbol vs #123", index)).toBe(
    "the `#123` symbol vs [[123-some-feature]]",
  );
});

test("rewriteBody preserves the Source: line and prepends if missing", () => {
  const out1 = rewriteBody("body text", index, {
    sourceUrl: "https://github.com/Luis85/agentic-workflow/issues/123",
  });
  expect(out1).toBe(
    "Source: https://github.com/Luis85/agentic-workflow/issues/123\n\nbody text",
  );

  const existing =
    "Source: https://github.com/Luis85/agentic-workflow/issues/123\n\nbody text";
  expect(
    rewriteBody(existing, index, {
      sourceUrl: "https://github.com/Luis85/agentic-workflow/issues/123",
    }),
  ).toBe(existing);
});
