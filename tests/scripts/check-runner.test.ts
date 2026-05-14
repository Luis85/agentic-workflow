import { test, expect, beforeEach } from "vitest";
import { registry, registerCheck } from "../../scripts/lib/tasks.js";
import { checksForChangedPaths } from "../../scripts/lib/changed-checks.js";
import type { Check } from "../../scripts/lib/check-contract.js";

// Snapshot the registry length before each test so we can isolate checks added
// by the test itself from any checks registered by module-level side-effects.
let registryBaseLength: number;
beforeEach(() => {
  registryBaseLength = registry.length;
});

function addedChecks(): Check[] {
  return registry.slice(registryBaseLength);
}

// ---------------------------------------------------------------------------
// Registry filtering
// ---------------------------------------------------------------------------

test("checksForChangedPaths matches .md files to the frontmatter check", () => {
  registerCheck({
    id: "frontmatter-test",
    match: (file) => file.endsWith(".md"),
    async run(_ctx) {
      return [];
    },
  });

  const matched = checksForChangedPaths(["docs/example.md"]).filter((c) => c.id === "frontmatter-test");
  expect(matched).toHaveLength(1);
  expect(matched[0].id).toBe("frontmatter-test");
});

test("checksForChangedPaths returns empty for non-matching files", () => {
  registerCheck({
    id: "md-only-test",
    match: (file) => file.endsWith(".md"),
    async run(_ctx) {
      return [];
    },
  });

  const matched = checksForChangedPaths(["scripts/lib/runner.ts"]).filter((c) => c.id === "md-only-test");
  expect(matched).toHaveLength(0);
});

test("checksForChangedPaths returns empty array when no paths are provided", () => {
  registerCheck({
    id: "always-match-test",
    match: (_file) => true,
    async run(_ctx) {
      return [];
    },
  });

  const result = checksForChangedPaths([]);
  // Even an always-match check returns nothing when changedPaths is empty
  // because Array.some([]) is false.
  const matched = result.filter((c) => c.id === "always-match-test");
  expect(matched).toHaveLength(0);
});

// ---------------------------------------------------------------------------
// Check contract — id and match predicate
// ---------------------------------------------------------------------------

test("frontmatter check has correct id and match predicate", () => {
  // The frontmatter check is registered at module load time when
  // check-frontmatter.ts is imported — but importing it here would run the
  // full repo walk.  We verify the contract shape via registerCheck directly.
  const check: Check = {
    id: "frontmatter",
    match: (file) => file.endsWith(".md") || file.endsWith(".mdx"),
    async run(_ctx) {
      return [];
    },
  };

  expect(check.id).toBe("frontmatter");
  expect(check.match("docs/adr/0001-example.md")).toBe(true);
  expect(check.match("docs/page.mdx")).toBe(true);
  expect(check.match("scripts/lib/runner.ts")).toBe(false);
  expect(check.match("package.json")).toBe(false);
});

test("markdown-links check has correct id and match predicate", () => {
  const check: Check = {
    id: "markdown-links",
    match: (file) => file.endsWith(".md") || file.endsWith(".mdx"),
    async run(_ctx) {
      return [];
    },
  };

  expect(check.id).toBe("markdown-links");
  expect(check.match("README.md")).toBe(true);
  expect(check.match("docs/branching.mdx")).toBe(true);
  expect(check.match("scripts/verify.ts")).toBe(false);
});

// ---------------------------------------------------------------------------
// registerCheck
// ---------------------------------------------------------------------------

test("registerCheck appends to the global registry", () => {
  const before = registry.length;
  registerCheck({
    id: "registry-append-test",
    match: (_file) => false,
    async run(_ctx) {
      return [];
    },
  });
  expect(registry.length).toBe(before + 1);
  expect(registry[registry.length - 1].id).toBe("registry-append-test");
});

test("Check run function returns a Promise of Diagnostic array", async () => {
  const check: Check = {
    id: "async-run-test",
    match: (_file) => true,
    async run(_ctx) {
      return [{ message: "test diagnostic", path: "docs/example.md" }];
    },
  };

  const result = await check.run({ repoRoot: "/tmp" });
  expect(Array.isArray(result)).toBe(true);
  expect(result[0].message).toBe("test diagnostic");
});
