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

describe("backlog fallback: duplicate issue number guard (Codex P2, PR #476)", () => {
  let dupRoot: string;
  let dupBacklogDir: string;
  let dupIssuesDir: string;
  let dupSnapshotPath: string;

  beforeAll(() => {
    dupRoot = fs.mkdtempSync(path.join(os.tmpdir(), "spec-tracker-dup-"));
    dupIssuesDir = path.join(dupRoot, "issues");
    dupBacklogDir = path.join(dupRoot, "docs", "backlog");
    dupSnapshotPath = path.join(dupRoot, "issues.json");
    fs.mkdirSync(dupBacklogDir, { recursive: true });

    const issueFrontmatter = (number: number, slug: string) => [
      "---",
      `number: ${number}`,
      "kind: issue",
      "type: prd",
      `title: "${slug}"`,
      `feature_slug: "feat-${slug}"`,
      "roadmap_status: planned",
      "state: open",
      "state_reason: null",
      `url: "https://github.com/Luis85/agentic-workflow/issues/${number}"`,
      "author: Luis85",
      "labels: []",
      "aliases: []",
      "milestone: null",
      "assignees: []",
      "created_at: '2026-01-01T00:00:00Z'",
      "updated_at: '2026-01-02T00:00:00Z'",
      "closed_at: null",
      "comments_count: 0",
      "events_count: 0",
      "locked: false",
      "type_locked: false",
      "stage: null",
      "draft: null",
      "merged: null",
      "merged_at: null",
      "merge_commit_sha: null",
      "base_ref: null",
      "head_ref: null",
      "review_count: null",
      "review_comments_count: null",
      "commit_count: null",
      "changed_files: null",
      "additions: null",
      "deletions: null",
      "tags: [kind/issue, type/prd, status/planned]",
      "---",
    ].join("\n");

    fs.writeFileSync(
      path.join(dupBacklogDir, "400-first.md"),
      issueFrontmatter(400, "first") + "\nbody",
    );
    // Duplicate number — second file should be skipped with a warning.
    fs.writeFileSync(
      path.join(dupBacklogDir, "400-second.md"),
      issueFrontmatter(400, "second") + "\nbody",
    );
  });

  afterAll(() => fs.rmSync(dupRoot, { recursive: true, force: true }));

  test("duplicate issue number is skipped; first file wins", async () => {
    const warnings: string[] = [];
    const result = await resolveTrackerData({
      issuesDir: dupIssuesDir,
      backlogDir: dupBacklogDir,
      snapshotPath: dupSnapshotPath,
      workflowStates: [],
      log: (msg: string) => warnings.push(msg),
    });
    // Only one entry for number 400.
    const entries400 = result.entries.filter((e) => e.issue_number === 400);
    assert.equal(entries400.length, 1, "expected exactly one entry for duplicate number 400");
    // A warning must be emitted for the skipped duplicate.
    assert.ok(
      warnings.some((w) => w.includes("duplicate") && w.includes("400")),
      `expected a duplicate warning for number 400, got: ${JSON.stringify(warnings)}`,
    );
  });
});
