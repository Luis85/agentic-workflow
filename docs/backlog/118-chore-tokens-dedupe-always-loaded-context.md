---
number: 118
kind: pull-request
type: pull-request
type_locked: false
title: "chore(tokens): dedupe always-loaded context"
aliases:
  - "chore(tokens): dedupe always-loaded context"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/118
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-01T11:05:39Z
updated_at: 2026-05-01T11:11:41Z
closed_at: 2026-05-01T11:11:39Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-01T11:11:39Z
merge_commit_sha: dc4ba561ae6a500f506635cf3dd0e0d653b54bfa
base_ref: chore/token-compress-pass
head_ref: chore/dedupe-always-loaded
review_count: 0
review_comments_count: 0
commit_count: 1
changed_files: 3
additions: 149
deletions: 178
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

# chore(tokens): dedupe always-loaded context

Source: https://github.com/Luis85/agentic-workflow/pull/118

## Body

## Summary

Chunk 1 of token-budget cleanup. Stacks on #117.

Cuts the always-loaded chain (CLAUDE.md + AGENTS.md + MEMORY.md, loaded on every Claude Code session):
- **CLAUDE.md**: 8.2 KB → 4.7 KB (-43%). Five prose track sections collapsed into one table; agent-class detail moved to AGENTS.md.
- **AGENTS.md**: 9.8 KB → 7.8 KB (-20%). "Four classes of agent" prose blurbs collapsed into one table.
- **MEMORY.md**: 4.8 KB → 2.3 KB (-52%). Each rule now a true one-line hook per the file's own contract.

**Combined chain: 28 KB → 18.8 KB (-33%).** Constitution untouched.

## Plan

[`docs/superpowers/plans/2026-05-01-token-budget-cleanup.md`](docs/superpowers/plans/2026-05-01-token-budget-cleanup.md) — Chunk 1.

## Test plan

- [x] `npm run verify` green
- [x] `check:links` confirms no broken links
- [x] All `feedback_*.md` references intact in MEMORY.md
- [x] All ADR refs preserved in AGENTS.md table
- [ ] Reviewer confirms acceptable detail-loss in MEMORY.md (each rule still discoverable)

🤖 Generated with [Claude Code](https://claude.com/claude-code)

## Comments
_No comments._

## Issue Events

```json
[
  {
    "id": 25068384060,
    "node_id": "HRDE_lADOSNUxQM8AAAABBB6CNc8AAAAF1jEvPA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25068384060",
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
    "created_at": "2026-05-01T11:11:41Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/118",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/118/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/118/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/118/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/118",
      "id": 4364075573,
      "node_id": "PR_kwDOSNUxQM7XZvV9",
      "number": 118,
      "title": "chore(tokens): dedupe always-loaded context",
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
      "created_at": "2026-05-01T11:05:39Z",
      "updated_at": "2026-05-01T11:11:41Z",
      "closed_at": "2026-05-01T11:11:39Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/118",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/118",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/118.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/118.patch",
        "merged_at": "2026-05-01T11:11:39Z"
      },
      "body": "## Summary\n\nChunk 1 of token-budget cleanup. Stacks on #117.\n\nCuts the always-loaded chain (CLAUDE.md + AGENTS.md + MEMORY.md, loaded on every Claude Code session):\n- **CLAUDE.md**: 8.2 KB → 4.7 KB (-43%). Five prose track sections collapsed into one table; agent-class detail moved to AGENTS.md.\n- **AGENTS.md**: 9.8 KB → 7.8 KB (-20%). \"Four classes of agent\" prose blurbs collapsed into one table.\n- **MEMORY.md**: 4.8 KB → 2.3 KB (-52%). Each rule now a true one-line hook per the file's own contract.\n\n**Combined chain: 28 KB → 18.8 KB (-33%).** Constitution untouched.\n\n## Plan\n\n[`docs/superpowers/plans/2026-05-01-token-budget-cleanup.md`](docs/superpowers/plans/2026-05-01-token-budget-cleanup.md) — Chunk 1.\n\n## Test plan\n\n- [x] `npm run verify` green\n- [x] `check:links` confirms no broken links\n- [x] All `feedback_*.md` references intact in MEMORY.md\n- [x] All ADR refs preserved in AGENTS.md table\n- [ ] Reviewer confirms acceptable detail-loss in MEMORY.md (each rule still discoverable)\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/118/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/118/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25068383629,
    "node_id": "CE_lADOSNUxQM8AAAABBB6CNc8AAAAF1jEtjQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25068383629",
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
    "created_at": "2026-05-01T11:11:39Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/118",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/118/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/118/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/118/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/118",
      "id": 4364075573,
      "node_id": "PR_kwDOSNUxQM7XZvV9",
      "number": 118,
      "title": "chore(tokens): dedupe always-loaded context",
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
      "created_at": "2026-05-01T11:05:39Z",
      "updated_at": "2026-05-01T11:11:41Z",
      "closed_at": "2026-05-01T11:11:39Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/118",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/118",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/118.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/118.patch",
        "merged_at": "2026-05-01T11:11:39Z"
      },
      "body": "## Summary\n\nChunk 1 of token-budget cleanup. Stacks on #117.\n\nCuts the always-loaded chain (CLAUDE.md + AGENTS.md + MEMORY.md, loaded on every Claude Code session):\n- **CLAUDE.md**: 8.2 KB → 4.7 KB (-43%). Five prose track sections collapsed into one table; agent-class detail moved to AGENTS.md.\n- **AGENTS.md**: 9.8 KB → 7.8 KB (-20%). \"Four classes of agent\" prose blurbs collapsed into one table.\n- **MEMORY.md**: 4.8 KB → 2.3 KB (-52%). Each rule now a true one-line hook per the file's own contract.\n\n**Combined chain: 28 KB → 18.8 KB (-33%).** Constitution untouched.\n\n## Plan\n\n[`docs/superpowers/plans/2026-05-01-token-budget-cleanup.md`](docs/superpowers/plans/2026-05-01-token-budget-cleanup.md) — Chunk 1.\n\n## Test plan\n\n- [x] `npm run verify` green\n- [x] `check:links` confirms no broken links\n- [x] All `feedback_*.md` references intact in MEMORY.md\n- [x] All ADR refs preserved in AGENTS.md table\n- [ ] Reviewer confirms acceptable detail-loss in MEMORY.md (each rule still discoverable)\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/118/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/118/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25068383612,
    "node_id": "ME_lADOSNUxQM8AAAABBB6CNc8AAAAF1jEtfA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25068383612",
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
    "commit_id": "dc4ba561ae6a500f506635cf3dd0e0d653b54bfa",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/dc4ba561ae6a500f506635cf3dd0e0d653b54bfa",
    "created_at": "2026-05-01T11:11:39Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/118",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/118/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/118/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/118/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/118",
      "id": 4364075573,
      "node_id": "PR_kwDOSNUxQM7XZvV9",
      "number": 118,
      "title": "chore(tokens): dedupe always-loaded context",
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
      "created_at": "2026-05-01T11:05:39Z",
      "updated_at": "2026-05-01T11:11:41Z",
      "closed_at": "2026-05-01T11:11:39Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/118",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/118",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/118.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/118.patch",
        "merged_at": "2026-05-01T11:11:39Z"
      },
      "body": "## Summary\n\nChunk 1 of token-budget cleanup. Stacks on #117.\n\nCuts the always-loaded chain (CLAUDE.md + AGENTS.md + MEMORY.md, loaded on every Claude Code session):\n- **CLAUDE.md**: 8.2 KB → 4.7 KB (-43%). Five prose track sections collapsed into one table; agent-class detail moved to AGENTS.md.\n- **AGENTS.md**: 9.8 KB → 7.8 KB (-20%). \"Four classes of agent\" prose blurbs collapsed into one table.\n- **MEMORY.md**: 4.8 KB → 2.3 KB (-52%). Each rule now a true one-line hook per the file's own contract.\n\n**Combined chain: 28 KB → 18.8 KB (-33%).** Constitution untouched.\n\n## Plan\n\n[`docs/superpowers/plans/2026-05-01-token-budget-cleanup.md`](docs/superpowers/plans/2026-05-01-token-budget-cleanup.md) — Chunk 1.\n\n## Test plan\n\n- [x] `npm run verify` green\n- [x] `check:links` confirms no broken links\n- [x] All `feedback_*.md` references intact in MEMORY.md\n- [x] All ADR refs preserved in AGENTS.md table\n- [ ] Reviewer confirms acceptable detail-loss in MEMORY.md (each rule still discoverable)\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/118/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/118/timeline",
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
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/118",
    "id": 3613848957,
    "node_id": "PR_kwDOSNUxQM7XZvV9",
    "html_url": "https://github.com/Luis85/agentic-workflow/pull/118",
    "diff_url": "https://github.com/Luis85/agentic-workflow/pull/118.diff",
    "patch_url": "https://github.com/Luis85/agentic-workflow/pull/118.patch",
    "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/118",
    "number": 118,
    "state": "closed",
    "locked": false,
    "title": "chore(tokens): dedupe always-loaded context",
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
    "body": "## Summary\n\nChunk 1 of token-budget cleanup. Stacks on #117.\n\nCuts the always-loaded chain (CLAUDE.md + AGENTS.md + MEMORY.md, loaded on every Claude Code session):\n- **CLAUDE.md**: 8.2 KB → 4.7 KB (-43%). Five prose track sections collapsed into one table; agent-class detail moved to AGENTS.md.\n- **AGENTS.md**: 9.8 KB → 7.8 KB (-20%). \"Four classes of agent\" prose blurbs collapsed into one table.\n- **MEMORY.md**: 4.8 KB → 2.3 KB (-52%). Each rule now a true one-line hook per the file's own contract.\n\n**Combined chain: 28 KB → 18.8 KB (-33%).** Constitution untouched.\n\n## Plan\n\n[`docs/superpowers/plans/2026-05-01-token-budget-cleanup.md`](docs/superpowers/plans/2026-05-01-token-budget-cleanup.md) — Chunk 1.\n\n## Test plan\n\n- [x] `npm run verify` green\n- [x] `check:links` confirms no broken links\n- [x] All `feedback_*.md` references intact in MEMORY.md\n- [x] All ADR refs preserved in AGENTS.md table\n- [ ] Reviewer confirms acceptable detail-loss in MEMORY.md (each rule still discoverable)\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
    "created_at": "2026-05-01T11:05:39Z",
    "updated_at": "2026-05-01T11:11:41Z",
    "closed_at": "2026-05-01T11:11:39Z",
    "merged_at": "2026-05-01T11:11:39Z",
    "merge_commit_sha": "dc4ba561ae6a500f506635cf3dd0e0d653b54bfa",
    "assignees": [],
    "requested_reviewers": [],
    "requested_teams": [],
    "labels": [],
    "milestone": null,
    "draft": false,
    "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/118/commits",
    "review_comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/118/comments",
    "review_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/118/comments",
    "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/2ec0cb4e6585fdcdd5cb976605c07464d34320ea",
    "head": {
      "label": "Luis85:chore/dedupe-always-loaded",
      "ref": "chore/dedupe-always-loaded",
      "sha": "2ec0cb4e6585fdcdd5cb976605c07464d34320ea",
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
      "label": "Luis85:chore/token-compress-pass",
      "ref": "chore/token-compress-pass",
      "sha": "47e7938b1e1ee1b50d0f8daf47bb5a24b27461bf",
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
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/118"
      },
      "html": {
        "href": "https://github.com/Luis85/agentic-workflow/pull/118"
      },
      "issue": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/118"
      },
      "comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/118/comments"
      },
      "review_comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/118/comments"
      },
      "review_comment": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}"
      },
      "commits": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/118/commits"
      },
      "statuses": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/2ec0cb4e6585fdcdd5cb976605c07464d34320ea"
      }
    },
    "author_association": "OWNER",
    "auto_merge": null,
    "assignee": null,
    "active_lock_reason": null,
    "commits": 1,
    "changed_files": 3,
    "additions": 149,
    "deletions": 178
  },
  "comments": [],
  "events": [
    {
      "id": 25068384060,
      "node_id": "HRDE_lADOSNUxQM8AAAABBB6CNc8AAAAF1jEvPA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25068384060",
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
      "created_at": "2026-05-01T11:11:41Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/118",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/118/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/118/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/118/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/118",
        "id": 4364075573,
        "node_id": "PR_kwDOSNUxQM7XZvV9",
        "number": 118,
        "title": "chore(tokens): dedupe always-loaded context",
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
        "created_at": "2026-05-01T11:05:39Z",
        "updated_at": "2026-05-01T11:11:41Z",
        "closed_at": "2026-05-01T11:11:39Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/118",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/118",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/118.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/118.patch",
          "merged_at": "2026-05-01T11:11:39Z"
        },
        "body": "## Summary\n\nChunk 1 of token-budget cleanup. Stacks on #117.\n\nCuts the always-loaded chain (CLAUDE.md + AGENTS.md + MEMORY.md, loaded on every Claude Code session):\n- **CLAUDE.md**: 8.2 KB → 4.7 KB (-43%). Five prose track sections collapsed into one table; agent-class detail moved to AGENTS.md.\n- **AGENTS.md**: 9.8 KB → 7.8 KB (-20%). \"Four classes of agent\" prose blurbs collapsed into one table.\n- **MEMORY.md**: 4.8 KB → 2.3 KB (-52%). Each rule now a true one-line hook per the file's own contract.\n\n**Combined chain: 28 KB → 18.8 KB (-33%).** Constitution untouched.\n\n## Plan\n\n[`docs/superpowers/plans/2026-05-01-token-budget-cleanup.md`](docs/superpowers/plans/2026-05-01-token-budget-cleanup.md) — Chunk 1.\n\n## Test plan\n\n- [x] `npm run verify` green\n- [x] `check:links` confirms no broken links\n- [x] All `feedback_*.md` references intact in MEMORY.md\n- [x] All ADR refs preserved in AGENTS.md table\n- [ ] Reviewer confirms acceptable detail-loss in MEMORY.md (each rule still discoverable)\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/118/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/118/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25068383629,
      "node_id": "CE_lADOSNUxQM8AAAABBB6CNc8AAAAF1jEtjQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25068383629",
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
      "created_at": "2026-05-01T11:11:39Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/118",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/118/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/118/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/118/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/118",
        "id": 4364075573,
        "node_id": "PR_kwDOSNUxQM7XZvV9",
        "number": 118,
        "title": "chore(tokens): dedupe always-loaded context",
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
        "created_at": "2026-05-01T11:05:39Z",
        "updated_at": "2026-05-01T11:11:41Z",
        "closed_at": "2026-05-01T11:11:39Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/118",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/118",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/118.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/118.patch",
          "merged_at": "2026-05-01T11:11:39Z"
        },
        "body": "## Summary\n\nChunk 1 of token-budget cleanup. Stacks on #117.\n\nCuts the always-loaded chain (CLAUDE.md + AGENTS.md + MEMORY.md, loaded on every Claude Code session):\n- **CLAUDE.md**: 8.2 KB → 4.7 KB (-43%). Five prose track sections collapsed into one table; agent-class detail moved to AGENTS.md.\n- **AGENTS.md**: 9.8 KB → 7.8 KB (-20%). \"Four classes of agent\" prose blurbs collapsed into one table.\n- **MEMORY.md**: 4.8 KB → 2.3 KB (-52%). Each rule now a true one-line hook per the file's own contract.\n\n**Combined chain: 28 KB → 18.8 KB (-33%).** Constitution untouched.\n\n## Plan\n\n[`docs/superpowers/plans/2026-05-01-token-budget-cleanup.md`](docs/superpowers/plans/2026-05-01-token-budget-cleanup.md) — Chunk 1.\n\n## Test plan\n\n- [x] `npm run verify` green\n- [x] `check:links` confirms no broken links\n- [x] All `feedback_*.md` references intact in MEMORY.md\n- [x] All ADR refs preserved in AGENTS.md table\n- [ ] Reviewer confirms acceptable detail-loss in MEMORY.md (each rule still discoverable)\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/118/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/118/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25068383612,
      "node_id": "ME_lADOSNUxQM8AAAABBB6CNc8AAAAF1jEtfA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25068383612",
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
      "commit_id": "dc4ba561ae6a500f506635cf3dd0e0d653b54bfa",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/dc4ba561ae6a500f506635cf3dd0e0d653b54bfa",
      "created_at": "2026-05-01T11:11:39Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/118",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/118/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/118/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/118/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/118",
        "id": 4364075573,
        "node_id": "PR_kwDOSNUxQM7XZvV9",
        "number": 118,
        "title": "chore(tokens): dedupe always-loaded context",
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
        "created_at": "2026-05-01T11:05:39Z",
        "updated_at": "2026-05-01T11:11:41Z",
        "closed_at": "2026-05-01T11:11:39Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/118",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/118",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/118.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/118.patch",
          "merged_at": "2026-05-01T11:11:39Z"
        },
        "body": "## Summary\n\nChunk 1 of token-budget cleanup. Stacks on #117.\n\nCuts the always-loaded chain (CLAUDE.md + AGENTS.md + MEMORY.md, loaded on every Claude Code session):\n- **CLAUDE.md**: 8.2 KB → 4.7 KB (-43%). Five prose track sections collapsed into one table; agent-class detail moved to AGENTS.md.\n- **AGENTS.md**: 9.8 KB → 7.8 KB (-20%). \"Four classes of agent\" prose blurbs collapsed into one table.\n- **MEMORY.md**: 4.8 KB → 2.3 KB (-52%). Each rule now a true one-line hook per the file's own contract.\n\n**Combined chain: 28 KB → 18.8 KB (-33%).** Constitution untouched.\n\n## Plan\n\n[`docs/superpowers/plans/2026-05-01-token-budget-cleanup.md`](docs/superpowers/plans/2026-05-01-token-budget-cleanup.md) — Chunk 1.\n\n## Test plan\n\n- [x] `npm run verify` green\n- [x] `check:links` confirms no broken links\n- [x] All `feedback_*.md` references intact in MEMORY.md\n- [x] All ADR refs preserved in AGENTS.md table\n- [ ] Reviewer confirms acceptable detail-loss in MEMORY.md (each rule still discoverable)\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/118/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/118/timeline",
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
