/**
 * FIX-CI-004 regression — `feature-tracker.ts` workflow-state cross-ref.
 *
 * Locks the contract of `loadWorkflowStates(specsDir)` plus the Step 4
 * enrichment in `resolveTrackerData`: an issue whose frontmatter omits
 * `stage` MUST be enriched with the `current_stage` of the matching
 * `specs/<feature>/workflow-state.md` (matched by `feature_slug` =
 * `feature` field in the workflow-state).
 *
 * The previous loader fed `resolveTrackerData()` workflow-states by reading
 * from a per-loader `meta` KV that no producer ever wrote, so the fallback
 * path was dead code at runtime. The fix loads workflow-states directly
 * from disk inside the loader; this test guards that producer/consumer
 * contract without booting Astro.
 */
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { describe, test, beforeAll, afterAll } from "vitest";
import assert from "node:assert/strict";

import {
  loadWorkflowStates,
  resolveTrackerData,
} from "../../sites/src/content/loaders/feature-tracker.ts";

let tempRoot: string;
let issuesDir: string;
let snapshotPath: string;
let specsDir: string;

beforeAll(() => {
  tempRoot = fs.mkdtempSync(path.join(os.tmpdir(), "spec-tracker-ws-"));
  issuesDir = path.join(tempRoot, "issues");
  specsDir = path.join(tempRoot, "specs");
  snapshotPath = path.join(tempRoot, "issues.json");
  fs.mkdirSync(issuesDir, { recursive: true });
  fs.mkdirSync(path.join(specsDir, "feature-no-stage"), { recursive: true });
  fs.mkdirSync(path.join(specsDir, "feature-with-stage"), { recursive: true });

  // Issue without `stage:` frontmatter — should be enriched from workflow-state.
  fs.writeFileSync(
    path.join(issuesDir, "200-feature-no-stage.md"),
    [
      "---",
      "issue_number: 200",
      'title: "Issue without local stage"',
      "feature_slug: feature-no-stage",
      "type: feature",
      "roadmap_status: in-progress",
      "github_url: https://github.com/example/repo/issues/200",
      "labels: []",
      "milestone: null",
      "assignees: []",
      "---",
      "",
    ].join("\n"),
    "utf8",
  );

  // Issue with explicit local `stage:` — must NOT be overwritten by fallback.
  fs.writeFileSync(
    path.join(issuesDir, "201-feature-with-stage.md"),
    [
      "---",
      "issue_number: 201",
      'title: "Issue with local stage"',
      "feature_slug: feature-with-stage",
      "type: feature",
      "roadmap_status: in-progress",
      "stage: implementation",
      "github_url: https://github.com/example/repo/issues/201",
      "labels: []",
      "milestone: null",
      "assignees: []",
      "---",
      "",
    ].join("\n"),
    "utf8",
  );

  // Workflow-state files. Includes an inline comment to exercise the
  // `stripInlineComment` parser path (matches `workflow-states-loader.ts`).
  fs.writeFileSync(
    path.join(specsDir, "feature-no-stage", "workflow-state.md"),
    [
      "---",
      "feature: feature-no-stage",
      "area: SITE",
      "current_stage: design   # mid-flight",
      "status: in-progress",
      "---",
      "",
    ].join("\n"),
    "utf8",
  );
  fs.writeFileSync(
    path.join(specsDir, "feature-with-stage", "workflow-state.md"),
    [
      "---",
      "feature: feature-with-stage",
      "area: SITE",
      "current_stage: testing",
      "status: in-progress",
      "---",
      "",
    ].join("\n"),
    "utf8",
  );
});

afterAll(() => {
  fs.rmSync(tempRoot, { recursive: true, force: true });
});

describe("FIX-CI-004 loadWorkflowStates — disk read", () => {
  test("reads and validates every specs/<feature>/workflow-state.md", async () => {
    const states = await loadWorkflowStates(specsDir, () => undefined);
    const features = states.map((s) => s.feature).sort();
    assert.deepEqual(features, ["feature-no-stage", "feature-with-stage"]);
    const stages = Object.fromEntries(states.map((s) => [s.feature, s.current_stage]));
    assert.equal(stages["feature-no-stage"], "design");
    assert.equal(stages["feature-with-stage"], "testing");
  });

  test("returns [] when specsDir is missing", async () => {
    const states = await loadWorkflowStates(path.join(tempRoot, "does-not-exist"), () => undefined);
    assert.deepEqual(states, []);
  });
});

describe("FIX-CI-004 resolveTrackerData — workflow-state cross-ref", () => {
  test("issue without local stage is enriched with current_stage from workflow-state", async () => {
    const states = await loadWorkflowStates(specsDir, () => undefined);
    const result = await resolveTrackerData({
      issuesDir,
      snapshotPath,
      workflowStates: states,
    });
    const noStage = result.entries.find((e) => e.issue_number === 200);
    const withStage = result.entries.find((e) => e.issue_number === 201);
    assert.ok(noStage, "expected entry 200 in result");
    assert.ok(withStage, "expected entry 201 in result");
    // Step-4 contract: missing-stage entry inherits from workflow-state.
    assert.equal(noStage.stage, "design");
    // Local frontmatter wins when present (ADR-0039 precedence).
    assert.equal(withStage.stage, "implementation");
  });

  test("missing workflowStates means stage stays null when local is null", async () => {
    const result = await resolveTrackerData({
      issuesDir,
      snapshotPath,
      workflowStates: [],
    });
    const noStage = result.entries.find((e) => e.issue_number === 200);
    assert.ok(noStage, "expected entry 200 in result");
    assert.equal(noStage.stage, null);
  });
});
