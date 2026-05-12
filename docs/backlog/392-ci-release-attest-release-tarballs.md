---
number: 392
kind: pull-request
type: pull-request
type_locked: false
title: "ci(release): attest release tarballs"
aliases:
  - "ci(release): attest release tarballs"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/392
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-08T17:55:07Z
updated_at: 2026-05-08T18:06:18Z
closed_at: 2026-05-08T18:06:16Z
comments_count: 0
events_count: 0
locked: false
feature_slug: null
stage: null
roadmap_status: planned
draft: false
merged: true
merged_at: 2026-05-08T18:06:16Z
merge_commit_sha: 7cf698824b034750f7a335bc47364e04c03656aa
base_ref: develop
head_ref: chore/issue-387-release-attestations
review_count: null
review_comments_count: null
commit_count: null
changed_files: 6
additions: 82
deletions: 26
tags:
  - kind/pull-request
  - type/pull-request
  - status/planned
---

Source: https://github.com/Luis85/agentic-workflow/pull/392

## Summary

- Adds GitHub artifact attestation permissions to the manual release workflow and emits build provenance for the packed release `.tgz` after the fresh-surface check and confirm gate, before publication.
- Updates the release-readiness permission contract, tests, generated script docs, and automation registry entry for the new attestation permissions.
- Updates the release operator guide with consumer/operator `gh attestation verify` commands while keeping GitHub Packages publishing and npmjs.com trusted publishing out of scope.

## Verification

- `npm run test:scripts -- tests/scripts/release-readiness.test.ts`
- `npm run check:script-docs`
- `npm run check:automation-registry`
- `npm run check:workflow-docs`
- `npm run verify`
- `actionlint v1.7.12` via pinned GitHub release download

## Linked issue

Closes [[387-release-add-github-artifact-attestations-for-release]]

## Known limitations

- Local `zizmor` was not run because `uvx` is not installed in this environment; the path-triggered PR check should cover the workflow security scan.
