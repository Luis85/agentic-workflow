---
number: 273
kind: pull-request
type: pull-request
type_locked: false
title: "ci(security): pin workflow tool acquisition"
aliases:
  - "ci(security): pin workflow tool acquisition"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/273
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-03T17:50:38Z
updated_at: 2026-05-03T17:56:17Z
closed_at: 2026-05-03T17:56:16Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-03T17:56:16Z
merge_commit_sha: 83b37cde672f69f2fb891d45e221ef2cd04a122d
base_ref: main
head_ref: ci/security-tool-pins
review_count: 0
review_comments_count: 0
commit_count: 1
changed_files: 3
additions: 17
deletions: 5
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/273

## Summary

- Pin actionlint installer retrieval to the upstream `rhysd/actionlint` v1.7.12 commit and request actionlint `1.7.12` explicitly.
- Pin zizmor CI invocations to `zizmor==1.24.1` instead of floating through latest `uvx` resolution.
- Update `docs/security-ci.md` local commands and bump guidance to match the pinned CI behavior.

## Verification

- `npm ci`
- `npm run verify`
- `actionlint.exe -color` against the repository workflows using actionlint `1.7.12`
- `git diff --check`

Skipped: local `uvx zizmor==1.24.1 .` because `uvx` is not installed in this Windows shell; the pinned command is exercised by the zizmor GitHub Actions workflow.

## Linked issue

- Addresses the P2 tool-acquisition recommendation in [[243-review-automation-workflow-hardening-and-quality-follow-ups]].

## Known limitations

- This pins the actionlint installer script and requested release version, but does not add a checksum verification step for the downloaded actionlint release archive.
