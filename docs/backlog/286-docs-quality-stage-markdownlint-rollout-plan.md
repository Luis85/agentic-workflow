---
number: 286
kind: pull-request
type: pull-request
type_locked: false
title: "docs(quality): stage markdownlint rollout plan"
aliases:
  - "docs(quality): stage markdownlint rollout plan"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/286
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-03T21:04:46Z
updated_at: 2026-05-03T21:43:34Z
closed_at: 2026-05-03T21:43:32Z
comments_count: 0
events_count: 5
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-03T21:43:32Z
merge_commit_sha: e7a64a0f845a4a1a7dd83348c894b51e02633b53
base_ref: main
head_ref: docs/markdownlint-rollout
review_count: 4
review_comments_count: 4
commit_count: 5
changed_files: 5
additions: 121
deletions: 1
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

# docs(quality): stage markdownlint rollout plan

Source: https://github.com/Luis85/agentic-workflow/pull/286

## Body

## Summary

- Closes #252. Adds `.github/workflows/markdownlint.yml` — a non-blocking changed-files markdownlint workflow that pins `markdownlint-cli2@0.22.1`, fails package acquisition normally, and keeps only lint findings advisory with `continue-on-error: true` on the lint step.
- Creates `docs/markdownlint-rollout.md` with a three-phase promotion plan (advisory → cleanup high-signal rules → promote to blocking).
- Updates `docs/security-ci.md` posture map: Deferred row replaced with non-blocking advisory note; advisory row added to Implemented table.
- Updates `docs/ci-automation.md`: adds cross-reference to the rollout plan after the "Why not markdownlint yet" section.
- Registers the new workflow in `tools/automation-registry.yml` (required by the automation-registry check).

## Test plan

- [x] `npm run verify` passes green locally (291 tests, all checks ok).
- [x] `zizmor 1.24.1 .github/workflows/markdownlint.yml` reports no findings locally.
- [x] CI passes on this PR (typos, verify, pr-title, gitleaks, actionlint, zizmor, markdownlint, CodeQL).
- [ ] Manually verify the markdownlint job appears in Actions on a future MD-touching PR and shows advisory findings without blocking merge.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

## Comments
_No comments._

## Issue Events

```json
[
  {
    "id": 25112993331,
    "node_id": "HRDE_lADOSNUxQM8AAAABBKZqYc8AAAAF2NneMw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25112993331",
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
    "created_at": "2026-05-03T21:43:34Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/286",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/286/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/286/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/286/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/286",
      "id": 4372982369,
      "node_id": "PR_kwDOSNUxQM7X04la",
      "number": 286,
      "title": "docs(quality): stage markdownlint rollout plan",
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
      "created_at": "2026-05-03T21:04:46Z",
      "updated_at": "2026-05-03T21:43:34Z",
      "closed_at": "2026-05-03T21:43:32Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/286",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/286",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/286.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/286.patch",
        "merged_at": "2026-05-03T21:43:32Z"
      },
      "body": "## Summary\n\n- Closes #252. Adds `.github/workflows/markdownlint.yml` — a non-blocking changed-files markdownlint workflow that pins `markdownlint-cli2@0.22.1`, fails package acquisition normally, and keeps only lint findings advisory with `continue-on-error: true` on the lint step.\n- Creates `docs/markdownlint-rollout.md` with a three-phase promotion plan (advisory → cleanup high-signal rules → promote to blocking).\n- Updates `docs/security-ci.md` posture map: Deferred row replaced with non-blocking advisory note; advisory row added to Implemented table.\n- Updates `docs/ci-automation.md`: adds cross-reference to the rollout plan after the \"Why not markdownlint yet\" section.\n- Registers the new workflow in `tools/automation-registry.yml` (required by the automation-registry check).\n\n## Test plan\n\n- [x] `npm run verify` passes green locally (291 tests, all checks ok).\n- [x] `zizmor 1.24.1 .github/workflows/markdownlint.yml` reports no findings locally.\n- [x] CI passes on this PR (typos, verify, pr-title, gitleaks, actionlint, zizmor, markdownlint, CodeQL).\n- [ ] Manually verify the markdownlint job appears in Actions on a future MD-touching PR and shows advisory findings without blocking merge.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/286/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/286/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25112993140,
    "node_id": "CE_lADOSNUxQM8AAAABBKZqYc8AAAAF2NnddA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25112993140",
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
    "created_at": "2026-05-03T21:43:32Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/286",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/286/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/286/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/286/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/286",
      "id": 4372982369,
      "node_id": "PR_kwDOSNUxQM7X04la",
      "number": 286,
      "title": "docs(quality): stage markdownlint rollout plan",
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
      "created_at": "2026-05-03T21:04:46Z",
      "updated_at": "2026-05-03T21:43:34Z",
      "closed_at": "2026-05-03T21:43:32Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/286",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/286",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/286.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/286.patch",
        "merged_at": "2026-05-03T21:43:32Z"
      },
      "body": "## Summary\n\n- Closes #252. Adds `.github/workflows/markdownlint.yml` — a non-blocking changed-files markdownlint workflow that pins `markdownlint-cli2@0.22.1`, fails package acquisition normally, and keeps only lint findings advisory with `continue-on-error: true` on the lint step.\n- Creates `docs/markdownlint-rollout.md` with a three-phase promotion plan (advisory → cleanup high-signal rules → promote to blocking).\n- Updates `docs/security-ci.md` posture map: Deferred row replaced with non-blocking advisory note; advisory row added to Implemented table.\n- Updates `docs/ci-automation.md`: adds cross-reference to the rollout plan after the \"Why not markdownlint yet\" section.\n- Registers the new workflow in `tools/automation-registry.yml` (required by the automation-registry check).\n\n## Test plan\n\n- [x] `npm run verify` passes green locally (291 tests, all checks ok).\n- [x] `zizmor 1.24.1 .github/workflows/markdownlint.yml` reports no findings locally.\n- [x] CI passes on this PR (typos, verify, pr-title, gitleaks, actionlint, zizmor, markdownlint, CodeQL).\n- [ ] Manually verify the markdownlint job appears in Actions on a future MD-touching PR and shows advisory findings without blocking merge.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/286/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/286/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25112993124,
    "node_id": "ME_lADOSNUxQM8AAAABBKZqYc8AAAAF2NndZA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25112993124",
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
    "commit_id": "e7a64a0f845a4a1a7dd83348c894b51e02633b53",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/e7a64a0f845a4a1a7dd83348c894b51e02633b53",
    "created_at": "2026-05-03T21:43:32Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/286",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/286/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/286/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/286/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/286",
      "id": 4372982369,
      "node_id": "PR_kwDOSNUxQM7X04la",
      "number": 286,
      "title": "docs(quality): stage markdownlint rollout plan",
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
      "created_at": "2026-05-03T21:04:46Z",
      "updated_at": "2026-05-03T21:43:34Z",
      "closed_at": "2026-05-03T21:43:32Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/286",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/286",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/286.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/286.patch",
        "merged_at": "2026-05-03T21:43:32Z"
      },
      "body": "## Summary\n\n- Closes #252. Adds `.github/workflows/markdownlint.yml` — a non-blocking changed-files markdownlint workflow that pins `markdownlint-cli2@0.22.1`, fails package acquisition normally, and keeps only lint findings advisory with `continue-on-error: true` on the lint step.\n- Creates `docs/markdownlint-rollout.md` with a three-phase promotion plan (advisory → cleanup high-signal rules → promote to blocking).\n- Updates `docs/security-ci.md` posture map: Deferred row replaced with non-blocking advisory note; advisory row added to Implemented table.\n- Updates `docs/ci-automation.md`: adds cross-reference to the rollout plan after the \"Why not markdownlint yet\" section.\n- Registers the new workflow in `tools/automation-registry.yml` (required by the automation-registry check).\n\n## Test plan\n\n- [x] `npm run verify` passes green locally (291 tests, all checks ok).\n- [x] `zizmor 1.24.1 .github/workflows/markdownlint.yml` reports no findings locally.\n- [x] CI passes on this PR (typos, verify, pr-title, gitleaks, actionlint, zizmor, markdownlint, CodeQL).\n- [ ] Manually verify the markdownlint job appears in Actions on a future MD-touching PR and shows advisory findings without blocking merge.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/286/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/286/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25112841968,
    "node_id": "REFE_lADOSNUxQM8AAAABBKZqYc8AAAAF2NeO8A",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25112841968",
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
    "commit_id": "6f4c2df3142db2573feec36e0587fb897e630a0a",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/6f4c2df3142db2573feec36e0587fb897e630a0a",
    "created_at": "2026-05-03T21:28:03Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/286",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/286/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/286/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/286/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/286",
      "id": 4372982369,
      "node_id": "PR_kwDOSNUxQM7X04la",
      "number": 286,
      "title": "docs(quality): stage markdownlint rollout plan",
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
      "created_at": "2026-05-03T21:04:46Z",
      "updated_at": "2026-05-03T21:43:34Z",
      "closed_at": "2026-05-03T21:43:32Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/286",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/286",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/286.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/286.patch",
        "merged_at": "2026-05-03T21:43:32Z"
      },
      "body": "## Summary\n\n- Closes #252. Adds `.github/workflows/markdownlint.yml` — a non-blocking changed-files markdownlint workflow that pins `markdownlint-cli2@0.22.1`, fails package acquisition normally, and keeps only lint findings advisory with `continue-on-error: true` on the lint step.\n- Creates `docs/markdownlint-rollout.md` with a three-phase promotion plan (advisory → cleanup high-signal rules → promote to blocking).\n- Updates `docs/security-ci.md` posture map: Deferred row replaced with non-blocking advisory note; advisory row added to Implemented table.\n- Updates `docs/ci-automation.md`: adds cross-reference to the rollout plan after the \"Why not markdownlint yet\" section.\n- Registers the new workflow in `tools/automation-registry.yml` (required by the automation-registry check).\n\n## Test plan\n\n- [x] `npm run verify` passes green locally (291 tests, all checks ok).\n- [x] `zizmor 1.24.1 .github/workflows/markdownlint.yml` reports no findings locally.\n- [x] CI passes on this PR (typos, verify, pr-title, gitleaks, actionlint, zizmor, markdownlint, CodeQL).\n- [ ] Manually verify the markdownlint job appears in Actions on a future MD-touching PR and shows advisory findings without blocking merge.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/286/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/286/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25112821564,
    "node_id": "REFE_lADOSNUxQM8AAAABBKZqYc8AAAAF2Nc_PA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25112821564",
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
    "commit_id": "434e3366d940f093ba158a1989dc01dca224811d",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/434e3366d940f093ba158a1989dc01dca224811d",
    "created_at": "2026-05-03T21:26:05Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/286",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/286/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/286/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/286/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/286",
      "id": 4372982369,
      "node_id": "PR_kwDOSNUxQM7X04la",
      "number": 286,
      "title": "docs(quality): stage markdownlint rollout plan",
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
      "created_at": "2026-05-03T21:04:46Z",
      "updated_at": "2026-05-03T21:43:34Z",
      "closed_at": "2026-05-03T21:43:32Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/286",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/286",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/286.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/286.patch",
        "merged_at": "2026-05-03T21:43:32Z"
      },
      "body": "## Summary\n\n- Closes #252. Adds `.github/workflows/markdownlint.yml` — a non-blocking changed-files markdownlint workflow that pins `markdownlint-cli2@0.22.1`, fails package acquisition normally, and keeps only lint findings advisory with `continue-on-error: true` on the lint step.\n- Creates `docs/markdownlint-rollout.md` with a three-phase promotion plan (advisory → cleanup high-signal rules → promote to blocking).\n- Updates `docs/security-ci.md` posture map: Deferred row replaced with non-blocking advisory note; advisory row added to Implemented table.\n- Updates `docs/ci-automation.md`: adds cross-reference to the rollout plan after the \"Why not markdownlint yet\" section.\n- Registers the new workflow in `tools/automation-registry.yml` (required by the automation-registry check).\n\n## Test plan\n\n- [x] `npm run verify` passes green locally (291 tests, all checks ok).\n- [x] `zizmor 1.24.1 .github/workflows/markdownlint.yml` reports no findings locally.\n- [x] CI passes on this PR (typos, verify, pr-title, gitleaks, actionlint, zizmor, markdownlint, CodeQL).\n- [ ] Manually verify the markdownlint job appears in Actions on a future MD-touching PR and shows advisory findings without blocking merge.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/286/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/286/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  }
]
```

## Reviews

### Review 4216842183

- Author: github-advanced-security[bot]
- State: COMMENTED
- Commit: 5591f71b081a681b527b13731ea8bfda25e642d0
- Submitted: 2026-05-03T21:05:04Z
- URL: https://github.com/Luis85/agentic-workflow/pull/286#pullrequestreview-4216842183

_No body._

### Review 4216844833

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: 5591f71b081a681b527b13731ea8bfda25e642d0
- Submitted: 2026-05-03T21:07:59Z
- URL: https://github.com/Luis85/agentic-workflow/pull/286#pullrequestreview-4216844833


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `5591f71b08`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4216860610

- Author: Luis85
- State: COMMENTED
- Commit: 434e3366d940f093ba158a1989dc01dca224811d
- Submitted: 2026-05-03T21:26:14Z
- URL: https://github.com/Luis85/agentic-workflow/pull/286#pullrequestreview-4216860610

_No body._

### Review 4216860711

- Author: Luis85
- State: COMMENTED
- Commit: 434e3366d940f093ba158a1989dc01dca224811d
- Submitted: 2026-05-03T21:26:22Z
- URL: https://github.com/Luis85/agentic-workflow/pull/286#pullrequestreview-4216860711

_No body._

## Review Comments

### Review Comment 3178770919

- Author: github-advanced-security[bot]
- Path: .github/workflows/markdownlint.yml
- Line: 28
- Commit: 5591f71b081a681b527b13731ea8bfda25e642d0
- Created: 2026-05-03T21:05:04Z
- Updated: 2026-05-03T21:05:04Z
- URL: https://github.com/Luis85/agentic-workflow/pull/286#discussion_r3178770919

```diff
@@ -0,0 +1,33 @@
+name: markdownlint
+
+on:
+  pull_request:
+    paths:
+      - '**/*.md'
+
+permissions:
+  contents: read
+
+concurrency:
+  group: ${{ github.workflow }}-${{ github.event.pull_request.number || github.ref }}
+  cancel-in-progress: true
+
+jobs:
+  markdownlint:
+    name: markdownlint (non-blocking, changed files)
+    runs-on: ubuntu-latest
+    steps:
+      - name: Checkout
+        uses: actions/checkout@de0fac2e4500dabe0009e67214ff5f5447ce83dd # v6.0.2
+        with:
+          persist-credentials: false
+          fetch-depth: 0
+
+      - name: Run markdownlint on changed files
+        run: |
+          CHANGED=$(git diff --name-only --diff-filter=ACMR origin/${{ github.base_ref }}...HEAD -- '*.md' '**/*.md' | xargs)
```

## zizmor / 

code injection via template expansion

[Show more details](https://github.com/Luis85/agentic-workflow/security/code-scanning/44)

### Review Comment 3178774551

- Author: chatgpt-codex-connector[bot]
- Path: .github/workflows/markdownlint.yml
- Line: 30
- Commit: 5591f71b081a681b527b13731ea8bfda25e642d0
- Created: 2026-05-03T21:07:59Z
- Updated: 2026-05-03T21:07:59Z
- URL: https://github.com/Luis85/agentic-workflow/pull/286#discussion_r3178774551

```diff
@@ -0,0 +1,33 @@
+name: markdownlint
+
+on:
+  pull_request:
+    paths:
+      - '**/*.md'
+
+permissions:
+  contents: read
+
+concurrency:
+  group: ${{ github.workflow }}-${{ github.event.pull_request.number || github.ref }}
+  cancel-in-progress: true
+
+jobs:
+  markdownlint:
+    name: markdownlint (non-blocking, changed files)
+    runs-on: ubuntu-latest
+    steps:
+      - name: Checkout
+        uses: actions/checkout@de0fac2e4500dabe0009e67214ff5f5447ce83dd # v6.0.2
+        with:
+          persist-credentials: false
+          fetch-depth: 0
+
+      - name: Run markdownlint on changed files
+        run: |
+          CHANGED=$(git diff --name-only --diff-filter=ACMR origin/${{ github.base_ref }}...HEAD -- '*.md' '**/*.md' | xargs)
+          if [ -n "$CHANGED" ]; then
+            npx --yes markdownlint-cli2 $CHANGED || true
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Pin markdownlint-cli2 to an immutable version**

The workflow currently runs `npx --yes markdownlint-cli2` without a version pin, so every PR executes whatever release is latest at that moment. That makes results non-reproducible and introduces avoidable supply-chain risk in CI. Because the same command is followed by `|| true`, upstream breakages (or install/runtime failures) are also reported as success, which can silently eliminate lint signal. Pin an exact version (or install from a locked dependency) and only suppress rule violations, not tool acquisition failures.

Useful? React with 👍 / 👎.

### Review Comment 3178795134

- Author: Luis85
- Path: .github/workflows/markdownlint.yml
- Line: 28
- Commit: 5591f71b081a681b527b13731ea8bfda25e642d0
- Created: 2026-05-03T21:26:14Z
- Updated: 2026-05-03T21:26:14Z
- URL: https://github.com/Luis85/agentic-workflow/pull/286#discussion_r3178795134

```diff
@@ -0,0 +1,33 @@
+name: markdownlint
+
+on:
+  pull_request:
+    paths:
+      - '**/*.md'
+
+permissions:
+  contents: read
+
+concurrency:
+  group: ${{ github.workflow }}-${{ github.event.pull_request.number || github.ref }}
+  cancel-in-progress: true
+
+jobs:
+  markdownlint:
+    name: markdownlint (non-blocking, changed files)
+    runs-on: ubuntu-latest
+    steps:
+      - name: Checkout
+        uses: actions/checkout@de0fac2e4500dabe0009e67214ff5f5447ce83dd # v6.0.2
+        with:
+          persist-credentials: false
+          fetch-depth: 0
+
+      - name: Run markdownlint on changed files
+        run: |
+          CHANGED=$(git diff --name-only --diff-filter=ACMR origin/${{ github.base_ref }}...HEAD -- '*.md' '**/*.md' | xargs)
```

Addressed in 434e336. The workflow now passes `github.base_ref` through an environment variable and quotes it in the shell command, removing direct template expansion from the `run:` block. Verification: `npm run verify` passed locally; `zizmor 1.24.1 .github/workflows/markdownlint.yml` reports no findings.

### Review Comment 3178795265

- Author: Luis85
- Path: .github/workflows/markdownlint.yml
- Line: 30
- Commit: 5591f71b081a681b527b13731ea8bfda25e642d0
- Created: 2026-05-03T21:26:22Z
- Updated: 2026-05-03T21:26:22Z
- URL: https://github.com/Luis85/agentic-workflow/pull/286#discussion_r3178795265

```diff
@@ -0,0 +1,33 @@
+name: markdownlint
+
+on:
+  pull_request:
+    paths:
+      - '**/*.md'
+
+permissions:
+  contents: read
+
+concurrency:
+  group: ${{ github.workflow }}-${{ github.event.pull_request.number || github.ref }}
+  cancel-in-progress: true
+
+jobs:
+  markdownlint:
+    name: markdownlint (non-blocking, changed files)
+    runs-on: ubuntu-latest
+    steps:
+      - name: Checkout
+        uses: actions/checkout@de0fac2e4500dabe0009e67214ff5f5447ce83dd # v6.0.2
+        with:
+          persist-credentials: false
+          fetch-depth: 0
+
+      - name: Run markdownlint on changed files
+        run: |
+          CHANGED=$(git diff --name-only --diff-filter=ACMR origin/${{ github.base_ref }}...HEAD -- '*.md' '**/*.md' | xargs)
+          if [ -n "$CHANGED" ]; then
+            npx --yes markdownlint-cli2 $CHANGED || true
```

Addressed in 434e336. `markdownlint-cli2` is pinned to `0.22.1` and installed in its own step, so package acquisition failures fail the job instead of being hidden by advisory lint handling. Only the final lint-result step remains `continue-on-error: true`. Verification: `npm run verify` passed locally; `zizmor 1.24.1 .github/workflows/markdownlint.yml` reports no findings.

## Raw API Payload

<details>
<summary>JSON snapshot</summary>

```json
{
  "type": "pull_request",
  "item": {
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/286",
    "id": 3620964698,
    "node_id": "PR_kwDOSNUxQM7X04la",
    "html_url": "https://github.com/Luis85/agentic-workflow/pull/286",
    "diff_url": "https://github.com/Luis85/agentic-workflow/pull/286.diff",
    "patch_url": "https://github.com/Luis85/agentic-workflow/pull/286.patch",
    "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/286",
    "number": 286,
    "state": "closed",
    "locked": false,
    "title": "docs(quality): stage markdownlint rollout plan",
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
    "body": "## Summary\n\n- Closes #252. Adds `.github/workflows/markdownlint.yml` — a non-blocking changed-files markdownlint workflow that pins `markdownlint-cli2@0.22.1`, fails package acquisition normally, and keeps only lint findings advisory with `continue-on-error: true` on the lint step.\n- Creates `docs/markdownlint-rollout.md` with a three-phase promotion plan (advisory → cleanup high-signal rules → promote to blocking).\n- Updates `docs/security-ci.md` posture map: Deferred row replaced with non-blocking advisory note; advisory row added to Implemented table.\n- Updates `docs/ci-automation.md`: adds cross-reference to the rollout plan after the \"Why not markdownlint yet\" section.\n- Registers the new workflow in `tools/automation-registry.yml` (required by the automation-registry check).\n\n## Test plan\n\n- [x] `npm run verify` passes green locally (291 tests, all checks ok).\n- [x] `zizmor 1.24.1 .github/workflows/markdownlint.yml` reports no findings locally.\n- [x] CI passes on this PR (typos, verify, pr-title, gitleaks, actionlint, zizmor, markdownlint, CodeQL).\n- [ ] Manually verify the markdownlint job appears in Actions on a future MD-touching PR and shows advisory findings without blocking merge.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
    "created_at": "2026-05-03T21:04:46Z",
    "updated_at": "2026-05-03T21:43:34Z",
    "closed_at": "2026-05-03T21:43:32Z",
    "merged_at": "2026-05-03T21:43:32Z",
    "merge_commit_sha": "e7a64a0f845a4a1a7dd83348c894b51e02633b53",
    "assignees": [],
    "requested_reviewers": [],
    "requested_teams": [],
    "labels": [],
    "milestone": null,
    "draft": false,
    "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/286/commits",
    "review_comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/286/comments",
    "review_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/286/comments",
    "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/e55855bd0548989cb4446c7ed938a1aa4ab4dcf7",
    "head": {
      "label": "Luis85:docs/markdownlint-rollout",
      "ref": "docs/markdownlint-rollout",
      "sha": "e55855bd0548989cb4446c7ed938a1aa4ab4dcf7",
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
      "sha": "2e5dd04ae863defbcc0d8fb8d9e0b39b3c234106",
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
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/286"
      },
      "html": {
        "href": "https://github.com/Luis85/agentic-workflow/pull/286"
      },
      "issue": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/286"
      },
      "comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/286/comments"
      },
      "review_comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/286/comments"
      },
      "review_comment": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}"
      },
      "commits": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/286/commits"
      },
      "statuses": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/e55855bd0548989cb4446c7ed938a1aa4ab4dcf7"
      }
    },
    "author_association": "OWNER",
    "auto_merge": null,
    "assignee": null,
    "active_lock_reason": null,
    "commits": 5,
    "changed_files": 5,
    "additions": 121,
    "deletions": 1
  },
  "comments": [],
  "events": [
    {
      "id": 25112993331,
      "node_id": "HRDE_lADOSNUxQM8AAAABBKZqYc8AAAAF2NneMw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25112993331",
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
      "created_at": "2026-05-03T21:43:34Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/286",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/286/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/286/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/286/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/286",
        "id": 4372982369,
        "node_id": "PR_kwDOSNUxQM7X04la",
        "number": 286,
        "title": "docs(quality): stage markdownlint rollout plan",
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
        "created_at": "2026-05-03T21:04:46Z",
        "updated_at": "2026-05-03T21:43:34Z",
        "closed_at": "2026-05-03T21:43:32Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/286",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/286",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/286.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/286.patch",
          "merged_at": "2026-05-03T21:43:32Z"
        },
        "body": "## Summary\n\n- Closes #252. Adds `.github/workflows/markdownlint.yml` — a non-blocking changed-files markdownlint workflow that pins `markdownlint-cli2@0.22.1`, fails package acquisition normally, and keeps only lint findings advisory with `continue-on-error: true` on the lint step.\n- Creates `docs/markdownlint-rollout.md` with a three-phase promotion plan (advisory → cleanup high-signal rules → promote to blocking).\n- Updates `docs/security-ci.md` posture map: Deferred row replaced with non-blocking advisory note; advisory row added to Implemented table.\n- Updates `docs/ci-automation.md`: adds cross-reference to the rollout plan after the \"Why not markdownlint yet\" section.\n- Registers the new workflow in `tools/automation-registry.yml` (required by the automation-registry check).\n\n## Test plan\n\n- [x] `npm run verify` passes green locally (291 tests, all checks ok).\n- [x] `zizmor 1.24.1 .github/workflows/markdownlint.yml` reports no findings locally.\n- [x] CI passes on this PR (typos, verify, pr-title, gitleaks, actionlint, zizmor, markdownlint, CodeQL).\n- [ ] Manually verify the markdownlint job appears in Actions on a future MD-touching PR and shows advisory findings without blocking merge.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/286/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/286/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25112993140,
      "node_id": "CE_lADOSNUxQM8AAAABBKZqYc8AAAAF2NnddA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25112993140",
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
      "created_at": "2026-05-03T21:43:32Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/286",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/286/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/286/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/286/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/286",
        "id": 4372982369,
        "node_id": "PR_kwDOSNUxQM7X04la",
        "number": 286,
        "title": "docs(quality): stage markdownlint rollout plan",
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
        "created_at": "2026-05-03T21:04:46Z",
        "updated_at": "2026-05-03T21:43:34Z",
        "closed_at": "2026-05-03T21:43:32Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/286",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/286",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/286.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/286.patch",
          "merged_at": "2026-05-03T21:43:32Z"
        },
        "body": "## Summary\n\n- Closes #252. Adds `.github/workflows/markdownlint.yml` — a non-blocking changed-files markdownlint workflow that pins `markdownlint-cli2@0.22.1`, fails package acquisition normally, and keeps only lint findings advisory with `continue-on-error: true` on the lint step.\n- Creates `docs/markdownlint-rollout.md` with a three-phase promotion plan (advisory → cleanup high-signal rules → promote to blocking).\n- Updates `docs/security-ci.md` posture map: Deferred row replaced with non-blocking advisory note; advisory row added to Implemented table.\n- Updates `docs/ci-automation.md`: adds cross-reference to the rollout plan after the \"Why not markdownlint yet\" section.\n- Registers the new workflow in `tools/automation-registry.yml` (required by the automation-registry check).\n\n## Test plan\n\n- [x] `npm run verify` passes green locally (291 tests, all checks ok).\n- [x] `zizmor 1.24.1 .github/workflows/markdownlint.yml` reports no findings locally.\n- [x] CI passes on this PR (typos, verify, pr-title, gitleaks, actionlint, zizmor, markdownlint, CodeQL).\n- [ ] Manually verify the markdownlint job appears in Actions on a future MD-touching PR and shows advisory findings without blocking merge.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/286/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/286/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25112993124,
      "node_id": "ME_lADOSNUxQM8AAAABBKZqYc8AAAAF2NndZA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25112993124",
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
      "commit_id": "e7a64a0f845a4a1a7dd83348c894b51e02633b53",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/e7a64a0f845a4a1a7dd83348c894b51e02633b53",
      "created_at": "2026-05-03T21:43:32Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/286",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/286/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/286/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/286/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/286",
        "id": 4372982369,
        "node_id": "PR_kwDOSNUxQM7X04la",
        "number": 286,
        "title": "docs(quality): stage markdownlint rollout plan",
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
        "created_at": "2026-05-03T21:04:46Z",
        "updated_at": "2026-05-03T21:43:34Z",
        "closed_at": "2026-05-03T21:43:32Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/286",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/286",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/286.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/286.patch",
          "merged_at": "2026-05-03T21:43:32Z"
        },
        "body": "## Summary\n\n- Closes #252. Adds `.github/workflows/markdownlint.yml` — a non-blocking changed-files markdownlint workflow that pins `markdownlint-cli2@0.22.1`, fails package acquisition normally, and keeps only lint findings advisory with `continue-on-error: true` on the lint step.\n- Creates `docs/markdownlint-rollout.md` with a three-phase promotion plan (advisory → cleanup high-signal rules → promote to blocking).\n- Updates `docs/security-ci.md` posture map: Deferred row replaced with non-blocking advisory note; advisory row added to Implemented table.\n- Updates `docs/ci-automation.md`: adds cross-reference to the rollout plan after the \"Why not markdownlint yet\" section.\n- Registers the new workflow in `tools/automation-registry.yml` (required by the automation-registry check).\n\n## Test plan\n\n- [x] `npm run verify` passes green locally (291 tests, all checks ok).\n- [x] `zizmor 1.24.1 .github/workflows/markdownlint.yml` reports no findings locally.\n- [x] CI passes on this PR (typos, verify, pr-title, gitleaks, actionlint, zizmor, markdownlint, CodeQL).\n- [ ] Manually verify the markdownlint job appears in Actions on a future MD-touching PR and shows advisory findings without blocking merge.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/286/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/286/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25112841968,
      "node_id": "REFE_lADOSNUxQM8AAAABBKZqYc8AAAAF2NeO8A",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25112841968",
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
      "commit_id": "6f4c2df3142db2573feec36e0587fb897e630a0a",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/6f4c2df3142db2573feec36e0587fb897e630a0a",
      "created_at": "2026-05-03T21:28:03Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/286",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/286/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/286/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/286/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/286",
        "id": 4372982369,
        "node_id": "PR_kwDOSNUxQM7X04la",
        "number": 286,
        "title": "docs(quality): stage markdownlint rollout plan",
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
        "created_at": "2026-05-03T21:04:46Z",
        "updated_at": "2026-05-03T21:43:34Z",
        "closed_at": "2026-05-03T21:43:32Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/286",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/286",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/286.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/286.patch",
          "merged_at": "2026-05-03T21:43:32Z"
        },
        "body": "## Summary\n\n- Closes #252. Adds `.github/workflows/markdownlint.yml` — a non-blocking changed-files markdownlint workflow that pins `markdownlint-cli2@0.22.1`, fails package acquisition normally, and keeps only lint findings advisory with `continue-on-error: true` on the lint step.\n- Creates `docs/markdownlint-rollout.md` with a three-phase promotion plan (advisory → cleanup high-signal rules → promote to blocking).\n- Updates `docs/security-ci.md` posture map: Deferred row replaced with non-blocking advisory note; advisory row added to Implemented table.\n- Updates `docs/ci-automation.md`: adds cross-reference to the rollout plan after the \"Why not markdownlint yet\" section.\n- Registers the new workflow in `tools/automation-registry.yml` (required by the automation-registry check).\n\n## Test plan\n\n- [x] `npm run verify` passes green locally (291 tests, all checks ok).\n- [x] `zizmor 1.24.1 .github/workflows/markdownlint.yml` reports no findings locally.\n- [x] CI passes on this PR (typos, verify, pr-title, gitleaks, actionlint, zizmor, markdownlint, CodeQL).\n- [ ] Manually verify the markdownlint job appears in Actions on a future MD-touching PR and shows advisory findings without blocking merge.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/286/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/286/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25112821564,
      "node_id": "REFE_lADOSNUxQM8AAAABBKZqYc8AAAAF2Nc_PA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25112821564",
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
      "commit_id": "434e3366d940f093ba158a1989dc01dca224811d",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/434e3366d940f093ba158a1989dc01dca224811d",
      "created_at": "2026-05-03T21:26:05Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/286",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/286/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/286/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/286/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/286",
        "id": 4372982369,
        "node_id": "PR_kwDOSNUxQM7X04la",
        "number": 286,
        "title": "docs(quality): stage markdownlint rollout plan",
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
        "created_at": "2026-05-03T21:04:46Z",
        "updated_at": "2026-05-03T21:43:34Z",
        "closed_at": "2026-05-03T21:43:32Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/286",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/286",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/286.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/286.patch",
          "merged_at": "2026-05-03T21:43:32Z"
        },
        "body": "## Summary\n\n- Closes #252. Adds `.github/workflows/markdownlint.yml` — a non-blocking changed-files markdownlint workflow that pins `markdownlint-cli2@0.22.1`, fails package acquisition normally, and keeps only lint findings advisory with `continue-on-error: true` on the lint step.\n- Creates `docs/markdownlint-rollout.md` with a three-phase promotion plan (advisory → cleanup high-signal rules → promote to blocking).\n- Updates `docs/security-ci.md` posture map: Deferred row replaced with non-blocking advisory note; advisory row added to Implemented table.\n- Updates `docs/ci-automation.md`: adds cross-reference to the rollout plan after the \"Why not markdownlint yet\" section.\n- Registers the new workflow in `tools/automation-registry.yml` (required by the automation-registry check).\n\n## Test plan\n\n- [x] `npm run verify` passes green locally (291 tests, all checks ok).\n- [x] `zizmor 1.24.1 .github/workflows/markdownlint.yml` reports no findings locally.\n- [x] CI passes on this PR (typos, verify, pr-title, gitleaks, actionlint, zizmor, markdownlint, CodeQL).\n- [ ] Manually verify the markdownlint job appears in Actions on a future MD-touching PR and shows advisory findings without blocking merge.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/286/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/286/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    }
  ],
  "reviews": [
    {
      "id": 4216842183,
      "node_id": "PRR_kwDOSNUxQM77V-fH",
      "user": {
        "login": "github-advanced-security[bot]",
        "id": 62310815,
        "node_id": "MDM6Qm90NjIzMTA4MTU=",
        "avatar_url": "https://avatars.githubusercontent.com/in/57789?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/github-advanced-security%5Bbot%5D",
        "html_url": "https://github.com/apps/github-advanced-security",
        "followers_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/followers",
        "following_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/following{/other_user}",
        "gists_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/subscriptions",
        "organizations_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/orgs",
        "repos_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/repos",
        "events_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/events{/privacy}",
        "received_events_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/received_events",
        "type": "Bot",
        "user_view_type": "public",
        "site_admin": false
      },
      "body": "",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/286#pullrequestreview-4216842183",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/286",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/286#pullrequestreview-4216842183"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/286"
        }
      },
      "submitted_at": "2026-05-03T21:05:04Z",
      "commit_id": "5591f71b081a681b527b13731ea8bfda25e642d0"
    },
    {
      "id": 4216844833,
      "node_id": "PRR_kwDOSNUxQM77V_Ih",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `5591f71b08`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/286#pullrequestreview-4216844833",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/286",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/286#pullrequestreview-4216844833"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/286"
        }
      },
      "submitted_at": "2026-05-03T21:07:59Z",
      "commit_id": "5591f71b081a681b527b13731ea8bfda25e642d0"
    },
    {
      "id": 4216860610,
      "node_id": "PRR_kwDOSNUxQM77WC_C",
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
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/286#pullrequestreview-4216860610",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/286",
      "author_association": "OWNER",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/286#pullrequestreview-4216860610"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/286"
        }
      },
      "submitted_at": "2026-05-03T21:26:14Z",
      "commit_id": "434e3366d940f093ba158a1989dc01dca224811d"
    },
    {
      "id": 4216860711,
      "node_id": "PRR_kwDOSNUxQM77WDAn",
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
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/286#pullrequestreview-4216860711",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/286",
      "author_association": "OWNER",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/286#pullrequestreview-4216860711"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/286"
        }
      },
      "submitted_at": "2026-05-03T21:26:22Z",
      "commit_id": "434e3366d940f093ba158a1989dc01dca224811d"
    }
  ],
  "reviewComments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178770919",
      "pull_request_review_id": 4216842183,
      "id": 3178770919,
      "node_id": "PRRC_kwDOSNUxQM69eDHn",
      "diff_hunk": "@@ -0,0 +1,33 @@\n+name: markdownlint\n+\n+on:\n+  pull_request:\n+    paths:\n+      - '**/*.md'\n+\n+permissions:\n+  contents: read\n+\n+concurrency:\n+  group: ${{ github.workflow }}-${{ github.event.pull_request.number || github.ref }}\n+  cancel-in-progress: true\n+\n+jobs:\n+  markdownlint:\n+    name: markdownlint (non-blocking, changed files)\n+    runs-on: ubuntu-latest\n+    steps:\n+      - name: Checkout\n+        uses: actions/checkout@de0fac2e4500dabe0009e67214ff5f5447ce83dd # v6.0.2\n+        with:\n+          persist-credentials: false\n+          fetch-depth: 0\n+\n+      - name: Run markdownlint on changed files\n+        run: |\n+          CHANGED=$(git diff --name-only --diff-filter=ACMR origin/${{ github.base_ref }}...HEAD -- '*.md' '**/*.md' | xargs)",
      "path": ".github/workflows/markdownlint.yml",
      "commit_id": "5591f71b081a681b527b13731ea8bfda25e642d0",
      "original_commit_id": "5591f71b081a681b527b13731ea8bfda25e642d0",
      "user": {
        "login": "github-advanced-security[bot]",
        "id": 62310815,
        "node_id": "MDM6Qm90NjIzMTA4MTU=",
        "avatar_url": "https://avatars.githubusercontent.com/in/57789?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/github-advanced-security%5Bbot%5D",
        "html_url": "https://github.com/apps/github-advanced-security",
        "followers_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/followers",
        "following_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/following{/other_user}",
        "gists_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/subscriptions",
        "organizations_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/orgs",
        "repos_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/repos",
        "events_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/events{/privacy}",
        "received_events_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/received_events",
        "type": "Bot",
        "user_view_type": "public",
        "site_admin": false
      },
      "body": "## zizmor / \n\ncode injection via template expansion\n\n[Show more details](https://github.com/Luis85/agentic-workflow/security/code-scanning/44)",
      "created_at": "2026-05-03T21:05:04Z",
      "updated_at": "2026-05-03T21:05:04Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/286#discussion_r3178770919",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/286",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178770919"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/286#discussion_r3178770919"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/286"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178770919/reactions",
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
      "original_line": 28,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 28,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178774551",
      "pull_request_review_id": 4216844833,
      "id": 3178774551,
      "node_id": "PRRC_kwDOSNUxQM69eEAX",
      "diff_hunk": "@@ -0,0 +1,33 @@\n+name: markdownlint\n+\n+on:\n+  pull_request:\n+    paths:\n+      - '**/*.md'\n+\n+permissions:\n+  contents: read\n+\n+concurrency:\n+  group: ${{ github.workflow }}-${{ github.event.pull_request.number || github.ref }}\n+  cancel-in-progress: true\n+\n+jobs:\n+  markdownlint:\n+    name: markdownlint (non-blocking, changed files)\n+    runs-on: ubuntu-latest\n+    steps:\n+      - name: Checkout\n+        uses: actions/checkout@de0fac2e4500dabe0009e67214ff5f5447ce83dd # v6.0.2\n+        with:\n+          persist-credentials: false\n+          fetch-depth: 0\n+\n+      - name: Run markdownlint on changed files\n+        run: |\n+          CHANGED=$(git diff --name-only --diff-filter=ACMR origin/${{ github.base_ref }}...HEAD -- '*.md' '**/*.md' | xargs)\n+          if [ -n \"$CHANGED\" ]; then\n+            npx --yes markdownlint-cli2 $CHANGED || true",
      "path": ".github/workflows/markdownlint.yml",
      "commit_id": "5591f71b081a681b527b13731ea8bfda25e642d0",
      "original_commit_id": "5591f71b081a681b527b13731ea8bfda25e642d0",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Pin markdownlint-cli2 to an immutable version**\n\nThe workflow currently runs `npx --yes markdownlint-cli2` without a version pin, so every PR executes whatever release is latest at that moment. That makes results non-reproducible and introduces avoidable supply-chain risk in CI. Because the same command is followed by `|| true`, upstream breakages (or install/runtime failures) are also reported as success, which can silently eliminate lint signal. Pin an exact version (or install from a locked dependency) and only suppress rule violations, not tool acquisition failures.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-03T21:07:59Z",
      "updated_at": "2026-05-03T21:07:59Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/286#discussion_r3178774551",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/286",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178774551"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/286#discussion_r3178774551"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/286"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178774551/reactions",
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
      "original_line": 30,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 30,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178795134",
      "pull_request_review_id": 4216860610,
      "id": 3178795134,
      "node_id": "PRRC_kwDOSNUxQM69eJB-",
      "diff_hunk": "@@ -0,0 +1,33 @@\n+name: markdownlint\n+\n+on:\n+  pull_request:\n+    paths:\n+      - '**/*.md'\n+\n+permissions:\n+  contents: read\n+\n+concurrency:\n+  group: ${{ github.workflow }}-${{ github.event.pull_request.number || github.ref }}\n+  cancel-in-progress: true\n+\n+jobs:\n+  markdownlint:\n+    name: markdownlint (non-blocking, changed files)\n+    runs-on: ubuntu-latest\n+    steps:\n+      - name: Checkout\n+        uses: actions/checkout@de0fac2e4500dabe0009e67214ff5f5447ce83dd # v6.0.2\n+        with:\n+          persist-credentials: false\n+          fetch-depth: 0\n+\n+      - name: Run markdownlint on changed files\n+        run: |\n+          CHANGED=$(git diff --name-only --diff-filter=ACMR origin/${{ github.base_ref }}...HEAD -- '*.md' '**/*.md' | xargs)",
      "path": ".github/workflows/markdownlint.yml",
      "commit_id": "5591f71b081a681b527b13731ea8bfda25e642d0",
      "original_commit_id": "5591f71b081a681b527b13731ea8bfda25e642d0",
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
      "body": "Addressed in 434e336. The workflow now passes `github.base_ref` through an environment variable and quotes it in the shell command, removing direct template expansion from the `run:` block. Verification: `npm run verify` passed locally; `zizmor 1.24.1 .github/workflows/markdownlint.yml` reports no findings.",
      "created_at": "2026-05-03T21:26:14Z",
      "updated_at": "2026-05-03T21:26:14Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/286#discussion_r3178795134",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/286",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178795134"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/286#discussion_r3178795134"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/286"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178795134/reactions",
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
      "original_line": 28,
      "side": "RIGHT",
      "in_reply_to_id": 3178770919,
      "author_association": "OWNER",
      "original_position": 28,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178795265",
      "pull_request_review_id": 4216860711,
      "id": 3178795265,
      "node_id": "PRRC_kwDOSNUxQM69eJEB",
      "diff_hunk": "@@ -0,0 +1,33 @@\n+name: markdownlint\n+\n+on:\n+  pull_request:\n+    paths:\n+      - '**/*.md'\n+\n+permissions:\n+  contents: read\n+\n+concurrency:\n+  group: ${{ github.workflow }}-${{ github.event.pull_request.number || github.ref }}\n+  cancel-in-progress: true\n+\n+jobs:\n+  markdownlint:\n+    name: markdownlint (non-blocking, changed files)\n+    runs-on: ubuntu-latest\n+    steps:\n+      - name: Checkout\n+        uses: actions/checkout@de0fac2e4500dabe0009e67214ff5f5447ce83dd # v6.0.2\n+        with:\n+          persist-credentials: false\n+          fetch-depth: 0\n+\n+      - name: Run markdownlint on changed files\n+        run: |\n+          CHANGED=$(git diff --name-only --diff-filter=ACMR origin/${{ github.base_ref }}...HEAD -- '*.md' '**/*.md' | xargs)\n+          if [ -n \"$CHANGED\" ]; then\n+            npx --yes markdownlint-cli2 $CHANGED || true",
      "path": ".github/workflows/markdownlint.yml",
      "commit_id": "5591f71b081a681b527b13731ea8bfda25e642d0",
      "original_commit_id": "5591f71b081a681b527b13731ea8bfda25e642d0",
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
      "body": "Addressed in 434e336. `markdownlint-cli2` is pinned to `0.22.1` and installed in its own step, so package acquisition failures fail the job instead of being hidden by advisory lint handling. Only the final lint-result step remains `continue-on-error: true`. Verification: `npm run verify` passed locally; `zizmor 1.24.1 .github/workflows/markdownlint.yml` reports no findings.",
      "created_at": "2026-05-03T21:26:22Z",
      "updated_at": "2026-05-03T21:26:22Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/286#discussion_r3178795265",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/286",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178795265"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/286#discussion_r3178795265"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/286"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178795265/reactions",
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
      "original_line": 30,
      "side": "RIGHT",
      "in_reply_to_id": 3178774551,
      "author_association": "OWNER",
      "original_position": 30,
      "position": 1,
      "subject_type": "line"
    }
  ]
}
```

</details>
