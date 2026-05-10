---
number: 357
kind: issue
type: issue
type_locked: false
title: Regenerate script API docs for the current TypeDoc output
aliases:
  - Regenerate script API docs for the current TypeDoc output
state: closed
state_reason: COMPLETED
url: https://github.com/Luis85/agentic-workflow/issues/357
author: Luis85
labels:
  - area:ci
  - area:scripts
  - roadmap:quality-debt-cleanup
milestone: null
assignees: []
created_at: 2026-05-08T09:28:59Z
updated_at: 2026-05-08T16:29:14Z
closed_at: 2026-05-08T16:29:14Z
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

Source: https://github.com/Luis85/agentic-workflow/issues/357

Parent: [[292-block-feature-work-until-quality-tooling-is-debt-free]]

## Problem

After `sites/` dependencies are installed, `npm run verify` reaches `check:script-docs` and reports 77 generated documentation files out of date. Running `npm run docs:scripts` locally also leaves tracked drift under `docs/scripts/`.

Representative output:

```text
check:script-docs: 77 error(s)
- docs/scripts/README.md is out of date; run npm run fix:script-docs
- docs/scripts/typecheck-sites-tests/README.md is out of date; run npm run fix:script-docs
```

The observed diff is the current TypeDoc markdown output removing six trailing lines per generated README.

## Acceptance Criteria

- [ ] `npm run check:script-docs` exits 0 from a clean worktree.
- [ ] `npm run docs:scripts` leaves no tracked generated-output drift.
- [ ] Regenerated `docs/scripts/` output is committed as generated documentation, with no unrelated docs rewrites.
- [ ] The cleanup PR links back to [[292-block-feature-work-until-quality-tooling-is-debt-free]].

## Reproduction

1. Run `npm run docs:scripts` on current `origin/develop`.
2. Run `git status --short` and observe tracked `docs/scripts/**/README.md` changes.
3. Or run `npm run check:script-docs` after the sites-test bootstrap is unblocked.
