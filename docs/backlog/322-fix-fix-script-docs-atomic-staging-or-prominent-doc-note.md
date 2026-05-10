---
number: 322
kind: issue
type: issue
type_locked: false
title: "fix(fix-script-docs): atomic staging or prominent doc note — git add docs/scripts/ not per-file"
aliases:
  - "fix(fix-script-docs): atomic staging or prominent doc note — git add docs/scripts/ not per-file"
state: closed
state_reason: COMPLETED
url: https://github.com/Luis85/agentic-workflow/issues/322
author: Luis85
labels:
  - enhancement
  - area:scripts
  - P3
milestone: null
assignees: []
created_at: 2026-05-06T18:35:02Z
updated_at: 2026-05-06T19:57:17Z
closed_at: 2026-05-06T19:57:17Z
comments_count: 0
events_count: 5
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
  - enhancement
  - area:scripts
  - P3
  - kind/issue
  - type/issue
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/issues/322

## Context

Surfaced as DEFECT-VITEST-001 during `adopt-vitest` (PR [[313-feat-scripts-adopt-vitest-for-script-tests-closes-295]]). `npm run fix:script-docs` regenerates per-script README pages AND the top-level `docs/scripts/README.md` index. Dev only staged the per-script page; the index drifted and `check:script-docs` failed at the verify gate.

## Goal

Eliminate the foot-gun. Either:
- Have `fix:script-docs` print an explicit "stage these N files" hint listing both the index and per-script pages, OR
- Add a prominent README/script-doc note instructing contributors to `git add docs/scripts/` (folder-level), OR
- Provide a companion `npm run stage:script-docs` helper.

## Acceptance

- Contributor running `fix:script-docs` cannot reasonably commit a partial regeneration without seeing the warning.
- `check:script-docs` failure mode references the staging guidance.
- Documented in `scripts/README.md`.

## Source

Specorator-improvement proposal A2 from `specs/adopt-vitest/retrospective.md`. Reviewer finding R-VITEST-004.

## References

- PR [[313-feat-scripts-adopt-vitest-for-script-tests-closes-295]] — DEFECT-VITEST-001 origin.
- PR [[315-chore-adopt-vitest-release-notes-retrospective-stages-10-11]] — retrospective filing.
- `scripts/fix-script-docs.ts`
- `scripts/check-script-docs.ts`
