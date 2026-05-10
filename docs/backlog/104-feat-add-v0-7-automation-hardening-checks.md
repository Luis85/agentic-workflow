---
number: 104
kind: pull-request
type: pull-request
type_locked: false
title: "feat: add v0.7 automation hardening checks"
aliases:
  - "feat: add v0.7 automation hardening checks"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/104
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-01T09:31:02Z
updated_at: 2026-05-01T09:52:22Z
closed_at: 2026-05-01T09:52:20Z
comments_count: 0
events_count: 4
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-01T09:52:20Z
merge_commit_sha: 9b94f067de4045f147555b3491fcb5424aeb0127
base_ref: main
head_ref: feat/v07-automation-hardening
review_count: 3
review_comments_count: 4
commit_count: 2
changed_files: 50
additions: 2715
deletions: 5
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

# feat: add v0.7 automation hardening checks

Source: https://github.com/Luis85/agentic-workflow/pull/104

## Body

## Summary

- Adds `tools/automation-registry.yml` as the canonical inventory for scripts, checks, fixers, workflows, skills, and operational agents.
- Adds `check:automation-registry`, `check:agents`, tiered gates (`check:fast`, `check:content`, `check:workflow`), `verify:changed`, and `verify:json`.
- Treats agent/skill/operational bot artifacts as validated automation surfaces and documents the new contract for humans, agents, Codex, and generated script docs.

Refs #98.

## Verification

- `npm run check:automation-registry`
- `npm run check:agents`
- `npm run test:scripts`
- `npm run typecheck:scripts`
- `npm run check:fast`
- `npm run check:content`
- `npm run check:workflow`
- `npm run verify:json`
- `npm run verify`

## Known limitations

- `verify:changed` intentionally maps to the fast gate for now; true changed-file scoping can be added after the registry and diagnostics contract have stabilized.
- Deterministic checks validate artifact structure and discoverability only; critic-agent review remains required for judgment calls.

## Comments
_No comments._

## Issue Events

```json
[
  {
    "id": 25067086656,
    "node_id": "HRDE_lADOSNUxQM8AAAABBBmrQM8AAAAF1h1jQA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25067086656",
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
    "created_at": "2026-05-01T09:52:22Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/104",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/104/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/104/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/104/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/104",
      "id": 4363758400,
      "node_id": "PR_kwDOSNUxQM7XYveg",
      "number": 104,
      "title": "feat: add v0.7 automation hardening checks",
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
      "created_at": "2026-05-01T09:31:02Z",
      "updated_at": "2026-05-01T09:52:22Z",
      "closed_at": "2026-05-01T09:52:20Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/104",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/104",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/104.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/104.patch",
        "merged_at": "2026-05-01T09:52:20Z"
      },
      "body": "## Summary\n\n- Adds `tools/automation-registry.yml` as the canonical inventory for scripts, checks, fixers, workflows, skills, and operational agents.\n- Adds `check:automation-registry`, `check:agents`, tiered gates (`check:fast`, `check:content`, `check:workflow`), `verify:changed`, and `verify:json`.\n- Treats agent/skill/operational bot artifacts as validated automation surfaces and documents the new contract for humans, agents, Codex, and generated script docs.\n\nRefs #98.\n\n## Verification\n\n- `npm run check:automation-registry`\n- `npm run check:agents`\n- `npm run test:scripts`\n- `npm run typecheck:scripts`\n- `npm run check:fast`\n- `npm run check:content`\n- `npm run check:workflow`\n- `npm run verify:json`\n- `npm run verify`\n\n## Known limitations\n\n- `verify:changed` intentionally maps to the fast gate for now; true changed-file scoping can be added after the registry and diagnostics contract have stabilized.\n- Deterministic checks validate artifact structure and discoverability only; critic-agent review remains required for judgment calls.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/104/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/104/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25067086327,
    "node_id": "CE_lADOSNUxQM8AAAABBBmrQM8AAAAF1h1h9w",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25067086327",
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
    "created_at": "2026-05-01T09:52:20Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/104",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/104/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/104/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/104/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/104",
      "id": 4363758400,
      "node_id": "PR_kwDOSNUxQM7XYveg",
      "number": 104,
      "title": "feat: add v0.7 automation hardening checks",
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
      "created_at": "2026-05-01T09:31:02Z",
      "updated_at": "2026-05-01T09:52:22Z",
      "closed_at": "2026-05-01T09:52:20Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/104",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/104",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/104.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/104.patch",
        "merged_at": "2026-05-01T09:52:20Z"
      },
      "body": "## Summary\n\n- Adds `tools/automation-registry.yml` as the canonical inventory for scripts, checks, fixers, workflows, skills, and operational agents.\n- Adds `check:automation-registry`, `check:agents`, tiered gates (`check:fast`, `check:content`, `check:workflow`), `verify:changed`, and `verify:json`.\n- Treats agent/skill/operational bot artifacts as validated automation surfaces and documents the new contract for humans, agents, Codex, and generated script docs.\n\nRefs #98.\n\n## Verification\n\n- `npm run check:automation-registry`\n- `npm run check:agents`\n- `npm run test:scripts`\n- `npm run typecheck:scripts`\n- `npm run check:fast`\n- `npm run check:content`\n- `npm run check:workflow`\n- `npm run verify:json`\n- `npm run verify`\n\n## Known limitations\n\n- `verify:changed` intentionally maps to the fast gate for now; true changed-file scoping can be added after the registry and diagnostics contract have stabilized.\n- Deterministic checks validate artifact structure and discoverability only; critic-agent review remains required for judgment calls.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/104/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/104/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25067086309,
    "node_id": "ME_lADOSNUxQM8AAAABBBmrQM8AAAAF1h1h5Q",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25067086309",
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
    "commit_id": "9b94f067de4045f147555b3491fcb5424aeb0127",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/9b94f067de4045f147555b3491fcb5424aeb0127",
    "created_at": "2026-05-01T09:52:20Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/104",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/104/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/104/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/104/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/104",
      "id": 4363758400,
      "node_id": "PR_kwDOSNUxQM7XYveg",
      "number": 104,
      "title": "feat: add v0.7 automation hardening checks",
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
      "created_at": "2026-05-01T09:31:02Z",
      "updated_at": "2026-05-01T09:52:22Z",
      "closed_at": "2026-05-01T09:52:20Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/104",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/104",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/104.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/104.patch",
        "merged_at": "2026-05-01T09:52:20Z"
      },
      "body": "## Summary\n\n- Adds `tools/automation-registry.yml` as the canonical inventory for scripts, checks, fixers, workflows, skills, and operational agents.\n- Adds `check:automation-registry`, `check:agents`, tiered gates (`check:fast`, `check:content`, `check:workflow`), `verify:changed`, and `verify:json`.\n- Treats agent/skill/operational bot artifacts as validated automation surfaces and documents the new contract for humans, agents, Codex, and generated script docs.\n\nRefs #98.\n\n## Verification\n\n- `npm run check:automation-registry`\n- `npm run check:agents`\n- `npm run test:scripts`\n- `npm run typecheck:scripts`\n- `npm run check:fast`\n- `npm run check:content`\n- `npm run check:workflow`\n- `npm run verify:json`\n- `npm run verify`\n\n## Known limitations\n\n- `verify:changed` intentionally maps to the fast gate for now; true changed-file scoping can be added after the registry and diagnostics contract have stabilized.\n- Deterministic checks validate artifact structure and discoverability only; critic-agent review remains required for judgment calls.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/104/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/104/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25066878962,
    "node_id": "RTE_lADOSNUxQM8AAAABBBmrQM8AAAAF1ho38g",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25066878962",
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
    "created_at": "2026-05-01T09:41:06Z",
    "rename": {
      "from": "Add v0.7 automation hardening checks",
      "to": "feat: add v0.7 automation hardening checks"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/104",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/104/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/104/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/104/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/104",
      "id": 4363758400,
      "node_id": "PR_kwDOSNUxQM7XYveg",
      "number": 104,
      "title": "feat: add v0.7 automation hardening checks",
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
      "created_at": "2026-05-01T09:31:02Z",
      "updated_at": "2026-05-01T09:52:22Z",
      "closed_at": "2026-05-01T09:52:20Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/104",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/104",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/104.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/104.patch",
        "merged_at": "2026-05-01T09:52:20Z"
      },
      "body": "## Summary\n\n- Adds `tools/automation-registry.yml` as the canonical inventory for scripts, checks, fixers, workflows, skills, and operational agents.\n- Adds `check:automation-registry`, `check:agents`, tiered gates (`check:fast`, `check:content`, `check:workflow`), `verify:changed`, and `verify:json`.\n- Treats agent/skill/operational bot artifacts as validated automation surfaces and documents the new contract for humans, agents, Codex, and generated script docs.\n\nRefs #98.\n\n## Verification\n\n- `npm run check:automation-registry`\n- `npm run check:agents`\n- `npm run test:scripts`\n- `npm run typecheck:scripts`\n- `npm run check:fast`\n- `npm run check:content`\n- `npm run check:workflow`\n- `npm run verify:json`\n- `npm run verify`\n\n## Known limitations\n\n- `verify:changed` intentionally maps to the fast gate for now; true changed-file scoping can be added after the registry and diagnostics contract have stabilized.\n- Deterministic checks validate artifact structure and discoverability only; critic-agent review remains required for judgment calls.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/104/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/104/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  }
]
```

## Reviews

### Review 4210722880

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: 398d29aede238e6dd75e4b77e015f78786b4ffdd
- Submitted: 2026-05-01T09:36:15Z
- URL: https://github.com/Luis85/agentic-workflow/pull/104#pullrequestreview-4210722880


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `398d29aede`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4210734287

- Author: Luis85
- State: COMMENTED
- Commit: e38164b9ce81581e6dd0308d1c5a0da6266dc5d6
- Submitted: 2026-05-01T09:40:46Z
- URL: https://github.com/Luis85/agentic-workflow/pull/104#pullrequestreview-4210734287

_No body._

### Review 4210734358

- Author: Luis85
- State: COMMENTED
- Commit: e38164b9ce81581e6dd0308d1c5a0da6266dc5d6
- Submitted: 2026-05-01T09:40:48Z
- URL: https://github.com/Luis85/agentic-workflow/pull/104#pullrequestreview-4210734358

_No body._

## Review Comments

### Review Comment 3172760945

- Author: chatgpt-codex-connector[bot]
- Path: scripts/lib/runner.ts
- Line: 92
- Commit: e38164b9ce81581e6dd0308d1c5a0da6266dc5d6
- Created: 2026-05-01T09:36:15Z
- Updated: 2026-05-01T09:36:15Z
- URL: https://github.com/Luis85/agentic-workflow/pull/104#discussion_r3172760945

```diff
@@ -55,6 +55,58 @@ export function runNodeTasks(
   console.log(`${heading}: ok in ${formatDuration(Date.now() - startedAt)}`);
 }
 
+/**
+ * Run repository tasks and emit one machine-readable aggregate result.
+ *
+ * JSON-capable script tasks are invoked with `--json`; other tasks are reported
+ * with a stable rerun command when they fail. This command is intended for
+ * agents and CI adapters, while `npm run verify` remains the human default.
+ *
+ * @param {NodeTask[]} tasks - Tasks to execute.
+ * @param {{ heading?: string }} [options] - Runner behavior.
+ */
+export function runNodeTasksJson(tasks: NodeTask[], options: { heading?: string } = {}): void {
+  const { heading = "runner" } = options;
+  const results: CheckResult[] = [];
+
+  for (const task of tasks) {
+    const invocation = taskInvocation(task);
+    const args = task.script && task.jsonDiagnostics ? [...invocation.args, "--json"] : invocation.args;
+    const result = spawnSync(invocation.command, args, {
+      encoding: "utf8",
+      stdio: "pipe",
+      windowsHide: true,
+    });
+    const rerun = `npm run ${task.name}`;
+
+    if (result.status === 0) {
+      results.push({ check: task.name, status: "pass", errors: [], rerun });
+      continue;
+    }
+
+    const parsed = task.script && task.jsonDiagnostics ? parseCheckResult(String(result.stdout || "").trim()) : null;
+    if (parsed) {
+      results.push({
+        ...parsed,
+        rerun,
+        errors: parsed.errors.map((error) => ({ ...error, rerun: error.rerun || rerun })),
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Validate parsed JSON diagnostics shape before mapping errors**

When a failing JSON-capable task prints syntactically valid JSON that is missing an `errors` array (for example `{"check":"x","status":"fail"}`), this path treats it as parsed and immediately calls `.map` on `parsed.errors`, which throws and aborts `verify:json` with an uncaught exception. That prevents the runner from returning its structured fallback failure payload and breaks machine consumers in exactly the cases where robust failure reporting is needed.

Useful? React with 👍 / 👎.

### Review Comment 3172760953

- Author: chatgpt-codex-connector[bot]
- Path: scripts/lib/automation-registry.ts
- Line: 134
- Commit: 398d29aede238e6dd75e4b77e015f78786b4ffdd
- Created: 2026-05-01T09:36:15Z
- Updated: 2026-05-01T09:36:15Z
- URL: https://github.com/Luis85/agentic-workflow/pull/104#discussion_r3172760953

```diff
@@ -0,0 +1,243 @@
+import fs from "node:fs";
+import path from "node:path";
+import YAML from "yaml";
+import { Diagnostic, DiagnosticInput } from "./diagnostics.js";
+import { readText, repoRoot, toPosix, walkFiles } from "./repo.js";
+
+export const automationKinds = new Set([
+  "script",
+  "check",
+  "fix",
+  "workflow",
+  "skill",
+  "agent",
+  "operational-agent",
+]);
+
+export type AutomationKind =
+  | "script"
+  | "check"
+  | "fix"
+  | "workflow"
+  | "skill"
+  | "agent"
+  | "operational-agent";
+
+export type AutomationRegistryEntry = {
+  id: string;
+  kind: AutomationKind;
+  command?: string;
+  path?: string;
+  purpose: string;
+  read_only: boolean;
+  safe_to_run_locally: boolean;
+  emits_json: boolean;
+  used_by: string[];
+  rerun_command: string;
+};
+
+export type AutomationRegistry = {
+  version: number;
+  entries: AutomationRegistryEntry[];
+};
+
+type PackageJson = {
+  scripts?: Record<string, string>;
+};
+
+/**
+ * Read and parse the repository automation registry.
+ *
+ * @param {string} [root=repoRoot] - Repository root.
+ * @returns {AutomationRegistry} Parsed registry.
+ */
+export function loadAutomationRegistry(root = repoRoot): AutomationRegistry {
+  const registryPath = path.join(root, "tools", "automation-registry.yml");
+  return YAML.parse(readText(registryPath)) as AutomationRegistry;
+}
+
+/**
+ * Validate the automation registry against repository automation surfaces.
+ *
+ * @param {AutomationRegistry} registry - Parsed automation registry.
+ * @param {string} [root=repoRoot] - Repository root.
+ * @returns {DiagnosticInput[]} Validation diagnostics.
+ */
+export function validateAutomationRegistry(
+  registry: AutomationRegistry,
+  root = repoRoot,
+): DiagnosticInput[] {
+  const errors: Diagnostic[] = [];
+  const registryPath = "tools/automation-registry.yml";
+  const entries = Array.isArray(registry.entries) ? registry.entries : [];
+  const ids = new Set<string>();
+  const commands = new Set<string>();
+  const paths = new Set<string>();
+
+  if (registry.version !== 1) {
+    errors.push({ path: registryPath, code: "AUTO_VERSION", message: "version must be 1" });
+  }
+
+  if (!Array.isArray(registry.entries)) {
+    errors.push({ path: registryPath, code: "AUTO_ENTRIES", message: "entries must be an array" });
+    return errors;
+  }
+
+  entries.forEach((entry, index) => {
+    const prefix = `entries[${index}]`;
+    if (!entry || typeof entry !== "object") {
+      errors.push({ path: registryPath, code: "AUTO_ENTRY", message: `${prefix} must be an object` });
+      return;
+    }
+
+    if (!entry.id) {
+      errors.push({ path: registryPath, code: "AUTO_ID", message: `${prefix} is missing id` });
+    } else if (ids.has(entry.id)) {
+      errors.push({ path: registryPath, code: "AUTO_ID", message: `duplicate id: ${entry.id}` });
+    } else {
+      ids.add(entry.id);
+    }
+
+    if (!automationKinds.has(entry.kind)) {
+      errors.push({
+        path: registryPath,
+        code: "AUTO_KIND",
+        message: `${entry.id || prefix} has invalid kind: ${String(entry.kind)}`,
+      });
+    }
+
+    validateRequiredString(entry, "purpose", registryPath, errors);
+    validateRequiredString(entry, "rerun_command", registryPath, errors);
+    validateRequiredBoolean(entry, "read_only", registryPath, errors);
+    validateRequiredBoolean(entry, "safe_to_run_locally", registryPath, errors);
+    validateRequiredBoolean(entry, "emits_json", registryPath, errors);
+
+    if (!Array.isArray(entry.used_by) || entry.used_by.length === 0) {
+      errors.push({
+        path: registryPath,
+        code: "AUTO_USED_BY",
+        message: `${entry.id || prefix} must list at least one used_by value`,
+      });
+    }
+
+    if (!entry.command && !entry.path) {
+      errors.push({
+        path: registryPath,
+        code: "AUTO_TARGET",
+        message: `${entry.id || prefix} must define command or path`,
+      });
+    }
+
+    if (entry.command) commands.add(entry.command);
+    if (entry.path) {
+      paths.add(entry.path);
+      if (!fs.existsSync(path.join(root, entry.path))) {
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Enforce string type for registry path before filesystem join**

This branch assumes `entry.path` is a string and passes it directly to `path.join`; if the YAML contains a non-string truthy value (for example `path: true` or `path: 1`), `validateAutomationRegistry` throws `ERR_INVALID_ARG_TYPE` instead of returning diagnostics. Since this function is a validator, malformed registry metadata should be reported as validation errors rather than crashing the check runner.

Useful? React with 👍 / 👎.

### Review Comment 3172772359

- Author: Luis85
- Path: scripts/lib/runner.ts
- Line: 92
- Commit: e38164b9ce81581e6dd0308d1c5a0da6266dc5d6
- Created: 2026-05-01T09:40:46Z
- Updated: 2026-05-01T09:40:46Z
- URL: https://github.com/Luis85/agentic-workflow/pull/104#discussion_r3172772359

```diff
@@ -55,6 +55,58 @@ export function runNodeTasks(
   console.log(`${heading}: ok in ${formatDuration(Date.now() - startedAt)}`);
 }
 
+/**
+ * Run repository tasks and emit one machine-readable aggregate result.
+ *
+ * JSON-capable script tasks are invoked with `--json`; other tasks are reported
+ * with a stable rerun command when they fail. This command is intended for
+ * agents and CI adapters, while `npm run verify` remains the human default.
+ *
+ * @param {NodeTask[]} tasks - Tasks to execute.
+ * @param {{ heading?: string }} [options] - Runner behavior.
+ */
+export function runNodeTasksJson(tasks: NodeTask[], options: { heading?: string } = {}): void {
+  const { heading = "runner" } = options;
+  const results: CheckResult[] = [];
+
+  for (const task of tasks) {
+    const invocation = taskInvocation(task);
+    const args = task.script && task.jsonDiagnostics ? [...invocation.args, "--json"] : invocation.args;
+    const result = spawnSync(invocation.command, args, {
+      encoding: "utf8",
+      stdio: "pipe",
+      windowsHide: true,
+    });
+    const rerun = `npm run ${task.name}`;
+
+    if (result.status === 0) {
+      results.push({ check: task.name, status: "pass", errors: [], rerun });
+      continue;
+    }
+
+    const parsed = task.script && task.jsonDiagnostics ? parseCheckResult(String(result.stdout || "").trim()) : null;
+    if (parsed) {
+      results.push({
+        ...parsed,
+        rerun,
+        errors: parsed.errors.map((error) => ({ ...error, rerun: error.rerun || rerun })),
```

Addressed in e38164b9ce81581e6dd0308d1c5a0da6266dc5d6. `runNodeTasksJson` now validates the parsed check-result shape before mapping `errors` and falls back to a structured `TASK_FAILED` diagnostic for malformed JSON payloads. Added regression coverage in `tests/scripts/runner.test.ts`.

Verification: `npm run test:scripts`, `npm run typecheck:scripts`, `npm run verify`.

### Review Comment 3172772401

- Author: Luis85
- Path: scripts/lib/automation-registry.ts
- Line: 134
- Commit: 398d29aede238e6dd75e4b77e015f78786b4ffdd
- Created: 2026-05-01T09:40:48Z
- Updated: 2026-05-01T09:40:48Z
- URL: https://github.com/Luis85/agentic-workflow/pull/104#discussion_r3172772401

```diff
@@ -0,0 +1,243 @@
+import fs from "node:fs";
+import path from "node:path";
+import YAML from "yaml";
+import { Diagnostic, DiagnosticInput } from "./diagnostics.js";
+import { readText, repoRoot, toPosix, walkFiles } from "./repo.js";
+
+export const automationKinds = new Set([
+  "script",
+  "check",
+  "fix",
+  "workflow",
+  "skill",
+  "agent",
+  "operational-agent",
+]);
+
+export type AutomationKind =
+  | "script"
+  | "check"
+  | "fix"
+  | "workflow"
+  | "skill"
+  | "agent"
+  | "operational-agent";
+
+export type AutomationRegistryEntry = {
+  id: string;
+  kind: AutomationKind;
+  command?: string;
+  path?: string;
+  purpose: string;
+  read_only: boolean;
+  safe_to_run_locally: boolean;
+  emits_json: boolean;
+  used_by: string[];
+  rerun_command: string;
+};
+
+export type AutomationRegistry = {
+  version: number;
+  entries: AutomationRegistryEntry[];
+};
+
+type PackageJson = {
+  scripts?: Record<string, string>;
+};
+
+/**
+ * Read and parse the repository automation registry.
+ *
+ * @param {string} [root=repoRoot] - Repository root.
+ * @returns {AutomationRegistry} Parsed registry.
+ */
+export function loadAutomationRegistry(root = repoRoot): AutomationRegistry {
+  const registryPath = path.join(root, "tools", "automation-registry.yml");
+  return YAML.parse(readText(registryPath)) as AutomationRegistry;
+}
+
+/**
+ * Validate the automation registry against repository automation surfaces.
+ *
+ * @param {AutomationRegistry} registry - Parsed automation registry.
+ * @param {string} [root=repoRoot] - Repository root.
+ * @returns {DiagnosticInput[]} Validation diagnostics.
+ */
+export function validateAutomationRegistry(
+  registry: AutomationRegistry,
+  root = repoRoot,
+): DiagnosticInput[] {
+  const errors: Diagnostic[] = [];
+  const registryPath = "tools/automation-registry.yml";
+  const entries = Array.isArray(registry.entries) ? registry.entries : [];
+  const ids = new Set<string>();
+  const commands = new Set<string>();
+  const paths = new Set<string>();
+
+  if (registry.version !== 1) {
+    errors.push({ path: registryPath, code: "AUTO_VERSION", message: "version must be 1" });
+  }
+
+  if (!Array.isArray(registry.entries)) {
+    errors.push({ path: registryPath, code: "AUTO_ENTRIES", message: "entries must be an array" });
+    return errors;
+  }
+
+  entries.forEach((entry, index) => {
+    const prefix = `entries[${index}]`;
+    if (!entry || typeof entry !== "object") {
+      errors.push({ path: registryPath, code: "AUTO_ENTRY", message: `${prefix} must be an object` });
+      return;
+    }
+
+    if (!entry.id) {
+      errors.push({ path: registryPath, code: "AUTO_ID", message: `${prefix} is missing id` });
+    } else if (ids.has(entry.id)) {
+      errors.push({ path: registryPath, code: "AUTO_ID", message: `duplicate id: ${entry.id}` });
+    } else {
+      ids.add(entry.id);
+    }
+
+    if (!automationKinds.has(entry.kind)) {
+      errors.push({
+        path: registryPath,
+        code: "AUTO_KIND",
+        message: `${entry.id || prefix} has invalid kind: ${String(entry.kind)}`,
+      });
+    }
+
+    validateRequiredString(entry, "purpose", registryPath, errors);
+    validateRequiredString(entry, "rerun_command", registryPath, errors);
+    validateRequiredBoolean(entry, "read_only", registryPath, errors);
+    validateRequiredBoolean(entry, "safe_to_run_locally", registryPath, errors);
+    validateRequiredBoolean(entry, "emits_json", registryPath, errors);
+
+    if (!Array.isArray(entry.used_by) || entry.used_by.length === 0) {
+      errors.push({
+        path: registryPath,
+        code: "AUTO_USED_BY",
+        message: `${entry.id || prefix} must list at least one used_by value`,
+      });
+    }
+
+    if (!entry.command && !entry.path) {
+      errors.push({
+        path: registryPath,
+        code: "AUTO_TARGET",
+        message: `${entry.id || prefix} must define command or path`,
+      });
+    }
+
+    if (entry.command) commands.add(entry.command);
+    if (entry.path) {
+      paths.add(entry.path);
+      if (!fs.existsSync(path.join(root, entry.path))) {
```

Addressed in e38164b9ce81581e6dd0308d1c5a0da6266dc5d6. `validateAutomationRegistry` now checks that `command` and `path` are strings before adding them to command/path sets or joining paths, returning diagnostics instead of throwing on malformed YAML. Added regression coverage in `tests/scripts/automation-registry.test.ts`.

Verification: `npm run test:scripts`, `npm run typecheck:scripts`, `npm run verify`.

## Raw API Payload

<details>
<summary>JSON snapshot</summary>

```json
{
  "type": "pull_request",
  "item": {
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/104",
    "id": 3613587360,
    "node_id": "PR_kwDOSNUxQM7XYveg",
    "html_url": "https://github.com/Luis85/agentic-workflow/pull/104",
    "diff_url": "https://github.com/Luis85/agentic-workflow/pull/104.diff",
    "patch_url": "https://github.com/Luis85/agentic-workflow/pull/104.patch",
    "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/104",
    "number": 104,
    "state": "closed",
    "locked": false,
    "title": "feat: add v0.7 automation hardening checks",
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
    "body": "## Summary\n\n- Adds `tools/automation-registry.yml` as the canonical inventory for scripts, checks, fixers, workflows, skills, and operational agents.\n- Adds `check:automation-registry`, `check:agents`, tiered gates (`check:fast`, `check:content`, `check:workflow`), `verify:changed`, and `verify:json`.\n- Treats agent/skill/operational bot artifacts as validated automation surfaces and documents the new contract for humans, agents, Codex, and generated script docs.\n\nRefs #98.\n\n## Verification\n\n- `npm run check:automation-registry`\n- `npm run check:agents`\n- `npm run test:scripts`\n- `npm run typecheck:scripts`\n- `npm run check:fast`\n- `npm run check:content`\n- `npm run check:workflow`\n- `npm run verify:json`\n- `npm run verify`\n\n## Known limitations\n\n- `verify:changed` intentionally maps to the fast gate for now; true changed-file scoping can be added after the registry and diagnostics contract have stabilized.\n- Deterministic checks validate artifact structure and discoverability only; critic-agent review remains required for judgment calls.",
    "created_at": "2026-05-01T09:31:02Z",
    "updated_at": "2026-05-01T09:52:22Z",
    "closed_at": "2026-05-01T09:52:20Z",
    "merged_at": "2026-05-01T09:52:20Z",
    "merge_commit_sha": "9b94f067de4045f147555b3491fcb5424aeb0127",
    "assignees": [],
    "requested_reviewers": [],
    "requested_teams": [],
    "labels": [],
    "milestone": null,
    "draft": false,
    "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/104/commits",
    "review_comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/104/comments",
    "review_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/104/comments",
    "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/e38164b9ce81581e6dd0308d1c5a0da6266dc5d6",
    "head": {
      "label": "Luis85:feat/v07-automation-hardening",
      "ref": "feat/v07-automation-hardening",
      "sha": "e38164b9ce81581e6dd0308d1c5a0da6266dc5d6",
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
      "sha": "38a6f4644e60ef659e37a14bfdd2a7882bf66d70",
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
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/104"
      },
      "html": {
        "href": "https://github.com/Luis85/agentic-workflow/pull/104"
      },
      "issue": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/104"
      },
      "comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/104/comments"
      },
      "review_comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/104/comments"
      },
      "review_comment": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}"
      },
      "commits": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/104/commits"
      },
      "statuses": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/e38164b9ce81581e6dd0308d1c5a0da6266dc5d6"
      }
    },
    "author_association": "OWNER",
    "auto_merge": null,
    "assignee": null,
    "active_lock_reason": null,
    "commits": 2,
    "changed_files": 50,
    "additions": 2715,
    "deletions": 5
  },
  "comments": [],
  "events": [
    {
      "id": 25067086656,
      "node_id": "HRDE_lADOSNUxQM8AAAABBBmrQM8AAAAF1h1jQA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25067086656",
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
      "created_at": "2026-05-01T09:52:22Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/104",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/104/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/104/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/104/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/104",
        "id": 4363758400,
        "node_id": "PR_kwDOSNUxQM7XYveg",
        "number": 104,
        "title": "feat: add v0.7 automation hardening checks",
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
        "created_at": "2026-05-01T09:31:02Z",
        "updated_at": "2026-05-01T09:52:22Z",
        "closed_at": "2026-05-01T09:52:20Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/104",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/104",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/104.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/104.patch",
          "merged_at": "2026-05-01T09:52:20Z"
        },
        "body": "## Summary\n\n- Adds `tools/automation-registry.yml` as the canonical inventory for scripts, checks, fixers, workflows, skills, and operational agents.\n- Adds `check:automation-registry`, `check:agents`, tiered gates (`check:fast`, `check:content`, `check:workflow`), `verify:changed`, and `verify:json`.\n- Treats agent/skill/operational bot artifacts as validated automation surfaces and documents the new contract for humans, agents, Codex, and generated script docs.\n\nRefs #98.\n\n## Verification\n\n- `npm run check:automation-registry`\n- `npm run check:agents`\n- `npm run test:scripts`\n- `npm run typecheck:scripts`\n- `npm run check:fast`\n- `npm run check:content`\n- `npm run check:workflow`\n- `npm run verify:json`\n- `npm run verify`\n\n## Known limitations\n\n- `verify:changed` intentionally maps to the fast gate for now; true changed-file scoping can be added after the registry and diagnostics contract have stabilized.\n- Deterministic checks validate artifact structure and discoverability only; critic-agent review remains required for judgment calls.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/104/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/104/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25067086327,
      "node_id": "CE_lADOSNUxQM8AAAABBBmrQM8AAAAF1h1h9w",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25067086327",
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
      "created_at": "2026-05-01T09:52:20Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/104",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/104/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/104/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/104/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/104",
        "id": 4363758400,
        "node_id": "PR_kwDOSNUxQM7XYveg",
        "number": 104,
        "title": "feat: add v0.7 automation hardening checks",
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
        "created_at": "2026-05-01T09:31:02Z",
        "updated_at": "2026-05-01T09:52:22Z",
        "closed_at": "2026-05-01T09:52:20Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/104",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/104",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/104.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/104.patch",
          "merged_at": "2026-05-01T09:52:20Z"
        },
        "body": "## Summary\n\n- Adds `tools/automation-registry.yml` as the canonical inventory for scripts, checks, fixers, workflows, skills, and operational agents.\n- Adds `check:automation-registry`, `check:agents`, tiered gates (`check:fast`, `check:content`, `check:workflow`), `verify:changed`, and `verify:json`.\n- Treats agent/skill/operational bot artifacts as validated automation surfaces and documents the new contract for humans, agents, Codex, and generated script docs.\n\nRefs #98.\n\n## Verification\n\n- `npm run check:automation-registry`\n- `npm run check:agents`\n- `npm run test:scripts`\n- `npm run typecheck:scripts`\n- `npm run check:fast`\n- `npm run check:content`\n- `npm run check:workflow`\n- `npm run verify:json`\n- `npm run verify`\n\n## Known limitations\n\n- `verify:changed` intentionally maps to the fast gate for now; true changed-file scoping can be added after the registry and diagnostics contract have stabilized.\n- Deterministic checks validate artifact structure and discoverability only; critic-agent review remains required for judgment calls.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/104/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/104/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25067086309,
      "node_id": "ME_lADOSNUxQM8AAAABBBmrQM8AAAAF1h1h5Q",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25067086309",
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
      "commit_id": "9b94f067de4045f147555b3491fcb5424aeb0127",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/9b94f067de4045f147555b3491fcb5424aeb0127",
      "created_at": "2026-05-01T09:52:20Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/104",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/104/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/104/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/104/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/104",
        "id": 4363758400,
        "node_id": "PR_kwDOSNUxQM7XYveg",
        "number": 104,
        "title": "feat: add v0.7 automation hardening checks",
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
        "created_at": "2026-05-01T09:31:02Z",
        "updated_at": "2026-05-01T09:52:22Z",
        "closed_at": "2026-05-01T09:52:20Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/104",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/104",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/104.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/104.patch",
          "merged_at": "2026-05-01T09:52:20Z"
        },
        "body": "## Summary\n\n- Adds `tools/automation-registry.yml` as the canonical inventory for scripts, checks, fixers, workflows, skills, and operational agents.\n- Adds `check:automation-registry`, `check:agents`, tiered gates (`check:fast`, `check:content`, `check:workflow`), `verify:changed`, and `verify:json`.\n- Treats agent/skill/operational bot artifacts as validated automation surfaces and documents the new contract for humans, agents, Codex, and generated script docs.\n\nRefs #98.\n\n## Verification\n\n- `npm run check:automation-registry`\n- `npm run check:agents`\n- `npm run test:scripts`\n- `npm run typecheck:scripts`\n- `npm run check:fast`\n- `npm run check:content`\n- `npm run check:workflow`\n- `npm run verify:json`\n- `npm run verify`\n\n## Known limitations\n\n- `verify:changed` intentionally maps to the fast gate for now; true changed-file scoping can be added after the registry and diagnostics contract have stabilized.\n- Deterministic checks validate artifact structure and discoverability only; critic-agent review remains required for judgment calls.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/104/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/104/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25066878962,
      "node_id": "RTE_lADOSNUxQM8AAAABBBmrQM8AAAAF1ho38g",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25066878962",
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
      "created_at": "2026-05-01T09:41:06Z",
      "rename": {
        "from": "Add v0.7 automation hardening checks",
        "to": "feat: add v0.7 automation hardening checks"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/104",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/104/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/104/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/104/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/104",
        "id": 4363758400,
        "node_id": "PR_kwDOSNUxQM7XYveg",
        "number": 104,
        "title": "feat: add v0.7 automation hardening checks",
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
        "created_at": "2026-05-01T09:31:02Z",
        "updated_at": "2026-05-01T09:52:22Z",
        "closed_at": "2026-05-01T09:52:20Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/104",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/104",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/104.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/104.patch",
          "merged_at": "2026-05-01T09:52:20Z"
        },
        "body": "## Summary\n\n- Adds `tools/automation-registry.yml` as the canonical inventory for scripts, checks, fixers, workflows, skills, and operational agents.\n- Adds `check:automation-registry`, `check:agents`, tiered gates (`check:fast`, `check:content`, `check:workflow`), `verify:changed`, and `verify:json`.\n- Treats agent/skill/operational bot artifacts as validated automation surfaces and documents the new contract for humans, agents, Codex, and generated script docs.\n\nRefs #98.\n\n## Verification\n\n- `npm run check:automation-registry`\n- `npm run check:agents`\n- `npm run test:scripts`\n- `npm run typecheck:scripts`\n- `npm run check:fast`\n- `npm run check:content`\n- `npm run check:workflow`\n- `npm run verify:json`\n- `npm run verify`\n\n## Known limitations\n\n- `verify:changed` intentionally maps to the fast gate for now; true changed-file scoping can be added after the registry and diagnostics contract have stabilized.\n- Deterministic checks validate artifact structure and discoverability only; critic-agent review remains required for judgment calls.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/104/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/104/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    }
  ],
  "reviews": [
    {
      "id": 4210722880,
      "node_id": "PRR_kwDOSNUxQM76-ohA",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `398d29aede`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/104#pullrequestreview-4210722880",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/104",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/104#pullrequestreview-4210722880"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/104"
        }
      },
      "submitted_at": "2026-05-01T09:36:15Z",
      "commit_id": "398d29aede238e6dd75e4b77e015f78786b4ffdd"
    },
    {
      "id": 4210734287,
      "node_id": "PRR_kwDOSNUxQM76-rTP",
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
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/104#pullrequestreview-4210734287",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/104",
      "author_association": "OWNER",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/104#pullrequestreview-4210734287"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/104"
        }
      },
      "submitted_at": "2026-05-01T09:40:46Z",
      "commit_id": "e38164b9ce81581e6dd0308d1c5a0da6266dc5d6"
    },
    {
      "id": 4210734358,
      "node_id": "PRR_kwDOSNUxQM76-rUW",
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
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/104#pullrequestreview-4210734358",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/104",
      "author_association": "OWNER",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/104#pullrequestreview-4210734358"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/104"
        }
      },
      "submitted_at": "2026-05-01T09:40:48Z",
      "commit_id": "e38164b9ce81581e6dd0308d1c5a0da6266dc5d6"
    }
  ],
  "reviewComments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3172760945",
      "pull_request_review_id": 4210722880,
      "id": 3172760945,
      "node_id": "PRRC_kwDOSNUxQM69HH1x",
      "diff_hunk": "@@ -55,6 +55,58 @@ export function runNodeTasks(\n   console.log(`${heading}: ok in ${formatDuration(Date.now() - startedAt)}`);\n }\n \n+/**\n+ * Run repository tasks and emit one machine-readable aggregate result.\n+ *\n+ * JSON-capable script tasks are invoked with `--json`; other tasks are reported\n+ * with a stable rerun command when they fail. This command is intended for\n+ * agents and CI adapters, while `npm run verify` remains the human default.\n+ *\n+ * @param {NodeTask[]} tasks - Tasks to execute.\n+ * @param {{ heading?: string }} [options] - Runner behavior.\n+ */\n+export function runNodeTasksJson(tasks: NodeTask[], options: { heading?: string } = {}): void {\n+  const { heading = \"runner\" } = options;\n+  const results: CheckResult[] = [];\n+\n+  for (const task of tasks) {\n+    const invocation = taskInvocation(task);\n+    const args = task.script && task.jsonDiagnostics ? [...invocation.args, \"--json\"] : invocation.args;\n+    const result = spawnSync(invocation.command, args, {\n+      encoding: \"utf8\",\n+      stdio: \"pipe\",\n+      windowsHide: true,\n+    });\n+    const rerun = `npm run ${task.name}`;\n+\n+    if (result.status === 0) {\n+      results.push({ check: task.name, status: \"pass\", errors: [], rerun });\n+      continue;\n+    }\n+\n+    const parsed = task.script && task.jsonDiagnostics ? parseCheckResult(String(result.stdout || \"\").trim()) : null;\n+    if (parsed) {\n+      results.push({\n+        ...parsed,\n+        rerun,\n+        errors: parsed.errors.map((error) => ({ ...error, rerun: error.rerun || rerun })),",
      "path": "scripts/lib/runner.ts",
      "commit_id": "e38164b9ce81581e6dd0308d1c5a0da6266dc5d6",
      "original_commit_id": "398d29aede238e6dd75e4b77e015f78786b4ffdd",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Validate parsed JSON diagnostics shape before mapping errors**\n\nWhen a failing JSON-capable task prints syntactically valid JSON that is missing an `errors` array (for example `{\"check\":\"x\",\"status\":\"fail\"}`), this path treats it as parsed and immediately calls `.map` on `parsed.errors`, which throws and aborts `verify:json` with an uncaught exception. That prevents the runner from returning its structured fallback failure payload and breaks machine consumers in exactly the cases where robust failure reporting is needed.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-01T09:36:15Z",
      "updated_at": "2026-05-01T09:36:15Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/104#discussion_r3172760945",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/104",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3172760945"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/104#discussion_r3172760945"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/104"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3172760945/reactions",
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
      "start_line": 88,
      "original_start_line": 88,
      "start_side": "RIGHT",
      "line": 92,
      "original_line": 92,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 45,
      "position": 45,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3172760953",
      "pull_request_review_id": 4210722880,
      "id": 3172760953,
      "node_id": "PRRC_kwDOSNUxQM69HH15",
      "diff_hunk": "@@ -0,0 +1,243 @@\n+import fs from \"node:fs\";\n+import path from \"node:path\";\n+import YAML from \"yaml\";\n+import { Diagnostic, DiagnosticInput } from \"./diagnostics.js\";\n+import { readText, repoRoot, toPosix, walkFiles } from \"./repo.js\";\n+\n+export const automationKinds = new Set([\n+  \"script\",\n+  \"check\",\n+  \"fix\",\n+  \"workflow\",\n+  \"skill\",\n+  \"agent\",\n+  \"operational-agent\",\n+]);\n+\n+export type AutomationKind =\n+  | \"script\"\n+  | \"check\"\n+  | \"fix\"\n+  | \"workflow\"\n+  | \"skill\"\n+  | \"agent\"\n+  | \"operational-agent\";\n+\n+export type AutomationRegistryEntry = {\n+  id: string;\n+  kind: AutomationKind;\n+  command?: string;\n+  path?: string;\n+  purpose: string;\n+  read_only: boolean;\n+  safe_to_run_locally: boolean;\n+  emits_json: boolean;\n+  used_by: string[];\n+  rerun_command: string;\n+};\n+\n+export type AutomationRegistry = {\n+  version: number;\n+  entries: AutomationRegistryEntry[];\n+};\n+\n+type PackageJson = {\n+  scripts?: Record<string, string>;\n+};\n+\n+/**\n+ * Read and parse the repository automation registry.\n+ *\n+ * @param {string} [root=repoRoot] - Repository root.\n+ * @returns {AutomationRegistry} Parsed registry.\n+ */\n+export function loadAutomationRegistry(root = repoRoot): AutomationRegistry {\n+  const registryPath = path.join(root, \"tools\", \"automation-registry.yml\");\n+  return YAML.parse(readText(registryPath)) as AutomationRegistry;\n+}\n+\n+/**\n+ * Validate the automation registry against repository automation surfaces.\n+ *\n+ * @param {AutomationRegistry} registry - Parsed automation registry.\n+ * @param {string} [root=repoRoot] - Repository root.\n+ * @returns {DiagnosticInput[]} Validation diagnostics.\n+ */\n+export function validateAutomationRegistry(\n+  registry: AutomationRegistry,\n+  root = repoRoot,\n+): DiagnosticInput[] {\n+  const errors: Diagnostic[] = [];\n+  const registryPath = \"tools/automation-registry.yml\";\n+  const entries = Array.isArray(registry.entries) ? registry.entries : [];\n+  const ids = new Set<string>();\n+  const commands = new Set<string>();\n+  const paths = new Set<string>();\n+\n+  if (registry.version !== 1) {\n+    errors.push({ path: registryPath, code: \"AUTO_VERSION\", message: \"version must be 1\" });\n+  }\n+\n+  if (!Array.isArray(registry.entries)) {\n+    errors.push({ path: registryPath, code: \"AUTO_ENTRIES\", message: \"entries must be an array\" });\n+    return errors;\n+  }\n+\n+  entries.forEach((entry, index) => {\n+    const prefix = `entries[${index}]`;\n+    if (!entry || typeof entry !== \"object\") {\n+      errors.push({ path: registryPath, code: \"AUTO_ENTRY\", message: `${prefix} must be an object` });\n+      return;\n+    }\n+\n+    if (!entry.id) {\n+      errors.push({ path: registryPath, code: \"AUTO_ID\", message: `${prefix} is missing id` });\n+    } else if (ids.has(entry.id)) {\n+      errors.push({ path: registryPath, code: \"AUTO_ID\", message: `duplicate id: ${entry.id}` });\n+    } else {\n+      ids.add(entry.id);\n+    }\n+\n+    if (!automationKinds.has(entry.kind)) {\n+      errors.push({\n+        path: registryPath,\n+        code: \"AUTO_KIND\",\n+        message: `${entry.id || prefix} has invalid kind: ${String(entry.kind)}`,\n+      });\n+    }\n+\n+    validateRequiredString(entry, \"purpose\", registryPath, errors);\n+    validateRequiredString(entry, \"rerun_command\", registryPath, errors);\n+    validateRequiredBoolean(entry, \"read_only\", registryPath, errors);\n+    validateRequiredBoolean(entry, \"safe_to_run_locally\", registryPath, errors);\n+    validateRequiredBoolean(entry, \"emits_json\", registryPath, errors);\n+\n+    if (!Array.isArray(entry.used_by) || entry.used_by.length === 0) {\n+      errors.push({\n+        path: registryPath,\n+        code: \"AUTO_USED_BY\",\n+        message: `${entry.id || prefix} must list at least one used_by value`,\n+      });\n+    }\n+\n+    if (!entry.command && !entry.path) {\n+      errors.push({\n+        path: registryPath,\n+        code: \"AUTO_TARGET\",\n+        message: `${entry.id || prefix} must define command or path`,\n+      });\n+    }\n+\n+    if (entry.command) commands.add(entry.command);\n+    if (entry.path) {\n+      paths.add(entry.path);\n+      if (!fs.existsSync(path.join(root, entry.path))) {",
      "path": "scripts/lib/automation-registry.ts",
      "commit_id": "398d29aede238e6dd75e4b77e015f78786b4ffdd",
      "original_commit_id": "398d29aede238e6dd75e4b77e015f78786b4ffdd",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Enforce string type for registry path before filesystem join**\n\nThis branch assumes `entry.path` is a string and passes it directly to `path.join`; if the YAML contains a non-string truthy value (for example `path: true` or `path: 1`), `validateAutomationRegistry` throws `ERR_INVALID_ARG_TYPE` instead of returning diagnostics. Since this function is a validator, malformed registry metadata should be reported as validation errors rather than crashing the check runner.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-01T09:36:15Z",
      "updated_at": "2026-05-01T09:36:15Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/104#discussion_r3172760953",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/104",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3172760953"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/104#discussion_r3172760953"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/104"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3172760953/reactions",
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
      "original_start_line": 132,
      "start_side": "RIGHT",
      "line": null,
      "original_line": 134,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 134,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3172772359",
      "pull_request_review_id": 4210734287,
      "id": 3172772359,
      "node_id": "PRRC_kwDOSNUxQM69HKoH",
      "diff_hunk": "@@ -55,6 +55,58 @@ export function runNodeTasks(\n   console.log(`${heading}: ok in ${formatDuration(Date.now() - startedAt)}`);\n }\n \n+/**\n+ * Run repository tasks and emit one machine-readable aggregate result.\n+ *\n+ * JSON-capable script tasks are invoked with `--json`; other tasks are reported\n+ * with a stable rerun command when they fail. This command is intended for\n+ * agents and CI adapters, while `npm run verify` remains the human default.\n+ *\n+ * @param {NodeTask[]} tasks - Tasks to execute.\n+ * @param {{ heading?: string }} [options] - Runner behavior.\n+ */\n+export function runNodeTasksJson(tasks: NodeTask[], options: { heading?: string } = {}): void {\n+  const { heading = \"runner\" } = options;\n+  const results: CheckResult[] = [];\n+\n+  for (const task of tasks) {\n+    const invocation = taskInvocation(task);\n+    const args = task.script && task.jsonDiagnostics ? [...invocation.args, \"--json\"] : invocation.args;\n+    const result = spawnSync(invocation.command, args, {\n+      encoding: \"utf8\",\n+      stdio: \"pipe\",\n+      windowsHide: true,\n+    });\n+    const rerun = `npm run ${task.name}`;\n+\n+    if (result.status === 0) {\n+      results.push({ check: task.name, status: \"pass\", errors: [], rerun });\n+      continue;\n+    }\n+\n+    const parsed = task.script && task.jsonDiagnostics ? parseCheckResult(String(result.stdout || \"\").trim()) : null;\n+    if (parsed) {\n+      results.push({\n+        ...parsed,\n+        rerun,\n+        errors: parsed.errors.map((error) => ({ ...error, rerun: error.rerun || rerun })),",
      "path": "scripts/lib/runner.ts",
      "commit_id": "e38164b9ce81581e6dd0308d1c5a0da6266dc5d6",
      "original_commit_id": "398d29aede238e6dd75e4b77e015f78786b4ffdd",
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
      "body": "Addressed in e38164b9ce81581e6dd0308d1c5a0da6266dc5d6. `runNodeTasksJson` now validates the parsed check-result shape before mapping `errors` and falls back to a structured `TASK_FAILED` diagnostic for malformed JSON payloads. Added regression coverage in `tests/scripts/runner.test.ts`.\n\nVerification: `npm run test:scripts`, `npm run typecheck:scripts`, `npm run verify`.",
      "created_at": "2026-05-01T09:40:46Z",
      "updated_at": "2026-05-01T09:40:46Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/104#discussion_r3172772359",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/104",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3172772359"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/104#discussion_r3172772359"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/104"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3172772359/reactions",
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
      "start_line": 88,
      "original_start_line": 88,
      "start_side": "RIGHT",
      "line": 92,
      "original_line": 92,
      "side": "RIGHT",
      "in_reply_to_id": 3172760945,
      "author_association": "OWNER",
      "original_position": 45,
      "position": 45,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3172772401",
      "pull_request_review_id": 4210734358,
      "id": 3172772401,
      "node_id": "PRRC_kwDOSNUxQM69HKox",
      "diff_hunk": "@@ -0,0 +1,243 @@\n+import fs from \"node:fs\";\n+import path from \"node:path\";\n+import YAML from \"yaml\";\n+import { Diagnostic, DiagnosticInput } from \"./diagnostics.js\";\n+import { readText, repoRoot, toPosix, walkFiles } from \"./repo.js\";\n+\n+export const automationKinds = new Set([\n+  \"script\",\n+  \"check\",\n+  \"fix\",\n+  \"workflow\",\n+  \"skill\",\n+  \"agent\",\n+  \"operational-agent\",\n+]);\n+\n+export type AutomationKind =\n+  | \"script\"\n+  | \"check\"\n+  | \"fix\"\n+  | \"workflow\"\n+  | \"skill\"\n+  | \"agent\"\n+  | \"operational-agent\";\n+\n+export type AutomationRegistryEntry = {\n+  id: string;\n+  kind: AutomationKind;\n+  command?: string;\n+  path?: string;\n+  purpose: string;\n+  read_only: boolean;\n+  safe_to_run_locally: boolean;\n+  emits_json: boolean;\n+  used_by: string[];\n+  rerun_command: string;\n+};\n+\n+export type AutomationRegistry = {\n+  version: number;\n+  entries: AutomationRegistryEntry[];\n+};\n+\n+type PackageJson = {\n+  scripts?: Record<string, string>;\n+};\n+\n+/**\n+ * Read and parse the repository automation registry.\n+ *\n+ * @param {string} [root=repoRoot] - Repository root.\n+ * @returns {AutomationRegistry} Parsed registry.\n+ */\n+export function loadAutomationRegistry(root = repoRoot): AutomationRegistry {\n+  const registryPath = path.join(root, \"tools\", \"automation-registry.yml\");\n+  return YAML.parse(readText(registryPath)) as AutomationRegistry;\n+}\n+\n+/**\n+ * Validate the automation registry against repository automation surfaces.\n+ *\n+ * @param {AutomationRegistry} registry - Parsed automation registry.\n+ * @param {string} [root=repoRoot] - Repository root.\n+ * @returns {DiagnosticInput[]} Validation diagnostics.\n+ */\n+export function validateAutomationRegistry(\n+  registry: AutomationRegistry,\n+  root = repoRoot,\n+): DiagnosticInput[] {\n+  const errors: Diagnostic[] = [];\n+  const registryPath = \"tools/automation-registry.yml\";\n+  const entries = Array.isArray(registry.entries) ? registry.entries : [];\n+  const ids = new Set<string>();\n+  const commands = new Set<string>();\n+  const paths = new Set<string>();\n+\n+  if (registry.version !== 1) {\n+    errors.push({ path: registryPath, code: \"AUTO_VERSION\", message: \"version must be 1\" });\n+  }\n+\n+  if (!Array.isArray(registry.entries)) {\n+    errors.push({ path: registryPath, code: \"AUTO_ENTRIES\", message: \"entries must be an array\" });\n+    return errors;\n+  }\n+\n+  entries.forEach((entry, index) => {\n+    const prefix = `entries[${index}]`;\n+    if (!entry || typeof entry !== \"object\") {\n+      errors.push({ path: registryPath, code: \"AUTO_ENTRY\", message: `${prefix} must be an object` });\n+      return;\n+    }\n+\n+    if (!entry.id) {\n+      errors.push({ path: registryPath, code: \"AUTO_ID\", message: `${prefix} is missing id` });\n+    } else if (ids.has(entry.id)) {\n+      errors.push({ path: registryPath, code: \"AUTO_ID\", message: `duplicate id: ${entry.id}` });\n+    } else {\n+      ids.add(entry.id);\n+    }\n+\n+    if (!automationKinds.has(entry.kind)) {\n+      errors.push({\n+        path: registryPath,\n+        code: \"AUTO_KIND\",\n+        message: `${entry.id || prefix} has invalid kind: ${String(entry.kind)}`,\n+      });\n+    }\n+\n+    validateRequiredString(entry, \"purpose\", registryPath, errors);\n+    validateRequiredString(entry, \"rerun_command\", registryPath, errors);\n+    validateRequiredBoolean(entry, \"read_only\", registryPath, errors);\n+    validateRequiredBoolean(entry, \"safe_to_run_locally\", registryPath, errors);\n+    validateRequiredBoolean(entry, \"emits_json\", registryPath, errors);\n+\n+    if (!Array.isArray(entry.used_by) || entry.used_by.length === 0) {\n+      errors.push({\n+        path: registryPath,\n+        code: \"AUTO_USED_BY\",\n+        message: `${entry.id || prefix} must list at least one used_by value`,\n+      });\n+    }\n+\n+    if (!entry.command && !entry.path) {\n+      errors.push({\n+        path: registryPath,\n+        code: \"AUTO_TARGET\",\n+        message: `${entry.id || prefix} must define command or path`,\n+      });\n+    }\n+\n+    if (entry.command) commands.add(entry.command);\n+    if (entry.path) {\n+      paths.add(entry.path);\n+      if (!fs.existsSync(path.join(root, entry.path))) {",
      "path": "scripts/lib/automation-registry.ts",
      "commit_id": "398d29aede238e6dd75e4b77e015f78786b4ffdd",
      "original_commit_id": "398d29aede238e6dd75e4b77e015f78786b4ffdd",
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
      "body": "Addressed in e38164b9ce81581e6dd0308d1c5a0da6266dc5d6. `validateAutomationRegistry` now checks that `command` and `path` are strings before adding them to command/path sets or joining paths, returning diagnostics instead of throwing on malformed YAML. Added regression coverage in `tests/scripts/automation-registry.test.ts`.\n\nVerification: `npm run test:scripts`, `npm run typecheck:scripts`, `npm run verify`.",
      "created_at": "2026-05-01T09:40:48Z",
      "updated_at": "2026-05-01T09:40:48Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/104#discussion_r3172772401",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/104",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3172772401"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/104#discussion_r3172772401"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/104"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3172772401/reactions",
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
      "original_start_line": 132,
      "start_side": "RIGHT",
      "line": null,
      "original_line": 134,
      "side": "RIGHT",
      "in_reply_to_id": 3172760953,
      "author_association": "OWNER",
      "original_position": 134,
      "position": 1,
      "subject_type": "line"
    }
  ]
}
```

</details>
