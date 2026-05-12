---
number: 182
kind: pull-request
type: pull-request
type_locked: false
title: "feat(issue-breakdown): Phase 1 design + plan (spec-only PR)"
aliases:
  - "feat(issue-breakdown): Phase 1 design + plan (spec-only PR)"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/182
author: Luis85
labels: []
milestone: v0.5.1
assignees: []
created_at: 2026-05-02T10:25:52Z
updated_at: 2026-05-02T10:35:25Z
closed_at: 2026-05-02T10:35:23Z
comments_count: 0
events_count: 6
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-02T10:35:23Z
merge_commit_sha: 1234e74d15218308a0548d25a293b3eb1507303e
base_ref: main
head_ref: spec/issue-breakdown-design
review_count: 0
review_comments_count: 0
commit_count: 8
changed_files: 2
additions: 1780
deletions: 0
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
  - milestone/v0.5.1
---

Source: https://github.com/Luis85/agentic-workflow/pull/182

## Summary

Spec + plan for the new **issue-breakdown** opt-in track. No code yet — this PR ships only the design spec and implementation plan so reviewers can sign off the shape before any artifacts land.

The track decomposes a GitHub issue (post `/spec:tasks`) into independent draft PRs by parsing `tasks.md`'s `## Parallelisable batches` section, opens one body-only draft PR per slice with an empty scaffold commit, and edits the parent issue body to add a sentinel-bracketed `## Work packages` checklist.

Tracking issue: [[183-v0-6-1-issue-breakdown-track-close-out]] (v0.5.1 milestone).

## Artifacts in this PR

- `docs/superpowers/specs/2026-05-02-issue-breakdown-design.md` — design spec (3 review rounds, approved cosmetic-only at round 3).
- `docs/superpowers/plans/2026-05-02-issue-breakdown.md` — Phase 1 implementation plan (2 review rounds, approved cosmetic-only at round 2).
- `.gitignore` — `.issue-breakdown-staging/` entry.

Phase 1 deliverables in the plan (not yet built):
- `.claude/skills/issue-breakdown/SKILL.md` (conductor)
- `.claude/commands/issue/breakdown.md` (`/issue:breakdown <n>`)
- `.claude/agents/issue-breakdown.md` (specialist subagent)
- `templates/issue-breakdown-pr-body-template.md`
- `templates/issue-breakdown-issue-section.md`
- `docs/issue-breakdown-track.md`
- `docs/adr/0022-add-issue-breakdown-track.md`
- Cross-references in `AGENTS.md`, `CLAUDE.md`, `docs/sink.md`, `.claude/commands/README.md`, `.claude/skills/README.md`, plus regenerated command-inventory blocks in `README.md` and `docs/workflow-overview.md`.

Phase 2 (operational bot at `agents/operational/issue-breakdown-bot/`) is deferred to a follow-up PR.

## Notes for reviewers

- **Conductor pattern deviation.** `/issue:breakdown` intentionally skips the canonical `inputs/` intake gate (input is the issue + an already-completed `tasks.md`, not a new work package). Documented in the methodology doc and ADR-0022.
- **Empty-commit per slice.** GitHub requires `head ≠ base` for `gh pr create --draft`. Each slice branch carries one empty `chore(<area>): scaffold T-<AREA>-NNN slice` commit. CI implications are enumerated in the spec's "CI implications" section.
- **Idempotency.** Re-runs key off the `<!-- issue-breakdown-slice: issue-<n>-<NN> -->` HTML comment in PR bodies and a sentinel-bracketed re-edit zone in the parent issue. Concurrent run during Phase 2 = hard refuse with run URL surfaced.
- **Bootstrap caveat.** First `/issue:breakdown` run on the dogfood tracking issue requires the bootstrap PRs (which build the conductor itself) to have the slice-tag pasted into their bodies by hand.

## Spec / plan review history

- Spec: 3 rounds (initial → 7 issues → 4 blockers → cosmetic) → approved.
- Plan: 2 rounds (initial → 3 blockers → cosmetic) → approved.

## Test plan

- [x] `npm run verify` green locally.
- [x] `check:agents`, `check:commands`, `check:frontmatter`, `check:adr-index`, `check:links` all pass.
- [ ] Reviewer-driven dogfood (after Phase 1 lands): open a tracking issue, run `/issue:breakdown <n>` against it, observe N draft PRs + an updated `## Work packages` section.

## Follow-up

Refs [[183-v0-6-1-issue-breakdown-track-close-out]] (v0.5.1 tracking issue). Once this PR merges, Phase 1 implementation lands as a single bootstrap PR per the plan's Bootstrap section; subsequent issues use `/issue:breakdown <n>` end-to-end.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
