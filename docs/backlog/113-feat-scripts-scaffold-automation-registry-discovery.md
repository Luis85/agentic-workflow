---
number: 113
kind: pull-request
type: pull-request
type_locked: false
title: "feat(scripts): scaffold automation registry discovery"
aliases:
  - "feat(scripts): scaffold automation registry discovery"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/113
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-01T10:29:54Z
updated_at: 2026-05-01T10:46:03Z
closed_at: 2026-05-01T10:46:01Z
comments_count: 2
events_count: 6
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-01T10:46:01Z
merge_commit_sha: b142130c8913aef2a7c36b3cfdda4b32e3a71c9b
base_ref: main
head_ref: feat/automation-registry-discovery
review_count: 2
review_comments_count: 1
commit_count: 2
changed_files: 13
additions: 372
deletions: 2
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

# feat(scripts): scaffold automation registry discovery

Source: https://github.com/Luis85/agentic-workflow/pull/113

## Body

## Summary

- Adds `npm run automation:registry:discover` to emit candidate registry entries for missing package scripts, workflows, skills, and operational agents.
- Marks generated candidate purposes with `TODO` placeholders and rejects those placeholders in `check:automation-registry` so discovered entries require human annotation before they can pass.
- Registers and documents the new discovery command, including JSON output for agents and generated TypeDoc references.

## Verification

- `npm run automation:registry:discover -- --json`
- `npm run verify:changed`
- `npm run verify`

## Chunk

This is chunk 2 of the automation hardening follow-up series after PR #109. It focuses on registry discovery and annotation safety; agent stale-reference checks remain a separate chunk.

## Comments

### Comment 4358916216

- Author: Luis85
- Created: 2026-05-01T10:36:16Z
- Updated: 2026-05-01T10:36:16Z
- URL: https://github.com/Luis85/agentic-workflow/pull/113#issuecomment-4358916216

Addressed the review thread “Restrict TODO rejection to scaffold placeholders” in 77e9df2.

The registry annotation guard now rejects only generated scaffold placeholders matching `^TODO: describe...`, while allowing legitimate human-authored purposes that mention TODO comments. Added regression coverage for that allowed case.

Verification:
- `npm run test:scripts`
- `npm run typecheck:scripts`
- `npm run verify:changed`
- `npm run verify`

### Comment 4358938888

- Author: chatgpt-codex-connector[bot]
- Created: 2026-05-01T10:43:11Z
- Updated: 2026-05-01T10:43:11Z
- URL: https://github.com/Luis85/agentic-workflow/pull/113#issuecomment-4358938888

Codex Review: Didn't find any major issues. Breezy!

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

## Issue Events

```json
[
  {
    "id": 25067964891,
    "node_id": "HRDE_lADOSNUxQM8AAAABBBywJs8AAAAF1irJ2w",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25067964891",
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
    "created_at": "2026-05-01T10:46:03Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/113",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/113/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/113/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/113/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/113",
      "id": 4363956262,
      "node_id": "PR_kwDOSNUxQM7XZXUL",
      "number": 113,
      "title": "feat(scripts): scaffold automation registry discovery",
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
      "comments": 2,
      "created_at": "2026-05-01T10:29:54Z",
      "updated_at": "2026-05-01T10:46:03Z",
      "closed_at": "2026-05-01T10:46:01Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/113",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/113",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/113.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/113.patch",
        "merged_at": "2026-05-01T10:46:01Z"
      },
      "body": "## Summary\n\n- Adds `npm run automation:registry:discover` to emit candidate registry entries for missing package scripts, workflows, skills, and operational agents.\n- Marks generated candidate purposes with `TODO` placeholders and rejects those placeholders in `check:automation-registry` so discovered entries require human annotation before they can pass.\n- Registers and documents the new discovery command, including JSON output for agents and generated TypeDoc references.\n\n## Verification\n\n- `npm run automation:registry:discover -- --json`\n- `npm run verify:changed`\n- `npm run verify`\n\n## Chunk\n\nThis is chunk 2 of the automation hardening follow-up series after PR #109. It focuses on registry discovery and annotation safety; agent stale-reference checks remain a separate chunk.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/113/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/113/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25067964452,
    "node_id": "CE_lADOSNUxQM8AAAABBBywJs8AAAAF1irIJA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25067964452",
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
    "created_at": "2026-05-01T10:46:01Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/113",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/113/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/113/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/113/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/113",
      "id": 4363956262,
      "node_id": "PR_kwDOSNUxQM7XZXUL",
      "number": 113,
      "title": "feat(scripts): scaffold automation registry discovery",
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
      "comments": 2,
      "created_at": "2026-05-01T10:29:54Z",
      "updated_at": "2026-05-01T10:46:03Z",
      "closed_at": "2026-05-01T10:46:01Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/113",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/113",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/113.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/113.patch",
        "merged_at": "2026-05-01T10:46:01Z"
      },
      "body": "## Summary\n\n- Adds `npm run automation:registry:discover` to emit candidate registry entries for missing package scripts, workflows, skills, and operational agents.\n- Marks generated candidate purposes with `TODO` placeholders and rejects those placeholders in `check:automation-registry` so discovered entries require human annotation before they can pass.\n- Registers and documents the new discovery command, including JSON output for agents and generated TypeDoc references.\n\n## Verification\n\n- `npm run automation:registry:discover -- --json`\n- `npm run verify:changed`\n- `npm run verify`\n\n## Chunk\n\nThis is chunk 2 of the automation hardening follow-up series after PR #109. It focuses on registry discovery and annotation safety; agent stale-reference checks remain a separate chunk.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/113/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/113/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25067964425,
    "node_id": "ME_lADOSNUxQM8AAAABBBywJs8AAAAF1irICQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25067964425",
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
    "commit_id": "b142130c8913aef2a7c36b3cfdda4b32e3a71c9b",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/b142130c8913aef2a7c36b3cfdda4b32e3a71c9b",
    "created_at": "2026-05-01T10:46:01Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/113",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/113/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/113/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/113/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/113",
      "id": 4363956262,
      "node_id": "PR_kwDOSNUxQM7XZXUL",
      "number": 113,
      "title": "feat(scripts): scaffold automation registry discovery",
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
      "comments": 2,
      "created_at": "2026-05-01T10:29:54Z",
      "updated_at": "2026-05-01T10:46:03Z",
      "closed_at": "2026-05-01T10:46:01Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/113",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/113",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/113.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/113.patch",
        "merged_at": "2026-05-01T10:46:01Z"
      },
      "body": "## Summary\n\n- Adds `npm run automation:registry:discover` to emit candidate registry entries for missing package scripts, workflows, skills, and operational agents.\n- Marks generated candidate purposes with `TODO` placeholders and rejects those placeholders in `check:automation-registry` so discovered entries require human annotation before they can pass.\n- Registers and documents the new discovery command, including JSON output for agents and generated TypeDoc references.\n\n## Verification\n\n- `npm run automation:registry:discover -- --json`\n- `npm run verify:changed`\n- `npm run verify`\n\n## Chunk\n\nThis is chunk 2 of the automation hardening follow-up series after PR #109. It focuses on registry discovery and annotation safety; agent stale-reference checks remain a separate chunk.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/113/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/113/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25067917545,
    "node_id": "SE_lADOSNUxQM8AAAABBBywJs8AAAAF1ioQ6Q",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25067917545",
    "actor": {
      "login": "codex",
      "id": 267193182,
      "node_id": "U_kgDOD-0LXg",
      "avatar_url": "https://avatars.githubusercontent.com/u/267193182?v=4",
      "gravatar_id": "",
      "url": "https://api.github.com/users/codex",
      "html_url": "https://github.com/codex",
      "followers_url": "https://api.github.com/users/codex/followers",
      "following_url": "https://api.github.com/users/codex/following{/other_user}",
      "gists_url": "https://api.github.com/users/codex/gists{/gist_id}",
      "starred_url": "https://api.github.com/users/codex/starred{/owner}{/repo}",
      "subscriptions_url": "https://api.github.com/users/codex/subscriptions",
      "organizations_url": "https://api.github.com/users/codex/orgs",
      "repos_url": "https://api.github.com/users/codex/repos",
      "events_url": "https://api.github.com/users/codex/events{/privacy}",
      "received_events_url": "https://api.github.com/users/codex/received_events",
      "type": "User",
      "user_view_type": "public",
      "site_admin": false
    },
    "event": "subscribed",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-05-01T10:43:13Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/113",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/113/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/113/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/113/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/113",
      "id": 4363956262,
      "node_id": "PR_kwDOSNUxQM7XZXUL",
      "number": 113,
      "title": "feat(scripts): scaffold automation registry discovery",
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
      "comments": 2,
      "created_at": "2026-05-01T10:29:54Z",
      "updated_at": "2026-05-01T10:46:03Z",
      "closed_at": "2026-05-01T10:46:01Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/113",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/113",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/113.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/113.patch",
        "merged_at": "2026-05-01T10:46:01Z"
      },
      "body": "## Summary\n\n- Adds `npm run automation:registry:discover` to emit candidate registry entries for missing package scripts, workflows, skills, and operational agents.\n- Marks generated candidate purposes with `TODO` placeholders and rejects those placeholders in `check:automation-registry` so discovered entries require human annotation before they can pass.\n- Registers and documents the new discovery command, including JSON output for agents and generated TypeDoc references.\n\n## Verification\n\n- `npm run automation:registry:discover -- --json`\n- `npm run verify:changed`\n- `npm run verify`\n\n## Chunk\n\nThis is chunk 2 of the automation hardening follow-up series after PR #109. It focuses on registry discovery and annotation safety; agent stale-reference checks remain a separate chunk.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/113/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/113/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25067917529,
    "node_id": "MEE_lADOSNUxQM8AAAABBBywJs8AAAAF1ioQ2Q",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25067917529",
    "actor": {
      "login": "codex",
      "id": 267193182,
      "node_id": "U_kgDOD-0LXg",
      "avatar_url": "https://avatars.githubusercontent.com/u/267193182?v=4",
      "gravatar_id": "",
      "url": "https://api.github.com/users/codex",
      "html_url": "https://github.com/codex",
      "followers_url": "https://api.github.com/users/codex/followers",
      "following_url": "https://api.github.com/users/codex/following{/other_user}",
      "gists_url": "https://api.github.com/users/codex/gists{/gist_id}",
      "starred_url": "https://api.github.com/users/codex/starred{/owner}{/repo}",
      "subscriptions_url": "https://api.github.com/users/codex/subscriptions",
      "organizations_url": "https://api.github.com/users/codex/orgs",
      "repos_url": "https://api.github.com/users/codex/repos",
      "events_url": "https://api.github.com/users/codex/events{/privacy}",
      "received_events_url": "https://api.github.com/users/codex/received_events",
      "type": "User",
      "user_view_type": "public",
      "site_admin": false
    },
    "event": "mentioned",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-05-01T10:43:12Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/113",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/113/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/113/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/113/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/113",
      "id": 4363956262,
      "node_id": "PR_kwDOSNUxQM7XZXUL",
      "number": 113,
      "title": "feat(scripts): scaffold automation registry discovery",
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
      "comments": 2,
      "created_at": "2026-05-01T10:29:54Z",
      "updated_at": "2026-05-01T10:46:03Z",
      "closed_at": "2026-05-01T10:46:01Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/113",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/113",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/113.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/113.patch",
        "merged_at": "2026-05-01T10:46:01Z"
      },
      "body": "## Summary\n\n- Adds `npm run automation:registry:discover` to emit candidate registry entries for missing package scripts, workflows, skills, and operational agents.\n- Marks generated candidate purposes with `TODO` placeholders and rejects those placeholders in `check:automation-registry` so discovered entries require human annotation before they can pass.\n- Registers and documents the new discovery command, including JSON output for agents and generated TypeDoc references.\n\n## Verification\n\n- `npm run automation:registry:discover -- --json`\n- `npm run verify:changed`\n- `npm run verify`\n\n## Chunk\n\nThis is chunk 2 of the automation hardening follow-up series after PR #109. It focuses on registry discovery and annotation safety; agent stale-reference checks remain a separate chunk.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/113/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/113/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25067715195,
    "node_id": "RFRE_lADOSNUxQM8AAAABBBywJs8AAAAF1ib6ew",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25067715195",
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
    "event": "ready_for_review",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-05-01T10:30:48Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/113",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/113/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/113/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/113/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/113",
      "id": 4363956262,
      "node_id": "PR_kwDOSNUxQM7XZXUL",
      "number": 113,
      "title": "feat(scripts): scaffold automation registry discovery",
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
      "comments": 2,
      "created_at": "2026-05-01T10:29:54Z",
      "updated_at": "2026-05-01T10:46:03Z",
      "closed_at": "2026-05-01T10:46:01Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/113",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/113",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/113.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/113.patch",
        "merged_at": "2026-05-01T10:46:01Z"
      },
      "body": "## Summary\n\n- Adds `npm run automation:registry:discover` to emit candidate registry entries for missing package scripts, workflows, skills, and operational agents.\n- Marks generated candidate purposes with `TODO` placeholders and rejects those placeholders in `check:automation-registry` so discovered entries require human annotation before they can pass.\n- Registers and documents the new discovery command, including JSON output for agents and generated TypeDoc references.\n\n## Verification\n\n- `npm run automation:registry:discover -- --json`\n- `npm run verify:changed`\n- `npm run verify`\n\n## Chunk\n\nThis is chunk 2 of the automation hardening follow-up series after PR #109. It focuses on registry discovery and annotation safety; agent stale-reference checks remain a separate chunk.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/113/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/113/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  }
]
```

## Reviews

### Review 4210850305

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: f13acaec5686e547a2ce5f9616ade13a3ff6dd60
- Submitted: 2026-05-01T10:33:48Z
- URL: https://github.com/Luis85/agentic-workflow/pull/113#pullrequestreview-4210850305


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `f13acaec56`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4210863091

- Author: Luis85
- State: COMMENTED
- Commit: 77e9df23785084bc4869e1a37f2a6b7bdf26322b
- Submitted: 2026-05-01T10:39:37Z
- URL: https://github.com/Luis85/agentic-workflow/pull/113#pullrequestreview-4210863091

@codex review

## Review Comments

### Review Comment 3172889917

- Author: chatgpt-codex-connector[bot]
- Path: scripts/lib/automation-registry.ts
- Line: 292
- Commit: f13acaec5686e547a2ce5f9616ade13a3ff6dd60
- Created: 2026-05-01T10:33:48Z
- Updated: 2026-05-01T10:33:48Z
- URL: https://github.com/Luis85/agentic-workflow/pull/113#discussion_r3172889917

```diff
@@ -233,6 +284,20 @@ function validateRequiredBoolean(
   }
 }
 
+function validateHumanAnnotation(
+  entry: AutomationRegistryEntry,
+  registryPath: string,
+  errors: Diagnostic[],
+): void {
+  if (typeof entry.purpose === "string" && /\bTODO\b/i.test(entry.purpose)) {
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Restrict TODO rejection to scaffold placeholders**

The new annotation guard rejects any purpose text containing the standalone word `TODO`, which means legitimate human-authored descriptions like “scan source for TODO comments” will always fail `check:automation-registry` even though they are not scaffolding placeholders. Because this gate blocks commits, it should match only the generated template pattern (for example `^TODO: describe ...`) rather than every occurrence of the word.

Useful? React with 👍 / 👎.

## Raw API Payload

<details>
<summary>JSON snapshot</summary>

```json
{
  "type": "pull_request",
  "item": {
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/113",
    "id": 3613750539,
    "node_id": "PR_kwDOSNUxQM7XZXUL",
    "html_url": "https://github.com/Luis85/agentic-workflow/pull/113",
    "diff_url": "https://github.com/Luis85/agentic-workflow/pull/113.diff",
    "patch_url": "https://github.com/Luis85/agentic-workflow/pull/113.patch",
    "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/113",
    "number": 113,
    "state": "closed",
    "locked": false,
    "title": "feat(scripts): scaffold automation registry discovery",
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
    "body": "## Summary\n\n- Adds `npm run automation:registry:discover` to emit candidate registry entries for missing package scripts, workflows, skills, and operational agents.\n- Marks generated candidate purposes with `TODO` placeholders and rejects those placeholders in `check:automation-registry` so discovered entries require human annotation before they can pass.\n- Registers and documents the new discovery command, including JSON output for agents and generated TypeDoc references.\n\n## Verification\n\n- `npm run automation:registry:discover -- --json`\n- `npm run verify:changed`\n- `npm run verify`\n\n## Chunk\n\nThis is chunk 2 of the automation hardening follow-up series after PR #109. It focuses on registry discovery and annotation safety; agent stale-reference checks remain a separate chunk.",
    "created_at": "2026-05-01T10:29:54Z",
    "updated_at": "2026-05-01T10:46:03Z",
    "closed_at": "2026-05-01T10:46:01Z",
    "merged_at": "2026-05-01T10:46:01Z",
    "merge_commit_sha": "b142130c8913aef2a7c36b3cfdda4b32e3a71c9b",
    "assignees": [],
    "requested_reviewers": [],
    "requested_teams": [],
    "labels": [],
    "milestone": null,
    "draft": false,
    "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/113/commits",
    "review_comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/113/comments",
    "review_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/113/comments",
    "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/77e9df23785084bc4869e1a37f2a6b7bdf26322b",
    "head": {
      "label": "Luis85:feat/automation-registry-discovery",
      "ref": "feat/automation-registry-discovery",
      "sha": "77e9df23785084bc4869e1a37f2a6b7bdf26322b",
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
      "sha": "ef015d349d864fd2ea2d6dd5e34f36e289648055",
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
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/113"
      },
      "html": {
        "href": "https://github.com/Luis85/agentic-workflow/pull/113"
      },
      "issue": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/113"
      },
      "comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/113/comments"
      },
      "review_comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/113/comments"
      },
      "review_comment": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}"
      },
      "commits": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/113/commits"
      },
      "statuses": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/77e9df23785084bc4869e1a37f2a6b7bdf26322b"
      }
    },
    "author_association": "OWNER",
    "auto_merge": null,
    "assignee": null,
    "active_lock_reason": null,
    "commits": 2,
    "changed_files": 13,
    "additions": 372,
    "deletions": 2
  },
  "comments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4358916216",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/113#issuecomment-4358916216",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/113",
      "id": 4358916216,
      "node_id": "IC_kwDOSNUxQM8AAAABA8_IeA",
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
      "created_at": "2026-05-01T10:36:16Z",
      "updated_at": "2026-05-01T10:36:16Z",
      "body": "Addressed the review thread “Restrict TODO rejection to scaffold placeholders” in 77e9df2.\n\nThe registry annotation guard now rejects only generated scaffold placeholders matching `^TODO: describe...`, while allowing legitimate human-authored purposes that mention TODO comments. Added regression coverage for that allowed case.\n\nVerification:\n- `npm run test:scripts`\n- `npm run typecheck:scripts`\n- `npm run verify:changed`\n- `npm run verify`",
      "author_association": "OWNER",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4358916216/reactions",
        "total_count": 0,
        "+1": 0,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "performed_via_github_app": {
        "id": 1144995,
        "client_id": "Iv23liVemv8A9if9v0F2",
        "slug": "chatgpt-codex-connector",
        "node_id": "A_kwHOAOQ6Gs4AEXij",
        "owner": {
          "login": "openai",
          "id": 14957082,
          "node_id": "MDEyOk9yZ2FuaXphdGlvbjE0OTU3MDgy",
          "avatar_url": "https://avatars.githubusercontent.com/u/14957082?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/openai",
          "html_url": "https://github.com/openai",
          "followers_url": "https://api.github.com/users/openai/followers",
          "following_url": "https://api.github.com/users/openai/following{/other_user}",
          "gists_url": "https://api.github.com/users/openai/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/openai/starred{/owner}{/repo}",
          "subscriptions_url": "https://api.github.com/users/openai/subscriptions",
          "organizations_url": "https://api.github.com/users/openai/orgs",
          "repos_url": "https://api.github.com/users/openai/repos",
          "events_url": "https://api.github.com/users/openai/events{/privacy}",
          "received_events_url": "https://api.github.com/users/openai/received_events",
          "type": "Organization",
          "user_view_type": "public",
          "site_admin": false
        },
        "name": "ChatGPT Codex Connector",
        "description": "Bring ChatGPT and Codex to your GitHub repositories.",
        "external_url": "https://www.chatgpt.com",
        "html_url": "https://github.com/apps/chatgpt-codex-connector",
        "created_at": "2025-02-14T01:37:05Z",
        "updated_at": "2026-04-20T16:37:15Z",
        "permissions": {
          "actions": "write",
          "checks": "read",
          "contents": "write",
          "emails": "read",
          "issues": "write",
          "metadata": "read",
          "pull_requests": "write",
          "statuses": "read",
          "workflows": "write"
        },
        "events": [
          "check_run",
          "check_suite",
          "commit_comment",
          "issues",
          "issue_comment",
          "pull_request",
          "pull_request_review",
          "pull_request_review_comment",
          "pull_request_review_thread",
          "repository",
          "status",
          "sub_issues"
        ]
      }
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4358938888",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/113#issuecomment-4358938888",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/113",
      "id": 4358938888,
      "node_id": "IC_kwDOSNUxQM8AAAABA9AhCA",
      "user": {
        "login": "chatgpt-codex-connector[bot]",
        "id": 199175422,
        "node_id": "BOT_kgDOC98s_g",
        "avatar_url": "https://avatars.githubusercontent.com/in/1144995?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D",
        "html_url": "https://github.com/apps/chatgpt-codex-connector",
        "followers_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/followers",
        "following_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/following{/other_user}",
        "gists_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/subscriptions",
        "organizations_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/orgs",
        "repos_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/repos",
        "events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/events{/privacy}",
        "received_events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/received_events",
        "type": "Bot",
        "user_view_type": "public",
        "site_admin": false
      },
      "created_at": "2026-05-01T10:43:11Z",
      "updated_at": "2026-05-01T10:43:11Z",
      "body": "Codex Review: Didn't find any major issues. Breezy!\n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "author_association": "NONE",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4358938888/reactions",
        "total_count": 0,
        "+1": 0,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "performed_via_github_app": {
        "id": 1144995,
        "client_id": "Iv23liVemv8A9if9v0F2",
        "slug": "chatgpt-codex-connector",
        "node_id": "A_kwHOAOQ6Gs4AEXij",
        "owner": {
          "login": "openai",
          "id": 14957082,
          "node_id": "MDEyOk9yZ2FuaXphdGlvbjE0OTU3MDgy",
          "avatar_url": "https://avatars.githubusercontent.com/u/14957082?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/openai",
          "html_url": "https://github.com/openai",
          "followers_url": "https://api.github.com/users/openai/followers",
          "following_url": "https://api.github.com/users/openai/following{/other_user}",
          "gists_url": "https://api.github.com/users/openai/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/openai/starred{/owner}{/repo}",
          "subscriptions_url": "https://api.github.com/users/openai/subscriptions",
          "organizations_url": "https://api.github.com/users/openai/orgs",
          "repos_url": "https://api.github.com/users/openai/repos",
          "events_url": "https://api.github.com/users/openai/events{/privacy}",
          "received_events_url": "https://api.github.com/users/openai/received_events",
          "type": "Organization",
          "user_view_type": "public",
          "site_admin": false
        },
        "name": "ChatGPT Codex Connector",
        "description": "Bring ChatGPT and Codex to your GitHub repositories.",
        "external_url": "https://www.chatgpt.com",
        "html_url": "https://github.com/apps/chatgpt-codex-connector",
        "created_at": "2025-02-14T01:37:05Z",
        "updated_at": "2026-04-20T16:37:15Z",
        "permissions": {
          "actions": "write",
          "checks": "read",
          "contents": "write",
          "emails": "read",
          "issues": "write",
          "metadata": "read",
          "pull_requests": "write",
          "statuses": "read",
          "workflows": "write"
        },
        "events": [
          "check_run",
          "check_suite",
          "commit_comment",
          "issues",
          "issue_comment",
          "pull_request",
          "pull_request_review",
          "pull_request_review_comment",
          "pull_request_review_thread",
          "repository",
          "status",
          "sub_issues"
        ]
      }
    }
  ],
  "events": [
    {
      "id": 25067964891,
      "node_id": "HRDE_lADOSNUxQM8AAAABBBywJs8AAAAF1irJ2w",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25067964891",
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
      "created_at": "2026-05-01T10:46:03Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/113",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/113/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/113/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/113/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/113",
        "id": 4363956262,
        "node_id": "PR_kwDOSNUxQM7XZXUL",
        "number": 113,
        "title": "feat(scripts): scaffold automation registry discovery",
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
        "comments": 2,
        "created_at": "2026-05-01T10:29:54Z",
        "updated_at": "2026-05-01T10:46:03Z",
        "closed_at": "2026-05-01T10:46:01Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/113",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/113",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/113.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/113.patch",
          "merged_at": "2026-05-01T10:46:01Z"
        },
        "body": "## Summary\n\n- Adds `npm run automation:registry:discover` to emit candidate registry entries for missing package scripts, workflows, skills, and operational agents.\n- Marks generated candidate purposes with `TODO` placeholders and rejects those placeholders in `check:automation-registry` so discovered entries require human annotation before they can pass.\n- Registers and documents the new discovery command, including JSON output for agents and generated TypeDoc references.\n\n## Verification\n\n- `npm run automation:registry:discover -- --json`\n- `npm run verify:changed`\n- `npm run verify`\n\n## Chunk\n\nThis is chunk 2 of the automation hardening follow-up series after PR #109. It focuses on registry discovery and annotation safety; agent stale-reference checks remain a separate chunk.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/113/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/113/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25067964452,
      "node_id": "CE_lADOSNUxQM8AAAABBBywJs8AAAAF1irIJA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25067964452",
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
      "created_at": "2026-05-01T10:46:01Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/113",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/113/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/113/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/113/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/113",
        "id": 4363956262,
        "node_id": "PR_kwDOSNUxQM7XZXUL",
        "number": 113,
        "title": "feat(scripts): scaffold automation registry discovery",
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
        "comments": 2,
        "created_at": "2026-05-01T10:29:54Z",
        "updated_at": "2026-05-01T10:46:03Z",
        "closed_at": "2026-05-01T10:46:01Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/113",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/113",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/113.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/113.patch",
          "merged_at": "2026-05-01T10:46:01Z"
        },
        "body": "## Summary\n\n- Adds `npm run automation:registry:discover` to emit candidate registry entries for missing package scripts, workflows, skills, and operational agents.\n- Marks generated candidate purposes with `TODO` placeholders and rejects those placeholders in `check:automation-registry` so discovered entries require human annotation before they can pass.\n- Registers and documents the new discovery command, including JSON output for agents and generated TypeDoc references.\n\n## Verification\n\n- `npm run automation:registry:discover -- --json`\n- `npm run verify:changed`\n- `npm run verify`\n\n## Chunk\n\nThis is chunk 2 of the automation hardening follow-up series after PR #109. It focuses on registry discovery and annotation safety; agent stale-reference checks remain a separate chunk.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/113/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/113/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25067964425,
      "node_id": "ME_lADOSNUxQM8AAAABBBywJs8AAAAF1irICQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25067964425",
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
      "commit_id": "b142130c8913aef2a7c36b3cfdda4b32e3a71c9b",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/b142130c8913aef2a7c36b3cfdda4b32e3a71c9b",
      "created_at": "2026-05-01T10:46:01Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/113",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/113/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/113/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/113/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/113",
        "id": 4363956262,
        "node_id": "PR_kwDOSNUxQM7XZXUL",
        "number": 113,
        "title": "feat(scripts): scaffold automation registry discovery",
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
        "comments": 2,
        "created_at": "2026-05-01T10:29:54Z",
        "updated_at": "2026-05-01T10:46:03Z",
        "closed_at": "2026-05-01T10:46:01Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/113",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/113",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/113.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/113.patch",
          "merged_at": "2026-05-01T10:46:01Z"
        },
        "body": "## Summary\n\n- Adds `npm run automation:registry:discover` to emit candidate registry entries for missing package scripts, workflows, skills, and operational agents.\n- Marks generated candidate purposes with `TODO` placeholders and rejects those placeholders in `check:automation-registry` so discovered entries require human annotation before they can pass.\n- Registers and documents the new discovery command, including JSON output for agents and generated TypeDoc references.\n\n## Verification\n\n- `npm run automation:registry:discover -- --json`\n- `npm run verify:changed`\n- `npm run verify`\n\n## Chunk\n\nThis is chunk 2 of the automation hardening follow-up series after PR #109. It focuses on registry discovery and annotation safety; agent stale-reference checks remain a separate chunk.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/113/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/113/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25067917545,
      "node_id": "SE_lADOSNUxQM8AAAABBBywJs8AAAAF1ioQ6Q",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25067917545",
      "actor": {
        "login": "codex",
        "id": 267193182,
        "node_id": "U_kgDOD-0LXg",
        "avatar_url": "https://avatars.githubusercontent.com/u/267193182?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/codex",
        "html_url": "https://github.com/codex",
        "followers_url": "https://api.github.com/users/codex/followers",
        "following_url": "https://api.github.com/users/codex/following{/other_user}",
        "gists_url": "https://api.github.com/users/codex/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/codex/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/codex/subscriptions",
        "organizations_url": "https://api.github.com/users/codex/orgs",
        "repos_url": "https://api.github.com/users/codex/repos",
        "events_url": "https://api.github.com/users/codex/events{/privacy}",
        "received_events_url": "https://api.github.com/users/codex/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "event": "subscribed",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-05-01T10:43:13Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/113",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/113/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/113/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/113/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/113",
        "id": 4363956262,
        "node_id": "PR_kwDOSNUxQM7XZXUL",
        "number": 113,
        "title": "feat(scripts): scaffold automation registry discovery",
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
        "comments": 2,
        "created_at": "2026-05-01T10:29:54Z",
        "updated_at": "2026-05-01T10:46:03Z",
        "closed_at": "2026-05-01T10:46:01Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/113",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/113",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/113.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/113.patch",
          "merged_at": "2026-05-01T10:46:01Z"
        },
        "body": "## Summary\n\n- Adds `npm run automation:registry:discover` to emit candidate registry entries for missing package scripts, workflows, skills, and operational agents.\n- Marks generated candidate purposes with `TODO` placeholders and rejects those placeholders in `check:automation-registry` so discovered entries require human annotation before they can pass.\n- Registers and documents the new discovery command, including JSON output for agents and generated TypeDoc references.\n\n## Verification\n\n- `npm run automation:registry:discover -- --json`\n- `npm run verify:changed`\n- `npm run verify`\n\n## Chunk\n\nThis is chunk 2 of the automation hardening follow-up series after PR #109. It focuses on registry discovery and annotation safety; agent stale-reference checks remain a separate chunk.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/113/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/113/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25067917529,
      "node_id": "MEE_lADOSNUxQM8AAAABBBywJs8AAAAF1ioQ2Q",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25067917529",
      "actor": {
        "login": "codex",
        "id": 267193182,
        "node_id": "U_kgDOD-0LXg",
        "avatar_url": "https://avatars.githubusercontent.com/u/267193182?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/codex",
        "html_url": "https://github.com/codex",
        "followers_url": "https://api.github.com/users/codex/followers",
        "following_url": "https://api.github.com/users/codex/following{/other_user}",
        "gists_url": "https://api.github.com/users/codex/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/codex/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/codex/subscriptions",
        "organizations_url": "https://api.github.com/users/codex/orgs",
        "repos_url": "https://api.github.com/users/codex/repos",
        "events_url": "https://api.github.com/users/codex/events{/privacy}",
        "received_events_url": "https://api.github.com/users/codex/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "event": "mentioned",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-05-01T10:43:12Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/113",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/113/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/113/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/113/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/113",
        "id": 4363956262,
        "node_id": "PR_kwDOSNUxQM7XZXUL",
        "number": 113,
        "title": "feat(scripts): scaffold automation registry discovery",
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
        "comments": 2,
        "created_at": "2026-05-01T10:29:54Z",
        "updated_at": "2026-05-01T10:46:03Z",
        "closed_at": "2026-05-01T10:46:01Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/113",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/113",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/113.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/113.patch",
          "merged_at": "2026-05-01T10:46:01Z"
        },
        "body": "## Summary\n\n- Adds `npm run automation:registry:discover` to emit candidate registry entries for missing package scripts, workflows, skills, and operational agents.\n- Marks generated candidate purposes with `TODO` placeholders and rejects those placeholders in `check:automation-registry` so discovered entries require human annotation before they can pass.\n- Registers and documents the new discovery command, including JSON output for agents and generated TypeDoc references.\n\n## Verification\n\n- `npm run automation:registry:discover -- --json`\n- `npm run verify:changed`\n- `npm run verify`\n\n## Chunk\n\nThis is chunk 2 of the automation hardening follow-up series after PR #109. It focuses on registry discovery and annotation safety; agent stale-reference checks remain a separate chunk.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/113/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/113/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25067715195,
      "node_id": "RFRE_lADOSNUxQM8AAAABBBywJs8AAAAF1ib6ew",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25067715195",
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
      "event": "ready_for_review",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-05-01T10:30:48Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/113",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/113/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/113/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/113/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/113",
        "id": 4363956262,
        "node_id": "PR_kwDOSNUxQM7XZXUL",
        "number": 113,
        "title": "feat(scripts): scaffold automation registry discovery",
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
        "comments": 2,
        "created_at": "2026-05-01T10:29:54Z",
        "updated_at": "2026-05-01T10:46:03Z",
        "closed_at": "2026-05-01T10:46:01Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/113",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/113",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/113.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/113.patch",
          "merged_at": "2026-05-01T10:46:01Z"
        },
        "body": "## Summary\n\n- Adds `npm run automation:registry:discover` to emit candidate registry entries for missing package scripts, workflows, skills, and operational agents.\n- Marks generated candidate purposes with `TODO` placeholders and rejects those placeholders in `check:automation-registry` so discovered entries require human annotation before they can pass.\n- Registers and documents the new discovery command, including JSON output for agents and generated TypeDoc references.\n\n## Verification\n\n- `npm run automation:registry:discover -- --json`\n- `npm run verify:changed`\n- `npm run verify`\n\n## Chunk\n\nThis is chunk 2 of the automation hardening follow-up series after PR #109. It focuses on registry discovery and annotation safety; agent stale-reference checks remain a separate chunk.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/113/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/113/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    }
  ],
  "reviews": [
    {
      "id": 4210850305,
      "node_id": "PRR_kwDOSNUxQM76_HoB",
      "user": {
        "login": "chatgpt-codex-connector[bot]",
        "id": 199175422,
        "node_id": "BOT_kgDOC98s_g",
        "avatar_url": "https://avatars.githubusercontent.com/in/1144995?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D",
        "html_url": "https://github.com/apps/chatgpt-codex-connector",
        "followers_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/followers",
        "following_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/following{/other_user}",
        "gists_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/subscriptions",
        "organizations_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/orgs",
        "repos_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/repos",
        "events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/events{/privacy}",
        "received_events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/received_events",
        "type": "Bot",
        "user_view_type": "public",
        "site_admin": false
      },
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `f13acaec56`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/113#pullrequestreview-4210850305",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/113",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/113#pullrequestreview-4210850305"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/113"
        }
      },
      "submitted_at": "2026-05-01T10:33:48Z",
      "commit_id": "f13acaec5686e547a2ce5f9616ade13a3ff6dd60"
    },
    {
      "id": 4210863091,
      "node_id": "PRR_kwDOSNUxQM76_Kvz",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?u=9599694aa1ec73a4621b906356073e3fd02d27e4&v=4",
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
      "body": "@codex review",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/113#pullrequestreview-4210863091",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/113",
      "author_association": "OWNER",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/113#pullrequestreview-4210863091"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/113"
        }
      },
      "submitted_at": "2026-05-01T10:39:37Z",
      "commit_id": "77e9df23785084bc4869e1a37f2a6b7bdf26322b"
    }
  ],
  "reviewComments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3172889917",
      "pull_request_review_id": 4210850305,
      "id": 3172889917,
      "node_id": "PRRC_kwDOSNUxQM69HnU9",
      "diff_hunk": "@@ -233,6 +284,20 @@ function validateRequiredBoolean(\n   }\n }\n \n+function validateHumanAnnotation(\n+  entry: AutomationRegistryEntry,\n+  registryPath: string,\n+  errors: Diagnostic[],\n+): void {\n+  if (typeof entry.purpose === \"string\" && /\\bTODO\\b/i.test(entry.purpose)) {",
      "path": "scripts/lib/automation-registry.ts",
      "commit_id": "f13acaec5686e547a2ce5f9616ade13a3ff6dd60",
      "original_commit_id": "f13acaec5686e547a2ce5f9616ade13a3ff6dd60",
      "user": {
        "login": "chatgpt-codex-connector[bot]",
        "id": 199175422,
        "node_id": "BOT_kgDOC98s_g",
        "avatar_url": "https://avatars.githubusercontent.com/in/1144995?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D",
        "html_url": "https://github.com/apps/chatgpt-codex-connector",
        "followers_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/followers",
        "following_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/following{/other_user}",
        "gists_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/subscriptions",
        "organizations_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/orgs",
        "repos_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/repos",
        "events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/events{/privacy}",
        "received_events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/received_events",
        "type": "Bot",
        "user_view_type": "public",
        "site_admin": false
      },
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Restrict TODO rejection to scaffold placeholders**\n\nThe new annotation guard rejects any purpose text containing the standalone word `TODO`, which means legitimate human-authored descriptions like “scan source for TODO comments” will always fail `check:automation-registry` even though they are not scaffolding placeholders. Because this gate blocks commits, it should match only the generated template pattern (for example `^TODO: describe ...`) rather than every occurrence of the word.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-01T10:33:48Z",
      "updated_at": "2026-05-01T10:33:48Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/113#discussion_r3172889917",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/113",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3172889917"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/113#discussion_r3172889917"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/113"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3172889917/reactions",
        "total_count": 0,
        "+1": 0,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "start_line": null,
      "original_start_line": null,
      "start_side": null,
      "line": null,
      "original_line": 292,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 81,
      "position": 1,
      "subject_type": "line"
    }
  ]
}
```

</details>
