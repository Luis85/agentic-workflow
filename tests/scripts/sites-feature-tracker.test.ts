/**
 * TEST-SITE-005 / TEST-SITE-030 — `resolveTrackerData()` merge logic across
 * all five snapshot states defined by SPEC-SITE-004 §State transitions.
 *
 * Cases:
 *   1. no snapshot                 -> snapshotState='absent', local-only entries (TEST-SITE-005).
 *   2. invalid snapshot            -> snapshotState='invalid', local-only entries.
 *   3. fresh snapshot, matching    -> source:'merged' on overlapping entries.
 *   4. fresh snapshot, empty issues[] -> local entries survive, lastSnapshotAt set (TEST-SITE-030 / EC-018).
 *   5. snapshot-only entry         -> excluded; issues/*.md is authoritative.
 *
 * Uses fixture `issues/*.md` files in a temp dir to avoid coupling to the
 * real repository state.
 *
 * Owned by T-SITE-012 (qa scope; written by dev per Batch C TDD-discipline
 * directive). Goes red before `feature-tracker.ts` exposes `resolveTrackerData`.
 */
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { describe, test, beforeAll, afterAll } from "vitest";
import assert from "node:assert/strict";

import { resolveTrackerData } from "../../sites/src/content/loaders/feature-tracker.ts";

let tempRoot: string;
let issuesDir: string;
let snapshotPath: string;

beforeAll(() => {
  tempRoot = fs.mkdtempSync(path.join(os.tmpdir(), "spec-tracker-"));
  issuesDir = path.join(tempRoot, "issues");
  fs.mkdirSync(issuesDir, { recursive: true });
  snapshotPath = path.join(tempRoot, "issues.json");

  // Two fixture issue files. The first matches a snapshot entry; the
  // second is local-only.
  fs.writeFileSync(
    path.join(issuesDir, "100-feature-a.md"),
    [
      "---",
      "issue_number: 100",
      'title: "Local Title for A"',
      "feature_slug: feature-a",
      "type: feature",
      "roadmap_status: in-progress",
      "stage: implementation",
      "github_url: https://github.com/example/repo/issues/100",
      "labels: [enhancement]",
      "milestone: null",
      "assignees: []",
      "---",
      "",
    ].join("\n"),
    "utf8",
  );
  fs.writeFileSync(
    path.join(issuesDir, "101-feature-b.md"),
    [
      "---",
      "issue_number: 101",
      'title: "Local Title for B"',
      "feature_slug: feature-b",
      "type: feature",
      "roadmap_status: planned",
      "github_url: https://github.com/example/repo/issues/101",
      "labels: []",
      "milestone: null",
      "assignees: []",
      "---",
      "",
    ].join("\n"),
    "utf8",
  );
});

afterAll(() => {
  fs.rmSync(tempRoot, { recursive: true, force: true });
});

function removeSnapshot(): void {
  if (fs.existsSync(snapshotPath)) fs.rmSync(snapshotPath);
}

function writeSnapshot(content: unknown): void {
  fs.writeFileSync(snapshotPath, JSON.stringify(content), "utf8");
}

describe("TEST-SITE-005 resolveTrackerData — no snapshot fallback", () => {
  test("Case 1: no snapshot file -> snapshotState='absent', source='local'", async () => {
    removeSnapshot();
    const result = await resolveTrackerData({
      issuesDir,
      snapshotPath,
      workflowStates: [],
    });
    assert.equal(result.snapshotState, "absent");
    assert.equal(result.lastSnapshotAt, null);
    assert.equal(result.entries.length, 2);
    for (const entry of result.entries) {
      assert.equal(entry.source, "local");
    }
  });
});

describe("Case 2 — invalid snapshot", () => {
  test("Case 2: malformed JSON -> snapshotState='invalid', local fallback", async () => {
    fs.writeFileSync(snapshotPath, '{"not json', "utf8");
    let captured = "";
    const originalWrite = process.stderr.write.bind(process.stderr);
    (process.stderr as unknown as { write: typeof process.stderr.write }).write =
      ((chunk: string | Uint8Array): boolean => {
        captured += typeof chunk === "string" ? chunk : Buffer.from(chunk).toString();
        return true;
      }) as typeof process.stderr.write;

    let result!: Awaited<ReturnType<typeof resolveTrackerData>>;
    try {
      result = await resolveTrackerData({
        issuesDir,
        snapshotPath,
        workflowStates: [],
      });
    } finally {
      (process.stderr as unknown as { write: typeof process.stderr.write }).write =
        originalWrite;
    }

    assert.match(
      captured,
      /\[astro-product-page\] features: snapshot at .+ failed validation, proceeding without enrichment/,
    );
    assert.equal(result.snapshotState, "invalid");
    assert.equal(result.entries.length, 2);
    for (const entry of result.entries) {
      assert.equal(entry.source, "local");
    }
  });
});

describe("Case 3 — fresh snapshot with matching entry", () => {
  test("Case 3: matching snapshot entry -> source='merged'", async () => {
    const generated = "2026-05-07T12:00:00.000Z";
    writeSnapshot({
      generated_at: generated,
      repo: "Luis85/agentic-workflow",
      issues: [
        {
          number: 100,
          title: "Snapshot title overrides local",
          state: "open",
          html_url: "https://github.com/example/repo/issues/100",
          labels: ["enhancement", "priority"],
          milestone: null,
          body_excerpt: "snippet",
          pull_request_url: null,
          comments: 3,
          updated_at: "2026-05-07T11:00:00.000Z",
        },
      ],
      rate_limit: { limit: 5000, remaining: 4999, reset: "2026-05-08T00:00:00.000Z" },
    });
    const result = await resolveTrackerData({
      issuesDir,
      snapshotPath,
      workflowStates: [],
      now: () => new Date(generated),
    });
    assert.equal(result.snapshotState, "present-fresh");
    assert.equal(result.lastSnapshotAt, generated);
    const merged = result.entries.find((e) => e.issue_number === 100);
    assert.ok(merged, "expected entry 100 in result");
    assert.equal(merged.source, "merged");
    // ADR-0039 precedence: snapshot title overrides local title.
    assert.equal(merged.title, "Snapshot title overrides local");
    // Snapshot-only fields populated.
    assert.equal(merged.body_excerpt, "snippet");
  });
});

describe("TEST-SITE-030 / EC-018 — fresh snapshot with empty issues[]", () => {
  test("Case 4: empty issues[] -> local entries survive, lastSnapshotAt set", async () => {
    const generated = "2026-05-07T12:00:00.000Z";
    writeSnapshot({
      generated_at: generated,
      repo: "Luis85/agentic-workflow",
      issues: [],
      rate_limit: { limit: 5000, remaining: 4999, reset: "2026-05-08T00:00:00.000Z" },
    });
    const result = await resolveTrackerData({
      issuesDir,
      snapshotPath,
      workflowStates: [],
      now: () => new Date(generated),
    });
    assert.equal(result.snapshotState, "present-fresh");
    assert.equal(result.lastSnapshotAt, generated);
    assert.equal(result.entries.length, 2);
    for (const entry of result.entries) {
      assert.equal(entry.source, "local");
    }
  });
});

describe("Case 5 — snapshot-only entry excluded", () => {
  test("Case 5: snapshot entry with no matching local file is excluded", async () => {
    const generated = "2026-05-07T12:00:00.000Z";
    writeSnapshot({
      generated_at: generated,
      repo: "Luis85/agentic-workflow",
      issues: [
        {
          number: 999,
          title: "Snapshot-only entry",
          state: "open",
          html_url: "https://github.com/example/repo/issues/999",
          labels: [],
          milestone: null,
          body_excerpt: null,
          pull_request_url: null,
          comments: 0,
          updated_at: "2026-05-07T11:00:00.000Z",
        },
      ],
      rate_limit: { limit: 5000, remaining: 4999, reset: "2026-05-08T00:00:00.000Z" },
    });
    const result = await resolveTrackerData({
      issuesDir,
      snapshotPath,
      workflowStates: [],
      now: () => new Date(generated),
    });
    const numbers = result.entries.map((e) => e.issue_number).sort();
    assert.deepEqual(numbers, [100, 101]);
    assert.equal(
      result.entries.find((e) => e.issue_number === 999),
      undefined,
      "snapshot-only entry must not appear in the merged list",
    );
  });
});
