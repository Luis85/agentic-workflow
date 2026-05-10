---
number: 275
kind: pull-request
type: pull-request
type_locked: false
title: "ci(rules): require status checks and review policy on main"
aliases:
  - "ci(rules): require status checks and review policy on main"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/275
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-03T18:07:40Z
updated_at: 2026-05-03T18:42:43Z
closed_at: 2026-05-03T18:42:42Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-03T18:42:42Z
merge_commit_sha: 84968b074e2e627d87136cf64a05e9dfbb6d1be4
base_ref: main
head_ref: ci/main-ruleset-required-checks
review_count: 0
review_comments_count: 0
commit_count: 3
changed_files: 4
additions: 47
deletions: 1
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

# ci(rules): require status checks and review policy on main

Source: https://github.com/Luis85/agentic-workflow/pull/275

## Body

## Summary

- Documents the live main ruleset policy in branching and security automation docs.
- Updates the PR template with required-check, path-triggered-check, and review-thread checklist items.
- Applies the live GitHub ruleset update for #245: PR required, up-to-date branch required, resolved review threads, and required always-running checks.

## Verification

- `npm ci`
- `npm run verify`
- `npm run verify` after removing the approval requirement

## Linked issue

Closes #245

## Known limitations

- Approving reviews are intentionally not required yet; current solo-maintainer/agent-heavy iteration gets more value from required checks than mandatory approval ceremony.
- Path-triggered checks (`actionlint`, `zizmor static analysis`, `dependency review`) are documented as merge-blocking when they run, but are not configured as global required checks because GitHub does not create those jobs for unrelated PRs.

## Comments
_No comments._

## Issue Events

```json
[
  {
    "id": 25111046211,
    "node_id": "HRDE_lADOSNUxQM8AAAABBKAYsc8AAAAF2LwoQw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25111046211",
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
    "created_at": "2026-05-03T18:42:43Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/275",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/275/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/275/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/275/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/275",
      "id": 4372568241,
      "node_id": "PR_kwDOSNUxQM7Xzpza",
      "number": 275,
      "title": "ci(rules): require status checks and review policy on main",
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
      "created_at": "2026-05-03T18:07:40Z",
      "updated_at": "2026-05-03T18:42:43Z",
      "closed_at": "2026-05-03T18:42:42Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/275",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/275",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/275.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/275.patch",
        "merged_at": "2026-05-03T18:42:42Z"
      },
      "body": "## Summary\n\n- Documents the live main ruleset policy in branching and security automation docs.\n- Updates the PR template with required-check, path-triggered-check, and review-thread checklist items.\n- Applies the live GitHub ruleset update for #245: PR required, up-to-date branch required, resolved review threads, and required always-running checks.\n\n## Verification\n\n- `npm ci`\n- `npm run verify`\n- `npm run verify` after removing the approval requirement\n\n## Linked issue\n\nCloses #245\n\n## Known limitations\n\n- Approving reviews are intentionally not required yet; current solo-maintainer/agent-heavy iteration gets more value from required checks than mandatory approval ceremony.\n- Path-triggered checks (`actionlint`, `zizmor static analysis`, `dependency review`) are documented as merge-blocking when they run, but are not configured as global required checks because GitHub does not create those jobs for unrelated PRs.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/275/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/275/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25111045972,
    "node_id": "CE_lADOSNUxQM8AAAABBKAYsc8AAAAF2LwnVA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25111045972",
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
    "created_at": "2026-05-03T18:42:42Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/275",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/275/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/275/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/275/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/275",
      "id": 4372568241,
      "node_id": "PR_kwDOSNUxQM7Xzpza",
      "number": 275,
      "title": "ci(rules): require status checks and review policy on main",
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
      "created_at": "2026-05-03T18:07:40Z",
      "updated_at": "2026-05-03T18:42:43Z",
      "closed_at": "2026-05-03T18:42:42Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/275",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/275",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/275.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/275.patch",
        "merged_at": "2026-05-03T18:42:42Z"
      },
      "body": "## Summary\n\n- Documents the live main ruleset policy in branching and security automation docs.\n- Updates the PR template with required-check, path-triggered-check, and review-thread checklist items.\n- Applies the live GitHub ruleset update for #245: PR required, up-to-date branch required, resolved review threads, and required always-running checks.\n\n## Verification\n\n- `npm ci`\n- `npm run verify`\n- `npm run verify` after removing the approval requirement\n\n## Linked issue\n\nCloses #245\n\n## Known limitations\n\n- Approving reviews are intentionally not required yet; current solo-maintainer/agent-heavy iteration gets more value from required checks than mandatory approval ceremony.\n- Path-triggered checks (`actionlint`, `zizmor static analysis`, `dependency review`) are documented as merge-blocking when they run, but are not configured as global required checks because GitHub does not create those jobs for unrelated PRs.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/275/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/275/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25111045962,
    "node_id": "ME_lADOSNUxQM8AAAABBKAYsc8AAAAF2LwnSg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25111045962",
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
    "commit_id": "84968b074e2e627d87136cf64a05e9dfbb6d1be4",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/84968b074e2e627d87136cf64a05e9dfbb6d1be4",
    "created_at": "2026-05-03T18:42:42Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/275",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/275/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/275/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/275/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/275",
      "id": 4372568241,
      "node_id": "PR_kwDOSNUxQM7Xzpza",
      "number": 275,
      "title": "ci(rules): require status checks and review policy on main",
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
      "created_at": "2026-05-03T18:07:40Z",
      "updated_at": "2026-05-03T18:42:43Z",
      "closed_at": "2026-05-03T18:42:42Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/275",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/275",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/275.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/275.patch",
        "merged_at": "2026-05-03T18:42:42Z"
      },
      "body": "## Summary\n\n- Documents the live main ruleset policy in branching and security automation docs.\n- Updates the PR template with required-check, path-triggered-check, and review-thread checklist items.\n- Applies the live GitHub ruleset update for #245: PR required, up-to-date branch required, resolved review threads, and required always-running checks.\n\n## Verification\n\n- `npm ci`\n- `npm run verify`\n- `npm run verify` after removing the approval requirement\n\n## Linked issue\n\nCloses #245\n\n## Known limitations\n\n- Approving reviews are intentionally not required yet; current solo-maintainer/agent-heavy iteration gets more value from required checks than mandatory approval ceremony.\n- Path-triggered checks (`actionlint`, `zizmor static analysis`, `dependency review`) are documented as merge-blocking when they run, but are not configured as global required checks because GitHub does not create those jobs for unrelated PRs.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/275/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/275/timeline",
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
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/275",
    "id": 3620642010,
    "node_id": "PR_kwDOSNUxQM7Xzpza",
    "html_url": "https://github.com/Luis85/agentic-workflow/pull/275",
    "diff_url": "https://github.com/Luis85/agentic-workflow/pull/275.diff",
    "patch_url": "https://github.com/Luis85/agentic-workflow/pull/275.patch",
    "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/275",
    "number": 275,
    "state": "closed",
    "locked": false,
    "title": "ci(rules): require status checks and review policy on main",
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
    "body": "## Summary\n\n- Documents the live main ruleset policy in branching and security automation docs.\n- Updates the PR template with required-check, path-triggered-check, and review-thread checklist items.\n- Applies the live GitHub ruleset update for #245: PR required, up-to-date branch required, resolved review threads, and required always-running checks.\n\n## Verification\n\n- `npm ci`\n- `npm run verify`\n- `npm run verify` after removing the approval requirement\n\n## Linked issue\n\nCloses #245\n\n## Known limitations\n\n- Approving reviews are intentionally not required yet; current solo-maintainer/agent-heavy iteration gets more value from required checks than mandatory approval ceremony.\n- Path-triggered checks (`actionlint`, `zizmor static analysis`, `dependency review`) are documented as merge-blocking when they run, but are not configured as global required checks because GitHub does not create those jobs for unrelated PRs.",
    "created_at": "2026-05-03T18:07:40Z",
    "updated_at": "2026-05-03T18:42:43Z",
    "closed_at": "2026-05-03T18:42:42Z",
    "merged_at": "2026-05-03T18:42:42Z",
    "merge_commit_sha": "84968b074e2e627d87136cf64a05e9dfbb6d1be4",
    "assignees": [],
    "requested_reviewers": [],
    "requested_teams": [],
    "labels": [],
    "milestone": null,
    "draft": false,
    "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/275/commits",
    "review_comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/275/comments",
    "review_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/275/comments",
    "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/54f760f77b1df519467b9ff98d7fe1cfca50a6d0",
    "head": {
      "label": "Luis85:ci/main-ruleset-required-checks",
      "ref": "ci/main-ruleset-required-checks",
      "sha": "54f760f77b1df519467b9ff98d7fe1cfca50a6d0",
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
      "sha": "7046dc13de58fa42c4c9f78d4bbf06429c09f972",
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
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/275"
      },
      "html": {
        "href": "https://github.com/Luis85/agentic-workflow/pull/275"
      },
      "issue": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/275"
      },
      "comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/275/comments"
      },
      "review_comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/275/comments"
      },
      "review_comment": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}"
      },
      "commits": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/275/commits"
      },
      "statuses": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/54f760f77b1df519467b9ff98d7fe1cfca50a6d0"
      }
    },
    "author_association": "OWNER",
    "auto_merge": null,
    "assignee": null,
    "active_lock_reason": null,
    "commits": 3,
    "changed_files": 4,
    "additions": 47,
    "deletions": 1
  },
  "comments": [],
  "events": [
    {
      "id": 25111046211,
      "node_id": "HRDE_lADOSNUxQM8AAAABBKAYsc8AAAAF2LwoQw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25111046211",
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
      "created_at": "2026-05-03T18:42:43Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/275",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/275/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/275/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/275/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/275",
        "id": 4372568241,
        "node_id": "PR_kwDOSNUxQM7Xzpza",
        "number": 275,
        "title": "ci(rules): require status checks and review policy on main",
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
        "created_at": "2026-05-03T18:07:40Z",
        "updated_at": "2026-05-03T18:42:43Z",
        "closed_at": "2026-05-03T18:42:42Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/275",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/275",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/275.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/275.patch",
          "merged_at": "2026-05-03T18:42:42Z"
        },
        "body": "## Summary\n\n- Documents the live main ruleset policy in branching and security automation docs.\n- Updates the PR template with required-check, path-triggered-check, and review-thread checklist items.\n- Applies the live GitHub ruleset update for #245: PR required, up-to-date branch required, resolved review threads, and required always-running checks.\n\n## Verification\n\n- `npm ci`\n- `npm run verify`\n- `npm run verify` after removing the approval requirement\n\n## Linked issue\n\nCloses #245\n\n## Known limitations\n\n- Approving reviews are intentionally not required yet; current solo-maintainer/agent-heavy iteration gets more value from required checks than mandatory approval ceremony.\n- Path-triggered checks (`actionlint`, `zizmor static analysis`, `dependency review`) are documented as merge-blocking when they run, but are not configured as global required checks because GitHub does not create those jobs for unrelated PRs.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/275/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/275/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25111045972,
      "node_id": "CE_lADOSNUxQM8AAAABBKAYsc8AAAAF2LwnVA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25111045972",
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
      "created_at": "2026-05-03T18:42:42Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/275",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/275/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/275/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/275/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/275",
        "id": 4372568241,
        "node_id": "PR_kwDOSNUxQM7Xzpza",
        "number": 275,
        "title": "ci(rules): require status checks and review policy on main",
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
        "created_at": "2026-05-03T18:07:40Z",
        "updated_at": "2026-05-03T18:42:43Z",
        "closed_at": "2026-05-03T18:42:42Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/275",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/275",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/275.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/275.patch",
          "merged_at": "2026-05-03T18:42:42Z"
        },
        "body": "## Summary\n\n- Documents the live main ruleset policy in branching and security automation docs.\n- Updates the PR template with required-check, path-triggered-check, and review-thread checklist items.\n- Applies the live GitHub ruleset update for #245: PR required, up-to-date branch required, resolved review threads, and required always-running checks.\n\n## Verification\n\n- `npm ci`\n- `npm run verify`\n- `npm run verify` after removing the approval requirement\n\n## Linked issue\n\nCloses #245\n\n## Known limitations\n\n- Approving reviews are intentionally not required yet; current solo-maintainer/agent-heavy iteration gets more value from required checks than mandatory approval ceremony.\n- Path-triggered checks (`actionlint`, `zizmor static analysis`, `dependency review`) are documented as merge-blocking when they run, but are not configured as global required checks because GitHub does not create those jobs for unrelated PRs.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/275/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/275/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25111045962,
      "node_id": "ME_lADOSNUxQM8AAAABBKAYsc8AAAAF2LwnSg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25111045962",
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
      "commit_id": "84968b074e2e627d87136cf64a05e9dfbb6d1be4",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/84968b074e2e627d87136cf64a05e9dfbb6d1be4",
      "created_at": "2026-05-03T18:42:42Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/275",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/275/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/275/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/275/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/275",
        "id": 4372568241,
        "node_id": "PR_kwDOSNUxQM7Xzpza",
        "number": 275,
        "title": "ci(rules): require status checks and review policy on main",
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
        "created_at": "2026-05-03T18:07:40Z",
        "updated_at": "2026-05-03T18:42:43Z",
        "closed_at": "2026-05-03T18:42:42Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/275",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/275",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/275.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/275.patch",
          "merged_at": "2026-05-03T18:42:42Z"
        },
        "body": "## Summary\n\n- Documents the live main ruleset policy in branching and security automation docs.\n- Updates the PR template with required-check, path-triggered-check, and review-thread checklist items.\n- Applies the live GitHub ruleset update for #245: PR required, up-to-date branch required, resolved review threads, and required always-running checks.\n\n## Verification\n\n- `npm ci`\n- `npm run verify`\n- `npm run verify` after removing the approval requirement\n\n## Linked issue\n\nCloses #245\n\n## Known limitations\n\n- Approving reviews are intentionally not required yet; current solo-maintainer/agent-heavy iteration gets more value from required checks than mandatory approval ceremony.\n- Path-triggered checks (`actionlint`, `zizmor static analysis`, `dependency review`) are documented as merge-blocking when they run, but are not configured as global required checks because GitHub does not create those jobs for unrelated PRs.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/275/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/275/timeline",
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
