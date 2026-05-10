---
number: 58
kind: pull-request
type: pull-request
type_locked: false
title: Plan v0.5 release workflow
aliases:
  - Plan v0.5 release workflow
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/58
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-04-28T21:40:50Z
updated_at: 2026-04-28T21:53:07Z
closed_at: 2026-04-28T21:53:05Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-04-28T21:53:05Z
merge_commit_sha: 17e6bf1b861f03631810d33c70131c546fdbdd3d
base_ref: main
head_ref: plan/v0-5
review_count: 0
review_comments_count: 0
commit_count: 1
changed_files: 8
additions: 564
deletions: 0
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

# Plan v0.5 release workflow

Source: https://github.com/Luis85/agentic-workflow/pull/58

## Body

## Summary
- Add a canonical v0.5 planning spec under `specs/version-0-5-plan/` through Stage 6 tasks.
- Scope v0.5 around release branching strategy, GitHub Releases, GitHub Packages, package contract, and release operator workflow.
- Link the README roadmap v0.5 row to the new task plan.

## Verification
- `npm run check:specs`
- `npm run check:traceability`
- `npm run check:links`
- `npm run verify`

## Notes
- This is a planning PR only. Implementation remains pending in `workflow-state.md`.
- Open clarifications remain on Shape A vs Shape B, first GitHub Package type/name/scope/visibility/contents, and whether the first publish should be draft/pre-release only.
- Research cites current GitHub docs for Releases, generated release notes, and publishing packages from GitHub Actions.

## Comments
_No comments._

## Issue Events

```json
[
  {
    "id": 24966975765,
    "node_id": "HRDE_lADOSNUxQM8AAAABAxDsls8AAAAF0CXRFQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24966975765",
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
    "created_at": "2026-04-28T21:53:07Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/58",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/58/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/58/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/58/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/58",
      "id": 4346408086,
      "node_id": "PR_kwDOSNUxQM7Wf-xV",
      "number": 58,
      "title": "Plan v0.5 release workflow",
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
      "created_at": "2026-04-28T21:40:50Z",
      "updated_at": "2026-04-28T21:53:07Z",
      "closed_at": "2026-04-28T21:53:05Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/58",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/58",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/58.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/58.patch",
        "merged_at": "2026-04-28T21:53:05Z"
      },
      "body": "## Summary\n- Add a canonical v0.5 planning spec under `specs/version-0-5-plan/` through Stage 6 tasks.\n- Scope v0.5 around release branching strategy, GitHub Releases, GitHub Packages, package contract, and release operator workflow.\n- Link the README roadmap v0.5 row to the new task plan.\n\n## Verification\n- `npm run check:specs`\n- `npm run check:traceability`\n- `npm run check:links`\n- `npm run verify`\n\n## Notes\n- This is a planning PR only. Implementation remains pending in `workflow-state.md`.\n- Open clarifications remain on Shape A vs Shape B, first GitHub Package type/name/scope/visibility/contents, and whether the first publish should be draft/pre-release only.\n- Research cites current GitHub docs for Releases, generated release notes, and publishing packages from GitHub Actions.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/58/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/58/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 24966974482,
    "node_id": "CE_lADOSNUxQM8AAAABAxDsls8AAAAF0CXMEg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24966974482",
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
    "created_at": "2026-04-28T21:53:05Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/58",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/58/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/58/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/58/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/58",
      "id": 4346408086,
      "node_id": "PR_kwDOSNUxQM7Wf-xV",
      "number": 58,
      "title": "Plan v0.5 release workflow",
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
      "created_at": "2026-04-28T21:40:50Z",
      "updated_at": "2026-04-28T21:53:07Z",
      "closed_at": "2026-04-28T21:53:05Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/58",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/58",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/58.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/58.patch",
        "merged_at": "2026-04-28T21:53:05Z"
      },
      "body": "## Summary\n- Add a canonical v0.5 planning spec under `specs/version-0-5-plan/` through Stage 6 tasks.\n- Scope v0.5 around release branching strategy, GitHub Releases, GitHub Packages, package contract, and release operator workflow.\n- Link the README roadmap v0.5 row to the new task plan.\n\n## Verification\n- `npm run check:specs`\n- `npm run check:traceability`\n- `npm run check:links`\n- `npm run verify`\n\n## Notes\n- This is a planning PR only. Implementation remains pending in `workflow-state.md`.\n- Open clarifications remain on Shape A vs Shape B, first GitHub Package type/name/scope/visibility/contents, and whether the first publish should be draft/pre-release only.\n- Research cites current GitHub docs for Releases, generated release notes, and publishing packages from GitHub Actions.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/58/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/58/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 24966974432,
    "node_id": "ME_lADOSNUxQM8AAAABAxDsls8AAAAF0CXL4A",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24966974432",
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
    "commit_id": "17e6bf1b861f03631810d33c70131c546fdbdd3d",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/17e6bf1b861f03631810d33c70131c546fdbdd3d",
    "created_at": "2026-04-28T21:53:05Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/58",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/58/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/58/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/58/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/58",
      "id": 4346408086,
      "node_id": "PR_kwDOSNUxQM7Wf-xV",
      "number": 58,
      "title": "Plan v0.5 release workflow",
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
      "created_at": "2026-04-28T21:40:50Z",
      "updated_at": "2026-04-28T21:53:07Z",
      "closed_at": "2026-04-28T21:53:05Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/58",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/58",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/58.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/58.patch",
        "merged_at": "2026-04-28T21:53:05Z"
      },
      "body": "## Summary\n- Add a canonical v0.5 planning spec under `specs/version-0-5-plan/` through Stage 6 tasks.\n- Scope v0.5 around release branching strategy, GitHub Releases, GitHub Packages, package contract, and release operator workflow.\n- Link the README roadmap v0.5 row to the new task plan.\n\n## Verification\n- `npm run check:specs`\n- `npm run check:traceability`\n- `npm run check:links`\n- `npm run verify`\n\n## Notes\n- This is a planning PR only. Implementation remains pending in `workflow-state.md`.\n- Open clarifications remain on Shape A vs Shape B, first GitHub Package type/name/scope/visibility/contents, and whether the first publish should be draft/pre-release only.\n- Research cites current GitHub docs for Releases, generated release notes, and publishing packages from GitHub Actions.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/58/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/58/timeline",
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
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/58",
    "id": 3598707797,
    "node_id": "PR_kwDOSNUxQM7Wf-xV",
    "html_url": "https://github.com/Luis85/agentic-workflow/pull/58",
    "diff_url": "https://github.com/Luis85/agentic-workflow/pull/58.diff",
    "patch_url": "https://github.com/Luis85/agentic-workflow/pull/58.patch",
    "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/58",
    "number": 58,
    "state": "closed",
    "locked": false,
    "title": "Plan v0.5 release workflow",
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
    "body": "## Summary\n- Add a canonical v0.5 planning spec under `specs/version-0-5-plan/` through Stage 6 tasks.\n- Scope v0.5 around release branching strategy, GitHub Releases, GitHub Packages, package contract, and release operator workflow.\n- Link the README roadmap v0.5 row to the new task plan.\n\n## Verification\n- `npm run check:specs`\n- `npm run check:traceability`\n- `npm run check:links`\n- `npm run verify`\n\n## Notes\n- This is a planning PR only. Implementation remains pending in `workflow-state.md`.\n- Open clarifications remain on Shape A vs Shape B, first GitHub Package type/name/scope/visibility/contents, and whether the first publish should be draft/pre-release only.\n- Research cites current GitHub docs for Releases, generated release notes, and publishing packages from GitHub Actions.",
    "created_at": "2026-04-28T21:40:50Z",
    "updated_at": "2026-04-28T21:53:07Z",
    "closed_at": "2026-04-28T21:53:05Z",
    "merged_at": "2026-04-28T21:53:05Z",
    "merge_commit_sha": "17e6bf1b861f03631810d33c70131c546fdbdd3d",
    "assignees": [],
    "requested_reviewers": [],
    "requested_teams": [],
    "labels": [],
    "milestone": null,
    "draft": false,
    "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/58/commits",
    "review_comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/58/comments",
    "review_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/58/comments",
    "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/e50f8fa4da0a3fc9add005fac1d520cd5ce45a15",
    "head": {
      "label": "Luis85:plan/v0-5",
      "ref": "plan/v0-5",
      "sha": "e50f8fa4da0a3fc9add005fac1d520cd5ce45a15",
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
      "sha": "03e09470e5cc7601914b8e296ac212325d212052",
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
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/58"
      },
      "html": {
        "href": "https://github.com/Luis85/agentic-workflow/pull/58"
      },
      "issue": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/58"
      },
      "comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/58/comments"
      },
      "review_comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/58/comments"
      },
      "review_comment": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}"
      },
      "commits": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/58/commits"
      },
      "statuses": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/e50f8fa4da0a3fc9add005fac1d520cd5ce45a15"
      }
    },
    "author_association": "OWNER",
    "auto_merge": null,
    "assignee": null,
    "active_lock_reason": null,
    "commits": 1,
    "changed_files": 8,
    "additions": 564,
    "deletions": 0
  },
  "comments": [],
  "events": [
    {
      "id": 24966975765,
      "node_id": "HRDE_lADOSNUxQM8AAAABAxDsls8AAAAF0CXRFQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24966975765",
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
      "created_at": "2026-04-28T21:53:07Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/58",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/58/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/58/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/58/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/58",
        "id": 4346408086,
        "node_id": "PR_kwDOSNUxQM7Wf-xV",
        "number": 58,
        "title": "Plan v0.5 release workflow",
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
        "created_at": "2026-04-28T21:40:50Z",
        "updated_at": "2026-04-28T21:53:07Z",
        "closed_at": "2026-04-28T21:53:05Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/58",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/58",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/58.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/58.patch",
          "merged_at": "2026-04-28T21:53:05Z"
        },
        "body": "## Summary\n- Add a canonical v0.5 planning spec under `specs/version-0-5-plan/` through Stage 6 tasks.\n- Scope v0.5 around release branching strategy, GitHub Releases, GitHub Packages, package contract, and release operator workflow.\n- Link the README roadmap v0.5 row to the new task plan.\n\n## Verification\n- `npm run check:specs`\n- `npm run check:traceability`\n- `npm run check:links`\n- `npm run verify`\n\n## Notes\n- This is a planning PR only. Implementation remains pending in `workflow-state.md`.\n- Open clarifications remain on Shape A vs Shape B, first GitHub Package type/name/scope/visibility/contents, and whether the first publish should be draft/pre-release only.\n- Research cites current GitHub docs for Releases, generated release notes, and publishing packages from GitHub Actions.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/58/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/58/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 24966974482,
      "node_id": "CE_lADOSNUxQM8AAAABAxDsls8AAAAF0CXMEg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24966974482",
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
      "created_at": "2026-04-28T21:53:05Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/58",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/58/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/58/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/58/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/58",
        "id": 4346408086,
        "node_id": "PR_kwDOSNUxQM7Wf-xV",
        "number": 58,
        "title": "Plan v0.5 release workflow",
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
        "created_at": "2026-04-28T21:40:50Z",
        "updated_at": "2026-04-28T21:53:07Z",
        "closed_at": "2026-04-28T21:53:05Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/58",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/58",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/58.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/58.patch",
          "merged_at": "2026-04-28T21:53:05Z"
        },
        "body": "## Summary\n- Add a canonical v0.5 planning spec under `specs/version-0-5-plan/` through Stage 6 tasks.\n- Scope v0.5 around release branching strategy, GitHub Releases, GitHub Packages, package contract, and release operator workflow.\n- Link the README roadmap v0.5 row to the new task plan.\n\n## Verification\n- `npm run check:specs`\n- `npm run check:traceability`\n- `npm run check:links`\n- `npm run verify`\n\n## Notes\n- This is a planning PR only. Implementation remains pending in `workflow-state.md`.\n- Open clarifications remain on Shape A vs Shape B, first GitHub Package type/name/scope/visibility/contents, and whether the first publish should be draft/pre-release only.\n- Research cites current GitHub docs for Releases, generated release notes, and publishing packages from GitHub Actions.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/58/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/58/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 24966974432,
      "node_id": "ME_lADOSNUxQM8AAAABAxDsls8AAAAF0CXL4A",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24966974432",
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
      "commit_id": "17e6bf1b861f03631810d33c70131c546fdbdd3d",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/17e6bf1b861f03631810d33c70131c546fdbdd3d",
      "created_at": "2026-04-28T21:53:05Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/58",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/58/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/58/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/58/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/58",
        "id": 4346408086,
        "node_id": "PR_kwDOSNUxQM7Wf-xV",
        "number": 58,
        "title": "Plan v0.5 release workflow",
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
        "created_at": "2026-04-28T21:40:50Z",
        "updated_at": "2026-04-28T21:53:07Z",
        "closed_at": "2026-04-28T21:53:05Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/58",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/58",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/58.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/58.patch",
          "merged_at": "2026-04-28T21:53:05Z"
        },
        "body": "## Summary\n- Add a canonical v0.5 planning spec under `specs/version-0-5-plan/` through Stage 6 tasks.\n- Scope v0.5 around release branching strategy, GitHub Releases, GitHub Packages, package contract, and release operator workflow.\n- Link the README roadmap v0.5 row to the new task plan.\n\n## Verification\n- `npm run check:specs`\n- `npm run check:traceability`\n- `npm run check:links`\n- `npm run verify`\n\n## Notes\n- This is a planning PR only. Implementation remains pending in `workflow-state.md`.\n- Open clarifications remain on Shape A vs Shape B, first GitHub Package type/name/scope/visibility/contents, and whether the first publish should be draft/pre-release only.\n- Research cites current GitHub docs for Releases, generated release notes, and publishing packages from GitHub Actions.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/58/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/58/timeline",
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
