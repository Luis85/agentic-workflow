---
number: 321
kind: issue
type: issue
type_locked: false
title: "fix(traceability): warn on TEST-* IDs in Satisfies fields with named error"
aliases:
  - "fix(traceability): warn on TEST-* IDs in Satisfies fields with named error"
state: closed
state_reason: completed
url: https://github.com/Luis85/agentic-workflow/issues/321
author: Luis85
labels:
  - enhancement
  - area:scripts
  - P3
milestone: null
assignees: []
created_at: 2026-05-06T18:34:48Z
updated_at: 2026-05-06T19:56:09Z
closed_at: 2026-05-06T19:56:09Z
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

Source: https://github.com/Luis85/agentic-workflow/issues/321

## Context

Surfaced as DEFECT-VITEST-002 during the `adopt-vitest` lifecycle (PR [[313-feat-scripts-adopt-vitest-for-script-tests-closes-295]], retro [[315-chore-adopt-vitest-release-notes-retrospective-stages-10-11]]). The traceability validator (`scripts/check-traceability.ts`) only accepts `REQ-*`, `NFR-*`, `SPEC-*` in tasks.md `Satisfies` fields, but the failure mode at first encounter is a generic per-row error that doesn't tell the author *why* `TEST-VITEST-NNN` is rejected.

## Goal

Make the violation self-explanatory: when a `Satisfies` field contains a `TEST-*` (or other unaccepted prefix), emit a named error with remediation guidance ("TEST IDs are not allowed in `Satisfies`; reference them in prose or use the spec.md TEST table column convention").

## Acceptance

- `scripts/check-traceability.ts` emits a `BAD_SATISFIES_PREFIX` (or similar) error class with a fix-it message naming the offending prefix.
- `docs/traceability.md` documents the accepted prefixes for `Satisfies` and the rationale.
- Existing valid traceability still passes.

## Source

Specorator-improvement proposal A1 from `specs/adopt-vitest/retrospective.md`.

## References

- PR [[313-feat-scripts-adopt-vitest-for-script-tests-closes-295]] — DEFECT-VITEST-002 origin.
- PR [[315-chore-adopt-vitest-release-notes-retrospective-stages-10-11]] — retrospective filing.
- `scripts/check-traceability.ts`
- `docs/traceability.md`
