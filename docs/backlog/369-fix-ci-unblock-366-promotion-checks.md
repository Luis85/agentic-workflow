---
number: 369
kind: pull-request
type: pull-request
type_locked: false
title: "fix(ci): unblock #366 promotion checks"
aliases:
  - "fix(ci): unblock #366 promotion checks"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/369
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-08T10:56:59Z
updated_at: 2026-05-08T11:53:09Z
closed_at: 2026-05-08T11:53:07Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-08T11:53:07Z
merge_commit_sha: 56d4a6712a86609359cc1d9eecaac6f3b77471ef
base_ref: main
head_ref: fix/scorecard-default-branch
review_count: 0
review_comments_count: 0
commit_count: 1
changed_files: 5
additions: 34
deletions: 8
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

# fix(ci): unblock #366 promotion checks

Source: https://github.com/Luis85/agentic-workflow/pull/369

## Body

## Summary

Addresses the remaining #366 promotion blockers now that #367 has landed.

- changes the Scorecard push trigger from `main` to the repository default branch, `develop`, because OSSF Scorecard rejects push events on non-default branches
- updates `docs/security-ci.md` so the documented Scorecard trigger matches the workflow
- fixes `findRepoRoot()` to prefer a VCS root over nested package roots, so CLI commands invoked under `sites/` still resolve the repository root
- adds regression coverage for VCS-root preference while preserving package-only fallback behavior
- regenerates the affected script API doc for `findRepoRoot()`

After this merges into `main`, PR #366 (`main -> demo`) should advance to a new head SHA without the doomed Scorecard run and with the root-resolution feedback addressed.

## Verification

- `npm run test:scripts -- tests/scripts/cli.test.ts`
- `npm run typecheck:scripts`
- `npm run verify`

## Related

- Follow-up for PR #366 review feedback and Scorecard failure

## Comments
_No comments._

## Issue Events

```json
[
  {
    "id": 25304204410,
    "node_id": "HRDE_lADOSNUxQM8AAAABBpvEFc8AAAAF5D-Eeg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25304204410",
    "actor": {
      "login": "Luis85",
      "id": 3923861,
      "node_id": "MDQ6VXNlcjM5MjM4NjE=",
      "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
      "gravatar_id": "",
      "url": "https://api.github.com/users/Luis85",
      "html_url": "https://github.com/Luis85",
      "followers_url": "https://api.github.com/users/Luis85/followers",
      "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
      "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
      "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
      "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
      "organizations_url": "https://api.github.com/users/Luis85/orgs",
      "repos_url": "https://api.github.com/users/Luis85/repos",
      "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
      "received_events_url": "https://api.github.com/users/Luis85/received_events",
      "type": "User",
      "user_view_type": "public",
      "site_admin": false
    },
    "event": "head_ref_deleted",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-05-08T11:53:09Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/369",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/369/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/369/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/369/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/369",
      "id": 4405838869,
      "node_id": "PR_kwDOSNUxQM7ZgKBS",
      "number": 369,
      "title": "fix(ci): unblock #366 promotion checks",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "labels": [],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 0,
      "created_at": "2026-05-08T10:56:59Z",
      "updated_at": "2026-05-08T11:53:09Z",
      "closed_at": "2026-05-08T11:53:07Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/369",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/369",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/369.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/369.patch",
        "merged_at": "2026-05-08T11:53:07Z"
      },
      "body": "## Summary\n\nAddresses the remaining #366 promotion blockers now that #367 has landed.\n\n- changes the Scorecard push trigger from `main` to the repository default branch, `develop`, because OSSF Scorecard rejects push events on non-default branches\n- updates `docs/security-ci.md` so the documented Scorecard trigger matches the workflow\n- fixes `findRepoRoot()` to prefer a VCS root over nested package roots, so CLI commands invoked under `sites/` still resolve the repository root\n- adds regression coverage for VCS-root preference while preserving package-only fallback behavior\n- regenerates the affected script API doc for `findRepoRoot()`\n\nAfter this merges into `main`, PR #366 (`main -> demo`) should advance to a new head SHA without the doomed Scorecard run and with the root-resolution feedback addressed.\n\n## Verification\n\n- `npm run test:scripts -- tests/scripts/cli.test.ts`\n- `npm run typecheck:scripts`\n- `npm run verify`\n\n## Related\n\n- Follow-up for PR #366 review feedback and Scorecard failure",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/369/reactions",
        "total_count": 1,
        "+1": 1,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/369/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25304203588,
    "node_id": "CE_lADOSNUxQM8AAAABBpvEFc8AAAAF5D-BRA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25304203588",
    "actor": {
      "login": "Luis85",
      "id": 3923861,
      "node_id": "MDQ6VXNlcjM5MjM4NjE=",
      "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
      "gravatar_id": "",
      "url": "https://api.github.com/users/Luis85",
      "html_url": "https://github.com/Luis85",
      "followers_url": "https://api.github.com/users/Luis85/followers",
      "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
      "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
      "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
      "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
      "organizations_url": "https://api.github.com/users/Luis85/orgs",
      "repos_url": "https://api.github.com/users/Luis85/repos",
      "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
      "received_events_url": "https://api.github.com/users/Luis85/received_events",
      "type": "User",
      "user_view_type": "public",
      "site_admin": false
    },
    "event": "closed",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-05-08T11:53:07Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/369",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/369/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/369/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/369/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/369",
      "id": 4405838869,
      "node_id": "PR_kwDOSNUxQM7ZgKBS",
      "number": 369,
      "title": "fix(ci): unblock #366 promotion checks",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "labels": [],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 0,
      "created_at": "2026-05-08T10:56:59Z",
      "updated_at": "2026-05-08T11:53:09Z",
      "closed_at": "2026-05-08T11:53:07Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/369",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/369",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/369.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/369.patch",
        "merged_at": "2026-05-08T11:53:07Z"
      },
      "body": "## Summary\n\nAddresses the remaining #366 promotion blockers now that #367 has landed.\n\n- changes the Scorecard push trigger from `main` to the repository default branch, `develop`, because OSSF Scorecard rejects push events on non-default branches\n- updates `docs/security-ci.md` so the documented Scorecard trigger matches the workflow\n- fixes `findRepoRoot()` to prefer a VCS root over nested package roots, so CLI commands invoked under `sites/` still resolve the repository root\n- adds regression coverage for VCS-root preference while preserving package-only fallback behavior\n- regenerates the affected script API doc for `findRepoRoot()`\n\nAfter this merges into `main`, PR #366 (`main -> demo`) should advance to a new head SHA without the doomed Scorecard run and with the root-resolution feedback addressed.\n\n## Verification\n\n- `npm run test:scripts -- tests/scripts/cli.test.ts`\n- `npm run typecheck:scripts`\n- `npm run verify`\n\n## Related\n\n- Follow-up for PR #366 review feedback and Scorecard failure",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/369/reactions",
        "total_count": 1,
        "+1": 1,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/369/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25304203545,
    "node_id": "ME_lADOSNUxQM8AAAABBpvEFc8AAAAF5D-BGQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25304203545",
    "actor": {
      "login": "Luis85",
      "id": 3923861,
      "node_id": "MDQ6VXNlcjM5MjM4NjE=",
      "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
      "gravatar_id": "",
      "url": "https://api.github.com/users/Luis85",
      "html_url": "https://github.com/Luis85",
      "followers_url": "https://api.github.com/users/Luis85/followers",
      "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
      "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
      "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
      "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
      "organizations_url": "https://api.github.com/users/Luis85/orgs",
      "repos_url": "https://api.github.com/users/Luis85/repos",
      "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
      "received_events_url": "https://api.github.com/users/Luis85/received_events",
      "type": "User",
      "user_view_type": "public",
      "site_admin": false
    },
    "event": "merged",
    "commit_id": "56d4a6712a86609359cc1d9eecaac6f3b77471ef",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/56d4a6712a86609359cc1d9eecaac6f3b77471ef",
    "created_at": "2026-05-08T11:53:07Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/369",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/369/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/369/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/369/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/369",
      "id": 4405838869,
      "node_id": "PR_kwDOSNUxQM7ZgKBS",
      "number": 369,
      "title": "fix(ci): unblock #366 promotion checks",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "labels": [],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 0,
      "created_at": "2026-05-08T10:56:59Z",
      "updated_at": "2026-05-08T11:53:09Z",
      "closed_at": "2026-05-08T11:53:07Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/369",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/369",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/369.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/369.patch",
        "merged_at": "2026-05-08T11:53:07Z"
      },
      "body": "## Summary\n\nAddresses the remaining #366 promotion blockers now that #367 has landed.\n\n- changes the Scorecard push trigger from `main` to the repository default branch, `develop`, because OSSF Scorecard rejects push events on non-default branches\n- updates `docs/security-ci.md` so the documented Scorecard trigger matches the workflow\n- fixes `findRepoRoot()` to prefer a VCS root over nested package roots, so CLI commands invoked under `sites/` still resolve the repository root\n- adds regression coverage for VCS-root preference while preserving package-only fallback behavior\n- regenerates the affected script API doc for `findRepoRoot()`\n\nAfter this merges into `main`, PR #366 (`main -> demo`) should advance to a new head SHA without the doomed Scorecard run and with the root-resolution feedback addressed.\n\n## Verification\n\n- `npm run test:scripts -- tests/scripts/cli.test.ts`\n- `npm run typecheck:scripts`\n- `npm run verify`\n\n## Related\n\n- Follow-up for PR #366 review feedback and Scorecard failure",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/369/reactions",
        "total_count": 1,
        "+1": 1,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/369/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  }
]
```

## Reviews
_No reviews._

## Review Comments
_No review comments._

## Raw API Payload

<details>
<summary>JSON snapshot</summary>

```json
{
  "type": "pull_request",
  "item": {
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/369",
    "id": 3649085522,
    "node_id": "PR_kwDOSNUxQM7ZgKBS",
    "html_url": "https://github.com/Luis85/agentic-workflow/pull/369",
    "diff_url": "https://github.com/Luis85/agentic-workflow/pull/369.diff",
    "patch_url": "https://github.com/Luis85/agentic-workflow/pull/369.patch",
    "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/369",
    "number": 369,
    "state": "closed",
    "locked": false,
    "title": "fix(ci): unblock #366 promotion checks",
    "user": {
      "login": "Luis85",
      "id": 3923861,
      "node_id": "MDQ6VXNlcjM5MjM4NjE=",
      "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
      "gravatar_id": "",
      "url": "https://api.github.com/users/Luis85",
      "html_url": "https://github.com/Luis85",
      "followers_url": "https://api.github.com/users/Luis85/followers",
      "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
      "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
      "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
      "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
      "organizations_url": "https://api.github.com/users/Luis85/orgs",
      "repos_url": "https://api.github.com/users/Luis85/repos",
      "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
      "received_events_url": "https://api.github.com/users/Luis85/received_events",
      "type": "User",
      "user_view_type": "public",
      "site_admin": false
    },
    "body": "## Summary\n\nAddresses the remaining #366 promotion blockers now that #367 has landed.\n\n- changes the Scorecard push trigger from `main` to the repository default branch, `develop`, because OSSF Scorecard rejects push events on non-default branches\n- updates `docs/security-ci.md` so the documented Scorecard trigger matches the workflow\n- fixes `findRepoRoot()` to prefer a VCS root over nested package roots, so CLI commands invoked under `sites/` still resolve the repository root\n- adds regression coverage for VCS-root preference while preserving package-only fallback behavior\n- regenerates the affected script API doc for `findRepoRoot()`\n\nAfter this merges into `main`, PR #366 (`main -> demo`) should advance to a new head SHA without the doomed Scorecard run and with the root-resolution feedback addressed.\n\n## Verification\n\n- `npm run test:scripts -- tests/scripts/cli.test.ts`\n- `npm run typecheck:scripts`\n- `npm run verify`\n\n## Related\n\n- Follow-up for PR #366 review feedback and Scorecard failure",
    "created_at": "2026-05-08T10:56:59Z",
    "updated_at": "2026-05-08T11:53:09Z",
    "closed_at": "2026-05-08T11:53:07Z",
    "merged_at": "2026-05-08T11:53:07Z",
    "merge_commit_sha": "56d4a6712a86609359cc1d9eecaac6f3b77471ef",
    "assignees": [],
    "requested_reviewers": [],
    "requested_teams": [],
    "labels": [],
    "milestone": null,
    "draft": false,
    "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/369/commits",
    "review_comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/369/comments",
    "review_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/369/comments",
    "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/013ddde7f86f377a4ab0359c51efc1609ac973b2",
    "head": {
      "label": "Luis85:fix/scorecard-default-branch",
      "ref": "fix/scorecard-default-branch",
      "sha": "013ddde7f86f377a4ab0359c51efc1609ac973b2",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "repo": {
        "id": 1221931328,
        "node_id": "R_kgDOSNUxQA",
        "name": "agentic-workflow",
        "full_name": "Luis85/agentic-workflow",
        "private": false,
        "owner": {
          "login": "Luis85",
          "id": 3923861,
          "node_id": "MDQ6VXNlcjM5MjM4NjE=",
          "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/Luis85",
          "html_url": "https://github.com/Luis85",
          "followers_url": "https://api.github.com/users/Luis85/followers",
          "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
          "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
          "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
          "organizations_url": "https://api.github.com/users/Luis85/orgs",
          "repos_url": "https://api.github.com/users/Luis85/repos",
          "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
          "received_events_url": "https://api.github.com/users/Luis85/received_events",
          "type": "User",
          "user_view_type": "public",
          "site_admin": false
        },
        "html_url": "https://github.com/Luis85/agentic-workflow",
        "description": "Specorator Workflow - spec-driven, agentic development workflow template for Claude Code. Specs first, code second.",
        "fork": false,
        "url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "forks_url": "https://api.github.com/repos/Luis85/agentic-workflow/forks",
        "keys_url": "https://api.github.com/repos/Luis85/agentic-workflow/keys{/key_id}",
        "collaborators_url": "https://api.github.com/repos/Luis85/agentic-workflow/collaborators{/collaborator}",
        "teams_url": "https://api.github.com/repos/Luis85/agentic-workflow/teams",
        "hooks_url": "https://api.github.com/repos/Luis85/agentic-workflow/hooks",
        "issue_events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events{/number}",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/events",
        "assignees_url": "https://api.github.com/repos/Luis85/agentic-workflow/assignees{/user}",
        "branches_url": "https://api.github.com/repos/Luis85/agentic-workflow/branches{/branch}",
        "tags_url": "https://api.github.com/repos/Luis85/agentic-workflow/tags",
        "blobs_url": "https://api.github.com/repos/Luis85/agentic-workflow/git/blobs{/sha}",
        "git_tags_url": "https://api.github.com/repos/Luis85/agentic-workflow/git/tags{/sha}",
        "git_refs_url": "https://api.github.com/repos/Luis85/agentic-workflow/git/refs{/sha}",
        "trees_url": "https://api.github.com/repos/Luis85/agentic-workflow/git/trees{/sha}",
        "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/{sha}",
        "languages_url": "https://api.github.com/repos/Luis85/agentic-workflow/languages",
        "stargazers_url": "https://api.github.com/repos/Luis85/agentic-workflow/stargazers",
        "contributors_url": "https://api.github.com/repos/Luis85/agentic-workflow/contributors",
        "subscribers_url": "https://api.github.com/repos/Luis85/agentic-workflow/subscribers",
        "subscription_url": "https://api.github.com/repos/Luis85/agentic-workflow/subscription",
        "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits{/sha}",
        "git_commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/git/commits{/sha}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/comments{/number}",
        "issue_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments{/number}",
        "contents_url": "https://api.github.com/repos/Luis85/agentic-workflow/contents/{+path}",
        "compare_url": "https://api.github.com/repos/Luis85/agentic-workflow/compare/{base}...{head}",
        "merges_url": "https://api.github.com/repos/Luis85/agentic-workflow/merges",
        "archive_url": "https://api.github.com/repos/Luis85/agentic-workflow/{archive_format}{/ref}",
        "downloads_url": "https://api.github.com/repos/Luis85/agentic-workflow/downloads",
        "issues_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues{/number}",
        "pulls_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls{/number}",
        "milestones_url": "https://api.github.com/repos/Luis85/agentic-workflow/milestones{/number}",
        "notifications_url": "https://api.github.com/repos/Luis85/agentic-workflow/notifications{?since,all,participating}",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/labels{/name}",
        "releases_url": "https://api.github.com/repos/Luis85/agentic-workflow/releases{/id}",
        "deployments_url": "https://api.github.com/repos/Luis85/agentic-workflow/deployments",
        "created_at": "2026-04-26T21:29:00Z",
        "updated_at": "2026-05-08T12:38:10Z",
        "pushed_at": "2026-05-08T12:49:38Z",
        "git_url": "git://github.com/Luis85/agentic-workflow.git",
        "ssh_url": "git@github.com:Luis85/agentic-workflow.git",
        "clone_url": "https://github.com/Luis85/agentic-workflow.git",
        "svn_url": "https://github.com/Luis85/agentic-workflow",
        "homepage": "https://luis85.github.io/agentic-workflow/",
        "size": 4439,
        "stargazers_count": 0,
        "watchers_count": 0,
        "language": "TypeScript",
        "has_issues": true,
        "has_projects": false,
        "has_downloads": true,
        "has_wiki": false,
        "has_pages": true,
        "has_discussions": false,
        "forks_count": 0,
        "mirror_url": null,
        "archived": false,
        "disabled": false,
        "open_issues_count": 33,
        "license": {
          "key": "mit",
          "name": "MIT License",
          "spdx_id": "MIT",
          "url": "https://api.github.com/licenses/mit",
          "node_id": "MDc6TGljZW5zZTEz"
        },
        "allow_forking": true,
        "is_template": false,
        "web_commit_signoff_required": false,
        "has_pull_requests": true,
        "pull_request_creation_policy": "all",
        "topics": [
          "agentic-development",
          "ai-workflow",
          "claude-ai",
          "spec-driven-development",
          "workflow-template"
        ],
        "visibility": "public",
        "forks": 0,
        "open_issues": 33,
        "watchers": 0,
        "default_branch": "develop"
      }
    },
    "base": {
      "label": "Luis85:main",
      "ref": "main",
      "sha": "720014488c9c1adb7db60c975dcb69b20d60d928",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "repo": {
        "id": 1221931328,
        "node_id": "R_kgDOSNUxQA",
        "name": "agentic-workflow",
        "full_name": "Luis85/agentic-workflow",
        "private": false,
        "owner": {
          "login": "Luis85",
          "id": 3923861,
          "node_id": "MDQ6VXNlcjM5MjM4NjE=",
          "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/Luis85",
          "html_url": "https://github.com/Luis85",
          "followers_url": "https://api.github.com/users/Luis85/followers",
          "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
          "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
          "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
          "organizations_url": "https://api.github.com/users/Luis85/orgs",
          "repos_url": "https://api.github.com/users/Luis85/repos",
          "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
          "received_events_url": "https://api.github.com/users/Luis85/received_events",
          "type": "User",
          "user_view_type": "public",
          "site_admin": false
        },
        "html_url": "https://github.com/Luis85/agentic-workflow",
        "description": "Specorator Workflow - spec-driven, agentic development workflow template for Claude Code. Specs first, code second.",
        "fork": false,
        "url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "forks_url": "https://api.github.com/repos/Luis85/agentic-workflow/forks",
        "keys_url": "https://api.github.com/repos/Luis85/agentic-workflow/keys{/key_id}",
        "collaborators_url": "https://api.github.com/repos/Luis85/agentic-workflow/collaborators{/collaborator}",
        "teams_url": "https://api.github.com/repos/Luis85/agentic-workflow/teams",
        "hooks_url": "https://api.github.com/repos/Luis85/agentic-workflow/hooks",
        "issue_events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events{/number}",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/events",
        "assignees_url": "https://api.github.com/repos/Luis85/agentic-workflow/assignees{/user}",
        "branches_url": "https://api.github.com/repos/Luis85/agentic-workflow/branches{/branch}",
        "tags_url": "https://api.github.com/repos/Luis85/agentic-workflow/tags",
        "blobs_url": "https://api.github.com/repos/Luis85/agentic-workflow/git/blobs{/sha}",
        "git_tags_url": "https://api.github.com/repos/Luis85/agentic-workflow/git/tags{/sha}",
        "git_refs_url": "https://api.github.com/repos/Luis85/agentic-workflow/git/refs{/sha}",
        "trees_url": "https://api.github.com/repos/Luis85/agentic-workflow/git/trees{/sha}",
        "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/{sha}",
        "languages_url": "https://api.github.com/repos/Luis85/agentic-workflow/languages",
        "stargazers_url": "https://api.github.com/repos/Luis85/agentic-workflow/stargazers",
        "contributors_url": "https://api.github.com/repos/Luis85/agentic-workflow/contributors",
        "subscribers_url": "https://api.github.com/repos/Luis85/agentic-workflow/subscribers",
        "subscription_url": "https://api.github.com/repos/Luis85/agentic-workflow/subscription",
        "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits{/sha}",
        "git_commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/git/commits{/sha}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/comments{/number}",
        "issue_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments{/number}",
        "contents_url": "https://api.github.com/repos/Luis85/agentic-workflow/contents/{+path}",
        "compare_url": "https://api.github.com/repos/Luis85/agentic-workflow/compare/{base}...{head}",
        "merges_url": "https://api.github.com/repos/Luis85/agentic-workflow/merges",
        "archive_url": "https://api.github.com/repos/Luis85/agentic-workflow/{archive_format}{/ref}",
        "downloads_url": "https://api.github.com/repos/Luis85/agentic-workflow/downloads",
        "issues_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues{/number}",
        "pulls_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls{/number}",
        "milestones_url": "https://api.github.com/repos/Luis85/agentic-workflow/milestones{/number}",
        "notifications_url": "https://api.github.com/repos/Luis85/agentic-workflow/notifications{?since,all,participating}",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/labels{/name}",
        "releases_url": "https://api.github.com/repos/Luis85/agentic-workflow/releases{/id}",
        "deployments_url": "https://api.github.com/repos/Luis85/agentic-workflow/deployments",
        "created_at": "2026-04-26T21:29:00Z",
        "updated_at": "2026-05-08T12:38:10Z",
        "pushed_at": "2026-05-08T12:49:38Z",
        "git_url": "git://github.com/Luis85/agentic-workflow.git",
        "ssh_url": "git@github.com:Luis85/agentic-workflow.git",
        "clone_url": "https://github.com/Luis85/agentic-workflow.git",
        "svn_url": "https://github.com/Luis85/agentic-workflow",
        "homepage": "https://luis85.github.io/agentic-workflow/",
        "size": 4439,
        "stargazers_count": 0,
        "watchers_count": 0,
        "language": "TypeScript",
        "has_issues": true,
        "has_projects": false,
        "has_downloads": true,
        "has_wiki": false,
        "has_pages": true,
        "has_discussions": false,
        "forks_count": 0,
        "mirror_url": null,
        "archived": false,
        "disabled": false,
        "open_issues_count": 33,
        "license": {
          "key": "mit",
          "name": "MIT License",
          "spdx_id": "MIT",
          "url": "https://api.github.com/licenses/mit",
          "node_id": "MDc6TGljZW5zZTEz"
        },
        "allow_forking": true,
        "is_template": false,
        "web_commit_signoff_required": false,
        "has_pull_requests": true,
        "pull_request_creation_policy": "all",
        "topics": [
          "agentic-development",
          "ai-workflow",
          "claude-ai",
          "spec-driven-development",
          "workflow-template"
        ],
        "visibility": "public",
        "forks": 0,
        "open_issues": 33,
        "watchers": 0,
        "default_branch": "develop"
      }
    },
    "_links": {
      "self": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/369"
      },
      "html": {
        "href": "https://github.com/Luis85/agentic-workflow/pull/369"
      },
      "issue": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/369"
      },
      "comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/369/comments"
      },
      "review_comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/369/comments"
      },
      "review_comment": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}"
      },
      "commits": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/369/commits"
      },
      "statuses": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/013ddde7f86f377a4ab0359c51efc1609ac973b2"
      }
    },
    "author_association": "OWNER",
    "auto_merge": null,
    "assignee": null,
    "active_lock_reason": null,
    "commits": 1,
    "changed_files": 5,
    "additions": 34,
    "deletions": 8
  },
  "comments": [],
  "events": [
    {
      "id": 25304204410,
      "node_id": "HRDE_lADOSNUxQM8AAAABBpvEFc8AAAAF5D-Eeg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25304204410",
      "actor": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "event": "head_ref_deleted",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-05-08T11:53:09Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/369",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/369/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/369/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/369/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/369",
        "id": 4405838869,
        "node_id": "PR_kwDOSNUxQM7ZgKBS",
        "number": 369,
        "title": "fix(ci): unblock #366 promotion checks",
        "user": {
          "login": "Luis85",
          "id": 3923861,
          "node_id": "MDQ6VXNlcjM5MjM4NjE=",
          "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/Luis85",
          "html_url": "https://github.com/Luis85",
          "followers_url": "https://api.github.com/users/Luis85/followers",
          "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
          "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
          "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
          "organizations_url": "https://api.github.com/users/Luis85/orgs",
          "repos_url": "https://api.github.com/users/Luis85/repos",
          "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
          "received_events_url": "https://api.github.com/users/Luis85/received_events",
          "type": "User",
          "user_view_type": "public",
          "site_admin": false
        },
        "labels": [],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 0,
        "created_at": "2026-05-08T10:56:59Z",
        "updated_at": "2026-05-08T11:53:09Z",
        "closed_at": "2026-05-08T11:53:07Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/369",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/369",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/369.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/369.patch",
          "merged_at": "2026-05-08T11:53:07Z"
        },
        "body": "## Summary\n\nAddresses the remaining #366 promotion blockers now that #367 has landed.\n\n- changes the Scorecard push trigger from `main` to the repository default branch, `develop`, because OSSF Scorecard rejects push events on non-default branches\n- updates `docs/security-ci.md` so the documented Scorecard trigger matches the workflow\n- fixes `findRepoRoot()` to prefer a VCS root over nested package roots, so CLI commands invoked under `sites/` still resolve the repository root\n- adds regression coverage for VCS-root preference while preserving package-only fallback behavior\n- regenerates the affected script API doc for `findRepoRoot()`\n\nAfter this merges into `main`, PR #366 (`main -> demo`) should advance to a new head SHA without the doomed Scorecard run and with the root-resolution feedback addressed.\n\n## Verification\n\n- `npm run test:scripts -- tests/scripts/cli.test.ts`\n- `npm run typecheck:scripts`\n- `npm run verify`\n\n## Related\n\n- Follow-up for PR #366 review feedback and Scorecard failure",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/369/reactions",
          "total_count": 1,
          "+1": 1,
          "-1": 0,
          "laugh": 0,
          "hooray": 0,
          "confused": 0,
          "heart": 0,
          "rocket": 0,
          "eyes": 0
        },
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/369/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25304203588,
      "node_id": "CE_lADOSNUxQM8AAAABBpvEFc8AAAAF5D-BRA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25304203588",
      "actor": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "event": "closed",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-05-08T11:53:07Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/369",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/369/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/369/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/369/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/369",
        "id": 4405838869,
        "node_id": "PR_kwDOSNUxQM7ZgKBS",
        "number": 369,
        "title": "fix(ci): unblock #366 promotion checks",
        "user": {
          "login": "Luis85",
          "id": 3923861,
          "node_id": "MDQ6VXNlcjM5MjM4NjE=",
          "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/Luis85",
          "html_url": "https://github.com/Luis85",
          "followers_url": "https://api.github.com/users/Luis85/followers",
          "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
          "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
          "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
          "organizations_url": "https://api.github.com/users/Luis85/orgs",
          "repos_url": "https://api.github.com/users/Luis85/repos",
          "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
          "received_events_url": "https://api.github.com/users/Luis85/received_events",
          "type": "User",
          "user_view_type": "public",
          "site_admin": false
        },
        "labels": [],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 0,
        "created_at": "2026-05-08T10:56:59Z",
        "updated_at": "2026-05-08T11:53:09Z",
        "closed_at": "2026-05-08T11:53:07Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/369",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/369",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/369.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/369.patch",
          "merged_at": "2026-05-08T11:53:07Z"
        },
        "body": "## Summary\n\nAddresses the remaining #366 promotion blockers now that #367 has landed.\n\n- changes the Scorecard push trigger from `main` to the repository default branch, `develop`, because OSSF Scorecard rejects push events on non-default branches\n- updates `docs/security-ci.md` so the documented Scorecard trigger matches the workflow\n- fixes `findRepoRoot()` to prefer a VCS root over nested package roots, so CLI commands invoked under `sites/` still resolve the repository root\n- adds regression coverage for VCS-root preference while preserving package-only fallback behavior\n- regenerates the affected script API doc for `findRepoRoot()`\n\nAfter this merges into `main`, PR #366 (`main -> demo`) should advance to a new head SHA without the doomed Scorecard run and with the root-resolution feedback addressed.\n\n## Verification\n\n- `npm run test:scripts -- tests/scripts/cli.test.ts`\n- `npm run typecheck:scripts`\n- `npm run verify`\n\n## Related\n\n- Follow-up for PR #366 review feedback and Scorecard failure",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/369/reactions",
          "total_count": 1,
          "+1": 1,
          "-1": 0,
          "laugh": 0,
          "hooray": 0,
          "confused": 0,
          "heart": 0,
          "rocket": 0,
          "eyes": 0
        },
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/369/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25304203545,
      "node_id": "ME_lADOSNUxQM8AAAABBpvEFc8AAAAF5D-BGQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25304203545",
      "actor": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "event": "merged",
      "commit_id": "56d4a6712a86609359cc1d9eecaac6f3b77471ef",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/56d4a6712a86609359cc1d9eecaac6f3b77471ef",
      "created_at": "2026-05-08T11:53:07Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/369",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/369/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/369/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/369/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/369",
        "id": 4405838869,
        "node_id": "PR_kwDOSNUxQM7ZgKBS",
        "number": 369,
        "title": "fix(ci): unblock #366 promotion checks",
        "user": {
          "login": "Luis85",
          "id": 3923861,
          "node_id": "MDQ6VXNlcjM5MjM4NjE=",
          "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/Luis85",
          "html_url": "https://github.com/Luis85",
          "followers_url": "https://api.github.com/users/Luis85/followers",
          "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
          "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
          "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
          "organizations_url": "https://api.github.com/users/Luis85/orgs",
          "repos_url": "https://api.github.com/users/Luis85/repos",
          "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
          "received_events_url": "https://api.github.com/users/Luis85/received_events",
          "type": "User",
          "user_view_type": "public",
          "site_admin": false
        },
        "labels": [],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 0,
        "created_at": "2026-05-08T10:56:59Z",
        "updated_at": "2026-05-08T11:53:09Z",
        "closed_at": "2026-05-08T11:53:07Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/369",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/369",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/369.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/369.patch",
          "merged_at": "2026-05-08T11:53:07Z"
        },
        "body": "## Summary\n\nAddresses the remaining #366 promotion blockers now that #367 has landed.\n\n- changes the Scorecard push trigger from `main` to the repository default branch, `develop`, because OSSF Scorecard rejects push events on non-default branches\n- updates `docs/security-ci.md` so the documented Scorecard trigger matches the workflow\n- fixes `findRepoRoot()` to prefer a VCS root over nested package roots, so CLI commands invoked under `sites/` still resolve the repository root\n- adds regression coverage for VCS-root preference while preserving package-only fallback behavior\n- regenerates the affected script API doc for `findRepoRoot()`\n\nAfter this merges into `main`, PR #366 (`main -> demo`) should advance to a new head SHA without the doomed Scorecard run and with the root-resolution feedback addressed.\n\n## Verification\n\n- `npm run test:scripts -- tests/scripts/cli.test.ts`\n- `npm run typecheck:scripts`\n- `npm run verify`\n\n## Related\n\n- Follow-up for PR #366 review feedback and Scorecard failure",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/369/reactions",
          "total_count": 1,
          "+1": 1,
          "-1": 0,
          "laugh": 0,
          "hooray": 0,
          "confused": 0,
          "heart": 0,
          "rocket": 0,
          "eyes": 0
        },
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/369/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    }
  ],
  "reviews": [],
  "reviewComments": []
}
```

</details>
