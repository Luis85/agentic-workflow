---
number: 346
kind: issue
type: issue
type_locked: false
title: "v0.6.2 — docs(release): record SBOM posture"
aliases:
  - "v0.6.2 — docs(release): record SBOM posture"
  - "docs(release): record SBOM posture"
state: closed
state_reason: COMPLETED
url: https://github.com/Luis85/agentic-workflow/issues/346
author: Luis85
labels:
  - P2
  - area:docs
  - roadmap:quality-debt-cleanup
milestone: null
assignees: []
created_at: 2026-05-07T20:45:30Z
updated_at: 2026-05-08T17:52:34Z
closed_at: 2026-05-08T17:51:21Z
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

Source: https://github.com/Luis85/agentic-workflow/issues/346

## Source

Split from [[293-project-review-2026-05-repository-health-risks-and]] / PRV-PROP-011.

## Problem

Release trust recommendations mention SBOMs, but the repository has not decided whether SBOM output belongs in release packages, release assets, or only internal security reviews.

## Scope

- Decide whether SBOM generation is required, optional, deferred, or internal-only for the next release line.
- Compare lightweight `npm sbom` with richer CycloneDX npm generation only enough to justify the posture.
- Keep SBOM scope separate from release provenance.

## Acceptance Criteria

- [x] Release/security docs state the SBOM posture and rationale.
- [x] The posture names the target artifact surface, if any.
- [x] Any generator adoption is linked as separate implementation work if not included.

## Resolution

Completed by PR [[391-docs-release-record-sbom-posture]]. Follow-up generator adoption is tracked in [[390-release-add-internal-sbom-generation-for-release-candidates]].

Parent: [[293-project-review-2026-05-repository-health-risks-and]].
