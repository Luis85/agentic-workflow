---
number: 470
kind: issue
type: bug
type_locked: false
title: "bug(ci): sync-github-archive cannot open PR — repo policy blocks GITHUB_TOKEN from createPullRequest"
aliases:
  - "bug(ci): sync-github-archive cannot open PR — repo policy blocks GITHUB_TOKEN from createPullRequest"
state: closed
state_reason: COMPLETED
url: https://github.com/Luis85/agentic-workflow/issues/470
author: Luis85
labels:
  - bug
  - area:ci
  - P2
  - track:specorator-improvement
milestone: null
assignees: []
created_at: 2026-05-10T15:35:04Z
updated_at: 2026-05-10T15:50:00Z
closed_at: 2026-05-10T15:50:00Z
comments_count: 1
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

Source: https://github.com/Luis85/agentic-workflow/issues/470

## Summary

After [[468-fix-ci-set-git-identity-before-merge-in-archive-sync]] fixed the git-identity bug, the `Sync GitHub archive` workflow now runs through Prepare → Export → Commit → Push successfully. But the next step (**Open or update archive PR**) fails:

```
pull request create failed: GraphQL: GitHub Actions is not permitted to create or approve pull requests (createPullRequest)
```

## Cause

The repo setting `Settings → Actions → General → Workflow permissions → Allow GitHub Actions to create and approve pull requests` is **off**. API confirms:

```
GET /repos/Luis85/agentic-workflow/actions/permissions/workflow
{ "default_workflow_permissions": "read", "can_approve_pull_request_reviews": false }
```

The workflow falls back to `secrets.GITHUB_TOKEN` because `secrets.SYNC_BOT_TOKEN` is unset — and the default token cannot create PRs while that toggle is off.

## Evidence

- Run [25632584629](https://github.com/Luis85/agentic-workflow/actions/runs/25632584629) — Export+commit+push green; PR-create failed.
- Backlog PR opened manually as [[469-chore-github-archive-sync-issues-and-pull-requests]] to drain coverage in the meantime.

## Fix options

Pick one:

1. **Enable the repo toggle.** `Settings → Actions → General → Workflow permissions → Allow GitHub Actions to create and approve pull requests`. Lowest-friction; affects the whole repo.
2. **Provision `SYNC_BOT_TOKEN`.** Fine-grained PAT or app token with `pull_requests: write` + `contents: write`. Already wired into the workflow:
   ```yaml
   GH_TOKEN: ${{ secrets.SYNC_BOT_TOKEN || secrets.GITHUB_TOKEN }}
   ```
   Just set the secret in the `github-archive-sync` environment.

Recommend option 2 (scoped, auditable) unless other workflows need the same capability.

## Acceptance criteria

- [ ] One of the two fix options applied.
- [ ] Next nightly run completes green end-to-end (PR auto-opens or auto-updates).
- [ ] Auto-merge fires (`gh pr merge --auto --squash --delete-branch`).
- [ ] Archive remains at parity with GitHub for ≥7 consecutive nightly runs.

## References

- [`.github/workflows/sync-github-archive.yml`](.github/workflows/sync-github-archive.yml) lines 92–113
- [[466-bug-ci-sync-github-archive-workflow-fails-on-existing]] (predecessor: git identity), [[468-fix-ci-set-git-identity-before-merge-in-archive-sync]] (fix PR), [[469-chore-github-archive-sync-issues-and-pull-requests]] (manual archive PR draining backlog)
