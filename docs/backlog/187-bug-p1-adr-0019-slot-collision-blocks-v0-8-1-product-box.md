---
number: 187
kind: issue
type: bug
type_locked: false
title: "bug(P1): ADR-0019 slot collision blocks v0.8.1 product-box plan"
aliases:
  - "bug(P1): ADR-0019 slot collision blocks v0.8.1 product-box plan"
state: closed
state_reason: COMPLETED
url: https://github.com/Luis85/agentic-workflow/issues/187
author: Luis85
labels:
  - bug
milestone: null
assignees: []
created_at: 2026-05-02T11:39:09Z
updated_at: 2026-05-02T13:35:08Z
closed_at: 2026-05-02T13:35:08Z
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
  - kind/issue
  - type/bug
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/issues/187

**Severity:** P1 — blocks v0.8.1 product-box plan execution ([[145-v0-8-1-product-box-feature]]).

## Problem

`docs/superpowers/plans/2026-05-01-product-box.md` Chunk 1 reserves `ADR-0019` for the product-box ADR. Slot is taken:

- `docs/adr/0019-add-design-track.md` exists on `main`.
- ADR-0020 = release branch strategy (PR [[156-feat-v05-branch-strategy-adr-release-notes-config]]).
- ADR-0021 = fresh-surface release package (PR [[157-feat-v05-t-v05-002-package-contract-req-v05-012-fresh]]).
- ADR-0022 already reserved by [[183-v0-6-1-issue-breakdown-track-close-out]] issue-breakdown plan.

## Impact

Plan Chunk 1 Task `1.3` will fail when the product-box implementer tries to create `docs/adr/0019-add-product-box-feature.md`. Same risk for the issue-breakdown plan if both proceed in parallel without an allocation contract.

## Root cause

ADR slots are reserved in long-lived plan documents but not registered anywhere central. Two parallel plans can both reserve the same number; collisions are detected only at implementation time.

## Acceptance

- [ ] Re-allocate product-box ADR to next free slot (≥ 0023 at time of execution).
- [ ] Update plan + design spec + [[145-v0-8-1-product-box-feature]] issue body cross-refs.
- [ ] Decide on a soft contract for ADR-slot allocation:
  - Option A — `record-decision` skill writes the slot to a registry file (`tools/adr-registry.yml`?) at *plan-time*, not execution-time.
  - Option B — Plans use placeholder `ADR-NEXT` and the implementing PR gets the next free number.
  - Option C — Status quo + manual collision-check at PR open.
- [ ] If A or B: file follow-up implementation issue.
- [ ] If C: add a short note in `docs/adr/README.md` reminding plan authors to verify free slot at PR-open.

## Pointers

- [`docs/superpowers/plans/2026-05-01-product-box.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/superpowers/plans/2026-05-01-product-box.md)
- [`docs/adr/`](https://github.com/Luis85/agentic-workflow/tree/main/docs/adr) — slots 0019–0022 occupied/reserved
- Issue [[145-v0-8-1-product-box-feature]] — product-box tracker (now flagged blocked)

Blocks [[145-v0-8-1-product-box-feature]].
