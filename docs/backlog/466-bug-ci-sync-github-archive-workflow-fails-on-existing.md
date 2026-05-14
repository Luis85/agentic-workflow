---
number: 466
kind: issue
type: bug
type_locked: false
title: "bug(ci): sync-github-archive workflow fails on existing branch — missing git identity before merge"
aliases:
  - "bug(ci): sync-github-archive workflow fails on existing branch — missing git identity before merge"
state: closed
state_reason: completed
url: https://github.com/Luis85/agentic-workflow/issues/466
author: Luis85
labels:
  - bug
  - area:ci
  - P2
  - track:specorator-improvement
milestone: null
assignees: []
created_at: 2026-05-10T15:13:19Z
updated_at: 2026-05-10T15:29:26Z
closed_at: 2026-05-10T15:29:26Z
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
  - bug
  - area:ci
  - P2
  - track:specorator-improvement
  - kind/issue
  - type/bug
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/issues/466

## Summary

The nightly `Sync GitHub archive` workflow has been failing since `2026-05-09`. The local archive under `docs/issues/` and `docs/pull-requests/` is drifting (latest archived issue ≈ [[374-fix-site-resolve-product-page-asset-paths]]; latest GitHub issue = [[465-feat-agents-tackle-issue-and-pr-work-must-dispatch]] at time of writing).

## Root cause

[`.github/workflows/sync-github-archive.yml`](.github/workflows/sync-github-archive.yml) — **Prepare archive branch** step (lines 51–62) runs:

```bash
git switch --track -c "${ARCHIVE_BRANCH}" "origin/${ARCHIVE_BRANCH}"
git merge --no-edit "origin/${BASE_BRANCH}"
```

…to keep the archive branch current with `develop`. But `git config user.name` / `user.email` is only set later in the **Commit archive updates** step (lines 85–86). The merge needs a committer identity to record a merge commit, so it fails:

```
Committer identity unknown
fatal: empty ident name (for <runner@...>) not allowed
##[error]Process completed with exit code 128.
```

The first run after the workflow was authored worked because the `else` branch (`git switch -c`) was taken — no merge needed. Every subsequent run hits the existing-branch path, hits the merge, and fails.

## Evidence

- Run [25593534645](https://github.com/Luis85/agentic-workflow/actions/runs/25593534645) — failure, `2026-05-09`
- Run [25621650916](https://github.com/Luis85/agentic-workflow/actions/runs/25621650916) — failure, `2026-05-10`
- Last green run: [25554270639](https://github.com/Luis85/agentic-workflow/actions/runs/25554270639) — `2026-05-08`

## Fix

Move the `git config user.name` / `user.email` assignment up into the **Prepare archive branch** step, before the `git merge` call. Drop the duplicate from **Commit archive updates**.

```yaml
- name: Prepare archive branch
  if: github.event.inputs.dry_run != 'true'
  run: |
    set -euo pipefail
    git config user.name "github-actions[bot]"
    git config user.email "41898282+github-actions[bot]@users.noreply.github.com"
    gh auth setup-git
    git fetch origin "${ARCHIVE_BRANCH}" || true
    if git show-ref --verify --quiet "refs/remotes/origin/${ARCHIVE_BRANCH}"; then
      git switch --track -c "${ARCHIVE_BRANCH}" "origin/${ARCHIVE_BRANCH}"
      git merge --no-edit "origin/${BASE_BRANCH}"
    else
      git switch -c "${ARCHIVE_BRANCH}"
    fi
```

## Acceptance criteria

- [ ] `Prepare archive branch` step configures git identity before `git merge`.
- [ ] Duplicate identity config removed from `Commit archive updates`.
- [ ] Workflow_dispatch run on the fix branch completes green.
- [ ] After merge, the next scheduled nightly run completes green and the archive PR auto-merges.
- [ ] Drift is eliminated — `docs/issues/` and `docs/pull-requests/` cover all current GitHub numbers up to the latest at sync time.

## Out of scope (follow-ups)

- `actions/setup-node@v4.4.0` is on Node.js 20 (deprecated 2026-06-02). Bump in a separate PR.
- Archive coverage checker — a `verify`-tier check that compares max archived number vs `gh issue list --json number` would catch silent drift earlier.

## References

- [`scripts/sync-github-archive.ts`](scripts/sync-github-archive.ts) — exporter (no change needed)
- [`.github/workflows/sync-github-archive.yml`](.github/workflows/sync-github-archive.yml) — workflow under change
