---
number: 203
kind: pull-request
type: pull-request
type_locked: false
title: "fix(scripts): reject future frontmatter dates"
aliases:
  - "fix(scripts): reject future frontmatter dates"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/203
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-02T13:09:01Z
updated_at: 2026-05-02T13:33:40Z
closed_at: 2026-05-02T13:33:38Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-02T13:33:38Z
merge_commit_sha: dbcd8b8af63be9b7ef18d7c2e394ccad5e520f0d
base_ref: main
head_ref: fix/frontmatter-future-dates
review_count: 0
review_comments_count: 0
commit_count: 1
changed_files: 12
additions: 129
deletions: 37
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

# fix(scripts): reject future frontmatter dates

Source: https://github.com/Luis85/agentic-workflow/pull/203

## Body

## Summary

- Add `FRONTMATTER_FUTURE_DATE` diagnostics for `updated` and `last_updated` frontmatter fields later than today's UTC date.
- Wire the check into `check:frontmatter` for all Markdown files with frontmatter and add regression coverage.
- Correct the existing v0.5 future-dated artifacts from `2026-05-04` to `2026-05-02`.
- Regenerate script docs and update the automation registry description.

Closes #188.

## Verification

- `npm run test:scripts -- tests/scripts/frontmatter.test.ts`
- `npm run check:frontmatter`
- `npm run check:automation-registry`
- `npm run check:script-docs`
- `npm run verify`

## Known limitations

- The validator checks root-level `updated` and `last_updated` frontmatter fields in `YYYY-MM-DD` form; it does not attempt to interpret arbitrary body dates.

## Comments
_No comments._

## Issue Events

```json
[
  {
    "id": 25094253547,
    "node_id": "HRDE_lADOSNUxQM8AAAABBGlAwM8AAAAF17vr6w",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25094253547",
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
    "created_at": "2026-05-02T13:33:40Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/203",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/203/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/203/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/203/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/203",
      "id": 4368974016,
      "node_id": "PR_kwDOSNUxQM7XpGz3",
      "number": 203,
      "title": "fix(scripts): reject future frontmatter dates",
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
      "created_at": "2026-05-02T13:09:01Z",
      "updated_at": "2026-05-02T13:33:40Z",
      "closed_at": "2026-05-02T13:33:38Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/203",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/203",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/203.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/203.patch",
        "merged_at": "2026-05-02T13:33:38Z"
      },
      "body": "## Summary\n\n- Add `FRONTMATTER_FUTURE_DATE` diagnostics for `updated` and `last_updated` frontmatter fields later than today's UTC date.\n- Wire the check into `check:frontmatter` for all Markdown files with frontmatter and add regression coverage.\n- Correct the existing v0.5 future-dated artifacts from `2026-05-04` to `2026-05-02`.\n- Regenerate script docs and update the automation registry description.\n\nCloses #188.\n\n## Verification\n\n- `npm run test:scripts -- tests/scripts/frontmatter.test.ts`\n- `npm run check:frontmatter`\n- `npm run check:automation-registry`\n- `npm run check:script-docs`\n- `npm run verify`\n\n## Known limitations\n\n- The validator checks root-level `updated` and `last_updated` frontmatter fields in `YYYY-MM-DD` form; it does not attempt to interpret arbitrary body dates.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/203/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/203/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25094253256,
    "node_id": "CE_lADOSNUxQM8AAAABBGlAwM8AAAAF17vqyA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25094253256",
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
    "created_at": "2026-05-02T13:33:39Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/203",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/203/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/203/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/203/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/203",
      "id": 4368974016,
      "node_id": "PR_kwDOSNUxQM7XpGz3",
      "number": 203,
      "title": "fix(scripts): reject future frontmatter dates",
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
      "created_at": "2026-05-02T13:09:01Z",
      "updated_at": "2026-05-02T13:33:40Z",
      "closed_at": "2026-05-02T13:33:38Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/203",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/203",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/203.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/203.patch",
        "merged_at": "2026-05-02T13:33:38Z"
      },
      "body": "## Summary\n\n- Add `FRONTMATTER_FUTURE_DATE` diagnostics for `updated` and `last_updated` frontmatter fields later than today's UTC date.\n- Wire the check into `check:frontmatter` for all Markdown files with frontmatter and add regression coverage.\n- Correct the existing v0.5 future-dated artifacts from `2026-05-04` to `2026-05-02`.\n- Regenerate script docs and update the automation registry description.\n\nCloses #188.\n\n## Verification\n\n- `npm run test:scripts -- tests/scripts/frontmatter.test.ts`\n- `npm run check:frontmatter`\n- `npm run check:automation-registry`\n- `npm run check:script-docs`\n- `npm run verify`\n\n## Known limitations\n\n- The validator checks root-level `updated` and `last_updated` frontmatter fields in `YYYY-MM-DD` form; it does not attempt to interpret arbitrary body dates.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/203/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/203/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25094253243,
    "node_id": "ME_lADOSNUxQM8AAAABBGlAwM8AAAAF17vquw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25094253243",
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
    "commit_id": "dbcd8b8af63be9b7ef18d7c2e394ccad5e520f0d",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/dbcd8b8af63be9b7ef18d7c2e394ccad5e520f0d",
    "created_at": "2026-05-02T13:33:38Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/203",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/203/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/203/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/203/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/203",
      "id": 4368974016,
      "node_id": "PR_kwDOSNUxQM7XpGz3",
      "number": 203,
      "title": "fix(scripts): reject future frontmatter dates",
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
      "created_at": "2026-05-02T13:09:01Z",
      "updated_at": "2026-05-02T13:33:40Z",
      "closed_at": "2026-05-02T13:33:38Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/203",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/203",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/203.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/203.patch",
        "merged_at": "2026-05-02T13:33:38Z"
      },
      "body": "## Summary\n\n- Add `FRONTMATTER_FUTURE_DATE` diagnostics for `updated` and `last_updated` frontmatter fields later than today's UTC date.\n- Wire the check into `check:frontmatter` for all Markdown files with frontmatter and add regression coverage.\n- Correct the existing v0.5 future-dated artifacts from `2026-05-04` to `2026-05-02`.\n- Regenerate script docs and update the automation registry description.\n\nCloses #188.\n\n## Verification\n\n- `npm run test:scripts -- tests/scripts/frontmatter.test.ts`\n- `npm run check:frontmatter`\n- `npm run check:automation-registry`\n- `npm run check:script-docs`\n- `npm run verify`\n\n## Known limitations\n\n- The validator checks root-level `updated` and `last_updated` frontmatter fields in `YYYY-MM-DD` form; it does not attempt to interpret arbitrary body dates.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/203/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/203/timeline",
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
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/203",
    "id": 3617877239,
    "node_id": "PR_kwDOSNUxQM7XpGz3",
    "html_url": "https://github.com/Luis85/agentic-workflow/pull/203",
    "diff_url": "https://github.com/Luis85/agentic-workflow/pull/203.diff",
    "patch_url": "https://github.com/Luis85/agentic-workflow/pull/203.patch",
    "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/203",
    "number": 203,
    "state": "closed",
    "locked": false,
    "title": "fix(scripts): reject future frontmatter dates",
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
    "body": "## Summary\n\n- Add `FRONTMATTER_FUTURE_DATE` diagnostics for `updated` and `last_updated` frontmatter fields later than today's UTC date.\n- Wire the check into `check:frontmatter` for all Markdown files with frontmatter and add regression coverage.\n- Correct the existing v0.5 future-dated artifacts from `2026-05-04` to `2026-05-02`.\n- Regenerate script docs and update the automation registry description.\n\nCloses #188.\n\n## Verification\n\n- `npm run test:scripts -- tests/scripts/frontmatter.test.ts`\n- `npm run check:frontmatter`\n- `npm run check:automation-registry`\n- `npm run check:script-docs`\n- `npm run verify`\n\n## Known limitations\n\n- The validator checks root-level `updated` and `last_updated` frontmatter fields in `YYYY-MM-DD` form; it does not attempt to interpret arbitrary body dates.",
    "created_at": "2026-05-02T13:09:01Z",
    "updated_at": "2026-05-02T13:33:40Z",
    "closed_at": "2026-05-02T13:33:38Z",
    "merged_at": "2026-05-02T13:33:38Z",
    "merge_commit_sha": "dbcd8b8af63be9b7ef18d7c2e394ccad5e520f0d",
    "assignees": [],
    "requested_reviewers": [],
    "requested_teams": [],
    "labels": [],
    "milestone": null,
    "draft": false,
    "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/203/commits",
    "review_comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/203/comments",
    "review_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/203/comments",
    "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/f43baf3f46987dafdf91aee721522beb7bdf3222",
    "head": {
      "label": "Luis85:fix/frontmatter-future-dates",
      "ref": "fix/frontmatter-future-dates",
      "sha": "f43baf3f46987dafdf91aee721522beb7bdf3222",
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
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/203"
      },
      "html": {
        "href": "https://github.com/Luis85/agentic-workflow/pull/203"
      },
      "issue": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/203"
      },
      "comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/203/comments"
      },
      "review_comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/203/comments"
      },
      "review_comment": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}"
      },
      "commits": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/203/commits"
      },
      "statuses": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/f43baf3f46987dafdf91aee721522beb7bdf3222"
      }
    },
    "author_association": "OWNER",
    "auto_merge": null,
    "assignee": null,
    "active_lock_reason": null,
    "commits": 1,
    "changed_files": 12,
    "additions": 129,
    "deletions": 37
  },
  "comments": [],
  "events": [
    {
      "id": 25094253547,
      "node_id": "HRDE_lADOSNUxQM8AAAABBGlAwM8AAAAF17vr6w",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25094253547",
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
      "created_at": "2026-05-02T13:33:40Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/203",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/203/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/203/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/203/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/203",
        "id": 4368974016,
        "node_id": "PR_kwDOSNUxQM7XpGz3",
        "number": 203,
        "title": "fix(scripts): reject future frontmatter dates",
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
        "created_at": "2026-05-02T13:09:01Z",
        "updated_at": "2026-05-02T13:33:40Z",
        "closed_at": "2026-05-02T13:33:38Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/203",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/203",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/203.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/203.patch",
          "merged_at": "2026-05-02T13:33:38Z"
        },
        "body": "## Summary\n\n- Add `FRONTMATTER_FUTURE_DATE` diagnostics for `updated` and `last_updated` frontmatter fields later than today's UTC date.\n- Wire the check into `check:frontmatter` for all Markdown files with frontmatter and add regression coverage.\n- Correct the existing v0.5 future-dated artifacts from `2026-05-04` to `2026-05-02`.\n- Regenerate script docs and update the automation registry description.\n\nCloses #188.\n\n## Verification\n\n- `npm run test:scripts -- tests/scripts/frontmatter.test.ts`\n- `npm run check:frontmatter`\n- `npm run check:automation-registry`\n- `npm run check:script-docs`\n- `npm run verify`\n\n## Known limitations\n\n- The validator checks root-level `updated` and `last_updated` frontmatter fields in `YYYY-MM-DD` form; it does not attempt to interpret arbitrary body dates.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/203/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/203/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25094253256,
      "node_id": "CE_lADOSNUxQM8AAAABBGlAwM8AAAAF17vqyA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25094253256",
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
      "created_at": "2026-05-02T13:33:39Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/203",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/203/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/203/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/203/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/203",
        "id": 4368974016,
        "node_id": "PR_kwDOSNUxQM7XpGz3",
        "number": 203,
        "title": "fix(scripts): reject future frontmatter dates",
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
        "created_at": "2026-05-02T13:09:01Z",
        "updated_at": "2026-05-02T13:33:40Z",
        "closed_at": "2026-05-02T13:33:38Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/203",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/203",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/203.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/203.patch",
          "merged_at": "2026-05-02T13:33:38Z"
        },
        "body": "## Summary\n\n- Add `FRONTMATTER_FUTURE_DATE` diagnostics for `updated` and `last_updated` frontmatter fields later than today's UTC date.\n- Wire the check into `check:frontmatter` for all Markdown files with frontmatter and add regression coverage.\n- Correct the existing v0.5 future-dated artifacts from `2026-05-04` to `2026-05-02`.\n- Regenerate script docs and update the automation registry description.\n\nCloses #188.\n\n## Verification\n\n- `npm run test:scripts -- tests/scripts/frontmatter.test.ts`\n- `npm run check:frontmatter`\n- `npm run check:automation-registry`\n- `npm run check:script-docs`\n- `npm run verify`\n\n## Known limitations\n\n- The validator checks root-level `updated` and `last_updated` frontmatter fields in `YYYY-MM-DD` form; it does not attempt to interpret arbitrary body dates.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/203/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/203/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25094253243,
      "node_id": "ME_lADOSNUxQM8AAAABBGlAwM8AAAAF17vquw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25094253243",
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
      "commit_id": "dbcd8b8af63be9b7ef18d7c2e394ccad5e520f0d",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/dbcd8b8af63be9b7ef18d7c2e394ccad5e520f0d",
      "created_at": "2026-05-02T13:33:38Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/203",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/203/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/203/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/203/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/203",
        "id": 4368974016,
        "node_id": "PR_kwDOSNUxQM7XpGz3",
        "number": 203,
        "title": "fix(scripts): reject future frontmatter dates",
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
        "created_at": "2026-05-02T13:09:01Z",
        "updated_at": "2026-05-02T13:33:40Z",
        "closed_at": "2026-05-02T13:33:38Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/203",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/203",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/203.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/203.patch",
          "merged_at": "2026-05-02T13:33:38Z"
        },
        "body": "## Summary\n\n- Add `FRONTMATTER_FUTURE_DATE` diagnostics for `updated` and `last_updated` frontmatter fields later than today's UTC date.\n- Wire the check into `check:frontmatter` for all Markdown files with frontmatter and add regression coverage.\n- Correct the existing v0.5 future-dated artifacts from `2026-05-04` to `2026-05-02`.\n- Regenerate script docs and update the automation registry description.\n\nCloses #188.\n\n## Verification\n\n- `npm run test:scripts -- tests/scripts/frontmatter.test.ts`\n- `npm run check:frontmatter`\n- `npm run check:automation-registry`\n- `npm run check:script-docs`\n- `npm run verify`\n\n## Known limitations\n\n- The validator checks root-level `updated` and `last_updated` frontmatter fields in `YYYY-MM-DD` form; it does not attempt to interpret arbitrary body dates.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/203/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/203/timeline",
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
