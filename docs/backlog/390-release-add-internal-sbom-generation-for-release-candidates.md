---
number: 390
kind: issue
type: issue
type_locked: false
title: "release: add internal SBOM generation for release candidates"
aliases:
  - "release: add internal SBOM generation for release candidates"
state: open
state_reason: null
url: https://github.com/Luis85/agentic-workflow/issues/390
author: Luis85
labels:
  - area:ci
  - release
  - P3
  - status:draft
  - area:docs
milestone: null
assignees: []
created_at: 2026-05-08T17:44:33Z
updated_at: 2026-05-09T12:06:58Z
closed_at: null
comments_count: 1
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
  - area:ci
  - release
  - P3
  - status:draft
  - area:docs
  - kind/issue
  - type/issue
  - status/planned
---

Source: https://github.com/Luis85/agentic-workflow/issues/390

## Source

Follow-up implementation task from [[346-docs-release-record-sbom-posture]]. The SBOM posture decision was merged in PR [[391-docs-release-record-sbom-posture]].

## Problem

The SBOM posture is internal-only and deferred for the next release line. Maintainers need a separate implementation slice if they want repeatable SBOM evidence for release candidates without shipping SBOM assets to consumers yet.

## Scope

- Add an offline-safe release-candidate SBOM generation command or workflow step.
- Generate the SBOM against the staged release archive or the exact dependency lock used for the release candidate.
- Decide whether the first generator uses built-in `npm sbom` or a richer CycloneDX npm tool.
- Store or report the output as internal review evidence, not a release asset, unless a later decision changes the posture.

## Acceptance Criteria

- [ ] Maintainers can generate repeatable SBOM evidence for a release candidate.
- [ ] The generated evidence names its source surface: staged archive, package lock, or installed tree.
- [ ] The release operator guide explains where to find or run the evidence.
- [ ] No SBOM is added to the published release package or GitHub Release assets by this task.

Parent: [[346-docs-release-record-sbom-posture]].
