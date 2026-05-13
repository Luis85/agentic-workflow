import { test, expect } from "vitest";
import {
  evidenceFrontmatterDiagnostics,
  examplesCoverageDiagnostics,
  parseStageProgressTable,
  specStateDiagnosticsForText,
} from "../../scripts/lib/spec-state.js";

const REL = "specs/feat/workflow-state.md";
const FEATURE_DIR = "feat";

const cleanFrontmatter = `---
feature: feat
area: FEAT
current_stage: idea
status: active
last_updated: 2026-04-29
last_agent: analyst
artifacts:
  idea.md: in-progress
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
`;

const cleanBody = `
# Workflow state — feat

## Stage progress

| Stage | Artifact | Status |
|---|---|---|
| 1. Idea | \`idea.md\` | in-progress |
| 2. Research | \`research.md\` | pending |
| 3. Requirements | \`requirements.md\` | pending |
| 4. Design | \`design.md\` | pending |
| 5. Specification | \`spec.md\` | pending |
| 6. Tasks | \`tasks.md\` | pending |
| 7. Implementation | \`implementation-log.md\` | pending |
| 8. Testing | \`test-plan.md\`, \`test-report.md\` | pending |
| 9. Review | \`review.md\`, \`traceability.md\` | pending |
| 10. Release | \`release-notes.md\` | pending |
| 11. Learning | \`retrospective.md\` | pending |

## Skips

> None.

## Blocks

> None.

## Hand-off notes

Free-form.

## Open clarifications

> None.
`;

const cleanText = `${cleanFrontmatter}${cleanBody}`;

function diagnose(text: string, options?: { artifactExists?: (name: string) => boolean }): string[] {
  return specStateDiagnosticsForText(REL, FEATURE_DIR, text, options);
}

test("clean fixture passes with no diagnostics", () => {
  expect(diagnose(cleanText)).toEqual([]);
});

test("missing YAML frontmatter is reported", () => {
  const text = "no frontmatter here\n";
  expect(diagnose(text)).toEqual([`${REL} is missing YAML frontmatter`]);
});

test("missing required frontmatter key is reported", () => {
  const text = cleanText.replace("area: FEAT\n", "");
  const diagnostics = diagnose(text);
  expect(diagnostics.includes(`${REL} missing frontmatter key: area`)).toBeTruthy();
});

test("non-uppercase area code is rejected", () => {
  const text = cleanText.replace("area: FEAT", "area: feat");
  const diagnostics = diagnose(text);
  expect(diagnostics.includes(`${REL} area must be an uppercase alphanumeric code`)).toBeTruthy();
});

test("unsupported current_stage is rejected", () => {
  const text = cleanText.replace("current_stage: idea", "current_stage: ideation");
  const diagnostics = diagnose(text);
  expect(diagnostics.includes(`${REL} has unsupported current_stage: ideation`)).toBeTruthy();
});

test("non-ISO last_updated is rejected", () => {
  const text = cleanText.replace("last_updated: 2026-04-29", "last_updated: 04/29/2026");
  const diagnostics = diagnose(text);
  expect(diagnostics.includes(`${REL} last_updated must use YYYY-MM-DD`)).toBeTruthy();
});

test("feature must match folder name", () => {
  const text = cleanText.replace("feature: feat", "feature: other-feat");
  const diagnostics = diagnose(text);
  expect(diagnostics.includes(`${REL} feature must match its folder name: ${FEATURE_DIR}`)).toBeTruthy();
});

test("artifact map missing a canonical artifact is reported", () => {
  const text = cleanText.replace("  research.md: pending\n", "");
  const diagnostics = diagnose(text);
  expect(diagnostics.includes(`${REL} artifacts missing research.md`)).toBeTruthy();
});

test("unknown artifact name is rejected", () => {
  const text = cleanText.replace(
    "  retrospective.md: pending\n---",
    "  retrospective.md: pending\n  ghost.md: pending\n---",
  );
  const diagnostics = diagnose(text);
  expect(diagnostics.includes(`${REL} artifacts includes unknown artifact ghost.md`)).toBeTruthy();
});

test("unsupported artifact status is rejected", () => {
  const text = cleanText.replace("idea.md: in-progress", "idea.md: ongoing");
  const diagnostics = diagnose(text);
  expect(diagnostics.includes(`${REL} artifact idea.md has unsupported status: ongoing`)).toBeTruthy();
});

test("complete artifact whose file is missing is reported", () => {
  const text = cleanText.replace("idea.md: in-progress", "idea.md: complete");
  const diagnostics = diagnose(text, { artifactExists: () => false });
  expect(diagnostics.includes(`${REL} marks idea.md as complete, but idea.md does not exist`)).toBeTruthy();
});

test("retrospective skipped is rejected", () => {
  const text = cleanText.replace("retrospective.md: pending", "retrospective.md: skipped");
  const diagnostics = diagnose(text);
  expect(diagnostics.includes(`${REL} must not skip retrospective.md`)).toBeTruthy();
});

test("active status without an open current-stage artifact is reported", () => {
  const text = cleanText.replace("idea.md: in-progress", "idea.md: complete");
  const diagnostics = diagnose(text);
  expect(diagnostics.includes(`${REL} status is active, but no idea artifact is pending or in-progress`)).toBeTruthy();
});

test("blocked status without a blocked current-stage artifact is reported", () => {
  const text = cleanText
    .replace("status: active", "status: blocked")
    .replace("idea.md: in-progress", "idea.md: pending");
  const diagnostics = diagnose(text);
  expect(diagnostics.includes(`${REL} status is blocked, but no idea artifact is blocked`)).toBeTruthy();
});

test("done status with non-complete artifact is reported", () => {
  const text = cleanText
    .replace("current_stage: idea", "current_stage: learning")
    .replace("status: active", "status: done")
    .replaceAll(": pending", ": complete")
    .replace("idea.md: in-progress", "idea.md: complete")
    .replace("retrospective.md: complete", "retrospective.md: pending");
  const diagnostics = diagnose(text);
  expect(diagnostics.some((message) =>
      message.startsWith(`${REL} status is done, but retrospective.md is pending`),
    )).toBeTruthy();
});

test("done status with unresolved clarifications is reported", () => {
  const text = completeWorkflowText().replace(
    "## Open clarifications\n\n> None.",
    "## Open clarifications\n\n- [ ] CLAR-FEAT-001 — Resolve before completion.",
  );
  const diagnostics = diagnose(text);
  expect(diagnostics.includes(`${REL} status is done, but Open clarifications has 1 unresolved item(s)`)).toBeTruthy();
});

test("done status with only resolved clarifications passes the clarification gate", () => {
  const text = completeWorkflowText().replace(
    "## Open clarifications\n\n> None.",
    "## Open clarifications\n\n- [x] CLAR-FEAT-001 — resolved 2026-05-01.",
  );
  const diagnostics = diagnose(text);
  expect(diagnostics.some((message) => message.includes("Open clarifications has"))).toBe(false);
});

test("missing Stage progress artifact table is reported", () => {
  const text = cleanText.replace(/\| Stage \| Artifact \| Status \|[\s\S]*?Learning \| `retrospective.md` \| pending \|\n/m, "");
  const diagnostics = diagnose(text);
  expect(diagnostics.includes(`${REL} missing Stage progress artifact table`)).toBeTruthy();
});

test("Stage progress table missing an artifact row is reported", () => {
  const text = cleanText.replace(
    "| 2. Research | `research.md` | pending |\n",
    "",
  );
  const diagnostics = diagnose(text);
  expect(diagnostics.includes(`${REL} Stage progress table missing research.md`)).toBeTruthy();
});

test("Stage progress table drift between table and frontmatter is reported", () => {
  const text = cleanText.replace(
    "| 2. Research | `research.md` | pending |",
    "| 2. Research | `research.md` | complete |",
  );
  const diagnostics = diagnose(text);
  expect(diagnostics.includes(
      `${REL} Stage progress table has research.md as complete, but frontmatter says pending`,
    )).toBeTruthy();
});

test("missing required section is reported", () => {
  const text = cleanText.replace("## Skips\n\n> None.\n\n", "");
  const diagnostics = diagnose(text);
  expect(diagnostics.includes(`${REL} missing section: Skips`)).toBeTruthy();
});

test("skipped artifact without mention in Skips section is reported", () => {
  const text = cleanText
    .replace("research.md: pending", "research.md: skipped")
    .replace(
      "| 2. Research | `research.md` | pending |",
      "| 2. Research | `research.md` | skipped |",
    );
  const diagnostics = diagnose(text);
  expect(diagnostics.includes(
      `${REL} marks research.md as skipped, but Skips section does not document it`,
    )).toBeTruthy();
});

test("skipped artifact mentioned in Skips section passes the skip-doc check", () => {
  const text = cleanText
    .replace("research.md: pending", "research.md: skipped")
    .replace(
      "| 2. Research | `research.md` | pending |",
      "| 2. Research | `research.md` | skipped |",
    )
    .replace("## Skips\n\n> None.", "## Skips\n\n- `research.md` skipped because no upstream sources required.");
  const diagnostics = diagnose(text);
  expect(diagnostics.some((message) =>
      message.includes("Skips section does not document"),
    )).toBe(false);
});

test("examplesCoverageDiagnostics passes when no example subdirs are missing workflow-state.md", () => {
  expect(examplesCoverageDiagnostics([])).toEqual([]);
});

test("examplesCoverageDiagnostics reports each example subdir missing workflow-state.md", () => {
  expect(examplesCoverageDiagnostics(["examples/foo", "examples/bar"])).toEqual([
      "examples/foo missing workflow-state.md",
      "examples/bar missing workflow-state.md",
    ]);
});

test("parseStageProgressTable extracts artifact-status pairs", () => {
  const table = parseStageProgressTable(`
| Stage | Artifact | Status |
|---|---|---|
| 1. Idea | \`idea.md\` | complete |
| 8. Testing | \`test-plan.md\`, \`test-report.md\` | pending |
`);
  expect(table.get("idea.md")).toBe("complete");
  expect(table.get("test-plan.md")).toBe("pending");
  expect(table.get("test-report.md")).toBe("pending");
});

const EVIDENCE_REL = "examples/glossary-term/EVIDENCE.md";

const validEvidence = `---
date: 2026-05-12
commit: c2c6ef483cd544d3e0a75612eaf98f645e51a5c5
commands: |
  /spec:start glossary-term DOCS
  /spec:idea
caveats: |
  Desk-validated; CI validates artifacts deterministically.
---

# Evidence
`;

test("evidenceFrontmatterDiagnostics passes with all required keys present", () => {
  expect(evidenceFrontmatterDiagnostics(EVIDENCE_REL, validEvidence)).toEqual([]);
});

test("evidenceFrontmatterDiagnostics reports missing frontmatter", () => {
  const text = "# Evidence\nno frontmatter\n";
  expect(evidenceFrontmatterDiagnostics(EVIDENCE_REL, text)).toContain(
    `${EVIDENCE_REL} is missing YAML frontmatter`,
  );
});

test("evidenceFrontmatterDiagnostics reports each missing required key", () => {
  const text = `---
date: 2026-05-12
commit: c2c6ef483cd544d3e0a75612eaf98f645e51a5c5
---
`;
  const diags = evidenceFrontmatterDiagnostics(EVIDENCE_REL, text);
  expect(diags).toContain(`${EVIDENCE_REL} missing required key: commands`);
  expect(diags).toContain(`${EVIDENCE_REL} missing required key: caveats`);
});

test("evidenceFrontmatterDiagnostics does not report present keys as missing", () => {
  const diags = evidenceFrontmatterDiagnostics(EVIDENCE_REL, validEvidence);
  expect(diags.some((d) => d.includes("missing required key"))).toBe(false);
});

test("evidenceFrontmatterDiagnostics rejects non-ISO date", () => {
  const text = validEvidence.replace("date: 2026-05-12", "date: tomorrow");
  expect(evidenceFrontmatterDiagnostics(EVIDENCE_REL, text)).toContain(
    `${EVIDENCE_REL} date must use YYYY-MM-DD`,
  );
});

test("evidenceFrontmatterDiagnostics accepts ISO date", () => {
  const diags = evidenceFrontmatterDiagnostics(EVIDENCE_REL, validEvidence);
  expect(diags.some((d) => d.includes("date must"))).toBe(false);
});

test("evidenceFrontmatterDiagnostics rejects short commit SHA", () => {
  const text = validEvidence.replace(
    "commit: c2c6ef483cd544d3e0a75612eaf98f645e51a5c5",
    "commit: abc",
  );
  expect(evidenceFrontmatterDiagnostics(EVIDENCE_REL, text)).toContain(
    `${EVIDENCE_REL} commit must be a 40-char hex SHA or "pending"`,
  );
});

test("evidenceFrontmatterDiagnostics accepts pending commit", () => {
  const text = validEvidence.replace(
    "commit: c2c6ef483cd544d3e0a75612eaf98f645e51a5c5",
    "commit: pending",
  );
  const diags = evidenceFrontmatterDiagnostics(EVIDENCE_REL, text);
  expect(diags.some((d) => d.includes("commit must"))).toBe(false);
});

test("evidenceFrontmatterDiagnostics rejects empty commands block scalar", () => {
  const text = validEvidence.replace(
    "commands: |\n  /spec:start glossary-term DOCS\n  /spec:idea",
    "commands: |",
  );
  expect(evidenceFrontmatterDiagnostics(EVIDENCE_REL, text)).toContain(
    `${EVIDENCE_REL} commands must not be empty`,
  );
});

test("evidenceFrontmatterDiagnostics rejects empty caveats block scalar", () => {
  const text = validEvidence.replace(
    "caveats: |\n  Desk-validated; CI validates artifacts deterministically.",
    "caveats: |",
  );
  expect(evidenceFrontmatterDiagnostics(EVIDENCE_REL, text)).toContain(
    `${EVIDENCE_REL} caveats must not be empty`,
  );
});

test("evidenceFrontmatterDiagnostics accepts non-empty block scalars", () => {
  const diags = evidenceFrontmatterDiagnostics(EVIDENCE_REL, validEvidence);
  expect(diags.some((d) => d.includes("must not be empty"))).toBe(false);
});

test("evidenceFrontmatterDiagnostics rejects empty commands with strip chomping (|-)", () => {
  const text = validEvidence.replace(
    "commands: |\n  /spec:start glossary-term DOCS\n  /spec:idea",
    "commands: |-",
  );
  expect(evidenceFrontmatterDiagnostics(EVIDENCE_REL, text)).toContain(
    `${EVIDENCE_REL} commands must not be empty`,
  );
});

test("evidenceFrontmatterDiagnostics rejects empty commands with keep chomping (|+)", () => {
  const text = validEvidence.replace(
    "commands: |\n  /spec:start glossary-term DOCS\n  /spec:idea",
    "commands: |+",
  );
  expect(evidenceFrontmatterDiagnostics(EVIDENCE_REL, text)).toContain(
    `${EVIDENCE_REL} commands must not be empty`,
  );
});

test("evidenceFrontmatterDiagnostics rejects empty commands with folded strip (>-)", () => {
  const text = validEvidence.replace(
    "commands: |\n  /spec:start glossary-term DOCS\n  /spec:idea",
    "commands: >-",
  );
  expect(evidenceFrontmatterDiagnostics(EVIDENCE_REL, text)).toContain(
    `${EVIDENCE_REL} commands must not be empty`,
  );
});

test("evidenceFrontmatterDiagnostics accepts non-empty block scalar with chomping indicator", () => {
  const text = validEvidence.replace(
    "commands: |",
    "commands: |-",
  );
  const diags = evidenceFrontmatterDiagnostics(EVIDENCE_REL, text);
  expect(diags.some((d) => d.includes("commands must not be empty"))).toBe(false);
});

test("evidenceFrontmatterDiagnostics rejects blank date value (key present, no value)", () => {
  const text = validEvidence.replace("date: 2026-05-12", "date:");
  expect(evidenceFrontmatterDiagnostics(EVIDENCE_REL, text)).toContain(
    `${EVIDENCE_REL} date must use YYYY-MM-DD`,
  );
});

test("evidenceFrontmatterDiagnostics rejects blank commit value (key present, no value)", () => {
  const text = validEvidence.replace(
    "commit: c2c6ef483cd544d3e0a75612eaf98f645e51a5c5",
    "commit:",
  );
  expect(evidenceFrontmatterDiagnostics(EVIDENCE_REL, text)).toContain(
    `${EVIDENCE_REL} commit must be a 40-char hex SHA or "pending"`,
  );
});

test("evidenceFrontmatterDiagnostics rejects empty double-quoted commands with inline comment", () => {
  const text = validEvidence.replace(
    "commands: |\n  /spec:start glossary-term DOCS\n  /spec:idea",
    'commands: "" # no commands run',
  );
  expect(evidenceFrontmatterDiagnostics(EVIDENCE_REL, text)).toContain(
    `${EVIDENCE_REL} commands must not be empty`,
  );
});

test("evidenceFrontmatterDiagnostics rejects empty single-quoted caveats with inline comment", () => {
  const text = validEvidence.replace(
    "caveats: |\n  Desk-validated; CI validates artifacts deterministically.",
    "caveats: '' # none",
  );
  expect(evidenceFrontmatterDiagnostics(EVIDENCE_REL, text)).toContain(
    `${EVIDENCE_REL} caveats must not be empty`,
  );
});

test("evidenceFrontmatterDiagnostics rejects empty block scalar with inline comment (| # note)", () => {
  const text = validEvidence.replace(
    "commands: |\n  /spec:start glossary-term DOCS\n  /spec:idea",
    "commands: | # no commands",
  );
  expect(evidenceFrontmatterDiagnostics(EVIDENCE_REL, text)).toContain(
    `${EVIDENCE_REL} commands must not be empty`,
  );
});

test("evidenceFrontmatterDiagnostics rejects empty block scalar with folded+comment (>- # note)", () => {
  const text = validEvidence.replace(
    "caveats: |\n  Desk-validated; CI validates artifacts deterministically.",
    "caveats: >- # no caveats",
  );
  expect(evidenceFrontmatterDiagnostics(EVIDENCE_REL, text)).toContain(
    `${EVIDENCE_REL} caveats must not be empty`,
  );
});

test("evidenceFrontmatterDiagnostics rejects comment-only inline value (key: # comment)", () => {
  const text = validEvidence.replace(
    "commands: |\n  /spec:start glossary-term DOCS\n  /spec:idea",
    "commands: # no commands run",
  );
  expect(evidenceFrontmatterDiagnostics(EVIDENCE_REL, text)).toContain(
    `${EVIDENCE_REL} commands must not be empty`,
  );
});

test("evidenceFrontmatterDiagnostics accepts non-empty block scalar with inline comment (| # note)", () => {
  const text = validEvidence.replace(
    "commands: |",
    "commands: | # run order",
  );
  const diags = evidenceFrontmatterDiagnostics(EVIDENCE_REL, text);
  expect(diags.some((d) => d.includes("commands must not be empty"))).toBe(false);
});

test("evidenceFrontmatterDiagnostics rejects empty block scalar with indentation indicator (|2)", () => {
  const text = validEvidence.replace(
    "commands: |\n  /spec:start glossary-term DOCS\n  /spec:idea",
    "commands: |2",
  );
  expect(evidenceFrontmatterDiagnostics(EVIDENCE_REL, text)).toContain(
    `${EVIDENCE_REL} commands must not be empty`,
  );
});

test("evidenceFrontmatterDiagnostics accepts non-empty block scalar with indentation indicator (|2)", () => {
  const text = validEvidence.replace(
    "commands: |\n  /spec:start glossary-term DOCS\n  /spec:idea",
    "commands: |2\n  /spec:start glossary-term DOCS\n  /spec:idea",
  );
  const diags = evidenceFrontmatterDiagnostics(EVIDENCE_REL, text);
  expect(diags.some((d) => d.includes("commands must not be empty"))).toBe(false);
});

test("evidenceFrontmatterDiagnostics rejects |2 block scalar with under-indented content (1 space)", () => {
  const text = validEvidence.replace(
    "commands: |\n  /spec:start glossary-term DOCS\n  /spec:idea",
    "commands: |2\n /spec:start glossary-term DOCS",
  );
  expect(evidenceFrontmatterDiagnostics(EVIDENCE_REL, text)).toContain(
    `${EVIDENCE_REL} commands must not be empty`,
  );
});

test("evidenceFrontmatterDiagnostics rejects empty block scalar with indentation+chomping indicator (>1-)", () => {
  const text = validEvidence.replace(
    "caveats: |\n  Desk-validated; CI validates artifacts deterministically.",
    "caveats: >1-",
  );
  expect(evidenceFrontmatterDiagnostics(EVIDENCE_REL, text)).toContain(
    `${EVIDENCE_REL} caveats must not be empty`,
  );
});

test("evidenceFrontmatterDiagnostics rejects empty double-quoted commands value", () => {
  const text = validEvidence.replace(
    "commands: |\n  /spec:start glossary-term DOCS\n  /spec:idea",
    'commands: ""',
  );
  expect(evidenceFrontmatterDiagnostics(EVIDENCE_REL, text)).toContain(
    `${EVIDENCE_REL} commands must not be empty`,
  );
});

test("evidenceFrontmatterDiagnostics rejects empty single-quoted caveats value", () => {
  const text = validEvidence.replace(
    "caveats: |\n  Desk-validated; CI validates artifacts deterministically.",
    "caveats: ''",
  );
  expect(evidenceFrontmatterDiagnostics(EVIDENCE_REL, text)).toContain(
    `${EVIDENCE_REL} caveats must not be empty`,
  );
});

function completeWorkflowText(): string {
  return cleanText
    .replace("current_stage: idea", "current_stage: learning")
    .replace("status: active", "status: done")
    .replace("idea.md: in-progress", "idea.md: complete")
    .replaceAll(": pending", ": complete")
    .replace("| 1. Idea | `idea.md` | in-progress |", "| 1. Idea | `idea.md` | complete |")
    .replaceAll("| pending |", "| complete |");
}
