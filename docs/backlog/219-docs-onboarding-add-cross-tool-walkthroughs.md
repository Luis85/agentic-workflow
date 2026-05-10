---
number: 219
kind: pull-request
type: pull-request
type_locked: false
title: "docs(onboarding): add cross-tool walkthroughs"
aliases:
  - "docs(onboarding): add cross-tool walkthroughs"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/219
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-02T14:07:52Z
updated_at: 2026-05-02T14:19:48Z
closed_at: 2026-05-02T14:19:46Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-02T14:19:46Z
merge_commit_sha: c10fde7176214e82d441777cae370304a2993d2e
base_ref: main
head_ref: docs/onboarding-cross-tool
review_count: 0
review_comments_count: 0
commit_count: 3
changed_files: 14
additions: 298
deletions: 455
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

# docs(onboarding): add cross-tool walkthroughs

Source: https://github.com/Luis85/agentic-workflow/pull/219

## Body

## Summary

- Rewrites the root README as a 54-line quickstart with persona-keyed entry points.
- Adds cross-tool walkthroughs for Codex, Cursor, Aider, Copilot, and Gemini.
- Adds persona onboarding guidance and moves the generated slash-command inventory to `docs/slash-commands.md`.
- Updates command-doc checks/fixers and product-page copy so public tool-support claims match the new guides.

## Verification

- `npm run verify:changed`
- `npm run verify` before merging `origin/main`
- `npm run verify` after merging current `origin/main`

## Linked Issues

- Addresses #194
- Addresses #197

## Known limitations

- Non-Claude guides are procedural walkthroughs, not native adapter implementations. Native adapter work remains in the v0.6 roadmap.

## Comments
_No comments._

## Issue Events

```json
[
  {
    "id": 25094698380,
    "node_id": "HRDE_lADOSNUxQM8AAAABBGt3-c8AAAAF18K1jA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25094698380",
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
    "created_at": "2026-05-02T14:19:48Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/219",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/219/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/219/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/219/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/219",
      "id": 4369119225,
      "node_id": "PR_kwDOSNUxQM7Xpja4",
      "number": 219,
      "title": "docs(onboarding): add cross-tool walkthroughs",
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
      "created_at": "2026-05-02T14:07:52Z",
      "updated_at": "2026-05-02T14:19:48Z",
      "closed_at": "2026-05-02T14:19:46Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/219",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/219",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/219.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/219.patch",
        "merged_at": "2026-05-02T14:19:46Z"
      },
      "body": "## Summary\n\n- Rewrites the root README as a 54-line quickstart with persona-keyed entry points.\n- Adds cross-tool walkthroughs for Codex, Cursor, Aider, Copilot, and Gemini.\n- Adds persona onboarding guidance and moves the generated slash-command inventory to `docs/slash-commands.md`.\n- Updates command-doc checks/fixers and product-page copy so public tool-support claims match the new guides.\n\n## Verification\n\n- `npm run verify:changed`\n- `npm run verify` before merging `origin/main`\n- `npm run verify` after merging current `origin/main`\n\n## Linked Issues\n\n- Addresses #194\n- Addresses #197\n\n## Known limitations\n\n- Non-Claude guides are procedural walkthroughs, not native adapter implementations. Native adapter work remains in the v0.6 roadmap.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/219/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/219/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25094698127,
    "node_id": "CE_lADOSNUxQM8AAAABBGt3-c8AAAAF18K0jw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25094698127",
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
    "created_at": "2026-05-02T14:19:46Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/219",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/219/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/219/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/219/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/219",
      "id": 4369119225,
      "node_id": "PR_kwDOSNUxQM7Xpja4",
      "number": 219,
      "title": "docs(onboarding): add cross-tool walkthroughs",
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
      "created_at": "2026-05-02T14:07:52Z",
      "updated_at": "2026-05-02T14:19:48Z",
      "closed_at": "2026-05-02T14:19:46Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/219",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/219",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/219.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/219.patch",
        "merged_at": "2026-05-02T14:19:46Z"
      },
      "body": "## Summary\n\n- Rewrites the root README as a 54-line quickstart with persona-keyed entry points.\n- Adds cross-tool walkthroughs for Codex, Cursor, Aider, Copilot, and Gemini.\n- Adds persona onboarding guidance and moves the generated slash-command inventory to `docs/slash-commands.md`.\n- Updates command-doc checks/fixers and product-page copy so public tool-support claims match the new guides.\n\n## Verification\n\n- `npm run verify:changed`\n- `npm run verify` before merging `origin/main`\n- `npm run verify` after merging current `origin/main`\n\n## Linked Issues\n\n- Addresses #194\n- Addresses #197\n\n## Known limitations\n\n- Non-Claude guides are procedural walkthroughs, not native adapter implementations. Native adapter work remains in the v0.6 roadmap.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/219/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/219/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25094698107,
    "node_id": "ME_lADOSNUxQM8AAAABBGt3-c8AAAAF18K0ew",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25094698107",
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
    "commit_id": "c10fde7176214e82d441777cae370304a2993d2e",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/c10fde7176214e82d441777cae370304a2993d2e",
    "created_at": "2026-05-02T14:19:46Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/219",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/219/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/219/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/219/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/219",
      "id": 4369119225,
      "node_id": "PR_kwDOSNUxQM7Xpja4",
      "number": 219,
      "title": "docs(onboarding): add cross-tool walkthroughs",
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
      "created_at": "2026-05-02T14:07:52Z",
      "updated_at": "2026-05-02T14:19:48Z",
      "closed_at": "2026-05-02T14:19:46Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/219",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/219",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/219.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/219.patch",
        "merged_at": "2026-05-02T14:19:46Z"
      },
      "body": "## Summary\n\n- Rewrites the root README as a 54-line quickstart with persona-keyed entry points.\n- Adds cross-tool walkthroughs for Codex, Cursor, Aider, Copilot, and Gemini.\n- Adds persona onboarding guidance and moves the generated slash-command inventory to `docs/slash-commands.md`.\n- Updates command-doc checks/fixers and product-page copy so public tool-support claims match the new guides.\n\n## Verification\n\n- `npm run verify:changed`\n- `npm run verify` before merging `origin/main`\n- `npm run verify` after merging current `origin/main`\n\n## Linked Issues\n\n- Addresses #194\n- Addresses #197\n\n## Known limitations\n\n- Non-Claude guides are procedural walkthroughs, not native adapter implementations. Native adapter work remains in the v0.6 roadmap.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/219/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/219/timeline",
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
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/219",
    "id": 3617994424,
    "node_id": "PR_kwDOSNUxQM7Xpja4",
    "html_url": "https://github.com/Luis85/agentic-workflow/pull/219",
    "diff_url": "https://github.com/Luis85/agentic-workflow/pull/219.diff",
    "patch_url": "https://github.com/Luis85/agentic-workflow/pull/219.patch",
    "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/219",
    "number": 219,
    "state": "closed",
    "locked": false,
    "title": "docs(onboarding): add cross-tool walkthroughs",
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
    "body": "## Summary\n\n- Rewrites the root README as a 54-line quickstart with persona-keyed entry points.\n- Adds cross-tool walkthroughs for Codex, Cursor, Aider, Copilot, and Gemini.\n- Adds persona onboarding guidance and moves the generated slash-command inventory to `docs/slash-commands.md`.\n- Updates command-doc checks/fixers and product-page copy so public tool-support claims match the new guides.\n\n## Verification\n\n- `npm run verify:changed`\n- `npm run verify` before merging `origin/main`\n- `npm run verify` after merging current `origin/main`\n\n## Linked Issues\n\n- Addresses #194\n- Addresses #197\n\n## Known limitations\n\n- Non-Claude guides are procedural walkthroughs, not native adapter implementations. Native adapter work remains in the v0.6 roadmap.",
    "created_at": "2026-05-02T14:07:52Z",
    "updated_at": "2026-05-02T14:19:48Z",
    "closed_at": "2026-05-02T14:19:46Z",
    "merged_at": "2026-05-02T14:19:46Z",
    "merge_commit_sha": "c10fde7176214e82d441777cae370304a2993d2e",
    "assignees": [],
    "requested_reviewers": [],
    "requested_teams": [],
    "labels": [],
    "milestone": null,
    "draft": false,
    "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/219/commits",
    "review_comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/219/comments",
    "review_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/219/comments",
    "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/c669f8b2a062a8b7ebaaa25322933e3356d5a420",
    "head": {
      "label": "Luis85:docs/onboarding-cross-tool",
      "ref": "docs/onboarding-cross-tool",
      "sha": "c669f8b2a062a8b7ebaaa25322933e3356d5a420",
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
      "sha": "29995c47a4598f4712499d5f4f11d63b283a6ded",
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
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/219"
      },
      "html": {
        "href": "https://github.com/Luis85/agentic-workflow/pull/219"
      },
      "issue": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/219"
      },
      "comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/219/comments"
      },
      "review_comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/219/comments"
      },
      "review_comment": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}"
      },
      "commits": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/219/commits"
      },
      "statuses": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/c669f8b2a062a8b7ebaaa25322933e3356d5a420"
      }
    },
    "author_association": "OWNER",
    "auto_merge": null,
    "assignee": null,
    "active_lock_reason": null,
    "commits": 3,
    "changed_files": 14,
    "additions": 298,
    "deletions": 455
  },
  "comments": [],
  "events": [
    {
      "id": 25094698380,
      "node_id": "HRDE_lADOSNUxQM8AAAABBGt3-c8AAAAF18K1jA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25094698380",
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
      "created_at": "2026-05-02T14:19:48Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/219",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/219/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/219/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/219/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/219",
        "id": 4369119225,
        "node_id": "PR_kwDOSNUxQM7Xpja4",
        "number": 219,
        "title": "docs(onboarding): add cross-tool walkthroughs",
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
        "created_at": "2026-05-02T14:07:52Z",
        "updated_at": "2026-05-02T14:19:48Z",
        "closed_at": "2026-05-02T14:19:46Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/219",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/219",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/219.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/219.patch",
          "merged_at": "2026-05-02T14:19:46Z"
        },
        "body": "## Summary\n\n- Rewrites the root README as a 54-line quickstart with persona-keyed entry points.\n- Adds cross-tool walkthroughs for Codex, Cursor, Aider, Copilot, and Gemini.\n- Adds persona onboarding guidance and moves the generated slash-command inventory to `docs/slash-commands.md`.\n- Updates command-doc checks/fixers and product-page copy so public tool-support claims match the new guides.\n\n## Verification\n\n- `npm run verify:changed`\n- `npm run verify` before merging `origin/main`\n- `npm run verify` after merging current `origin/main`\n\n## Linked Issues\n\n- Addresses #194\n- Addresses #197\n\n## Known limitations\n\n- Non-Claude guides are procedural walkthroughs, not native adapter implementations. Native adapter work remains in the v0.6 roadmap.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/219/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/219/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25094698127,
      "node_id": "CE_lADOSNUxQM8AAAABBGt3-c8AAAAF18K0jw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25094698127",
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
      "created_at": "2026-05-02T14:19:46Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/219",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/219/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/219/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/219/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/219",
        "id": 4369119225,
        "node_id": "PR_kwDOSNUxQM7Xpja4",
        "number": 219,
        "title": "docs(onboarding): add cross-tool walkthroughs",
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
        "created_at": "2026-05-02T14:07:52Z",
        "updated_at": "2026-05-02T14:19:48Z",
        "closed_at": "2026-05-02T14:19:46Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/219",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/219",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/219.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/219.patch",
          "merged_at": "2026-05-02T14:19:46Z"
        },
        "body": "## Summary\n\n- Rewrites the root README as a 54-line quickstart with persona-keyed entry points.\n- Adds cross-tool walkthroughs for Codex, Cursor, Aider, Copilot, and Gemini.\n- Adds persona onboarding guidance and moves the generated slash-command inventory to `docs/slash-commands.md`.\n- Updates command-doc checks/fixers and product-page copy so public tool-support claims match the new guides.\n\n## Verification\n\n- `npm run verify:changed`\n- `npm run verify` before merging `origin/main`\n- `npm run verify` after merging current `origin/main`\n\n## Linked Issues\n\n- Addresses #194\n- Addresses #197\n\n## Known limitations\n\n- Non-Claude guides are procedural walkthroughs, not native adapter implementations. Native adapter work remains in the v0.6 roadmap.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/219/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/219/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25094698107,
      "node_id": "ME_lADOSNUxQM8AAAABBGt3-c8AAAAF18K0ew",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25094698107",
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
      "commit_id": "c10fde7176214e82d441777cae370304a2993d2e",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/c10fde7176214e82d441777cae370304a2993d2e",
      "created_at": "2026-05-02T14:19:46Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/219",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/219/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/219/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/219/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/219",
        "id": 4369119225,
        "node_id": "PR_kwDOSNUxQM7Xpja4",
        "number": 219,
        "title": "docs(onboarding): add cross-tool walkthroughs",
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
        "created_at": "2026-05-02T14:07:52Z",
        "updated_at": "2026-05-02T14:19:48Z",
        "closed_at": "2026-05-02T14:19:46Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/219",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/219",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/219.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/219.patch",
          "merged_at": "2026-05-02T14:19:46Z"
        },
        "body": "## Summary\n\n- Rewrites the root README as a 54-line quickstart with persona-keyed entry points.\n- Adds cross-tool walkthroughs for Codex, Cursor, Aider, Copilot, and Gemini.\n- Adds persona onboarding guidance and moves the generated slash-command inventory to `docs/slash-commands.md`.\n- Updates command-doc checks/fixers and product-page copy so public tool-support claims match the new guides.\n\n## Verification\n\n- `npm run verify:changed`\n- `npm run verify` before merging `origin/main`\n- `npm run verify` after merging current `origin/main`\n\n## Linked Issues\n\n- Addresses #194\n- Addresses #197\n\n## Known limitations\n\n- Non-Claude guides are procedural walkthroughs, not native adapter implementations. Native adapter work remains in the v0.6 roadmap.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/219/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/219/timeline",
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
