---
number: 189
kind: issue
type: bug
type_locked: false
title: "bug(P2): npm run quality:metrics --feature=<slug> silently no-ops"
aliases:
  - "bug(P2): npm run quality:metrics --feature=<slug> silently no-ops"
state: closed
state_reason: completed
url: https://github.com/Luis85/agentic-workflow/issues/189
author: Luis85
labels:
  - bug
  - area:scripts
milestone: null
assignees: []
created_at: 2026-05-02T11:41:13Z
updated_at: 2026-05-02T13:34:06Z
closed_at: 2026-05-02T13:34:06Z
comments_count: 0
events_count: 3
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
  - bug
  - area:scripts
  - kind/issue
  - type/bug
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/issues/189

**Severity:** P2 — documented v0.4 retro action that hasn't shipped.

## Symptom

`npm run quality:metrics --feature=<slug>` silently no-ops because npm CLI swallows the `--feature` argument before it reaches `scripts/quality-metrics.ts`.

Workaround: `npm run quality:metrics -- --feature <slug>`.

## Source

`specs/version-0-4-plan/retrospective.md:63` flagged this and assigned an owner (dev) with due date 2026-06-15. Not yet shipped.

## Proposed fix

- Detect the bare `--feature=` form and emit a clear error guiding to the `-- --feature` form, OR
- Pre-parse `process.env.npm_config_feature` (npm sets this when args follow the flag form).
- Add a regression test in `tests/scripts/quality-metrics.test.ts`.

## Acceptance

- [ ] Running `npm run quality:metrics --feature=v05` fails clearly (not silently) with a one-line fix instruction.
- [ ] Documented in `scripts/quality-metrics.ts` header comment.
- [ ] v0.4 retro entry marked done.

## Pointers

- [`specs/version-0-4-plan/retrospective.md`](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/retrospective.md) — line 63
- [`scripts/quality-metrics.ts`](https://github.com/Luis85/agentic-workflow/blob/main/scripts/quality-metrics.ts)
