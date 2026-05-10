---
number: 111
kind: pull-request
type: pull-request
type_locked: false
title: "docs: codify Codex PR review loop (ADR-0015)"
aliases:
  - "docs: codify Codex PR review loop (ADR-0015)"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/111
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-01T10:17:27Z
updated_at: 2026-05-01T10:31:20Z
closed_at: 2026-05-01T10:31:19Z
comments_count: 2
events_count: 7
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-01T10:31:19Z
merge_commit_sha: 7993042241de25105908b870b1ea930ece8691a7
base_ref: main
head_ref: feat/pr-review-loop
review_count: 2
review_comments_count: 2
commit_count: 3
changed_files: 6
additions: 256
deletions: 13
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/111

## Summary

Codifies a bounded **author↔Codex review loop** that applies to every PR. Closes the gap between the existing autonomous-merge gate and the PR-author behavior that earns the green signal.

- **Trigger:** PR `ready_for_review` (or any push on a PR already in that state).
- **Per round:** read findings + CI status → resolve conflicts via merge (never rebase) → smallest fix → `npm run verify` green → push → reply with SHA → resolve threads → **re-request a fresh Codex review every push** (previous approval does not survive a new commit).
- **Soft cap:** 3 rounds. Comment "loop cap reached" then continue or escalate. Warn-only; not a hard block.
- **Exit:** latest-round Codex approval on head SHA + CI green + `mergeStateStatus == CLEAN` + no human review requested. Then `feedback_autonomous_merge.md` gates may fire.
- **Scope:** all PRs (code, docs, memory, template).

## Files

- `docs/adr/0015-codify-codex-pr-review-loop.md` — ADR (Proposed): decision, options A/B/C, consequences.
- `.claude/memory/feedback_pr_review_loop.md` — operational rule with hard stops and constitution mapping (Articles IV, IX).
- `.claude/memory/feedback_autonomous_merge.md` — clarifies the approval signal must be from the *latest* round; adds stale-approval hard stop.
- `.codex/workflows/review-response.md` — adopts the per-iteration contract; adds re-request step ([[11-docs-examples-cli-todo-stage-4-design-md-design-cli-001]]), soft-cap warning template, `gh pr view --json mergeStateStatus,mergeable,statusCheckRollup` recheck.
- `.claude/memory/MEMORY.md` — indexes the new rule.
- `docs/adr/README.md` — regenerated ADR index entry for ADR-0015.

## Test plan

- [x] `npm run verify` green locally.
- [x] `npm run fix:adr-index` shows no further changes.
- [ ] Codex picks up this PR and either approves on the first round or leaves comments — itself the dogfooding test of the loop.
- [ ] On any push triggered by review feedback, re-request Codex review per the new rule.

## Notes

- ADR-0015 records why we picked Option A (rules-only) over Option B (synchronize-event Action) and Option C (hard cap with branch protection). Option B is a possible follow-up if author discipline turns out insufficient.
- This PR is itself memory + docs only, so it qualifies for the `feedback_memory_edits.md` "no changeset, no version bump" rule.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
