---
number: 121
kind: pull-request
type: pull-request
type_locked: false
title: "feat(tools): add repeatable GitHub project setup"
aliases:
  - "feat(tools): add repeatable GitHub project setup"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/121
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-01T11:16:38Z
updated_at: 2026-05-01T11:37:23Z
closed_at: 2026-05-01T11:37:21Z
comments_count: 0
events_count: 5
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-01T11:37:21Z
merge_commit_sha: 6a87c3d037ecf87b2433e4e3e5494f7a48d70592
base_ref: main
head_ref: codex/repeatable-project-setup
review_count: 6
review_comments_count: 6
commit_count: 4
changed_files: 20
additions: 1083
deletions: 0
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

# feat(tools): add repeatable GitHub project setup

Source: https://github.com/Luis85/agentic-workflow/pull/121

## Body

## Summary

- Add `github-project-setup` skill for repeatable GitHub-backed product/project setup.
- Add `npm run project:setup:github` to dry-run or create labels, milestones, and baseline setup issues for new repos.
- Cover repo setup, product setup, optional Obsidian/plugin-shell preparation, P3.express initiation, and GitHub Projects/repository-management setup.
- Add script tests, automation registry entries, script README docs, and generated TypeDoc references.

## Verification

- `npm run project:setup:github -- --project-name "Specorator" --profile obsidian-plugin --dry-run`
- `npm run verify`

## Notes

The script creates labels, milestones, and issues via `gh` when run with `--execute`. GitHub Project board/view configuration is represented as a generated setup issue for now, because repository/project admin settings often require manual confirmation.

## Comments
_No comments._

## Issue Events

```json
[
  {
    "id": 25068808463,
    "node_id": "HRDE_lADOSNUxQM8AAAABBB8KHM8AAAAF1jepDw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25068808463",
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
    "created_at": "2026-05-01T11:37:23Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/121",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/121/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/121/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/121/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/121",
      "id": 4364110364,
      "node_id": "PR_kwDOSNUxQM7XZ2Sg",
      "number": 121,
      "title": "feat(tools): add repeatable GitHub project setup",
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
      "created_at": "2026-05-01T11:16:38Z",
      "updated_at": "2026-05-01T11:37:23Z",
      "closed_at": "2026-05-01T11:37:21Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/121",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/121",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/121.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/121.patch",
        "merged_at": "2026-05-01T11:37:21Z"
      },
      "body": "## Summary\n\n- Add `github-project-setup` skill for repeatable GitHub-backed product/project setup.\n- Add `npm run project:setup:github` to dry-run or create labels, milestones, and baseline setup issues for new repos.\n- Cover repo setup, product setup, optional Obsidian/plugin-shell preparation, P3.express initiation, and GitHub Projects/repository-management setup.\n- Add script tests, automation registry entries, script README docs, and generated TypeDoc references.\n\n## Verification\n\n- `npm run project:setup:github -- --project-name \"Specorator\" --profile obsidian-plugin --dry-run`\n- `npm run verify`\n\n## Notes\n\nThe script creates labels, milestones, and issues via `gh` when run with `--execute`. GitHub Project board/view configuration is represented as a generated setup issue for now, because repository/project admin settings often require manual confirmation.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/121/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/121/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25068807800,
    "node_id": "CE_lADOSNUxQM8AAAABBB8KHM8AAAAF1jemeA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25068807800",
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
    "created_at": "2026-05-01T11:37:21Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/121",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/121/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/121/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/121/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/121",
      "id": 4364110364,
      "node_id": "PR_kwDOSNUxQM7XZ2Sg",
      "number": 121,
      "title": "feat(tools): add repeatable GitHub project setup",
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
      "created_at": "2026-05-01T11:16:38Z",
      "updated_at": "2026-05-01T11:37:23Z",
      "closed_at": "2026-05-01T11:37:21Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/121",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/121",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/121.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/121.patch",
        "merged_at": "2026-05-01T11:37:21Z"
      },
      "body": "## Summary\n\n- Add `github-project-setup` skill for repeatable GitHub-backed product/project setup.\n- Add `npm run project:setup:github` to dry-run or create labels, milestones, and baseline setup issues for new repos.\n- Cover repo setup, product setup, optional Obsidian/plugin-shell preparation, P3.express initiation, and GitHub Projects/repository-management setup.\n- Add script tests, automation registry entries, script README docs, and generated TypeDoc references.\n\n## Verification\n\n- `npm run project:setup:github -- --project-name \"Specorator\" --profile obsidian-plugin --dry-run`\n- `npm run verify`\n\n## Notes\n\nThe script creates labels, milestones, and issues via `gh` when run with `--execute`. GitHub Project board/view configuration is represented as a generated setup issue for now, because repository/project admin settings often require manual confirmation.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/121/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/121/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25068807713,
    "node_id": "ME_lADOSNUxQM8AAAABBB8KHM8AAAAF1jemIQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25068807713",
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
    "commit_id": "6a87c3d037ecf87b2433e4e3e5494f7a48d70592",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/6a87c3d037ecf87b2433e4e3e5494f7a48d70592",
    "created_at": "2026-05-01T11:37:21Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/121",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/121/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/121/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/121/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/121",
      "id": 4364110364,
      "node_id": "PR_kwDOSNUxQM7XZ2Sg",
      "number": 121,
      "title": "feat(tools): add repeatable GitHub project setup",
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
      "created_at": "2026-05-01T11:16:38Z",
      "updated_at": "2026-05-01T11:37:23Z",
      "closed_at": "2026-05-01T11:37:21Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/121",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/121",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/121.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/121.patch",
        "merged_at": "2026-05-01T11:37:21Z"
      },
      "body": "## Summary\n\n- Add `github-project-setup` skill for repeatable GitHub-backed product/project setup.\n- Add `npm run project:setup:github` to dry-run or create labels, milestones, and baseline setup issues for new repos.\n- Cover repo setup, product setup, optional Obsidian/plugin-shell preparation, P3.express initiation, and GitHub Projects/repository-management setup.\n- Add script tests, automation registry entries, script README docs, and generated TypeDoc references.\n\n## Verification\n\n- `npm run project:setup:github -- --project-name \"Specorator\" --profile obsidian-plugin --dry-run`\n- `npm run verify`\n\n## Notes\n\nThe script creates labels, milestones, and issues via `gh` when run with `--execute`. GitHub Project board/view configuration is represented as a generated setup issue for now, because repository/project admin settings often require manual confirmation.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/121/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/121/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25068490370,
    "node_id": "RFRE_lADOSNUxQM8AAAABBB8KHM8AAAAF1jLOgg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25068490370",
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
    "created_at": "2026-05-01T11:18:19Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/121",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/121/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/121/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/121/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/121",
      "id": 4364110364,
      "node_id": "PR_kwDOSNUxQM7XZ2Sg",
      "number": 121,
      "title": "feat(tools): add repeatable GitHub project setup",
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
      "created_at": "2026-05-01T11:16:38Z",
      "updated_at": "2026-05-01T11:37:23Z",
      "closed_at": "2026-05-01T11:37:21Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/121",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/121",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/121.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/121.patch",
        "merged_at": "2026-05-01T11:37:21Z"
      },
      "body": "## Summary\n\n- Add `github-project-setup` skill for repeatable GitHub-backed product/project setup.\n- Add `npm run project:setup:github` to dry-run or create labels, milestones, and baseline setup issues for new repos.\n- Cover repo setup, product setup, optional Obsidian/plugin-shell preparation, P3.express initiation, and GitHub Projects/repository-management setup.\n- Add script tests, automation registry entries, script README docs, and generated TypeDoc references.\n\n## Verification\n\n- `npm run project:setup:github -- --project-name \"Specorator\" --profile obsidian-plugin --dry-run`\n- `npm run verify`\n\n## Notes\n\nThe script creates labels, milestones, and issues via `gh` when run with `--execute`. GitHub Project board/view configuration is represented as a generated setup issue for now, because repository/project admin settings often require manual confirmation.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/121/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/121/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25068468703,
    "node_id": "RTE_lADOSNUxQM8AAAABBB8KHM8AAAAF1jJ53w",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25068468703",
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
    "event": "renamed",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-05-01T11:16:58Z",
    "rename": {
      "from": "Add repeatable GitHub project setup tooling",
      "to": "feat(tools): add repeatable GitHub project setup"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/121",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/121/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/121/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/121/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/121",
      "id": 4364110364,
      "node_id": "PR_kwDOSNUxQM7XZ2Sg",
      "number": 121,
      "title": "feat(tools): add repeatable GitHub project setup",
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
      "created_at": "2026-05-01T11:16:38Z",
      "updated_at": "2026-05-01T11:37:23Z",
      "closed_at": "2026-05-01T11:37:21Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/121",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/121",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/121.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/121.patch",
        "merged_at": "2026-05-01T11:37:21Z"
      },
      "body": "## Summary\n\n- Add `github-project-setup` skill for repeatable GitHub-backed product/project setup.\n- Add `npm run project:setup:github` to dry-run or create labels, milestones, and baseline setup issues for new repos.\n- Cover repo setup, product setup, optional Obsidian/plugin-shell preparation, P3.express initiation, and GitHub Projects/repository-management setup.\n- Add script tests, automation registry entries, script README docs, and generated TypeDoc references.\n\n## Verification\n\n- `npm run project:setup:github -- --project-name \"Specorator\" --profile obsidian-plugin --dry-run`\n- `npm run verify`\n\n## Notes\n\nThe script creates labels, milestones, and issues via `gh` when run with `--execute`. GitHub Project board/view configuration is represented as a generated setup issue for now, because repository/project admin settings often require manual confirmation.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/121/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/121/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  }
]
```

## Reviews

### Review 4210955680

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: b47d730048c34dc4e9f850d1abca3f92d463b08f
- Submitted: 2026-05-01T11:22:01Z
- URL: https://github.com/Luis85/agentic-workflow/pull/121#pullrequestreview-4210955680


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `b47d730048`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4210960795

- Author: Luis85
- State: COMMENTED
- Commit: d2ed1bdcca648a9ccdb1715f6efff475e1395152
- Submitted: 2026-05-01T11:24:38Z
- URL: https://github.com/Luis85/agentic-workflow/pull/121#pullrequestreview-4210960795

_No body._

### Review 4210960843

- Author: Luis85
- State: COMMENTED
- Commit: d2ed1bdcca648a9ccdb1715f6efff475e1395152
- Submitted: 2026-05-01T11:24:39Z
- URL: https://github.com/Luis85/agentic-workflow/pull/121#pullrequestreview-4210960843

_No body._

### Review 4210969781

- Author: Luis85
- State: COMMENTED
- Commit: d2ed1bdcca648a9ccdb1715f6efff475e1395152
- Submitted: 2026-05-01T11:29:19Z
- URL: https://github.com/Luis85/agentic-workflow/pull/121#pullrequestreview-4210969781

@codex review

### Review 4210975620

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: d2ed1bdcca648a9ccdb1715f6efff475e1395152
- Submitted: 2026-05-01T11:32:20Z
- URL: https://github.com/Luis85/agentic-workflow/pull/121#pullrequestreview-4210975620


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `d2ed1bdcca`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4210985674

- Author: Luis85
- State: COMMENTED
- Commit: ce3ebe03d6062ebc95e39a554f3875791d5dbeb2
- Submitted: 2026-05-01T11:36:11Z
- URL: https://github.com/Luis85/agentic-workflow/pull/121#pullrequestreview-4210985674

_No body._

## Review Comments

### Review Comment 3172995158

- Author: chatgpt-codex-connector[bot]
- Path: scripts/lib/github-project-setup.ts
- Line: 277
- Commit: ce3ebe03d6062ebc95e39a554f3875791d5dbeb2
- Created: 2026-05-01T11:22:01Z
- Updated: 2026-05-01T11:22:01Z
- URL: https://github.com/Luis85/agentic-workflow/pull/121#discussion_r3172995158

```diff
@@ -0,0 +1,419 @@
+import { spawnSync } from "node:child_process";
+
+export type ProjectSetupProfile = "generic-product" | "obsidian-plugin";
+
+export type ProjectSetupInput = {
+  projectName: string;
+  profile: ProjectSetupProfile;
+  includeP3: boolean;
+};
+
+export type GitHubLabelSpec = {
+  name: string;
+  color: string;
+  description: string;
+};
+
+export type GitHubMilestoneSpec = {
+  title: string;
+  description: string;
+};
+
+export type GitHubIssueSpec = {
+  title: string;
+  body: string;
+  labels: string[];
+  milestone: string;
+};
+
+export type GitHubProjectSetupPlan = {
+  labels: GitHubLabelSpec[];
+  milestones: GitHubMilestoneSpec[];
+  issues: GitHubIssueSpec[];
+};
+
+const baseLabels: GitHubLabelSpec[] = [
+  { name: "setup", color: "0E8A16", description: "Repository setup and project foundations" },
+  { name: "github", color: "5319E7", description: "GitHub configuration, templates, and collaboration workflow" },
+  { name: "ci", color: "1D76DB", description: "Continuous integration and automated checks" },
+  { name: "release", color: "FBCA04", description: "Versioning, packaging, and release automation" },
+  { name: "product", color: "0E8A16", description: "Product strategy, vision, PRD, and scope" },
+  { name: "prd", color: "BFDADC", description: "Product requirements documents" },
+  { name: "use-cases", color: "F9D0C4", description: "Use cases, scenarios, and user workflows" },
+  { name: "ux-research", color: "D4C5F9", description: "User research, personas, journeys, and UX inputs" },
+  { name: "architecture", color: "C5DEF5", description: "Architecture decisions and system boundaries" },
+  { name: "ui", color: "D4C5F9", description: "User interface and frontend application work" },
+  { name: "testing", color: "006B75", description: "Tests, test harnesses, and verification strategy" },
+  { name: "traceability", color: "C2E0C6", description: "Requirement IDs, mappings, and acceptance traceability" },
+  { name: "documentation", color: "0075CA", description: "Improvements or additions to documentation" },
+  { name: "pages", color: "0366D6", description: "GitHub Pages and public site work" },
+];
+
+const p3Labels: GitHubLabelSpec[] = [
+  { name: "p3-express", color: "0052CC", description: "P3.express project management activities" },
+  { name: "project-management", color: "5319E7", description: "Project governance, coordination, decision gates, and registers" },
+  { name: "governance", color: "B60205", description: "Roles, decisions, approvals, and management controls" },
+  { name: "risk", color: "D93F0B", description: "Risks, issues, responses, and follow-up actions" },
+  { name: "decision-gate", color: "FBCA04", description: "Go/no-go gates and approval checkpoints" },
+];
+
+const pluginLabels: GitHubLabelSpec[] = [
+  { name: "plugin-shell", color: "BFD4F2", description: "Plugin shell architecture and foundation" },
+  { name: "tooling", color: "FEF2C0", description: "Developer tooling, linting, formatting, and documentation generation" },
+  { name: "marketplace", color: "F9D0C4", description: "Marketplace readiness and packaging requirements" },
+];
+
+/**
+ * Build a GitHub-native project setup plan for a new product repository.
+ *
+ * @param input - Product name, project profile, and governance options.
+ * @returns Labels, milestones, and issues to create in GitHub.
+ */
+export function buildGitHubProjectSetupPlan(input: ProjectSetupInput): GitHubProjectSetupPlan {
+  const labels = dedupeLabels([...baseLabels, ...(input.includeP3 ? p3Labels : []), ...(input.profile === "obsidian-plugin" ? pluginLabels : [])]);
+  const milestones = [
+    {
+      title: "v1 repo setup",
+      description: "Repository and GitHub work environment needed before product development starts.",
+    },
+    {
+      title: "v1 product setup",
+      description: "Product vision, PRDs, use cases, UX/design inputs, architecture inputs, and traceability baseline.",
+    },
+    ...(input.profile === "obsidian-plugin"
+      ? [
+          {
+            title: "v1 plugin shell",
+            description: "Plugin architecture, tooling, isolated UI shell, and marketplace-ready foundations before feature development.",
+          },
+        ]
+      : []),
+    ...(input.includeP3
+      ? [
+          {
+            title: "P3 project initiation",
+            description: "P3.express A01-A09 project initiation activities up to kickoff, plus startup communication planning.",
+          },
+        ]
+      : []),
+  ];
+
+  return {
+    labels,
+    milestones,
+    issues: [
+      ...repoSetupIssues(input),
+      ...productSetupIssues(input),
+      ...(input.profile === "obsidian-plugin" ? pluginShellIssues(input) : []),
+      ...(input.includeP3 ? p3InitiationIssues(input) : []),
+    ],
+  };
+}
+
+/**
+ * Render a project setup plan as Markdown for review or dry-run output.
+ *
+ * @param plan - GitHub setup plan.
+ * @returns Markdown summary.
+ */
+export function renderGitHubProjectSetupPlan(plan: GitHubProjectSetupPlan): string {
+  return [
+    "# GitHub Project Setup Plan",
+    "",
+    "## Labels",
+    ...plan.labels.map((label) => `- \`${label.name}\` - ${label.description}`),
+    "",
+    "## Milestones",
+    ...plan.milestones.map((milestone) => `- \`${milestone.title}\` - ${milestone.description}`),
+    "",
+    "## Issues",
+    ...plan.issues.map((issue) => `- \`${issue.milestone}\` / ${issue.title}`),
+    "",
+  ].join("\n");
+}
+
+/**
+ * Apply a project setup plan to a GitHub repository with the GitHub CLI.
+ *
+ * Existing labels are updated only when the local `gh label create` command
+ * supports `--force`; otherwise existing labels are left in place.
+ *
+ * @param repo - Repository in `owner/name` form.
+ * @param plan - Project setup plan to create.
+ */
+export function applyGitHubProjectSetupPlan(repo: string, plan: GitHubProjectSetupPlan): void {
+  for (const label of plan.labels) {
+    runGh(["label", "create", label.name, "--repo", repo, "--color", label.color, "--description", label.description, "--force"]);
+  }
+  for (const milestone of plan.milestones) {
+    runGh(["api", `repos/${repo}/milestones`, "-f", `title=${milestone.title}`, "-f", `description=${milestone.description}`]);
+  }
+  for (const issue of plan.issues) {
+    runGh([
+      "issue",
+      "create",
+      "--repo",
+      repo,
+      "--title",
+      issue.title,
+      "--body",
+      issue.body,
+      "--label",
+      issue.labels.join(","),
+      "--milestone",
+      issue.milestone,
+    ]);
+  }
+}
+
+function runGh(args: string[]): void {
+  const result = spawnSync("gh", args, { stdio: "inherit", windowsHide: true });
+  if (result.error) throw result.error;
+  if (result.status !== 0) {
+    throw new Error(`gh ${args.join(" ")} failed with status ${result.status}`);
+  }
+}
+
+function repoSetupIssues(input: ProjectSetupInput): GitHubIssueSpec[] {
+  return [
+    issue("v1 repo setup", "Objective: make the GitHub work environment ready for development", ["setup", "github"], [
+      "## Objective",
+      "",
+      `Prepare the ${input.projectName} GitHub repository so product development can start smoothly once the setup backlog is complete.`,
+      "",
+      "## Deliverables",
+      "",
+      "- Repository identity, README, license, and contribution docs.",
+      "- Issue and pull request templates.",
+      "- Labels, milestones, and project-management conventions.",
+      "- CI verification workflow.",
+      "- Release/package workflow.",
+      "- Dependency and security maintenance.",
+      "- Local development documentation.",
+      "- GitHub Pages product entry point.",
+      "",
+      "## Acceptance Criteria",
+      "",
+      "- Contributors can clone, install, verify, and open a PR from documented instructions.",
+      "- Issues and PRs collect the information needed for planning and review.",
+      "- GitHub milestones and labels reflect the product setup model.",
+      "- The public README links to product, engineering, and contribution entry points.",
+    ]),
+    issue("v1 repo setup", "Add repository identity, README, license, and baseline documentation", ["setup", "documentation"], [
+      "## Goal",
+      "",
+      "Give the repository a clear public identity and enough baseline documentation for collaborators to understand the product and how work happens.",
+      "",
+      "## Acceptance Criteria",
+      "",
+      "- README explains the product, status, and development entry points.",
+      "- License and contribution expectations are visible from the repository root.",
+      "- README links to product vision, PRDs, use cases, product page, and development docs once available.",
+    ]),
+    issue("v1 repo setup", "Set up GitHub issue templates, PR template, labels, and milestone conventions", ["setup", "github", "documentation"], [
+      "## Goal",
+      "",
+      "Make GitHub usable as the planning and review workspace before implementation begins.",
+      "",
+      "## Acceptance Criteria",
+      "",
+      "- Issue templates exist for product tasks, bugs, feature requests, decisions, and setup work.",
+      "- PR template asks for summary, linked issue, verification, screenshots when UI changes, and risks.",
+      "- Label and milestone conventions are documented.",
+    ]),
+    issue("v1 repo setup", "Configure GitHub Projects, repository features, and management views", ["setup", "github", "project-management"], [
```

**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Include project-management label for --no-p3 plans**

When `includeP3` is false, `buildGitHubProjectSetupPlan` omits `p3Labels` (which defines `project-management`) but `repoSetupIssues` still emits an issue labeled `project-management`. This makes the generated plan internally inconsistent for the advertised `--no-p3` mode: applying it will either fail when creating that issue or create an unplanned label with default metadata, so `--no-p3` cannot reliably produce the intended setup.

Useful? React with 👍 / 👎.

### Review Comment 3172995160

- Author: chatgpt-codex-connector[bot]
- Path: scripts/lib/github-project-setup.ts
- Line: 151
- Commit: ce3ebe03d6062ebc95e39a554f3875791d5dbeb2
- Created: 2026-05-01T11:22:01Z
- Updated: 2026-05-01T11:22:01Z
- URL: https://github.com/Luis85/agentic-workflow/pull/121#discussion_r3172995160

```diff
@@ -0,0 +1,419 @@
+import { spawnSync } from "node:child_process";
+
+export type ProjectSetupProfile = "generic-product" | "obsidian-plugin";
+
+export type ProjectSetupInput = {
+  projectName: string;
+  profile: ProjectSetupProfile;
+  includeP3: boolean;
+};
+
+export type GitHubLabelSpec = {
+  name: string;
+  color: string;
+  description: string;
+};
+
+export type GitHubMilestoneSpec = {
+  title: string;
+  description: string;
+};
+
+export type GitHubIssueSpec = {
+  title: string;
+  body: string;
+  labels: string[];
+  milestone: string;
+};
+
+export type GitHubProjectSetupPlan = {
+  labels: GitHubLabelSpec[];
+  milestones: GitHubMilestoneSpec[];
+  issues: GitHubIssueSpec[];
+};
+
+const baseLabels: GitHubLabelSpec[] = [
+  { name: "setup", color: "0E8A16", description: "Repository setup and project foundations" },
+  { name: "github", color: "5319E7", description: "GitHub configuration, templates, and collaboration workflow" },
+  { name: "ci", color: "1D76DB", description: "Continuous integration and automated checks" },
+  { name: "release", color: "FBCA04", description: "Versioning, packaging, and release automation" },
+  { name: "product", color: "0E8A16", description: "Product strategy, vision, PRD, and scope" },
+  { name: "prd", color: "BFDADC", description: "Product requirements documents" },
+  { name: "use-cases", color: "F9D0C4", description: "Use cases, scenarios, and user workflows" },
+  { name: "ux-research", color: "D4C5F9", description: "User research, personas, journeys, and UX inputs" },
+  { name: "architecture", color: "C5DEF5", description: "Architecture decisions and system boundaries" },
+  { name: "ui", color: "D4C5F9", description: "User interface and frontend application work" },
+  { name: "testing", color: "006B75", description: "Tests, test harnesses, and verification strategy" },
+  { name: "traceability", color: "C2E0C6", description: "Requirement IDs, mappings, and acceptance traceability" },
+  { name: "documentation", color: "0075CA", description: "Improvements or additions to documentation" },
+  { name: "pages", color: "0366D6", description: "GitHub Pages and public site work" },
+];
+
+const p3Labels: GitHubLabelSpec[] = [
+  { name: "p3-express", color: "0052CC", description: "P3.express project management activities" },
+  { name: "project-management", color: "5319E7", description: "Project governance, coordination, decision gates, and registers" },
+  { name: "governance", color: "B60205", description: "Roles, decisions, approvals, and management controls" },
+  { name: "risk", color: "D93F0B", description: "Risks, issues, responses, and follow-up actions" },
+  { name: "decision-gate", color: "FBCA04", description: "Go/no-go gates and approval checkpoints" },
+];
+
+const pluginLabels: GitHubLabelSpec[] = [
+  { name: "plugin-shell", color: "BFD4F2", description: "Plugin shell architecture and foundation" },
+  { name: "tooling", color: "FEF2C0", description: "Developer tooling, linting, formatting, and documentation generation" },
+  { name: "marketplace", color: "F9D0C4", description: "Marketplace readiness and packaging requirements" },
+];
+
+/**
+ * Build a GitHub-native project setup plan for a new product repository.
+ *
+ * @param input - Product name, project profile, and governance options.
+ * @returns Labels, milestones, and issues to create in GitHub.
+ */
+export function buildGitHubProjectSetupPlan(input: ProjectSetupInput): GitHubProjectSetupPlan {
+  const labels = dedupeLabels([...baseLabels, ...(input.includeP3 ? p3Labels : []), ...(input.profile === "obsidian-plugin" ? pluginLabels : [])]);
+  const milestones = [
+    {
+      title: "v1 repo setup",
+      description: "Repository and GitHub work environment needed before product development starts.",
+    },
+    {
+      title: "v1 product setup",
+      description: "Product vision, PRDs, use cases, UX/design inputs, architecture inputs, and traceability baseline.",
+    },
+    ...(input.profile === "obsidian-plugin"
+      ? [
+          {
+            title: "v1 plugin shell",
+            description: "Plugin architecture, tooling, isolated UI shell, and marketplace-ready foundations before feature development.",
+          },
+        ]
+      : []),
+    ...(input.includeP3
+      ? [
+          {
+            title: "P3 project initiation",
+            description: "P3.express A01-A09 project initiation activities up to kickoff, plus startup communication planning.",
+          },
+        ]
+      : []),
+  ];
+
+  return {
+    labels,
+    milestones,
+    issues: [
+      ...repoSetupIssues(input),
+      ...productSetupIssues(input),
+      ...(input.profile === "obsidian-plugin" ? pluginShellIssues(input) : []),
+      ...(input.includeP3 ? p3InitiationIssues(input) : []),
+    ],
+  };
+}
+
+/**
+ * Render a project setup plan as Markdown for review or dry-run output.
+ *
+ * @param plan - GitHub setup plan.
+ * @returns Markdown summary.
+ */
+export function renderGitHubProjectSetupPlan(plan: GitHubProjectSetupPlan): string {
+  return [
+    "# GitHub Project Setup Plan",
+    "",
+    "## Labels",
+    ...plan.labels.map((label) => `- \`${label.name}\` - ${label.description}`),
+    "",
+    "## Milestones",
+    ...plan.milestones.map((milestone) => `- \`${milestone.title}\` - ${milestone.description}`),
+    "",
+    "## Issues",
+    ...plan.issues.map((issue) => `- \`${issue.milestone}\` / ${issue.title}`),
+    "",
+  ].join("\n");
+}
+
+/**
+ * Apply a project setup plan to a GitHub repository with the GitHub CLI.
+ *
+ * Existing labels are updated only when the local `gh label create` command
+ * supports `--force`; otherwise existing labels are left in place.
+ *
+ * @param repo - Repository in `owner/name` form.
+ * @param plan - Project setup plan to create.
+ */
+export function applyGitHubProjectSetupPlan(repo: string, plan: GitHubProjectSetupPlan): void {
+  for (const label of plan.labels) {
+    runGh(["label", "create", label.name, "--repo", repo, "--color", label.color, "--description", label.description, "--force"]);
+  }
+  for (const milestone of plan.milestones) {
+    runGh(["api", `repos/${repo}/milestones`, "-f", `title=${milestone.title}`, "-f", `description=${milestone.description}`]);
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Make milestone creation idempotent before execute reruns**

The execute path always calls `gh api repos/<repo>/milestones -f title=...` for every milestone without checking whether it already exists, so rerunning setup (or retrying after a partial run) will hit validation errors and abort the workflow. This conflicts with the commit’s repeatable-setup goal and can leave repositories in a half-applied state after the second run.

Useful? React with 👍 / 👎.

### Review Comment 3173000513

- Author: Luis85
- Path: scripts/lib/github-project-setup.ts
- Line: 151
- Commit: ce3ebe03d6062ebc95e39a554f3875791d5dbeb2
- Created: 2026-05-01T11:24:38Z
- Updated: 2026-05-01T11:24:38Z
- URL: https://github.com/Luis85/agentic-workflow/pull/121#discussion_r3173000513

```diff
@@ -0,0 +1,419 @@
+import { spawnSync } from "node:child_process";
+
+export type ProjectSetupProfile = "generic-product" | "obsidian-plugin";
+
+export type ProjectSetupInput = {
+  projectName: string;
+  profile: ProjectSetupProfile;
+  includeP3: boolean;
+};
+
+export type GitHubLabelSpec = {
+  name: string;
+  color: string;
+  description: string;
+};
+
+export type GitHubMilestoneSpec = {
+  title: string;
+  description: string;
+};
+
+export type GitHubIssueSpec = {
+  title: string;
+  body: string;
+  labels: string[];
+  milestone: string;
+};
+
+export type GitHubProjectSetupPlan = {
+  labels: GitHubLabelSpec[];
+  milestones: GitHubMilestoneSpec[];
+  issues: GitHubIssueSpec[];
+};
+
+const baseLabels: GitHubLabelSpec[] = [
+  { name: "setup", color: "0E8A16", description: "Repository setup and project foundations" },
+  { name: "github", color: "5319E7", description: "GitHub configuration, templates, and collaboration workflow" },
+  { name: "ci", color: "1D76DB", description: "Continuous integration and automated checks" },
+  { name: "release", color: "FBCA04", description: "Versioning, packaging, and release automation" },
+  { name: "product", color: "0E8A16", description: "Product strategy, vision, PRD, and scope" },
+  { name: "prd", color: "BFDADC", description: "Product requirements documents" },
+  { name: "use-cases", color: "F9D0C4", description: "Use cases, scenarios, and user workflows" },
+  { name: "ux-research", color: "D4C5F9", description: "User research, personas, journeys, and UX inputs" },
+  { name: "architecture", color: "C5DEF5", description: "Architecture decisions and system boundaries" },
+  { name: "ui", color: "D4C5F9", description: "User interface and frontend application work" },
+  { name: "testing", color: "006B75", description: "Tests, test harnesses, and verification strategy" },
+  { name: "traceability", color: "C2E0C6", description: "Requirement IDs, mappings, and acceptance traceability" },
+  { name: "documentation", color: "0075CA", description: "Improvements or additions to documentation" },
+  { name: "pages", color: "0366D6", description: "GitHub Pages and public site work" },
+];
+
+const p3Labels: GitHubLabelSpec[] = [
+  { name: "p3-express", color: "0052CC", description: "P3.express project management activities" },
+  { name: "project-management", color: "5319E7", description: "Project governance, coordination, decision gates, and registers" },
+  { name: "governance", color: "B60205", description: "Roles, decisions, approvals, and management controls" },
+  { name: "risk", color: "D93F0B", description: "Risks, issues, responses, and follow-up actions" },
+  { name: "decision-gate", color: "FBCA04", description: "Go/no-go gates and approval checkpoints" },
+];
+
+const pluginLabels: GitHubLabelSpec[] = [
+  { name: "plugin-shell", color: "BFD4F2", description: "Plugin shell architecture and foundation" },
+  { name: "tooling", color: "FEF2C0", description: "Developer tooling, linting, formatting, and documentation generation" },
+  { name: "marketplace", color: "F9D0C4", description: "Marketplace readiness and packaging requirements" },
+];
+
+/**
+ * Build a GitHub-native project setup plan for a new product repository.
+ *
+ * @param input - Product name, project profile, and governance options.
+ * @returns Labels, milestones, and issues to create in GitHub.
+ */
+export function buildGitHubProjectSetupPlan(input: ProjectSetupInput): GitHubProjectSetupPlan {
+  const labels = dedupeLabels([...baseLabels, ...(input.includeP3 ? p3Labels : []), ...(input.profile === "obsidian-plugin" ? pluginLabels : [])]);
+  const milestones = [
+    {
+      title: "v1 repo setup",
+      description: "Repository and GitHub work environment needed before product development starts.",
+    },
+    {
+      title: "v1 product setup",
+      description: "Product vision, PRDs, use cases, UX/design inputs, architecture inputs, and traceability baseline.",
+    },
+    ...(input.profile === "obsidian-plugin"
+      ? [
+          {
+            title: "v1 plugin shell",
+            description: "Plugin architecture, tooling, isolated UI shell, and marketplace-ready foundations before feature development.",
+          },
+        ]
+      : []),
+    ...(input.includeP3
+      ? [
+          {
+            title: "P3 project initiation",
+            description: "P3.express A01-A09 project initiation activities up to kickoff, plus startup communication planning.",
+          },
+        ]
+      : []),
+  ];
+
+  return {
+    labels,
+    milestones,
+    issues: [
+      ...repoSetupIssues(input),
+      ...productSetupIssues(input),
+      ...(input.profile === "obsidian-plugin" ? pluginShellIssues(input) : []),
+      ...(input.includeP3 ? p3InitiationIssues(input) : []),
+    ],
+  };
+}
+
+/**
+ * Render a project setup plan as Markdown for review or dry-run output.
+ *
+ * @param plan - GitHub setup plan.
+ * @returns Markdown summary.
+ */
+export function renderGitHubProjectSetupPlan(plan: GitHubProjectSetupPlan): string {
+  return [
+    "# GitHub Project Setup Plan",
+    "",
+    "## Labels",
+    ...plan.labels.map((label) => `- \`${label.name}\` - ${label.description}`),
+    "",
+    "## Milestones",
+    ...plan.milestones.map((milestone) => `- \`${milestone.title}\` - ${milestone.description}`),
+    "",
+    "## Issues",
+    ...plan.issues.map((issue) => `- \`${issue.milestone}\` / ${issue.title}`),
+    "",
+  ].join("\n");
+}
+
+/**
+ * Apply a project setup plan to a GitHub repository with the GitHub CLI.
+ *
+ * Existing labels are updated only when the local `gh label create` command
+ * supports `--force`; otherwise existing labels are left in place.
+ *
+ * @param repo - Repository in `owner/name` form.
+ * @param plan - Project setup plan to create.
+ */
+export function applyGitHubProjectSetupPlan(repo: string, plan: GitHubProjectSetupPlan): void {
+  for (const label of plan.labels) {
+    runGh(["label", "create", label.name, "--repo", repo, "--color", label.color, "--description", label.description, "--force"]);
+  }
+  for (const milestone of plan.milestones) {
+    runGh(["api", `repos/${repo}/milestones`, "-f", `title=${milestone.title}`, "-f", `description=${milestone.description}`]);
```

Addressed in d2ed1bd. Milestone creation now reads existing milestones, including closed milestones, and skips creation when the title already exists so reruns and partial retries do not fail at that step. Verification: `npm run verify`.

### Review Comment 3173000551

- Author: Luis85
- Path: scripts/lib/github-project-setup.ts
- Line: 277
- Commit: ce3ebe03d6062ebc95e39a554f3875791d5dbeb2
- Created: 2026-05-01T11:24:39Z
- Updated: 2026-05-01T11:24:40Z
- URL: https://github.com/Luis85/agentic-workflow/pull/121#discussion_r3173000551

```diff
@@ -0,0 +1,419 @@
+import { spawnSync } from "node:child_process";
+
+export type ProjectSetupProfile = "generic-product" | "obsidian-plugin";
+
+export type ProjectSetupInput = {
+  projectName: string;
+  profile: ProjectSetupProfile;
+  includeP3: boolean;
+};
+
+export type GitHubLabelSpec = {
+  name: string;
+  color: string;
+  description: string;
+};
+
+export type GitHubMilestoneSpec = {
+  title: string;
+  description: string;
+};
+
+export type GitHubIssueSpec = {
+  title: string;
+  body: string;
+  labels: string[];
+  milestone: string;
+};
+
+export type GitHubProjectSetupPlan = {
+  labels: GitHubLabelSpec[];
+  milestones: GitHubMilestoneSpec[];
+  issues: GitHubIssueSpec[];
+};
+
+const baseLabels: GitHubLabelSpec[] = [
+  { name: "setup", color: "0E8A16", description: "Repository setup and project foundations" },
+  { name: "github", color: "5319E7", description: "GitHub configuration, templates, and collaboration workflow" },
+  { name: "ci", color: "1D76DB", description: "Continuous integration and automated checks" },
+  { name: "release", color: "FBCA04", description: "Versioning, packaging, and release automation" },
+  { name: "product", color: "0E8A16", description: "Product strategy, vision, PRD, and scope" },
+  { name: "prd", color: "BFDADC", description: "Product requirements documents" },
+  { name: "use-cases", color: "F9D0C4", description: "Use cases, scenarios, and user workflows" },
+  { name: "ux-research", color: "D4C5F9", description: "User research, personas, journeys, and UX inputs" },
+  { name: "architecture", color: "C5DEF5", description: "Architecture decisions and system boundaries" },
+  { name: "ui", color: "D4C5F9", description: "User interface and frontend application work" },
+  { name: "testing", color: "006B75", description: "Tests, test harnesses, and verification strategy" },
+  { name: "traceability", color: "C2E0C6", description: "Requirement IDs, mappings, and acceptance traceability" },
+  { name: "documentation", color: "0075CA", description: "Improvements or additions to documentation" },
+  { name: "pages", color: "0366D6", description: "GitHub Pages and public site work" },
+];
+
+const p3Labels: GitHubLabelSpec[] = [
+  { name: "p3-express", color: "0052CC", description: "P3.express project management activities" },
+  { name: "project-management", color: "5319E7", description: "Project governance, coordination, decision gates, and registers" },
+  { name: "governance", color: "B60205", description: "Roles, decisions, approvals, and management controls" },
+  { name: "risk", color: "D93F0B", description: "Risks, issues, responses, and follow-up actions" },
+  { name: "decision-gate", color: "FBCA04", description: "Go/no-go gates and approval checkpoints" },
+];
+
+const pluginLabels: GitHubLabelSpec[] = [
+  { name: "plugin-shell", color: "BFD4F2", description: "Plugin shell architecture and foundation" },
+  { name: "tooling", color: "FEF2C0", description: "Developer tooling, linting, formatting, and documentation generation" },
+  { name: "marketplace", color: "F9D0C4", description: "Marketplace readiness and packaging requirements" },
+];
+
+/**
+ * Build a GitHub-native project setup plan for a new product repository.
+ *
+ * @param input - Product name, project profile, and governance options.
+ * @returns Labels, milestones, and issues to create in GitHub.
+ */
+export function buildGitHubProjectSetupPlan(input: ProjectSetupInput): GitHubProjectSetupPlan {
+  const labels = dedupeLabels([...baseLabels, ...(input.includeP3 ? p3Labels : []), ...(input.profile === "obsidian-plugin" ? pluginLabels : [])]);
+  const milestones = [
+    {
+      title: "v1 repo setup",
+      description: "Repository and GitHub work environment needed before product development starts.",
+    },
+    {
+      title: "v1 product setup",
+      description: "Product vision, PRDs, use cases, UX/design inputs, architecture inputs, and traceability baseline.",
+    },
+    ...(input.profile === "obsidian-plugin"
+      ? [
+          {
+            title: "v1 plugin shell",
+            description: "Plugin architecture, tooling, isolated UI shell, and marketplace-ready foundations before feature development.",
+          },
+        ]
+      : []),
+    ...(input.includeP3
+      ? [
+          {
+            title: "P3 project initiation",
+            description: "P3.express A01-A09 project initiation activities up to kickoff, plus startup communication planning.",
+          },
+        ]
+      : []),
+  ];
+
+  return {
+    labels,
+    milestones,
+    issues: [
+      ...repoSetupIssues(input),
+      ...productSetupIssues(input),
+      ...(input.profile === "obsidian-plugin" ? pluginShellIssues(input) : []),
+      ...(input.includeP3 ? p3InitiationIssues(input) : []),
+    ],
+  };
+}
+
+/**
+ * Render a project setup plan as Markdown for review or dry-run output.
+ *
+ * @param plan - GitHub setup plan.
+ * @returns Markdown summary.
+ */
+export function renderGitHubProjectSetupPlan(plan: GitHubProjectSetupPlan): string {
+  return [
+    "# GitHub Project Setup Plan",
+    "",
+    "## Labels",
+    ...plan.labels.map((label) => `- \`${label.name}\` - ${label.description}`),
+    "",
+    "## Milestones",
+    ...plan.milestones.map((milestone) => `- \`${milestone.title}\` - ${milestone.description}`),
+    "",
+    "## Issues",
+    ...plan.issues.map((issue) => `- \`${issue.milestone}\` / ${issue.title}`),
+    "",
+  ].join("\n");
+}
+
+/**
+ * Apply a project setup plan to a GitHub repository with the GitHub CLI.
+ *
+ * Existing labels are updated only when the local `gh label create` command
+ * supports `--force`; otherwise existing labels are left in place.
+ *
+ * @param repo - Repository in `owner/name` form.
+ * @param plan - Project setup plan to create.
+ */
+export function applyGitHubProjectSetupPlan(repo: string, plan: GitHubProjectSetupPlan): void {
+  for (const label of plan.labels) {
+    runGh(["label", "create", label.name, "--repo", repo, "--color", label.color, "--description", label.description, "--force"]);
+  }
+  for (const milestone of plan.milestones) {
+    runGh(["api", `repos/${repo}/milestones`, "-f", `title=${milestone.title}`, "-f", `description=${milestone.description}`]);
+  }
+  for (const issue of plan.issues) {
+    runGh([
+      "issue",
+      "create",
+      "--repo",
+      repo,
+      "--title",
+      issue.title,
+      "--body",
+      issue.body,
+      "--label",
+      issue.labels.join(","),
+      "--milestone",
+      issue.milestone,
+    ]);
+  }
+}
+
+function runGh(args: string[]): void {
+  const result = spawnSync("gh", args, { stdio: "inherit", windowsHide: true });
+  if (result.error) throw result.error;
+  if (result.status !== 0) {
+    throw new Error(`gh ${args.join(" ")} failed with status ${result.status}`);
+  }
+}
+
+function repoSetupIssues(input: ProjectSetupInput): GitHubIssueSpec[] {
+  return [
+    issue("v1 repo setup", "Objective: make the GitHub work environment ready for development", ["setup", "github"], [
+      "## Objective",
+      "",
+      `Prepare the ${input.projectName} GitHub repository so product development can start smoothly once the setup backlog is complete.`,
+      "",
+      "## Deliverables",
+      "",
+      "- Repository identity, README, license, and contribution docs.",
+      "- Issue and pull request templates.",
+      "- Labels, milestones, and project-management conventions.",
+      "- CI verification workflow.",
+      "- Release/package workflow.",
+      "- Dependency and security maintenance.",
+      "- Local development documentation.",
+      "- GitHub Pages product entry point.",
+      "",
+      "## Acceptance Criteria",
+      "",
+      "- Contributors can clone, install, verify, and open a PR from documented instructions.",
+      "- Issues and PRs collect the information needed for planning and review.",
+      "- GitHub milestones and labels reflect the product setup model.",
+      "- The public README links to product, engineering, and contribution entry points.",
+    ]),
+    issue("v1 repo setup", "Add repository identity, README, license, and baseline documentation", ["setup", "documentation"], [
+      "## Goal",
+      "",
+      "Give the repository a clear public identity and enough baseline documentation for collaborators to understand the product and how work happens.",
+      "",
+      "## Acceptance Criteria",
+      "",
+      "- README explains the product, status, and development entry points.",
+      "- License and contribution expectations are visible from the repository root.",
+      "- README links to product vision, PRDs, use cases, product page, and development docs once available.",
+    ]),
+    issue("v1 repo setup", "Set up GitHub issue templates, PR template, labels, and milestone conventions", ["setup", "github", "documentation"], [
+      "## Goal",
+      "",
+      "Make GitHub usable as the planning and review workspace before implementation begins.",
+      "",
+      "## Acceptance Criteria",
+      "",
+      "- Issue templates exist for product tasks, bugs, feature requests, decisions, and setup work.",
+      "- PR template asks for summary, linked issue, verification, screenshots when UI changes, and risks.",
+      "- Label and milestone conventions are documented.",
+    ]),
+    issue("v1 repo setup", "Configure GitHub Projects, repository features, and management views", ["setup", "github", "project-management"], [
```

Addressed in d2ed1bd. `project-management` is now part of the base label set so `--no-p3` plans cannot reference an undeclared label. Added coverage that every generated issue references declared labels and milestones. Verification: `npm run verify`.

### Review Comment 3173016396

- Author: chatgpt-codex-connector[bot]
- Path: scripts/lib/github-project-setup.ts
- Line: 158
- Commit: ce3ebe03d6062ebc95e39a554f3875791d5dbeb2
- Created: 2026-05-01T11:32:20Z
- Updated: 2026-05-01T11:32:20Z
- URL: https://github.com/Luis85/agentic-workflow/pull/121#discussion_r3173016396

```diff
@@ -0,0 +1,437 @@
+import { spawnSync } from "node:child_process";
+
+export type ProjectSetupProfile = "generic-product" | "obsidian-plugin";
+
+export type ProjectSetupInput = {
+  projectName: string;
+  profile: ProjectSetupProfile;
+  includeP3: boolean;
+};
+
+export type GitHubLabelSpec = {
+  name: string;
+  color: string;
+  description: string;
+};
+
+export type GitHubMilestoneSpec = {
+  title: string;
+  description: string;
+};
+
+export type GitHubIssueSpec = {
+  title: string;
+  body: string;
+  labels: string[];
+  milestone: string;
+};
+
+export type GitHubProjectSetupPlan = {
+  labels: GitHubLabelSpec[];
+  milestones: GitHubMilestoneSpec[];
+  issues: GitHubIssueSpec[];
+};
+
+const baseLabels: GitHubLabelSpec[] = [
+  { name: "setup", color: "0E8A16", description: "Repository setup and project foundations" },
+  { name: "github", color: "5319E7", description: "GitHub configuration, templates, and collaboration workflow" },
+  { name: "project-management", color: "5319E7", description: "Project governance, coordination, decision gates, and registers" },
+  { name: "ci", color: "1D76DB", description: "Continuous integration and automated checks" },
+  { name: "release", color: "FBCA04", description: "Versioning, packaging, and release automation" },
+  { name: "product", color: "0E8A16", description: "Product strategy, vision, PRD, and scope" },
+  { name: "prd", color: "BFDADC", description: "Product requirements documents" },
+  { name: "use-cases", color: "F9D0C4", description: "Use cases, scenarios, and user workflows" },
+  { name: "ux-research", color: "D4C5F9", description: "User research, personas, journeys, and UX inputs" },
+  { name: "architecture", color: "C5DEF5", description: "Architecture decisions and system boundaries" },
+  { name: "ui", color: "D4C5F9", description: "User interface and frontend application work" },
+  { name: "testing", color: "006B75", description: "Tests, test harnesses, and verification strategy" },
+  { name: "traceability", color: "C2E0C6", description: "Requirement IDs, mappings, and acceptance traceability" },
+  { name: "documentation", color: "0075CA", description: "Improvements or additions to documentation" },
+  { name: "pages", color: "0366D6", description: "GitHub Pages and public site work" },
+];
+
+const p3Labels: GitHubLabelSpec[] = [
+  { name: "p3-express", color: "0052CC", description: "P3.express project management activities" },
+  { name: "governance", color: "B60205", description: "Roles, decisions, approvals, and management controls" },
+  { name: "risk", color: "D93F0B", description: "Risks, issues, responses, and follow-up actions" },
+  { name: "decision-gate", color: "FBCA04", description: "Go/no-go gates and approval checkpoints" },
+];
+
+const pluginLabels: GitHubLabelSpec[] = [
+  { name: "plugin-shell", color: "BFD4F2", description: "Plugin shell architecture and foundation" },
+  { name: "tooling", color: "FEF2C0", description: "Developer tooling, linting, formatting, and documentation generation" },
+  { name: "marketplace", color: "F9D0C4", description: "Marketplace readiness and packaging requirements" },
+];
+
+/**
+ * Build a GitHub-native project setup plan for a new product repository.
+ *
+ * @param input - Product name, project profile, and governance options.
+ * @returns Labels, milestones, and issues to create in GitHub.
+ */
+export function buildGitHubProjectSetupPlan(input: ProjectSetupInput): GitHubProjectSetupPlan {
+  const labels = dedupeLabels([...baseLabels, ...(input.includeP3 ? p3Labels : []), ...(input.profile === "obsidian-plugin" ? pluginLabels : [])]);
+  const milestones = [
+    {
+      title: "v1 repo setup",
+      description: "Repository and GitHub work environment needed before product development starts.",
+    },
+    {
+      title: "v1 product setup",
+      description: "Product vision, PRDs, use cases, UX/design inputs, architecture inputs, and traceability baseline.",
+    },
+    ...(input.profile === "obsidian-plugin"
+      ? [
+          {
+            title: "v1 plugin shell",
+            description: "Plugin architecture, tooling, isolated UI shell, and marketplace-ready foundations before feature development.",
+          },
+        ]
+      : []),
+    ...(input.includeP3
+      ? [
+          {
+            title: "P3 project initiation",
+            description: "P3.express A01-A09 project initiation activities up to kickoff, plus startup communication planning.",
+          },
+        ]
+      : []),
+  ];
+
+  return {
+    labels,
+    milestones,
+    issues: [
+      ...repoSetupIssues(input),
+      ...productSetupIssues(input),
+      ...(input.profile === "obsidian-plugin" ? pluginShellIssues(input) : []),
+      ...(input.includeP3 ? p3InitiationIssues(input) : []),
+    ],
+  };
+}
+
+/**
+ * Render a project setup plan as Markdown for review or dry-run output.
+ *
+ * @param plan - GitHub setup plan.
+ * @returns Markdown summary.
+ */
+export function renderGitHubProjectSetupPlan(plan: GitHubProjectSetupPlan): string {
+  return [
+    "# GitHub Project Setup Plan",
+    "",
+    "## Labels",
+    ...plan.labels.map((label) => `- \`${label.name}\` - ${label.description}`),
+    "",
+    "## Milestones",
+    ...plan.milestones.map((milestone) => `- \`${milestone.title}\` - ${milestone.description}`),
+    "",
+    "## Issues",
+    ...plan.issues.map((issue) => `- \`${issue.milestone}\` / ${issue.title}`),
+    "",
+  ].join("\n");
+}
+
+/**
+ * Apply a project setup plan to a GitHub repository with the GitHub CLI.
+ *
+ * Existing labels are updated only when the local `gh label create` command
+ * supports `--force`; otherwise existing labels are left in place.
+ *
+ * @param repo - Repository in `owner/name` form.
+ * @param plan - Project setup plan to create.
+ */
+export function applyGitHubProjectSetupPlan(repo: string, plan: GitHubProjectSetupPlan): void {
+  for (const label of plan.labels) {
+    runGh(["label", "create", label.name, "--repo", repo, "--color", label.color, "--description", label.description, "--force"]);
+  }
+  const existingMilestones = listExistingMilestoneTitles(repo);
+  for (const milestone of plan.milestones) {
+    if (existingMilestones.has(milestone.title)) continue;
+    runGh(["api", `repos/${repo}/milestones`, "-f", `title=${milestone.title}`, "-f", `description=${milestone.description}`]);
+    existingMilestones.add(milestone.title);
+  }
+  for (const issue of plan.issues) {
+    runGh([
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Make issue creation idempotent across reruns**

This loop always calls `gh issue create` for every planned issue without checking whether an equivalent issue already exists in the target repo, so a second `--execute` run duplicates the full setup backlog. That directly undermines the script’s stated repeatable setup goal and can quickly clutter project tracking with duplicate governance/setup tickets; add an existence check (for example by milestone+title) before creating each issue.

Useful? React with 👍 / 👎.

### Review Comment 3173025942

- Author: Luis85
- Path: scripts/lib/github-project-setup.ts
- Line: 158
- Commit: ce3ebe03d6062ebc95e39a554f3875791d5dbeb2
- Created: 2026-05-01T11:36:11Z
- Updated: 2026-05-01T11:36:11Z
- URL: https://github.com/Luis85/agentic-workflow/pull/121#discussion_r3173025942

```diff
@@ -0,0 +1,437 @@
+import { spawnSync } from "node:child_process";
+
+export type ProjectSetupProfile = "generic-product" | "obsidian-plugin";
+
+export type ProjectSetupInput = {
+  projectName: string;
+  profile: ProjectSetupProfile;
+  includeP3: boolean;
+};
+
+export type GitHubLabelSpec = {
+  name: string;
+  color: string;
+  description: string;
+};
+
+export type GitHubMilestoneSpec = {
+  title: string;
+  description: string;
+};
+
+export type GitHubIssueSpec = {
+  title: string;
+  body: string;
+  labels: string[];
+  milestone: string;
+};
+
+export type GitHubProjectSetupPlan = {
+  labels: GitHubLabelSpec[];
+  milestones: GitHubMilestoneSpec[];
+  issues: GitHubIssueSpec[];
+};
+
+const baseLabels: GitHubLabelSpec[] = [
+  { name: "setup", color: "0E8A16", description: "Repository setup and project foundations" },
+  { name: "github", color: "5319E7", description: "GitHub configuration, templates, and collaboration workflow" },
+  { name: "project-management", color: "5319E7", description: "Project governance, coordination, decision gates, and registers" },
+  { name: "ci", color: "1D76DB", description: "Continuous integration and automated checks" },
+  { name: "release", color: "FBCA04", description: "Versioning, packaging, and release automation" },
+  { name: "product", color: "0E8A16", description: "Product strategy, vision, PRD, and scope" },
+  { name: "prd", color: "BFDADC", description: "Product requirements documents" },
+  { name: "use-cases", color: "F9D0C4", description: "Use cases, scenarios, and user workflows" },
+  { name: "ux-research", color: "D4C5F9", description: "User research, personas, journeys, and UX inputs" },
+  { name: "architecture", color: "C5DEF5", description: "Architecture decisions and system boundaries" },
+  { name: "ui", color: "D4C5F9", description: "User interface and frontend application work" },
+  { name: "testing", color: "006B75", description: "Tests, test harnesses, and verification strategy" },
+  { name: "traceability", color: "C2E0C6", description: "Requirement IDs, mappings, and acceptance traceability" },
+  { name: "documentation", color: "0075CA", description: "Improvements or additions to documentation" },
+  { name: "pages", color: "0366D6", description: "GitHub Pages and public site work" },
+];
+
+const p3Labels: GitHubLabelSpec[] = [
+  { name: "p3-express", color: "0052CC", description: "P3.express project management activities" },
+  { name: "governance", color: "B60205", description: "Roles, decisions, approvals, and management controls" },
+  { name: "risk", color: "D93F0B", description: "Risks, issues, responses, and follow-up actions" },
+  { name: "decision-gate", color: "FBCA04", description: "Go/no-go gates and approval checkpoints" },
+];
+
+const pluginLabels: GitHubLabelSpec[] = [
+  { name: "plugin-shell", color: "BFD4F2", description: "Plugin shell architecture and foundation" },
+  { name: "tooling", color: "FEF2C0", description: "Developer tooling, linting, formatting, and documentation generation" },
+  { name: "marketplace", color: "F9D0C4", description: "Marketplace readiness and packaging requirements" },
+];
+
+/**
+ * Build a GitHub-native project setup plan for a new product repository.
+ *
+ * @param input - Product name, project profile, and governance options.
+ * @returns Labels, milestones, and issues to create in GitHub.
+ */
+export function buildGitHubProjectSetupPlan(input: ProjectSetupInput): GitHubProjectSetupPlan {
+  const labels = dedupeLabels([...baseLabels, ...(input.includeP3 ? p3Labels : []), ...(input.profile === "obsidian-plugin" ? pluginLabels : [])]);
+  const milestones = [
+    {
+      title: "v1 repo setup",
+      description: "Repository and GitHub work environment needed before product development starts.",
+    },
+    {
+      title: "v1 product setup",
+      description: "Product vision, PRDs, use cases, UX/design inputs, architecture inputs, and traceability baseline.",
+    },
+    ...(input.profile === "obsidian-plugin"
+      ? [
+          {
+            title: "v1 plugin shell",
+            description: "Plugin architecture, tooling, isolated UI shell, and marketplace-ready foundations before feature development.",
+          },
+        ]
+      : []),
+    ...(input.includeP3
+      ? [
+          {
+            title: "P3 project initiation",
+            description: "P3.express A01-A09 project initiation activities up to kickoff, plus startup communication planning.",
+          },
+        ]
+      : []),
+  ];
+
+  return {
+    labels,
+    milestones,
+    issues: [
+      ...repoSetupIssues(input),
+      ...productSetupIssues(input),
+      ...(input.profile === "obsidian-plugin" ? pluginShellIssues(input) : []),
+      ...(input.includeP3 ? p3InitiationIssues(input) : []),
+    ],
+  };
+}
+
+/**
+ * Render a project setup plan as Markdown for review or dry-run output.
+ *
+ * @param plan - GitHub setup plan.
+ * @returns Markdown summary.
+ */
+export function renderGitHubProjectSetupPlan(plan: GitHubProjectSetupPlan): string {
+  return [
+    "# GitHub Project Setup Plan",
+    "",
+    "## Labels",
+    ...plan.labels.map((label) => `- \`${label.name}\` - ${label.description}`),
+    "",
+    "## Milestones",
+    ...plan.milestones.map((milestone) => `- \`${milestone.title}\` - ${milestone.description}`),
+    "",
+    "## Issues",
+    ...plan.issues.map((issue) => `- \`${issue.milestone}\` / ${issue.title}`),
+    "",
+  ].join("\n");
+}
+
+/**
+ * Apply a project setup plan to a GitHub repository with the GitHub CLI.
+ *
+ * Existing labels are updated only when the local `gh label create` command
+ * supports `--force`; otherwise existing labels are left in place.
+ *
+ * @param repo - Repository in `owner/name` form.
+ * @param plan - Project setup plan to create.
+ */
+export function applyGitHubProjectSetupPlan(repo: string, plan: GitHubProjectSetupPlan): void {
+  for (const label of plan.labels) {
+    runGh(["label", "create", label.name, "--repo", repo, "--color", label.color, "--description", label.description, "--force"]);
+  }
+  const existingMilestones = listExistingMilestoneTitles(repo);
+  for (const milestone of plan.milestones) {
+    if (existingMilestones.has(milestone.title)) continue;
+    runGh(["api", `repos/${repo}/milestones`, "-f", `title=${milestone.title}`, "-f", `description=${milestone.description}`]);
+    existingMilestones.add(milestone.title);
+  }
+  for (const issue of plan.issues) {
+    runGh([
```

Addressed in ce3ebe0. The execute path now reads existing issues across all states and skips planned issue creation when the same milestone+title already exists, so reruns do not duplicate the setup backlog. Added coverage that planned issue titles are unique within each milestone. Verification: `npm run verify`.

## Raw API Payload

<details>
<summary>JSON snapshot</summary>

```json
{
  "type": "pull_request",
  "item": {
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/121",
    "id": 3613877408,
    "node_id": "PR_kwDOSNUxQM7XZ2Sg",
    "html_url": "https://github.com/Luis85/agentic-workflow/pull/121",
    "diff_url": "https://github.com/Luis85/agentic-workflow/pull/121.diff",
    "patch_url": "https://github.com/Luis85/agentic-workflow/pull/121.patch",
    "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/121",
    "number": 121,
    "state": "closed",
    "locked": false,
    "title": "feat(tools): add repeatable GitHub project setup",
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
    "body": "## Summary\n\n- Add `github-project-setup` skill for repeatable GitHub-backed product/project setup.\n- Add `npm run project:setup:github` to dry-run or create labels, milestones, and baseline setup issues for new repos.\n- Cover repo setup, product setup, optional Obsidian/plugin-shell preparation, P3.express initiation, and GitHub Projects/repository-management setup.\n- Add script tests, automation registry entries, script README docs, and generated TypeDoc references.\n\n## Verification\n\n- `npm run project:setup:github -- --project-name \"Specorator\" --profile obsidian-plugin --dry-run`\n- `npm run verify`\n\n## Notes\n\nThe script creates labels, milestones, and issues via `gh` when run with `--execute`. GitHub Project board/view configuration is represented as a generated setup issue for now, because repository/project admin settings often require manual confirmation.",
    "created_at": "2026-05-01T11:16:38Z",
    "updated_at": "2026-05-01T11:37:23Z",
    "closed_at": "2026-05-01T11:37:21Z",
    "merged_at": "2026-05-01T11:37:21Z",
    "merge_commit_sha": "6a87c3d037ecf87b2433e4e3e5494f7a48d70592",
    "assignees": [],
    "requested_reviewers": [],
    "requested_teams": [],
    "labels": [],
    "milestone": null,
    "draft": false,
    "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/121/commits",
    "review_comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/121/comments",
    "review_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/121/comments",
    "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/ce3ebe03d6062ebc95e39a554f3875791d5dbeb2",
    "head": {
      "label": "Luis85:codex/repeatable-project-setup",
      "ref": "codex/repeatable-project-setup",
      "sha": "ce3ebe03d6062ebc95e39a554f3875791d5dbeb2",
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
      "sha": "3e66f39f011988a9dc71366060a6c2851c834561",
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
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/121"
      },
      "html": {
        "href": "https://github.com/Luis85/agentic-workflow/pull/121"
      },
      "issue": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/121"
      },
      "comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/121/comments"
      },
      "review_comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/121/comments"
      },
      "review_comment": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}"
      },
      "commits": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/121/commits"
      },
      "statuses": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/ce3ebe03d6062ebc95e39a554f3875791d5dbeb2"
      }
    },
    "author_association": "OWNER",
    "auto_merge": null,
    "assignee": null,
    "active_lock_reason": null,
    "commits": 4,
    "changed_files": 20,
    "additions": 1083,
    "deletions": 0
  },
  "comments": [],
  "events": [
    {
      "id": 25068808463,
      "node_id": "HRDE_lADOSNUxQM8AAAABBB8KHM8AAAAF1jepDw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25068808463",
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
      "created_at": "2026-05-01T11:37:23Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/121",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/121/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/121/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/121/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/121",
        "id": 4364110364,
        "node_id": "PR_kwDOSNUxQM7XZ2Sg",
        "number": 121,
        "title": "feat(tools): add repeatable GitHub project setup",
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
        "created_at": "2026-05-01T11:16:38Z",
        "updated_at": "2026-05-01T11:37:23Z",
        "closed_at": "2026-05-01T11:37:21Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/121",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/121",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/121.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/121.patch",
          "merged_at": "2026-05-01T11:37:21Z"
        },
        "body": "## Summary\n\n- Add `github-project-setup` skill for repeatable GitHub-backed product/project setup.\n- Add `npm run project:setup:github` to dry-run or create labels, milestones, and baseline setup issues for new repos.\n- Cover repo setup, product setup, optional Obsidian/plugin-shell preparation, P3.express initiation, and GitHub Projects/repository-management setup.\n- Add script tests, automation registry entries, script README docs, and generated TypeDoc references.\n\n## Verification\n\n- `npm run project:setup:github -- --project-name \"Specorator\" --profile obsidian-plugin --dry-run`\n- `npm run verify`\n\n## Notes\n\nThe script creates labels, milestones, and issues via `gh` when run with `--execute`. GitHub Project board/view configuration is represented as a generated setup issue for now, because repository/project admin settings often require manual confirmation.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/121/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/121/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25068807800,
      "node_id": "CE_lADOSNUxQM8AAAABBB8KHM8AAAAF1jemeA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25068807800",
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
      "created_at": "2026-05-01T11:37:21Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/121",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/121/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/121/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/121/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/121",
        "id": 4364110364,
        "node_id": "PR_kwDOSNUxQM7XZ2Sg",
        "number": 121,
        "title": "feat(tools): add repeatable GitHub project setup",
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
        "created_at": "2026-05-01T11:16:38Z",
        "updated_at": "2026-05-01T11:37:23Z",
        "closed_at": "2026-05-01T11:37:21Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/121",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/121",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/121.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/121.patch",
          "merged_at": "2026-05-01T11:37:21Z"
        },
        "body": "## Summary\n\n- Add `github-project-setup` skill for repeatable GitHub-backed product/project setup.\n- Add `npm run project:setup:github` to dry-run or create labels, milestones, and baseline setup issues for new repos.\n- Cover repo setup, product setup, optional Obsidian/plugin-shell preparation, P3.express initiation, and GitHub Projects/repository-management setup.\n- Add script tests, automation registry entries, script README docs, and generated TypeDoc references.\n\n## Verification\n\n- `npm run project:setup:github -- --project-name \"Specorator\" --profile obsidian-plugin --dry-run`\n- `npm run verify`\n\n## Notes\n\nThe script creates labels, milestones, and issues via `gh` when run with `--execute`. GitHub Project board/view configuration is represented as a generated setup issue for now, because repository/project admin settings often require manual confirmation.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/121/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/121/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25068807713,
      "node_id": "ME_lADOSNUxQM8AAAABBB8KHM8AAAAF1jemIQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25068807713",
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
      "commit_id": "6a87c3d037ecf87b2433e4e3e5494f7a48d70592",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/6a87c3d037ecf87b2433e4e3e5494f7a48d70592",
      "created_at": "2026-05-01T11:37:21Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/121",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/121/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/121/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/121/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/121",
        "id": 4364110364,
        "node_id": "PR_kwDOSNUxQM7XZ2Sg",
        "number": 121,
        "title": "feat(tools): add repeatable GitHub project setup",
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
        "created_at": "2026-05-01T11:16:38Z",
        "updated_at": "2026-05-01T11:37:23Z",
        "closed_at": "2026-05-01T11:37:21Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/121",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/121",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/121.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/121.patch",
          "merged_at": "2026-05-01T11:37:21Z"
        },
        "body": "## Summary\n\n- Add `github-project-setup` skill for repeatable GitHub-backed product/project setup.\n- Add `npm run project:setup:github` to dry-run or create labels, milestones, and baseline setup issues for new repos.\n- Cover repo setup, product setup, optional Obsidian/plugin-shell preparation, P3.express initiation, and GitHub Projects/repository-management setup.\n- Add script tests, automation registry entries, script README docs, and generated TypeDoc references.\n\n## Verification\n\n- `npm run project:setup:github -- --project-name \"Specorator\" --profile obsidian-plugin --dry-run`\n- `npm run verify`\n\n## Notes\n\nThe script creates labels, milestones, and issues via `gh` when run with `--execute`. GitHub Project board/view configuration is represented as a generated setup issue for now, because repository/project admin settings often require manual confirmation.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/121/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/121/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25068490370,
      "node_id": "RFRE_lADOSNUxQM8AAAABBB8KHM8AAAAF1jLOgg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25068490370",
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
      "created_at": "2026-05-01T11:18:19Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/121",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/121/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/121/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/121/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/121",
        "id": 4364110364,
        "node_id": "PR_kwDOSNUxQM7XZ2Sg",
        "number": 121,
        "title": "feat(tools): add repeatable GitHub project setup",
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
        "created_at": "2026-05-01T11:16:38Z",
        "updated_at": "2026-05-01T11:37:23Z",
        "closed_at": "2026-05-01T11:37:21Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/121",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/121",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/121.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/121.patch",
          "merged_at": "2026-05-01T11:37:21Z"
        },
        "body": "## Summary\n\n- Add `github-project-setup` skill for repeatable GitHub-backed product/project setup.\n- Add `npm run project:setup:github` to dry-run or create labels, milestones, and baseline setup issues for new repos.\n- Cover repo setup, product setup, optional Obsidian/plugin-shell preparation, P3.express initiation, and GitHub Projects/repository-management setup.\n- Add script tests, automation registry entries, script README docs, and generated TypeDoc references.\n\n## Verification\n\n- `npm run project:setup:github -- --project-name \"Specorator\" --profile obsidian-plugin --dry-run`\n- `npm run verify`\n\n## Notes\n\nThe script creates labels, milestones, and issues via `gh` when run with `--execute`. GitHub Project board/view configuration is represented as a generated setup issue for now, because repository/project admin settings often require manual confirmation.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/121/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/121/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25068468703,
      "node_id": "RTE_lADOSNUxQM8AAAABBB8KHM8AAAAF1jJ53w",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25068468703",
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
      "event": "renamed",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-05-01T11:16:58Z",
      "rename": {
        "from": "Add repeatable GitHub project setup tooling",
        "to": "feat(tools): add repeatable GitHub project setup"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/121",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/121/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/121/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/121/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/121",
        "id": 4364110364,
        "node_id": "PR_kwDOSNUxQM7XZ2Sg",
        "number": 121,
        "title": "feat(tools): add repeatable GitHub project setup",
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
        "created_at": "2026-05-01T11:16:38Z",
        "updated_at": "2026-05-01T11:37:23Z",
        "closed_at": "2026-05-01T11:37:21Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/121",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/121",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/121.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/121.patch",
          "merged_at": "2026-05-01T11:37:21Z"
        },
        "body": "## Summary\n\n- Add `github-project-setup` skill for repeatable GitHub-backed product/project setup.\n- Add `npm run project:setup:github` to dry-run or create labels, milestones, and baseline setup issues for new repos.\n- Cover repo setup, product setup, optional Obsidian/plugin-shell preparation, P3.express initiation, and GitHub Projects/repository-management setup.\n- Add script tests, automation registry entries, script README docs, and generated TypeDoc references.\n\n## Verification\n\n- `npm run project:setup:github -- --project-name \"Specorator\" --profile obsidian-plugin --dry-run`\n- `npm run verify`\n\n## Notes\n\nThe script creates labels, milestones, and issues via `gh` when run with `--execute`. GitHub Project board/view configuration is represented as a generated setup issue for now, because repository/project admin settings often require manual confirmation.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/121/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/121/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    }
  ],
  "reviews": [
    {
      "id": 4210955680,
      "node_id": "PRR_kwDOSNUxQM76_hWg",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `b47d730048`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/121#pullrequestreview-4210955680",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/121",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/121#pullrequestreview-4210955680"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/121"
        }
      },
      "submitted_at": "2026-05-01T11:22:01Z",
      "commit_id": "b47d730048c34dc4e9f850d1abca3f92d463b08f"
    },
    {
      "id": 4210960795,
      "node_id": "PRR_kwDOSNUxQM76_imb",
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
      "body": "",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/121#pullrequestreview-4210960795",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/121",
      "author_association": "OWNER",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/121#pullrequestreview-4210960795"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/121"
        }
      },
      "submitted_at": "2026-05-01T11:24:38Z",
      "commit_id": "d2ed1bdcca648a9ccdb1715f6efff475e1395152"
    },
    {
      "id": 4210960843,
      "node_id": "PRR_kwDOSNUxQM76_inL",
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
      "body": "",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/121#pullrequestreview-4210960843",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/121",
      "author_association": "OWNER",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/121#pullrequestreview-4210960843"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/121"
        }
      },
      "submitted_at": "2026-05-01T11:24:39Z",
      "commit_id": "d2ed1bdcca648a9ccdb1715f6efff475e1395152"
    },
    {
      "id": 4210969781,
      "node_id": "PRR_kwDOSNUxQM76_ky1",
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
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/121#pullrequestreview-4210969781",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/121",
      "author_association": "OWNER",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/121#pullrequestreview-4210969781"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/121"
        }
      },
      "submitted_at": "2026-05-01T11:29:19Z",
      "commit_id": "d2ed1bdcca648a9ccdb1715f6efff475e1395152"
    },
    {
      "id": 4210975620,
      "node_id": "PRR_kwDOSNUxQM76_mOE",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `d2ed1bdcca`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/121#pullrequestreview-4210975620",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/121",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/121#pullrequestreview-4210975620"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/121"
        }
      },
      "submitted_at": "2026-05-01T11:32:20Z",
      "commit_id": "d2ed1bdcca648a9ccdb1715f6efff475e1395152"
    },
    {
      "id": 4210985674,
      "node_id": "PRR_kwDOSNUxQM76_orK",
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
      "body": "",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/121#pullrequestreview-4210985674",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/121",
      "author_association": "OWNER",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/121#pullrequestreview-4210985674"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/121"
        }
      },
      "submitted_at": "2026-05-01T11:36:11Z",
      "commit_id": "ce3ebe03d6062ebc95e39a554f3875791d5dbeb2"
    }
  ],
  "reviewComments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3172995158",
      "pull_request_review_id": 4210955680,
      "id": 3172995158,
      "node_id": "PRRC_kwDOSNUxQM69IBBW",
      "diff_hunk": "@@ -0,0 +1,419 @@\n+import { spawnSync } from \"node:child_process\";\n+\n+export type ProjectSetupProfile = \"generic-product\" | \"obsidian-plugin\";\n+\n+export type ProjectSetupInput = {\n+  projectName: string;\n+  profile: ProjectSetupProfile;\n+  includeP3: boolean;\n+};\n+\n+export type GitHubLabelSpec = {\n+  name: string;\n+  color: string;\n+  description: string;\n+};\n+\n+export type GitHubMilestoneSpec = {\n+  title: string;\n+  description: string;\n+};\n+\n+export type GitHubIssueSpec = {\n+  title: string;\n+  body: string;\n+  labels: string[];\n+  milestone: string;\n+};\n+\n+export type GitHubProjectSetupPlan = {\n+  labels: GitHubLabelSpec[];\n+  milestones: GitHubMilestoneSpec[];\n+  issues: GitHubIssueSpec[];\n+};\n+\n+const baseLabels: GitHubLabelSpec[] = [\n+  { name: \"setup\", color: \"0E8A16\", description: \"Repository setup and project foundations\" },\n+  { name: \"github\", color: \"5319E7\", description: \"GitHub configuration, templates, and collaboration workflow\" },\n+  { name: \"ci\", color: \"1D76DB\", description: \"Continuous integration and automated checks\" },\n+  { name: \"release\", color: \"FBCA04\", description: \"Versioning, packaging, and release automation\" },\n+  { name: \"product\", color: \"0E8A16\", description: \"Product strategy, vision, PRD, and scope\" },\n+  { name: \"prd\", color: \"BFDADC\", description: \"Product requirements documents\" },\n+  { name: \"use-cases\", color: \"F9D0C4\", description: \"Use cases, scenarios, and user workflows\" },\n+  { name: \"ux-research\", color: \"D4C5F9\", description: \"User research, personas, journeys, and UX inputs\" },\n+  { name: \"architecture\", color: \"C5DEF5\", description: \"Architecture decisions and system boundaries\" },\n+  { name: \"ui\", color: \"D4C5F9\", description: \"User interface and frontend application work\" },\n+  { name: \"testing\", color: \"006B75\", description: \"Tests, test harnesses, and verification strategy\" },\n+  { name: \"traceability\", color: \"C2E0C6\", description: \"Requirement IDs, mappings, and acceptance traceability\" },\n+  { name: \"documentation\", color: \"0075CA\", description: \"Improvements or additions to documentation\" },\n+  { name: \"pages\", color: \"0366D6\", description: \"GitHub Pages and public site work\" },\n+];\n+\n+const p3Labels: GitHubLabelSpec[] = [\n+  { name: \"p3-express\", color: \"0052CC\", description: \"P3.express project management activities\" },\n+  { name: \"project-management\", color: \"5319E7\", description: \"Project governance, coordination, decision gates, and registers\" },\n+  { name: \"governance\", color: \"B60205\", description: \"Roles, decisions, approvals, and management controls\" },\n+  { name: \"risk\", color: \"D93F0B\", description: \"Risks, issues, responses, and follow-up actions\" },\n+  { name: \"decision-gate\", color: \"FBCA04\", description: \"Go/no-go gates and approval checkpoints\" },\n+];\n+\n+const pluginLabels: GitHubLabelSpec[] = [\n+  { name: \"plugin-shell\", color: \"BFD4F2\", description: \"Plugin shell architecture and foundation\" },\n+  { name: \"tooling\", color: \"FEF2C0\", description: \"Developer tooling, linting, formatting, and documentation generation\" },\n+  { name: \"marketplace\", color: \"F9D0C4\", description: \"Marketplace readiness and packaging requirements\" },\n+];\n+\n+/**\n+ * Build a GitHub-native project setup plan for a new product repository.\n+ *\n+ * @param input - Product name, project profile, and governance options.\n+ * @returns Labels, milestones, and issues to create in GitHub.\n+ */\n+export function buildGitHubProjectSetupPlan(input: ProjectSetupInput): GitHubProjectSetupPlan {\n+  const labels = dedupeLabels([...baseLabels, ...(input.includeP3 ? p3Labels : []), ...(input.profile === \"obsidian-plugin\" ? pluginLabels : [])]);\n+  const milestones = [\n+    {\n+      title: \"v1 repo setup\",\n+      description: \"Repository and GitHub work environment needed before product development starts.\",\n+    },\n+    {\n+      title: \"v1 product setup\",\n+      description: \"Product vision, PRDs, use cases, UX/design inputs, architecture inputs, and traceability baseline.\",\n+    },\n+    ...(input.profile === \"obsidian-plugin\"\n+      ? [\n+          {\n+            title: \"v1 plugin shell\",\n+            description: \"Plugin architecture, tooling, isolated UI shell, and marketplace-ready foundations before feature development.\",\n+          },\n+        ]\n+      : []),\n+    ...(input.includeP3\n+      ? [\n+          {\n+            title: \"P3 project initiation\",\n+            description: \"P3.express A01-A09 project initiation activities up to kickoff, plus startup communication planning.\",\n+          },\n+        ]\n+      : []),\n+  ];\n+\n+  return {\n+    labels,\n+    milestones,\n+    issues: [\n+      ...repoSetupIssues(input),\n+      ...productSetupIssues(input),\n+      ...(input.profile === \"obsidian-plugin\" ? pluginShellIssues(input) : []),\n+      ...(input.includeP3 ? p3InitiationIssues(input) : []),\n+    ],\n+  };\n+}\n+\n+/**\n+ * Render a project setup plan as Markdown for review or dry-run output.\n+ *\n+ * @param plan - GitHub setup plan.\n+ * @returns Markdown summary.\n+ */\n+export function renderGitHubProjectSetupPlan(plan: GitHubProjectSetupPlan): string {\n+  return [\n+    \"# GitHub Project Setup Plan\",\n+    \"\",\n+    \"## Labels\",\n+    ...plan.labels.map((label) => `- \\`${label.name}\\` - ${label.description}`),\n+    \"\",\n+    \"## Milestones\",\n+    ...plan.milestones.map((milestone) => `- \\`${milestone.title}\\` - ${milestone.description}`),\n+    \"\",\n+    \"## Issues\",\n+    ...plan.issues.map((issue) => `- \\`${issue.milestone}\\` / ${issue.title}`),\n+    \"\",\n+  ].join(\"\\n\");\n+}\n+\n+/**\n+ * Apply a project setup plan to a GitHub repository with the GitHub CLI.\n+ *\n+ * Existing labels are updated only when the local `gh label create` command\n+ * supports `--force`; otherwise existing labels are left in place.\n+ *\n+ * @param repo - Repository in `owner/name` form.\n+ * @param plan - Project setup plan to create.\n+ */\n+export function applyGitHubProjectSetupPlan(repo: string, plan: GitHubProjectSetupPlan): void {\n+  for (const label of plan.labels) {\n+    runGh([\"label\", \"create\", label.name, \"--repo\", repo, \"--color\", label.color, \"--description\", label.description, \"--force\"]);\n+  }\n+  for (const milestone of plan.milestones) {\n+    runGh([\"api\", `repos/${repo}/milestones`, \"-f\", `title=${milestone.title}`, \"-f\", `description=${milestone.description}`]);\n+  }\n+  for (const issue of plan.issues) {\n+    runGh([\n+      \"issue\",\n+      \"create\",\n+      \"--repo\",\n+      repo,\n+      \"--title\",\n+      issue.title,\n+      \"--body\",\n+      issue.body,\n+      \"--label\",\n+      issue.labels.join(\",\"),\n+      \"--milestone\",\n+      issue.milestone,\n+    ]);\n+  }\n+}\n+\n+function runGh(args: string[]): void {\n+  const result = spawnSync(\"gh\", args, { stdio: \"inherit\", windowsHide: true });\n+  if (result.error) throw result.error;\n+  if (result.status !== 0) {\n+    throw new Error(`gh ${args.join(\" \")} failed with status ${result.status}`);\n+  }\n+}\n+\n+function repoSetupIssues(input: ProjectSetupInput): GitHubIssueSpec[] {\n+  return [\n+    issue(\"v1 repo setup\", \"Objective: make the GitHub work environment ready for development\", [\"setup\", \"github\"], [\n+      \"## Objective\",\n+      \"\",\n+      `Prepare the ${input.projectName} GitHub repository so product development can start smoothly once the setup backlog is complete.`,\n+      \"\",\n+      \"## Deliverables\",\n+      \"\",\n+      \"- Repository identity, README, license, and contribution docs.\",\n+      \"- Issue and pull request templates.\",\n+      \"- Labels, milestones, and project-management conventions.\",\n+      \"- CI verification workflow.\",\n+      \"- Release/package workflow.\",\n+      \"- Dependency and security maintenance.\",\n+      \"- Local development documentation.\",\n+      \"- GitHub Pages product entry point.\",\n+      \"\",\n+      \"## Acceptance Criteria\",\n+      \"\",\n+      \"- Contributors can clone, install, verify, and open a PR from documented instructions.\",\n+      \"- Issues and PRs collect the information needed for planning and review.\",\n+      \"- GitHub milestones and labels reflect the product setup model.\",\n+      \"- The public README links to product, engineering, and contribution entry points.\",\n+    ]),\n+    issue(\"v1 repo setup\", \"Add repository identity, README, license, and baseline documentation\", [\"setup\", \"documentation\"], [\n+      \"## Goal\",\n+      \"\",\n+      \"Give the repository a clear public identity and enough baseline documentation for collaborators to understand the product and how work happens.\",\n+      \"\",\n+      \"## Acceptance Criteria\",\n+      \"\",\n+      \"- README explains the product, status, and development entry points.\",\n+      \"- License and contribution expectations are visible from the repository root.\",\n+      \"- README links to product vision, PRDs, use cases, product page, and development docs once available.\",\n+    ]),\n+    issue(\"v1 repo setup\", \"Set up GitHub issue templates, PR template, labels, and milestone conventions\", [\"setup\", \"github\", \"documentation\"], [\n+      \"## Goal\",\n+      \"\",\n+      \"Make GitHub usable as the planning and review workspace before implementation begins.\",\n+      \"\",\n+      \"## Acceptance Criteria\",\n+      \"\",\n+      \"- Issue templates exist for product tasks, bugs, feature requests, decisions, and setup work.\",\n+      \"- PR template asks for summary, linked issue, verification, screenshots when UI changes, and risks.\",\n+      \"- Label and milestone conventions are documented.\",\n+    ]),\n+    issue(\"v1 repo setup\", \"Configure GitHub Projects, repository features, and management views\", [\"setup\", \"github\", \"project-management\"], [",
      "path": "scripts/lib/github-project-setup.ts",
      "commit_id": "ce3ebe03d6062ebc95e39a554f3875791d5dbeb2",
      "original_commit_id": "b47d730048c34dc4e9f850d1abca3f92d463b08f",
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
      "body": "**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Include project-management label for --no-p3 plans**\n\nWhen `includeP3` is false, `buildGitHubProjectSetupPlan` omits `p3Labels` (which defines `project-management`) but `repoSetupIssues` still emits an issue labeled `project-management`. This makes the generated plan internally inconsistent for the advertised `--no-p3` mode: applying it will either fail when creating that issue or create an unplanned label with default metadata, so `--no-p3` cannot reliably produce the intended setup.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-01T11:22:01Z",
      "updated_at": "2026-05-01T11:22:01Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/121#discussion_r3172995158",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/121",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3172995158"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/121#discussion_r3172995158"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/121"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3172995158/reactions",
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
      "line": 277,
      "original_line": 224,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 224,
      "position": 277,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3172995160",
      "pull_request_review_id": 4210955680,
      "id": 3172995160,
      "node_id": "PRRC_kwDOSNUxQM69IBBY",
      "diff_hunk": "@@ -0,0 +1,419 @@\n+import { spawnSync } from \"node:child_process\";\n+\n+export type ProjectSetupProfile = \"generic-product\" | \"obsidian-plugin\";\n+\n+export type ProjectSetupInput = {\n+  projectName: string;\n+  profile: ProjectSetupProfile;\n+  includeP3: boolean;\n+};\n+\n+export type GitHubLabelSpec = {\n+  name: string;\n+  color: string;\n+  description: string;\n+};\n+\n+export type GitHubMilestoneSpec = {\n+  title: string;\n+  description: string;\n+};\n+\n+export type GitHubIssueSpec = {\n+  title: string;\n+  body: string;\n+  labels: string[];\n+  milestone: string;\n+};\n+\n+export type GitHubProjectSetupPlan = {\n+  labels: GitHubLabelSpec[];\n+  milestones: GitHubMilestoneSpec[];\n+  issues: GitHubIssueSpec[];\n+};\n+\n+const baseLabels: GitHubLabelSpec[] = [\n+  { name: \"setup\", color: \"0E8A16\", description: \"Repository setup and project foundations\" },\n+  { name: \"github\", color: \"5319E7\", description: \"GitHub configuration, templates, and collaboration workflow\" },\n+  { name: \"ci\", color: \"1D76DB\", description: \"Continuous integration and automated checks\" },\n+  { name: \"release\", color: \"FBCA04\", description: \"Versioning, packaging, and release automation\" },\n+  { name: \"product\", color: \"0E8A16\", description: \"Product strategy, vision, PRD, and scope\" },\n+  { name: \"prd\", color: \"BFDADC\", description: \"Product requirements documents\" },\n+  { name: \"use-cases\", color: \"F9D0C4\", description: \"Use cases, scenarios, and user workflows\" },\n+  { name: \"ux-research\", color: \"D4C5F9\", description: \"User research, personas, journeys, and UX inputs\" },\n+  { name: \"architecture\", color: \"C5DEF5\", description: \"Architecture decisions and system boundaries\" },\n+  { name: \"ui\", color: \"D4C5F9\", description: \"User interface and frontend application work\" },\n+  { name: \"testing\", color: \"006B75\", description: \"Tests, test harnesses, and verification strategy\" },\n+  { name: \"traceability\", color: \"C2E0C6\", description: \"Requirement IDs, mappings, and acceptance traceability\" },\n+  { name: \"documentation\", color: \"0075CA\", description: \"Improvements or additions to documentation\" },\n+  { name: \"pages\", color: \"0366D6\", description: \"GitHub Pages and public site work\" },\n+];\n+\n+const p3Labels: GitHubLabelSpec[] = [\n+  { name: \"p3-express\", color: \"0052CC\", description: \"P3.express project management activities\" },\n+  { name: \"project-management\", color: \"5319E7\", description: \"Project governance, coordination, decision gates, and registers\" },\n+  { name: \"governance\", color: \"B60205\", description: \"Roles, decisions, approvals, and management controls\" },\n+  { name: \"risk\", color: \"D93F0B\", description: \"Risks, issues, responses, and follow-up actions\" },\n+  { name: \"decision-gate\", color: \"FBCA04\", description: \"Go/no-go gates and approval checkpoints\" },\n+];\n+\n+const pluginLabels: GitHubLabelSpec[] = [\n+  { name: \"plugin-shell\", color: \"BFD4F2\", description: \"Plugin shell architecture and foundation\" },\n+  { name: \"tooling\", color: \"FEF2C0\", description: \"Developer tooling, linting, formatting, and documentation generation\" },\n+  { name: \"marketplace\", color: \"F9D0C4\", description: \"Marketplace readiness and packaging requirements\" },\n+];\n+\n+/**\n+ * Build a GitHub-native project setup plan for a new product repository.\n+ *\n+ * @param input - Product name, project profile, and governance options.\n+ * @returns Labels, milestones, and issues to create in GitHub.\n+ */\n+export function buildGitHubProjectSetupPlan(input: ProjectSetupInput): GitHubProjectSetupPlan {\n+  const labels = dedupeLabels([...baseLabels, ...(input.includeP3 ? p3Labels : []), ...(input.profile === \"obsidian-plugin\" ? pluginLabels : [])]);\n+  const milestones = [\n+    {\n+      title: \"v1 repo setup\",\n+      description: \"Repository and GitHub work environment needed before product development starts.\",\n+    },\n+    {\n+      title: \"v1 product setup\",\n+      description: \"Product vision, PRDs, use cases, UX/design inputs, architecture inputs, and traceability baseline.\",\n+    },\n+    ...(input.profile === \"obsidian-plugin\"\n+      ? [\n+          {\n+            title: \"v1 plugin shell\",\n+            description: \"Plugin architecture, tooling, isolated UI shell, and marketplace-ready foundations before feature development.\",\n+          },\n+        ]\n+      : []),\n+    ...(input.includeP3\n+      ? [\n+          {\n+            title: \"P3 project initiation\",\n+            description: \"P3.express A01-A09 project initiation activities up to kickoff, plus startup communication planning.\",\n+          },\n+        ]\n+      : []),\n+  ];\n+\n+  return {\n+    labels,\n+    milestones,\n+    issues: [\n+      ...repoSetupIssues(input),\n+      ...productSetupIssues(input),\n+      ...(input.profile === \"obsidian-plugin\" ? pluginShellIssues(input) : []),\n+      ...(input.includeP3 ? p3InitiationIssues(input) : []),\n+    ],\n+  };\n+}\n+\n+/**\n+ * Render a project setup plan as Markdown for review or dry-run output.\n+ *\n+ * @param plan - GitHub setup plan.\n+ * @returns Markdown summary.\n+ */\n+export function renderGitHubProjectSetupPlan(plan: GitHubProjectSetupPlan): string {\n+  return [\n+    \"# GitHub Project Setup Plan\",\n+    \"\",\n+    \"## Labels\",\n+    ...plan.labels.map((label) => `- \\`${label.name}\\` - ${label.description}`),\n+    \"\",\n+    \"## Milestones\",\n+    ...plan.milestones.map((milestone) => `- \\`${milestone.title}\\` - ${milestone.description}`),\n+    \"\",\n+    \"## Issues\",\n+    ...plan.issues.map((issue) => `- \\`${issue.milestone}\\` / ${issue.title}`),\n+    \"\",\n+  ].join(\"\\n\");\n+}\n+\n+/**\n+ * Apply a project setup plan to a GitHub repository with the GitHub CLI.\n+ *\n+ * Existing labels are updated only when the local `gh label create` command\n+ * supports `--force`; otherwise existing labels are left in place.\n+ *\n+ * @param repo - Repository in `owner/name` form.\n+ * @param plan - Project setup plan to create.\n+ */\n+export function applyGitHubProjectSetupPlan(repo: string, plan: GitHubProjectSetupPlan): void {\n+  for (const label of plan.labels) {\n+    runGh([\"label\", \"create\", label.name, \"--repo\", repo, \"--color\", label.color, \"--description\", label.description, \"--force\"]);\n+  }\n+  for (const milestone of plan.milestones) {\n+    runGh([\"api\", `repos/${repo}/milestones`, \"-f\", `title=${milestone.title}`, \"-f\", `description=${milestone.description}`]);",
      "path": "scripts/lib/github-project-setup.ts",
      "commit_id": "ce3ebe03d6062ebc95e39a554f3875791d5dbeb2",
      "original_commit_id": "b47d730048c34dc4e9f850d1abca3f92d463b08f",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Make milestone creation idempotent before execute reruns**\n\nThe execute path always calls `gh api repos/<repo>/milestones -f title=...` for every milestone without checking whether it already exists, so rerunning setup (or retrying after a partial run) will hit validation errors and abort the workflow. This conflicts with the commit’s repeatable-setup goal and can leave repositories in a half-applied state after the second run.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-01T11:22:01Z",
      "updated_at": "2026-05-01T11:22:01Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/121#discussion_r3172995160",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/121",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3172995160"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/121#discussion_r3172995160"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/121"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3172995160/reactions",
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
      "line": 151,
      "original_line": 149,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 149,
      "position": 151,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3173000513",
      "pull_request_review_id": 4210960795,
      "id": 3173000513,
      "node_id": "PRRC_kwDOSNUxQM69ICVB",
      "diff_hunk": "@@ -0,0 +1,419 @@\n+import { spawnSync } from \"node:child_process\";\n+\n+export type ProjectSetupProfile = \"generic-product\" | \"obsidian-plugin\";\n+\n+export type ProjectSetupInput = {\n+  projectName: string;\n+  profile: ProjectSetupProfile;\n+  includeP3: boolean;\n+};\n+\n+export type GitHubLabelSpec = {\n+  name: string;\n+  color: string;\n+  description: string;\n+};\n+\n+export type GitHubMilestoneSpec = {\n+  title: string;\n+  description: string;\n+};\n+\n+export type GitHubIssueSpec = {\n+  title: string;\n+  body: string;\n+  labels: string[];\n+  milestone: string;\n+};\n+\n+export type GitHubProjectSetupPlan = {\n+  labels: GitHubLabelSpec[];\n+  milestones: GitHubMilestoneSpec[];\n+  issues: GitHubIssueSpec[];\n+};\n+\n+const baseLabels: GitHubLabelSpec[] = [\n+  { name: \"setup\", color: \"0E8A16\", description: \"Repository setup and project foundations\" },\n+  { name: \"github\", color: \"5319E7\", description: \"GitHub configuration, templates, and collaboration workflow\" },\n+  { name: \"ci\", color: \"1D76DB\", description: \"Continuous integration and automated checks\" },\n+  { name: \"release\", color: \"FBCA04\", description: \"Versioning, packaging, and release automation\" },\n+  { name: \"product\", color: \"0E8A16\", description: \"Product strategy, vision, PRD, and scope\" },\n+  { name: \"prd\", color: \"BFDADC\", description: \"Product requirements documents\" },\n+  { name: \"use-cases\", color: \"F9D0C4\", description: \"Use cases, scenarios, and user workflows\" },\n+  { name: \"ux-research\", color: \"D4C5F9\", description: \"User research, personas, journeys, and UX inputs\" },\n+  { name: \"architecture\", color: \"C5DEF5\", description: \"Architecture decisions and system boundaries\" },\n+  { name: \"ui\", color: \"D4C5F9\", description: \"User interface and frontend application work\" },\n+  { name: \"testing\", color: \"006B75\", description: \"Tests, test harnesses, and verification strategy\" },\n+  { name: \"traceability\", color: \"C2E0C6\", description: \"Requirement IDs, mappings, and acceptance traceability\" },\n+  { name: \"documentation\", color: \"0075CA\", description: \"Improvements or additions to documentation\" },\n+  { name: \"pages\", color: \"0366D6\", description: \"GitHub Pages and public site work\" },\n+];\n+\n+const p3Labels: GitHubLabelSpec[] = [\n+  { name: \"p3-express\", color: \"0052CC\", description: \"P3.express project management activities\" },\n+  { name: \"project-management\", color: \"5319E7\", description: \"Project governance, coordination, decision gates, and registers\" },\n+  { name: \"governance\", color: \"B60205\", description: \"Roles, decisions, approvals, and management controls\" },\n+  { name: \"risk\", color: \"D93F0B\", description: \"Risks, issues, responses, and follow-up actions\" },\n+  { name: \"decision-gate\", color: \"FBCA04\", description: \"Go/no-go gates and approval checkpoints\" },\n+];\n+\n+const pluginLabels: GitHubLabelSpec[] = [\n+  { name: \"plugin-shell\", color: \"BFD4F2\", description: \"Plugin shell architecture and foundation\" },\n+  { name: \"tooling\", color: \"FEF2C0\", description: \"Developer tooling, linting, formatting, and documentation generation\" },\n+  { name: \"marketplace\", color: \"F9D0C4\", description: \"Marketplace readiness and packaging requirements\" },\n+];\n+\n+/**\n+ * Build a GitHub-native project setup plan for a new product repository.\n+ *\n+ * @param input - Product name, project profile, and governance options.\n+ * @returns Labels, milestones, and issues to create in GitHub.\n+ */\n+export function buildGitHubProjectSetupPlan(input: ProjectSetupInput): GitHubProjectSetupPlan {\n+  const labels = dedupeLabels([...baseLabels, ...(input.includeP3 ? p3Labels : []), ...(input.profile === \"obsidian-plugin\" ? pluginLabels : [])]);\n+  const milestones = [\n+    {\n+      title: \"v1 repo setup\",\n+      description: \"Repository and GitHub work environment needed before product development starts.\",\n+    },\n+    {\n+      title: \"v1 product setup\",\n+      description: \"Product vision, PRDs, use cases, UX/design inputs, architecture inputs, and traceability baseline.\",\n+    },\n+    ...(input.profile === \"obsidian-plugin\"\n+      ? [\n+          {\n+            title: \"v1 plugin shell\",\n+            description: \"Plugin architecture, tooling, isolated UI shell, and marketplace-ready foundations before feature development.\",\n+          },\n+        ]\n+      : []),\n+    ...(input.includeP3\n+      ? [\n+          {\n+            title: \"P3 project initiation\",\n+            description: \"P3.express A01-A09 project initiation activities up to kickoff, plus startup communication planning.\",\n+          },\n+        ]\n+      : []),\n+  ];\n+\n+  return {\n+    labels,\n+    milestones,\n+    issues: [\n+      ...repoSetupIssues(input),\n+      ...productSetupIssues(input),\n+      ...(input.profile === \"obsidian-plugin\" ? pluginShellIssues(input) : []),\n+      ...(input.includeP3 ? p3InitiationIssues(input) : []),\n+    ],\n+  };\n+}\n+\n+/**\n+ * Render a project setup plan as Markdown for review or dry-run output.\n+ *\n+ * @param plan - GitHub setup plan.\n+ * @returns Markdown summary.\n+ */\n+export function renderGitHubProjectSetupPlan(plan: GitHubProjectSetupPlan): string {\n+  return [\n+    \"# GitHub Project Setup Plan\",\n+    \"\",\n+    \"## Labels\",\n+    ...plan.labels.map((label) => `- \\`${label.name}\\` - ${label.description}`),\n+    \"\",\n+    \"## Milestones\",\n+    ...plan.milestones.map((milestone) => `- \\`${milestone.title}\\` - ${milestone.description}`),\n+    \"\",\n+    \"## Issues\",\n+    ...plan.issues.map((issue) => `- \\`${issue.milestone}\\` / ${issue.title}`),\n+    \"\",\n+  ].join(\"\\n\");\n+}\n+\n+/**\n+ * Apply a project setup plan to a GitHub repository with the GitHub CLI.\n+ *\n+ * Existing labels are updated only when the local `gh label create` command\n+ * supports `--force`; otherwise existing labels are left in place.\n+ *\n+ * @param repo - Repository in `owner/name` form.\n+ * @param plan - Project setup plan to create.\n+ */\n+export function applyGitHubProjectSetupPlan(repo: string, plan: GitHubProjectSetupPlan): void {\n+  for (const label of plan.labels) {\n+    runGh([\"label\", \"create\", label.name, \"--repo\", repo, \"--color\", label.color, \"--description\", label.description, \"--force\"]);\n+  }\n+  for (const milestone of plan.milestones) {\n+    runGh([\"api\", `repos/${repo}/milestones`, \"-f\", `title=${milestone.title}`, \"-f\", `description=${milestone.description}`]);",
      "path": "scripts/lib/github-project-setup.ts",
      "commit_id": "ce3ebe03d6062ebc95e39a554f3875791d5dbeb2",
      "original_commit_id": "b47d730048c34dc4e9f850d1abca3f92d463b08f",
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
      "body": "Addressed in d2ed1bd. Milestone creation now reads existing milestones, including closed milestones, and skips creation when the title already exists so reruns and partial retries do not fail at that step. Verification: `npm run verify`.",
      "created_at": "2026-05-01T11:24:38Z",
      "updated_at": "2026-05-01T11:24:38Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/121#discussion_r3173000513",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/121",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3173000513"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/121#discussion_r3173000513"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/121"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3173000513/reactions",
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
      "line": 151,
      "original_line": 149,
      "side": "RIGHT",
      "in_reply_to_id": 3172995160,
      "author_association": "OWNER",
      "original_position": 149,
      "position": 151,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3173000551",
      "pull_request_review_id": 4210960843,
      "id": 3173000551,
      "node_id": "PRRC_kwDOSNUxQM69ICVn",
      "diff_hunk": "@@ -0,0 +1,419 @@\n+import { spawnSync } from \"node:child_process\";\n+\n+export type ProjectSetupProfile = \"generic-product\" | \"obsidian-plugin\";\n+\n+export type ProjectSetupInput = {\n+  projectName: string;\n+  profile: ProjectSetupProfile;\n+  includeP3: boolean;\n+};\n+\n+export type GitHubLabelSpec = {\n+  name: string;\n+  color: string;\n+  description: string;\n+};\n+\n+export type GitHubMilestoneSpec = {\n+  title: string;\n+  description: string;\n+};\n+\n+export type GitHubIssueSpec = {\n+  title: string;\n+  body: string;\n+  labels: string[];\n+  milestone: string;\n+};\n+\n+export type GitHubProjectSetupPlan = {\n+  labels: GitHubLabelSpec[];\n+  milestones: GitHubMilestoneSpec[];\n+  issues: GitHubIssueSpec[];\n+};\n+\n+const baseLabels: GitHubLabelSpec[] = [\n+  { name: \"setup\", color: \"0E8A16\", description: \"Repository setup and project foundations\" },\n+  { name: \"github\", color: \"5319E7\", description: \"GitHub configuration, templates, and collaboration workflow\" },\n+  { name: \"ci\", color: \"1D76DB\", description: \"Continuous integration and automated checks\" },\n+  { name: \"release\", color: \"FBCA04\", description: \"Versioning, packaging, and release automation\" },\n+  { name: \"product\", color: \"0E8A16\", description: \"Product strategy, vision, PRD, and scope\" },\n+  { name: \"prd\", color: \"BFDADC\", description: \"Product requirements documents\" },\n+  { name: \"use-cases\", color: \"F9D0C4\", description: \"Use cases, scenarios, and user workflows\" },\n+  { name: \"ux-research\", color: \"D4C5F9\", description: \"User research, personas, journeys, and UX inputs\" },\n+  { name: \"architecture\", color: \"C5DEF5\", description: \"Architecture decisions and system boundaries\" },\n+  { name: \"ui\", color: \"D4C5F9\", description: \"User interface and frontend application work\" },\n+  { name: \"testing\", color: \"006B75\", description: \"Tests, test harnesses, and verification strategy\" },\n+  { name: \"traceability\", color: \"C2E0C6\", description: \"Requirement IDs, mappings, and acceptance traceability\" },\n+  { name: \"documentation\", color: \"0075CA\", description: \"Improvements or additions to documentation\" },\n+  { name: \"pages\", color: \"0366D6\", description: \"GitHub Pages and public site work\" },\n+];\n+\n+const p3Labels: GitHubLabelSpec[] = [\n+  { name: \"p3-express\", color: \"0052CC\", description: \"P3.express project management activities\" },\n+  { name: \"project-management\", color: \"5319E7\", description: \"Project governance, coordination, decision gates, and registers\" },\n+  { name: \"governance\", color: \"B60205\", description: \"Roles, decisions, approvals, and management controls\" },\n+  { name: \"risk\", color: \"D93F0B\", description: \"Risks, issues, responses, and follow-up actions\" },\n+  { name: \"decision-gate\", color: \"FBCA04\", description: \"Go/no-go gates and approval checkpoints\" },\n+];\n+\n+const pluginLabels: GitHubLabelSpec[] = [\n+  { name: \"plugin-shell\", color: \"BFD4F2\", description: \"Plugin shell architecture and foundation\" },\n+  { name: \"tooling\", color: \"FEF2C0\", description: \"Developer tooling, linting, formatting, and documentation generation\" },\n+  { name: \"marketplace\", color: \"F9D0C4\", description: \"Marketplace readiness and packaging requirements\" },\n+];\n+\n+/**\n+ * Build a GitHub-native project setup plan for a new product repository.\n+ *\n+ * @param input - Product name, project profile, and governance options.\n+ * @returns Labels, milestones, and issues to create in GitHub.\n+ */\n+export function buildGitHubProjectSetupPlan(input: ProjectSetupInput): GitHubProjectSetupPlan {\n+  const labels = dedupeLabels([...baseLabels, ...(input.includeP3 ? p3Labels : []), ...(input.profile === \"obsidian-plugin\" ? pluginLabels : [])]);\n+  const milestones = [\n+    {\n+      title: \"v1 repo setup\",\n+      description: \"Repository and GitHub work environment needed before product development starts.\",\n+    },\n+    {\n+      title: \"v1 product setup\",\n+      description: \"Product vision, PRDs, use cases, UX/design inputs, architecture inputs, and traceability baseline.\",\n+    },\n+    ...(input.profile === \"obsidian-plugin\"\n+      ? [\n+          {\n+            title: \"v1 plugin shell\",\n+            description: \"Plugin architecture, tooling, isolated UI shell, and marketplace-ready foundations before feature development.\",\n+          },\n+        ]\n+      : []),\n+    ...(input.includeP3\n+      ? [\n+          {\n+            title: \"P3 project initiation\",\n+            description: \"P3.express A01-A09 project initiation activities up to kickoff, plus startup communication planning.\",\n+          },\n+        ]\n+      : []),\n+  ];\n+\n+  return {\n+    labels,\n+    milestones,\n+    issues: [\n+      ...repoSetupIssues(input),\n+      ...productSetupIssues(input),\n+      ...(input.profile === \"obsidian-plugin\" ? pluginShellIssues(input) : []),\n+      ...(input.includeP3 ? p3InitiationIssues(input) : []),\n+    ],\n+  };\n+}\n+\n+/**\n+ * Render a project setup plan as Markdown for review or dry-run output.\n+ *\n+ * @param plan - GitHub setup plan.\n+ * @returns Markdown summary.\n+ */\n+export function renderGitHubProjectSetupPlan(plan: GitHubProjectSetupPlan): string {\n+  return [\n+    \"# GitHub Project Setup Plan\",\n+    \"\",\n+    \"## Labels\",\n+    ...plan.labels.map((label) => `- \\`${label.name}\\` - ${label.description}`),\n+    \"\",\n+    \"## Milestones\",\n+    ...plan.milestones.map((milestone) => `- \\`${milestone.title}\\` - ${milestone.description}`),\n+    \"\",\n+    \"## Issues\",\n+    ...plan.issues.map((issue) => `- \\`${issue.milestone}\\` / ${issue.title}`),\n+    \"\",\n+  ].join(\"\\n\");\n+}\n+\n+/**\n+ * Apply a project setup plan to a GitHub repository with the GitHub CLI.\n+ *\n+ * Existing labels are updated only when the local `gh label create` command\n+ * supports `--force`; otherwise existing labels are left in place.\n+ *\n+ * @param repo - Repository in `owner/name` form.\n+ * @param plan - Project setup plan to create.\n+ */\n+export function applyGitHubProjectSetupPlan(repo: string, plan: GitHubProjectSetupPlan): void {\n+  for (const label of plan.labels) {\n+    runGh([\"label\", \"create\", label.name, \"--repo\", repo, \"--color\", label.color, \"--description\", label.description, \"--force\"]);\n+  }\n+  for (const milestone of plan.milestones) {\n+    runGh([\"api\", `repos/${repo}/milestones`, \"-f\", `title=${milestone.title}`, \"-f\", `description=${milestone.description}`]);\n+  }\n+  for (const issue of plan.issues) {\n+    runGh([\n+      \"issue\",\n+      \"create\",\n+      \"--repo\",\n+      repo,\n+      \"--title\",\n+      issue.title,\n+      \"--body\",\n+      issue.body,\n+      \"--label\",\n+      issue.labels.join(\",\"),\n+      \"--milestone\",\n+      issue.milestone,\n+    ]);\n+  }\n+}\n+\n+function runGh(args: string[]): void {\n+  const result = spawnSync(\"gh\", args, { stdio: \"inherit\", windowsHide: true });\n+  if (result.error) throw result.error;\n+  if (result.status !== 0) {\n+    throw new Error(`gh ${args.join(\" \")} failed with status ${result.status}`);\n+  }\n+}\n+\n+function repoSetupIssues(input: ProjectSetupInput): GitHubIssueSpec[] {\n+  return [\n+    issue(\"v1 repo setup\", \"Objective: make the GitHub work environment ready for development\", [\"setup\", \"github\"], [\n+      \"## Objective\",\n+      \"\",\n+      `Prepare the ${input.projectName} GitHub repository so product development can start smoothly once the setup backlog is complete.`,\n+      \"\",\n+      \"## Deliverables\",\n+      \"\",\n+      \"- Repository identity, README, license, and contribution docs.\",\n+      \"- Issue and pull request templates.\",\n+      \"- Labels, milestones, and project-management conventions.\",\n+      \"- CI verification workflow.\",\n+      \"- Release/package workflow.\",\n+      \"- Dependency and security maintenance.\",\n+      \"- Local development documentation.\",\n+      \"- GitHub Pages product entry point.\",\n+      \"\",\n+      \"## Acceptance Criteria\",\n+      \"\",\n+      \"- Contributors can clone, install, verify, and open a PR from documented instructions.\",\n+      \"- Issues and PRs collect the information needed for planning and review.\",\n+      \"- GitHub milestones and labels reflect the product setup model.\",\n+      \"- The public README links to product, engineering, and contribution entry points.\",\n+    ]),\n+    issue(\"v1 repo setup\", \"Add repository identity, README, license, and baseline documentation\", [\"setup\", \"documentation\"], [\n+      \"## Goal\",\n+      \"\",\n+      \"Give the repository a clear public identity and enough baseline documentation for collaborators to understand the product and how work happens.\",\n+      \"\",\n+      \"## Acceptance Criteria\",\n+      \"\",\n+      \"- README explains the product, status, and development entry points.\",\n+      \"- License and contribution expectations are visible from the repository root.\",\n+      \"- README links to product vision, PRDs, use cases, product page, and development docs once available.\",\n+    ]),\n+    issue(\"v1 repo setup\", \"Set up GitHub issue templates, PR template, labels, and milestone conventions\", [\"setup\", \"github\", \"documentation\"], [\n+      \"## Goal\",\n+      \"\",\n+      \"Make GitHub usable as the planning and review workspace before implementation begins.\",\n+      \"\",\n+      \"## Acceptance Criteria\",\n+      \"\",\n+      \"- Issue templates exist for product tasks, bugs, feature requests, decisions, and setup work.\",\n+      \"- PR template asks for summary, linked issue, verification, screenshots when UI changes, and risks.\",\n+      \"- Label and milestone conventions are documented.\",\n+    ]),\n+    issue(\"v1 repo setup\", \"Configure GitHub Projects, repository features, and management views\", [\"setup\", \"github\", \"project-management\"], [",
      "path": "scripts/lib/github-project-setup.ts",
      "commit_id": "ce3ebe03d6062ebc95e39a554f3875791d5dbeb2",
      "original_commit_id": "b47d730048c34dc4e9f850d1abca3f92d463b08f",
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
      "body": "Addressed in d2ed1bd. `project-management` is now part of the base label set so `--no-p3` plans cannot reference an undeclared label. Added coverage that every generated issue references declared labels and milestones. Verification: `npm run verify`.",
      "created_at": "2026-05-01T11:24:39Z",
      "updated_at": "2026-05-01T11:24:40Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/121#discussion_r3173000551",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/121",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3173000551"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/121#discussion_r3173000551"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/121"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3173000551/reactions",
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
      "line": 277,
      "original_line": 224,
      "side": "RIGHT",
      "in_reply_to_id": 3172995158,
      "author_association": "OWNER",
      "original_position": 224,
      "position": 277,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3173016396",
      "pull_request_review_id": 4210975620,
      "id": 3173016396,
      "node_id": "PRRC_kwDOSNUxQM69IGNM",
      "diff_hunk": "@@ -0,0 +1,437 @@\n+import { spawnSync } from \"node:child_process\";\n+\n+export type ProjectSetupProfile = \"generic-product\" | \"obsidian-plugin\";\n+\n+export type ProjectSetupInput = {\n+  projectName: string;\n+  profile: ProjectSetupProfile;\n+  includeP3: boolean;\n+};\n+\n+export type GitHubLabelSpec = {\n+  name: string;\n+  color: string;\n+  description: string;\n+};\n+\n+export type GitHubMilestoneSpec = {\n+  title: string;\n+  description: string;\n+};\n+\n+export type GitHubIssueSpec = {\n+  title: string;\n+  body: string;\n+  labels: string[];\n+  milestone: string;\n+};\n+\n+export type GitHubProjectSetupPlan = {\n+  labels: GitHubLabelSpec[];\n+  milestones: GitHubMilestoneSpec[];\n+  issues: GitHubIssueSpec[];\n+};\n+\n+const baseLabels: GitHubLabelSpec[] = [\n+  { name: \"setup\", color: \"0E8A16\", description: \"Repository setup and project foundations\" },\n+  { name: \"github\", color: \"5319E7\", description: \"GitHub configuration, templates, and collaboration workflow\" },\n+  { name: \"project-management\", color: \"5319E7\", description: \"Project governance, coordination, decision gates, and registers\" },\n+  { name: \"ci\", color: \"1D76DB\", description: \"Continuous integration and automated checks\" },\n+  { name: \"release\", color: \"FBCA04\", description: \"Versioning, packaging, and release automation\" },\n+  { name: \"product\", color: \"0E8A16\", description: \"Product strategy, vision, PRD, and scope\" },\n+  { name: \"prd\", color: \"BFDADC\", description: \"Product requirements documents\" },\n+  { name: \"use-cases\", color: \"F9D0C4\", description: \"Use cases, scenarios, and user workflows\" },\n+  { name: \"ux-research\", color: \"D4C5F9\", description: \"User research, personas, journeys, and UX inputs\" },\n+  { name: \"architecture\", color: \"C5DEF5\", description: \"Architecture decisions and system boundaries\" },\n+  { name: \"ui\", color: \"D4C5F9\", description: \"User interface and frontend application work\" },\n+  { name: \"testing\", color: \"006B75\", description: \"Tests, test harnesses, and verification strategy\" },\n+  { name: \"traceability\", color: \"C2E0C6\", description: \"Requirement IDs, mappings, and acceptance traceability\" },\n+  { name: \"documentation\", color: \"0075CA\", description: \"Improvements or additions to documentation\" },\n+  { name: \"pages\", color: \"0366D6\", description: \"GitHub Pages and public site work\" },\n+];\n+\n+const p3Labels: GitHubLabelSpec[] = [\n+  { name: \"p3-express\", color: \"0052CC\", description: \"P3.express project management activities\" },\n+  { name: \"governance\", color: \"B60205\", description: \"Roles, decisions, approvals, and management controls\" },\n+  { name: \"risk\", color: \"D93F0B\", description: \"Risks, issues, responses, and follow-up actions\" },\n+  { name: \"decision-gate\", color: \"FBCA04\", description: \"Go/no-go gates and approval checkpoints\" },\n+];\n+\n+const pluginLabels: GitHubLabelSpec[] = [\n+  { name: \"plugin-shell\", color: \"BFD4F2\", description: \"Plugin shell architecture and foundation\" },\n+  { name: \"tooling\", color: \"FEF2C0\", description: \"Developer tooling, linting, formatting, and documentation generation\" },\n+  { name: \"marketplace\", color: \"F9D0C4\", description: \"Marketplace readiness and packaging requirements\" },\n+];\n+\n+/**\n+ * Build a GitHub-native project setup plan for a new product repository.\n+ *\n+ * @param input - Product name, project profile, and governance options.\n+ * @returns Labels, milestones, and issues to create in GitHub.\n+ */\n+export function buildGitHubProjectSetupPlan(input: ProjectSetupInput): GitHubProjectSetupPlan {\n+  const labels = dedupeLabels([...baseLabels, ...(input.includeP3 ? p3Labels : []), ...(input.profile === \"obsidian-plugin\" ? pluginLabels : [])]);\n+  const milestones = [\n+    {\n+      title: \"v1 repo setup\",\n+      description: \"Repository and GitHub work environment needed before product development starts.\",\n+    },\n+    {\n+      title: \"v1 product setup\",\n+      description: \"Product vision, PRDs, use cases, UX/design inputs, architecture inputs, and traceability baseline.\",\n+    },\n+    ...(input.profile === \"obsidian-plugin\"\n+      ? [\n+          {\n+            title: \"v1 plugin shell\",\n+            description: \"Plugin architecture, tooling, isolated UI shell, and marketplace-ready foundations before feature development.\",\n+          },\n+        ]\n+      : []),\n+    ...(input.includeP3\n+      ? [\n+          {\n+            title: \"P3 project initiation\",\n+            description: \"P3.express A01-A09 project initiation activities up to kickoff, plus startup communication planning.\",\n+          },\n+        ]\n+      : []),\n+  ];\n+\n+  return {\n+    labels,\n+    milestones,\n+    issues: [\n+      ...repoSetupIssues(input),\n+      ...productSetupIssues(input),\n+      ...(input.profile === \"obsidian-plugin\" ? pluginShellIssues(input) : []),\n+      ...(input.includeP3 ? p3InitiationIssues(input) : []),\n+    ],\n+  };\n+}\n+\n+/**\n+ * Render a project setup plan as Markdown for review or dry-run output.\n+ *\n+ * @param plan - GitHub setup plan.\n+ * @returns Markdown summary.\n+ */\n+export function renderGitHubProjectSetupPlan(plan: GitHubProjectSetupPlan): string {\n+  return [\n+    \"# GitHub Project Setup Plan\",\n+    \"\",\n+    \"## Labels\",\n+    ...plan.labels.map((label) => `- \\`${label.name}\\` - ${label.description}`),\n+    \"\",\n+    \"## Milestones\",\n+    ...plan.milestones.map((milestone) => `- \\`${milestone.title}\\` - ${milestone.description}`),\n+    \"\",\n+    \"## Issues\",\n+    ...plan.issues.map((issue) => `- \\`${issue.milestone}\\` / ${issue.title}`),\n+    \"\",\n+  ].join(\"\\n\");\n+}\n+\n+/**\n+ * Apply a project setup plan to a GitHub repository with the GitHub CLI.\n+ *\n+ * Existing labels are updated only when the local `gh label create` command\n+ * supports `--force`; otherwise existing labels are left in place.\n+ *\n+ * @param repo - Repository in `owner/name` form.\n+ * @param plan - Project setup plan to create.\n+ */\n+export function applyGitHubProjectSetupPlan(repo: string, plan: GitHubProjectSetupPlan): void {\n+  for (const label of plan.labels) {\n+    runGh([\"label\", \"create\", label.name, \"--repo\", repo, \"--color\", label.color, \"--description\", label.description, \"--force\"]);\n+  }\n+  const existingMilestones = listExistingMilestoneTitles(repo);\n+  for (const milestone of plan.milestones) {\n+    if (existingMilestones.has(milestone.title)) continue;\n+    runGh([\"api\", `repos/${repo}/milestones`, \"-f\", `title=${milestone.title}`, \"-f\", `description=${milestone.description}`]);\n+    existingMilestones.add(milestone.title);\n+  }\n+  for (const issue of plan.issues) {\n+    runGh([",
      "path": "scripts/lib/github-project-setup.ts",
      "commit_id": "ce3ebe03d6062ebc95e39a554f3875791d5dbeb2",
      "original_commit_id": "d2ed1bdcca648a9ccdb1715f6efff475e1395152",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Make issue creation idempotent across reruns**\n\nThis loop always calls `gh issue create` for every planned issue without checking whether an equivalent issue already exists in the target repo, so a second `--execute` run duplicates the full setup backlog. That directly undermines the script’s stated repeatable setup goal and can quickly clutter project tracking with duplicate governance/setup tickets; add an existence check (for example by milestone+title) before creating each issue.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-01T11:32:20Z",
      "updated_at": "2026-05-01T11:32:20Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/121#discussion_r3173016396",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/121",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3173016396"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/121#discussion_r3173016396"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/121"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3173016396/reactions",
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
      "start_line": 155,
      "original_start_line": 154,
      "start_side": "RIGHT",
      "line": 158,
      "original_line": 155,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 155,
      "position": 158,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3173025942",
      "pull_request_review_id": 4210985674,
      "id": 3173025942,
      "node_id": "PRRC_kwDOSNUxQM69IIiW",
      "diff_hunk": "@@ -0,0 +1,437 @@\n+import { spawnSync } from \"node:child_process\";\n+\n+export type ProjectSetupProfile = \"generic-product\" | \"obsidian-plugin\";\n+\n+export type ProjectSetupInput = {\n+  projectName: string;\n+  profile: ProjectSetupProfile;\n+  includeP3: boolean;\n+};\n+\n+export type GitHubLabelSpec = {\n+  name: string;\n+  color: string;\n+  description: string;\n+};\n+\n+export type GitHubMilestoneSpec = {\n+  title: string;\n+  description: string;\n+};\n+\n+export type GitHubIssueSpec = {\n+  title: string;\n+  body: string;\n+  labels: string[];\n+  milestone: string;\n+};\n+\n+export type GitHubProjectSetupPlan = {\n+  labels: GitHubLabelSpec[];\n+  milestones: GitHubMilestoneSpec[];\n+  issues: GitHubIssueSpec[];\n+};\n+\n+const baseLabels: GitHubLabelSpec[] = [\n+  { name: \"setup\", color: \"0E8A16\", description: \"Repository setup and project foundations\" },\n+  { name: \"github\", color: \"5319E7\", description: \"GitHub configuration, templates, and collaboration workflow\" },\n+  { name: \"project-management\", color: \"5319E7\", description: \"Project governance, coordination, decision gates, and registers\" },\n+  { name: \"ci\", color: \"1D76DB\", description: \"Continuous integration and automated checks\" },\n+  { name: \"release\", color: \"FBCA04\", description: \"Versioning, packaging, and release automation\" },\n+  { name: \"product\", color: \"0E8A16\", description: \"Product strategy, vision, PRD, and scope\" },\n+  { name: \"prd\", color: \"BFDADC\", description: \"Product requirements documents\" },\n+  { name: \"use-cases\", color: \"F9D0C4\", description: \"Use cases, scenarios, and user workflows\" },\n+  { name: \"ux-research\", color: \"D4C5F9\", description: \"User research, personas, journeys, and UX inputs\" },\n+  { name: \"architecture\", color: \"C5DEF5\", description: \"Architecture decisions and system boundaries\" },\n+  { name: \"ui\", color: \"D4C5F9\", description: \"User interface and frontend application work\" },\n+  { name: \"testing\", color: \"006B75\", description: \"Tests, test harnesses, and verification strategy\" },\n+  { name: \"traceability\", color: \"C2E0C6\", description: \"Requirement IDs, mappings, and acceptance traceability\" },\n+  { name: \"documentation\", color: \"0075CA\", description: \"Improvements or additions to documentation\" },\n+  { name: \"pages\", color: \"0366D6\", description: \"GitHub Pages and public site work\" },\n+];\n+\n+const p3Labels: GitHubLabelSpec[] = [\n+  { name: \"p3-express\", color: \"0052CC\", description: \"P3.express project management activities\" },\n+  { name: \"governance\", color: \"B60205\", description: \"Roles, decisions, approvals, and management controls\" },\n+  { name: \"risk\", color: \"D93F0B\", description: \"Risks, issues, responses, and follow-up actions\" },\n+  { name: \"decision-gate\", color: \"FBCA04\", description: \"Go/no-go gates and approval checkpoints\" },\n+];\n+\n+const pluginLabels: GitHubLabelSpec[] = [\n+  { name: \"plugin-shell\", color: \"BFD4F2\", description: \"Plugin shell architecture and foundation\" },\n+  { name: \"tooling\", color: \"FEF2C0\", description: \"Developer tooling, linting, formatting, and documentation generation\" },\n+  { name: \"marketplace\", color: \"F9D0C4\", description: \"Marketplace readiness and packaging requirements\" },\n+];\n+\n+/**\n+ * Build a GitHub-native project setup plan for a new product repository.\n+ *\n+ * @param input - Product name, project profile, and governance options.\n+ * @returns Labels, milestones, and issues to create in GitHub.\n+ */\n+export function buildGitHubProjectSetupPlan(input: ProjectSetupInput): GitHubProjectSetupPlan {\n+  const labels = dedupeLabels([...baseLabels, ...(input.includeP3 ? p3Labels : []), ...(input.profile === \"obsidian-plugin\" ? pluginLabels : [])]);\n+  const milestones = [\n+    {\n+      title: \"v1 repo setup\",\n+      description: \"Repository and GitHub work environment needed before product development starts.\",\n+    },\n+    {\n+      title: \"v1 product setup\",\n+      description: \"Product vision, PRDs, use cases, UX/design inputs, architecture inputs, and traceability baseline.\",\n+    },\n+    ...(input.profile === \"obsidian-plugin\"\n+      ? [\n+          {\n+            title: \"v1 plugin shell\",\n+            description: \"Plugin architecture, tooling, isolated UI shell, and marketplace-ready foundations before feature development.\",\n+          },\n+        ]\n+      : []),\n+    ...(input.includeP3\n+      ? [\n+          {\n+            title: \"P3 project initiation\",\n+            description: \"P3.express A01-A09 project initiation activities up to kickoff, plus startup communication planning.\",\n+          },\n+        ]\n+      : []),\n+  ];\n+\n+  return {\n+    labels,\n+    milestones,\n+    issues: [\n+      ...repoSetupIssues(input),\n+      ...productSetupIssues(input),\n+      ...(input.profile === \"obsidian-plugin\" ? pluginShellIssues(input) : []),\n+      ...(input.includeP3 ? p3InitiationIssues(input) : []),\n+    ],\n+  };\n+}\n+\n+/**\n+ * Render a project setup plan as Markdown for review or dry-run output.\n+ *\n+ * @param plan - GitHub setup plan.\n+ * @returns Markdown summary.\n+ */\n+export function renderGitHubProjectSetupPlan(plan: GitHubProjectSetupPlan): string {\n+  return [\n+    \"# GitHub Project Setup Plan\",\n+    \"\",\n+    \"## Labels\",\n+    ...plan.labels.map((label) => `- \\`${label.name}\\` - ${label.description}`),\n+    \"\",\n+    \"## Milestones\",\n+    ...plan.milestones.map((milestone) => `- \\`${milestone.title}\\` - ${milestone.description}`),\n+    \"\",\n+    \"## Issues\",\n+    ...plan.issues.map((issue) => `- \\`${issue.milestone}\\` / ${issue.title}`),\n+    \"\",\n+  ].join(\"\\n\");\n+}\n+\n+/**\n+ * Apply a project setup plan to a GitHub repository with the GitHub CLI.\n+ *\n+ * Existing labels are updated only when the local `gh label create` command\n+ * supports `--force`; otherwise existing labels are left in place.\n+ *\n+ * @param repo - Repository in `owner/name` form.\n+ * @param plan - Project setup plan to create.\n+ */\n+export function applyGitHubProjectSetupPlan(repo: string, plan: GitHubProjectSetupPlan): void {\n+  for (const label of plan.labels) {\n+    runGh([\"label\", \"create\", label.name, \"--repo\", repo, \"--color\", label.color, \"--description\", label.description, \"--force\"]);\n+  }\n+  const existingMilestones = listExistingMilestoneTitles(repo);\n+  for (const milestone of plan.milestones) {\n+    if (existingMilestones.has(milestone.title)) continue;\n+    runGh([\"api\", `repos/${repo}/milestones`, \"-f\", `title=${milestone.title}`, \"-f\", `description=${milestone.description}`]);\n+    existingMilestones.add(milestone.title);\n+  }\n+  for (const issue of plan.issues) {\n+    runGh([",
      "path": "scripts/lib/github-project-setup.ts",
      "commit_id": "ce3ebe03d6062ebc95e39a554f3875791d5dbeb2",
      "original_commit_id": "d2ed1bdcca648a9ccdb1715f6efff475e1395152",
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
      "body": "Addressed in ce3ebe0. The execute path now reads existing issues across all states and skips planned issue creation when the same milestone+title already exists, so reruns do not duplicate the setup backlog. Added coverage that planned issue titles are unique within each milestone. Verification: `npm run verify`.",
      "created_at": "2026-05-01T11:36:11Z",
      "updated_at": "2026-05-01T11:36:11Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/121#discussion_r3173025942",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/121",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3173025942"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/121#discussion_r3173025942"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/121"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3173025942/reactions",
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
      "start_line": 155,
      "original_start_line": 154,
      "start_side": "RIGHT",
      "line": 158,
      "original_line": 155,
      "side": "RIGHT",
      "in_reply_to_id": 3173016396,
      "author_association": "OWNER",
      "original_position": 155,
      "position": 158,
      "subject_type": "line"
    }
  ]
}
```

</details>
