---
number: 205
kind: pull-request
type: pull-request
type_locked: false
title: "fix(scripts): improve worktree prune guidance"
aliases:
  - "fix(scripts): improve worktree prune guidance"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/205
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-02T13:13:06Z
updated_at: 2026-05-02T13:34:33Z
closed_at: 2026-05-02T13:34:32Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-02T13:34:32Z
merge_commit_sha: 5abe01776b61dc71998b4cca317d8baf87bb6779
base_ref: main
head_ref: fix/doctor-worktree-prune
review_count: 0
review_comments_count: 0
commit_count: 1
changed_files: 5
additions: 63
deletions: 13
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

# fix(scripts): improve worktree prune guidance

Source: https://github.com/Luis85/agentic-workflow/pull/205

## Body

## Summary

- Parse `git worktree list --porcelain` branch metadata so `doctor` can report registered stale worktrees with their branch and merged state.
- Keep unregistered `.worktrees/*` directories visible with explicit unknown branch/merge state wording.
- Add a `git worktree prune` suggested action to the worktree hygiene hint.
- Add the worktree-prune cleanup reminder to the release notes quality gate.

Closes #199.

## Verification

- `npm run test:scripts -- tests/scripts/doctor.test.ts`
- `npm run check:script-docs`
- `npm run verify`

## Known limitations

- Unregistered physical directories cannot expose a branch name through `git worktree list`; doctor reports their branch and merge state as unknown until they are inspected or removed manually.

## Comments
_No comments._

## Issue Events

```json
[
  {
    "id": 25094261032,
    "node_id": "HRDE_lADOSNUxQM8AAAABBGlijc8AAAAF17wJKA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25094261032",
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
    "created_at": "2026-05-02T13:34:33Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/205",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/205/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/205/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/205/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/205",
      "id": 4368982669,
      "node_id": "PR_kwDOSNUxQM7XpIaq",
      "number": 205,
      "title": "fix(scripts): improve worktree prune guidance",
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
      "created_at": "2026-05-02T13:13:06Z",
      "updated_at": "2026-05-02T13:34:33Z",
      "closed_at": "2026-05-02T13:34:32Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/205",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/205",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/205.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/205.patch",
        "merged_at": "2026-05-02T13:34:32Z"
      },
      "body": "## Summary\n\n- Parse `git worktree list --porcelain` branch metadata so `doctor` can report registered stale worktrees with their branch and merged state.\n- Keep unregistered `.worktrees/*` directories visible with explicit unknown branch/merge state wording.\n- Add a `git worktree prune` suggested action to the worktree hygiene hint.\n- Add the worktree-prune cleanup reminder to the release notes quality gate.\n\nCloses #199.\n\n## Verification\n\n- `npm run test:scripts -- tests/scripts/doctor.test.ts`\n- `npm run check:script-docs`\n- `npm run verify`\n\n## Known limitations\n\n- Unregistered physical directories cannot expose a branch name through `git worktree list`; doctor reports their branch and merge state as unknown until they are inspected or removed manually.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/205/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/205/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25094260865,
    "node_id": "CE_lADOSNUxQM8AAAABBGlijc8AAAAF17wIgQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25094260865",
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
    "created_at": "2026-05-02T13:34:32Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/205",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/205/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/205/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/205/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/205",
      "id": 4368982669,
      "node_id": "PR_kwDOSNUxQM7XpIaq",
      "number": 205,
      "title": "fix(scripts): improve worktree prune guidance",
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
      "created_at": "2026-05-02T13:13:06Z",
      "updated_at": "2026-05-02T13:34:33Z",
      "closed_at": "2026-05-02T13:34:32Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/205",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/205",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/205.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/205.patch",
        "merged_at": "2026-05-02T13:34:32Z"
      },
      "body": "## Summary\n\n- Parse `git worktree list --porcelain` branch metadata so `doctor` can report registered stale worktrees with their branch and merged state.\n- Keep unregistered `.worktrees/*` directories visible with explicit unknown branch/merge state wording.\n- Add a `git worktree prune` suggested action to the worktree hygiene hint.\n- Add the worktree-prune cleanup reminder to the release notes quality gate.\n\nCloses #199.\n\n## Verification\n\n- `npm run test:scripts -- tests/scripts/doctor.test.ts`\n- `npm run check:script-docs`\n- `npm run verify`\n\n## Known limitations\n\n- Unregistered physical directories cannot expose a branch name through `git worktree list`; doctor reports their branch and merge state as unknown until they are inspected or removed manually.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/205/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/205/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25094260857,
    "node_id": "ME_lADOSNUxQM8AAAABBGlijc8AAAAF17wIeQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25094260857",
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
    "commit_id": "5abe01776b61dc71998b4cca317d8baf87bb6779",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/5abe01776b61dc71998b4cca317d8baf87bb6779",
    "created_at": "2026-05-02T13:34:32Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/205",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/205/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/205/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/205/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/205",
      "id": 4368982669,
      "node_id": "PR_kwDOSNUxQM7XpIaq",
      "number": 205,
      "title": "fix(scripts): improve worktree prune guidance",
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
      "created_at": "2026-05-02T13:13:06Z",
      "updated_at": "2026-05-02T13:34:33Z",
      "closed_at": "2026-05-02T13:34:32Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/205",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/205",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/205.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/205.patch",
        "merged_at": "2026-05-02T13:34:32Z"
      },
      "body": "## Summary\n\n- Parse `git worktree list --porcelain` branch metadata so `doctor` can report registered stale worktrees with their branch and merged state.\n- Keep unregistered `.worktrees/*` directories visible with explicit unknown branch/merge state wording.\n- Add a `git worktree prune` suggested action to the worktree hygiene hint.\n- Add the worktree-prune cleanup reminder to the release notes quality gate.\n\nCloses #199.\n\n## Verification\n\n- `npm run test:scripts -- tests/scripts/doctor.test.ts`\n- `npm run check:script-docs`\n- `npm run verify`\n\n## Known limitations\n\n- Unregistered physical directories cannot expose a branch name through `git worktree list`; doctor reports their branch and merge state as unknown until they are inspected or removed manually.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/205/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/205/timeline",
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
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/205",
    "id": 3617883818,
    "node_id": "PR_kwDOSNUxQM7XpIaq",
    "html_url": "https://github.com/Luis85/agentic-workflow/pull/205",
    "diff_url": "https://github.com/Luis85/agentic-workflow/pull/205.diff",
    "patch_url": "https://github.com/Luis85/agentic-workflow/pull/205.patch",
    "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/205",
    "number": 205,
    "state": "closed",
    "locked": false,
    "title": "fix(scripts): improve worktree prune guidance",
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
    "body": "## Summary\n\n- Parse `git worktree list --porcelain` branch metadata so `doctor` can report registered stale worktrees with their branch and merged state.\n- Keep unregistered `.worktrees/*` directories visible with explicit unknown branch/merge state wording.\n- Add a `git worktree prune` suggested action to the worktree hygiene hint.\n- Add the worktree-prune cleanup reminder to the release notes quality gate.\n\nCloses #199.\n\n## Verification\n\n- `npm run test:scripts -- tests/scripts/doctor.test.ts`\n- `npm run check:script-docs`\n- `npm run verify`\n\n## Known limitations\n\n- Unregistered physical directories cannot expose a branch name through `git worktree list`; doctor reports their branch and merge state as unknown until they are inspected or removed manually.",
    "created_at": "2026-05-02T13:13:06Z",
    "updated_at": "2026-05-02T13:34:33Z",
    "closed_at": "2026-05-02T13:34:32Z",
    "merged_at": "2026-05-02T13:34:32Z",
    "merge_commit_sha": "5abe01776b61dc71998b4cca317d8baf87bb6779",
    "assignees": [],
    "requested_reviewers": [],
    "requested_teams": [],
    "labels": [],
    "milestone": null,
    "draft": false,
    "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/205/commits",
    "review_comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/205/comments",
    "review_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/205/comments",
    "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/ef3109beefc09346b896bccc48a518f96c96f25e",
    "head": {
      "label": "Luis85:fix/doctor-worktree-prune",
      "ref": "fix/doctor-worktree-prune",
      "sha": "ef3109beefc09346b896bccc48a518f96c96f25e",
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
      "sha": "84a3d78d8733816b33e5eca14810436f1fe45ffd",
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
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/205"
      },
      "html": {
        "href": "https://github.com/Luis85/agentic-workflow/pull/205"
      },
      "issue": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/205"
      },
      "comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/205/comments"
      },
      "review_comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/205/comments"
      },
      "review_comment": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}"
      },
      "commits": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/205/commits"
      },
      "statuses": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/ef3109beefc09346b896bccc48a518f96c96f25e"
      }
    },
    "author_association": "OWNER",
    "auto_merge": null,
    "assignee": null,
    "active_lock_reason": null,
    "commits": 1,
    "changed_files": 5,
    "additions": 63,
    "deletions": 13
  },
  "comments": [],
  "events": [
    {
      "id": 25094261032,
      "node_id": "HRDE_lADOSNUxQM8AAAABBGlijc8AAAAF17wJKA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25094261032",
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
      "created_at": "2026-05-02T13:34:33Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/205",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/205/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/205/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/205/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/205",
        "id": 4368982669,
        "node_id": "PR_kwDOSNUxQM7XpIaq",
        "number": 205,
        "title": "fix(scripts): improve worktree prune guidance",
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
        "created_at": "2026-05-02T13:13:06Z",
        "updated_at": "2026-05-02T13:34:33Z",
        "closed_at": "2026-05-02T13:34:32Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/205",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/205",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/205.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/205.patch",
          "merged_at": "2026-05-02T13:34:32Z"
        },
        "body": "## Summary\n\n- Parse `git worktree list --porcelain` branch metadata so `doctor` can report registered stale worktrees with their branch and merged state.\n- Keep unregistered `.worktrees/*` directories visible with explicit unknown branch/merge state wording.\n- Add a `git worktree prune` suggested action to the worktree hygiene hint.\n- Add the worktree-prune cleanup reminder to the release notes quality gate.\n\nCloses #199.\n\n## Verification\n\n- `npm run test:scripts -- tests/scripts/doctor.test.ts`\n- `npm run check:script-docs`\n- `npm run verify`\n\n## Known limitations\n\n- Unregistered physical directories cannot expose a branch name through `git worktree list`; doctor reports their branch and merge state as unknown until they are inspected or removed manually.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/205/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/205/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25094260865,
      "node_id": "CE_lADOSNUxQM8AAAABBGlijc8AAAAF17wIgQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25094260865",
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
      "created_at": "2026-05-02T13:34:32Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/205",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/205/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/205/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/205/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/205",
        "id": 4368982669,
        "node_id": "PR_kwDOSNUxQM7XpIaq",
        "number": 205,
        "title": "fix(scripts): improve worktree prune guidance",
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
        "created_at": "2026-05-02T13:13:06Z",
        "updated_at": "2026-05-02T13:34:33Z",
        "closed_at": "2026-05-02T13:34:32Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/205",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/205",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/205.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/205.patch",
          "merged_at": "2026-05-02T13:34:32Z"
        },
        "body": "## Summary\n\n- Parse `git worktree list --porcelain` branch metadata so `doctor` can report registered stale worktrees with their branch and merged state.\n- Keep unregistered `.worktrees/*` directories visible with explicit unknown branch/merge state wording.\n- Add a `git worktree prune` suggested action to the worktree hygiene hint.\n- Add the worktree-prune cleanup reminder to the release notes quality gate.\n\nCloses #199.\n\n## Verification\n\n- `npm run test:scripts -- tests/scripts/doctor.test.ts`\n- `npm run check:script-docs`\n- `npm run verify`\n\n## Known limitations\n\n- Unregistered physical directories cannot expose a branch name through `git worktree list`; doctor reports their branch and merge state as unknown until they are inspected or removed manually.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/205/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/205/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25094260857,
      "node_id": "ME_lADOSNUxQM8AAAABBGlijc8AAAAF17wIeQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25094260857",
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
      "commit_id": "5abe01776b61dc71998b4cca317d8baf87bb6779",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/5abe01776b61dc71998b4cca317d8baf87bb6779",
      "created_at": "2026-05-02T13:34:32Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/205",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/205/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/205/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/205/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/205",
        "id": 4368982669,
        "node_id": "PR_kwDOSNUxQM7XpIaq",
        "number": 205,
        "title": "fix(scripts): improve worktree prune guidance",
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
        "created_at": "2026-05-02T13:13:06Z",
        "updated_at": "2026-05-02T13:34:33Z",
        "closed_at": "2026-05-02T13:34:32Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/205",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/205",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/205.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/205.patch",
          "merged_at": "2026-05-02T13:34:32Z"
        },
        "body": "## Summary\n\n- Parse `git worktree list --porcelain` branch metadata so `doctor` can report registered stale worktrees with their branch and merged state.\n- Keep unregistered `.worktrees/*` directories visible with explicit unknown branch/merge state wording.\n- Add a `git worktree prune` suggested action to the worktree hygiene hint.\n- Add the worktree-prune cleanup reminder to the release notes quality gate.\n\nCloses #199.\n\n## Verification\n\n- `npm run test:scripts -- tests/scripts/doctor.test.ts`\n- `npm run check:script-docs`\n- `npm run verify`\n\n## Known limitations\n\n- Unregistered physical directories cannot expose a branch name through `git worktree list`; doctor reports their branch and merge state as unknown until they are inspected or removed manually.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/205/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/205/timeline",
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
