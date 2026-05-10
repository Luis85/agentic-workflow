---
number: 129
kind: pull-request
type: pull-request
type_locked: false
title: "docs(release): add release readiness guide"
aliases:
  - "docs(release): add release readiness guide"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/129
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-01T11:56:31Z
updated_at: 2026-05-01T11:59:52Z
closed_at: 2026-05-01T11:59:51Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-01T11:59:51Z
merge_commit_sha: f1859e1764ff9cdcce75d461c3f4ffc800c90683
base_ref: main
head_ref: docs/release-readiness-guide
review_count: 0
review_comments_count: 0
commit_count: 2
changed_files: 16
additions: 260
deletions: 27
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

# docs(release): add release readiness guide

Source: https://github.com/Luis85/agentic-workflow/pull/129

## Body

## Summary
- Add a Stage 10 release readiness guide reference and reusable template for product perspectives, stakeholder requirements, conditions, and go/no-go records.
- Wire the guide into `/spec:release`, the `release-manager` prompt, orchestrate phase notes, release notes template, quality gate docs, sink catalog, docs hub, README, how-to index, and product page.
- Add a how-to recipe for preparing release readiness before explicit production authorization.

## Verification
- `npm run verify:changed`
- `npm run verify`

## Linked artifact
- Template/workflow improvement requested by the user: release readiness guidance for bringing an increment to production.

## Known limitations
- This adds a manual/lazy guide artifact, not a new command or deterministic readiness checker.
- No production release actions were performed.

## Comments
_No comments._

## Issue Events

```json
[
  {
    "id": 25069211114,
    "node_id": "HRDE_lADOSNUxQM8AAAABBCEp288AAAAF1j3N6g",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25069211114",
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
    "created_at": "2026-05-01T11:59:52Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/129",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/129/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/129/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/129/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/129",
      "id": 4364249563,
      "node_id": "PR_kwDOSNUxQM7XaSoR",
      "number": 129,
      "title": "docs(release): add release readiness guide",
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
      "created_at": "2026-05-01T11:56:31Z",
      "updated_at": "2026-05-01T11:59:52Z",
      "closed_at": "2026-05-01T11:59:51Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/129",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/129",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/129.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/129.patch",
        "merged_at": "2026-05-01T11:59:51Z"
      },
      "body": "## Summary\n- Add a Stage 10 release readiness guide reference and reusable template for product perspectives, stakeholder requirements, conditions, and go/no-go records.\n- Wire the guide into `/spec:release`, the `release-manager` prompt, orchestrate phase notes, release notes template, quality gate docs, sink catalog, docs hub, README, how-to index, and product page.\n- Add a how-to recipe for preparing release readiness before explicit production authorization.\n\n## Verification\n- `npm run verify:changed`\n- `npm run verify`\n\n## Linked artifact\n- Template/workflow improvement requested by the user: release readiness guidance for bringing an increment to production.\n\n## Known limitations\n- This adds a manual/lazy guide artifact, not a new command or deterministic readiness checker.\n- No production release actions were performed.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/129/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/129/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25069210668,
    "node_id": "CE_lADOSNUxQM8AAAABBCEp288AAAAF1j3MLA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25069210668",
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
    "created_at": "2026-05-01T11:59:51Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/129",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/129/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/129/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/129/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/129",
      "id": 4364249563,
      "node_id": "PR_kwDOSNUxQM7XaSoR",
      "number": 129,
      "title": "docs(release): add release readiness guide",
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
      "created_at": "2026-05-01T11:56:31Z",
      "updated_at": "2026-05-01T11:59:52Z",
      "closed_at": "2026-05-01T11:59:51Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/129",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/129",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/129.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/129.patch",
        "merged_at": "2026-05-01T11:59:51Z"
      },
      "body": "## Summary\n- Add a Stage 10 release readiness guide reference and reusable template for product perspectives, stakeholder requirements, conditions, and go/no-go records.\n- Wire the guide into `/spec:release`, the `release-manager` prompt, orchestrate phase notes, release notes template, quality gate docs, sink catalog, docs hub, README, how-to index, and product page.\n- Add a how-to recipe for preparing release readiness before explicit production authorization.\n\n## Verification\n- `npm run verify:changed`\n- `npm run verify`\n\n## Linked artifact\n- Template/workflow improvement requested by the user: release readiness guidance for bringing an increment to production.\n\n## Known limitations\n- This adds a manual/lazy guide artifact, not a new command or deterministic readiness checker.\n- No production release actions were performed.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/129/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/129/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25069210647,
    "node_id": "ME_lADOSNUxQM8AAAABBCEp288AAAAF1j3MFw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25069210647",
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
    "commit_id": "f1859e1764ff9cdcce75d461c3f4ffc800c90683",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/f1859e1764ff9cdcce75d461c3f4ffc800c90683",
    "created_at": "2026-05-01T11:59:51Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/129",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/129/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/129/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/129/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/129",
      "id": 4364249563,
      "node_id": "PR_kwDOSNUxQM7XaSoR",
      "number": 129,
      "title": "docs(release): add release readiness guide",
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
      "created_at": "2026-05-01T11:56:31Z",
      "updated_at": "2026-05-01T11:59:52Z",
      "closed_at": "2026-05-01T11:59:51Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/129",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/129",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/129.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/129.patch",
        "merged_at": "2026-05-01T11:59:51Z"
      },
      "body": "## Summary\n- Add a Stage 10 release readiness guide reference and reusable template for product perspectives, stakeholder requirements, conditions, and go/no-go records.\n- Wire the guide into `/spec:release`, the `release-manager` prompt, orchestrate phase notes, release notes template, quality gate docs, sink catalog, docs hub, README, how-to index, and product page.\n- Add a how-to recipe for preparing release readiness before explicit production authorization.\n\n## Verification\n- `npm run verify:changed`\n- `npm run verify`\n\n## Linked artifact\n- Template/workflow improvement requested by the user: release readiness guidance for bringing an increment to production.\n\n## Known limitations\n- This adds a manual/lazy guide artifact, not a new command or deterministic readiness checker.\n- No production release actions were performed.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/129/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/129/timeline",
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
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/129",
    "id": 3613993489,
    "node_id": "PR_kwDOSNUxQM7XaSoR",
    "html_url": "https://github.com/Luis85/agentic-workflow/pull/129",
    "diff_url": "https://github.com/Luis85/agentic-workflow/pull/129.diff",
    "patch_url": "https://github.com/Luis85/agentic-workflow/pull/129.patch",
    "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/129",
    "number": 129,
    "state": "closed",
    "locked": false,
    "title": "docs(release): add release readiness guide",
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
    "body": "## Summary\n- Add a Stage 10 release readiness guide reference and reusable template for product perspectives, stakeholder requirements, conditions, and go/no-go records.\n- Wire the guide into `/spec:release`, the `release-manager` prompt, orchestrate phase notes, release notes template, quality gate docs, sink catalog, docs hub, README, how-to index, and product page.\n- Add a how-to recipe for preparing release readiness before explicit production authorization.\n\n## Verification\n- `npm run verify:changed`\n- `npm run verify`\n\n## Linked artifact\n- Template/workflow improvement requested by the user: release readiness guidance for bringing an increment to production.\n\n## Known limitations\n- This adds a manual/lazy guide artifact, not a new command or deterministic readiness checker.\n- No production release actions were performed.",
    "created_at": "2026-05-01T11:56:31Z",
    "updated_at": "2026-05-01T11:59:52Z",
    "closed_at": "2026-05-01T11:59:51Z",
    "merged_at": "2026-05-01T11:59:51Z",
    "merge_commit_sha": "f1859e1764ff9cdcce75d461c3f4ffc800c90683",
    "assignees": [],
    "requested_reviewers": [],
    "requested_teams": [],
    "labels": [],
    "milestone": null,
    "draft": false,
    "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/129/commits",
    "review_comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/129/comments",
    "review_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/129/comments",
    "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/707b7f262a02f8cfa5f069e12bdb71a348247b17",
    "head": {
      "label": "Luis85:docs/release-readiness-guide",
      "ref": "docs/release-readiness-guide",
      "sha": "707b7f262a02f8cfa5f069e12bdb71a348247b17",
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
      "sha": "c89dfb33772674f6c06b963e4d6a580b41e3648b",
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
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/129"
      },
      "html": {
        "href": "https://github.com/Luis85/agentic-workflow/pull/129"
      },
      "issue": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/129"
      },
      "comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/129/comments"
      },
      "review_comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/129/comments"
      },
      "review_comment": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}"
      },
      "commits": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/129/commits"
      },
      "statuses": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/707b7f262a02f8cfa5f069e12bdb71a348247b17"
      }
    },
    "author_association": "OWNER",
    "auto_merge": null,
    "assignee": null,
    "active_lock_reason": null,
    "commits": 2,
    "changed_files": 16,
    "additions": 260,
    "deletions": 27
  },
  "comments": [],
  "events": [
    {
      "id": 25069211114,
      "node_id": "HRDE_lADOSNUxQM8AAAABBCEp288AAAAF1j3N6g",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25069211114",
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
      "created_at": "2026-05-01T11:59:52Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/129",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/129/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/129/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/129/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/129",
        "id": 4364249563,
        "node_id": "PR_kwDOSNUxQM7XaSoR",
        "number": 129,
        "title": "docs(release): add release readiness guide",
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
        "created_at": "2026-05-01T11:56:31Z",
        "updated_at": "2026-05-01T11:59:52Z",
        "closed_at": "2026-05-01T11:59:51Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/129",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/129",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/129.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/129.patch",
          "merged_at": "2026-05-01T11:59:51Z"
        },
        "body": "## Summary\n- Add a Stage 10 release readiness guide reference and reusable template for product perspectives, stakeholder requirements, conditions, and go/no-go records.\n- Wire the guide into `/spec:release`, the `release-manager` prompt, orchestrate phase notes, release notes template, quality gate docs, sink catalog, docs hub, README, how-to index, and product page.\n- Add a how-to recipe for preparing release readiness before explicit production authorization.\n\n## Verification\n- `npm run verify:changed`\n- `npm run verify`\n\n## Linked artifact\n- Template/workflow improvement requested by the user: release readiness guidance for bringing an increment to production.\n\n## Known limitations\n- This adds a manual/lazy guide artifact, not a new command or deterministic readiness checker.\n- No production release actions were performed.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/129/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/129/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25069210668,
      "node_id": "CE_lADOSNUxQM8AAAABBCEp288AAAAF1j3MLA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25069210668",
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
      "created_at": "2026-05-01T11:59:51Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/129",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/129/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/129/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/129/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/129",
        "id": 4364249563,
        "node_id": "PR_kwDOSNUxQM7XaSoR",
        "number": 129,
        "title": "docs(release): add release readiness guide",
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
        "created_at": "2026-05-01T11:56:31Z",
        "updated_at": "2026-05-01T11:59:52Z",
        "closed_at": "2026-05-01T11:59:51Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/129",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/129",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/129.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/129.patch",
          "merged_at": "2026-05-01T11:59:51Z"
        },
        "body": "## Summary\n- Add a Stage 10 release readiness guide reference and reusable template for product perspectives, stakeholder requirements, conditions, and go/no-go records.\n- Wire the guide into `/spec:release`, the `release-manager` prompt, orchestrate phase notes, release notes template, quality gate docs, sink catalog, docs hub, README, how-to index, and product page.\n- Add a how-to recipe for preparing release readiness before explicit production authorization.\n\n## Verification\n- `npm run verify:changed`\n- `npm run verify`\n\n## Linked artifact\n- Template/workflow improvement requested by the user: release readiness guidance for bringing an increment to production.\n\n## Known limitations\n- This adds a manual/lazy guide artifact, not a new command or deterministic readiness checker.\n- No production release actions were performed.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/129/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/129/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25069210647,
      "node_id": "ME_lADOSNUxQM8AAAABBCEp288AAAAF1j3MFw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25069210647",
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
      "commit_id": "f1859e1764ff9cdcce75d461c3f4ffc800c90683",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/f1859e1764ff9cdcce75d461c3f4ffc800c90683",
      "created_at": "2026-05-01T11:59:51Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/129",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/129/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/129/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/129/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/129",
        "id": 4364249563,
        "node_id": "PR_kwDOSNUxQM7XaSoR",
        "number": 129,
        "title": "docs(release): add release readiness guide",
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
        "created_at": "2026-05-01T11:56:31Z",
        "updated_at": "2026-05-01T11:59:52Z",
        "closed_at": "2026-05-01T11:59:51Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/129",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/129",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/129.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/129.patch",
          "merged_at": "2026-05-01T11:59:51Z"
        },
        "body": "## Summary\n- Add a Stage 10 release readiness guide reference and reusable template for product perspectives, stakeholder requirements, conditions, and go/no-go records.\n- Wire the guide into `/spec:release`, the `release-manager` prompt, orchestrate phase notes, release notes template, quality gate docs, sink catalog, docs hub, README, how-to index, and product page.\n- Add a how-to recipe for preparing release readiness before explicit production authorization.\n\n## Verification\n- `npm run verify:changed`\n- `npm run verify`\n\n## Linked artifact\n- Template/workflow improvement requested by the user: release readiness guidance for bringing an increment to production.\n\n## Known limitations\n- This adds a manual/lazy guide artifact, not a new command or deterministic readiness checker.\n- No production release actions were performed.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/129/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/129/timeline",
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
