---
number: 256
kind: pull-request
type: pull-request
type_locked: false
title: "docs(branch): add Shape B adoption spec + ADR-0027"
aliases:
  - "docs(branch): add Shape B adoption spec + ADR-0027"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/256
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-03T11:26:30Z
updated_at: 2026-05-03T11:41:36Z
closed_at: 2026-05-03T11:41:34Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-03T11:41:34Z
merge_commit_sha: 05c6d40e3e06d182e55faf80e8b62183bfbd15d6
base_ref: main
head_ref: docs/shape-b-branching-adoption
review_count: 1
review_comments_count: 2
commit_count: 2
changed_files: 8
additions: 1450
deletions: 3
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/256

## Summary

Stages 1–4 planning artifacts for Shape B branching adoption (issue [[255-feat-branch-adopt-shape-b-branching-model-develop-main-demo]]).

- `specs/shape-b-branching-adoption/` — idea, research, requirements, design (15 EARS reqs, 6 NFRs)
- `docs/adr/0027-adopt-shape-b-branching-model.md` — new ADR (supersedes ADR-0020)
- `docs/adr/0020-v05-release-branch-strategy.md` — frontmatter update: `status: Superseded`, `superseded-by: [ADR-0027]`
- `docs/adr/README.md` — index updated

No code changes. No workflow changes. Documentation and spec artifacts only.

## Closes / tracks

Tracks [[255-feat-branch-adopt-shape-b-branching-model-develop-main-demo]]. Does not close — implementation gated on [[233-fix-v05-1-ship-proper-github-release-for-v0-5-immutable]].

## Test plan

- [ ] Read `specs/shape-b-branching-adoption/requirements.md` — 15 REQ-BRANCH-NNN all have EARS notation and acceptance criteria
- [ ] Read `docs/adr/0027-adopt-shape-b-branching-model.md` — `supersedes: [ADR-0020]` in frontmatter
- [ ] Read `docs/adr/0020-v05-release-branch-strategy.md` — `status: Superseded`, `superseded-by: [ADR-0027]` in frontmatter, body untouched
- [ ] Verify gate green (`npm run verify`)

🤖 Generated with [Claude Code](https://claude.com/claude-code)
