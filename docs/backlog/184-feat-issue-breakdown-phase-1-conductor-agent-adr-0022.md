---
number: 184
kind: pull-request
type: pull-request
type_locked: false
title: "feat(issue-breakdown): Phase 1 — conductor + agent + ADR-0022"
aliases:
  - "feat(issue-breakdown): Phase 1 — conductor + agent + ADR-0022"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/184
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-02T10:51:29Z
updated_at: 2026-05-02T11:55:20Z
closed_at: 2026-05-02T11:55:18Z
comments_count: 11
events_count: 23
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-02T11:55:18Z
merge_commit_sha: a8c7b3e2fff6e67a39a67abc5c119780139ac01f
base_ref: main
head_ref: feat/issue-breakdown-phase-1
review_count: 12
review_comments_count: 14
commit_count: 21
changed_files: 19
additions: 642
deletions: 12
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/184

## Summary

Phase 1 of the issue-breakdown track (closes part of [[183-v0-6-1-issue-breakdown-track-close-out]]):

- New conductor skill `/issue:breakdown <n>` (`.claude/skills/issue-breakdown/SKILL.md`).
- Specialist agent (`.claude/agents/issue-breakdown.md`) with narrow tool list.
- PR-body and issue-section templates under `templates/`.
- Methodology doc `docs/issue-breakdown-track.md`.
- ADR-0022 — adopt issue-breakdown track.
- `.gitignore` entry for `.issue-breakdown-staging/`.
- Registry entry in `tools/automation-registry.yml` for the new skill.
- Cross-references in `AGENTS.md`, `CLAUDE.md`, `.claude/skills/README.md`, `.claude/commands/README.md`, `docs/sink.md`, `README.md`, `docs/workflow-overview.md`.

Phase 2 (operational bot under `agents/operational/issue-breakdown-bot/`) is deferred to a follow-up PR per [[183-v0-6-1-issue-breakdown-track-close-out]].

## Notes for reviewers

- `/issue:breakdown` intentionally skips the canonical `inputs/` intake gate that the shared conductor pattern (`_shared/conductor-pattern.md`) requires of new conductors. Rationale: the input is the GitHub issue + an already-completed `tasks.md`, not a fresh work package. Documented in `docs/issue-breakdown-track.md` and ADR-0022.
- ADR-0022 explains the trade-offs that led to a post-/spec:tasks track instead of extending `/spec:tasks` itself.
- Token-budget tightening: the AGENTS.md \"Eleven workflow-conductor skills\" sentence dropped its in-line list and now links to `.claude/skills/README.md` so the always-loaded chain stays under the 20480-byte cap.
- Bootstrap caveat: this PR ships as one PR (chicken-and-egg) per the spec; future issues use `/issue:breakdown <n>` end-to-end.

## Spec / design

- Spec: docs/superpowers/specs/2026-05-02-issue-breakdown-design.md
- Plan: docs/superpowers/plans/2026-05-02-issue-breakdown.md
- ADR: docs/adr/0022-add-issue-breakdown-track.md
- Tracking issue: [[183-v0-6-1-issue-breakdown-track-close-out]] (PR [[182-feat-issue-breakdown-phase-1-design-plan-spec-only-pr]] = spec + plan, already merged)

## Test plan

- [x] \`npm run verify\` green locally.
- [x] \`check:agents\`, \`check:commands\`, \`check:frontmatter\`, \`check:adr-index\`, \`check:links\`, \`check:token-budget\`, \`test:scripts\` (automation registry) all pass.
- [ ] Reviewer-driven dogfood: open a tracking issue, run the conductor against it, observe N draft PRs + an updated \`## Work packages\` section.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
