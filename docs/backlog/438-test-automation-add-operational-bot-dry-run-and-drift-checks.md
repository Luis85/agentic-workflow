---
number: 438
kind: pull-request
type: pull-request
type_locked: false
title: "test(automation): add operational bot dry-run and drift checks"
aliases:
  - "test(automation): add operational bot dry-run and drift checks"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/438
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-09T20:22:02Z
updated_at: 2026-05-10T09:54:11Z
closed_at: 2026-05-10T09:54:09Z
comments_count: 0
events_count: 0
locked: false
feature_slug: null
stage: null
roadmap_status: planned
draft: false
merged: true
merged_at: 2026-05-10T09:54:09Z
merge_commit_sha: 7408a078822c1f5b74ecaa0ae2de12705a1d8c07
base_ref: develop
head_ref: test/issue-343-bot-dryrun-drift
review_count: null
review_comments_count: null
commit_count: null
changed_files: 4
additions: 307
deletions: 4
tags:
  - kind/pull-request
  - type/pull-request
  - status/planned
---

Source: https://github.com/Luis85/agentic-workflow/pull/438

## Summary

- Enforces all 8 required `PROMPT.md` sections from `agents/operational/README.md` contract (adds `## Process`, `## Hard rules`, `## Idempotency`, `## Failure handling`, `## Dry-run mode` to the existing 3-section check in `validateOperationalAgents`)
- Adds two new drift codes: `OP_AGENT_NAME` (heading slug ≠ directory name) and `OP_AGENT_README_REF` (README doesn't reference `PROMPT.md`)
- New test file `tests/scripts/operational-bot-dryrun.test.ts` provides offline-safe, deterministic dry-run evidence for all 6 bots, plus fixture tests for the two new drift codes
- Updates `docs/project-review-workflow.md` Inspect phase to name the evidence sources reviewers should collect for operational bot alignment

Closes [[343-test-automation-add-operational-bot-dry-run-and-drift-checks]].

## Test plan

- [x] `npx vitest run tests/scripts/operational-bot-dryrun.test.ts tests/scripts/agent-artifacts.test.ts` — 15 tests pass
- [x] `npm run check:agents` — ok
- [x] `npm run verify` — green (exit 0)
- [x] `npx tsc --noEmit -p tsconfig.scripts.json` — no errors

🤖 Generated with [Claude Code](https://claude.ai/claude-code)
