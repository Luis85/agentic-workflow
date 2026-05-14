---
id: GOLDEN-PATH-CONTRACT-001
title: Golden-path demo contract
status: accepted
last-updated: 2026-05-12
---

# Golden-path demo contract

This document defines the demo subject, install path, expected artifacts, evidence schema, validation scope, and success criteria for the Specorator golden-path proof (SPEC-V06-002).

## Demo subject

**Feature slug:** `glossary-term`
**Area code:** `DOCS`
**Feature description:** Add the term *Tracer Bullet* to the project glossary at `docs/glossary/tracer-bullet.md`.

The feature is deliberately small — a markdown-only change with no language-stack assumption — so the lifecycle content can be read end-to-end in one sitting. It is the same subject as the tutorial in `docs/tutorials/first-feature.md`, which lets the tutorial point directly to the live evidence.

## Install path

The intended demo uses the **plugin-first install path** (Layer 1 + Layer 2):

1. **Layer 1 — CLI:** `npm install -g specorator` installs the Specorator CLI.
2. **Layer 2 — Plugin:** `/plugin marketplace add Luis85/agentic-workflow` installs the workflow plugin into Claude Code.
3. Open an empty project folder and start Claude Code: `claude`.

All lifecycle stages are driven with `/spec:*` slash commands inside Claude Code.

> **Current evidence scope (CLAR-V06-003):** A fully automated end-to-end CI demo is deferred until the plugin-first install path is stable. The current evidence package uses desk-validated artifacts produced against this contract and the live agent definitions, with CI validation of artifact correctness. See `examples/glossary-term/EVIDENCE.md`.

## Expected artifacts

A complete run of the `glossary-term` feature produces the following files under `specs/glossary-term/` (and a delivered artifact at `docs/glossary/tracer-bullet.md`):

| Artifact | Stage | When done |
|---|---|---|
| `workflow-state.md` | All | `current_stage: learning`, `status: done`, all artifacts `complete` |
| `idea.md` | 1 — Idea | `id: IDEA-DOCS-001`, brief + open questions |
| `research.md` | 2 — Research | `id: RESEARCH-DOCS-001`, OQs answered |
| `requirements.md` | 3 — Requirements | `id: PRD-DOCS-001`, ≥ 1 EARS `REQ-DOCS-NNN` |
| `design.md` | 4 — Design | Parts A (UX) · B (UI) · C (Architecture) |
| `spec.md` | 5 — Specification | `id: SPECDOC-DOCS-001`, SPEC-DOCS-NNN interfaces |
| `tasks.md` | 6 — Tasks | `id: TASKS-DOCS-001`, T-DOCS-NNN in TDD order |
| `implementation-log.md` | 7 — Implementation | Per-task entries; `docs/glossary/tracer-bullet.md` present |
| `test-plan.md` | 8 — Testing | `id: TESTPLAN-DOCS-001` |
| `test-report.md` | 8 — Testing | `id: TESTREPORT-DOCS-001`, all tests passed |
| `review.md` | 9 — Review | Verdict: Approved |
| `traceability.md` | 9 — Review | Full chain REQ → SPEC → T → TEST |
| `retrospective.md` | 11 — Learning | `id: RETRO-DOCS-001` |

The delivered artifact `docs/glossary/tracer-bullet.md` must have:
- Frontmatter: `term: Tracer Bullet`, `slug: tracer-bullet`, `status: accepted`
- Body sections: `## Definition`, `## Why it matters`, `## Examples`, `## Avoid`, `## See also`

## Evidence-note schema

Every example folder must contain `EVIDENCE.md` with the following frontmatter:

```yaml
---
date: YYYY-MM-DD
commit: <40-char SHA or "pending">
commands: |
  /spec:start glossary-term DOCS
  /spec:idea
  ...
caveats: |
  Any limitations or known differences from a live run.
---
```

## Validation scope

| Check | Script | What it validates |
|---|---|---|
| Workflow state | `check-spec-state` | `workflow-state.md` frontmatter, artifact map, stage progress table |
| EVIDENCE.md present | `check-spec-state` | Every example dir with `workflow-state.md` also has `EVIDENCE.md` |
| Frontmatter validity | `check-frontmatter` | No future dates; README/ADR/state files get their specific rules |
| Markdown links | `check-markdown-links` | Internal links resolve |

## Success criteria

1. `examples/glossary-term/` exists with 13 lifecycle artifacts + `EVIDENCE.md`.
2. `docs/glossary/tracer-bullet.md` exists with accepted frontmatter and all required sections.
3. All checks in *Validation scope* pass in CI (`npm run verify` green).
4. `docs/tutorials/first-feature.md` no longer carries the "No live run yet" caveat.
