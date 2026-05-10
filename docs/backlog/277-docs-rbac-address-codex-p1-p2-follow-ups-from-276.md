---
number: 277
kind: pull-request
type: pull-request
type_locked: false
title: "docs(rbac): address Codex P1 + P2 follow-ups from #276"
aliases:
  - "docs(rbac): address Codex P1 + P2 follow-ups from #276"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/277
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-03T18:37:16Z
updated_at: 2026-05-03T18:46:07Z
closed_at: 2026-05-03T18:46:05Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-03T18:46:05Z
merge_commit_sha: 25ccfd825f2945a7a05059be79c0aaf5b1352b50
base_ref: main
head_ref: docs/rbac-codex-followups
review_count: 0
review_comments_count: 0
commit_count: 2
changed_files: 1
additions: 4
deletions: 1
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

# docs(rbac): address Codex P1 + P2 follow-ups from #276

Source: https://github.com/Luis85/agentic-workflow/pull/277

## Body

## Summary

Two findings from the second Codex pass on #276 landed after merge. Captured here as a follow-up PR.

- **P1** — `packages: write` missing from `## GitHub repository` minimum-permissions table. `release.yml` publishes `@luis85/agentic-workflow` to GitHub Packages and explicitly requests `packages: write`; an adopter provisioning a fine-grained token from the table as written would fail at the npm publish step. The fix adds rows for the three other non-default scopes the shipped workflows request (`packages: write` for release, `pages: write` + `id-token: write` for Pages OIDC, `security-events: write` for zizmor SARIF) so the table is comprehensive instead of partial.
- **P2** — Lifecycle class row in `## Class overview` claimed only `dev`, `qa`, `release-manager` may run Bash. The per-agent table later in the same doc and the actual agent frontmatter grant Bash to `reviewer`, `sre`, and `retrospective` as well. The class row now enumerates all six Bash-capable lifecycle agents and notes `analyst`'s `WebSearch` / `WebFetch` capability so the quick-scan summary matches the per-agent detail.

No code changes; docs only. The deferred `scripts/check-rbac.ts` noted in `docs/rbac.md` §Future work would have caught the P2 drift automatically — both findings are evidence that the manual contract has gaps the script should close.

## Test plan

- [x] `npm run verify` green locally.
- [ ] CI: verify, gitleaks, typos, pr-title pass.
- [ ] Reviewer: confirm the four added rows match `.github/workflows/*.yml` `permissions:` blocks (`release.yml`, `pages.yml`, `zizmor.yml`).
- [ ] Reviewer: confirm the lifecycle class row matches `.claude/agents/{dev,qa,reviewer,sre,retrospective,release-manager}.md` `tools:` frontmatter.

## Comments
_No comments._

## Issue Events

```json
[
  {
    "id": 25111089154,
    "node_id": "HRDE_lADOSNUxQM8AAAABBKERz88AAAAF2LzQAg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25111089154",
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
    "created_at": "2026-05-03T18:46:07Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/277",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/277/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/277/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/277/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/277",
      "id": 4372632015,
      "node_id": "PR_kwDOSNUxQM7Xz1my",
      "number": 277,
      "title": "docs(rbac): address Codex P1 + P2 follow-ups from #276",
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
      "created_at": "2026-05-03T18:37:16Z",
      "updated_at": "2026-05-03T18:46:07Z",
      "closed_at": "2026-05-03T18:46:05Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/277",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/277",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/277.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/277.patch",
        "merged_at": "2026-05-03T18:46:05Z"
      },
      "body": "## Summary\n\nTwo findings from the second Codex pass on #276 landed after merge. Captured here as a follow-up PR.\n\n- **P1** — `packages: write` missing from `## GitHub repository` minimum-permissions table. `release.yml` publishes `@luis85/agentic-workflow` to GitHub Packages and explicitly requests `packages: write`; an adopter provisioning a fine-grained token from the table as written would fail at the npm publish step. The fix adds rows for the three other non-default scopes the shipped workflows request (`packages: write` for release, `pages: write` + `id-token: write` for Pages OIDC, `security-events: write` for zizmor SARIF) so the table is comprehensive instead of partial.\n- **P2** — Lifecycle class row in `## Class overview` claimed only `dev`, `qa`, `release-manager` may run Bash. The per-agent table later in the same doc and the actual agent frontmatter grant Bash to `reviewer`, `sre`, and `retrospective` as well. The class row now enumerates all six Bash-capable lifecycle agents and notes `analyst`'s `WebSearch` / `WebFetch` capability so the quick-scan summary matches the per-agent detail.\n\nNo code changes; docs only. The deferred `scripts/check-rbac.ts` noted in `docs/rbac.md` §Future work would have caught the P2 drift automatically — both findings are evidence that the manual contract has gaps the script should close.\n\n## Test plan\n\n- [x] `npm run verify` green locally.\n- [ ] CI: verify, gitleaks, typos, pr-title pass.\n- [ ] Reviewer: confirm the four added rows match `.github/workflows/*.yml` `permissions:` blocks (`release.yml`, `pages.yml`, `zizmor.yml`).\n- [ ] Reviewer: confirm the lifecycle class row matches `.claude/agents/{dev,qa,reviewer,sre,retrospective,release-manager}.md` `tools:` frontmatter.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/277/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/277/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25111088943,
    "node_id": "CE_lADOSNUxQM8AAAABBKERz88AAAAF2LzPLw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25111088943",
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
    "created_at": "2026-05-03T18:46:05Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/277",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/277/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/277/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/277/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/277",
      "id": 4372632015,
      "node_id": "PR_kwDOSNUxQM7Xz1my",
      "number": 277,
      "title": "docs(rbac): address Codex P1 + P2 follow-ups from #276",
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
      "created_at": "2026-05-03T18:37:16Z",
      "updated_at": "2026-05-03T18:46:07Z",
      "closed_at": "2026-05-03T18:46:05Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/277",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/277",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/277.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/277.patch",
        "merged_at": "2026-05-03T18:46:05Z"
      },
      "body": "## Summary\n\nTwo findings from the second Codex pass on #276 landed after merge. Captured here as a follow-up PR.\n\n- **P1** — `packages: write` missing from `## GitHub repository` minimum-permissions table. `release.yml` publishes `@luis85/agentic-workflow` to GitHub Packages and explicitly requests `packages: write`; an adopter provisioning a fine-grained token from the table as written would fail at the npm publish step. The fix adds rows for the three other non-default scopes the shipped workflows request (`packages: write` for release, `pages: write` + `id-token: write` for Pages OIDC, `security-events: write` for zizmor SARIF) so the table is comprehensive instead of partial.\n- **P2** — Lifecycle class row in `## Class overview` claimed only `dev`, `qa`, `release-manager` may run Bash. The per-agent table later in the same doc and the actual agent frontmatter grant Bash to `reviewer`, `sre`, and `retrospective` as well. The class row now enumerates all six Bash-capable lifecycle agents and notes `analyst`'s `WebSearch` / `WebFetch` capability so the quick-scan summary matches the per-agent detail.\n\nNo code changes; docs only. The deferred `scripts/check-rbac.ts` noted in `docs/rbac.md` §Future work would have caught the P2 drift automatically — both findings are evidence that the manual contract has gaps the script should close.\n\n## Test plan\n\n- [x] `npm run verify` green locally.\n- [ ] CI: verify, gitleaks, typos, pr-title pass.\n- [ ] Reviewer: confirm the four added rows match `.github/workflows/*.yml` `permissions:` blocks (`release.yml`, `pages.yml`, `zizmor.yml`).\n- [ ] Reviewer: confirm the lifecycle class row matches `.claude/agents/{dev,qa,reviewer,sre,retrospective,release-manager}.md` `tools:` frontmatter.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/277/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/277/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25111088929,
    "node_id": "ME_lADOSNUxQM8AAAABBKERz88AAAAF2LzPIQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25111088929",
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
    "commit_id": "25ccfd825f2945a7a05059be79c0aaf5b1352b50",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/25ccfd825f2945a7a05059be79c0aaf5b1352b50",
    "created_at": "2026-05-03T18:46:05Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/277",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/277/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/277/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/277/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/277",
      "id": 4372632015,
      "node_id": "PR_kwDOSNUxQM7Xz1my",
      "number": 277,
      "title": "docs(rbac): address Codex P1 + P2 follow-ups from #276",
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
      "created_at": "2026-05-03T18:37:16Z",
      "updated_at": "2026-05-03T18:46:07Z",
      "closed_at": "2026-05-03T18:46:05Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/277",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/277",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/277.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/277.patch",
        "merged_at": "2026-05-03T18:46:05Z"
      },
      "body": "## Summary\n\nTwo findings from the second Codex pass on #276 landed after merge. Captured here as a follow-up PR.\n\n- **P1** — `packages: write` missing from `## GitHub repository` minimum-permissions table. `release.yml` publishes `@luis85/agentic-workflow` to GitHub Packages and explicitly requests `packages: write`; an adopter provisioning a fine-grained token from the table as written would fail at the npm publish step. The fix adds rows for the three other non-default scopes the shipped workflows request (`packages: write` for release, `pages: write` + `id-token: write` for Pages OIDC, `security-events: write` for zizmor SARIF) so the table is comprehensive instead of partial.\n- **P2** — Lifecycle class row in `## Class overview` claimed only `dev`, `qa`, `release-manager` may run Bash. The per-agent table later in the same doc and the actual agent frontmatter grant Bash to `reviewer`, `sre`, and `retrospective` as well. The class row now enumerates all six Bash-capable lifecycle agents and notes `analyst`'s `WebSearch` / `WebFetch` capability so the quick-scan summary matches the per-agent detail.\n\nNo code changes; docs only. The deferred `scripts/check-rbac.ts` noted in `docs/rbac.md` §Future work would have caught the P2 drift automatically — both findings are evidence that the manual contract has gaps the script should close.\n\n## Test plan\n\n- [x] `npm run verify` green locally.\n- [ ] CI: verify, gitleaks, typos, pr-title pass.\n- [ ] Reviewer: confirm the four added rows match `.github/workflows/*.yml` `permissions:` blocks (`release.yml`, `pages.yml`, `zizmor.yml`).\n- [ ] Reviewer: confirm the lifecycle class row matches `.claude/agents/{dev,qa,reviewer,sre,retrospective,release-manager}.md` `tools:` frontmatter.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/277/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/277/timeline",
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
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/277",
    "id": 3620690354,
    "node_id": "PR_kwDOSNUxQM7Xz1my",
    "html_url": "https://github.com/Luis85/agentic-workflow/pull/277",
    "diff_url": "https://github.com/Luis85/agentic-workflow/pull/277.diff",
    "patch_url": "https://github.com/Luis85/agentic-workflow/pull/277.patch",
    "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/277",
    "number": 277,
    "state": "closed",
    "locked": false,
    "title": "docs(rbac): address Codex P1 + P2 follow-ups from #276",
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
    "body": "## Summary\n\nTwo findings from the second Codex pass on #276 landed after merge. Captured here as a follow-up PR.\n\n- **P1** — `packages: write` missing from `## GitHub repository` minimum-permissions table. `release.yml` publishes `@luis85/agentic-workflow` to GitHub Packages and explicitly requests `packages: write`; an adopter provisioning a fine-grained token from the table as written would fail at the npm publish step. The fix adds rows for the three other non-default scopes the shipped workflows request (`packages: write` for release, `pages: write` + `id-token: write` for Pages OIDC, `security-events: write` for zizmor SARIF) so the table is comprehensive instead of partial.\n- **P2** — Lifecycle class row in `## Class overview` claimed only `dev`, `qa`, `release-manager` may run Bash. The per-agent table later in the same doc and the actual agent frontmatter grant Bash to `reviewer`, `sre`, and `retrospective` as well. The class row now enumerates all six Bash-capable lifecycle agents and notes `analyst`'s `WebSearch` / `WebFetch` capability so the quick-scan summary matches the per-agent detail.\n\nNo code changes; docs only. The deferred `scripts/check-rbac.ts` noted in `docs/rbac.md` §Future work would have caught the P2 drift automatically — both findings are evidence that the manual contract has gaps the script should close.\n\n## Test plan\n\n- [x] `npm run verify` green locally.\n- [ ] CI: verify, gitleaks, typos, pr-title pass.\n- [ ] Reviewer: confirm the four added rows match `.github/workflows/*.yml` `permissions:` blocks (`release.yml`, `pages.yml`, `zizmor.yml`).\n- [ ] Reviewer: confirm the lifecycle class row matches `.claude/agents/{dev,qa,reviewer,sre,retrospective,release-manager}.md` `tools:` frontmatter.",
    "created_at": "2026-05-03T18:37:16Z",
    "updated_at": "2026-05-03T18:46:07Z",
    "closed_at": "2026-05-03T18:46:05Z",
    "merged_at": "2026-05-03T18:46:05Z",
    "merge_commit_sha": "25ccfd825f2945a7a05059be79c0aaf5b1352b50",
    "assignees": [],
    "requested_reviewers": [],
    "requested_teams": [],
    "labels": [],
    "milestone": null,
    "draft": false,
    "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/277/commits",
    "review_comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/277/comments",
    "review_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/277/comments",
    "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/5c447a36e86effa00ba60c47b9d2242cc525a775",
    "head": {
      "label": "Luis85:docs/rbac-codex-followups",
      "ref": "docs/rbac-codex-followups",
      "sha": "5c447a36e86effa00ba60c47b9d2242cc525a775",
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
      "sha": "84968b074e2e627d87136cf64a05e9dfbb6d1be4",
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
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/277"
      },
      "html": {
        "href": "https://github.com/Luis85/agentic-workflow/pull/277"
      },
      "issue": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/277"
      },
      "comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/277/comments"
      },
      "review_comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/277/comments"
      },
      "review_comment": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}"
      },
      "commits": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/277/commits"
      },
      "statuses": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/5c447a36e86effa00ba60c47b9d2242cc525a775"
      }
    },
    "author_association": "OWNER",
    "auto_merge": null,
    "assignee": null,
    "active_lock_reason": null,
    "commits": 2,
    "changed_files": 1,
    "additions": 4,
    "deletions": 1
  },
  "comments": [],
  "events": [
    {
      "id": 25111089154,
      "node_id": "HRDE_lADOSNUxQM8AAAABBKERz88AAAAF2LzQAg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25111089154",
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
      "created_at": "2026-05-03T18:46:07Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/277",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/277/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/277/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/277/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/277",
        "id": 4372632015,
        "node_id": "PR_kwDOSNUxQM7Xz1my",
        "number": 277,
        "title": "docs(rbac): address Codex P1 + P2 follow-ups from #276",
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
        "created_at": "2026-05-03T18:37:16Z",
        "updated_at": "2026-05-03T18:46:07Z",
        "closed_at": "2026-05-03T18:46:05Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/277",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/277",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/277.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/277.patch",
          "merged_at": "2026-05-03T18:46:05Z"
        },
        "body": "## Summary\n\nTwo findings from the second Codex pass on #276 landed after merge. Captured here as a follow-up PR.\n\n- **P1** — `packages: write` missing from `## GitHub repository` minimum-permissions table. `release.yml` publishes `@luis85/agentic-workflow` to GitHub Packages and explicitly requests `packages: write`; an adopter provisioning a fine-grained token from the table as written would fail at the npm publish step. The fix adds rows for the three other non-default scopes the shipped workflows request (`packages: write` for release, `pages: write` + `id-token: write` for Pages OIDC, `security-events: write` for zizmor SARIF) so the table is comprehensive instead of partial.\n- **P2** — Lifecycle class row in `## Class overview` claimed only `dev`, `qa`, `release-manager` may run Bash. The per-agent table later in the same doc and the actual agent frontmatter grant Bash to `reviewer`, `sre`, and `retrospective` as well. The class row now enumerates all six Bash-capable lifecycle agents and notes `analyst`'s `WebSearch` / `WebFetch` capability so the quick-scan summary matches the per-agent detail.\n\nNo code changes; docs only. The deferred `scripts/check-rbac.ts` noted in `docs/rbac.md` §Future work would have caught the P2 drift automatically — both findings are evidence that the manual contract has gaps the script should close.\n\n## Test plan\n\n- [x] `npm run verify` green locally.\n- [ ] CI: verify, gitleaks, typos, pr-title pass.\n- [ ] Reviewer: confirm the four added rows match `.github/workflows/*.yml` `permissions:` blocks (`release.yml`, `pages.yml`, `zizmor.yml`).\n- [ ] Reviewer: confirm the lifecycle class row matches `.claude/agents/{dev,qa,reviewer,sre,retrospective,release-manager}.md` `tools:` frontmatter.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/277/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/277/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25111088943,
      "node_id": "CE_lADOSNUxQM8AAAABBKERz88AAAAF2LzPLw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25111088943",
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
      "created_at": "2026-05-03T18:46:05Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/277",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/277/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/277/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/277/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/277",
        "id": 4372632015,
        "node_id": "PR_kwDOSNUxQM7Xz1my",
        "number": 277,
        "title": "docs(rbac): address Codex P1 + P2 follow-ups from #276",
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
        "created_at": "2026-05-03T18:37:16Z",
        "updated_at": "2026-05-03T18:46:07Z",
        "closed_at": "2026-05-03T18:46:05Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/277",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/277",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/277.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/277.patch",
          "merged_at": "2026-05-03T18:46:05Z"
        },
        "body": "## Summary\n\nTwo findings from the second Codex pass on #276 landed after merge. Captured here as a follow-up PR.\n\n- **P1** — `packages: write` missing from `## GitHub repository` minimum-permissions table. `release.yml` publishes `@luis85/agentic-workflow` to GitHub Packages and explicitly requests `packages: write`; an adopter provisioning a fine-grained token from the table as written would fail at the npm publish step. The fix adds rows for the three other non-default scopes the shipped workflows request (`packages: write` for release, `pages: write` + `id-token: write` for Pages OIDC, `security-events: write` for zizmor SARIF) so the table is comprehensive instead of partial.\n- **P2** — Lifecycle class row in `## Class overview` claimed only `dev`, `qa`, `release-manager` may run Bash. The per-agent table later in the same doc and the actual agent frontmatter grant Bash to `reviewer`, `sre`, and `retrospective` as well. The class row now enumerates all six Bash-capable lifecycle agents and notes `analyst`'s `WebSearch` / `WebFetch` capability so the quick-scan summary matches the per-agent detail.\n\nNo code changes; docs only. The deferred `scripts/check-rbac.ts` noted in `docs/rbac.md` §Future work would have caught the P2 drift automatically — both findings are evidence that the manual contract has gaps the script should close.\n\n## Test plan\n\n- [x] `npm run verify` green locally.\n- [ ] CI: verify, gitleaks, typos, pr-title pass.\n- [ ] Reviewer: confirm the four added rows match `.github/workflows/*.yml` `permissions:` blocks (`release.yml`, `pages.yml`, `zizmor.yml`).\n- [ ] Reviewer: confirm the lifecycle class row matches `.claude/agents/{dev,qa,reviewer,sre,retrospective,release-manager}.md` `tools:` frontmatter.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/277/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/277/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25111088929,
      "node_id": "ME_lADOSNUxQM8AAAABBKERz88AAAAF2LzPIQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25111088929",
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
      "commit_id": "25ccfd825f2945a7a05059be79c0aaf5b1352b50",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/25ccfd825f2945a7a05059be79c0aaf5b1352b50",
      "created_at": "2026-05-03T18:46:05Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/277",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/277/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/277/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/277/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/277",
        "id": 4372632015,
        "node_id": "PR_kwDOSNUxQM7Xz1my",
        "number": 277,
        "title": "docs(rbac): address Codex P1 + P2 follow-ups from #276",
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
        "created_at": "2026-05-03T18:37:16Z",
        "updated_at": "2026-05-03T18:46:07Z",
        "closed_at": "2026-05-03T18:46:05Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/277",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/277",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/277.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/277.patch",
          "merged_at": "2026-05-03T18:46:05Z"
        },
        "body": "## Summary\n\nTwo findings from the second Codex pass on #276 landed after merge. Captured here as a follow-up PR.\n\n- **P1** — `packages: write` missing from `## GitHub repository` minimum-permissions table. `release.yml` publishes `@luis85/agentic-workflow` to GitHub Packages and explicitly requests `packages: write`; an adopter provisioning a fine-grained token from the table as written would fail at the npm publish step. The fix adds rows for the three other non-default scopes the shipped workflows request (`packages: write` for release, `pages: write` + `id-token: write` for Pages OIDC, `security-events: write` for zizmor SARIF) so the table is comprehensive instead of partial.\n- **P2** — Lifecycle class row in `## Class overview` claimed only `dev`, `qa`, `release-manager` may run Bash. The per-agent table later in the same doc and the actual agent frontmatter grant Bash to `reviewer`, `sre`, and `retrospective` as well. The class row now enumerates all six Bash-capable lifecycle agents and notes `analyst`'s `WebSearch` / `WebFetch` capability so the quick-scan summary matches the per-agent detail.\n\nNo code changes; docs only. The deferred `scripts/check-rbac.ts` noted in `docs/rbac.md` §Future work would have caught the P2 drift automatically — both findings are evidence that the manual contract has gaps the script should close.\n\n## Test plan\n\n- [x] `npm run verify` green locally.\n- [ ] CI: verify, gitleaks, typos, pr-title pass.\n- [ ] Reviewer: confirm the four added rows match `.github/workflows/*.yml` `permissions:` blocks (`release.yml`, `pages.yml`, `zizmor.yml`).\n- [ ] Reviewer: confirm the lifecycle class row matches `.claude/agents/{dev,qa,reviewer,sre,retrospective,release-manager}.md` `tools:` frontmatter.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/277/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/277/timeline",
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
