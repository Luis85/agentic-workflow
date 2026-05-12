---
number: 281
kind: pull-request
type: pull-request
type_locked: false
title: "feat(workflow): adopt issue-first interaction model"
aliases:
  - "feat(workflow): adopt issue-first interaction model"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/281
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-03T19:19:44Z
updated_at: 2026-05-03T20:51:21Z
closed_at: 2026-05-03T20:51:20Z
comments_count: 0
events_count: 23
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-03T20:51:20Z
merge_commit_sha: b4dae85029c3151f217b7f9947629ad048ea33f4
base_ref: main
head_ref: feat/issue-first-interaction
review_count: 34
review_comments_count: 44
commit_count: 16
changed_files: 6
additions: 1416
deletions: 0
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/281

## Summary

- Scaffolds full spec lifecycle for issue [[274-feat-workflow-adopt-issue-first-interaction-model]] (`adopt-issue-first-interaction-model`)
- Stages 1–3 complete: `idea.md`, `research.md`, `requirements.md` (39 REQs, EARS notation)
- ADR-0033 accepted: locks sentinel-block mechanism, non-fatal sync contract, `issue:` frontmatter field, track-to-commit-type mapping
- `/spec:clarify` run post-requirements; 8 critical CLARs resolved in-place
- 21 deferrable CLARs recorded for architect (Stage 5)

## What's next (staged in remaining commits)

- Stage 4: design.md (UX → UI → Architecture)
- Stage 5: spec.md
- Stage 6: tasks.md
- Stage 7–11: implementation, tests, review, release, retro

## Test plan

- [ ] `idea.md` quality gate all green
- [ ] `research.md` quality gate all green (4 questions answered, 10 risks, 14+ sources)
- [ ] `requirements.md` quality gate all green (39 REQs, 10 NFRs, 5 metrics, 11 release criteria)
- [ ] ADR-0033 present in `docs/adr/README.md` index
- [ ] `npm run verify` passes before merge

Closes [[274-feat-workflow-adopt-issue-first-interaction-model]]

🤖 Generated with [Claude Code](https://claude.com/claude-code)
