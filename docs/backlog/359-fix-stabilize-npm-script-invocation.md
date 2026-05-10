---
number: 359
kind: pull-request
type: pull-request
type_locked: false
title: "fix: stabilize npm script invocation"
aliases:
  - "fix: stabilize npm script invocation"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/359
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-08T09:35:03Z
updated_at: 2026-05-08T09:47:35Z
closed_at: 2026-05-08T09:47:33Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-08T09:47:33Z
merge_commit_sha: 03c39b0f466757b7220836b2d2c417ef9af92406
base_ref: develop
head_ref: chore/issue-292-quality-baseline
review_count: 0
review_comments_count: 0
commit_count: 2
changed_files: 9
additions: 125
deletions: 21
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

# fix: stabilize npm script invocation

Source: https://github.com/Luis85/agentic-workflow/pull/359

## Body

## Summary

- Adds a shared npm invocation helper that uses the active npm CLI path when scripts run under `npm run`, avoiding the Windows `spawnSync npm.cmd EINVAL` failure seen in #356.
- Updates `typecheck:sites-tests`, the shared task runner, and script-doc helpers to use the same npm spawning behavior.
- Adds a focused regression test and generated API docs for the new helper.

## Verification

- `npm ci`
- `npm run typecheck:sites-tests` from a state where `sites/node_modules/` was absent: passed and auto-installed `sites/` deps.
- `npm run typecheck:scripts`: passed.
- `npm run test:scripts -- npm-invocation runner`: passed, 2 files / 6 tests.
- `npm run check:script-docs`: passed.
- `npm run verify`: passed, 50 files / 393 tests.
- `git status --short` after verification: clean.

## Links

- Starts #292
- Fixes #356
- Follow-ups from decomposition: #357, #358

## Known Limitations

- `npm run verify` still emits asynchronous warnings after success from the script-doc/product-page path; tracked separately in #358.
- Standalone `npm run docs:scripts` behavior remains tracked in #357; this PR only includes generated docs needed for the new helper surface.

## Comments
_No comments._

## Issue Events

```json
[
  {
    "id": 25300193011,
    "node_id": "HRDE_lADOSNUxQM8AAAABBpR8J88AAAAF5AJO8w",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25300193011",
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
    "created_at": "2026-05-08T09:47:35Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/359",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/359/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/359/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/359/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/359",
      "id": 4405361703,
      "node_id": "PR_kwDOSNUxQM7ZekR-",
      "number": 359,
      "title": "fix: stabilize npm script invocation",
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
      "created_at": "2026-05-08T09:35:03Z",
      "updated_at": "2026-05-08T09:47:35Z",
      "closed_at": "2026-05-08T09:47:33Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/359",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/359",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/359.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/359.patch",
        "merged_at": "2026-05-08T09:47:33Z"
      },
      "body": "## Summary\n\n- Adds a shared npm invocation helper that uses the active npm CLI path when scripts run under `npm run`, avoiding the Windows `spawnSync npm.cmd EINVAL` failure seen in #356.\n- Updates `typecheck:sites-tests`, the shared task runner, and script-doc helpers to use the same npm spawning behavior.\n- Adds a focused regression test and generated API docs for the new helper.\n\n## Verification\n\n- `npm ci`\n- `npm run typecheck:sites-tests` from a state where `sites/node_modules/` was absent: passed and auto-installed `sites/` deps.\n- `npm run typecheck:scripts`: passed.\n- `npm run test:scripts -- npm-invocation runner`: passed, 2 files / 6 tests.\n- `npm run check:script-docs`: passed.\n- `npm run verify`: passed, 50 files / 393 tests.\n- `git status --short` after verification: clean.\n\n## Links\n\n- Starts #292\n- Fixes #356\n- Follow-ups from decomposition: #357, #358\n\n## Known Limitations\n\n- `npm run verify` still emits asynchronous warnings after success from the script-doc/product-page path; tracked separately in #358.\n- Standalone `npm run docs:scripts` behavior remains tracked in #357; this PR only includes generated docs needed for the new helper surface.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/359/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/359/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25300191545,
    "node_id": "CE_lADOSNUxQM8AAAABBpR8J88AAAAF5AJJOQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25300191545",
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
    "created_at": "2026-05-08T09:47:33Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/359",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/359/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/359/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/359/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/359",
      "id": 4405361703,
      "node_id": "PR_kwDOSNUxQM7ZekR-",
      "number": 359,
      "title": "fix: stabilize npm script invocation",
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
      "created_at": "2026-05-08T09:35:03Z",
      "updated_at": "2026-05-08T09:47:35Z",
      "closed_at": "2026-05-08T09:47:33Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/359",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/359",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/359.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/359.patch",
        "merged_at": "2026-05-08T09:47:33Z"
      },
      "body": "## Summary\n\n- Adds a shared npm invocation helper that uses the active npm CLI path when scripts run under `npm run`, avoiding the Windows `spawnSync npm.cmd EINVAL` failure seen in #356.\n- Updates `typecheck:sites-tests`, the shared task runner, and script-doc helpers to use the same npm spawning behavior.\n- Adds a focused regression test and generated API docs for the new helper.\n\n## Verification\n\n- `npm ci`\n- `npm run typecheck:sites-tests` from a state where `sites/node_modules/` was absent: passed and auto-installed `sites/` deps.\n- `npm run typecheck:scripts`: passed.\n- `npm run test:scripts -- npm-invocation runner`: passed, 2 files / 6 tests.\n- `npm run check:script-docs`: passed.\n- `npm run verify`: passed, 50 files / 393 tests.\n- `git status --short` after verification: clean.\n\n## Links\n\n- Starts #292\n- Fixes #356\n- Follow-ups from decomposition: #357, #358\n\n## Known Limitations\n\n- `npm run verify` still emits asynchronous warnings after success from the script-doc/product-page path; tracked separately in #358.\n- Standalone `npm run docs:scripts` behavior remains tracked in #357; this PR only includes generated docs needed for the new helper surface.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/359/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/359/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25300191472,
    "node_id": "ME_lADOSNUxQM8AAAABBpR8J88AAAAF5AJI8A",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25300191472",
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
    "commit_id": "03c39b0f466757b7220836b2d2c417ef9af92406",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/03c39b0f466757b7220836b2d2c417ef9af92406",
    "created_at": "2026-05-08T09:47:33Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/359",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/359/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/359/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/359/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/359",
      "id": 4405361703,
      "node_id": "PR_kwDOSNUxQM7ZekR-",
      "number": 359,
      "title": "fix: stabilize npm script invocation",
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
      "created_at": "2026-05-08T09:35:03Z",
      "updated_at": "2026-05-08T09:47:35Z",
      "closed_at": "2026-05-08T09:47:33Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/359",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/359",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/359.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/359.patch",
        "merged_at": "2026-05-08T09:47:33Z"
      },
      "body": "## Summary\n\n- Adds a shared npm invocation helper that uses the active npm CLI path when scripts run under `npm run`, avoiding the Windows `spawnSync npm.cmd EINVAL` failure seen in #356.\n- Updates `typecheck:sites-tests`, the shared task runner, and script-doc helpers to use the same npm spawning behavior.\n- Adds a focused regression test and generated API docs for the new helper.\n\n## Verification\n\n- `npm ci`\n- `npm run typecheck:sites-tests` from a state where `sites/node_modules/` was absent: passed and auto-installed `sites/` deps.\n- `npm run typecheck:scripts`: passed.\n- `npm run test:scripts -- npm-invocation runner`: passed, 2 files / 6 tests.\n- `npm run check:script-docs`: passed.\n- `npm run verify`: passed, 50 files / 393 tests.\n- `git status --short` after verification: clean.\n\n## Links\n\n- Starts #292\n- Fixes #356\n- Follow-ups from decomposition: #357, #358\n\n## Known Limitations\n\n- `npm run verify` still emits asynchronous warnings after success from the script-doc/product-page path; tracked separately in #358.\n- Standalone `npm run docs:scripts` behavior remains tracked in #357; this PR only includes generated docs needed for the new helper surface.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/359/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/359/timeline",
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
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/359",
    "id": 3648668798,
    "node_id": "PR_kwDOSNUxQM7ZekR-",
    "html_url": "https://github.com/Luis85/agentic-workflow/pull/359",
    "diff_url": "https://github.com/Luis85/agentic-workflow/pull/359.diff",
    "patch_url": "https://github.com/Luis85/agentic-workflow/pull/359.patch",
    "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/359",
    "number": 359,
    "state": "closed",
    "locked": false,
    "title": "fix: stabilize npm script invocation",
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
    "body": "## Summary\n\n- Adds a shared npm invocation helper that uses the active npm CLI path when scripts run under `npm run`, avoiding the Windows `spawnSync npm.cmd EINVAL` failure seen in #356.\n- Updates `typecheck:sites-tests`, the shared task runner, and script-doc helpers to use the same npm spawning behavior.\n- Adds a focused regression test and generated API docs for the new helper.\n\n## Verification\n\n- `npm ci`\n- `npm run typecheck:sites-tests` from a state where `sites/node_modules/` was absent: passed and auto-installed `sites/` deps.\n- `npm run typecheck:scripts`: passed.\n- `npm run test:scripts -- npm-invocation runner`: passed, 2 files / 6 tests.\n- `npm run check:script-docs`: passed.\n- `npm run verify`: passed, 50 files / 393 tests.\n- `git status --short` after verification: clean.\n\n## Links\n\n- Starts #292\n- Fixes #356\n- Follow-ups from decomposition: #357, #358\n\n## Known Limitations\n\n- `npm run verify` still emits asynchronous warnings after success from the script-doc/product-page path; tracked separately in #358.\n- Standalone `npm run docs:scripts` behavior remains tracked in #357; this PR only includes generated docs needed for the new helper surface.",
    "created_at": "2026-05-08T09:35:03Z",
    "updated_at": "2026-05-08T09:47:35Z",
    "closed_at": "2026-05-08T09:47:33Z",
    "merged_at": "2026-05-08T09:47:33Z",
    "merge_commit_sha": "03c39b0f466757b7220836b2d2c417ef9af92406",
    "assignees": [],
    "requested_reviewers": [],
    "requested_teams": [],
    "labels": [],
    "milestone": null,
    "draft": false,
    "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/359/commits",
    "review_comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/359/comments",
    "review_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/359/comments",
    "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/2b6b5a4568b3d802285c99948605ff57d42f5e04",
    "head": {
      "label": "Luis85:chore/issue-292-quality-baseline",
      "ref": "chore/issue-292-quality-baseline",
      "sha": "2b6b5a4568b3d802285c99948605ff57d42f5e04",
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
      "label": "Luis85:develop",
      "ref": "develop",
      "sha": "bc91fa2af116cace5fc4bf4005a10d42490b44ca",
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
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/359"
      },
      "html": {
        "href": "https://github.com/Luis85/agentic-workflow/pull/359"
      },
      "issue": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/359"
      },
      "comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/359/comments"
      },
      "review_comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/359/comments"
      },
      "review_comment": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}"
      },
      "commits": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/359/commits"
      },
      "statuses": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/2b6b5a4568b3d802285c99948605ff57d42f5e04"
      }
    },
    "author_association": "OWNER",
    "auto_merge": null,
    "assignee": null,
    "active_lock_reason": null,
    "commits": 2,
    "changed_files": 9,
    "additions": 125,
    "deletions": 21
  },
  "comments": [],
  "events": [
    {
      "id": 25300193011,
      "node_id": "HRDE_lADOSNUxQM8AAAABBpR8J88AAAAF5AJO8w",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25300193011",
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
      "created_at": "2026-05-08T09:47:35Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/359",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/359/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/359/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/359/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/359",
        "id": 4405361703,
        "node_id": "PR_kwDOSNUxQM7ZekR-",
        "number": 359,
        "title": "fix: stabilize npm script invocation",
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
        "created_at": "2026-05-08T09:35:03Z",
        "updated_at": "2026-05-08T09:47:35Z",
        "closed_at": "2026-05-08T09:47:33Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/359",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/359",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/359.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/359.patch",
          "merged_at": "2026-05-08T09:47:33Z"
        },
        "body": "## Summary\n\n- Adds a shared npm invocation helper that uses the active npm CLI path when scripts run under `npm run`, avoiding the Windows `spawnSync npm.cmd EINVAL` failure seen in #356.\n- Updates `typecheck:sites-tests`, the shared task runner, and script-doc helpers to use the same npm spawning behavior.\n- Adds a focused regression test and generated API docs for the new helper.\n\n## Verification\n\n- `npm ci`\n- `npm run typecheck:sites-tests` from a state where `sites/node_modules/` was absent: passed and auto-installed `sites/` deps.\n- `npm run typecheck:scripts`: passed.\n- `npm run test:scripts -- npm-invocation runner`: passed, 2 files / 6 tests.\n- `npm run check:script-docs`: passed.\n- `npm run verify`: passed, 50 files / 393 tests.\n- `git status --short` after verification: clean.\n\n## Links\n\n- Starts #292\n- Fixes #356\n- Follow-ups from decomposition: #357, #358\n\n## Known Limitations\n\n- `npm run verify` still emits asynchronous warnings after success from the script-doc/product-page path; tracked separately in #358.\n- Standalone `npm run docs:scripts` behavior remains tracked in #357; this PR only includes generated docs needed for the new helper surface.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/359/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/359/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25300191545,
      "node_id": "CE_lADOSNUxQM8AAAABBpR8J88AAAAF5AJJOQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25300191545",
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
      "created_at": "2026-05-08T09:47:33Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/359",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/359/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/359/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/359/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/359",
        "id": 4405361703,
        "node_id": "PR_kwDOSNUxQM7ZekR-",
        "number": 359,
        "title": "fix: stabilize npm script invocation",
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
        "created_at": "2026-05-08T09:35:03Z",
        "updated_at": "2026-05-08T09:47:35Z",
        "closed_at": "2026-05-08T09:47:33Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/359",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/359",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/359.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/359.patch",
          "merged_at": "2026-05-08T09:47:33Z"
        },
        "body": "## Summary\n\n- Adds a shared npm invocation helper that uses the active npm CLI path when scripts run under `npm run`, avoiding the Windows `spawnSync npm.cmd EINVAL` failure seen in #356.\n- Updates `typecheck:sites-tests`, the shared task runner, and script-doc helpers to use the same npm spawning behavior.\n- Adds a focused regression test and generated API docs for the new helper.\n\n## Verification\n\n- `npm ci`\n- `npm run typecheck:sites-tests` from a state where `sites/node_modules/` was absent: passed and auto-installed `sites/` deps.\n- `npm run typecheck:scripts`: passed.\n- `npm run test:scripts -- npm-invocation runner`: passed, 2 files / 6 tests.\n- `npm run check:script-docs`: passed.\n- `npm run verify`: passed, 50 files / 393 tests.\n- `git status --short` after verification: clean.\n\n## Links\n\n- Starts #292\n- Fixes #356\n- Follow-ups from decomposition: #357, #358\n\n## Known Limitations\n\n- `npm run verify` still emits asynchronous warnings after success from the script-doc/product-page path; tracked separately in #358.\n- Standalone `npm run docs:scripts` behavior remains tracked in #357; this PR only includes generated docs needed for the new helper surface.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/359/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/359/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25300191472,
      "node_id": "ME_lADOSNUxQM8AAAABBpR8J88AAAAF5AJI8A",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25300191472",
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
      "commit_id": "03c39b0f466757b7220836b2d2c417ef9af92406",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/03c39b0f466757b7220836b2d2c417ef9af92406",
      "created_at": "2026-05-08T09:47:33Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/359",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/359/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/359/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/359/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/359",
        "id": 4405361703,
        "node_id": "PR_kwDOSNUxQM7ZekR-",
        "number": 359,
        "title": "fix: stabilize npm script invocation",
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
        "created_at": "2026-05-08T09:35:03Z",
        "updated_at": "2026-05-08T09:47:35Z",
        "closed_at": "2026-05-08T09:47:33Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/359",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/359",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/359.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/359.patch",
          "merged_at": "2026-05-08T09:47:33Z"
        },
        "body": "## Summary\n\n- Adds a shared npm invocation helper that uses the active npm CLI path when scripts run under `npm run`, avoiding the Windows `spawnSync npm.cmd EINVAL` failure seen in #356.\n- Updates `typecheck:sites-tests`, the shared task runner, and script-doc helpers to use the same npm spawning behavior.\n- Adds a focused regression test and generated API docs for the new helper.\n\n## Verification\n\n- `npm ci`\n- `npm run typecheck:sites-tests` from a state where `sites/node_modules/` was absent: passed and auto-installed `sites/` deps.\n- `npm run typecheck:scripts`: passed.\n- `npm run test:scripts -- npm-invocation runner`: passed, 2 files / 6 tests.\n- `npm run check:script-docs`: passed.\n- `npm run verify`: passed, 50 files / 393 tests.\n- `git status --short` after verification: clean.\n\n## Links\n\n- Starts #292\n- Fixes #356\n- Follow-ups from decomposition: #357, #358\n\n## Known Limitations\n\n- `npm run verify` still emits asynchronous warnings after success from the script-doc/product-page path; tracked separately in #358.\n- Standalone `npm run docs:scripts` behavior remains tracked in #357; this PR only includes generated docs needed for the new helper surface.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/359/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/359/timeline",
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
