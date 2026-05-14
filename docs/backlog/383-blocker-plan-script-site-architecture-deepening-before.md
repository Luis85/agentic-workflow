---
number: 383
kind: issue
type: issue
type_locked: false
title: "Blocker: plan script/site architecture deepening before broad feature expansion"
aliases:
  - "Blocker: plan script/site architecture deepening before broad feature expansion"
state: closed
state_reason: completed
url: https://github.com/Luis85/agentic-workflow/issues/383
author: Luis85
labels:
  - area:scripts
  - P1
  - area:docs
  - roadmap:quality-debt-cleanup
  - architecture
milestone: null
assignees: []
created_at: 2026-05-08T16:38:23Z
updated_at: 2026-05-09T21:49:02Z
closed_at: 2026-05-09T21:48:52Z
comments_count: 1
events_count: 0
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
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
  - area:scripts
  - P1
  - area:docs
  - roadmap:quality-debt-cleanup
  - architecture
  - kind/issue
  - type/issue
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/issues/383

## Source

Split from [[377-arch-deepening-opportunities-in-scripts-and-sites]].

## Problem

The architecture deepening analysis identifies duplicated parsing, validation, check orchestration, and site artifact loading across `scripts/` and `sites/`. If this stays unresolved, feature work keeps adding shallow consumers around frontmatter, markdown, and check-runner behavior, increasing review cost and drift risk.

## Blocker Scope

Block broad new feature expansion until the first architecture slice is selected and planned:

- Decide the first deepening slice, with [[377-arch-deepening-opportunities-in-scripts-and-sites]] candidate 1 (typed frontmatter/artifact reader) as the default unless superseded.
- Record the load-bearing decision as an ADR if the selected interface changes shared parsing or validation contracts.
- Create a focused implementation issue or spec for the selected slice before coding it.
- Keep the refactor in its own branch/PR and avoid bundling it into unrelated feature delivery.

## Acceptance Criteria

- [ ] The selected architecture slice is named and linked back to [[377-arch-deepening-opportunities-in-scripts-and-sites]].
- [ ] Required ADR/spec/task artifacts are created or explicitly deemed unnecessary with rationale.
- [ ] At least two production consumers are identified for the first seam before implementation starts.
- [ ] The blocker is either closed by a planning artifact or narrowed to a concrete implementation issue.

## Related

- [[377-arch-deepening-opportunities-in-scripts-and-sites]] - source architecture deepening analysis
- [[292-block-feature-work-until-quality-tooling-is-debt-free]] - existing quality-tooling blocker
