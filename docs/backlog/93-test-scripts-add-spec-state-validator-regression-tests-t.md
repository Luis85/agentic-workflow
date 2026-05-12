---
number: 93
kind: pull-request
type: pull-request
type_locked: false
title: "test(scripts): add spec-state validator regression tests (T-V03-005a)"
aliases:
  - "test(scripts): add spec-state validator regression tests (T-V03-005a)"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/93
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-04-30T19:47:44Z
updated_at: 2026-04-30T20:28:59Z
closed_at: 2026-04-30T20:28:57Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-04-30T20:28:57Z
merge_commit_sha: d4603b649df3b41c647acdd6249b2bf304acb84a
base_ref: main
head_ref: feat/v03-validator-tests
review_count: 0
review_comments_count: 0
commit_count: 1
changed_files: 10
additions: 588
deletions: 204
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/93

## Summary

- Extract pure validation logic from `scripts/check-spec-state.ts` into a new `scripts/lib/spec-state.ts` so it can be unit-tested without spawning the script. The script becomes a thin wrapper that injects `fs.existsSync` via an `artifactExists` callback.
- Add `tests/scripts/spec-state.test.ts` with 20 characterization tests covering every failure mode of the spec-state validator.
- Behaviour-preserving: same diagnostic strings, same exit code paths, verify gate stays green.

## Why

First slice of v0.3 issue **T-V03-005 — Validator regression tests**. Before hardening the validator (T-V03-003) we need a red-bar safety net so changes to the rules can be made under TDD instead of by hope. Mirrors the `scripts/lib/obsidian-assets.ts` + `tests/scripts/obsidian-assets.test.ts` pattern that already shipped in v0.2.

This PR is **T-V03-005a only** (spec-state). T-V03-005b (traceability) follows in a separate PR per the *branch per concern* memory rule.

## Coverage

The new tests assert one diagnostic per scenario:
- clean fixture passes
- missing frontmatter / required key / non-uppercase area
- unsupported `current_stage` / `status` / non-ISO `last_updated`
- `feature` vs folder-name mismatch
- artifact map: missing canonical entry, unknown name, unsupported status, complete-but-file-missing, retrospective skipped
- `status: active` without an open current-stage artifact
- `status: blocked` without a blocked artifact
- `status: done` with a non-complete artifact
- Stage progress table missing / row missing / drift between table and frontmatter
- missing required section
- `parseStageProgressTable` cell extraction

## Linked artifacts

- Plan: [`specs/version-0-3-plan/tasks.md`](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-3-plan/tasks.md) — T-V03-005a
- Existing pattern: [`scripts/lib/obsidian-assets.ts`](https://github.com/Luis85/agentic-workflow/blob/main/scripts/lib/obsidian-assets.ts), [`tests/scripts/obsidian-assets.test.ts`](https://github.com/Luis85/agentic-workflow/blob/main/tests/scripts/obsidian-assets.test.ts)

## Test plan

- [x] `npm run test:scripts` → 80 pass (60 existing + 20 new)
- [x] `npm run verify` → all 13 gates green
- [x] `scripts/check-spec-state.ts` still emits identical diagnostics on existing repo content
- [x] No production behaviour change — wrapper script delegates to lib

## Follow-ups

- T-V03-005b — same treatment for `scripts/check-traceability.ts` (next PR on its own branch)
- T-V03-003 — harden artifact-state validation (TDD on top of this safety net)
- T-V03-004 — harden traceability validation (after 005b)

🤖 Generated with [Claude Code](https://claude.com/claude-code)
