---
number: 303
kind: pull-request
type: pull-request
type_locked: false
title: "feat(workflow): add issue-draft track — early draft PR + living PRD from /spec:idea"
aliases:
  - "feat(workflow): add issue-draft track — early draft PR + living PRD from /spec:idea"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/303
author: Luis85
labels:
  - roadmap:issue-draft-track
milestone: null
assignees: []
created_at: 2026-05-03T23:20:55Z
updated_at: 2026-05-05T21:04:09Z
closed_at: 2026-05-05T21:04:07Z
comments_count: 3
events_count: 11
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-05T21:04:07Z
merge_commit_sha: e11209df2a69f0c9bbddeb32f73a9a75e07fe4e8
base_ref: develop
head_ref: feat/issue-draft-track
review_count: 7
review_comments_count: 10
commit_count: 22
changed_files: 29
additions: 2436
deletions: 22
tags:
  - roadmap:issue-draft-track
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/303

<!-- BEGIN issue-draft-pr:issue-draft-track -->
## Draft: issue-draft track — early draft PR + living PRD

Refs [[302-feat-workflow-add-issue-draft-track-early-draft-pr-living]]

**Current stage:** `idea`

## Spec lineage

- Idea / Design: `docs/superpowers/specs/2026-05-04-issue-draft-track-design.md`
- Research: *(pending)*
- Requirements: *(pending)*
- Design: *(pending)*
- Spec: *(pending)*
- Tasks: *(pending)*
<!-- END issue-draft-pr:issue-draft-track -->

---

## Open questions / feedback welcome

*(free-form — this section is never overwritten by automation)*

---

## Summary

Adds the **issue-draft track**: a new opt-in Specorator track that opens a draft PR immediately after `/spec:idea` completes and keeps both the issue body (as a living PRD) and the draft PR body in sync as each subsequent stage completes.

New surfaces:
- `/issue:draft <n>` conductor + slash command + specialist agent
- `issue-pr-sync` shared skill (first skill-invoked-by-skills pattern in this repo)
- PRD and draft PR body templates
- Methodology doc + ADR

Additive changes to existing surfaces:
- Stage conductors 2–6 (`spec:research` → `spec:tasks`) each get one non-fatal final step
- `/issue:breakdown` gets one additive final step (after Step 9.5)

Design spec: `docs/superpowers/specs/2026-05-04-issue-draft-track-design.md`
