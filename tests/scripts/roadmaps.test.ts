import { test, expect } from "vitest";
import fs from "node:fs";
import path from "node:path";
import {
  collectRoadmapDigest,
  linkedArtifactPathsFromStrategy,
  renderRoadmapDigest,
  renderRoadmapEvidence,
  summarizeEvidenceArtifact,
  validateRoadmapStateData,
} from "../../scripts/lib/roadmaps.js";
import { repoRoot } from "../../scripts/lib/repo.js";

test("roadmap state validation accepts ISO review dates and pending documents", () => {
  const diagnostics = validateRoadmapStateData(
    "roadmaps/product/roadmap-state.md",
    "product",
    validState(),
    ".",
  );

  expect(diagnostics).toEqual([]);
});

test("roadmap state validation rejects cadence text in next_review", () => {
  const diagnostics = validateRoadmapStateData(
    "roadmaps/product/roadmap-state.md",
    "product",
    { ...validState(), next_review: "weekly Monday" },
    ".",
  );

  expect(diagnostics.some((diagnostic) => diagnostic.code === "ROADMAP_STATE_DATE")).toBe(true);
});

test("roadmap state validation rejects blank scalar fields parsed as empty objects", () => {
  const diagnostics = validateRoadmapStateData(
    "roadmaps/product/roadmap-state.md",
    "product",
    { ...validState(), last_agent: {} },
    ".",
  );

  expect(diagnostics.some(
      (diagnostic) =>
        diagnostic.code === "ROADMAP_STATE_KEY" && diagnostic.message === "missing frontmatter key: last_agent",
    )).toBe(true);
});

test("roadmap state validation checks required document keys and statuses", () => {
  const diagnostics = validateRoadmapStateData(
    "roadmaps/product/roadmap-state.md",
    "product",
    {
      ...validState(),
      documents: {
        strategy: "done",
        board: "pending",
      },
    },
    ".",
  );

  expect(diagnostics.some((diagnostic) => diagnostic.code === "ROADMAP_STATE_DOCUMENT_STATUS")).toBe(true);
  expect(diagnostics.some((diagnostic) => diagnostic.message.includes("documents missing delivery_plan"))).toBe(true);
});

test("roadmap evidence extracts linked artifact paths from strategy markdown", () => {
  const paths = linkedArtifactPathsFromStrategy(`
| Type | Path | Why |
|---|---|---|
| spec | \`specs/auth/workflow-state.md\` | state |
| project | \`projects/client/deliverables-map.md\` | delivery |
| ignored | \`templates/roadmap-state-template.md\` | template |
| duplicate | \`specs/auth/workflow-state.md\` | duplicate |
| traversal | \`specs/../../../../tmp/secret.md\` | unsafe |
`);

  expect(paths).toEqual(["projects/client/deliverables-map.md", "specs/auth/workflow-state.md"]);
});

test("roadmap evidence rejects path traversal before filesystem reads", () => {
  const artifact = summarizeEvidenceArtifact("specs/../../../../tmp/secret.md");

  expect(artifact.exists).toBe(false);
  expect(artifact.kind).toBe("invalid-artifact");
  expect(artifact.summary).toBe("Rejected unsafe linked artifact path.");
});

test("roadmap evidence summarizes missing linked artifacts", () => {
  const artifact = summarizeEvidenceArtifact("specs/not-a-real-feature/workflow-state.md");

  expect(artifact.exists).toBe(false);
  expect(artifact.kind).toBe("feature-state");
  expect(artifact.summary).toBe("Missing linked artifact.");
});

test("roadmap evidence renderer includes warnings", () => {
  const markdown = renderRoadmapEvidence({
    roadmap: "product",
    strategyPath: "roadmaps/product/roadmap-strategy.md",
    generatedAt: "2026-04-29T00:00:00.000Z",
    linkedArtifacts: ["specs/missing/workflow-state.md"],
    artifacts: [
      {
        path: "specs/missing/workflow-state.md",
        exists: false,
        kind: "feature-state",
        title: "workflow-state.md",
        summary: "Missing linked artifact.",
      },
    ],
    warnings: ["specs/missing/workflow-state.md is linked but missing"],
  });

  expect(markdown).toMatch(/Roadmap evidence - product/);
  expect(markdown).toMatch(/specs\/missing\/workflow-state\.md is linked but missing/);
});

test("roadmap digest generates an audience-specific draft from roadmap artifacts", () => {
  const slug = "test-digest-roadmap";
  const roadmapDir = path.join(repoRoot, "roadmaps", slug);
  fs.rmSync(roadmapDir, { recursive: true, force: true });
  fs.mkdirSync(roadmapDir, { recursive: true });

  try {
    fs.writeFileSync(
      path.join(roadmapDir, "roadmap-strategy.md"),
      [
        "# Strategy",
        "",
        "## Outcomes",
        "",
        "- Reduce onboarding uncertainty for delivery teams.",
        "",
        "## Audiences",
        "",
        "- Leadership needs trade-off visibility.",
      ].join("\n"),
      "utf8",
    );
    fs.writeFileSync(
      path.join(roadmapDir, "roadmap-board.md"),
      [
        "# Board",
        "",
        "## Now",
        "",
        "| Item | Outcome |",
        "|---|---|",
        "| State checker | Roadmaps are verifiable. |",
        "",
        "## Next",
        "",
        "- Communication digest for stakeholder updates.",
      ].join("\n"),
      "utf8",
    );
    fs.writeFileSync(
      path.join(roadmapDir, "delivery-plan.md"),
      [
        "# Delivery",
        "",
        "## Risks",
        "",
        "- External updates must not imply commitments.",
      ].join("\n"),
      "utf8",
    );
    fs.writeFileSync(
      path.join(roadmapDir, "stakeholder-map.md"),
      [
        "# Stakeholders",
        "",
        "## Leadership",
        "",
        "- Needs decisions, risk, and investment signal.",
      ].join("\n"),
      "utf8",
    );

    const report = collectRoadmapDigest(slug, "leadership");
    const markdown = renderRoadmapDigest(report);

    expect(report.audience).toBe("leadership");
    expect(report.strategyMissing).toBe(false);
    expect(report.strategyPath).toBe("roadmaps/test-digest-roadmap/roadmap-strategy.md");
    expect(report.warnings).toEqual([]);
    expect(report.emphasis.includes("trade-offs")).toBe(true);
    expect(report.sections.some((section) => section.title === "Now")).toBe(true);
    expect(markdown).toMatch(/Roadmap digest - test-digest-roadmap/);
    expect(markdown).toMatch(/Needs decisions, risk, and investment signal/);
  } finally {
    fs.rmSync(roadmapDir, { recursive: true, force: true });
  }
});

test("roadmap digest rejects unsafe roadmap slugs before filesystem reads", () => {
  const report = collectRoadmapDigest("../test-digest-roadmap", "leadership");

  expect(report.strategyMissing).toBe(true);
  expect(report.sources).toEqual([]);
  expect(report.sections).toEqual([]);
  expect(report.warnings.includes("Invalid roadmap slug. Use a kebab-case folder name without path separators.")).toBe(true);
});

test("roadmap digest reports missing strategy through structured state", () => {
  const report = collectRoadmapDigest("missing-roadmap", "leadership");

  expect(report.strategyMissing).toBe(true);
  expect(report.strategyPath).toBe("roadmaps/missing-roadmap/roadmap-strategy.md");
  expect(report.warnings.includes("roadmaps/missing-roadmap/roadmap-strategy.md is missing")).toBe(true);
});

function validState(): Record<string, unknown> {
  return {
    roadmap: "product",
    status: "active",
    scope_type: "mixed",
    last_review: "2026-04-28",
    next_review: "2026-05-28",
    last_updated: "2026-04-28",
    last_agent: "roadmap-manager",
    documents: {
      strategy: "pending",
      board: "pending",
      delivery_plan: "pending",
      stakeholders: "pending",
      communication_log: "pending",
      decision_log: "pending",
    },
  };
}
