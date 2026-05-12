---
number: 267
kind: pull-request
type: pull-request
type_locked: false
title: "docs(project-review): add PRV workflow"
aliases:
  - "docs(project-review): add PRV workflow"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/267
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-03T14:41:01Z
updated_at: 2026-05-03T16:58:37Z
closed_at: 2026-05-03T16:58:35Z
comments_count: 2
events_count: 8
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-03T16:58:35Z
merge_commit_sha: 27075fcd3923e1c6e7cea77ad5b1c8ce80ca33cf
base_ref: main
head_ref: docs/project-review-workflow
review_count: 2
review_comments_count: 2
commit_count: 2
changed_files: 28
additions: 1041
deletions: 15
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/267

## Summary

- Adds the Project-review workflow for reviewing project artifacts, git history, PR/issue/CI signals, capturing learnings, proposing improvements, and handing off into an issue plus first draft PR.
- Adds `project-reviewer`, the `project-review` skill, `/project-review:*` commands, and templates for state, plan, history review, findings, and proposals.
- Updates Specorator docs, sink docs, command inventories, automation registry, traceability artifacts, and public site roster/counts.

## Verification

- `npm run fix:commands`
- `npm run check:commands`
- `npm run check:frontmatter`
- `npm run check:workflow-docs`
- `npm run check:content`
- `npm run check:public-surfaces`
- `npm run check:specs`
- `npm run check:traceability`
- `npm run verify`

## Traceability

- Issue: Closes [[266-add-a-project-review-workflow-for-project-learnings-and]]
- Owning artifacts: `specs/project-review-workflow/`
- Requirements: `REQ-PRV-001` through `REQ-PRV-006`
- Tasks: `T-PRV-001` through `T-PRV-005`

## Risks / limitations

- This first PR documents and wires the workflow; it does not yet add deterministic GitHub history summarization automation.
- The workflow intentionally reuses `quality/<slug>/` instead of adding a new top-level intake folder, so no release-package intake enumeration change is included.
