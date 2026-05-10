---
number: 350
kind: pull-request
type: pull-request
type_locked: false
title: "fix(plugins): ship plugin registry in package"
aliases:
  - "fix(plugins): ship plugin registry in package"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/350
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-07T20:46:36Z
updated_at: 2026-05-08T09:26:34Z
closed_at: 2026-05-08T09:26:31Z
comments_count: 2
events_count: 7
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-08T09:26:31Z
merge_commit_sha: df232de6e8afb3b67e15637c4bb59c03d4cc149c
base_ref: develop
head_ref: fix/issue-317-plugin-contract
review_count: 4
review_comments_count: 4
commit_count: 5
changed_files: 5
additions: 30
deletions: 6
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

# fix(plugins): ship plugin registry in package

Source: https://github.com/Luis85/agentic-workflow/pull/350

## Body

## Summary
- include the plugin registry in the npm package allowlist
- add a release package regression test for ISSUE-317
- align the design plugin MCP contract so product:page is invokable from the schema
- document plugins/ as the ADR-0036 external capability contract in AGENTS.md

## Verification
- npm run test:scripts -- tests/scripts/release-package-contract.test.ts
- npm pack --dry-run --json --ignore-scripts
- npm run verify

Closes #317

## Comments

### Comment 4405244105

- Author: Luis85
- Created: 2026-05-08T09:17:44Z
- Updated: 2026-05-08T09:17:44Z
- URL: https://github.com/Luis85/agentic-workflow/pull/350#issuecomment-4405244105

@codex review

### Comment 4405259091

- Author: chatgpt-codex-connector[bot]
- Created: 2026-05-08T09:20:08Z
- Updated: 2026-05-08T09:20:08Z
- URL: https://github.com/Luis85/agentic-workflow/pull/350#issuecomment-4405259091

Codex Review: Didn't find any major issues. Chef's kiss.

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
    "id": 25299443728,
    "node_id": "HRDE_lADOSNUxQM8AAAABBl9Zwc8AAAAF4_bgEA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25299443728",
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
    "created_at": "2026-05-08T09:26:34Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/350",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/350/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/350/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/350/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/350",
      "id": 4401879489,
      "node_id": "PR_kwDOSNUxQM7ZTYCO",
      "number": 350,
      "title": "fix(plugins): ship plugin registry in package",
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
      "created_at": "2026-05-07T20:46:36Z",
      "updated_at": "2026-05-08T09:26:34Z",
      "closed_at": "2026-05-08T09:26:31Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/350",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/350",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/350.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/350.patch",
        "merged_at": "2026-05-08T09:26:31Z"
      },
      "body": "## Summary\n- include the plugin registry in the npm package allowlist\n- add a release package regression test for ISSUE-317\n- align the design plugin MCP contract so product:page is invokable from the schema\n- document plugins/ as the ADR-0036 external capability contract in AGENTS.md\n\n## Verification\n- npm run test:scripts -- tests/scripts/release-package-contract.test.ts\n- npm pack --dry-run --json --ignore-scripts\n- npm run verify\n\nCloses #317",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/350/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/350/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25299442322,
    "node_id": "CE_lADOSNUxQM8AAAABBl9Zwc8AAAAF4_bakg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25299442322",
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
    "created_at": "2026-05-08T09:26:31Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/350",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/350/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/350/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/350/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/350",
      "id": 4401879489,
      "node_id": "PR_kwDOSNUxQM7ZTYCO",
      "number": 350,
      "title": "fix(plugins): ship plugin registry in package",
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
      "created_at": "2026-05-07T20:46:36Z",
      "updated_at": "2026-05-08T09:26:34Z",
      "closed_at": "2026-05-08T09:26:31Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/350",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/350",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/350.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/350.patch",
        "merged_at": "2026-05-08T09:26:31Z"
      },
      "body": "## Summary\n- include the plugin registry in the npm package allowlist\n- add a release package regression test for ISSUE-317\n- align the design plugin MCP contract so product:page is invokable from the schema\n- document plugins/ as the ADR-0036 external capability contract in AGENTS.md\n\n## Verification\n- npm run test:scripts -- tests/scripts/release-package-contract.test.ts\n- npm pack --dry-run --json --ignore-scripts\n- npm run verify\n\nCloses #317",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/350/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/350/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25299442236,
    "node_id": "ME_lADOSNUxQM8AAAABBl9Zwc8AAAAF4_baPA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25299442236",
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
    "commit_id": "df232de6e8afb3b67e15637c4bb59c03d4cc149c",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/df232de6e8afb3b67e15637c4bb59c03d4cc149c",
    "created_at": "2026-05-08T09:26:31Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/350",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/350/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/350/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/350/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/350",
      "id": 4401879489,
      "node_id": "PR_kwDOSNUxQM7ZTYCO",
      "number": 350,
      "title": "fix(plugins): ship plugin registry in package",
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
      "created_at": "2026-05-07T20:46:36Z",
      "updated_at": "2026-05-08T09:26:34Z",
      "closed_at": "2026-05-08T09:26:31Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/350",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/350",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/350.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/350.patch",
        "merged_at": "2026-05-08T09:26:31Z"
      },
      "body": "## Summary\n- include the plugin registry in the npm package allowlist\n- add a release package regression test for ISSUE-317\n- align the design plugin MCP contract so product:page is invokable from the schema\n- document plugins/ as the ADR-0036 external capability contract in AGENTS.md\n\n## Verification\n- npm run test:scripts -- tests/scripts/release-package-contract.test.ts\n- npm pack --dry-run --json --ignore-scripts\n- npm run verify\n\nCloses #317",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/350/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/350/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25299227051,
    "node_id": "SE_lADOSNUxQM8AAAABBl9Zwc8AAAAF4_ORqw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25299227051",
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
    "created_at": "2026-05-08T09:20:11Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/350",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/350/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/350/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/350/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/350",
      "id": 4401879489,
      "node_id": "PR_kwDOSNUxQM7ZTYCO",
      "number": 350,
      "title": "fix(plugins): ship plugin registry in package",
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
      "created_at": "2026-05-07T20:46:36Z",
      "updated_at": "2026-05-08T09:26:34Z",
      "closed_at": "2026-05-08T09:26:31Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/350",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/350",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/350.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/350.patch",
        "merged_at": "2026-05-08T09:26:31Z"
      },
      "body": "## Summary\n- include the plugin registry in the npm package allowlist\n- add a release package regression test for ISSUE-317\n- align the design plugin MCP contract so product:page is invokable from the schema\n- document plugins/ as the ADR-0036 external capability contract in AGENTS.md\n\n## Verification\n- npm run test:scripts -- tests/scripts/release-package-contract.test.ts\n- npm pack --dry-run --json --ignore-scripts\n- npm run verify\n\nCloses #317",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/350/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/350/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25299227003,
    "node_id": "MEE_lADOSNUxQM8AAAABBl9Zwc8AAAAF4_ORew",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25299227003",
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
    "created_at": "2026-05-08T09:20:11Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/350",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/350/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/350/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/350/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/350",
      "id": 4401879489,
      "node_id": "PR_kwDOSNUxQM7ZTYCO",
      "number": 350,
      "title": "fix(plugins): ship plugin registry in package",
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
      "created_at": "2026-05-07T20:46:36Z",
      "updated_at": "2026-05-08T09:26:34Z",
      "closed_at": "2026-05-08T09:26:31Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/350",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/350",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/350.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/350.patch",
        "merged_at": "2026-05-08T09:26:31Z"
      },
      "body": "## Summary\n- include the plugin registry in the npm package allowlist\n- add a release package regression test for ISSUE-317\n- align the design plugin MCP contract so product:page is invokable from the schema\n- document plugins/ as the ADR-0036 external capability contract in AGENTS.md\n\n## Verification\n- npm run test:scripts -- tests/scripts/release-package-contract.test.ts\n- npm pack --dry-run --json --ignore-scripts\n- npm run verify\n\nCloses #317",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/350/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/350/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25299143403,
    "node_id": "SE_lADOSNUxQM8AAAABBl9Zwc8AAAAF4_JK6w",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25299143403",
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
    "created_at": "2026-05-08T09:17:45Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/350",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/350/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/350/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/350/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/350",
      "id": 4401879489,
      "node_id": "PR_kwDOSNUxQM7ZTYCO",
      "number": 350,
      "title": "fix(plugins): ship plugin registry in package",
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
      "created_at": "2026-05-07T20:46:36Z",
      "updated_at": "2026-05-08T09:26:34Z",
      "closed_at": "2026-05-08T09:26:31Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/350",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/350",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/350.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/350.patch",
        "merged_at": "2026-05-08T09:26:31Z"
      },
      "body": "## Summary\n- include the plugin registry in the npm package allowlist\n- add a release package regression test for ISSUE-317\n- align the design plugin MCP contract so product:page is invokable from the schema\n- document plugins/ as the ADR-0036 external capability contract in AGENTS.md\n\n## Verification\n- npm run test:scripts -- tests/scripts/release-package-contract.test.ts\n- npm pack --dry-run --json --ignore-scripts\n- npm run verify\n\nCloses #317",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/350/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/350/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25299143373,
    "node_id": "MEE_lADOSNUxQM8AAAABBl9Zwc8AAAAF4_JKzQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25299143373",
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
    "created_at": "2026-05-08T09:17:45Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/350",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/350/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/350/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/350/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/350",
      "id": 4401879489,
      "node_id": "PR_kwDOSNUxQM7ZTYCO",
      "number": 350,
      "title": "fix(plugins): ship plugin registry in package",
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
      "created_at": "2026-05-07T20:46:36Z",
      "updated_at": "2026-05-08T09:26:34Z",
      "closed_at": "2026-05-08T09:26:31Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/350",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/350",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/350.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/350.patch",
        "merged_at": "2026-05-08T09:26:31Z"
      },
      "body": "## Summary\n- include the plugin registry in the npm package allowlist\n- add a release package regression test for ISSUE-317\n- align the design plugin MCP contract so product:page is invokable from the schema\n- document plugins/ as the ADR-0036 external capability contract in AGENTS.md\n\n## Verification\n- npm run test:scripts -- tests/scripts/release-package-contract.test.ts\n- npm pack --dry-run --json --ignore-scripts\n- npm run verify\n\nCloses #317",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/350/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/350/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  }
]
```

## Reviews

### Review 4247621444

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: 000d3752231c839f23f4bf9100f077f02902262f
- Submitted: 2026-05-07T20:49:20Z
- URL: https://github.com/Luis85/agentic-workflow/pull/350#pullrequestreview-4247621444


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `000d375223`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4251026428

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: b2a67701d411229e7bda35b0286d956de4e3ac39
- Submitted: 2026-05-08T09:13:40Z
- URL: https://github.com/Luis85/agentic-workflow/pull/350#pullrequestreview-4251026428


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `b2a67701d4`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4251052223

- Author: Luis85
- State: COMMENTED
- Commit: d367b4e56642d609cd1efc17b8c30ae79548b4f5
- Submitted: 2026-05-08T09:17:29Z
- URL: https://github.com/Luis85/agentic-workflow/pull/350#pullrequestreview-4251052223

_No body._

### Review 4251052404

- Author: Luis85
- State: COMMENTED
- Commit: d367b4e56642d609cd1efc17b8c30ae79548b4f5
- Submitted: 2026-05-08T09:17:31Z
- URL: https://github.com/Luis85/agentic-workflow/pull/350#pullrequestreview-4251052404

_No body._

## Review Comments

### Review Comment 3204599255

- Author: chatgpt-codex-connector[bot]
- Path: plugins/design/schema.json
- Line: 53
- Commit: 0d49d6c4564c88c1846d6dfed9b0cdb7d8885628
- Created: 2026-05-07T20:49:20Z
- Updated: 2026-05-07T20:49:20Z
- URL: https://github.com/Luis85/agentic-workflow/pull/350#discussion_r3204599255

```diff
@@ -44,14 +44,14 @@
   "mcp_tools": [
     {
       "name": "run_design_phase",
-      "description": "Execute a named Design Track phase for a given design slug.",
+      "description": "Execute a named Design Track phase or product page capability for a given design slug.",
       "inputSchema": {
         "type": "object",
         "properties": {
           "phase": {
             "type": "string",
-            "enum": ["start", "frame", "sketch", "mock", "handoff"],
-            "description": "The design phase to execute."
+            "enum": ["start", "frame", "sketch", "mock", "handoff", "product:page"],
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Bump plugin version for MCP contract changes**

Increment the design plugin version when changing the MCP input contract here. Adding `"product:page"` to `run_design_phase.inputSchema.properties.phase.enum` changes the externally consumed capability surface, but `version` remains `1.0.0` in both `plugins/design/schema.json` and `plugins/design/manifest.md`. Because the plugin registry is a versioned contract, leaving the version unchanged can cause downstream MCP clients to miss or cache an incompatible schema update.

Useful? React with 👍 / 👎.

### Review Comment 3207640918

- Author: chatgpt-codex-connector[bot]
- Path: tests/scripts/release-package-contract.test.ts
- Line: 348
- Commit: b2a67701d411229e7bda35b0286d956de4e3ac39
- Created: 2026-05-08T09:13:40Z
- Updated: 2026-05-08T09:13:40Z
- URL: https://github.com/Luis85/agentic-workflow/pull/350#discussion_r3207640918

```diff
@@ -332,6 +332,27 @@ test("TEST-GRAPH-008: graph directory is excluded from package files", () => {
   expect(includesGraphDirectory("/graph/graph.json")).toBe(true);
 });
 
+test("ISSUE-317: plugins directory is included in package files", () => {
+  const packageJson = JSON.parse(
+    fs.readFileSync(path.join(repoRoot, "package.json"), "utf8"),
+  ) as { files?: string[] };
+  const includesPluginsDirectory = (entry: string) => {
+    const normalized = entry
+      .replace(/\\/g, "/")
+      .replace(/\/+$/, "")
+      .replace(/^(\.\/)+/, "")
+      .replace(/^\/+/, "");
+    return normalized === "plugins" || normalized.startsWith("plugins/");
+  };
+
+  assert.ok(Array.isArray(packageJson.files));
```

**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Import assert before using it in regression test**

The new ISSUE-317 test calls `assert.ok`/`assert.equal` without importing `assert`, so this test now throws `ReferenceError: assert is not defined` at runtime and fails the script test suite. This is reproducible with `npm run test:scripts -- tests/scripts/release-package-contract.test.ts`; with `test.globals: false` in `vitest.config.ts`, test helpers must be explicitly imported.

Useful? React with 👍 / 👎.

### Review Comment 3207664586

- Author: Luis85
- Path: tests/scripts/release-package-contract.test.ts
- Line: 348
- Commit: b2a67701d411229e7bda35b0286d956de4e3ac39
- Created: 2026-05-08T09:17:29Z
- Updated: 2026-05-08T09:17:29Z
- URL: https://github.com/Luis85/agentic-workflow/pull/350#discussion_r3207664586

```diff
@@ -332,6 +332,27 @@ test("TEST-GRAPH-008: graph directory is excluded from package files", () => {
   expect(includesGraphDirectory("/graph/graph.json")).toBe(true);
 });
 
+test("ISSUE-317: plugins directory is included in package files", () => {
+  const packageJson = JSON.parse(
+    fs.readFileSync(path.join(repoRoot, "package.json"), "utf8"),
+  ) as { files?: string[] };
+  const includesPluginsDirectory = (entry: string) => {
+    const normalized = entry
+      .replace(/\\/g, "/")
+      .replace(/\/+$/, "")
+      .replace(/^(\.\/)+/, "")
+      .replace(/^\/+/, "");
+    return normalized === "plugins" || normalized.startsWith("plugins/");
+  };
+
+  assert.ok(Array.isArray(packageJson.files));
```

Fixed in `d367b4e`. I replaced the unimported `assert` calls with Vitest `expect` assertions and verified with `npm run typecheck:scripts`, `npm run test:scripts -- tests/scripts/release-package-contract.test.ts`, and `npm run verify`.

### Review Comment 3207664750

- Author: Luis85
- Path: plugins/design/schema.json
- Line: 53
- Commit: 0d49d6c4564c88c1846d6dfed9b0cdb7d8885628
- Created: 2026-05-08T09:17:31Z
- Updated: 2026-05-08T09:17:31Z
- URL: https://github.com/Luis85/agentic-workflow/pull/350#discussion_r3207664750

```diff
@@ -44,14 +44,14 @@
   "mcp_tools": [
     {
       "name": "run_design_phase",
-      "description": "Execute a named Design Track phase for a given design slug.",
+      "description": "Execute a named Design Track phase or product page capability for a given design slug.",
       "inputSchema": {
         "type": "object",
         "properties": {
           "phase": {
             "type": "string",
-            "enum": ["start", "frame", "sketch", "mock", "handoff"],
-            "description": "The design phase to execute."
+            "enum": ["start", "frame", "sketch", "mock", "handoff", "product:page"],
```

Fixed in `d367b4e`. I bumped the design plugin contract version in both `plugins/design/schema.json` and `plugins/design/manifest.md`, and verified with `npm run verify`.

## Raw API Payload

<details>
<summary>JSON snapshot</summary>

```json
{
  "type": "pull_request",
  "item": {
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/350",
    "id": 3645735054,
    "node_id": "PR_kwDOSNUxQM7ZTYCO",
    "html_url": "https://github.com/Luis85/agentic-workflow/pull/350",
    "diff_url": "https://github.com/Luis85/agentic-workflow/pull/350.diff",
    "patch_url": "https://github.com/Luis85/agentic-workflow/pull/350.patch",
    "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/350",
    "number": 350,
    "state": "closed",
    "locked": false,
    "title": "fix(plugins): ship plugin registry in package",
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
    "body": "## Summary\n- include the plugin registry in the npm package allowlist\n- add a release package regression test for ISSUE-317\n- align the design plugin MCP contract so product:page is invokable from the schema\n- document plugins/ as the ADR-0036 external capability contract in AGENTS.md\n\n## Verification\n- npm run test:scripts -- tests/scripts/release-package-contract.test.ts\n- npm pack --dry-run --json --ignore-scripts\n- npm run verify\n\nCloses #317",
    "created_at": "2026-05-07T20:46:36Z",
    "updated_at": "2026-05-08T09:26:34Z",
    "closed_at": "2026-05-08T09:26:31Z",
    "merged_at": "2026-05-08T09:26:31Z",
    "merge_commit_sha": "df232de6e8afb3b67e15637c4bb59c03d4cc149c",
    "assignees": [],
    "requested_reviewers": [],
    "requested_teams": [],
    "labels": [],
    "milestone": null,
    "draft": false,
    "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/350/commits",
    "review_comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/350/comments",
    "review_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/350/comments",
    "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/0d49d6c4564c88c1846d6dfed9b0cdb7d8885628",
    "head": {
      "label": "Luis85:fix/issue-317-plugin-contract",
      "ref": "fix/issue-317-plugin-contract",
      "sha": "0d49d6c4564c88c1846d6dfed9b0cdb7d8885628",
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
      "sha": "09885d3e26967a2a20f3cc158cc7ffc0ba45a047",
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
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/350"
      },
      "html": {
        "href": "https://github.com/Luis85/agentic-workflow/pull/350"
      },
      "issue": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/350"
      },
      "comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/350/comments"
      },
      "review_comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/350/comments"
      },
      "review_comment": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}"
      },
      "commits": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/350/commits"
      },
      "statuses": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/0d49d6c4564c88c1846d6dfed9b0cdb7d8885628"
      }
    },
    "author_association": "OWNER",
    "auto_merge": null,
    "assignee": null,
    "active_lock_reason": null,
    "commits": 5,
    "changed_files": 5,
    "additions": 30,
    "deletions": 6
  },
  "comments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4405244105",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/350#issuecomment-4405244105",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/350",
      "id": 4405244105,
      "node_id": "IC_kwDOSNUxQM8AAAABBpKwyQ",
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
      "created_at": "2026-05-08T09:17:44Z",
      "updated_at": "2026-05-08T09:17:44Z",
      "body": "@codex review",
      "author_association": "OWNER",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4405244105/reactions",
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
      "performed_via_github_app": null
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4405259091",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/350#issuecomment-4405259091",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/350",
      "id": 4405259091,
      "node_id": "IC_kwDOSNUxQM8AAAABBpLrUw",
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
      "created_at": "2026-05-08T09:20:08Z",
      "updated_at": "2026-05-08T09:20:08Z",
      "body": "Codex Review: Didn't find any major issues. Chef's kiss.\n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "author_association": "NONE",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4405259091/reactions",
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
      "id": 25299443728,
      "node_id": "HRDE_lADOSNUxQM8AAAABBl9Zwc8AAAAF4_bgEA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25299443728",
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
      "created_at": "2026-05-08T09:26:34Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/350",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/350/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/350/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/350/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/350",
        "id": 4401879489,
        "node_id": "PR_kwDOSNUxQM7ZTYCO",
        "number": 350,
        "title": "fix(plugins): ship plugin registry in package",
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
        "created_at": "2026-05-07T20:46:36Z",
        "updated_at": "2026-05-08T09:26:34Z",
        "closed_at": "2026-05-08T09:26:31Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/350",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/350",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/350.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/350.patch",
          "merged_at": "2026-05-08T09:26:31Z"
        },
        "body": "## Summary\n- include the plugin registry in the npm package allowlist\n- add a release package regression test for ISSUE-317\n- align the design plugin MCP contract so product:page is invokable from the schema\n- document plugins/ as the ADR-0036 external capability contract in AGENTS.md\n\n## Verification\n- npm run test:scripts -- tests/scripts/release-package-contract.test.ts\n- npm pack --dry-run --json --ignore-scripts\n- npm run verify\n\nCloses #317",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/350/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/350/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25299442322,
      "node_id": "CE_lADOSNUxQM8AAAABBl9Zwc8AAAAF4_bakg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25299442322",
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
      "created_at": "2026-05-08T09:26:31Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/350",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/350/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/350/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/350/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/350",
        "id": 4401879489,
        "node_id": "PR_kwDOSNUxQM7ZTYCO",
        "number": 350,
        "title": "fix(plugins): ship plugin registry in package",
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
        "created_at": "2026-05-07T20:46:36Z",
        "updated_at": "2026-05-08T09:26:34Z",
        "closed_at": "2026-05-08T09:26:31Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/350",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/350",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/350.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/350.patch",
          "merged_at": "2026-05-08T09:26:31Z"
        },
        "body": "## Summary\n- include the plugin registry in the npm package allowlist\n- add a release package regression test for ISSUE-317\n- align the design plugin MCP contract so product:page is invokable from the schema\n- document plugins/ as the ADR-0036 external capability contract in AGENTS.md\n\n## Verification\n- npm run test:scripts -- tests/scripts/release-package-contract.test.ts\n- npm pack --dry-run --json --ignore-scripts\n- npm run verify\n\nCloses #317",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/350/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/350/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25299442236,
      "node_id": "ME_lADOSNUxQM8AAAABBl9Zwc8AAAAF4_baPA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25299442236",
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
      "commit_id": "df232de6e8afb3b67e15637c4bb59c03d4cc149c",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/df232de6e8afb3b67e15637c4bb59c03d4cc149c",
      "created_at": "2026-05-08T09:26:31Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/350",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/350/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/350/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/350/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/350",
        "id": 4401879489,
        "node_id": "PR_kwDOSNUxQM7ZTYCO",
        "number": 350,
        "title": "fix(plugins): ship plugin registry in package",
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
        "created_at": "2026-05-07T20:46:36Z",
        "updated_at": "2026-05-08T09:26:34Z",
        "closed_at": "2026-05-08T09:26:31Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/350",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/350",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/350.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/350.patch",
          "merged_at": "2026-05-08T09:26:31Z"
        },
        "body": "## Summary\n- include the plugin registry in the npm package allowlist\n- add a release package regression test for ISSUE-317\n- align the design plugin MCP contract so product:page is invokable from the schema\n- document plugins/ as the ADR-0036 external capability contract in AGENTS.md\n\n## Verification\n- npm run test:scripts -- tests/scripts/release-package-contract.test.ts\n- npm pack --dry-run --json --ignore-scripts\n- npm run verify\n\nCloses #317",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/350/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/350/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25299227051,
      "node_id": "SE_lADOSNUxQM8AAAABBl9Zwc8AAAAF4_ORqw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25299227051",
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
      "created_at": "2026-05-08T09:20:11Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/350",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/350/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/350/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/350/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/350",
        "id": 4401879489,
        "node_id": "PR_kwDOSNUxQM7ZTYCO",
        "number": 350,
        "title": "fix(plugins): ship plugin registry in package",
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
        "created_at": "2026-05-07T20:46:36Z",
        "updated_at": "2026-05-08T09:26:34Z",
        "closed_at": "2026-05-08T09:26:31Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/350",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/350",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/350.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/350.patch",
          "merged_at": "2026-05-08T09:26:31Z"
        },
        "body": "## Summary\n- include the plugin registry in the npm package allowlist\n- add a release package regression test for ISSUE-317\n- align the design plugin MCP contract so product:page is invokable from the schema\n- document plugins/ as the ADR-0036 external capability contract in AGENTS.md\n\n## Verification\n- npm run test:scripts -- tests/scripts/release-package-contract.test.ts\n- npm pack --dry-run --json --ignore-scripts\n- npm run verify\n\nCloses #317",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/350/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/350/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25299227003,
      "node_id": "MEE_lADOSNUxQM8AAAABBl9Zwc8AAAAF4_ORew",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25299227003",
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
      "created_at": "2026-05-08T09:20:11Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/350",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/350/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/350/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/350/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/350",
        "id": 4401879489,
        "node_id": "PR_kwDOSNUxQM7ZTYCO",
        "number": 350,
        "title": "fix(plugins): ship plugin registry in package",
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
        "created_at": "2026-05-07T20:46:36Z",
        "updated_at": "2026-05-08T09:26:34Z",
        "closed_at": "2026-05-08T09:26:31Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/350",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/350",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/350.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/350.patch",
          "merged_at": "2026-05-08T09:26:31Z"
        },
        "body": "## Summary\n- include the plugin registry in the npm package allowlist\n- add a release package regression test for ISSUE-317\n- align the design plugin MCP contract so product:page is invokable from the schema\n- document plugins/ as the ADR-0036 external capability contract in AGENTS.md\n\n## Verification\n- npm run test:scripts -- tests/scripts/release-package-contract.test.ts\n- npm pack --dry-run --json --ignore-scripts\n- npm run verify\n\nCloses #317",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/350/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/350/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25299143403,
      "node_id": "SE_lADOSNUxQM8AAAABBl9Zwc8AAAAF4_JK6w",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25299143403",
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
      "created_at": "2026-05-08T09:17:45Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/350",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/350/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/350/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/350/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/350",
        "id": 4401879489,
        "node_id": "PR_kwDOSNUxQM7ZTYCO",
        "number": 350,
        "title": "fix(plugins): ship plugin registry in package",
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
        "created_at": "2026-05-07T20:46:36Z",
        "updated_at": "2026-05-08T09:26:34Z",
        "closed_at": "2026-05-08T09:26:31Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/350",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/350",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/350.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/350.patch",
          "merged_at": "2026-05-08T09:26:31Z"
        },
        "body": "## Summary\n- include the plugin registry in the npm package allowlist\n- add a release package regression test for ISSUE-317\n- align the design plugin MCP contract so product:page is invokable from the schema\n- document plugins/ as the ADR-0036 external capability contract in AGENTS.md\n\n## Verification\n- npm run test:scripts -- tests/scripts/release-package-contract.test.ts\n- npm pack --dry-run --json --ignore-scripts\n- npm run verify\n\nCloses #317",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/350/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/350/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25299143373,
      "node_id": "MEE_lADOSNUxQM8AAAABBl9Zwc8AAAAF4_JKzQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25299143373",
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
      "created_at": "2026-05-08T09:17:45Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/350",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/350/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/350/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/350/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/350",
        "id": 4401879489,
        "node_id": "PR_kwDOSNUxQM7ZTYCO",
        "number": 350,
        "title": "fix(plugins): ship plugin registry in package",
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
        "created_at": "2026-05-07T20:46:36Z",
        "updated_at": "2026-05-08T09:26:34Z",
        "closed_at": "2026-05-08T09:26:31Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/350",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/350",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/350.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/350.patch",
          "merged_at": "2026-05-08T09:26:31Z"
        },
        "body": "## Summary\n- include the plugin registry in the npm package allowlist\n- add a release package regression test for ISSUE-317\n- align the design plugin MCP contract so product:page is invokable from the schema\n- document plugins/ as the ADR-0036 external capability contract in AGENTS.md\n\n## Verification\n- npm run test:scripts -- tests/scripts/release-package-contract.test.ts\n- npm pack --dry-run --json --ignore-scripts\n- npm run verify\n\nCloses #317",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/350/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/350/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    }
  ],
  "reviews": [
    {
      "id": 4247621444,
      "node_id": "PRR_kwDOSNUxQM79LY9E",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `000d375223`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/350#pullrequestreview-4247621444",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/350",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/350#pullrequestreview-4247621444"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/350"
        }
      },
      "submitted_at": "2026-05-07T20:49:20Z",
      "commit_id": "000d3752231c839f23f4bf9100f077f02902262f"
    },
    {
      "id": 4251026428,
      "node_id": "PRR_kwDOSNUxQM79YYP8",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `b2a67701d4`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/350#pullrequestreview-4251026428",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/350",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/350#pullrequestreview-4251026428"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/350"
        }
      },
      "submitted_at": "2026-05-08T09:13:40Z",
      "commit_id": "b2a67701d411229e7bda35b0286d956de4e3ac39"
    },
    {
      "id": 4251052223,
      "node_id": "PRR_kwDOSNUxQM79Yei_",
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
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/350#pullrequestreview-4251052223",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/350",
      "author_association": "OWNER",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/350#pullrequestreview-4251052223"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/350"
        }
      },
      "submitted_at": "2026-05-08T09:17:29Z",
      "commit_id": "d367b4e56642d609cd1efc17b8c30ae79548b4f5"
    },
    {
      "id": 4251052404,
      "node_id": "PRR_kwDOSNUxQM79Yel0",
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
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/350#pullrequestreview-4251052404",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/350",
      "author_association": "OWNER",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/350#pullrequestreview-4251052404"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/350"
        }
      },
      "submitted_at": "2026-05-08T09:17:31Z",
      "commit_id": "d367b4e56642d609cd1efc17b8c30ae79548b4f5"
    }
  ],
  "reviewComments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3204599255",
      "pull_request_review_id": 4247621444,
      "id": 3204599255,
      "node_id": "PRRC_kwDOSNUxQM6_Ak3X",
      "diff_hunk": "@@ -44,14 +44,14 @@\n   \"mcp_tools\": [\n     {\n       \"name\": \"run_design_phase\",\n-      \"description\": \"Execute a named Design Track phase for a given design slug.\",\n+      \"description\": \"Execute a named Design Track phase or product page capability for a given design slug.\",\n       \"inputSchema\": {\n         \"type\": \"object\",\n         \"properties\": {\n           \"phase\": {\n             \"type\": \"string\",\n-            \"enum\": [\"start\", \"frame\", \"sketch\", \"mock\", \"handoff\"],\n-            \"description\": \"The design phase to execute.\"\n+            \"enum\": [\"start\", \"frame\", \"sketch\", \"mock\", \"handoff\", \"product:page\"],",
      "path": "plugins/design/schema.json",
      "commit_id": "0d49d6c4564c88c1846d6dfed9b0cdb7d8885628",
      "original_commit_id": "000d3752231c839f23f4bf9100f077f02902262f",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Bump plugin version for MCP contract changes**\n\nIncrement the design plugin version when changing the MCP input contract here. Adding `\"product:page\"` to `run_design_phase.inputSchema.properties.phase.enum` changes the externally consumed capability surface, but `version` remains `1.0.0` in both `plugins/design/schema.json` and `plugins/design/manifest.md`. Because the plugin registry is a versioned contract, leaving the version unchanged can cause downstream MCP clients to miss or cache an incompatible schema update.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-07T20:49:20Z",
      "updated_at": "2026-05-07T20:49:20Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/350#discussion_r3204599255",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/350",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3204599255"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/350#discussion_r3204599255"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/350"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3204599255/reactions",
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
      "line": 53,
      "original_line": 53,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 13,
      "position": 21,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3207640918",
      "pull_request_review_id": 4251026428,
      "id": 3207640918,
      "node_id": "PRRC_kwDOSNUxQM6_MLdW",
      "diff_hunk": "@@ -332,6 +332,27 @@ test(\"TEST-GRAPH-008: graph directory is excluded from package files\", () => {\n   expect(includesGraphDirectory(\"/graph/graph.json\")).toBe(true);\n });\n \n+test(\"ISSUE-317: plugins directory is included in package files\", () => {\n+  const packageJson = JSON.parse(\n+    fs.readFileSync(path.join(repoRoot, \"package.json\"), \"utf8\"),\n+  ) as { files?: string[] };\n+  const includesPluginsDirectory = (entry: string) => {\n+    const normalized = entry\n+      .replace(/\\\\/g, \"/\")\n+      .replace(/\\/+$/, \"\")\n+      .replace(/^(\\.\\/)+/, \"\")\n+      .replace(/^\\/+/, \"\");\n+    return normalized === \"plugins\" || normalized.startsWith(\"plugins/\");\n+  };\n+\n+  assert.ok(Array.isArray(packageJson.files));",
      "path": "tests/scripts/release-package-contract.test.ts",
      "commit_id": "b2a67701d411229e7bda35b0286d956de4e3ac39",
      "original_commit_id": "b2a67701d411229e7bda35b0286d956de4e3ac39",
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
      "body": "**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Import assert before using it in regression test**\n\nThe new ISSUE-317 test calls `assert.ok`/`assert.equal` without importing `assert`, so this test now throws `ReferenceError: assert is not defined` at runtime and fails the script test suite. This is reproducible with `npm run test:scripts -- tests/scripts/release-package-contract.test.ts`; with `test.globals: false` in `vitest.config.ts`, test helpers must be explicitly imported.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-08T09:13:40Z",
      "updated_at": "2026-05-08T09:13:40Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/350#discussion_r3207640918",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/350",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3207640918"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/350#discussion_r3207640918"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/350"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3207640918/reactions",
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
      "original_line": 348,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 17,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3207664586",
      "pull_request_review_id": 4251052223,
      "id": 3207664586,
      "node_id": "PRRC_kwDOSNUxQM6_MRPK",
      "diff_hunk": "@@ -332,6 +332,27 @@ test(\"TEST-GRAPH-008: graph directory is excluded from package files\", () => {\n   expect(includesGraphDirectory(\"/graph/graph.json\")).toBe(true);\n });\n \n+test(\"ISSUE-317: plugins directory is included in package files\", () => {\n+  const packageJson = JSON.parse(\n+    fs.readFileSync(path.join(repoRoot, \"package.json\"), \"utf8\"),\n+  ) as { files?: string[] };\n+  const includesPluginsDirectory = (entry: string) => {\n+    const normalized = entry\n+      .replace(/\\\\/g, \"/\")\n+      .replace(/\\/+$/, \"\")\n+      .replace(/^(\\.\\/)+/, \"\")\n+      .replace(/^\\/+/, \"\");\n+    return normalized === \"plugins\" || normalized.startsWith(\"plugins/\");\n+  };\n+\n+  assert.ok(Array.isArray(packageJson.files));",
      "path": "tests/scripts/release-package-contract.test.ts",
      "commit_id": "b2a67701d411229e7bda35b0286d956de4e3ac39",
      "original_commit_id": "b2a67701d411229e7bda35b0286d956de4e3ac39",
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
      "body": "Fixed in `d367b4e`. I replaced the unimported `assert` calls with Vitest `expect` assertions and verified with `npm run typecheck:scripts`, `npm run test:scripts -- tests/scripts/release-package-contract.test.ts`, and `npm run verify`.",
      "created_at": "2026-05-08T09:17:29Z",
      "updated_at": "2026-05-08T09:17:29Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/350#discussion_r3207664586",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/350",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3207664586"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/350#discussion_r3207664586"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/350"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3207664586/reactions",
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
      "original_line": 348,
      "side": "RIGHT",
      "in_reply_to_id": 3207640918,
      "author_association": "OWNER",
      "original_position": 17,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3207664750",
      "pull_request_review_id": 4251052404,
      "id": 3207664750,
      "node_id": "PRRC_kwDOSNUxQM6_MRRu",
      "diff_hunk": "@@ -44,14 +44,14 @@\n   \"mcp_tools\": [\n     {\n       \"name\": \"run_design_phase\",\n-      \"description\": \"Execute a named Design Track phase for a given design slug.\",\n+      \"description\": \"Execute a named Design Track phase or product page capability for a given design slug.\",\n       \"inputSchema\": {\n         \"type\": \"object\",\n         \"properties\": {\n           \"phase\": {\n             \"type\": \"string\",\n-            \"enum\": [\"start\", \"frame\", \"sketch\", \"mock\", \"handoff\"],\n-            \"description\": \"The design phase to execute.\"\n+            \"enum\": [\"start\", \"frame\", \"sketch\", \"mock\", \"handoff\", \"product:page\"],",
      "path": "plugins/design/schema.json",
      "commit_id": "0d49d6c4564c88c1846d6dfed9b0cdb7d8885628",
      "original_commit_id": "000d3752231c839f23f4bf9100f077f02902262f",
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
      "body": "Fixed in `d367b4e`. I bumped the design plugin contract version in both `plugins/design/schema.json` and `plugins/design/manifest.md`, and verified with `npm run verify`.",
      "created_at": "2026-05-08T09:17:31Z",
      "updated_at": "2026-05-08T09:17:31Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/350#discussion_r3207664750",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/350",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3207664750"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/350#discussion_r3207664750"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/350"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3207664750/reactions",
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
      "line": 53,
      "original_line": 53,
      "side": "RIGHT",
      "in_reply_to_id": 3204599255,
      "author_association": "OWNER",
      "original_position": 13,
      "position": 21,
      "subject_type": "line"
    }
  ]
}
```

</details>
