---
number: 194
kind: issue
type: issue
type_locked: false
title: "docs(P2): Cross-tool walkthroughs for non-Claude users (Cursor/Aider/Codex/Copilot/Gemini)"
aliases:
  - "docs(P2): Cross-tool walkthroughs for non-Claude users (Cursor/Aider/Codex/Copilot/Gemini)"
state: closed
state_reason: completed
url: https://github.com/Luis85/agentic-workflow/issues/194
author: Luis85
labels:
  - documentation
  - enhancement
  - P2
  - roadmap:cross-tool-adapters
milestone: null
assignees: []
created_at: 2026-05-02T11:41:19Z
updated_at: 2026-05-05T18:49:48Z
closed_at: 2026-05-02T14:23:55Z
comments_count: 1
events_count: 5
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: null
merged: null
merged_at: null
merge_commit_sha: null
base_ref: null
head_ref: null
review_count: null
review_comments_count: null
commit_count: null
changed_files: null
additions: null
deletions: null
tags:
  - documentation
  - enhancement
  - P2
  - roadmap:cross-tool-adapters
  - kind/issue
  - type/issue
  - status/cancelled
---

# docs(P2): Cross-tool walkthroughs for non-Claude users (Cursor/Aider/Codex/Copilot/Gemini)

Source: https://github.com/Luis85/agentic-workflow/issues/194

## Body

**Severity:** P2 — README hero claims unsupported reality.

## Problem

`README.md` and `sites/index.html` claim Specorator works with 6+ AI tools (Claude Code, Codex, Cursor, Aider, Copilot, Gemini). Reality:

- Conductor skills (`/orchestrate`, `/discovery:start`, etc.) are Claude Code slash commands.
- Subagents (`.claude/agents/*.md`) are Claude Code-specific; tool restriction lists are CC schema.
- Skills (`.claude/skills/*/SKILL.md`) load via Claude Code's Skill tool.
- `AGENTS.md` is the cross-tool root context, but it points at Claude-specific surfaces for the actual workflow execution.
- `.codex/README.md` exists but documents only the review-loop pattern, not stage execution.
- No Cursor/Aider/Gemini-specific walkthrough.

A new adopter on Cursor lands on the README, sees "works with 6+ tools", finds no concrete entry path, and bounces.

## Impact

- Trust erosion — claimed support without a walkthrough.
- v0.6 (#91) adds cross-tool adapters (T-V06-005..007) — pre-supposes the docs problem is solved.
- v1.0 (#92) freezes tool surface — needs each claimed tool documented end-to-end.

## Acceptance

- [ ] Per claimed tool (Cursor, Aider, Codex, Copilot, Gemini), one stepwise guide under `docs/cross-tool/<tool>.md`.
- [ ] Each guide covers: Stage 1–3 entry, how to invoke specialist roles, where artifacts land, how to run `verify`.
- [ ] `README.md` hero reduces tool list to those with a real walkthrough; remaining are "experimental".
- [ ] `sites/index.html` matches.
- [ ] Coordinated with v0.6 PR-C (#177) cross-tool adapter work.

## Pointers

- [`README.md`](https://github.com/Luis85/agentic-workflow/blob/main/README.md) lines 140-145, 418-425
- [`AGENTS.md`](https://github.com/Luis85/agentic-workflow/blob/main/AGENTS.md)
- [`.codex/README.md`](https://github.com/Luis85/agentic-workflow/blob/main/.codex/README.md)
- [`sites/index.html`](https://github.com/Luis85/agentic-workflow/blob/main/sites/index.html)

Relates to #91 (v0.6 PR-C cross-tool adapters) and #92 (v1.0 doc polish).

## Comments

### Comment 4364019286

- Author: Luis85
- Created: 2026-05-02T14:23:55Z
- Updated: 2026-05-02T14:23:55Z
- URL: https://github.com/Luis85/agentic-workflow/issues/194#issuecomment-4364019286

Closed by merged PR #219.

Acceptance review:
- Added stepwise guides for Codex, Cursor, Aider, Copilot, and Gemini under `docs/cross-tool/`.
- Each guide covers Stage 1-3 entry, specialist-role invocation, artifact locations, and `npm run verify`.
- README and `sites/index.html` now describe Claude Code as first-class and the other tools as walkthrough-backed Markdown flows rather than unsupported native command runtimes.
- Coordinated with v0.6 scope by leaving native adapters as roadmap work and documenting the current non-Claude path.

Verification on PR #219: `npm run verify:changed`, `npm run verify`, CI green.

## Issue Events

```json
[
  {
    "id": 25189853175,
    "node_id": "LE_lADOSNUxQM8AAAABBGaSSM8AAAAF3W6n9w",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25189853175",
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
    "event": "labeled",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-05-05T18:49:48Z",
    "label": {
      "name": "roadmap:cross-tool-adapters",
      "color": "22d3ee"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/194",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/194/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/194/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/194/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/194",
      "id": 4368798280,
      "node_id": "I_kwDOSNUxQM8AAAABBGaSSA",
      "number": 194,
      "title": "docs(P2): Cross-tool walkthroughs for non-Claude users (Cursor/Aider/Codex/Copilot/Gemini)",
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
      "labels": [
        {
          "id": 10796282324,
          "node_id": "LA_kwDOSNUxQM8AAAACg4Ix1A",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/documentation",
          "name": "documentation",
          "color": "0075ca",
          "default": true,
          "description": "Improvements or additions to documentation"
        },
        {
          "id": 10796282344,
          "node_id": "LA_kwDOSNUxQM8AAAACg4Ix6A",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/enhancement",
          "name": "enhancement",
          "color": "a2eeef",
          "default": true,
          "description": "New feature or request"
        },
        {
          "id": 10845759289,
          "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
          "name": "P2",
          "color": "d93f0b",
          "default": false,
          "description": "High / next-up, important but not blocking"
        },
        {
          "id": 10872207102,
          "node_id": "LA_kwDOSNUxQM8AAAACiAi2_g",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:cross-tool-adapters",
          "name": "roadmap:cross-tool-adapters",
          "color": "22d3ee",
          "default": false,
          "description": "First-class Copilot, Codex, Cursor, Aider adapters; AGENTS.md stays canonical"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 1,
      "created_at": "2026-05-02T11:41:19Z",
      "updated_at": "2026-05-05T18:49:48Z",
      "closed_at": "2026-05-02T14:23:55Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "sub_issues_summary": {
        "total": 0,
        "completed": 0,
        "percent_completed": 0
      },
      "issue_dependencies_summary": {
        "blocked_by": 0,
        "total_blocked_by": 0,
        "blocking": 0,
        "total_blocking": 0
      },
      "body": "**Severity:** P2 — README hero claims unsupported reality.\n\n## Problem\n\n`README.md` and `sites/index.html` claim Specorator works with 6+ AI tools (Claude Code, Codex, Cursor, Aider, Copilot, Gemini). Reality:\n\n- Conductor skills (`/orchestrate`, `/discovery:start`, etc.) are Claude Code slash commands.\n- Subagents (`.claude/agents/*.md`) are Claude Code-specific; tool restriction lists are CC schema.\n- Skills (`.claude/skills/*/SKILL.md`) load via Claude Code's Skill tool.\n- `AGENTS.md` is the cross-tool root context, but it points at Claude-specific surfaces for the actual workflow execution.\n- `.codex/README.md` exists but documents only the review-loop pattern, not stage execution.\n- No Cursor/Aider/Gemini-specific walkthrough.\n\nA new adopter on Cursor lands on the README, sees \"works with 6+ tools\", finds no concrete entry path, and bounces.\n\n## Impact\n\n- Trust erosion — claimed support without a walkthrough.\n- v0.6 (#91) adds cross-tool adapters (T-V06-005..007) — pre-supposes the docs problem is solved.\n- v1.0 (#92) freezes tool surface — needs each claimed tool documented end-to-end.\n\n## Acceptance\n\n- [ ] Per claimed tool (Cursor, Aider, Codex, Copilot, Gemini), one stepwise guide under `docs/cross-tool/<tool>.md`.\n- [ ] Each guide covers: Stage 1–3 entry, how to invoke specialist roles, where artifacts land, how to run `verify`.\n- [ ] `README.md` hero reduces tool list to those with a real walkthrough; remaining are \"experimental\".\n- [ ] `sites/index.html` matches.\n- [ ] Coordinated with v0.6 PR-C (#177) cross-tool adapter work.\n\n## Pointers\n\n- [`README.md`](https://github.com/Luis85/agentic-workflow/blob/main/README.md) lines 140-145, 418-425\n- [`AGENTS.md`](https://github.com/Luis85/agentic-workflow/blob/main/AGENTS.md)\n- [`.codex/README.md`](https://github.com/Luis85/agentic-workflow/blob/main/.codex/README.md)\n- [`sites/index.html`](https://github.com/Luis85/agentic-workflow/blob/main/sites/index.html)\n\nRelates to #91 (v0.6 PR-C cross-tool adapters) and #92 (v1.0 doc polish).\n",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/194/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/194/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25094737005,
    "node_id": "CE_lADOSNUxQM8AAAABBGaSSM8AAAAF18NMbQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25094737005",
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
    "created_at": "2026-05-02T14:23:55Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/194",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/194/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/194/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/194/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/194",
      "id": 4368798280,
      "node_id": "I_kwDOSNUxQM8AAAABBGaSSA",
      "number": 194,
      "title": "docs(P2): Cross-tool walkthroughs for non-Claude users (Cursor/Aider/Codex/Copilot/Gemini)",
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
      "labels": [
        {
          "id": 10796282324,
          "node_id": "LA_kwDOSNUxQM8AAAACg4Ix1A",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/documentation",
          "name": "documentation",
          "color": "0075ca",
          "default": true,
          "description": "Improvements or additions to documentation"
        },
        {
          "id": 10796282344,
          "node_id": "LA_kwDOSNUxQM8AAAACg4Ix6A",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/enhancement",
          "name": "enhancement",
          "color": "a2eeef",
          "default": true,
          "description": "New feature or request"
        },
        {
          "id": 10845759289,
          "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
          "name": "P2",
          "color": "d93f0b",
          "default": false,
          "description": "High / next-up, important but not blocking"
        },
        {
          "id": 10872207102,
          "node_id": "LA_kwDOSNUxQM8AAAACiAi2_g",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:cross-tool-adapters",
          "name": "roadmap:cross-tool-adapters",
          "color": "22d3ee",
          "default": false,
          "description": "First-class Copilot, Codex, Cursor, Aider adapters; AGENTS.md stays canonical"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 1,
      "created_at": "2026-05-02T11:41:19Z",
      "updated_at": "2026-05-05T18:49:48Z",
      "closed_at": "2026-05-02T14:23:55Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "sub_issues_summary": {
        "total": 0,
        "completed": 0,
        "percent_completed": 0
      },
      "issue_dependencies_summary": {
        "blocked_by": 0,
        "total_blocked_by": 0,
        "blocking": 0,
        "total_blocking": 0
      },
      "body": "**Severity:** P2 — README hero claims unsupported reality.\n\n## Problem\n\n`README.md` and `sites/index.html` claim Specorator works with 6+ AI tools (Claude Code, Codex, Cursor, Aider, Copilot, Gemini). Reality:\n\n- Conductor skills (`/orchestrate`, `/discovery:start`, etc.) are Claude Code slash commands.\n- Subagents (`.claude/agents/*.md`) are Claude Code-specific; tool restriction lists are CC schema.\n- Skills (`.claude/skills/*/SKILL.md`) load via Claude Code's Skill tool.\n- `AGENTS.md` is the cross-tool root context, but it points at Claude-specific surfaces for the actual workflow execution.\n- `.codex/README.md` exists but documents only the review-loop pattern, not stage execution.\n- No Cursor/Aider/Gemini-specific walkthrough.\n\nA new adopter on Cursor lands on the README, sees \"works with 6+ tools\", finds no concrete entry path, and bounces.\n\n## Impact\n\n- Trust erosion — claimed support without a walkthrough.\n- v0.6 (#91) adds cross-tool adapters (T-V06-005..007) — pre-supposes the docs problem is solved.\n- v1.0 (#92) freezes tool surface — needs each claimed tool documented end-to-end.\n\n## Acceptance\n\n- [ ] Per claimed tool (Cursor, Aider, Codex, Copilot, Gemini), one stepwise guide under `docs/cross-tool/<tool>.md`.\n- [ ] Each guide covers: Stage 1–3 entry, how to invoke specialist roles, where artifacts land, how to run `verify`.\n- [ ] `README.md` hero reduces tool list to those with a real walkthrough; remaining are \"experimental\".\n- [ ] `sites/index.html` matches.\n- [ ] Coordinated with v0.6 PR-C (#177) cross-tool adapter work.\n\n## Pointers\n\n- [`README.md`](https://github.com/Luis85/agentic-workflow/blob/main/README.md) lines 140-145, 418-425\n- [`AGENTS.md`](https://github.com/Luis85/agentic-workflow/blob/main/AGENTS.md)\n- [`.codex/README.md`](https://github.com/Luis85/agentic-workflow/blob/main/.codex/README.md)\n- [`sites/index.html`](https://github.com/Luis85/agentic-workflow/blob/main/sites/index.html)\n\nRelates to #91 (v0.6 PR-C cross-tool adapters) and #92 (v1.0 doc polish).\n",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/194/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/194/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25094320615,
    "node_id": "LE_lADOSNUxQM8AAAABBGaSSM8AAAAF17zx5w",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25094320615",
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
    "event": "labeled",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-05-02T13:41:34Z",
    "label": {
      "name": "P2",
      "color": "d93f0b"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/194",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/194/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/194/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/194/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/194",
      "id": 4368798280,
      "node_id": "I_kwDOSNUxQM8AAAABBGaSSA",
      "number": 194,
      "title": "docs(P2): Cross-tool walkthroughs for non-Claude users (Cursor/Aider/Codex/Copilot/Gemini)",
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
      "labels": [
        {
          "id": 10796282324,
          "node_id": "LA_kwDOSNUxQM8AAAACg4Ix1A",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/documentation",
          "name": "documentation",
          "color": "0075ca",
          "default": true,
          "description": "Improvements or additions to documentation"
        },
        {
          "id": 10796282344,
          "node_id": "LA_kwDOSNUxQM8AAAACg4Ix6A",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/enhancement",
          "name": "enhancement",
          "color": "a2eeef",
          "default": true,
          "description": "New feature or request"
        },
        {
          "id": 10845759289,
          "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
          "name": "P2",
          "color": "d93f0b",
          "default": false,
          "description": "High / next-up, important but not blocking"
        },
        {
          "id": 10872207102,
          "node_id": "LA_kwDOSNUxQM8AAAACiAi2_g",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:cross-tool-adapters",
          "name": "roadmap:cross-tool-adapters",
          "color": "22d3ee",
          "default": false,
          "description": "First-class Copilot, Codex, Cursor, Aider adapters; AGENTS.md stays canonical"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 1,
      "created_at": "2026-05-02T11:41:19Z",
      "updated_at": "2026-05-05T18:49:48Z",
      "closed_at": "2026-05-02T14:23:55Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "sub_issues_summary": {
        "total": 0,
        "completed": 0,
        "percent_completed": 0
      },
      "issue_dependencies_summary": {
        "blocked_by": 0,
        "total_blocked_by": 0,
        "blocking": 0,
        "total_blocking": 0
      },
      "body": "**Severity:** P2 — README hero claims unsupported reality.\n\n## Problem\n\n`README.md` and `sites/index.html` claim Specorator works with 6+ AI tools (Claude Code, Codex, Cursor, Aider, Copilot, Gemini). Reality:\n\n- Conductor skills (`/orchestrate`, `/discovery:start`, etc.) are Claude Code slash commands.\n- Subagents (`.claude/agents/*.md`) are Claude Code-specific; tool restriction lists are CC schema.\n- Skills (`.claude/skills/*/SKILL.md`) load via Claude Code's Skill tool.\n- `AGENTS.md` is the cross-tool root context, but it points at Claude-specific surfaces for the actual workflow execution.\n- `.codex/README.md` exists but documents only the review-loop pattern, not stage execution.\n- No Cursor/Aider/Gemini-specific walkthrough.\n\nA new adopter on Cursor lands on the README, sees \"works with 6+ tools\", finds no concrete entry path, and bounces.\n\n## Impact\n\n- Trust erosion — claimed support without a walkthrough.\n- v0.6 (#91) adds cross-tool adapters (T-V06-005..007) — pre-supposes the docs problem is solved.\n- v1.0 (#92) freezes tool surface — needs each claimed tool documented end-to-end.\n\n## Acceptance\n\n- [ ] Per claimed tool (Cursor, Aider, Codex, Copilot, Gemini), one stepwise guide under `docs/cross-tool/<tool>.md`.\n- [ ] Each guide covers: Stage 1–3 entry, how to invoke specialist roles, where artifacts land, how to run `verify`.\n- [ ] `README.md` hero reduces tool list to those with a real walkthrough; remaining are \"experimental\".\n- [ ] `sites/index.html` matches.\n- [ ] Coordinated with v0.6 PR-C (#177) cross-tool adapter work.\n\n## Pointers\n\n- [`README.md`](https://github.com/Luis85/agentic-workflow/blob/main/README.md) lines 140-145, 418-425\n- [`AGENTS.md`](https://github.com/Luis85/agentic-workflow/blob/main/AGENTS.md)\n- [`.codex/README.md`](https://github.com/Luis85/agentic-workflow/blob/main/.codex/README.md)\n- [`sites/index.html`](https://github.com/Luis85/agentic-workflow/blob/main/sites/index.html)\n\nRelates to #91 (v0.6 PR-C cross-tool adapters) and #92 (v1.0 doc polish).\n",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/194/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/194/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25093250905,
    "node_id": "LE_lADOSNUxQM8AAAABBGaSSM8AAAAF16yfWQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25093250905",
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
    "event": "labeled",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-05-02T11:41:21Z",
    "label": {
      "name": "enhancement",
      "color": "a2eeef"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/194",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/194/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/194/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/194/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/194",
      "id": 4368798280,
      "node_id": "I_kwDOSNUxQM8AAAABBGaSSA",
      "number": 194,
      "title": "docs(P2): Cross-tool walkthroughs for non-Claude users (Cursor/Aider/Codex/Copilot/Gemini)",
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
      "labels": [
        {
          "id": 10796282324,
          "node_id": "LA_kwDOSNUxQM8AAAACg4Ix1A",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/documentation",
          "name": "documentation",
          "color": "0075ca",
          "default": true,
          "description": "Improvements or additions to documentation"
        },
        {
          "id": 10796282344,
          "node_id": "LA_kwDOSNUxQM8AAAACg4Ix6A",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/enhancement",
          "name": "enhancement",
          "color": "a2eeef",
          "default": true,
          "description": "New feature or request"
        },
        {
          "id": 10845759289,
          "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
          "name": "P2",
          "color": "d93f0b",
          "default": false,
          "description": "High / next-up, important but not blocking"
        },
        {
          "id": 10872207102,
          "node_id": "LA_kwDOSNUxQM8AAAACiAi2_g",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:cross-tool-adapters",
          "name": "roadmap:cross-tool-adapters",
          "color": "22d3ee",
          "default": false,
          "description": "First-class Copilot, Codex, Cursor, Aider adapters; AGENTS.md stays canonical"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 1,
      "created_at": "2026-05-02T11:41:19Z",
      "updated_at": "2026-05-05T18:49:48Z",
      "closed_at": "2026-05-02T14:23:55Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "sub_issues_summary": {
        "total": 0,
        "completed": 0,
        "percent_completed": 0
      },
      "issue_dependencies_summary": {
        "blocked_by": 0,
        "total_blocked_by": 0,
        "blocking": 0,
        "total_blocking": 0
      },
      "body": "**Severity:** P2 — README hero claims unsupported reality.\n\n## Problem\n\n`README.md` and `sites/index.html` claim Specorator works with 6+ AI tools (Claude Code, Codex, Cursor, Aider, Copilot, Gemini). Reality:\n\n- Conductor skills (`/orchestrate`, `/discovery:start`, etc.) are Claude Code slash commands.\n- Subagents (`.claude/agents/*.md`) are Claude Code-specific; tool restriction lists are CC schema.\n- Skills (`.claude/skills/*/SKILL.md`) load via Claude Code's Skill tool.\n- `AGENTS.md` is the cross-tool root context, but it points at Claude-specific surfaces for the actual workflow execution.\n- `.codex/README.md` exists but documents only the review-loop pattern, not stage execution.\n- No Cursor/Aider/Gemini-specific walkthrough.\n\nA new adopter on Cursor lands on the README, sees \"works with 6+ tools\", finds no concrete entry path, and bounces.\n\n## Impact\n\n- Trust erosion — claimed support without a walkthrough.\n- v0.6 (#91) adds cross-tool adapters (T-V06-005..007) — pre-supposes the docs problem is solved.\n- v1.0 (#92) freezes tool surface — needs each claimed tool documented end-to-end.\n\n## Acceptance\n\n- [ ] Per claimed tool (Cursor, Aider, Codex, Copilot, Gemini), one stepwise guide under `docs/cross-tool/<tool>.md`.\n- [ ] Each guide covers: Stage 1–3 entry, how to invoke specialist roles, where artifacts land, how to run `verify`.\n- [ ] `README.md` hero reduces tool list to those with a real walkthrough; remaining are \"experimental\".\n- [ ] `sites/index.html` matches.\n- [ ] Coordinated with v0.6 PR-C (#177) cross-tool adapter work.\n\n## Pointers\n\n- [`README.md`](https://github.com/Luis85/agentic-workflow/blob/main/README.md) lines 140-145, 418-425\n- [`AGENTS.md`](https://github.com/Luis85/agentic-workflow/blob/main/AGENTS.md)\n- [`.codex/README.md`](https://github.com/Luis85/agentic-workflow/blob/main/.codex/README.md)\n- [`sites/index.html`](https://github.com/Luis85/agentic-workflow/blob/main/sites/index.html)\n\nRelates to #91 (v0.6 PR-C cross-tool adapters) and #92 (v1.0 doc polish).\n",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/194/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/194/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25093250890,
    "node_id": "LE_lADOSNUxQM8AAAABBGaSSM8AAAAF16yfSg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25093250890",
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
    "event": "labeled",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-05-02T11:41:20Z",
    "label": {
      "name": "documentation",
      "color": "0075ca"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/194",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/194/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/194/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/194/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/194",
      "id": 4368798280,
      "node_id": "I_kwDOSNUxQM8AAAABBGaSSA",
      "number": 194,
      "title": "docs(P2): Cross-tool walkthroughs for non-Claude users (Cursor/Aider/Codex/Copilot/Gemini)",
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
      "labels": [
        {
          "id": 10796282324,
          "node_id": "LA_kwDOSNUxQM8AAAACg4Ix1A",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/documentation",
          "name": "documentation",
          "color": "0075ca",
          "default": true,
          "description": "Improvements or additions to documentation"
        },
        {
          "id": 10796282344,
          "node_id": "LA_kwDOSNUxQM8AAAACg4Ix6A",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/enhancement",
          "name": "enhancement",
          "color": "a2eeef",
          "default": true,
          "description": "New feature or request"
        },
        {
          "id": 10845759289,
          "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
          "name": "P2",
          "color": "d93f0b",
          "default": false,
          "description": "High / next-up, important but not blocking"
        },
        {
          "id": 10872207102,
          "node_id": "LA_kwDOSNUxQM8AAAACiAi2_g",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:cross-tool-adapters",
          "name": "roadmap:cross-tool-adapters",
          "color": "22d3ee",
          "default": false,
          "description": "First-class Copilot, Codex, Cursor, Aider adapters; AGENTS.md stays canonical"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 1,
      "created_at": "2026-05-02T11:41:19Z",
      "updated_at": "2026-05-05T18:49:48Z",
      "closed_at": "2026-05-02T14:23:55Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "sub_issues_summary": {
        "total": 0,
        "completed": 0,
        "percent_completed": 0
      },
      "issue_dependencies_summary": {
        "blocked_by": 0,
        "total_blocked_by": 0,
        "blocking": 0,
        "total_blocking": 0
      },
      "body": "**Severity:** P2 — README hero claims unsupported reality.\n\n## Problem\n\n`README.md` and `sites/index.html` claim Specorator works with 6+ AI tools (Claude Code, Codex, Cursor, Aider, Copilot, Gemini). Reality:\n\n- Conductor skills (`/orchestrate`, `/discovery:start`, etc.) are Claude Code slash commands.\n- Subagents (`.claude/agents/*.md`) are Claude Code-specific; tool restriction lists are CC schema.\n- Skills (`.claude/skills/*/SKILL.md`) load via Claude Code's Skill tool.\n- `AGENTS.md` is the cross-tool root context, but it points at Claude-specific surfaces for the actual workflow execution.\n- `.codex/README.md` exists but documents only the review-loop pattern, not stage execution.\n- No Cursor/Aider/Gemini-specific walkthrough.\n\nA new adopter on Cursor lands on the README, sees \"works with 6+ tools\", finds no concrete entry path, and bounces.\n\n## Impact\n\n- Trust erosion — claimed support without a walkthrough.\n- v0.6 (#91) adds cross-tool adapters (T-V06-005..007) — pre-supposes the docs problem is solved.\n- v1.0 (#92) freezes tool surface — needs each claimed tool documented end-to-end.\n\n## Acceptance\n\n- [ ] Per claimed tool (Cursor, Aider, Codex, Copilot, Gemini), one stepwise guide under `docs/cross-tool/<tool>.md`.\n- [ ] Each guide covers: Stage 1–3 entry, how to invoke specialist roles, where artifacts land, how to run `verify`.\n- [ ] `README.md` hero reduces tool list to those with a real walkthrough; remaining are \"experimental\".\n- [ ] `sites/index.html` matches.\n- [ ] Coordinated with v0.6 PR-C (#177) cross-tool adapter work.\n\n## Pointers\n\n- [`README.md`](https://github.com/Luis85/agentic-workflow/blob/main/README.md) lines 140-145, 418-425\n- [`AGENTS.md`](https://github.com/Luis85/agentic-workflow/blob/main/AGENTS.md)\n- [`.codex/README.md`](https://github.com/Luis85/agentic-workflow/blob/main/.codex/README.md)\n- [`sites/index.html`](https://github.com/Luis85/agentic-workflow/blob/main/sites/index.html)\n\nRelates to #91 (v0.6 PR-C cross-tool adapters) and #92 (v1.0 doc polish).\n",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/194/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/194/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  }
]
```

## Raw API Payload

<details>
<summary>JSON snapshot</summary>

```json
{
  "type": "issue",
  "item": {
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/194",
    "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
    "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/194/labels{/name}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/194/comments",
    "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/194/events",
    "html_url": "https://github.com/Luis85/agentic-workflow/issues/194",
    "id": 4368798280,
    "node_id": "I_kwDOSNUxQM8AAAABBGaSSA",
    "number": 194,
    "title": "docs(P2): Cross-tool walkthroughs for non-Claude users (Cursor/Aider/Codex/Copilot/Gemini)",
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
    "labels": [
      {
        "id": 10796282324,
        "node_id": "LA_kwDOSNUxQM8AAAACg4Ix1A",
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/documentation",
        "name": "documentation",
        "color": "0075ca",
        "default": true,
        "description": "Improvements or additions to documentation"
      },
      {
        "id": 10796282344,
        "node_id": "LA_kwDOSNUxQM8AAAACg4Ix6A",
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/enhancement",
        "name": "enhancement",
        "color": "a2eeef",
        "default": true,
        "description": "New feature or request"
      },
      {
        "id": 10845759289,
        "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
        "name": "P2",
        "color": "d93f0b",
        "default": false,
        "description": "High / next-up, important but not blocking"
      },
      {
        "id": 10872207102,
        "node_id": "LA_kwDOSNUxQM8AAAACiAi2_g",
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:cross-tool-adapters",
        "name": "roadmap:cross-tool-adapters",
        "color": "22d3ee",
        "default": false,
        "description": "First-class Copilot, Codex, Cursor, Aider adapters; AGENTS.md stays canonical"
      }
    ],
    "state": "closed",
    "locked": false,
    "assignees": [],
    "milestone": null,
    "comments": 1,
    "created_at": "2026-05-02T11:41:19Z",
    "updated_at": "2026-05-05T18:49:48Z",
    "closed_at": "2026-05-02T14:23:55Z",
    "assignee": null,
    "author_association": "OWNER",
    "active_lock_reason": null,
    "sub_issues_summary": {
      "total": 0,
      "completed": 0,
      "percent_completed": 0
    },
    "issue_dependencies_summary": {
      "blocked_by": 0,
      "total_blocked_by": 0,
      "blocking": 0,
      "total_blocking": 0
    },
    "body": "**Severity:** P2 — README hero claims unsupported reality.\n\n## Problem\n\n`README.md` and `sites/index.html` claim Specorator works with 6+ AI tools (Claude Code, Codex, Cursor, Aider, Copilot, Gemini). Reality:\n\n- Conductor skills (`/orchestrate`, `/discovery:start`, etc.) are Claude Code slash commands.\n- Subagents (`.claude/agents/*.md`) are Claude Code-specific; tool restriction lists are CC schema.\n- Skills (`.claude/skills/*/SKILL.md`) load via Claude Code's Skill tool.\n- `AGENTS.md` is the cross-tool root context, but it points at Claude-specific surfaces for the actual workflow execution.\n- `.codex/README.md` exists but documents only the review-loop pattern, not stage execution.\n- No Cursor/Aider/Gemini-specific walkthrough.\n\nA new adopter on Cursor lands on the README, sees \"works with 6+ tools\", finds no concrete entry path, and bounces.\n\n## Impact\n\n- Trust erosion — claimed support without a walkthrough.\n- v0.6 (#91) adds cross-tool adapters (T-V06-005..007) — pre-supposes the docs problem is solved.\n- v1.0 (#92) freezes tool surface — needs each claimed tool documented end-to-end.\n\n## Acceptance\n\n- [ ] Per claimed tool (Cursor, Aider, Codex, Copilot, Gemini), one stepwise guide under `docs/cross-tool/<tool>.md`.\n- [ ] Each guide covers: Stage 1–3 entry, how to invoke specialist roles, where artifacts land, how to run `verify`.\n- [ ] `README.md` hero reduces tool list to those with a real walkthrough; remaining are \"experimental\".\n- [ ] `sites/index.html` matches.\n- [ ] Coordinated with v0.6 PR-C (#177) cross-tool adapter work.\n\n## Pointers\n\n- [`README.md`](https://github.com/Luis85/agentic-workflow/blob/main/README.md) lines 140-145, 418-425\n- [`AGENTS.md`](https://github.com/Luis85/agentic-workflow/blob/main/AGENTS.md)\n- [`.codex/README.md`](https://github.com/Luis85/agentic-workflow/blob/main/.codex/README.md)\n- [`sites/index.html`](https://github.com/Luis85/agentic-workflow/blob/main/sites/index.html)\n\nRelates to #91 (v0.6 PR-C cross-tool adapters) and #92 (v1.0 doc polish).\n",
    "closed_by": {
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
    "reactions": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/194/reactions",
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
    "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/194/timeline",
    "performed_via_github_app": null,
    "state_reason": "completed",
    "pinned_comment": null
  },
  "comments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4364019286",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/194#issuecomment-4364019286",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/194",
      "id": 4364019286,
      "node_id": "IC_kwDOSNUxQM8AAAABBB2mVg",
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
      "created_at": "2026-05-02T14:23:55Z",
      "updated_at": "2026-05-02T14:23:55Z",
      "body": "Closed by merged PR #219.\n\nAcceptance review:\n- Added stepwise guides for Codex, Cursor, Aider, Copilot, and Gemini under `docs/cross-tool/`.\n- Each guide covers Stage 1-3 entry, specialist-role invocation, artifact locations, and `npm run verify`.\n- README and `sites/index.html` now describe Claude Code as first-class and the other tools as walkthrough-backed Markdown flows rather than unsupported native command runtimes.\n- Coordinated with v0.6 scope by leaving native adapters as roadmap work and documenting the current non-Claude path.\n\nVerification on PR #219: `npm run verify:changed`, `npm run verify`, CI green.",
      "author_association": "OWNER",
      "pin": null,
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4364019286/reactions",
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
    }
  ],
  "events": [
    {
      "id": 25189853175,
      "node_id": "LE_lADOSNUxQM8AAAABBGaSSM8AAAAF3W6n9w",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25189853175",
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
      "event": "labeled",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-05-05T18:49:48Z",
      "label": {
        "name": "roadmap:cross-tool-adapters",
        "color": "22d3ee"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/194",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/194/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/194/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/194/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/194",
        "id": 4368798280,
        "node_id": "I_kwDOSNUxQM8AAAABBGaSSA",
        "number": 194,
        "title": "docs(P2): Cross-tool walkthroughs for non-Claude users (Cursor/Aider/Codex/Copilot/Gemini)",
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
        "labels": [
          {
            "id": 10796282324,
            "node_id": "LA_kwDOSNUxQM8AAAACg4Ix1A",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/documentation",
            "name": "documentation",
            "color": "0075ca",
            "default": true,
            "description": "Improvements or additions to documentation"
          },
          {
            "id": 10796282344,
            "node_id": "LA_kwDOSNUxQM8AAAACg4Ix6A",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/enhancement",
            "name": "enhancement",
            "color": "a2eeef",
            "default": true,
            "description": "New feature or request"
          },
          {
            "id": 10845759289,
            "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
            "name": "P2",
            "color": "d93f0b",
            "default": false,
            "description": "High / next-up, important but not blocking"
          },
          {
            "id": 10872207102,
            "node_id": "LA_kwDOSNUxQM8AAAACiAi2_g",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:cross-tool-adapters",
            "name": "roadmap:cross-tool-adapters",
            "color": "22d3ee",
            "default": false,
            "description": "First-class Copilot, Codex, Cursor, Aider adapters; AGENTS.md stays canonical"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 1,
        "created_at": "2026-05-02T11:41:19Z",
        "updated_at": "2026-05-05T18:49:48Z",
        "closed_at": "2026-05-02T14:23:55Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "sub_issues_summary": {
          "total": 0,
          "completed": 0,
          "percent_completed": 0
        },
        "issue_dependencies_summary": {
          "blocked_by": 0,
          "total_blocked_by": 0,
          "blocking": 0,
          "total_blocking": 0
        },
        "body": "**Severity:** P2 — README hero claims unsupported reality.\n\n## Problem\n\n`README.md` and `sites/index.html` claim Specorator works with 6+ AI tools (Claude Code, Codex, Cursor, Aider, Copilot, Gemini). Reality:\n\n- Conductor skills (`/orchestrate`, `/discovery:start`, etc.) are Claude Code slash commands.\n- Subagents (`.claude/agents/*.md`) are Claude Code-specific; tool restriction lists are CC schema.\n- Skills (`.claude/skills/*/SKILL.md`) load via Claude Code's Skill tool.\n- `AGENTS.md` is the cross-tool root context, but it points at Claude-specific surfaces for the actual workflow execution.\n- `.codex/README.md` exists but documents only the review-loop pattern, not stage execution.\n- No Cursor/Aider/Gemini-specific walkthrough.\n\nA new adopter on Cursor lands on the README, sees \"works with 6+ tools\", finds no concrete entry path, and bounces.\n\n## Impact\n\n- Trust erosion — claimed support without a walkthrough.\n- v0.6 (#91) adds cross-tool adapters (T-V06-005..007) — pre-supposes the docs problem is solved.\n- v1.0 (#92) freezes tool surface — needs each claimed tool documented end-to-end.\n\n## Acceptance\n\n- [ ] Per claimed tool (Cursor, Aider, Codex, Copilot, Gemini), one stepwise guide under `docs/cross-tool/<tool>.md`.\n- [ ] Each guide covers: Stage 1–3 entry, how to invoke specialist roles, where artifacts land, how to run `verify`.\n- [ ] `README.md` hero reduces tool list to those with a real walkthrough; remaining are \"experimental\".\n- [ ] `sites/index.html` matches.\n- [ ] Coordinated with v0.6 PR-C (#177) cross-tool adapter work.\n\n## Pointers\n\n- [`README.md`](https://github.com/Luis85/agentic-workflow/blob/main/README.md) lines 140-145, 418-425\n- [`AGENTS.md`](https://github.com/Luis85/agentic-workflow/blob/main/AGENTS.md)\n- [`.codex/README.md`](https://github.com/Luis85/agentic-workflow/blob/main/.codex/README.md)\n- [`sites/index.html`](https://github.com/Luis85/agentic-workflow/blob/main/sites/index.html)\n\nRelates to #91 (v0.6 PR-C cross-tool adapters) and #92 (v1.0 doc polish).\n",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/194/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/194/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25094737005,
      "node_id": "CE_lADOSNUxQM8AAAABBGaSSM8AAAAF18NMbQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25094737005",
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
      "created_at": "2026-05-02T14:23:55Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/194",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/194/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/194/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/194/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/194",
        "id": 4368798280,
        "node_id": "I_kwDOSNUxQM8AAAABBGaSSA",
        "number": 194,
        "title": "docs(P2): Cross-tool walkthroughs for non-Claude users (Cursor/Aider/Codex/Copilot/Gemini)",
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
        "labels": [
          {
            "id": 10796282324,
            "node_id": "LA_kwDOSNUxQM8AAAACg4Ix1A",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/documentation",
            "name": "documentation",
            "color": "0075ca",
            "default": true,
            "description": "Improvements or additions to documentation"
          },
          {
            "id": 10796282344,
            "node_id": "LA_kwDOSNUxQM8AAAACg4Ix6A",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/enhancement",
            "name": "enhancement",
            "color": "a2eeef",
            "default": true,
            "description": "New feature or request"
          },
          {
            "id": 10845759289,
            "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
            "name": "P2",
            "color": "d93f0b",
            "default": false,
            "description": "High / next-up, important but not blocking"
          },
          {
            "id": 10872207102,
            "node_id": "LA_kwDOSNUxQM8AAAACiAi2_g",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:cross-tool-adapters",
            "name": "roadmap:cross-tool-adapters",
            "color": "22d3ee",
            "default": false,
            "description": "First-class Copilot, Codex, Cursor, Aider adapters; AGENTS.md stays canonical"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 1,
        "created_at": "2026-05-02T11:41:19Z",
        "updated_at": "2026-05-05T18:49:48Z",
        "closed_at": "2026-05-02T14:23:55Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "sub_issues_summary": {
          "total": 0,
          "completed": 0,
          "percent_completed": 0
        },
        "issue_dependencies_summary": {
          "blocked_by": 0,
          "total_blocked_by": 0,
          "blocking": 0,
          "total_blocking": 0
        },
        "body": "**Severity:** P2 — README hero claims unsupported reality.\n\n## Problem\n\n`README.md` and `sites/index.html` claim Specorator works with 6+ AI tools (Claude Code, Codex, Cursor, Aider, Copilot, Gemini). Reality:\n\n- Conductor skills (`/orchestrate`, `/discovery:start`, etc.) are Claude Code slash commands.\n- Subagents (`.claude/agents/*.md`) are Claude Code-specific; tool restriction lists are CC schema.\n- Skills (`.claude/skills/*/SKILL.md`) load via Claude Code's Skill tool.\n- `AGENTS.md` is the cross-tool root context, but it points at Claude-specific surfaces for the actual workflow execution.\n- `.codex/README.md` exists but documents only the review-loop pattern, not stage execution.\n- No Cursor/Aider/Gemini-specific walkthrough.\n\nA new adopter on Cursor lands on the README, sees \"works with 6+ tools\", finds no concrete entry path, and bounces.\n\n## Impact\n\n- Trust erosion — claimed support without a walkthrough.\n- v0.6 (#91) adds cross-tool adapters (T-V06-005..007) — pre-supposes the docs problem is solved.\n- v1.0 (#92) freezes tool surface — needs each claimed tool documented end-to-end.\n\n## Acceptance\n\n- [ ] Per claimed tool (Cursor, Aider, Codex, Copilot, Gemini), one stepwise guide under `docs/cross-tool/<tool>.md`.\n- [ ] Each guide covers: Stage 1–3 entry, how to invoke specialist roles, where artifacts land, how to run `verify`.\n- [ ] `README.md` hero reduces tool list to those with a real walkthrough; remaining are \"experimental\".\n- [ ] `sites/index.html` matches.\n- [ ] Coordinated with v0.6 PR-C (#177) cross-tool adapter work.\n\n## Pointers\n\n- [`README.md`](https://github.com/Luis85/agentic-workflow/blob/main/README.md) lines 140-145, 418-425\n- [`AGENTS.md`](https://github.com/Luis85/agentic-workflow/blob/main/AGENTS.md)\n- [`.codex/README.md`](https://github.com/Luis85/agentic-workflow/blob/main/.codex/README.md)\n- [`sites/index.html`](https://github.com/Luis85/agentic-workflow/blob/main/sites/index.html)\n\nRelates to #91 (v0.6 PR-C cross-tool adapters) and #92 (v1.0 doc polish).\n",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/194/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/194/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25094320615,
      "node_id": "LE_lADOSNUxQM8AAAABBGaSSM8AAAAF17zx5w",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25094320615",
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
      "event": "labeled",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-05-02T13:41:34Z",
      "label": {
        "name": "P2",
        "color": "d93f0b"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/194",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/194/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/194/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/194/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/194",
        "id": 4368798280,
        "node_id": "I_kwDOSNUxQM8AAAABBGaSSA",
        "number": 194,
        "title": "docs(P2): Cross-tool walkthroughs for non-Claude users (Cursor/Aider/Codex/Copilot/Gemini)",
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
        "labels": [
          {
            "id": 10796282324,
            "node_id": "LA_kwDOSNUxQM8AAAACg4Ix1A",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/documentation",
            "name": "documentation",
            "color": "0075ca",
            "default": true,
            "description": "Improvements or additions to documentation"
          },
          {
            "id": 10796282344,
            "node_id": "LA_kwDOSNUxQM8AAAACg4Ix6A",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/enhancement",
            "name": "enhancement",
            "color": "a2eeef",
            "default": true,
            "description": "New feature or request"
          },
          {
            "id": 10845759289,
            "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
            "name": "P2",
            "color": "d93f0b",
            "default": false,
            "description": "High / next-up, important but not blocking"
          },
          {
            "id": 10872207102,
            "node_id": "LA_kwDOSNUxQM8AAAACiAi2_g",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:cross-tool-adapters",
            "name": "roadmap:cross-tool-adapters",
            "color": "22d3ee",
            "default": false,
            "description": "First-class Copilot, Codex, Cursor, Aider adapters; AGENTS.md stays canonical"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 1,
        "created_at": "2026-05-02T11:41:19Z",
        "updated_at": "2026-05-05T18:49:48Z",
        "closed_at": "2026-05-02T14:23:55Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "sub_issues_summary": {
          "total": 0,
          "completed": 0,
          "percent_completed": 0
        },
        "issue_dependencies_summary": {
          "blocked_by": 0,
          "total_blocked_by": 0,
          "blocking": 0,
          "total_blocking": 0
        },
        "body": "**Severity:** P2 — README hero claims unsupported reality.\n\n## Problem\n\n`README.md` and `sites/index.html` claim Specorator works with 6+ AI tools (Claude Code, Codex, Cursor, Aider, Copilot, Gemini). Reality:\n\n- Conductor skills (`/orchestrate`, `/discovery:start`, etc.) are Claude Code slash commands.\n- Subagents (`.claude/agents/*.md`) are Claude Code-specific; tool restriction lists are CC schema.\n- Skills (`.claude/skills/*/SKILL.md`) load via Claude Code's Skill tool.\n- `AGENTS.md` is the cross-tool root context, but it points at Claude-specific surfaces for the actual workflow execution.\n- `.codex/README.md` exists but documents only the review-loop pattern, not stage execution.\n- No Cursor/Aider/Gemini-specific walkthrough.\n\nA new adopter on Cursor lands on the README, sees \"works with 6+ tools\", finds no concrete entry path, and bounces.\n\n## Impact\n\n- Trust erosion — claimed support without a walkthrough.\n- v0.6 (#91) adds cross-tool adapters (T-V06-005..007) — pre-supposes the docs problem is solved.\n- v1.0 (#92) freezes tool surface — needs each claimed tool documented end-to-end.\n\n## Acceptance\n\n- [ ] Per claimed tool (Cursor, Aider, Codex, Copilot, Gemini), one stepwise guide under `docs/cross-tool/<tool>.md`.\n- [ ] Each guide covers: Stage 1–3 entry, how to invoke specialist roles, where artifacts land, how to run `verify`.\n- [ ] `README.md` hero reduces tool list to those with a real walkthrough; remaining are \"experimental\".\n- [ ] `sites/index.html` matches.\n- [ ] Coordinated with v0.6 PR-C (#177) cross-tool adapter work.\n\n## Pointers\n\n- [`README.md`](https://github.com/Luis85/agentic-workflow/blob/main/README.md) lines 140-145, 418-425\n- [`AGENTS.md`](https://github.com/Luis85/agentic-workflow/blob/main/AGENTS.md)\n- [`.codex/README.md`](https://github.com/Luis85/agentic-workflow/blob/main/.codex/README.md)\n- [`sites/index.html`](https://github.com/Luis85/agentic-workflow/blob/main/sites/index.html)\n\nRelates to #91 (v0.6 PR-C cross-tool adapters) and #92 (v1.0 doc polish).\n",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/194/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/194/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25093250905,
      "node_id": "LE_lADOSNUxQM8AAAABBGaSSM8AAAAF16yfWQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25093250905",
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
      "event": "labeled",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-05-02T11:41:21Z",
      "label": {
        "name": "enhancement",
        "color": "a2eeef"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/194",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/194/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/194/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/194/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/194",
        "id": 4368798280,
        "node_id": "I_kwDOSNUxQM8AAAABBGaSSA",
        "number": 194,
        "title": "docs(P2): Cross-tool walkthroughs for non-Claude users (Cursor/Aider/Codex/Copilot/Gemini)",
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
        "labels": [
          {
            "id": 10796282324,
            "node_id": "LA_kwDOSNUxQM8AAAACg4Ix1A",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/documentation",
            "name": "documentation",
            "color": "0075ca",
            "default": true,
            "description": "Improvements or additions to documentation"
          },
          {
            "id": 10796282344,
            "node_id": "LA_kwDOSNUxQM8AAAACg4Ix6A",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/enhancement",
            "name": "enhancement",
            "color": "a2eeef",
            "default": true,
            "description": "New feature or request"
          },
          {
            "id": 10845759289,
            "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
            "name": "P2",
            "color": "d93f0b",
            "default": false,
            "description": "High / next-up, important but not blocking"
          },
          {
            "id": 10872207102,
            "node_id": "LA_kwDOSNUxQM8AAAACiAi2_g",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:cross-tool-adapters",
            "name": "roadmap:cross-tool-adapters",
            "color": "22d3ee",
            "default": false,
            "description": "First-class Copilot, Codex, Cursor, Aider adapters; AGENTS.md stays canonical"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 1,
        "created_at": "2026-05-02T11:41:19Z",
        "updated_at": "2026-05-05T18:49:48Z",
        "closed_at": "2026-05-02T14:23:55Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "sub_issues_summary": {
          "total": 0,
          "completed": 0,
          "percent_completed": 0
        },
        "issue_dependencies_summary": {
          "blocked_by": 0,
          "total_blocked_by": 0,
          "blocking": 0,
          "total_blocking": 0
        },
        "body": "**Severity:** P2 — README hero claims unsupported reality.\n\n## Problem\n\n`README.md` and `sites/index.html` claim Specorator works with 6+ AI tools (Claude Code, Codex, Cursor, Aider, Copilot, Gemini). Reality:\n\n- Conductor skills (`/orchestrate`, `/discovery:start`, etc.) are Claude Code slash commands.\n- Subagents (`.claude/agents/*.md`) are Claude Code-specific; tool restriction lists are CC schema.\n- Skills (`.claude/skills/*/SKILL.md`) load via Claude Code's Skill tool.\n- `AGENTS.md` is the cross-tool root context, but it points at Claude-specific surfaces for the actual workflow execution.\n- `.codex/README.md` exists but documents only the review-loop pattern, not stage execution.\n- No Cursor/Aider/Gemini-specific walkthrough.\n\nA new adopter on Cursor lands on the README, sees \"works with 6+ tools\", finds no concrete entry path, and bounces.\n\n## Impact\n\n- Trust erosion — claimed support without a walkthrough.\n- v0.6 (#91) adds cross-tool adapters (T-V06-005..007) — pre-supposes the docs problem is solved.\n- v1.0 (#92) freezes tool surface — needs each claimed tool documented end-to-end.\n\n## Acceptance\n\n- [ ] Per claimed tool (Cursor, Aider, Codex, Copilot, Gemini), one stepwise guide under `docs/cross-tool/<tool>.md`.\n- [ ] Each guide covers: Stage 1–3 entry, how to invoke specialist roles, where artifacts land, how to run `verify`.\n- [ ] `README.md` hero reduces tool list to those with a real walkthrough; remaining are \"experimental\".\n- [ ] `sites/index.html` matches.\n- [ ] Coordinated with v0.6 PR-C (#177) cross-tool adapter work.\n\n## Pointers\n\n- [`README.md`](https://github.com/Luis85/agentic-workflow/blob/main/README.md) lines 140-145, 418-425\n- [`AGENTS.md`](https://github.com/Luis85/agentic-workflow/blob/main/AGENTS.md)\n- [`.codex/README.md`](https://github.com/Luis85/agentic-workflow/blob/main/.codex/README.md)\n- [`sites/index.html`](https://github.com/Luis85/agentic-workflow/blob/main/sites/index.html)\n\nRelates to #91 (v0.6 PR-C cross-tool adapters) and #92 (v1.0 doc polish).\n",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/194/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/194/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25093250890,
      "node_id": "LE_lADOSNUxQM8AAAABBGaSSM8AAAAF16yfSg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25093250890",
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
      "event": "labeled",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-05-02T11:41:20Z",
      "label": {
        "name": "documentation",
        "color": "0075ca"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/194",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/194/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/194/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/194/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/194",
        "id": 4368798280,
        "node_id": "I_kwDOSNUxQM8AAAABBGaSSA",
        "number": 194,
        "title": "docs(P2): Cross-tool walkthroughs for non-Claude users (Cursor/Aider/Codex/Copilot/Gemini)",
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
        "labels": [
          {
            "id": 10796282324,
            "node_id": "LA_kwDOSNUxQM8AAAACg4Ix1A",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/documentation",
            "name": "documentation",
            "color": "0075ca",
            "default": true,
            "description": "Improvements or additions to documentation"
          },
          {
            "id": 10796282344,
            "node_id": "LA_kwDOSNUxQM8AAAACg4Ix6A",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/enhancement",
            "name": "enhancement",
            "color": "a2eeef",
            "default": true,
            "description": "New feature or request"
          },
          {
            "id": 10845759289,
            "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
            "name": "P2",
            "color": "d93f0b",
            "default": false,
            "description": "High / next-up, important but not blocking"
          },
          {
            "id": 10872207102,
            "node_id": "LA_kwDOSNUxQM8AAAACiAi2_g",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:cross-tool-adapters",
            "name": "roadmap:cross-tool-adapters",
            "color": "22d3ee",
            "default": false,
            "description": "First-class Copilot, Codex, Cursor, Aider adapters; AGENTS.md stays canonical"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 1,
        "created_at": "2026-05-02T11:41:19Z",
        "updated_at": "2026-05-05T18:49:48Z",
        "closed_at": "2026-05-02T14:23:55Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "sub_issues_summary": {
          "total": 0,
          "completed": 0,
          "percent_completed": 0
        },
        "issue_dependencies_summary": {
          "blocked_by": 0,
          "total_blocked_by": 0,
          "blocking": 0,
          "total_blocking": 0
        },
        "body": "**Severity:** P2 — README hero claims unsupported reality.\n\n## Problem\n\n`README.md` and `sites/index.html` claim Specorator works with 6+ AI tools (Claude Code, Codex, Cursor, Aider, Copilot, Gemini). Reality:\n\n- Conductor skills (`/orchestrate`, `/discovery:start`, etc.) are Claude Code slash commands.\n- Subagents (`.claude/agents/*.md`) are Claude Code-specific; tool restriction lists are CC schema.\n- Skills (`.claude/skills/*/SKILL.md`) load via Claude Code's Skill tool.\n- `AGENTS.md` is the cross-tool root context, but it points at Claude-specific surfaces for the actual workflow execution.\n- `.codex/README.md` exists but documents only the review-loop pattern, not stage execution.\n- No Cursor/Aider/Gemini-specific walkthrough.\n\nA new adopter on Cursor lands on the README, sees \"works with 6+ tools\", finds no concrete entry path, and bounces.\n\n## Impact\n\n- Trust erosion — claimed support without a walkthrough.\n- v0.6 (#91) adds cross-tool adapters (T-V06-005..007) — pre-supposes the docs problem is solved.\n- v1.0 (#92) freezes tool surface — needs each claimed tool documented end-to-end.\n\n## Acceptance\n\n- [ ] Per claimed tool (Cursor, Aider, Codex, Copilot, Gemini), one stepwise guide under `docs/cross-tool/<tool>.md`.\n- [ ] Each guide covers: Stage 1–3 entry, how to invoke specialist roles, where artifacts land, how to run `verify`.\n- [ ] `README.md` hero reduces tool list to those with a real walkthrough; remaining are \"experimental\".\n- [ ] `sites/index.html` matches.\n- [ ] Coordinated with v0.6 PR-C (#177) cross-tool adapter work.\n\n## Pointers\n\n- [`README.md`](https://github.com/Luis85/agentic-workflow/blob/main/README.md) lines 140-145, 418-425\n- [`AGENTS.md`](https://github.com/Luis85/agentic-workflow/blob/main/AGENTS.md)\n- [`.codex/README.md`](https://github.com/Luis85/agentic-workflow/blob/main/.codex/README.md)\n- [`sites/index.html`](https://github.com/Luis85/agentic-workflow/blob/main/sites/index.html)\n\nRelates to #91 (v0.6 PR-C cross-tool adapters) and #92 (v1.0 doc polish).\n",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/194/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/194/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    }
  ]
}
```

</details>
