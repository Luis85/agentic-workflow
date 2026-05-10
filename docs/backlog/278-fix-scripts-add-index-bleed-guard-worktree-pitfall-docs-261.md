---
number: 278
kind: pull-request
type: pull-request
type_locked: false
title: "fix(scripts): add index-bleed guard + worktree pitfall docs (#261)"
aliases:
  - "fix(scripts): add index-bleed guard + worktree pitfall docs (#261)"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/278
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-03T18:56:04Z
updated_at: 2026-05-03T19:04:49Z
closed_at: 2026-05-03T19:04:47Z
comments_count: 0
events_count: 4
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-03T19:04:47Z
merge_commit_sha: 48252d9eb29770c082657450f4da8b38a3391800
base_ref: main
head_ref: fix/index-bleed-guard
review_count: 1
review_comments_count: 1
commit_count: 2
changed_files: 9
additions: 81
deletions: 0
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

# fix(scripts): add index-bleed guard + worktree pitfall docs (#261)

Source: https://github.com/Luis85/agentic-workflow/pull/278

## Body

## Summary

Addresses the staged-file bleed incident documented in #261, where staged-for-addition files carried across a `git checkout` and ended up in a commit on the wrong branch.

- **`scripts/check-index-bleed.ts`** — new `npm run check:index-bleed` command. Warns when the git index contains files staged for addition while on a feature branch. Not wired into `verify` (advisory); run before committing or switching branches if working in the main worktree.
- **`docs/worktrees.md`** — adds the failure mode as a documented pitfall: why staged new files bleed on checkout, and how worktrees prevent it.
- **`.claude/memory/feedback_worktrees_required.md`** — adds an explicit hard stop: do not use the main checkout for sequential feature-branch work; use one worktree per branch.
- **`tools/automation-registry.yml`** + **`scripts/README.md`** — registry and docs updated consistently.

## Test plan

- [x] `npm run check:index-bleed` exits 0 with clean index on `fix/index-bleed-guard`
- [x] `npm run check:index-bleed -- --json` emits `{"errors":[],"warnings":[]}`
- [x] `npm run check:automation-registry` passes with new registry entry
- [x] `npm run fix:script-docs` regenerated `docs/scripts/check-index-bleed/README.md`
- [x] `npm run verify` green

Closes #261

🤖 Generated with [Claude Code](https://claude.com/claude-code)

## Comments
_No comments._

## Issue Events

```json
[
  {
    "id": 25111281704,
    "node_id": "HRDE_lADOSNUxQM8AAAABBKG2sM8AAAAF2L_AKA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25111281704",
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
    "created_at": "2026-05-03T19:04:49Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/278",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/278/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/278/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/278/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/278",
      "id": 4372674224,
      "node_id": "PR_kwDOSNUxQM7Xz9kl",
      "number": 278,
      "title": "fix(scripts): add index-bleed guard + worktree pitfall docs (#261)",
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
      "created_at": "2026-05-03T18:56:04Z",
      "updated_at": "2026-05-03T19:04:49Z",
      "closed_at": "2026-05-03T19:04:47Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/278",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/278",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/278.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/278.patch",
        "merged_at": "2026-05-03T19:04:47Z"
      },
      "body": "## Summary\n\nAddresses the staged-file bleed incident documented in #261, where staged-for-addition files carried across a `git checkout` and ended up in a commit on the wrong branch.\n\n- **`scripts/check-index-bleed.ts`** — new `npm run check:index-bleed` command. Warns when the git index contains files staged for addition while on a feature branch. Not wired into `verify` (advisory); run before committing or switching branches if working in the main worktree.\n- **`docs/worktrees.md`** — adds the failure mode as a documented pitfall: why staged new files bleed on checkout, and how worktrees prevent it.\n- **`.claude/memory/feedback_worktrees_required.md`** — adds an explicit hard stop: do not use the main checkout for sequential feature-branch work; use one worktree per branch.\n- **`tools/automation-registry.yml`** + **`scripts/README.md`** — registry and docs updated consistently.\n\n## Test plan\n\n- [x] `npm run check:index-bleed` exits 0 with clean index on `fix/index-bleed-guard`\n- [x] `npm run check:index-bleed -- --json` emits `{\"errors\":[],\"warnings\":[]}`\n- [x] `npm run check:automation-registry` passes with new registry entry\n- [x] `npm run fix:script-docs` regenerated `docs/scripts/check-index-bleed/README.md`\n- [x] `npm run verify` green\n\nCloses #261\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/278/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/278/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25111281404,
    "node_id": "CE_lADOSNUxQM8AAAABBKG2sM8AAAAF2L--_A",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25111281404",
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
    "created_at": "2026-05-03T19:04:47Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/278",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/278/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/278/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/278/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/278",
      "id": 4372674224,
      "node_id": "PR_kwDOSNUxQM7Xz9kl",
      "number": 278,
      "title": "fix(scripts): add index-bleed guard + worktree pitfall docs (#261)",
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
      "created_at": "2026-05-03T18:56:04Z",
      "updated_at": "2026-05-03T19:04:49Z",
      "closed_at": "2026-05-03T19:04:47Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/278",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/278",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/278.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/278.patch",
        "merged_at": "2026-05-03T19:04:47Z"
      },
      "body": "## Summary\n\nAddresses the staged-file bleed incident documented in #261, where staged-for-addition files carried across a `git checkout` and ended up in a commit on the wrong branch.\n\n- **`scripts/check-index-bleed.ts`** — new `npm run check:index-bleed` command. Warns when the git index contains files staged for addition while on a feature branch. Not wired into `verify` (advisory); run before committing or switching branches if working in the main worktree.\n- **`docs/worktrees.md`** — adds the failure mode as a documented pitfall: why staged new files bleed on checkout, and how worktrees prevent it.\n- **`.claude/memory/feedback_worktrees_required.md`** — adds an explicit hard stop: do not use the main checkout for sequential feature-branch work; use one worktree per branch.\n- **`tools/automation-registry.yml`** + **`scripts/README.md`** — registry and docs updated consistently.\n\n## Test plan\n\n- [x] `npm run check:index-bleed` exits 0 with clean index on `fix/index-bleed-guard`\n- [x] `npm run check:index-bleed -- --json` emits `{\"errors\":[],\"warnings\":[]}`\n- [x] `npm run check:automation-registry` passes with new registry entry\n- [x] `npm run fix:script-docs` regenerated `docs/scripts/check-index-bleed/README.md`\n- [x] `npm run verify` green\n\nCloses #261\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/278/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/278/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25111281388,
    "node_id": "ME_lADOSNUxQM8AAAABBKG2sM8AAAAF2L--7A",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25111281388",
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
    "commit_id": "48252d9eb29770c082657450f4da8b38a3391800",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/48252d9eb29770c082657450f4da8b38a3391800",
    "created_at": "2026-05-03T19:04:47Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/278",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/278/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/278/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/278/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/278",
      "id": 4372674224,
      "node_id": "PR_kwDOSNUxQM7Xz9kl",
      "number": 278,
      "title": "fix(scripts): add index-bleed guard + worktree pitfall docs (#261)",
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
      "created_at": "2026-05-03T18:56:04Z",
      "updated_at": "2026-05-03T19:04:49Z",
      "closed_at": "2026-05-03T19:04:47Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/278",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/278",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/278.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/278.patch",
        "merged_at": "2026-05-03T19:04:47Z"
      },
      "body": "## Summary\n\nAddresses the staged-file bleed incident documented in #261, where staged-for-addition files carried across a `git checkout` and ended up in a commit on the wrong branch.\n\n- **`scripts/check-index-bleed.ts`** — new `npm run check:index-bleed` command. Warns when the git index contains files staged for addition while on a feature branch. Not wired into `verify` (advisory); run before committing or switching branches if working in the main worktree.\n- **`docs/worktrees.md`** — adds the failure mode as a documented pitfall: why staged new files bleed on checkout, and how worktrees prevent it.\n- **`.claude/memory/feedback_worktrees_required.md`** — adds an explicit hard stop: do not use the main checkout for sequential feature-branch work; use one worktree per branch.\n- **`tools/automation-registry.yml`** + **`scripts/README.md`** — registry and docs updated consistently.\n\n## Test plan\n\n- [x] `npm run check:index-bleed` exits 0 with clean index on `fix/index-bleed-guard`\n- [x] `npm run check:index-bleed -- --json` emits `{\"errors\":[],\"warnings\":[]}`\n- [x] `npm run check:automation-registry` passes with new registry entry\n- [x] `npm run fix:script-docs` regenerated `docs/scripts/check-index-bleed/README.md`\n- [x] `npm run verify` green\n\nCloses #261\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/278/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/278/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25111242161,
    "node_id": "REFE_lADOSNUxQM8AAAABBKG2sM8AAAAF2L8lsQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25111242161",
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
    "event": "referenced",
    "commit_id": "6d8791d2887ac102bebce03c16007e42d916f84c",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/6d8791d2887ac102bebce03c16007e42d916f84c",
    "created_at": "2026-05-03T19:00:56Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/278",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/278/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/278/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/278/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/278",
      "id": 4372674224,
      "node_id": "PR_kwDOSNUxQM7Xz9kl",
      "number": 278,
      "title": "fix(scripts): add index-bleed guard + worktree pitfall docs (#261)",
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
      "created_at": "2026-05-03T18:56:04Z",
      "updated_at": "2026-05-03T19:04:49Z",
      "closed_at": "2026-05-03T19:04:47Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/278",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/278",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/278.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/278.patch",
        "merged_at": "2026-05-03T19:04:47Z"
      },
      "body": "## Summary\n\nAddresses the staged-file bleed incident documented in #261, where staged-for-addition files carried across a `git checkout` and ended up in a commit on the wrong branch.\n\n- **`scripts/check-index-bleed.ts`** — new `npm run check:index-bleed` command. Warns when the git index contains files staged for addition while on a feature branch. Not wired into `verify` (advisory); run before committing or switching branches if working in the main worktree.\n- **`docs/worktrees.md`** — adds the failure mode as a documented pitfall: why staged new files bleed on checkout, and how worktrees prevent it.\n- **`.claude/memory/feedback_worktrees_required.md`** — adds an explicit hard stop: do not use the main checkout for sequential feature-branch work; use one worktree per branch.\n- **`tools/automation-registry.yml`** + **`scripts/README.md`** — registry and docs updated consistently.\n\n## Test plan\n\n- [x] `npm run check:index-bleed` exits 0 with clean index on `fix/index-bleed-guard`\n- [x] `npm run check:index-bleed -- --json` emits `{\"errors\":[],\"warnings\":[]}`\n- [x] `npm run check:automation-registry` passes with new registry entry\n- [x] `npm run fix:script-docs` regenerated `docs/scripts/check-index-bleed/README.md`\n- [x] `npm run verify` green\n\nCloses #261\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/278/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/278/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  }
]
```

## Reviews

### Review 4216702412

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: 68c69e4f044c32beb908a95b438d29ef3dcc077c
- Submitted: 2026-05-03T18:57:59Z
- URL: https://github.com/Luis85/agentic-workflow/pull/278#pullrequestreview-4216702412


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `68c69e4f04`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

## Review Comments

### Review Comment 3178603869

- Author: chatgpt-codex-connector[bot]
- Path: scripts/check-index-bleed.ts
- Line: 31
- Commit: 68c69e4f044c32beb908a95b438d29ef3dcc077c
- Created: 2026-05-03T18:57:59Z
- Updated: 2026-05-03T18:57:59Z
- URL: https://github.com/Luis85/agentic-workflow/pull/278#discussion_r3178603869

```diff
@@ -0,0 +1,51 @@
+/**
+ * Index-bleed guard.
+ *
+ * Warns when the git index contains files staged for addition while the current
+ * branch is a feature branch. Staged new files carry across `git checkout` calls
+ * when they are not tracked on either branch — the failure mode documented in
+ * docs/worktrees.md#common-pitfalls.
+ *
+ * This check is intentionally NOT in `npm run verify`. It is a pre-switch or
+ * pre-commit advisory. Run it explicitly: `npm run check:index-bleed`
+ *
+ * Flags:
+ *   --json   Emit structured JSON instead of console output.
+ */
+
+import { spawnSync } from "node:child_process";
+import { repoRoot } from "./lib/repo.js";
+
+const wantsJson = process.argv.includes("--json");
+const INTEGRATION_BRANCHES = new Set(["main", "develop"]);
+
+const warnings: string[] = [];
+
+function run(command: string, args: string[]): { ok: boolean; stdout: string } {
+  const result = spawnSync(command, args, { cwd: repoRoot, encoding: "utf8", windowsHide: true });
+  return { ok: result.status === 0, stdout: String(result.stdout || "").trim() };
+}
+
+const branch = run("git", ["branch", "--show-current"]);
+
+if (branch.ok && branch.stdout && !INTEGRATION_BRANCHES.has(branch.stdout)) {
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Warn on staged additions in integration branches too**

The branch gate skips `main`/`develop`, but the new guidance in `docs/worktrees.md` and `.claude/memory/feedback_worktrees_required.md` explicitly tells users in the main checkout to run this guard before committing/switching branches. Because staged-for-addition entries live in the index (not on a branch), they can still bleed after `git checkout` from `main` into a feature branch; this condition causes a false negative in exactly that documented workflow.

Useful? React with 👍 / 👎.

## Raw API Payload

<details>
<summary>JSON snapshot</summary>

```json
{
  "type": "pull_request",
  "item": {
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/278",
    "id": 3620722981,
    "node_id": "PR_kwDOSNUxQM7Xz9kl",
    "html_url": "https://github.com/Luis85/agentic-workflow/pull/278",
    "diff_url": "https://github.com/Luis85/agentic-workflow/pull/278.diff",
    "patch_url": "https://github.com/Luis85/agentic-workflow/pull/278.patch",
    "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/278",
    "number": 278,
    "state": "closed",
    "locked": false,
    "title": "fix(scripts): add index-bleed guard + worktree pitfall docs (#261)",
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
    "body": "## Summary\n\nAddresses the staged-file bleed incident documented in #261, where staged-for-addition files carried across a `git checkout` and ended up in a commit on the wrong branch.\n\n- **`scripts/check-index-bleed.ts`** — new `npm run check:index-bleed` command. Warns when the git index contains files staged for addition while on a feature branch. Not wired into `verify` (advisory); run before committing or switching branches if working in the main worktree.\n- **`docs/worktrees.md`** — adds the failure mode as a documented pitfall: why staged new files bleed on checkout, and how worktrees prevent it.\n- **`.claude/memory/feedback_worktrees_required.md`** — adds an explicit hard stop: do not use the main checkout for sequential feature-branch work; use one worktree per branch.\n- **`tools/automation-registry.yml`** + **`scripts/README.md`** — registry and docs updated consistently.\n\n## Test plan\n\n- [x] `npm run check:index-bleed` exits 0 with clean index on `fix/index-bleed-guard`\n- [x] `npm run check:index-bleed -- --json` emits `{\"errors\":[],\"warnings\":[]}`\n- [x] `npm run check:automation-registry` passes with new registry entry\n- [x] `npm run fix:script-docs` regenerated `docs/scripts/check-index-bleed/README.md`\n- [x] `npm run verify` green\n\nCloses #261\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
    "created_at": "2026-05-03T18:56:04Z",
    "updated_at": "2026-05-03T19:04:49Z",
    "closed_at": "2026-05-03T19:04:47Z",
    "merged_at": "2026-05-03T19:04:47Z",
    "merge_commit_sha": "48252d9eb29770c082657450f4da8b38a3391800",
    "assignees": [],
    "requested_reviewers": [],
    "requested_teams": [],
    "labels": [],
    "milestone": null,
    "draft": false,
    "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/278/commits",
    "review_comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/278/comments",
    "review_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/278/comments",
    "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/6d8791d2887ac102bebce03c16007e42d916f84c",
    "head": {
      "label": "Luis85:fix/index-bleed-guard",
      "ref": "fix/index-bleed-guard",
      "sha": "6d8791d2887ac102bebce03c16007e42d916f84c",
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
      "sha": "25ccfd825f2945a7a05059be79c0aaf5b1352b50",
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
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/278"
      },
      "html": {
        "href": "https://github.com/Luis85/agentic-workflow/pull/278"
      },
      "issue": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/278"
      },
      "comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/278/comments"
      },
      "review_comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/278/comments"
      },
      "review_comment": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}"
      },
      "commits": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/278/commits"
      },
      "statuses": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/6d8791d2887ac102bebce03c16007e42d916f84c"
      }
    },
    "author_association": "OWNER",
    "auto_merge": null,
    "assignee": null,
    "active_lock_reason": null,
    "commits": 2,
    "changed_files": 9,
    "additions": 81,
    "deletions": 0
  },
  "comments": [],
  "events": [
    {
      "id": 25111281704,
      "node_id": "HRDE_lADOSNUxQM8AAAABBKG2sM8AAAAF2L_AKA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25111281704",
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
      "created_at": "2026-05-03T19:04:49Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/278",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/278/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/278/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/278/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/278",
        "id": 4372674224,
        "node_id": "PR_kwDOSNUxQM7Xz9kl",
        "number": 278,
        "title": "fix(scripts): add index-bleed guard + worktree pitfall docs (#261)",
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
        "created_at": "2026-05-03T18:56:04Z",
        "updated_at": "2026-05-03T19:04:49Z",
        "closed_at": "2026-05-03T19:04:47Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/278",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/278",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/278.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/278.patch",
          "merged_at": "2026-05-03T19:04:47Z"
        },
        "body": "## Summary\n\nAddresses the staged-file bleed incident documented in #261, where staged-for-addition files carried across a `git checkout` and ended up in a commit on the wrong branch.\n\n- **`scripts/check-index-bleed.ts`** — new `npm run check:index-bleed` command. Warns when the git index contains files staged for addition while on a feature branch. Not wired into `verify` (advisory); run before committing or switching branches if working in the main worktree.\n- **`docs/worktrees.md`** — adds the failure mode as a documented pitfall: why staged new files bleed on checkout, and how worktrees prevent it.\n- **`.claude/memory/feedback_worktrees_required.md`** — adds an explicit hard stop: do not use the main checkout for sequential feature-branch work; use one worktree per branch.\n- **`tools/automation-registry.yml`** + **`scripts/README.md`** — registry and docs updated consistently.\n\n## Test plan\n\n- [x] `npm run check:index-bleed` exits 0 with clean index on `fix/index-bleed-guard`\n- [x] `npm run check:index-bleed -- --json` emits `{\"errors\":[],\"warnings\":[]}`\n- [x] `npm run check:automation-registry` passes with new registry entry\n- [x] `npm run fix:script-docs` regenerated `docs/scripts/check-index-bleed/README.md`\n- [x] `npm run verify` green\n\nCloses #261\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/278/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/278/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25111281404,
      "node_id": "CE_lADOSNUxQM8AAAABBKG2sM8AAAAF2L--_A",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25111281404",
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
      "created_at": "2026-05-03T19:04:47Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/278",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/278/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/278/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/278/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/278",
        "id": 4372674224,
        "node_id": "PR_kwDOSNUxQM7Xz9kl",
        "number": 278,
        "title": "fix(scripts): add index-bleed guard + worktree pitfall docs (#261)",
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
        "created_at": "2026-05-03T18:56:04Z",
        "updated_at": "2026-05-03T19:04:49Z",
        "closed_at": "2026-05-03T19:04:47Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/278",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/278",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/278.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/278.patch",
          "merged_at": "2026-05-03T19:04:47Z"
        },
        "body": "## Summary\n\nAddresses the staged-file bleed incident documented in #261, where staged-for-addition files carried across a `git checkout` and ended up in a commit on the wrong branch.\n\n- **`scripts/check-index-bleed.ts`** — new `npm run check:index-bleed` command. Warns when the git index contains files staged for addition while on a feature branch. Not wired into `verify` (advisory); run before committing or switching branches if working in the main worktree.\n- **`docs/worktrees.md`** — adds the failure mode as a documented pitfall: why staged new files bleed on checkout, and how worktrees prevent it.\n- **`.claude/memory/feedback_worktrees_required.md`** — adds an explicit hard stop: do not use the main checkout for sequential feature-branch work; use one worktree per branch.\n- **`tools/automation-registry.yml`** + **`scripts/README.md`** — registry and docs updated consistently.\n\n## Test plan\n\n- [x] `npm run check:index-bleed` exits 0 with clean index on `fix/index-bleed-guard`\n- [x] `npm run check:index-bleed -- --json` emits `{\"errors\":[],\"warnings\":[]}`\n- [x] `npm run check:automation-registry` passes with new registry entry\n- [x] `npm run fix:script-docs` regenerated `docs/scripts/check-index-bleed/README.md`\n- [x] `npm run verify` green\n\nCloses #261\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/278/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/278/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25111281388,
      "node_id": "ME_lADOSNUxQM8AAAABBKG2sM8AAAAF2L--7A",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25111281388",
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
      "commit_id": "48252d9eb29770c082657450f4da8b38a3391800",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/48252d9eb29770c082657450f4da8b38a3391800",
      "created_at": "2026-05-03T19:04:47Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/278",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/278/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/278/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/278/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/278",
        "id": 4372674224,
        "node_id": "PR_kwDOSNUxQM7Xz9kl",
        "number": 278,
        "title": "fix(scripts): add index-bleed guard + worktree pitfall docs (#261)",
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
        "created_at": "2026-05-03T18:56:04Z",
        "updated_at": "2026-05-03T19:04:49Z",
        "closed_at": "2026-05-03T19:04:47Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/278",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/278",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/278.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/278.patch",
          "merged_at": "2026-05-03T19:04:47Z"
        },
        "body": "## Summary\n\nAddresses the staged-file bleed incident documented in #261, where staged-for-addition files carried across a `git checkout` and ended up in a commit on the wrong branch.\n\n- **`scripts/check-index-bleed.ts`** — new `npm run check:index-bleed` command. Warns when the git index contains files staged for addition while on a feature branch. Not wired into `verify` (advisory); run before committing or switching branches if working in the main worktree.\n- **`docs/worktrees.md`** — adds the failure mode as a documented pitfall: why staged new files bleed on checkout, and how worktrees prevent it.\n- **`.claude/memory/feedback_worktrees_required.md`** — adds an explicit hard stop: do not use the main checkout for sequential feature-branch work; use one worktree per branch.\n- **`tools/automation-registry.yml`** + **`scripts/README.md`** — registry and docs updated consistently.\n\n## Test plan\n\n- [x] `npm run check:index-bleed` exits 0 with clean index on `fix/index-bleed-guard`\n- [x] `npm run check:index-bleed -- --json` emits `{\"errors\":[],\"warnings\":[]}`\n- [x] `npm run check:automation-registry` passes with new registry entry\n- [x] `npm run fix:script-docs` regenerated `docs/scripts/check-index-bleed/README.md`\n- [x] `npm run verify` green\n\nCloses #261\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/278/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/278/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25111242161,
      "node_id": "REFE_lADOSNUxQM8AAAABBKG2sM8AAAAF2L8lsQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25111242161",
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
      "event": "referenced",
      "commit_id": "6d8791d2887ac102bebce03c16007e42d916f84c",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/6d8791d2887ac102bebce03c16007e42d916f84c",
      "created_at": "2026-05-03T19:00:56Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/278",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/278/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/278/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/278/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/278",
        "id": 4372674224,
        "node_id": "PR_kwDOSNUxQM7Xz9kl",
        "number": 278,
        "title": "fix(scripts): add index-bleed guard + worktree pitfall docs (#261)",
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
        "created_at": "2026-05-03T18:56:04Z",
        "updated_at": "2026-05-03T19:04:49Z",
        "closed_at": "2026-05-03T19:04:47Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/278",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/278",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/278.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/278.patch",
          "merged_at": "2026-05-03T19:04:47Z"
        },
        "body": "## Summary\n\nAddresses the staged-file bleed incident documented in #261, where staged-for-addition files carried across a `git checkout` and ended up in a commit on the wrong branch.\n\n- **`scripts/check-index-bleed.ts`** — new `npm run check:index-bleed` command. Warns when the git index contains files staged for addition while on a feature branch. Not wired into `verify` (advisory); run before committing or switching branches if working in the main worktree.\n- **`docs/worktrees.md`** — adds the failure mode as a documented pitfall: why staged new files bleed on checkout, and how worktrees prevent it.\n- **`.claude/memory/feedback_worktrees_required.md`** — adds an explicit hard stop: do not use the main checkout for sequential feature-branch work; use one worktree per branch.\n- **`tools/automation-registry.yml`** + **`scripts/README.md`** — registry and docs updated consistently.\n\n## Test plan\n\n- [x] `npm run check:index-bleed` exits 0 with clean index on `fix/index-bleed-guard`\n- [x] `npm run check:index-bleed -- --json` emits `{\"errors\":[],\"warnings\":[]}`\n- [x] `npm run check:automation-registry` passes with new registry entry\n- [x] `npm run fix:script-docs` regenerated `docs/scripts/check-index-bleed/README.md`\n- [x] `npm run verify` green\n\nCloses #261\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/278/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/278/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    }
  ],
  "reviews": [
    {
      "id": 4216702412,
      "node_id": "PRR_kwDOSNUxQM77VcXM",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `68c69e4f04`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/278#pullrequestreview-4216702412",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/278",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/278#pullrequestreview-4216702412"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/278"
        }
      },
      "submitted_at": "2026-05-03T18:57:59Z",
      "commit_id": "68c69e4f044c32beb908a95b438d29ef3dcc077c"
    }
  ],
  "reviewComments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178603869",
      "pull_request_review_id": 4216702412,
      "id": 3178603869,
      "node_id": "PRRC_kwDOSNUxQM69daVd",
      "diff_hunk": "@@ -0,0 +1,51 @@\n+/**\n+ * Index-bleed guard.\n+ *\n+ * Warns when the git index contains files staged for addition while the current\n+ * branch is a feature branch. Staged new files carry across `git checkout` calls\n+ * when they are not tracked on either branch — the failure mode documented in\n+ * docs/worktrees.md#common-pitfalls.\n+ *\n+ * This check is intentionally NOT in `npm run verify`. It is a pre-switch or\n+ * pre-commit advisory. Run it explicitly: `npm run check:index-bleed`\n+ *\n+ * Flags:\n+ *   --json   Emit structured JSON instead of console output.\n+ */\n+\n+import { spawnSync } from \"node:child_process\";\n+import { repoRoot } from \"./lib/repo.js\";\n+\n+const wantsJson = process.argv.includes(\"--json\");\n+const INTEGRATION_BRANCHES = new Set([\"main\", \"develop\"]);\n+\n+const warnings: string[] = [];\n+\n+function run(command: string, args: string[]): { ok: boolean; stdout: string } {\n+  const result = spawnSync(command, args, { cwd: repoRoot, encoding: \"utf8\", windowsHide: true });\n+  return { ok: result.status === 0, stdout: String(result.stdout || \"\").trim() };\n+}\n+\n+const branch = run(\"git\", [\"branch\", \"--show-current\"]);\n+\n+if (branch.ok && branch.stdout && !INTEGRATION_BRANCHES.has(branch.stdout)) {",
      "path": "scripts/check-index-bleed.ts",
      "commit_id": "68c69e4f044c32beb908a95b438d29ef3dcc077c",
      "original_commit_id": "68c69e4f044c32beb908a95b438d29ef3dcc077c",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Warn on staged additions in integration branches too**\n\nThe branch gate skips `main`/`develop`, but the new guidance in `docs/worktrees.md` and `.claude/memory/feedback_worktrees_required.md` explicitly tells users in the main checkout to run this guard before committing/switching branches. Because staged-for-addition entries live in the index (not on a branch), they can still bleed after `git checkout` from `main` into a feature branch; this condition causes a false negative in exactly that documented workflow.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-03T18:57:59Z",
      "updated_at": "2026-05-03T18:57:59Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/278#discussion_r3178603869",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/278",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178603869"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/278#discussion_r3178603869"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/278"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178603869/reactions",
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
      "original_line": 31,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 31,
      "position": 1,
      "subject_type": "line"
    }
  ]
}
```

</details>
