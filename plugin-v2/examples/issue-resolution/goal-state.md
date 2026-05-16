---
title: "EXAMPLE — Goal State — wiki-redirect-fix"
description: "EXAMPLE — do not consume. Worked goal-state.md for the issue-resolution narrative in docs/examples/issue-resolution.md."
example: true
slug: wiki-redirect-fix
intent: "Resolve the wiki-redirect breakage so legacy URLs land on the new article slugs without 404s."
mode: one-shot
cadence: null
status: active
current_phase: review
iteration: 1
act_gate: always
created_at: 2026-01-15T08-45-00Z
updated_at: 2026-01-15T11-30-00Z
---

# Goal — wiki-redirect-fix

> **EXAMPLE — do not consume.** This file is a worked example referenced from [`../../docs/examples/issue-resolution.md`](../../docs/examples/issue-resolution.md).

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

## History

| iteration | started_at | ended_at | outcome |
|---|---|---|---|
| 1 | 2026-01-15T09-00-00Z | 2026-01-15T11-30-00Z | continue |
| 2 | 2026-01-15T14-00-00Z | _(in progress — awaiting maintainer review)_ | _pending_ |

## Act Approvals

| decision-set id | approved-at | approver | approved-items |
|---|---|---|---|
| ds-iter1-2026-01-15T10-15-00 | 2026-01-15T10-20-00Z | reporter | a-1, a-2, a-3 |
