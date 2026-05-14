---
number: 387
kind: issue
type: issue
type_locked: false
title: "release: add GitHub artifact attestations for release tarballs"
aliases:
  - "release: add GitHub artifact attestations for release tarballs"
state: closed
state_reason: completed
url: https://github.com/Luis85/agentic-workflow/issues/387
author: Luis85
labels:
  - area:ci
  - release
  - status:draft
  - area:docs
milestone: null
assignees: []
created_at: 2026-05-08T17:34:09Z
updated_at: 2026-05-08T18:06:17Z
closed_at: 2026-05-08T18:06:17Z
comments_count: 0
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
  - area:ci
  - release
  - status:draft
  - area:docs
  - kind/issue
  - type/issue
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/issues/387

## Source

Follow-up implementation task from [[345-docs-release-record-release-provenance-posture]].

## Problem

The release provenance posture is documented as deferred for the current release line. The next concrete provenance slice should attest the workflow-built GitHub Release tarball without changing the GitHub Packages npm publish path.

## Scope

- Add the permissions required by GitHub artifact attestations to `.github/workflows/release.yml`.
- Generate a build provenance attestation for the packed release tarball after the fresh-surface check passes and before publication.
- Document how release consumers verify the tarball with `gh attestation verify`.
- Keep npmjs.com trusted publishing and registry migration out of scope.

## Acceptance Criteria

- [ ] The release workflow emits a GitHub artifact attestation for the tarball asset.
- [ ] The release operator guide includes a verification command for consumers/operators.
- [ ] The change preserves the existing GitHub Packages publish path.

Parent: [[345-docs-release-record-release-provenance-posture]].
