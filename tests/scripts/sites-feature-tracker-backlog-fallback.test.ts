/**
 * Codex P1 (PR #476) regression — backlog fallback frontmatter parser must
 * preserve YAML block-list values for `labels:` (and any other list field).
 *
 * The original `parseFrontmatter()` in `feature-tracker.ts` only matched
 * single-line `key: value` scalars. Backlog files emitted by `yaml.stringify`
 * (e.g. `docs/backlog/<n>-<slug>.md`) render non-empty arrays as block lists:
 *
 *     labels:
 *       - enhancement
 *       - roadmap
 *
 * The bare `labels:` line collapsed to `null`, which `BacklogTrackerSchema`
 * coerced to `[]` — so feature-tracker entries loaded from `docs/backlog/`
 * silently lost every label, regressing label-based UI/filter semantics.
 *
 * This test exercises the fallback path (`issuesDir` absent → read
 * `docs/backlog/`) with both block-list and inline-empty label forms and
 * locks the contract that block-list labels survive.
 */
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { describe, test, beforeAll, afterAll } from "vitest";
import assert from "node:assert/strict";

import { resolveTrackerData } from "../../sites/src/content/loaders/feature-tracker.ts";

let tempRoot: string;
let backlogDir: string;
let issuesDir: string;
let snapshotPath: string;

beforeAll(() => {
  tempRoot = fs.mkdtempSync(path.join(os.tmpdir(), "spec-tracker-backlog-"));
  // Intentionally do NOT create issuesDir — fallback only kicks in when absent.
  issuesDir = path.join(tempRoot, "issues");
  backlogDir = path.join(tempRoot, "docs", "backlog");
  snapshotPath = path.join(tempRoot, "issues.json");
  fs.mkdirSync(backlogDir, { recursive: true });

  // Block-list labels — the regression case.
  fs.writeFileSync(
    path.join(backlogDir, "300-feature-block-labels.md"),
    [
      "---",
      "number: 300",
      "kind: issue",
      "type: prd",
      'title: "Block-list labels survive"',
      "feature_slug: feature-block-labels",
      "roadmap_status: in-progress",
      "url: https://github.com/example/repo/issues/300",
      "labels:",
      "  - enhancement",
      "  - roadmap",
      "  - product-page",
      "aliases:",
      '  - "Block-list labels survive"',
      "---",
      "",
    ].join("\n"),
    "utf8",
  );

  // Inline empty array — must remain []. Guards the existing inline path.
  fs.writeFileSync(
    path.join(backlogDir, "301-feature-empty-labels.md"),
    [
      "---",
      "number: 301",
      "kind: issue",
      "type: prd",
      'title: "Empty labels stay empty"',
      "feature_slug: feature-empty-labels",
      "roadmap_status: planned",
      "url: https://github.com/example/repo/issues/301",
      "labels: []",
      "---",
      "",
    ].join("\n"),
    "utf8",
  );

  // PR-kind entry — backlog fallback must skip pull-request items.
  fs.writeFileSync(
    path.join(backlogDir, "302-pr-skipped.md"),
    [
      "---",
      "number: 302",
      "kind: pull-request",
      "type: pull-request",
      'title: "PR entries are skipped by the fallback"',
      "feature_slug: feature-block-labels",
      "roadmap_status: in-progress",
      "url: https://github.com/example/repo/pull/302",
      "labels:",
      "  - chore",
      "---",
      "",
    ].join("\n"),
    "utf8",
  );
});

afterAll(() => {
  fs.rmSync(tempRoot, { recursive: true, force: true });
});

describe("Codex P1 — backlog fallback preserves block-list labels", () => {
  test("non-empty block-list labels reach the resolved entry intact", async () => {
    const result = await resolveTrackerData({
      issuesDir,
      backlogDir,
      snapshotPath,
      workflowStates: [],
      log: () => undefined,
    });
    const entry = result.entries.find((e) => e.issue_number === 300);
    assert.ok(entry, "expected entry 300 from backlog fallback");
    assert.deepEqual(
      [...entry.labels].sort(),
      ["enhancement", "product-page", "roadmap"],
      "block-list labels must survive frontmatter parsing",
    );
  });

  test("inline empty `labels: []` stays empty", async () => {
    const result = await resolveTrackerData({
      issuesDir,
      backlogDir,
      snapshotPath,
      workflowStates: [],
      log: () => undefined,
    });
    const entry = result.entries.find((e) => e.issue_number === 301);
    assert.ok(entry, "expected entry 301 from backlog fallback");
    assert.deepEqual(entry.labels, []);
  });

  test("pull-request kind entries are excluded from the feature tracker", async () => {
    const result = await resolveTrackerData({
      issuesDir,
      backlogDir,
      snapshotPath,
      workflowStates: [],
      log: () => undefined,
    });
    const numbers = result.entries.map((e) => e.issue_number).sort();
    assert.deepEqual(numbers, [300, 301]);
  });
});
