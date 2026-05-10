---
number: 328
kind: pull-request
type: pull-request
type_locked: false
title: "fix(scripts): foot-gun-proof staging guidance for script-docs (closes #322)"
aliases:
  - "fix(scripts): foot-gun-proof staging guidance for script-docs (closes #322)"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/328
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-06T18:53:27Z
updated_at: 2026-05-06T19:57:17Z
closed_at: 2026-05-06T19:57:16Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-06T19:57:16Z
merge_commit_sha: a491cfbc7c49081f0a9970c1ec03a7c51cda1551
base_ref: develop
head_ref: fix/issue-322-fix-script-docs
review_count: 0
review_comments_count: 0
commit_count: 2
changed_files: 4
additions: 27
deletions: 1
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

# fix(scripts): foot-gun-proof staging guidance for script-docs (closes #322)

Source: https://github.com/Luis85/agentic-workflow/pull/328

## Body

## Summary

Closes #322. Adds explicit folder-level staging guidance to both `fix:script-docs` (success path) and `check:script-docs` (failure path) so contributors don't half-stage regenerated docs.

- After `fix:script-docs` runs successfully: prints regenerated paths + `Staging hint: git add docs/scripts/` with a one-line rationale.
- When `check:script-docs` detects drift: stderr leads with the same hint before the per-file error list.
- `scripts/README.md` documents the convention under Script Documentation.
- `docs/scripts/README.md` regenerated in this PR (dogfooding the rule).

## Test plan

- [x] `npm run typecheck:scripts` — exit 0
- [x] `npm run test:scripts` — 29 files / 317 tests passing
- [x] `npm run check:script-docs` — exit 0
- [x] `npm run verify` — exit 0
- [x] Manual: induced drift → check fail message includes new staging hint

## Notes

- No new `npm run stage:script-docs` helper (per issue scope).
- No tests added — change is stdout-only strings; verify gate exercises both paths.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

## Comments
_No comments._

## Issue Events

```json
[
  {
    "id": 25234002293,
    "node_id": "HRDE_lADOSNUxQM8AAAABBeHvec8AAAAF4BBRdQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25234002293",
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
    "created_at": "2026-05-06T19:57:17Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/328",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/328/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/328/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/328/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/328",
      "id": 4393660281,
      "node_id": "PR_kwDOSNUxQM7Y4i65",
      "number": 328,
      "title": "fix(scripts): foot-gun-proof staging guidance for script-docs (closes #322)",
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
      "created_at": "2026-05-06T18:53:27Z",
      "updated_at": "2026-05-06T19:57:17Z",
      "closed_at": "2026-05-06T19:57:16Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/328",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/328",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/328.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/328.patch",
        "merged_at": "2026-05-06T19:57:16Z"
      },
      "body": "## Summary\n\nCloses #322. Adds explicit folder-level staging guidance to both `fix:script-docs` (success path) and `check:script-docs` (failure path) so contributors don't half-stage regenerated docs.\n\n- After `fix:script-docs` runs successfully: prints regenerated paths + `Staging hint: git add docs/scripts/` with a one-line rationale.\n- When `check:script-docs` detects drift: stderr leads with the same hint before the per-file error list.\n- `scripts/README.md` documents the convention under Script Documentation.\n- `docs/scripts/README.md` regenerated in this PR (dogfooding the rule).\n\n## Test plan\n\n- [x] `npm run typecheck:scripts` — exit 0\n- [x] `npm run test:scripts` — 29 files / 317 tests passing\n- [x] `npm run check:script-docs` — exit 0\n- [x] `npm run verify` — exit 0\n- [x] Manual: induced drift → check fail message includes new staging hint\n\n## Notes\n\n- No new `npm run stage:script-docs` helper (per issue scope).\n- No tests added — change is stdout-only strings; verify gate exercises both paths.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/328/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/328/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25234001250,
    "node_id": "CE_lADOSNUxQM8AAAABBeHvec8AAAAF4BBNYg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25234001250",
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
    "created_at": "2026-05-06T19:57:16Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/328",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/328/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/328/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/328/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/328",
      "id": 4393660281,
      "node_id": "PR_kwDOSNUxQM7Y4i65",
      "number": 328,
      "title": "fix(scripts): foot-gun-proof staging guidance for script-docs (closes #322)",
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
      "created_at": "2026-05-06T18:53:27Z",
      "updated_at": "2026-05-06T19:57:17Z",
      "closed_at": "2026-05-06T19:57:16Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/328",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/328",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/328.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/328.patch",
        "merged_at": "2026-05-06T19:57:16Z"
      },
      "body": "## Summary\n\nCloses #322. Adds explicit folder-level staging guidance to both `fix:script-docs` (success path) and `check:script-docs` (failure path) so contributors don't half-stage regenerated docs.\n\n- After `fix:script-docs` runs successfully: prints regenerated paths + `Staging hint: git add docs/scripts/` with a one-line rationale.\n- When `check:script-docs` detects drift: stderr leads with the same hint before the per-file error list.\n- `scripts/README.md` documents the convention under Script Documentation.\n- `docs/scripts/README.md` regenerated in this PR (dogfooding the rule).\n\n## Test plan\n\n- [x] `npm run typecheck:scripts` — exit 0\n- [x] `npm run test:scripts` — 29 files / 317 tests passing\n- [x] `npm run check:script-docs` — exit 0\n- [x] `npm run verify` — exit 0\n- [x] Manual: induced drift → check fail message includes new staging hint\n\n## Notes\n\n- No new `npm run stage:script-docs` helper (per issue scope).\n- No tests added — change is stdout-only strings; verify gate exercises both paths.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/328/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/328/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25234001200,
    "node_id": "ME_lADOSNUxQM8AAAABBeHvec8AAAAF4BBNMA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25234001200",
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
    "commit_id": "a491cfbc7c49081f0a9970c1ec03a7c51cda1551",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/a491cfbc7c49081f0a9970c1ec03a7c51cda1551",
    "created_at": "2026-05-06T19:57:16Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/328",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/328/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/328/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/328/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/328",
      "id": 4393660281,
      "node_id": "PR_kwDOSNUxQM7Y4i65",
      "number": 328,
      "title": "fix(scripts): foot-gun-proof staging guidance for script-docs (closes #322)",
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
      "created_at": "2026-05-06T18:53:27Z",
      "updated_at": "2026-05-06T19:57:17Z",
      "closed_at": "2026-05-06T19:57:16Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/328",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/328",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/328.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/328.patch",
        "merged_at": "2026-05-06T19:57:16Z"
      },
      "body": "## Summary\n\nCloses #322. Adds explicit folder-level staging guidance to both `fix:script-docs` (success path) and `check:script-docs` (failure path) so contributors don't half-stage regenerated docs.\n\n- After `fix:script-docs` runs successfully: prints regenerated paths + `Staging hint: git add docs/scripts/` with a one-line rationale.\n- When `check:script-docs` detects drift: stderr leads with the same hint before the per-file error list.\n- `scripts/README.md` documents the convention under Script Documentation.\n- `docs/scripts/README.md` regenerated in this PR (dogfooding the rule).\n\n## Test plan\n\n- [x] `npm run typecheck:scripts` — exit 0\n- [x] `npm run test:scripts` — 29 files / 317 tests passing\n- [x] `npm run check:script-docs` — exit 0\n- [x] `npm run verify` — exit 0\n- [x] Manual: induced drift → check fail message includes new staging hint\n\n## Notes\n\n- No new `npm run stage:script-docs` helper (per issue scope).\n- No tests added — change is stdout-only strings; verify gate exercises both paths.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/328/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/328/timeline",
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
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/328",
    "id": 3638701753,
    "node_id": "PR_kwDOSNUxQM7Y4i65",
    "html_url": "https://github.com/Luis85/agentic-workflow/pull/328",
    "diff_url": "https://github.com/Luis85/agentic-workflow/pull/328.diff",
    "patch_url": "https://github.com/Luis85/agentic-workflow/pull/328.patch",
    "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/328",
    "number": 328,
    "state": "closed",
    "locked": false,
    "title": "fix(scripts): foot-gun-proof staging guidance for script-docs (closes #322)",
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
    "body": "## Summary\n\nCloses #322. Adds explicit folder-level staging guidance to both `fix:script-docs` (success path) and `check:script-docs` (failure path) so contributors don't half-stage regenerated docs.\n\n- After `fix:script-docs` runs successfully: prints regenerated paths + `Staging hint: git add docs/scripts/` with a one-line rationale.\n- When `check:script-docs` detects drift: stderr leads with the same hint before the per-file error list.\n- `scripts/README.md` documents the convention under Script Documentation.\n- `docs/scripts/README.md` regenerated in this PR (dogfooding the rule).\n\n## Test plan\n\n- [x] `npm run typecheck:scripts` — exit 0\n- [x] `npm run test:scripts` — 29 files / 317 tests passing\n- [x] `npm run check:script-docs` — exit 0\n- [x] `npm run verify` — exit 0\n- [x] Manual: induced drift → check fail message includes new staging hint\n\n## Notes\n\n- No new `npm run stage:script-docs` helper (per issue scope).\n- No tests added — change is stdout-only strings; verify gate exercises both paths.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
    "created_at": "2026-05-06T18:53:27Z",
    "updated_at": "2026-05-06T19:57:17Z",
    "closed_at": "2026-05-06T19:57:16Z",
    "merged_at": "2026-05-06T19:57:16Z",
    "merge_commit_sha": "a491cfbc7c49081f0a9970c1ec03a7c51cda1551",
    "assignees": [],
    "requested_reviewers": [],
    "requested_teams": [],
    "labels": [],
    "milestone": null,
    "draft": false,
    "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/328/commits",
    "review_comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/328/comments",
    "review_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/328/comments",
    "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/91a71331f8c2ac45a42af82bf1bd9797ca13efc0",
    "head": {
      "label": "Luis85:fix/issue-322-fix-script-docs",
      "ref": "fix/issue-322-fix-script-docs",
      "sha": "91a71331f8c2ac45a42af82bf1bd9797ca13efc0",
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
      "sha": "308ee7151c6531fbca79dccc737718eb8fd1e4b9",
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
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/328"
      },
      "html": {
        "href": "https://github.com/Luis85/agentic-workflow/pull/328"
      },
      "issue": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/328"
      },
      "comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/328/comments"
      },
      "review_comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/328/comments"
      },
      "review_comment": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}"
      },
      "commits": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/328/commits"
      },
      "statuses": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/91a71331f8c2ac45a42af82bf1bd9797ca13efc0"
      }
    },
    "author_association": "OWNER",
    "auto_merge": null,
    "assignee": null,
    "active_lock_reason": null,
    "commits": 2,
    "changed_files": 4,
    "additions": 27,
    "deletions": 1
  },
  "comments": [],
  "events": [
    {
      "id": 25234002293,
      "node_id": "HRDE_lADOSNUxQM8AAAABBeHvec8AAAAF4BBRdQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25234002293",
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
      "created_at": "2026-05-06T19:57:17Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/328",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/328/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/328/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/328/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/328",
        "id": 4393660281,
        "node_id": "PR_kwDOSNUxQM7Y4i65",
        "number": 328,
        "title": "fix(scripts): foot-gun-proof staging guidance for script-docs (closes #322)",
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
        "created_at": "2026-05-06T18:53:27Z",
        "updated_at": "2026-05-06T19:57:17Z",
        "closed_at": "2026-05-06T19:57:16Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/328",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/328",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/328.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/328.patch",
          "merged_at": "2026-05-06T19:57:16Z"
        },
        "body": "## Summary\n\nCloses #322. Adds explicit folder-level staging guidance to both `fix:script-docs` (success path) and `check:script-docs` (failure path) so contributors don't half-stage regenerated docs.\n\n- After `fix:script-docs` runs successfully: prints regenerated paths + `Staging hint: git add docs/scripts/` with a one-line rationale.\n- When `check:script-docs` detects drift: stderr leads with the same hint before the per-file error list.\n- `scripts/README.md` documents the convention under Script Documentation.\n- `docs/scripts/README.md` regenerated in this PR (dogfooding the rule).\n\n## Test plan\n\n- [x] `npm run typecheck:scripts` — exit 0\n- [x] `npm run test:scripts` — 29 files / 317 tests passing\n- [x] `npm run check:script-docs` — exit 0\n- [x] `npm run verify` — exit 0\n- [x] Manual: induced drift → check fail message includes new staging hint\n\n## Notes\n\n- No new `npm run stage:script-docs` helper (per issue scope).\n- No tests added — change is stdout-only strings; verify gate exercises both paths.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/328/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/328/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25234001250,
      "node_id": "CE_lADOSNUxQM8AAAABBeHvec8AAAAF4BBNYg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25234001250",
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
      "created_at": "2026-05-06T19:57:16Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/328",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/328/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/328/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/328/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/328",
        "id": 4393660281,
        "node_id": "PR_kwDOSNUxQM7Y4i65",
        "number": 328,
        "title": "fix(scripts): foot-gun-proof staging guidance for script-docs (closes #322)",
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
        "created_at": "2026-05-06T18:53:27Z",
        "updated_at": "2026-05-06T19:57:17Z",
        "closed_at": "2026-05-06T19:57:16Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/328",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/328",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/328.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/328.patch",
          "merged_at": "2026-05-06T19:57:16Z"
        },
        "body": "## Summary\n\nCloses #322. Adds explicit folder-level staging guidance to both `fix:script-docs` (success path) and `check:script-docs` (failure path) so contributors don't half-stage regenerated docs.\n\n- After `fix:script-docs` runs successfully: prints regenerated paths + `Staging hint: git add docs/scripts/` with a one-line rationale.\n- When `check:script-docs` detects drift: stderr leads with the same hint before the per-file error list.\n- `scripts/README.md` documents the convention under Script Documentation.\n- `docs/scripts/README.md` regenerated in this PR (dogfooding the rule).\n\n## Test plan\n\n- [x] `npm run typecheck:scripts` — exit 0\n- [x] `npm run test:scripts` — 29 files / 317 tests passing\n- [x] `npm run check:script-docs` — exit 0\n- [x] `npm run verify` — exit 0\n- [x] Manual: induced drift → check fail message includes new staging hint\n\n## Notes\n\n- No new `npm run stage:script-docs` helper (per issue scope).\n- No tests added — change is stdout-only strings; verify gate exercises both paths.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/328/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/328/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25234001200,
      "node_id": "ME_lADOSNUxQM8AAAABBeHvec8AAAAF4BBNMA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25234001200",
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
      "commit_id": "a491cfbc7c49081f0a9970c1ec03a7c51cda1551",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/a491cfbc7c49081f0a9970c1ec03a7c51cda1551",
      "created_at": "2026-05-06T19:57:16Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/328",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/328/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/328/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/328/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/328",
        "id": 4393660281,
        "node_id": "PR_kwDOSNUxQM7Y4i65",
        "number": 328,
        "title": "fix(scripts): foot-gun-proof staging guidance for script-docs (closes #322)",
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
        "created_at": "2026-05-06T18:53:27Z",
        "updated_at": "2026-05-06T19:57:17Z",
        "closed_at": "2026-05-06T19:57:16Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/328",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/328",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/328.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/328.patch",
          "merged_at": "2026-05-06T19:57:16Z"
        },
        "body": "## Summary\n\nCloses #322. Adds explicit folder-level staging guidance to both `fix:script-docs` (success path) and `check:script-docs` (failure path) so contributors don't half-stage regenerated docs.\n\n- After `fix:script-docs` runs successfully: prints regenerated paths + `Staging hint: git add docs/scripts/` with a one-line rationale.\n- When `check:script-docs` detects drift: stderr leads with the same hint before the per-file error list.\n- `scripts/README.md` documents the convention under Script Documentation.\n- `docs/scripts/README.md` regenerated in this PR (dogfooding the rule).\n\n## Test plan\n\n- [x] `npm run typecheck:scripts` — exit 0\n- [x] `npm run test:scripts` — 29 files / 317 tests passing\n- [x] `npm run check:script-docs` — exit 0\n- [x] `npm run verify` — exit 0\n- [x] Manual: induced drift → check fail message includes new staging hint\n\n## Notes\n\n- No new `npm run stage:script-docs` helper (per issue scope).\n- No tests added — change is stdout-only strings; verify gate exercises both paths.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/328/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/328/timeline",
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
