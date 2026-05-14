---
number: 391
kind: pull-request
type: pull-request
type_locked: false
title: "docs(release): record SBOM posture"
aliases:
  - "docs(release): record SBOM posture"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/391
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-08T17:49:01Z
updated_at: 2026-05-08T17:51:22Z
closed_at: 2026-05-08T17:51:19Z
comments_count: 0
events_count: 0
locked: false
feature_slug: null
stage: null
roadmap_status: planned
draft: false
merged: true
merged_at: 2026-05-08T17:51:19Z
merge_commit_sha: 9e03debbba1b62b6424c5380a5d0fd05de3e833b
base_ref: develop
head_ref: docs/issue-346-sbom-posture
review_count: null
review_comments_count: null
commit_count: null
changed_files: 1
additions: 18
deletions: 0
tags:
  - kind/pull-request
  - type/pull-request
  - status/planned
---

Source: https://github.com/Luis85/agentic-workflow/pull/391

## Summary

- Records the v0.6.2 SBOM posture as internal-only and deferred for the next release line.
- Names the current target surfaces: no SBOM in release packages, GitHub Release assets, or the fresh-surface starter; optional evidence only for internal release review.
- Compares built-in `npm sbom` with richer CycloneDX npm generation enough to justify the documented posture.
- Links generator adoption to follow-up issue [[390-release-add-internal-sbom-generation-for-release-candidates]] and keeps SBOM scope separate from release provenance.

Closes [[346-docs-release-record-sbom-posture]].

## Verification

- `npm run check:content`
- `npm run check:workflow`
- `npm run verify`

## References

- npm SBOM command: https://docs.npmjs.com/cli/v10/commands/npm-sbom/
- CycloneDX SBOM guidance: https://cyclonedx.org/guides/sbom/

## Known limitations

- Docs-only change; no SBOM generator, workflow, release asset, or package output is added in this PR.
- Follow-up implementation is tracked in [[390-release-add-internal-sbom-generation-for-release-candidates]].
