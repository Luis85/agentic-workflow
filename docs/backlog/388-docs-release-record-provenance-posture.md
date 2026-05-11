---
number: 388
kind: pull-request
type: pull-request
type_locked: false
title: "docs(release): record provenance posture"
aliases:
  - "docs(release): record provenance posture"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/388
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-08T17:37:24Z
updated_at: 2026-05-08T17:42:29Z
closed_at: 2026-05-08T17:42:27Z
comments_count: 0
events_count: 0
locked: false
feature_slug: null
stage: null
roadmap_status: planned
draft: false
merged: true
merged_at: 2026-05-08T17:42:26Z
merge_commit_sha: c8b6a8c9aae39907c1b410f4eecae0b7e5bee0a0
base_ref: develop
head_ref: docs/issue-345-release-provenance-posture
review_count: null
review_comments_count: null
commit_count: null
changed_files: 1
additions: 19
deletions: 0
tags:
  - kind/pull-request
  - type/pull-request
  - status/planned
---

Source: https://github.com/Luis85/agentic-workflow/pull/388

## Summary

- Records the current release provenance posture as deferred/optional for the next release line.
- Separates GitHub Release tarball attestations, GitHub Packages publishing, and npmjs.com trusted publishing so the current package path is not conflated with npm provenance.
- Links follow-up [[387-release-add-github-artifact-attestations-for-release]] for the separate implementation slice to add GitHub artifact attestations for release tarballs.

Closes [[345-docs-release-record-release-provenance-posture]].

## Verification

- `npm run check:content`
- `npm run check:workflow`
- `npm run verify`

## References

- GitHub artifact attestations: https://docs.github.com/en/actions/concepts/security/artifact-attestations
- GitHub artifact attestation workflow permissions: https://docs.github.com/en/actions/how-tos/secure-your-work/use-artifact-attestations/use-artifact-attestations
- GitHub Packages npm publishing with GitHub Actions: https://docs.github.com/en/actions/use-cases-and-examples/publishing-packages/publishing-nodejs-packages
- npm provenance / trusted publishing: https://docs.npmjs.com/generating-provenance-statements/ and https://docs.npmjs.com/trusted-publishers/

## Known limitations

- This PR documents the posture only. It does not add artifact attestations or change the publish registry.
