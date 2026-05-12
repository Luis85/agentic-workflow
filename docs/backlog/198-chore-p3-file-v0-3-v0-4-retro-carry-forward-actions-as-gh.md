---
number: 198
kind: issue
type: issue
type_locked: false
title: "chore(P3): File v0.3 + v0.4 retro carry-forward actions as GH issues"
aliases:
  - "chore(P3): File v0.3 + v0.4 retro carry-forward actions as GH issues"
state: closed
state_reason: COMPLETED
url: https://github.com/Luis85/agentic-workflow/issues/198
author: Luis85
labels:
  - documentation
  - enhancement
  - P3
milestone: null
assignees: []
created_at: 2026-05-02T11:42:08Z
updated_at: 2026-05-02T14:23:55Z
closed_at: 2026-05-02T14:23:55Z
comments_count: 1
events_count: 4
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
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
  - documentation
  - enhancement
  - P3
  - kind/issue
  - type/issue
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/issues/198

**Severity:** P3 — carry-forward retro actions never filed as tracked issues.

## Symptom

`specs/version-0-3-plan/retrospective.md` and `specs/version-0-4-plan/retrospective.md` together carry **8+ unfiled actions** with owners and due dates. None of them appear as GitHub issues, so they keep getting "carried forward" each retro without being acted on.

## Items (from v0.3 + v0.4 retros)

- [ ] `chore(template): add §Notes-on-meta-features to workflow-state-template`
- [ ] `chore(template): warn on T-AREA-NNN heading at col 0 in implementation-log-template` (footgun for `validateIdAreas`)
- [ ] `feat(adr): doc-as-contract review protocol for reviewer agent` — v0.4 retro line 100, due 2026-06-01
- [ ] `chore(template): add worktree-prune item to release-notes-template pre-release checklist` — v0.4 retro
- [ ] `feat(workflow): add release-tag-pending sub-state to Stage 10` — v0.4 retro line 104, due 2026-07-01 (ADR)
- [ ] `docs: codify cross-version handoff doc convention` — v0.4 retro line 103
- [ ] `fix(scripts): warn when quality:metrics --feature is swallowed by npm CLI` — filed separately as [[189-bug-p2-npm-run-quality-metrics-feature-slug-silently-no-ops]]

## Proposed action

Either file each of the above as its own small issue (so retro tables can link them) or treat this issue as the umbrella with sub-checkboxes.

## Acceptance

- [ ] Decide: umbrella issue (this) or split.
- [ ] Each retro action linked to a GH issue from its retro entry.
- [ ] v0.5 retro template includes "carry-forward actions" section that *only* accepts links to GH issues.

## Pointers

- [`specs/version-0-3-plan/retrospective.md`](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-3-plan/retrospective.md)
- [`specs/version-0-4-plan/retrospective.md`](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/retrospective.md)
- [`templates/retrospective-template.md`](https://github.com/Luis85/agentic-workflow/blob/main/templates/retrospective-template.md)
- Issue [[189-bug-p2-npm-run-quality-metrics-feature-slug-silently-no-ops]] — already-filed retro action
