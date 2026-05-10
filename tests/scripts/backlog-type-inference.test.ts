import { test, expect } from "vitest";
import { inferType } from "../../scripts/lib/backlog-type-inference.js";
import type { BacklogConfig, BacklogContentType } from "../../scripts/lib/backlog-config.js";

const cfg: BacklogConfig = Object.freeze({
  typePriority: ["bug", "prd", "requirement", "task", "deliverable"] as ReadonlyArray<BacklogContentType>,
  labelAliases: new Map<BacklogContentType, ReadonlyArray<string>>([
    ["bug", ["bug", "defect"]],
    ["prd", ["prd", "product-requirements"]],
    ["requirement", ["requirement", "req"]],
    ["task", ["task", "chore"]],
    ["deliverable", ["deliverable", "milestone-deliverable"]],
  ]),
});

test("inferType returns first match by priority", () => {
  expect(inferType({ kind: "issue", labels: ["bug", "task"], typeLocked: false, currentType: undefined }, cfg)).toBe("bug");
});

test("inferType respects priority order even when later labels match earlier types", () => {
  // labels list order does not change priority — bug wins because it is first in typePriority.
  expect(inferType({ kind: "issue", labels: ["task", "bug"], typeLocked: false, currentType: undefined }, cfg)).toBe("bug");
});

test("inferType uses label aliases", () => {
  expect(inferType({ kind: "issue", labels: ["defect"], typeLocked: false, currentType: undefined }, cfg)).toBe("bug");
  expect(inferType({ kind: "issue", labels: ["chore"], typeLocked: false, currentType: undefined }, cfg)).toBe("task");
});

test("inferType label match is case-insensitive", () => {
  expect(inferType({ kind: "issue", labels: ["BUG"], typeLocked: false, currentType: undefined }, cfg)).toBe("bug");
});

test("inferType falls back to kind when no label matches", () => {
  expect(inferType({ kind: "issue", labels: ["roadmap"], typeLocked: false, currentType: undefined }, cfg)).toBe("issue");
  expect(inferType({ kind: "pull-request", labels: [], typeLocked: false, currentType: undefined }, cfg)).toBe("pull-request");
});

test("inferType respects type_locked: true", () => {
  expect(inferType({ kind: "issue", labels: ["bug"], typeLocked: true, currentType: "prd" }, cfg)).toBe("prd");
});

test("inferType ignores type_locked when currentType is undefined (first sync)", () => {
  // Type lock has no effect if there is no existing type to preserve.
  expect(inferType({ kind: "issue", labels: ["bug"], typeLocked: true, currentType: undefined }, cfg)).toBe("bug");
});
