---
number: 42
kind: pull-request
type: pull-request
type_locked: false
title: "docs(tutorial): desk-validate first-feature against current main"
aliases:
  - "docs(tutorial): desk-validate first-feature against current main"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/42
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-04-28T19:54:34Z
updated_at: 2026-04-28T20:03:36Z
closed_at: 2026-04-28T20:03:34Z
comments_count: 0
events_count: 4
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-04-28T20:03:34Z
merge_commit_sha: e0c499c11b7b1dd754e674526f77726e240e4b43
base_ref: main
head_ref: docs/validate-first-feature-tutorial
review_count: 2
review_comments_count: 2
commit_count: 2
changed_files: 1
additions: 46
deletions: 36
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/42

## Summary

Path C of the validation plan agreed in chat: desk-validate the first-feature tutorial without running it live. Re-read every `/spec:*` command, every agent definition, and every artifact template against the tutorial; patch all drift; flip the Status banner.

### Subject change

The original tutorial added a row to an inline glossary **table in `README.md`**. That table no longer exists — [ADR-0010](docs/adr/0010-shard-glossary-into-one-file-per-term.md) sharded the glossary into one-file-per-term under `docs/glossary/`. The tutorial subject is now **create `docs/glossary/tracer-bullet.md` from `templates/glossary-entry-template.md`**. A pragmatism note up front tells the reader that a real glossary entry would normally just use `/glossary:new`; the lifecycle is run here for teaching.

### Per-stage drift fixed

Each step was cross-checked against the live template / command / agent file. Concrete drift, with the source of truth in parens:

- **Stage 0** — workflow-state.md frontmatter `current_stage: idea` + Stage progress table (`templates/workflow-state-template.md`). The made-up `Active stage: Stage 1 — Idea` line is gone. Tutorial now uses `/spec:start glossary-term DOCS` to set the AREA explicitly.
- **Stage 1** — idea.md sections are now the real ones — `Problem statement`, `Target users`, `Desired outcome`, `Constraints`, `Open questions` (`templates/idea-template.md`). The made-up `Goal` / `Success signal` is gone.
- **Stage 2** — research.md sections aligned with `templates/research-template.md`.
- **Stage 3** — requirements.md is a PRD (`id: PRD-DOCS-NNN`) with `REQ-DOCS-NNN` inside.
- **Stage 4** — design.md owner=architect, collaborators=[ux-designer, ui-designer, architect], Parts A/B/C (`templates/design-template.md`).
- **Stage 5** — spec.md uses `id: SPECDOC-DOCS-NNN`, with `SPEC-DOCS-NNN` per interface (`templates/spec-template.md`).
- **Stage 6** — tasks.md follows `templates/tasks-template.md` — emoji markers, `Satisfies:` field, owner restricted to `dev|qa|sre|human`, TDD ordering enforced.
- **Stage 7** — `/spec:implement` runs one task per invocation, routes by owner, proposes a per-task commit `feat(<area>): <task-id> <title>`. Tutorial walks qa-then-dev. implementation-log entry shape (Files changed, Commit, Spec reference, Outcome, Deviation) is correct now.
- **Stage 8** — test-report has a Summary table + Per-requirement results table — not "every assertion as PASS".
- **Stage 9** — review verdict is the checkbox triplet (Approved / Approved with conditions / Blocked) per `templates/review-template.md`. Mentions RTM regeneration.
- **Stage 11** — retrospective sections from `templates/retrospective-template.md` (Outcome, What worked, What didn't, Spec adherence, Process observations) — not the made-up What-worked/What-didn't/Actions triple.

### Status banner

```
Status: Desk-validated 2026-04-28 against commit `bbe92492ac`. Every step
was cross-checked against the live `/spec:*` command files, the agent
definitions, and the artifact templates. No live run yet — a 60–90
minute end-to-end re-run from a clean clone is still planned, and any
discrepancies it surfaces will be patched in a follow-up.
```

## Test plan

- [x] `npm run verify` green locally — links, ADR index, command inventories, script docs, frontmatter, spec state, traceability all pass.
- [x] Subject swap is consistent — every reference to "README glossary" replaced with `docs/glossary/<slug>.md`; cleanup snippet at the bottom updated.
- [x] Hub-drift trigger does not fire — only edits to existing files, no add/rename/remove under `docs/`.
- [ ] Live tutorial re-run from a clean clone — explicitly out of scope for this PR; deferred to a follow-up branch as agreed.

## Out of scope

- Live workflow run (Path A from the original three-option list).
- Edits to other docs/ files.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
