import { test, expect } from "vitest";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import {
  assessMaturity,
  compareQualityMetrics,
  collectQualityMetrics,
  completeCanonicalArtifacts,
  expectedArtifactsForStage,
  latestQualityMetricsSnapshot,
  markdownTableCells,
  qualityMetricsSnapshotPath,
  renderQualityMetrics,
  renderQualityTrend,
  renderQualityTrendError,
  rtmLinksFromRow,
  stageTraceabilityCoverage,
  traceabilityExpectation,
} from "../../scripts/lib/quality-metrics.js";

test("quality metrics CLI honors npm_config_feature from npm bare --feature form", () => {
  const output = execFileSync(process.execPath, ["--import", "tsx", "scripts/quality-metrics.ts", "--json"], {
    cwd: process.cwd(),
    encoding: "utf8",
    env: {
      ...process.env,
      npm_config_feature: "quality-assurance-workflow",
    },
  });
  const metrics = JSON.parse(output);

  expect(metrics.scope).toBe("feature:quality-assurance-workflow");
  expect(metrics.summary.workflowCount).toBe(1);
});

test("collectQualityMetrics reports repository workflow KPIs", () => {
  const metrics = collectQualityMetrics({ feature: "quality-assurance-workflow" });
  expect(metrics.scope).toBe("feature:quality-assurance-workflow");
  expect(metrics.summary.workflowCount).toBe(1);
  expect(metrics.workflows[0].feature).toBe("quality-assurance-workflow");
  expect(metrics.workflows[0].counts.requirements > 0).toBe(true);
  expect(metrics.workflows[0].testCoverage > 0).toBe(true);
});

test("renderQualityMetrics includes the headline KPIs and attention signals", () => {
  const metrics = collectQualityMetrics({ feature: "quality-assurance-workflow" });
  const report = renderQualityMetrics(metrics);
  expect(report).toMatch(/^# Quality metrics/m);
  expect(report).toMatch(/Overall workflow score/);
  expect(report).toMatch(/Maturity assessment/);
  expect(report).toMatch(/Stage score/);
  expect(report).toMatch(/Workflow deliverables/);
  expect(report).toMatch(/Attention signals/);
});

test("collectQualityMetrics scores active workflows by current stage", () => {
  const metrics = collectQualityMetrics({ feature: "version-0-5-plan" });
  const workflow = metrics.workflows[0];
  expect(workflow.status).toBe("done");
  // v0.5 is at Stage 11 (learning) with retrospective.md complete; status is
  // done after closeout. Expectations track the live `current_stage` so this
  // test must be updated when the feature advances.
  expect(workflow.currentStage).toBe("learning");
  expect(workflow.testCoverageExpected).toBe(true);
  expect(workflow.testCoverage > 0).toBe(true);
  expect(workflow.earsCoverage).toBe(100);
  expect(workflow.artifactCompletion).toBe(100);
  expect(workflow.stageScore >= 95).toBe(true);
});

test("collectQualityMetrics treats done workflows as fully expected", () => {
  const metrics = collectQualityMetrics({ feature: "improve-specorator-tooling" });
  const workflow = metrics.workflows[0];
  expect(workflow.status).toBe("done");
  expect(workflow.testCoverageExpected).toBe(true);
  expect(workflow.earsExpected).toBe(true);
  // Expected artifacts for a done workflow include every canonical artifact regardless of currentStage.
  expect(workflow.expectedArtifactPresence).toBe(100);
  expect(workflow.expectedArtifactCompletion).toBe(100);
  // A done workflow should not surface itself as an active blocker.
  expect(metrics.signals.activeBlockers.some((signal) => signal.includes("improve-specorator-tooling"))).toBe(false);
});

test("collectQualityMetrics counts skipped canonical artifacts as expected-complete", () => {
  const metrics = collectQualityMetrics({ feature: "project-consistency-hardening" });
  const workflow = metrics.workflows[0];
  // project-consistency-hardening intentionally skips idea.md (research-driven entry).
  // Expected stage artifacts at requirements stage = idea + research + requirements.
  // idea is skipped, research is complete, requirements is in-progress.
  // skipped and complete are both counted by completeArtifactsFor; in-progress is not.
  expect(workflow.status).toBe("active");
  expect(workflow.counts.artifactsExpectedForStage).toBe(3);
  expect(workflow.counts.artifactsCompleteForStage).toBe(2);
});

test("collectQualityMetrics surfaces open clarifications in workflow counts and signals", () => {
  const fixtureDir = fs.mkdtempSync(path.join("specs", "__quality-metrics-open-clarification-fixture-"));
  const feature = path.basename(fixtureDir);

  try {
    fs.writeFileSync(
      path.join(fixtureDir, "workflow-state.md"),
      `---
feature: ${feature}
area: QMO
current_stage: idea
status: active
last_updated: 2026-05-02
last_agent: test
artifacts:
  idea.md: pending
  research.md: pending
  requirements.md: pending
  design.md: pending
  spec.md: pending
  tasks.md: pending
  implementation-log.md: pending
  test-plan.md: pending
  test-report.md: pending
  review.md: pending
  traceability.md: pending
  release-notes.md: pending
  retrospective.md: pending
---

# Workflow state - quality metrics open clarification fixture

## Stage progress

| Stage | Artifact | Status |
|---|---|---|
| 1. Idea | \`idea.md\` | pending |

## Skips

- None.

## Blocks

- None.

## Hand-off notes

- Test fixture.

## Open clarifications

- [ ] CLAR-QMO-001 - Fixture open question.
`,
    );

    const metrics = collectQualityMetrics({ feature });
    const workflow = metrics.workflows[0];
    expect(workflow.openClarifications).toBe(1);
    expect(metrics.signals.openClarifications.some((signal) => signal.includes(feature))).toBe(true);
  } finally {
    fs.rmSync(fixtureDir, { recursive: true, force: true });
  }
});

test("collectQualityMetrics ignores resolved clarification checklist items", () => {
  const metrics = collectQualityMetrics({ feature: "cli-todo" });
  const workflow = metrics.workflows[0];
  expect(workflow.openClarifications).toBe(0);
  expect(metrics.signals.openClarifications.some((signal) => signal.includes("cli-todo"))).toBe(false);
});

test("expectedArtifactsForStage and traceabilityExpectation handle the blocked status", () => {
  // A blocked workflow is paused at its current stage — the expected-artifact set
  // and traceability expectation should match the active equivalent for that stage,
  // because blocked status only signals a gate, not progress past it.
  const blockedExpected = expectedArtifactsForStage("specification", "blocked");
  const activeExpected = expectedArtifactsForStage("specification", "active");
  expect(blockedExpected).toEqual(activeExpected);
  expect(traceabilityExpectation("specification", "blocked")).toEqual({
    specs: true,
    tasks: false,
    tests: false,
  });
});

test("expectedArtifactsForStage with status done returns every canonical artifact regardless of currentStage", () => {
  // status=done implies every lifecycle stage was reached, so the full canonical set is expected
  // even if currentStage frozen at an early value.
  const idea = expectedArtifactsForStage("idea", "done");
  const learning = expectedArtifactsForStage("learning", "done");
  expect(idea).toEqual(learning);
  expect(idea.includes("retrospective.md")).toBe(true);
  // traceabilityExpectation echoes the same shape for done.
  expect(traceabilityExpectation("idea", "done")).toEqual({
    specs: true,
    tasks: true,
    tests: true,
  });
});

test("completeCanonicalArtifacts ignores non-lifecycle workflow-state keys", () => {
  expect(completeCanonicalArtifacts({
      "idea.md": "complete",
      "research.md": "skipped",
      "custom-report.md": "complete",
    })).toBe(2);
});

test("stage-aware helpers derive expected artifacts and traceability links", () => {
  expect(expectedArtifactsForStage("requirements", "active")).toEqual([
    "idea.md",
    "research.md",
    "requirements.md",
  ]);
  expect(traceabilityExpectation("implementation", "active")).toEqual({
    specs: true,
    tasks: true,
    tests: false,
  });
  expect(stageTraceabilityCoverage({
      requirements: ["REQ-QMR-001"],
      requirementsWithSpec: ["REQ-QMR-001"],
      requirementsWithTasks: ["REQ-QMR-001"],
      requirementsWithTests: [],
      expectation: traceabilityExpectation("implementation", "active"),
    })).toBe(100);
});

test("assessMaturity reports evidence-backed level and gaps", () => {
  const metrics = collectQualityMetrics({ feature: "quality-metrics-reporting" });
  const assessment = assessMaturity({
    workflows: metrics.workflows,
    missingFrontmatter: [],
    checklistGaps: 0,
    qualityReviews: 0,
  });
  expect(assessment.level).toBe(4);
  expect(assessment.name).toBe("Verified");
  expect(assessment.gaps.join("\n")).toMatch(/No clean QA review evidence/);
});

test("assessMaturity distinguishes unreadable workflow states from missing workflows", () => {
  const assessment = assessMaturity({
    workflows: [],
    workflowStateFiles: ["specs/example/workflow-state.md"],
    unreadableWorkflowStates: ["specs/example/workflow-state.md"],
    missingFrontmatter: [],
    checklistGaps: 0,
    qualityReviews: 0,
  });
  expect(assessment.level).toBe(0);
  expect(assessment.evidence.join("\n")).toMatch(/1 workflow state file/);
  expect(assessment.gaps.join("\n")).toMatch(/could not be read as workflow evidence/);
  expect(assessment.nextStep).toMatch(/Fix workflow-state.md YAML frontmatter/);
});

test("assessMaturity excludes superseded workflows from stage and traceability averages", () => {
  const liveWorkflow = {
    feature: "live",
    area: "LIV",
    path: "specs/live/workflow-state.md",
    status: "active",
    currentStage: "design",
    stageScore: 90,
    artifactCompletion: 90,
    artifactPresence: 90,
    expectedArtifactCompletion: 90,
    expectedArtifactPresence: 90,
    frontmatterCoverage: 100,
    requirementCoverage: 95,
    stageTraceabilityCoverage: 95,
    testCoverage: 0,
    testCoverageExpected: false,
    earsCoverage: 100,
    earsExpected: true,
    openClarifications: 0,
    blockers: 0,
    counts: {
      artifactsExpected: 11,
      artifactsExpectedForStage: 4,
      artifactsComplete: 4,
      artifactsCompleteForStage: 4,
      artifactsPresent: 4,
      artifactsPresentForStage: 4,
      artifactsWithFrontmatter: 4,
      requirements: 1,
      requirementsWithSpec: 1,
      requirementsWithTasks: 0,
      requirementsWithTests: 0,
      tests: 0,
    },
  };
  const supersededWorkflow = {
    ...liveWorkflow,
    feature: "ghost",
    area: "GHO",
    path: "specs/ghost/workflow-state.md",
    status: "superseded",
    stageScore: 10,
    requirementCoverage: 10,
    blockers: 5,
    openClarifications: 5,
  };
  const assessment = assessMaturity({
    workflows: [liveWorkflow, supersededWorkflow],
    missingFrontmatter: [],
    checklistGaps: 0,
    qualityReviews: 0,
  });
  // Without the filter, average(stageScore) would be (90+10)/2 = 50, blocking level 2.
  // With the filter, only the live workflow contributes: 90 ≥ 80 → level reaches 2+.
  expect(assessment.level).toBeGreaterThanOrEqual(2);
});

test("compareQualityMetrics reports trend deltas against a baseline", () => {
  const previous = collectQualityMetrics({ feature: "quality-metrics-reporting" });
  previous.generatedAt = "2026-04-01T00:00:00.000Z";
  previous.summary.overallScore = 80;
  previous.summary.maturity.level = 3;
  previous.signals.openClarifications = ["old clarification"];

  const current = collectQualityMetrics({ feature: "quality-metrics-reporting" });
  current.generatedAt = "2026-04-02T00:00:00.000Z";
  current.summary.overallScore = 90;
  current.summary.maturity.level = 4;
  current.signals.openClarifications = [];

  const trend = compareQualityMetrics(current, previous, "quality/metrics/feature-quality-metrics-reporting/baseline.json");
  expect(trend.deltas.find((delta) => delta.metric === "Overall workflow score")?.delta).toBe(10);
  expect(trend.deltas.find((delta) => delta.metric === "Maturity level")?.delta).toBe(1);
  expect(renderQualityTrend(trend)).toMatch(/Quality trend/);
  expect(renderQualityTrend(trend)).toMatch(/Overall workflow score changed by \+10.0%/);
});

test("qualityMetricsSnapshotPath uses a filesystem-safe scoped timestamp", () => {
  const metrics = collectQualityMetrics({ feature: "quality-metrics-reporting" });
  metrics.generatedAt = "2026-04-02T03:04:05.678Z";
  expect(qualityMetricsSnapshotPath(metrics).replace(/\\/g, "/")).toMatch(/quality\/metrics\/feature-quality-metrics-reporting\/2026-04-02T03-04-05-678Z\.json$/);
});

test("latestQualityMetricsSnapshot ignores non-snapshot JSON files", () => {
  const metrics = collectQualityMetrics({ feature: "quality-metrics-reporting" });
  metrics.scope = "feature:trend-filter-test";
  metrics.generatedAt = "2026-04-02T03:04:05.678Z";
  const snapshotPath = qualityMetricsSnapshotPath(metrics);
  const snapshotDirectory = path.dirname(snapshotPath);
  fs.rmSync(snapshotDirectory, { recursive: true, force: true });
  fs.mkdirSync(snapshotDirectory, { recursive: true });

  try {
    fs.writeFileSync(path.join(snapshotDirectory, "zzzz-manual-export.json"), JSON.stringify({ generatedAt: "2099" }));
    fs.writeFileSync(snapshotPath, `${JSON.stringify(metrics)}\n`);

    const snapshot = latestQualityMetricsSnapshot(metrics);
    expect(snapshot?.path.replace(/\\/g, "/").endsWith("2026-04-02T03-04-05-678Z.json")).toBe(true);
    expect(snapshot?.metrics?.generatedAt).toBe("2026-04-02T03:04:05.678Z");
  } finally {
    fs.rmSync(snapshotDirectory, { recursive: true, force: true });
  }
});

test("latestQualityMetricsSnapshot reports malformed latest snapshots without throwing", () => {
  const metrics = collectQualityMetrics({ feature: "quality-metrics-reporting" });
  metrics.scope = "feature:trend-malformed-test";
  metrics.generatedAt = "2026-04-02T03:04:05.678Z";
  const snapshotPath = qualityMetricsSnapshotPath(metrics);
  const snapshotDirectory = path.dirname(snapshotPath);
  const malformedPath = path.join(snapshotDirectory, "2026-04-03T03-04-05-678Z.json");
  fs.rmSync(snapshotDirectory, { recursive: true, force: true });
  fs.mkdirSync(snapshotDirectory, { recursive: true });

  try {
    fs.writeFileSync(snapshotPath, `${JSON.stringify(metrics)}\n`);
    fs.writeFileSync(malformedPath, "{");

    const snapshot = latestQualityMetricsSnapshot(metrics);
    expect(snapshot?.path.replace(/\\/g, "/").endsWith("2026-04-03T03-04-05-678Z.json")).toBe(true);
    expect(snapshot?.error ?? "").toMatch(/JSON/);
    expect(renderQualityTrendError(snapshot!)).toMatch(/could not be read/);
  } finally {
    fs.rmSync(snapshotDirectory, { recursive: true, force: true });
  }
});

test("rtmLinksFromRow preserves blank interior cells", () => {
  expect(markdownTableCells("| REQ-QMR-001 | SPEC-QMR-001 |  | `src/file.ts` | TEST-QMR-001 | pass |")).toEqual([
    "REQ-QMR-001",
    "SPEC-QMR-001",
    "",
    "`src/file.ts`",
    "TEST-QMR-001",
    "pass",
  ]);

  expect(rtmLinksFromRow("| REQ-QMR-001 | SPEC-QMR-001 |  | `src/file.ts` | TEST-QMR-001 | pass |")).toEqual({
    reqId: "REQ-QMR-001",
    specIds: ["SPEC-QMR-001"],
    taskIds: [],
    testIds: ["TEST-QMR-001"],
  });
});
