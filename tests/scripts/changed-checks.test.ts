import { test, expect } from "vitest";
import { tasksForChangedFiles, trackedDiffFilter } from "../../scripts/lib/changed-checks.js";

function taskNames(files: string[]): string[] {
  return tasksForChangedFiles(files).map((task) => task.name);
}

test("changed script files select typecheck, tests, docs, and registry checks", () => {
  expect(taskNames(["scripts/lib/runner.ts"])).toEqual([
    "typecheck:scripts",
    "test:scripts",
    "check:script-docs",
  ]);
});

test("changed Markdown selects content checks", () => {
  expect(taskNames(["docs/quality-framework.md"])).toEqual([
    "check:links",
    "check:frontmatter",
    "check:obsidian",
  ]);
});

test("changed spec artifacts select spec and traceability checks", () => {
  expect(taskNames(["specs/example/workflow-state.md"])).toEqual([
    "check:links",
    "check:frontmatter",
    "check:obsidian",
    "check:specs",
    "check:traceability",
  ]);
});

test("changed workflow files select workflow and registry checks", () => {
  expect(taskNames([".github/workflows/verify.yml"])).toEqual([
    "check:automation-registry",
    "check:workflow-docs",
  ]);
});

test("workflow contract files select workflow-docs checks", () => {
  expect(taskNames([".codex/instructions.md"])).toEqual([
    "check:automation-registry",
    "check:links",
    "check:workflow-docs",
    "check:frontmatter",
    "check:obsidian",
  ]);
  expect(taskNames([".codex/workflows/pr-delivery.md"]).includes("check:workflow-docs")).toBe(true);
  expect(taskNames(["docs/branching.md"]).includes("check:workflow-docs")).toBe(true);
  expect(taskNames(["docs/verify-gate.md"]).includes("check:workflow-docs")).toBe(true);
  expect(taskNames([".github/PULL_REQUEST_TEMPLATE.md"]).includes("check:workflow-docs")).toBe(true);
});

test("deleted files select the same checks as changed files", () => {
  expect(trackedDiffFilter).toMatch(/D/);
  expect(taskNames(["docs/adr/0001-record-architecture-decisions.md"]).includes("check:adr-index")).toBe(true);
  expect(taskNames([".github/workflows/verify.yml"]).includes("check:workflow-docs")).toBe(true);
});

test("changed agent artifacts select agent and automation checks", () => {
  expect(taskNames([".claude/skills/verify/SKILL.md"])).toEqual([
    "check:automation-registry",
    "check:agents",
    "check:links",
    "check:workflow-docs",
    "check:frontmatter",
    "check:obsidian",
  ]);
});
