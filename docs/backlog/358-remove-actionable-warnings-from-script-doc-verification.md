---
number: 358
kind: issue
type: issue
type_locked: false
title: Remove actionable warnings from script-doc verification
aliases:
  - Remove actionable warnings from script-doc verification
state: closed
state_reason: completed
url: https://github.com/Luis85/agentic-workflow/issues/358
author: Luis85
labels:
  - area:ci
  - area:scripts
  - roadmap:quality-debt-cleanup
milestone: null
assignees: []
created_at: 2026-05-08T09:29:09Z
updated_at: 2026-05-08T16:08:50Z
closed_at: 2026-05-08T16:08:50Z
comments_count: 0
events_count: 3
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
  - area:ci
  - area:scripts
  - roadmap:quality-debt-cleanup
  - kind/issue
  - type/issue
  - status/planned
---

Source: https://github.com/Luis85/agentic-workflow/issues/358

Parent: [[292-block-feature-work-until-quality-tooling-is-debt-free]]

## Problem

During `npm run verify`, `check:script-docs` emits actionable warnings while generating temporary script docs:

```text
[astro-product-page] features: snapshot at ...\issues.json failed validation, proceeding without enrichment
(node:...) [DEP0190] DeprecationWarning: Passing args to a child process with shell option true can lead to security vulnerabilities...
[astro-product-page] Content collection "adrs" returned zero entries. Build aborted. Add at least one valid file to docs/adr/ before building.
```

Issue [[292-block-feature-work-until-quality-tooling-is-debt-free]] defines clean as no actionable tool-reported warnings. These warnings may still need cleanup after the hard gate failures are fixed.

## Acceptance Criteria

- [ ] `npm run check:script-docs` emits no actionable warnings on a fresh worktree.
- [ ] Any warning that is intentionally tolerated is documented in a separate issue with owner, rationale, reproduction command, and acceptance criteria.
- [ ] The cleanup PR links back to [[292-block-feature-work-until-quality-tooling-is-debt-free]].

## Notes

This is separated from generated docs drift so the mechanical docs refresh does not hide real warning cleanup.
