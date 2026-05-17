---
number: 496
kind: issue
type: bug
type_locked: false
title: "fix(site): update feature-tracker.ts defaultIssuesDir after issues/ consolidation"
aliases:
  - "fix(site): update feature-tracker.ts defaultIssuesDir after issues/ consolidation"
state: closed
state_reason: completed
url: https://github.com/Luis85/agentic-workflow/issues/496
author: Luis85
labels:
  - bug
  - area:scripts
  - P2
  - track:specorator-improvement
milestone: null
assignees: []
created_at: 2026-05-11T21:34:16Z
updated_at: 2026-05-14T10:07:07Z
closed_at: 2026-05-14T10:07:07Z
comments_count: 0
events_count: 0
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
  - bug
  - area:scripts
  - P2
  - track:specorator-improvement
  - kind/issue
  - type/bug
  - status/planned
---

Source: https://github.com/Luis85/agentic-workflow/issues/496

## Context

`issues/` was consolidated into `docs/backlog/`. The pages.yml paths filter has been updated accordingly (PR [[492-docs-publishing-release-scripts-design-implementation-plan]]), but the site loader still hardcodes the old path.

## Problem

`sites/src/content/loaders/feature-tracker.ts:41` hardcodes:

```ts
const defaultIssuesDir = resolve(here, "../../../../issues");
```

Once `issues/` is fully removed, the site build will silently skip the feature-tracker data (the loader guards with `existsSync` and logs a warning rather than throwing), leaving the published feature tracker empty.

## Required change

Update `defaultIssuesDir` to point at `docs/backlog/` (or make it configurable via `content.config.ts`). Verify that frontmatter schemas in `docs/backlog/*.md` match what `feature-tracker.ts` expects, or update the loader's Zod schema to match the new structure.

## Acceptance criteria

- [ ] `defaultIssuesDir` resolves to `docs/backlog/` (or equivalent)
- [ ] `npm run verify` passes
- [ ] Site build produces non-empty feature-tracker entries from `docs/backlog/`

## References

- Discovered during PR [[492-docs-publishing-release-scripts-design-implementation-plan]] review cycle
- Loader: `sites/src/content/loaders/feature-tracker.ts:41`
