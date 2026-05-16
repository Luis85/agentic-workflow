---
title: "EXAMPLE — Goal State — wiki-redirect-fix"
description: "EXAMPLE — do not consume. Worked goal-state.md for the issue-resolution narrative in docs/examples/issue-resolution.md."
example: true
slug: wiki-redirect-fix
aliases:
  - "Resolve the wiki-redirect breakage so legacy URLs land on the new article slugs without 404s."
intent: "Resolve the wiki-redirect breakage so legacy URLs land on the new article slugs without 404s."
constraints:
  - No changes to article content; redirect mapping only.
  - Complete within one working day.
  - All changes ship through a reviewed PR — direct merges to the redirect map are disallowed.
  - Maintainer sign-off required before merge.
acceptance_criteria:
  - Every legacy URL listed in `legacy-urls.txt` returns a 301 to a working article slug.
  - No `/old/...` URL returns a 404 in a fresh crawl run on staging.
  - The redirect map change is reviewed and merged into the trunk branch.
mode: one-shot
cadence: null
observe_sources:
  - id: src-redirects
    type: repo
    target: "wiki/redirects.yaml"
  - id: src-inventory
    type: document
    target: "wiki/legacy-urls.txt"
  - id: src-crawl-log
    type: document
    target: "ops/crawl-logs/last-week/"
  - id: src-issue
    type: document
    target: "issue thread #1187"
act_gate: always
status: active
current_phase: review
iteration: 1
goal_signed_off: true
escalation_contact: wiki maintainer on rota
created_at: 2026-01-15T08:45:00Z
updated_at: 2026-01-15T11:30:00Z
tags:
  - goal-loop/artifact/goal-state
  - goal-loop/status/active
  - goal-loop/phase/review
---

# Goal — wiki-redirect-fix

> [!warning] Example only — do not consume
> This file is a worked example referenced from [`../../docs/examples/issue-resolution.md`](../../docs/examples/issue-resolution.md). Do not point a live orchestrator at this file.

Canonical state for this goal. Owned by `goal-orchestrator`. Other agents read; only the orchestrator writes here.

## Intent

The wiki's legacy URLs (paths beginning `/old/`) are returning 404 instead of redirecting to the renamed article slugs. The reporter on the issue thread observed it across 41 distinct URLs over the past week. Goal is to restore correct redirect behaviour for every URL in the legacy inventory, ship the change through a reviewed PR, and confirm zero residual 404s on a fresh crawl.

## Constraints

- No changes to article content; redirect mapping only.
- Complete within one working day.
- All changes ship through a reviewed PR — direct merges to the redirect map are disallowed.
- Maintainer sign-off required before merge.

## Acceptance Criteria

Each item must be falsifiable — an outside observer can verify met or unmet.

1. Every legacy URL listed in `legacy-urls.txt` returns a 301 to a working article slug.
2. No `/old/...` URL returns a 404 in a fresh crawl run on staging.
3. The redirect map change is reviewed and merged into the trunk branch.

## Mode & Cadence

- **Mode:** one-shot
- **Cadence:** null
- **Stop condition:** all three acceptance criteria met, or the goal is explicitly abandoned with rationale.

## Observe Sources

| id | type | target |
|---|---|---|
| src-redirects | repo | `wiki/redirects.yaml` |
| src-inventory | document | `wiki/legacy-urls.txt` |
| src-crawl-log | document | `ops/crawl-logs/last-week/` |
| src-issue | document | issue thread #1187 |
| src-pr | repo | the redirect-fix PR, once opened (added at iteration 2) |

## Act Gate Policy

- **Default gate:** always
- **Reversible actions:** auto-approve for purely local edits within the working tree before push; human-approve for pushes and PR mutations.
- **Irreversible actions:** human-approve (non-negotiable).
- **Escalation contact:** wiki maintainer on rota.

## Health

- **Iteration count:** 0 of 25 (default `max_iterations`)
- **Consecutive rejects:** 0 of 3 (default `max_consecutive_rejects`)
- **Failed acts (lifetime):** 0 of 5 (default `max_failed_acts`)
- **Hard-stop status:** healthy

## History

| iteration | phase | started_at | ended_at | outcome | artifact |
|---|---|---|---|---|---|
| 1 | observe | 2026-01-15T09:00:00Z | 2026-01-15T09:25:00Z | observations captured across 4 sources | observations/2026-01-15T09-00-00.md |
| 1 | orient | 2026-01-15T09:25:00Z | 2026-01-15T09:45:00Z | orientation refreshed | orientation.md |
| 1 | decide | 2026-01-15T09:45:00Z | 2026-01-15T10:15:00Z | 3-item decision set proposed | decisions.md#ds-iter1-2026-01-15T10-15-00 |
| 1 | act | 2026-01-15T10:20:00Z | 2026-01-15T11:10:00Z | 3 actions executed; redirect PR opened | actions/iter-1/a-1.md, actions/iter-1/a-2.md, actions/iter-1/a-3.md |
| 1 | review | 2026-01-15T11:10:00Z | 2026-01-15T11:30:00Z | continue | reviews/2026-01-15T11-30-00.md |
| 2 | observe | 2026-01-15T14:00:00Z | _(in progress — awaiting maintainer review)_ | _pending_ | _pending_ |

The iteration-1 decision set `ds-iter1-2026-01-15T10-15-00` was approved by the reporter at `2026-01-15T10:20:00Z` covering actions `a-1`, `a-2`, and `a-3`; the actor logs cite that approval as the gate-passage record.
