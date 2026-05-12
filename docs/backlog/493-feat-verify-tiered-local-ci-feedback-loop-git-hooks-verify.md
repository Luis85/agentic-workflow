---
number: 493
kind: issue
type: issue
type_locked: false
title: "feat(verify): tiered local/CI feedback loop — git hooks + verify:ci split"
aliases:
  - "feat(verify): tiered local/CI feedback loop — git hooks + verify:ci split"
state: closed
state_reason: completed
url: https://github.com/Luis85/agentic-workflow/issues/493
author: Luis85
labels:
  - enhancement
  - area:ci
  - area:scripts
  - P2
  - track:specorator-improvement
milestone: null
assignees: []
created_at: 2026-05-11T14:43:07Z
updated_at: 2026-05-12T15:10:18Z
closed_at: 2026-05-12T15:10:18Z
comments_count: 0
events_count: 0
locked: false
feature_slug: null
stage: null
roadmap_status: planned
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
  - area:ci
  - area:scripts
  - P2
  - track:specorator-improvement
  - kind/issue
  - type/issue
  - status/planned
---

Source: https://github.com/Luis85/agentic-workflow/issues/493

## Problem

Running `npm run verify` (20+ checks) on every change saturates 8 GB RAM machines and produces slow feedback. Five checks (`check:links`, `check:obsidian`, `check:obsidian-assets`, `check:sites-tokens-mirror`, `check:claude-plugin`) are I/O-heavy drift-detection checks that rarely fail locally but add significant overhead. The Vitest worker pool compounds the memory issue; CI reports flaky test results due to memory pressure.

## Solution

Split the verify gate into a fast local path and a strict CI path:

| Gate | Command | Trigger |
|------|---------|---------|
| Pre-commit | `npm run check:fast` | `git commit` (via hook) |
| Pre-push | `npm run verify:changed` | `git push` (via hook) |
| Full local | `npm run verify` | manual, before opening PR |
| CI | `npm run verify:ci` (new) | PR + push to `main` |

**Changes:**
- Extract 5 CI-only checks into `ciOnlyCheckTasks` in `scripts/lib/tasks.ts`
- New `scripts/verify-ci.ts` — full gate for CI
- Add `simple-git-hooks` for pre-commit (`check:fast`) + pre-push (`verify:changed`) enforcement
- Add `.npmrc` with `node-options=--max-old-space-size=512` to cap heap per process
- Update `verify.yml` to run `npm run verify:ci`
- Register `script:verify-ci` in the automation registry

## Spec & plan

- Spec: `docs/superpowers/specs/2026-05-11-local-ci-feedback-loop-design.md`
- Plan: `docs/superpowers/plans/2026-05-11-local-ci-feedback-loop.md`
