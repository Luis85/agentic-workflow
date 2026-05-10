---
number: 248
kind: issue
type: issue
type_locked: false
title: "ci(security): pin actionlint + zizmor tool acquisition"
aliases:
  - "ci(security): pin actionlint + zizmor tool acquisition"
state: closed
state_reason: COMPLETED
url: https://github.com/Luis85/agentic-workflow/issues/248
author: Luis85
labels:
  - enhancement
  - area:ci
  - P2
milestone: null
assignees: []
created_at: 2026-05-03T10:06:17Z
updated_at: 2026-05-03T18:04:17Z
closed_at: 2026-05-03T18:04:17Z
comments_count: 1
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
  - enhancement
  - area:ci
  - P2
  - kind/issue
  - type/issue
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/issues/248

Part of [[243-review-automation-workflow-hardening-and-quality-follow-ups]].

## Problem

Actions are SHA-pinned, but security tools fetch floating refs:

- `.github/workflows/actionlint.yml` runs `bash <(curl -fsSL https://raw.githubusercontent.com/rhysd/actionlint/main/scripts/download-actionlint.bash)` — pulls from `main`.
- `.github/workflows/zizmor.yml` runs `uvx zizmor ...` with no version pin.
- `docs/security-ci.md` documents the same floating commands as the local default.

## Scope

- Pin actionlint installer to a known commit SHA, or replace with pinned release download + checksum verification.
- Pin `zizmor` to a tested version in CI.
- Let Dependabot or scheduled bot propose bumps after pinning.
- Document bump procedure alongside the existing action-SHA pin policy in `docs/security-ci.md`.

## Acceptance criteria

- Security workflows are reproducible across time except for intentional dependency-bump PRs.
- Docs no longer teach floating `main`/latest execution as the default secure path.

## Suggested branch + commit

- Branch: `ci/pin-actionlint-zizmor`
- Commit prefix: `ci(security):`
