---
number: 340
kind: issue
type: issue
type_locked: false
title: "docs(governance): sweep proposed ADR statuses"
aliases:
  - "docs(governance): sweep proposed ADR statuses"
state: closed
state_reason: completed
url: https://github.com/Luis85/agentic-workflow/issues/340
author: Luis85
labels:
  - P2
  - area:docs
milestone: null
assignees: []
created_at: 2026-05-07T20:45:23Z
updated_at: 2026-05-08T09:11:17Z
closed_at: 2026-05-08T09:11:17Z
comments_count: 0
events_count: 4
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
  - P2
  - area:docs
  - kind/issue
  - type/issue
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/issues/340

## Source

Split from [[293-project-review-2026-05-repository-health-risks-and]] / PRV-PROP-005B.

## Problem

Several ADRs remain `proposed` even though related workflow changes may have shipped or been superseded. Long-lived proposed ADRs make it harder to tell what is normative.

## Scope

- Review all ADRs with `status: proposed`.
- Promote, supersede, or explicitly defer each one based on current repository state.
- Preserve ADR history; do not rewrite accepted/superseded decision bodies.
- Consider whether `check:adr-index` should warn on proposed ADRs older than a threshold.

## Acceptance Criteria

- [ ] Every proposed ADR has a current disposition.
- [ ] Superseded records link to their successor where applicable.
- [ ] Any automation follow-up is filed separately if not implemented in the sweep.

Parent: [[293-project-review-2026-05-repository-health-risks-and]].
