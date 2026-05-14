---
number: 163
kind: pull-request
type: pull-request
type_locked: false
title: "feat(v04): add T-V04-009 release-notes.md starter"
aliases:
  - "feat(v04): add T-V04-009 release-notes.md starter"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/163
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-01T17:51:53Z
updated_at: 2026-05-01T22:47:04Z
closed_at: 2026-05-01T18:42:15Z
comments_count: 0
events_count: 5
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: false
merged_at: null
merge_commit_sha: 3dca755ef8f5db39a60d97a1d35e6923cbdae4c4
base_ref: main
head_ref: feat/v04-t009-release-docs-starter
review_count: 1
review_comments_count: 1
commit_count: 1
changed_files: 1
additions: 117
deletions: 0
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/163

> **2026-05-01 update:** PR [[164-feat-v04-add-t-v04-009-release-notes-md-starter]] was opened as an accidental duplicate of this PR (Codex task on `codex/prepare-pull-request-163-for-review` produced a fresh PR with byte-identical content instead of marking this one ready). [[164-feat-v04-add-t-v04-009-release-notes-md-starter]] has been closed; this PR ([[163-feat-v04-add-t-v04-009-release-notes-md-starter]]) remains the canonical starter for T-V04-009. To progress: mark this PR ready for review (or comment `@codex review` to trigger a review while it's still Draft).

## Summary

Starter for **T-V04-009 — Update public release documentation** (issue [[89-v0-4-ci-quality-gates-metrics-maturity-model]]).

T-V04-009 is the only remaining v0.4 task whose dependencies are now all closed (T-V04-003 ✔, T-V04-005 ✔ in PR [[152-docs-v04-close-t-v04-005-007-008-in-workflow-state]], T-V04-008 ✔ in PR [[152-docs-v04-close-t-v04-005-007-008-in-workflow-state]]). This PR drops a populated skeleton of `specs/version-0-4-plan/release-notes.md` so the release-manager can pick up substantive editing without re-discovering scope.

## What's in the starter

- **Frontmatter** — fully populated with `id: RELEASE-V04-001`, `status: draft`, `version: v0.4.0`, inputs (PRD/SPECDOC/TASKS), and dates.
- **§Summary** — drafted summary frame the release-manager can edit or replace.
- **§Changes / §New** — pre-populated with the 6 already-shipped tasks (T-V04-001..005, T-V04-007, T-V04-008, T-V04-004 via PR [[149-feat-v04-close-t-v04-004-ci-readiness-for-verify-yml]]) and their PR numbers. Each entry references the relevant `docs/*.md` artifacts.
- **§Rollback plan, §Observability** — pre-filled, mostly stable (v0.4 ships no runtime).
- **§Verification steps** — first 5 steps drafted (`npm ci`, `npm test`, `npm run verify`, `npm run quality:metrics`, `npm run doctor`); contributor adds T-V04-011-derived steps.
- **TODO markers** — deliberately scattered through §Improved, §User-visible impact, §Readiness summary, §Known limitations, §Communication, §Validation baseline for v0.5. These cannot be locked until T-V04-006 (qa tests), T-V04-010 (product page), T-V04-011 (release readiness), and T-V04-012 (v0.5 handoff) land.

## Deliberate non-changes

- **`workflow-state.md` is NOT modified** in this PR. Reason: PR [[152-docs-v04-close-t-v04-005-007-008-in-workflow-state]] (since merged) modified the §Hand-off notes section of the same file. The contributor who picks up substantive T-V04-009 work should flip `release-notes.md: pending` to `in-progress` and add a hand-off note as part of their first edit. (PR [[152-docs-v04-close-t-v04-005-007-008-in-workflow-state]] has now landed on `main`, so the original conflict-avoidance rationale is no longer active — the contributor is free to update `workflow-state.md` here without merge concern.)
- **`README.md` §Roadmap row v0.4** is NOT modified. That edit belongs to T-V04-009 substantive work, not the starter (it should flip from "Planned" to "Done" only when the release ships, per the v0.3 pattern).
- **`docs/specorator.md`** is NOT touched here.

## Pickup checklist for the next contributor

- [ ] Fill all TODO markers in §Summary, §Improved, §User-visible impact, §Readiness summary, §Known limitations, §Communication, §Validation baseline for v0.5.
- [ ] Update `workflow-state.md`: flip `release-notes.md` from `pending` to `in-progress`, add a `2026-MM-DD (release-manager): T-V04-009 in progress` hand-off note. (PR [[152-docs-v04-close-t-v04-005-007-008-in-workflow-state]] has merged — no conflict risk.)
- [ ] Cross-check the §Changes block against the final list of merged PRs at the time of release.
- [ ] Update `README.md` §Roadmap row v0.4 from "Planned" to "Done" with a link to this file (do this only when release ships, per v0.3 pattern).
- [ ] Update `docs/specorator.md` v0.4 references where applicable.
- [ ] Run `npm run check:specs` and `npm run verify` on the final state.
- [ ] Once `status: complete`, T-V04-009 is done and unblocks T-V04-010 (product page positioning).

## Verification

- [x] `npm run verify` — `ok in 15.3s`
- [x] CI `verify` job green on this PR
- [ ] Codex review (Drafts don't auto-trigger; comment `@codex review` to request)

## Trace

- Refs: [[89-v0-4-ci-quality-gates-metrics-maturity-model]] (T-V04-009)
- Satisfies (partial): REQ-V04-007 (public release documentation), SPEC-V04-006

🤖 Generated with [Claude Code](https://claude.com/claude-code)
