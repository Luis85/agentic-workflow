---
number: 345
kind: issue
type: issue
type_locked: false
title: "v0.6.2 — docs(release): record release provenance posture"
aliases:
  - "v0.6.2 — docs(release): record release provenance posture"
  - "docs(release): record release provenance posture"
state: closed
state_reason: completed
url: https://github.com/Luis85/agentic-workflow/issues/345
author: Luis85
labels:
  - P2
  - area:docs
  - roadmap:quality-debt-cleanup
milestone: null
assignees: []
created_at: 2026-05-07T20:45:29Z
updated_at: 2026-05-08T17:42:28Z
closed_at: 2026-05-08T17:42:28Z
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
  - P2
  - area:docs
  - roadmap:quality-debt-cleanup
  - kind/issue
  - type/issue
  - status/planned
---

Source: https://github.com/Luis85/agentic-workflow/issues/345

## Source

Split from [[293-project-review-2026-05-repository-health-risks-and]] / PRV-PROP-005.

## Problem

The release workflow is conservative, but the repository has not recorded whether release provenance should start with GitHub artifact attestations, npm trusted publishing, an explicit deferral, or another path.

## Scope

- Decide and document the current release provenance posture for release tarballs and package publication.
- Separate GitHub artifact attestation from npmjs trusted publishing and GitHub Packages constraints.
- State whether provenance is required, optional, deferred, or experimental for the next release line.

## Acceptance Criteria

- [ ] Release docs or an ADR explain the chosen provenance posture.
- [ ] GitHub Packages vs npmjs.com provenance capability is not conflated.
- [ ] Any implementation work, such as tarball attestation, is linked as a separate task if not shipped here.

Parent: [[293-project-review-2026-05-repository-health-risks-and]].
