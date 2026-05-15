---
number: 377
kind: issue
type: issue
type_locked: false
title: "arch: deepening opportunities in scripts/ and sites/ — frontmatter, check-runner, markdown reader"
aliases:
  - "arch: deepening opportunities in scripts/ and sites/ — frontmatter, check-runner, markdown reader"
state: closed
state_reason: completed
url: https://github.com/Luis85/agentic-workflow/issues/377
author: Luis85
labels:
  - enhancement
  - area:scripts
  - P3
  - track:specorator-improvement
  - status:draft
  - roadmap:quality-debt-cleanup
  - architecture
milestone: null
assignees: []
created_at: 2026-05-08T14:40:08Z
updated_at: 2026-05-14T15:31:56Z
closed_at: 2026-05-14T15:31:56Z
comments_count: 1
events_count: 0
locked: false
feature_slug: null
stage: null
roadmap_status: planned
draft: null
merged: null
merged_at: null
merge_commit_sha: null
base_ref: null
head_ref: null
review_count: null
review_comments_count: null
commit_count: null
changed_files: null
additions: null
deletions: null
tags:
  - enhancement
  - area:scripts
  - P3
  - track:specorator-improvement
  - status:draft
  - roadmap:quality-debt-cleanup
  - architecture
  - kind/issue
  - type/issue
  - status/planned
---

Source: https://github.com/Luis85/agentic-workflow/issues/377

## Context

Output of `/improve-codebase-architecture` (Matt Pocock skill, Specorator-aligned). Findings captured for a future session to grill into ADR + tasks.

The aim is **depth**: turn shallow modules into deep ones with high leverage at the seam, so tests and AI navigation concentrate complexity in one place.

Glossary used (see `.claude/skills/improve-codebase-architecture/LANGUAGE.md`): module, interface, implementation, depth, seam, adapter, leverage, locality. Deletion test: if the module vanished, would complexity vanish (pass-through) or reappear across callers (earning its keep)?

## Candidates

Ordered by leverage. [[1-spec-kit-v0-1-agentic-sdlc-workflow-foundation]] unblocks [[2-spec-kit-v0-2-skills-layer-sink-catalog]], [[5-docs-examples-scaffold-cli-todo-worked-example-stage-1-idea]], [[6-add-discovery-track-pre-stage-ideation-and-design-sprint]].

### 1. Frontmatter parser seam (highest leverage)

- **Files:** `scripts/lib/repo.ts` (`extractFrontmatter`, `parseSimpleYaml`), `lib/spec-state.ts`, `lib/agent-artifacts.ts`, `lib/quality-metrics.ts`, `lib/release-readiness.ts`, `lib/obsidian.ts`, `lib/roadmaps.ts`, `lib/adr.ts`, `lib/issue-frontmatter.ts`, `check-token-budget.ts`. 9+ consumers each re-coerce the same fields.
- **Problem:** `extractFrontmatter` returns `unknown`. Every caller re-validates `title/owner/stage/...`. Zod is already a runtime dependency (ADR-0023). No typed-artifact seam.
- **Solution shape:** typed artifact reader, e.g. `readArtifact<SpecState>(path) → ParsedArtifact`, with frontmatter validated by a Zod schema co-located with each artifact type.
- **Benefit:** deletion test passes — without it, validation logic re-blooms in 9 files. Tests collapse onto schemas instead of regex + yaml combos.

### 2. Check-runner seam (consolidates 25 `check-*.ts`)

- **Files:** 25 `scripts/check-*.ts` + `scripts/lib/tasks.ts` (hardcoded list) + `scripts/lib/changed-checks.ts` (hardcoded path-to-check mapping).
- **Problem:** every check repeats walk → parse → diagnose → `failIfErrors`. Adding a new check edits 3 places. `verify-changed.ts` if-chain duplicates path globs already implicit in `tasks.ts`.
- **Solution shape:** `Check` interface (`{id, paths, run(ctx) → Diagnostic[]}`). `tasks.ts` becomes a registry. `changed-checks.ts` derives the run set from `paths`. At least two production adapters: `frontmatter-check`, `markdown-link-check`.
- **Benefit:** one place to add a check, real seam (registry + matcher). Tests target the `Check` contract, not orchestration.

### 3. Markdown reader seam

- **Files:** `lib/markdown-links.ts` (240 LOC), `lib/quality-metrics.ts` (1018 LOC), `lib/traceability.ts`, `check-markdown-links.ts`, `lib/issue-frontmatter.ts`, `lib/tasks.ts`. Each rolls its own regex chain.
- **Problem:** 6 consumers re-implement *open .md → frontmatter + links + headings + body*. The shallow `markdown-links.ts` exposes a brittle regex API.
- **Solution shape:** `parseMarkdown(text) → {frontmatter, links, headings, body}` in a single AST-ish pass. `markdown-links` becomes an adapter over it.
- **Benefit:** link-validation tests stop mocking fs walks. Concentrates regex pain.

### 4. `repo.ts` kitchen-sink split

- **File:** `scripts/lib/repo.ts` (305 LOC, 14 mixed exports: paths, fs, frontmatter, diagnostics).
- **Problem:** every check imports 3–5 unrelated helpers. The module name carries no concept. Fails the deletion test by being 3 modules wearing a trenchcoat.
- **Solution shape:** split into `paths.ts` (root, posix, relative), `fs-md.ts` (read/write/walk markdown), `diagnostics.ts` (`failIfErrors`, formatting). Frontmatter moves to candidate [[1-spec-kit-v0-1-agentic-sdlc-workflow-foundation]].
- **Benefit:** imports become self-documenting. No new abstraction — just locality.

### 5. Quality-metrics + release-readiness merge into artifact-analysis

- **Files:** `lib/release-readiness.ts` (842 LOC), `lib/quality-metrics.ts` (1018 LOC). ~1860 LOC total walking the same `specs/` tree, parsing the same frontmatter, scoring overlapping fields.
- **Problem:** two big modules, same concept (artifact completeness). Different consumers (CI gate vs. status report) but identical input model.
- **Solution shape:** `analyzeArtifact(path) → ArtifactReport` shared core. Readiness + metrics become projections. Built on candidate [[1-spec-kit-v0-1-agentic-sdlc-workflow-foundation]].
- **Benefit:** deletion test obvious — collapses ~1860 LOC of duplicate traversal. One place gets bugs about *stage detection* wrong instead of two.

### 6. Sites artifact loader seam

- **Files:** `sites/src/components/AdrList.astro`, `GlossaryList.astro`, `TrackerList.astro`, `StageRail.astro`. Each fetches + parses frontmatter at build.
- **Problem:** build-time data layer absent. Every component reaches into fs + parse. ADR-0039 (hybrid feature tracker) is currently scattered across components.
- **Solution shape:** `sites/src/lib/artifacts.ts` exposing `loadAdrs()`, `loadGlossary()`, `loadTrackers()`. Reuses candidate [[1-spec-kit-v0-1-agentic-sdlc-workflow-foundation]]'s typed reader if shared.
- **Benefit:** components stay declarative. Schema drift is caught once.

### 7. Operational-bot prompt loader (lower priority, flagged only)

- **Files:** `agents/operational/*/PROMPT.md` + scheduled runners.
- **Problem:** thin convention, no schema check. Likely shallow.
- **Note:** skip unless real friction surfaces.

## Out of scope (deletion test = neutral or negative)

- `scripts/lib/find-repo-root.ts` (27 LOC) and `scripts/lib/npm-invocation.ts` (22 LOC) — small but each has one clear job. Inlining loses naming.
- Skill + agent index hand-editing — partially covered by `automation-registry-discover.ts`. Tooling problem, not seam problem.

## Recommended next step

1. Pick candidate [[1-spec-kit-v0-1-agentic-sdlc-workflow-foundation]] first (highest leverage, unblocks [[2-spec-kit-v0-2-skills-layer-sink-catalog]], [[5-docs-examples-scaffold-cli-todo-worked-example-stage-1-idea]], [[6-add-discovery-track-pre-stage-ideation-and-design-sprint]]).
2. Run the grilling loop in a fresh session via `/improve-codebase-architecture` to design the typed-artifact reader interface.
3. Likely artifacts:
   - One ADR for the typed-artifact reader (decision is load-bearing across many modules).
   - One `/spec:start` slug + tasks for the migration of the 9 consumers, batched per Specorator stage rules.
4. Do **not** bundle this refactor into unrelated feature work (skill rule: own task / own PR).

## Constraints to respect

- ADR-0023 — Zod is the chosen runtime validator. Use it.
- ADR-0029 — adapter pipeline additive only. Migration of existing consumers must be incremental.
- Memory rule — branch per concern; verify before push.
- Skill rule — *one adapter = hypothetical seam; two adapters = real seam.* Each new seam needs ≥ 2 production consumers from day 1.

## Related

- Skill: `.claude/skills/improve-codebase-architecture/SKILL.md`
- ADRs: 0023 (Zod), 0029 (additive pipeline), 0039 (hybrid feature-tracker data source)
- Workflow: route via `/specorator:update` since this is template-self change.

---

🤖 Generated by `/improve-codebase-architecture` (Claude Opus 4.7 1M)
