---
number: 443
kind: pull-request
type: pull-request
type_locked: false
title: "feat(workflow): add /issue:tackle conductor skill"
aliases:
  - "feat(workflow): add /issue:tackle conductor skill"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/443
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-09T22:40:00Z
updated_at: 2026-05-10T13:27:13Z
closed_at: 2026-05-10T13:27:12Z
comments_count: 0
events_count: 0
locked: false
feature_slug: null
stage: null
roadmap_status: planned
draft: false
merged: true
merged_at: 2026-05-10T13:27:11Z
merge_commit_sha: d7f5d299629e008063b8ab0a9873468d27fc1f0b
base_ref: develop
head_ref: feat/tackle-issue
review_count: null
review_comments_count: null
commit_count: null
changed_files: 12
additions: 916
deletions: 26
tags:
  - kind/pull-request
  - type/pull-request
  - status/planned
---

Source: https://github.com/Luis85/agentic-workflow/pull/443

## Summary

- Adds `/issue:tackle <N>` — a triage-first conductor that auto-triggers when the user says "tackle issue #N", "resolve issue #N", "work on issue #N", "fix issue #N", "tackle PR #N", or "resolve PR #N".
- Triage step (Step 3) classifies type, priority, scope, and clarity **before** any work begins — classification drives every downstream routing decision.
- Checks the local `issues/<N>-*.md` mirror (per ADR-0031) for `spec_slug` and `roadmap_status`, then merges with GitHub API data.
- Scans body checkboxes and any linked `specs/<slug>/tasks.md` for open tasks; routes to four cases: spec with open tasks, spec continuing, body-only tasks, or fresh work with no tasks.
- Creates an isolated worktree at `.worktrees/issue-<N>-<slug>` on a `fix/` or `feat/` topic branch, runs verify, and opens a draft PR that closes the issue.

## Surfaces changed

| File | Change |
|---|---|
| `.claude/skills/tackle-issue/SKILL.md` | New conductor skill |
| `.claude/commands/issue/tackle.md` | New `/issue:tackle` slash command |
| `tools/automation-registry.yml` | Registry entry for `skill:tackle-issue` |
| `docs/slash-commands.md`, `docs/workflow-overview.md`, `.claude/commands/README.md`, `.claude/skills/README.md` | Generated — updated by `npm run fix:commands` |
| `claude-plugin/specorator/{skills,commands}/tackle-issue/` | Generated — updated by `npm run build:claude-plugin` |

## Test plan

- [ ] Invoke `/issue:tackle 123` on a real open issue — confirm triage summary is shown before proceeding.
- [ ] Confirm local `issues/123-*.md` is read when present; GitHub API used as fallback.
- [ ] Confirm worktree is created at `.worktrees/issue-123-<slug>` on a fresh `fix/` or `feat/` branch.
- [ ] Re-run `/issue:tackle 123` when worktree already exists — confirm idempotency guard triggers.
- [ ] Invoke on a closed issue — confirm user is warned and prompted before proceeding.
- [ ] `npm run verify` passes (already green locally).

🤖 Generated with [Claude Code](https://claude.com/claude-code)
