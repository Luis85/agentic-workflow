---
number: 188
kind: issue
type: bug
type_locked: false
title: "bug(P2): check:frontmatter accepts future-dated last_updated/updated values"
aliases:
  - "bug(P2): check:frontmatter accepts future-dated last_updated/updated values"
state: closed
state_reason: COMPLETED
url: https://github.com/Luis85/agentic-workflow/issues/188
author: Luis85
labels:
  - bug
  - area:scripts
milestone: null
assignees: []
created_at: 2026-05-02T11:41:12Z
updated_at: 2026-05-02T13:33:39Z
closed_at: 2026-05-02T13:33:39Z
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

Source: https://github.com/Luis85/agentic-workflow/issues/188

**Severity:** P2 — silent staleness in frontmatter `last_updated` / `updated` fields.

## Symptom

`specs/version-0-5-plan/workflow-state.md:6` and `…/implementation-log.md:12` carry `last_updated: 2026-05-04` / `updated: 2026-05-04`. Today is 2026-05-02 — these dates are 2 days in the future.

Hand-off log entries Stage 7 also show `2026-05-04` author timestamps written before that calendar date elapsed (likely operator clock drift or template autofill).

## Impact

- `quality:metrics` and downstream traceability tools trust frontmatter dates.
- `git blame` vs `last_updated` divergence breaks audit narratives.
- v0.4 retro called out a similar class of issue; not yet fixed.

## Proposed fix

Tighten `scripts/check-frontmatter.ts` (or whichever script validates workflow-state frontmatter) to:

- Reject `last_updated` / `updated` values strictly greater than `today + 0d` (UTC).
- Emit stable diagnostic code `FRONTMATTER_FUTURE_DATE` with file:line.
- Fail closed in `verify:content` tier; advisory in `verify:fast`.

## Acceptance

- [ ] New deterministic check, with one new test asserting future-dated frontmatter fails.
- [ ] Existing v0.5 plan dates corrected (or accept them as "predictive" with explicit waiver).
- [ ] `tools/automation-registry.yml` entry updated.

## Pointers

- [`specs/version-0-5-plan/workflow-state.md:6`](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-5-plan/workflow-state.md)
- [`specs/version-0-5-plan/implementation-log.md:12`](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-5-plan/implementation-log.md)
- [`scripts/`](https://github.com/Luis85/agentic-workflow/tree/main/scripts) — locate the existing frontmatter checker
