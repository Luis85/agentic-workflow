---
number: 97
kind: pull-request
type: pull-request
type_locked: false
title: "docs(v06): plan productization and trust release"
aliases:
  - "docs(v06): plan productization and trust release"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/97
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-01T09:16:23Z
updated_at: 2026-05-01T09:23:03Z
closed_at: 2026-05-01T09:23:01Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-01T09:23:01Z
merge_commit_sha: e9f347e7a1bff1567762011f54cbd11fa80a97e6
base_ref: main
head_ref: docs/v0-6-productization-spec
review_count: 0
review_comments_count: 0
commit_count: 1
changed_files: 8
additions: 665
deletions: 0
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

# docs(v06): plan productization and trust release

Source: https://github.com/Luis85/agentic-workflow/pull/97

## Body

## Summary

- Adds the v0.6 lifecycle planning artifacts through Stage 6 under `specs/version-0-6-plan/`.
- Frames v0.6 as the productization and trust release: steering profile, golden-path proof, cross-tool adapters, opt-in hooks, agentic security review, adoption profiles, evidence-first public positioning, and ISO 9001:2026 watch item.
- Adds the v0.6 row to the README roadmap.

## Linked issue

- Updates #91 from placeholder scope to concrete v0.6 planning scope.

## Verification

- `npm run check:specs`
- `npm run check:traceability`
- `npm run check:frontmatter`
- `npm run check:links`
- `npm run quality:metrics -- --feature version-0-6-plan`
- `npm run verify`

## Notes

- `npm run verify` initially failed in the fresh worktree because `typedoc` was not installed there; `npm ci` fixed the worktree dependencies and the full verify gate then passed.
- v0.6 remains an active implementation-stage plan with three open clarifications recorded in `workflow-state.md`.

## Comments
_No comments._

## Issue Events

```json
[
  {
    "id": 25066539133,
    "node_id": "HRDE_lADOSNUxQM8AAAABBBjlJM8AAAAF1hUIfQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25066539133",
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
    "created_at": "2026-05-01T09:23:03Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/97",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/97/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/97/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/97/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/97",
      "id": 4363707684,
      "node_id": "PR_kwDOSNUxQM7XYlLc",
      "number": 97,
      "title": "docs(v06): plan productization and trust release",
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
      "created_at": "2026-05-01T09:16:23Z",
      "updated_at": "2026-05-01T09:23:03Z",
      "closed_at": "2026-05-01T09:23:01Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/97",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/97",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/97.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/97.patch",
        "merged_at": "2026-05-01T09:23:01Z"
      },
      "body": "## Summary\n\n- Adds the v0.6 lifecycle planning artifacts through Stage 6 under `specs/version-0-6-plan/`.\n- Frames v0.6 as the productization and trust release: steering profile, golden-path proof, cross-tool adapters, opt-in hooks, agentic security review, adoption profiles, evidence-first public positioning, and ISO 9001:2026 watch item.\n- Adds the v0.6 row to the README roadmap.\n\n## Linked issue\n\n- Updates #91 from placeholder scope to concrete v0.6 planning scope.\n\n## Verification\n\n- `npm run check:specs`\n- `npm run check:traceability`\n- `npm run check:frontmatter`\n- `npm run check:links`\n- `npm run quality:metrics -- --feature version-0-6-plan`\n- `npm run verify`\n\n## Notes\n\n- `npm run verify` initially failed in the fresh worktree because `typedoc` was not installed there; `npm ci` fixed the worktree dependencies and the full verify gate then passed.\n- v0.6 remains an active implementation-stage plan with three open clarifications recorded in `workflow-state.md`.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/97/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/97/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25066538617,
    "node_id": "CE_lADOSNUxQM8AAAABBBjlJM8AAAAF1hUGeQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25066538617",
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
    "created_at": "2026-05-01T09:23:01Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/97",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/97/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/97/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/97/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/97",
      "id": 4363707684,
      "node_id": "PR_kwDOSNUxQM7XYlLc",
      "number": 97,
      "title": "docs(v06): plan productization and trust release",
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
      "created_at": "2026-05-01T09:16:23Z",
      "updated_at": "2026-05-01T09:23:03Z",
      "closed_at": "2026-05-01T09:23:01Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/97",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/97",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/97.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/97.patch",
        "merged_at": "2026-05-01T09:23:01Z"
      },
      "body": "## Summary\n\n- Adds the v0.6 lifecycle planning artifacts through Stage 6 under `specs/version-0-6-plan/`.\n- Frames v0.6 as the productization and trust release: steering profile, golden-path proof, cross-tool adapters, opt-in hooks, agentic security review, adoption profiles, evidence-first public positioning, and ISO 9001:2026 watch item.\n- Adds the v0.6 row to the README roadmap.\n\n## Linked issue\n\n- Updates #91 from placeholder scope to concrete v0.6 planning scope.\n\n## Verification\n\n- `npm run check:specs`\n- `npm run check:traceability`\n- `npm run check:frontmatter`\n- `npm run check:links`\n- `npm run quality:metrics -- --feature version-0-6-plan`\n- `npm run verify`\n\n## Notes\n\n- `npm run verify` initially failed in the fresh worktree because `typedoc` was not installed there; `npm ci` fixed the worktree dependencies and the full verify gate then passed.\n- v0.6 remains an active implementation-stage plan with three open clarifications recorded in `workflow-state.md`.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/97/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/97/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25066538602,
    "node_id": "ME_lADOSNUxQM8AAAABBBjlJM8AAAAF1hUGag",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25066538602",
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
    "commit_id": "e9f347e7a1bff1567762011f54cbd11fa80a97e6",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/e9f347e7a1bff1567762011f54cbd11fa80a97e6",
    "created_at": "2026-05-01T09:23:01Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/97",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/97/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/97/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/97/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/97",
      "id": 4363707684,
      "node_id": "PR_kwDOSNUxQM7XYlLc",
      "number": 97,
      "title": "docs(v06): plan productization and trust release",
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
      "created_at": "2026-05-01T09:16:23Z",
      "updated_at": "2026-05-01T09:23:03Z",
      "closed_at": "2026-05-01T09:23:01Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/97",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/97",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/97.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/97.patch",
        "merged_at": "2026-05-01T09:23:01Z"
      },
      "body": "## Summary\n\n- Adds the v0.6 lifecycle planning artifacts through Stage 6 under `specs/version-0-6-plan/`.\n- Frames v0.6 as the productization and trust release: steering profile, golden-path proof, cross-tool adapters, opt-in hooks, agentic security review, adoption profiles, evidence-first public positioning, and ISO 9001:2026 watch item.\n- Adds the v0.6 row to the README roadmap.\n\n## Linked issue\n\n- Updates #91 from placeholder scope to concrete v0.6 planning scope.\n\n## Verification\n\n- `npm run check:specs`\n- `npm run check:traceability`\n- `npm run check:frontmatter`\n- `npm run check:links`\n- `npm run quality:metrics -- --feature version-0-6-plan`\n- `npm run verify`\n\n## Notes\n\n- `npm run verify` initially failed in the fresh worktree because `typedoc` was not installed there; `npm ci` fixed the worktree dependencies and the full verify gate then passed.\n- v0.6 remains an active implementation-stage plan with three open clarifications recorded in `workflow-state.md`.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/97/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/97/timeline",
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
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/97",
    "id": 3613545180,
    "node_id": "PR_kwDOSNUxQM7XYlLc",
    "html_url": "https://github.com/Luis85/agentic-workflow/pull/97",
    "diff_url": "https://github.com/Luis85/agentic-workflow/pull/97.diff",
    "patch_url": "https://github.com/Luis85/agentic-workflow/pull/97.patch",
    "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/97",
    "number": 97,
    "state": "closed",
    "locked": false,
    "title": "docs(v06): plan productization and trust release",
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
    "body": "## Summary\n\n- Adds the v0.6 lifecycle planning artifacts through Stage 6 under `specs/version-0-6-plan/`.\n- Frames v0.6 as the productization and trust release: steering profile, golden-path proof, cross-tool adapters, opt-in hooks, agentic security review, adoption profiles, evidence-first public positioning, and ISO 9001:2026 watch item.\n- Adds the v0.6 row to the README roadmap.\n\n## Linked issue\n\n- Updates #91 from placeholder scope to concrete v0.6 planning scope.\n\n## Verification\n\n- `npm run check:specs`\n- `npm run check:traceability`\n- `npm run check:frontmatter`\n- `npm run check:links`\n- `npm run quality:metrics -- --feature version-0-6-plan`\n- `npm run verify`\n\n## Notes\n\n- `npm run verify` initially failed in the fresh worktree because `typedoc` was not installed there; `npm ci` fixed the worktree dependencies and the full verify gate then passed.\n- v0.6 remains an active implementation-stage plan with three open clarifications recorded in `workflow-state.md`.",
    "created_at": "2026-05-01T09:16:23Z",
    "updated_at": "2026-05-01T09:23:03Z",
    "closed_at": "2026-05-01T09:23:01Z",
    "merged_at": "2026-05-01T09:23:01Z",
    "merge_commit_sha": "e9f347e7a1bff1567762011f54cbd11fa80a97e6",
    "assignees": [],
    "requested_reviewers": [],
    "requested_teams": [],
    "labels": [],
    "milestone": null,
    "draft": false,
    "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/97/commits",
    "review_comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/97/comments",
    "review_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/97/comments",
    "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/1db440f5f0a4d22deb4c3d355b902b625db301ee",
    "head": {
      "label": "Luis85:docs/v0-6-productization-spec",
      "ref": "docs/v0-6-productization-spec",
      "sha": "1db440f5f0a4d22deb4c3d355b902b625db301ee",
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
      "sha": "7b595ebe7854cc857958b8013bc2356fee083109",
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
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/97"
      },
      "html": {
        "href": "https://github.com/Luis85/agentic-workflow/pull/97"
      },
      "issue": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/97"
      },
      "comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/97/comments"
      },
      "review_comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/97/comments"
      },
      "review_comment": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}"
      },
      "commits": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/97/commits"
      },
      "statuses": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/1db440f5f0a4d22deb4c3d355b902b625db301ee"
      }
    },
    "author_association": "OWNER",
    "auto_merge": null,
    "assignee": null,
    "active_lock_reason": null,
    "commits": 1,
    "changed_files": 8,
    "additions": 665,
    "deletions": 0
  },
  "comments": [],
  "events": [
    {
      "id": 25066539133,
      "node_id": "HRDE_lADOSNUxQM8AAAABBBjlJM8AAAAF1hUIfQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25066539133",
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
      "created_at": "2026-05-01T09:23:03Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/97",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/97/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/97/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/97/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/97",
        "id": 4363707684,
        "node_id": "PR_kwDOSNUxQM7XYlLc",
        "number": 97,
        "title": "docs(v06): plan productization and trust release",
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
        "created_at": "2026-05-01T09:16:23Z",
        "updated_at": "2026-05-01T09:23:03Z",
        "closed_at": "2026-05-01T09:23:01Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/97",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/97",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/97.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/97.patch",
          "merged_at": "2026-05-01T09:23:01Z"
        },
        "body": "## Summary\n\n- Adds the v0.6 lifecycle planning artifacts through Stage 6 under `specs/version-0-6-plan/`.\n- Frames v0.6 as the productization and trust release: steering profile, golden-path proof, cross-tool adapters, opt-in hooks, agentic security review, adoption profiles, evidence-first public positioning, and ISO 9001:2026 watch item.\n- Adds the v0.6 row to the README roadmap.\n\n## Linked issue\n\n- Updates #91 from placeholder scope to concrete v0.6 planning scope.\n\n## Verification\n\n- `npm run check:specs`\n- `npm run check:traceability`\n- `npm run check:frontmatter`\n- `npm run check:links`\n- `npm run quality:metrics -- --feature version-0-6-plan`\n- `npm run verify`\n\n## Notes\n\n- `npm run verify` initially failed in the fresh worktree because `typedoc` was not installed there; `npm ci` fixed the worktree dependencies and the full verify gate then passed.\n- v0.6 remains an active implementation-stage plan with three open clarifications recorded in `workflow-state.md`.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/97/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/97/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25066538617,
      "node_id": "CE_lADOSNUxQM8AAAABBBjlJM8AAAAF1hUGeQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25066538617",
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
      "created_at": "2026-05-01T09:23:01Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/97",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/97/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/97/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/97/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/97",
        "id": 4363707684,
        "node_id": "PR_kwDOSNUxQM7XYlLc",
        "number": 97,
        "title": "docs(v06): plan productization and trust release",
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
        "created_at": "2026-05-01T09:16:23Z",
        "updated_at": "2026-05-01T09:23:03Z",
        "closed_at": "2026-05-01T09:23:01Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/97",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/97",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/97.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/97.patch",
          "merged_at": "2026-05-01T09:23:01Z"
        },
        "body": "## Summary\n\n- Adds the v0.6 lifecycle planning artifacts through Stage 6 under `specs/version-0-6-plan/`.\n- Frames v0.6 as the productization and trust release: steering profile, golden-path proof, cross-tool adapters, opt-in hooks, agentic security review, adoption profiles, evidence-first public positioning, and ISO 9001:2026 watch item.\n- Adds the v0.6 row to the README roadmap.\n\n## Linked issue\n\n- Updates #91 from placeholder scope to concrete v0.6 planning scope.\n\n## Verification\n\n- `npm run check:specs`\n- `npm run check:traceability`\n- `npm run check:frontmatter`\n- `npm run check:links`\n- `npm run quality:metrics -- --feature version-0-6-plan`\n- `npm run verify`\n\n## Notes\n\n- `npm run verify` initially failed in the fresh worktree because `typedoc` was not installed there; `npm ci` fixed the worktree dependencies and the full verify gate then passed.\n- v0.6 remains an active implementation-stage plan with three open clarifications recorded in `workflow-state.md`.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/97/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/97/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25066538602,
      "node_id": "ME_lADOSNUxQM8AAAABBBjlJM8AAAAF1hUGag",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25066538602",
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
      "commit_id": "e9f347e7a1bff1567762011f54cbd11fa80a97e6",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/e9f347e7a1bff1567762011f54cbd11fa80a97e6",
      "created_at": "2026-05-01T09:23:01Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/97",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/97/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/97/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/97/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/97",
        "id": 4363707684,
        "node_id": "PR_kwDOSNUxQM7XYlLc",
        "number": 97,
        "title": "docs(v06): plan productization and trust release",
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
        "created_at": "2026-05-01T09:16:23Z",
        "updated_at": "2026-05-01T09:23:03Z",
        "closed_at": "2026-05-01T09:23:01Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/97",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/97",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/97.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/97.patch",
          "merged_at": "2026-05-01T09:23:01Z"
        },
        "body": "## Summary\n\n- Adds the v0.6 lifecycle planning artifacts through Stage 6 under `specs/version-0-6-plan/`.\n- Frames v0.6 as the productization and trust release: steering profile, golden-path proof, cross-tool adapters, opt-in hooks, agentic security review, adoption profiles, evidence-first public positioning, and ISO 9001:2026 watch item.\n- Adds the v0.6 row to the README roadmap.\n\n## Linked issue\n\n- Updates #91 from placeholder scope to concrete v0.6 planning scope.\n\n## Verification\n\n- `npm run check:specs`\n- `npm run check:traceability`\n- `npm run check:frontmatter`\n- `npm run check:links`\n- `npm run quality:metrics -- --feature version-0-6-plan`\n- `npm run verify`\n\n## Notes\n\n- `npm run verify` initially failed in the fresh worktree because `typedoc` was not installed there; `npm ci` fixed the worktree dependencies and the full verify gate then passed.\n- v0.6 remains an active implementation-stage plan with three open clarifications recorded in `workflow-state.md`.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/97/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/97/timeline",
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
