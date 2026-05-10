---
number: 193
kind: issue
type: issue
type_locked: false
title: "bug(P2): sites/index.html agent count + skill count drift from .claude/agents/ and .claude/skills/"
aliases:
  - "bug(P2): sites/index.html agent count + skill count drift from .claude/agents/ and .claude/skills/"
state: closed
state_reason: completed
url: https://github.com/Luis85/agentic-workflow/issues/193
author: Luis85
labels:
  - bug
  - product-page
  - P2
milestone: null
assignees: []
created_at: 2026-05-02T11:41:18Z
updated_at: 2026-05-02T13:57:18Z
closed_at: 2026-05-02T13:53:26Z
comments_count: 0
events_count: 4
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
  - bug
  - product-page
  - P2
  - kind/issue
  - type/issue
  - status/cancelled
---

# bug(P2): sites/index.html agent count + skill count drift from .claude/agents/ and .claude/skills/

Source: https://github.com/Luis85/agentic-workflow/issues/193

## Body

**Severity:** P2 — public surface drifts from `.claude/agents/` and `.claude/skills/`.

## Resolution

Resolved by PR #208 (merge commit `0f7da6a`) on 2026-05-02.

Current source-derived counts at resolution time:

- 33 agents from `.claude/agents/*.md` excluding `README.md`.
- 32 skill directories with `SKILL.md` under `.claude/skills/`.

## Symptom

`sites/index.html:437` advertises "All 30 agents in the repo". Actual count is **33** agents (`.claude/agents/*.md` minus `README.md`).

Hero counts (`sites/index.html:51-61`) claim "11 stages, 10 conductor skills, 6+ AI tools". `.claude/skills/` ships **16 first-party skill directories** today.

The site roster groups agents into `Maintain the kit` / `Build a feature` / `Govern delivery` / `Stand up a new project` and never lists `brand-reviewer`, `design-lead`, etc.

## Impact

- New adopters quote stale figures ("30 agents") in their own docs.
- Counts diverge silently each PR that adds an agent or skill.
- Makes brand and onboarding harder to maintain.

## Proposed fix

Generate the agent count + skill count + roster sections in `sites/index.html` from `.claude/agents/` and `.claude/skills/` at build time. Hook into the v0.8 content-driven product page (#106) when that lands; in the meantime, ship a deterministic `check:site-counts` advisory check.

## Acceptance

- [x] Either: live-generate counts/listings in `sites/index.html` (preferred), OR add a `check:site-counts` advisory that fails when counts drift. Implemented as `check:public-surfaces`.
- [x] One-pass correction: bump current copy to `33 agents` + current source-derived skill count.
- [x] Roster groups updated to include `brand-reviewer`, `design-lead`, `product-page-designer`, `orchestrator` (or document why they're not listed).

## Pointers

- [`sites/index.html`](https://github.com/Luis85/agentic-workflow/blob/main/sites/index.html) — lines 51-61, 313, 435-525
- [`.claude/agents/`](https://github.com/Luis85/agentic-workflow/tree/main/.claude/agents) — 33 files (excluding README)
- [`.claude/skills/`](https://github.com/Luis85/agentic-workflow/tree/main/.claude/skills) — 32 directories with `SKILL.md` at resolution time

Relates to #98 (v0.7 automation hardening) and #106 (v0.8 content-driven product page).

## Comments
_No comments._

## Issue Events

```json
[
  {
    "id": 25094453494,
    "node_id": "CE_lADOSNUxQM8AAAABBGaSLM8AAAAF17749g",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25094453494",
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
    "created_at": "2026-05-02T13:53:26Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/193",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/193/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/193/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/193/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/193",
      "id": 4368798252,
      "node_id": "I_kwDOSNUxQM8AAAABBGaSLA",
      "number": 193,
      "title": "bug(P2): sites/index.html agent count + skill count drift from .claude/agents/ and .claude/skills/",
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
          "id": 10796282314,
          "node_id": "LA_kwDOSNUxQM8AAAACg4Ixyg",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/bug",
          "name": "bug",
          "color": "d73a4a",
          "default": true,
          "description": "Something isn't working"
        },
        {
          "id": 10837081881,
          "node_id": "LA_kwDOSNUxQM8AAAAChfC_GQ",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/product-page",
          "name": "product-page",
          "color": "ededed",
          "default": false,
          "description": null
        },
        {
          "id": 10845759289,
          "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
          "name": "P2",
          "color": "d93f0b",
          "default": false,
          "description": "High / next-up, important but not blocking"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 0,
      "created_at": "2026-05-02T11:41:18Z",
      "updated_at": "2026-05-02T13:57:18Z",
      "closed_at": "2026-05-02T13:53:26Z",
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
      "body": "**Severity:** P2 — public surface drifts from `.claude/agents/` and `.claude/skills/`.\n\n## Resolution\n\nResolved by PR #208 (merge commit `0f7da6a`) on 2026-05-02.\n\nCurrent source-derived counts at resolution time:\n\n- 33 agents from `.claude/agents/*.md` excluding `README.md`.\n- 32 skill directories with `SKILL.md` under `.claude/skills/`.\n\n## Symptom\n\n`sites/index.html:437` advertises \"All 30 agents in the repo\". Actual count is **33** agents (`.claude/agents/*.md` minus `README.md`).\n\nHero counts (`sites/index.html:51-61`) claim \"11 stages, 10 conductor skills, 6+ AI tools\". `.claude/skills/` ships **16 first-party skill directories** today.\n\nThe site roster groups agents into `Maintain the kit` / `Build a feature` / `Govern delivery` / `Stand up a new project` and never lists `brand-reviewer`, `design-lead`, etc.\n\n## Impact\n\n- New adopters quote stale figures (\"30 agents\") in their own docs.\n- Counts diverge silently each PR that adds an agent or skill.\n- Makes brand and onboarding harder to maintain.\n\n## Proposed fix\n\nGenerate the agent count + skill count + roster sections in `sites/index.html` from `.claude/agents/` and `.claude/skills/` at build time. Hook into the v0.8 content-driven product page (#106) when that lands; in the meantime, ship a deterministic `check:site-counts` advisory check.\n\n## Acceptance\n\n- [x] Either: live-generate counts/listings in `sites/index.html` (preferred), OR add a `check:site-counts` advisory that fails when counts drift. Implemented as `check:public-surfaces`.\n- [x] One-pass correction: bump current copy to `33 agents` + current source-derived skill count.\n- [x] Roster groups updated to include `brand-reviewer`, `design-lead`, `product-page-designer`, `orchestrator` (or document why they're not listed).\n\n## Pointers\n\n- [`sites/index.html`](https://github.com/Luis85/agentic-workflow/blob/main/sites/index.html) — lines 51-61, 313, 435-525\n- [`.claude/agents/`](https://github.com/Luis85/agentic-workflow/tree/main/.claude/agents) — 33 files (excluding README)\n- [`.claude/skills/`](https://github.com/Luis85/agentic-workflow/tree/main/.claude/skills) — 32 directories with `SKILL.md` at resolution time\n\nRelates to #98 (v0.7 automation hardening) and #106 (v0.8 content-driven product page).",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/193/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/193/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25094320419,
    "node_id": "LE_lADOSNUxQM8AAAABBGaSLM8AAAAF17zxIw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25094320419",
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
    "created_at": "2026-05-02T13:41:33Z",
    "label": {
      "name": "P2",
      "color": "d93f0b"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/193",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/193/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/193/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/193/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/193",
      "id": 4368798252,
      "node_id": "I_kwDOSNUxQM8AAAABBGaSLA",
      "number": 193,
      "title": "bug(P2): sites/index.html agent count + skill count drift from .claude/agents/ and .claude/skills/",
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
          "id": 10796282314,
          "node_id": "LA_kwDOSNUxQM8AAAACg4Ixyg",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/bug",
          "name": "bug",
          "color": "d73a4a",
          "default": true,
          "description": "Something isn't working"
        },
        {
          "id": 10837081881,
          "node_id": "LA_kwDOSNUxQM8AAAAChfC_GQ",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/product-page",
          "name": "product-page",
          "color": "ededed",
          "default": false,
          "description": null
        },
        {
          "id": 10845759289,
          "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
          "name": "P2",
          "color": "d93f0b",
          "default": false,
          "description": "High / next-up, important but not blocking"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 0,
      "created_at": "2026-05-02T11:41:18Z",
      "updated_at": "2026-05-02T13:57:18Z",
      "closed_at": "2026-05-02T13:53:26Z",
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
      "body": "**Severity:** P2 — public surface drifts from `.claude/agents/` and `.claude/skills/`.\n\n## Resolution\n\nResolved by PR #208 (merge commit `0f7da6a`) on 2026-05-02.\n\nCurrent source-derived counts at resolution time:\n\n- 33 agents from `.claude/agents/*.md` excluding `README.md`.\n- 32 skill directories with `SKILL.md` under `.claude/skills/`.\n\n## Symptom\n\n`sites/index.html:437` advertises \"All 30 agents in the repo\". Actual count is **33** agents (`.claude/agents/*.md` minus `README.md`).\n\nHero counts (`sites/index.html:51-61`) claim \"11 stages, 10 conductor skills, 6+ AI tools\". `.claude/skills/` ships **16 first-party skill directories** today.\n\nThe site roster groups agents into `Maintain the kit` / `Build a feature` / `Govern delivery` / `Stand up a new project` and never lists `brand-reviewer`, `design-lead`, etc.\n\n## Impact\n\n- New adopters quote stale figures (\"30 agents\") in their own docs.\n- Counts diverge silently each PR that adds an agent or skill.\n- Makes brand and onboarding harder to maintain.\n\n## Proposed fix\n\nGenerate the agent count + skill count + roster sections in `sites/index.html` from `.claude/agents/` and `.claude/skills/` at build time. Hook into the v0.8 content-driven product page (#106) when that lands; in the meantime, ship a deterministic `check:site-counts` advisory check.\n\n## Acceptance\n\n- [x] Either: live-generate counts/listings in `sites/index.html` (preferred), OR add a `check:site-counts` advisory that fails when counts drift. Implemented as `check:public-surfaces`.\n- [x] One-pass correction: bump current copy to `33 agents` + current source-derived skill count.\n- [x] Roster groups updated to include `brand-reviewer`, `design-lead`, `product-page-designer`, `orchestrator` (or document why they're not listed).\n\n## Pointers\n\n- [`sites/index.html`](https://github.com/Luis85/agentic-workflow/blob/main/sites/index.html) — lines 51-61, 313, 435-525\n- [`.claude/agents/`](https://github.com/Luis85/agentic-workflow/tree/main/.claude/agents) — 33 files (excluding README)\n- [`.claude/skills/`](https://github.com/Luis85/agentic-workflow/tree/main/.claude/skills) — 32 directories with `SKILL.md` at resolution time\n\nRelates to #98 (v0.7 automation hardening) and #106 (v0.8 content-driven product page).",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/193/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/193/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25093250805,
    "node_id": "LE_lADOSNUxQM8AAAABBGaSLM8AAAAF16ye9Q",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25093250805",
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
      "name": "product-page",
      "color": "ededed"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/193",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/193/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/193/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/193/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/193",
      "id": 4368798252,
      "node_id": "I_kwDOSNUxQM8AAAABBGaSLA",
      "number": 193,
      "title": "bug(P2): sites/index.html agent count + skill count drift from .claude/agents/ and .claude/skills/",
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
          "id": 10796282314,
          "node_id": "LA_kwDOSNUxQM8AAAACg4Ixyg",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/bug",
          "name": "bug",
          "color": "d73a4a",
          "default": true,
          "description": "Something isn't working"
        },
        {
          "id": 10837081881,
          "node_id": "LA_kwDOSNUxQM8AAAAChfC_GQ",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/product-page",
          "name": "product-page",
          "color": "ededed",
          "default": false,
          "description": null
        },
        {
          "id": 10845759289,
          "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
          "name": "P2",
          "color": "d93f0b",
          "default": false,
          "description": "High / next-up, important but not blocking"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 0,
      "created_at": "2026-05-02T11:41:18Z",
      "updated_at": "2026-05-02T13:57:18Z",
      "closed_at": "2026-05-02T13:53:26Z",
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
      "body": "**Severity:** P2 — public surface drifts from `.claude/agents/` and `.claude/skills/`.\n\n## Resolution\n\nResolved by PR #208 (merge commit `0f7da6a`) on 2026-05-02.\n\nCurrent source-derived counts at resolution time:\n\n- 33 agents from `.claude/agents/*.md` excluding `README.md`.\n- 32 skill directories with `SKILL.md` under `.claude/skills/`.\n\n## Symptom\n\n`sites/index.html:437` advertises \"All 30 agents in the repo\". Actual count is **33** agents (`.claude/agents/*.md` minus `README.md`).\n\nHero counts (`sites/index.html:51-61`) claim \"11 stages, 10 conductor skills, 6+ AI tools\". `.claude/skills/` ships **16 first-party skill directories** today.\n\nThe site roster groups agents into `Maintain the kit` / `Build a feature` / `Govern delivery` / `Stand up a new project` and never lists `brand-reviewer`, `design-lead`, etc.\n\n## Impact\n\n- New adopters quote stale figures (\"30 agents\") in their own docs.\n- Counts diverge silently each PR that adds an agent or skill.\n- Makes brand and onboarding harder to maintain.\n\n## Proposed fix\n\nGenerate the agent count + skill count + roster sections in `sites/index.html` from `.claude/agents/` and `.claude/skills/` at build time. Hook into the v0.8 content-driven product page (#106) when that lands; in the meantime, ship a deterministic `check:site-counts` advisory check.\n\n## Acceptance\n\n- [x] Either: live-generate counts/listings in `sites/index.html` (preferred), OR add a `check:site-counts` advisory that fails when counts drift. Implemented as `check:public-surfaces`.\n- [x] One-pass correction: bump current copy to `33 agents` + current source-derived skill count.\n- [x] Roster groups updated to include `brand-reviewer`, `design-lead`, `product-page-designer`, `orchestrator` (or document why they're not listed).\n\n## Pointers\n\n- [`sites/index.html`](https://github.com/Luis85/agentic-workflow/blob/main/sites/index.html) — lines 51-61, 313, 435-525\n- [`.claude/agents/`](https://github.com/Luis85/agentic-workflow/tree/main/.claude/agents) — 33 files (excluding README)\n- [`.claude/skills/`](https://github.com/Luis85/agentic-workflow/tree/main/.claude/skills) — 32 directories with `SKILL.md` at resolution time\n\nRelates to #98 (v0.7 automation hardening) and #106 (v0.8 content-driven product page).",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/193/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/193/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25093250789,
    "node_id": "LE_lADOSNUxQM8AAAABBGaSLM8AAAAF16ye5Q",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25093250789",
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
      "name": "bug",
      "color": "d73a4a"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/193",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/193/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/193/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/193/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/193",
      "id": 4368798252,
      "node_id": "I_kwDOSNUxQM8AAAABBGaSLA",
      "number": 193,
      "title": "bug(P2): sites/index.html agent count + skill count drift from .claude/agents/ and .claude/skills/",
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
          "id": 10796282314,
          "node_id": "LA_kwDOSNUxQM8AAAACg4Ixyg",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/bug",
          "name": "bug",
          "color": "d73a4a",
          "default": true,
          "description": "Something isn't working"
        },
        {
          "id": 10837081881,
          "node_id": "LA_kwDOSNUxQM8AAAAChfC_GQ",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/product-page",
          "name": "product-page",
          "color": "ededed",
          "default": false,
          "description": null
        },
        {
          "id": 10845759289,
          "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
          "name": "P2",
          "color": "d93f0b",
          "default": false,
          "description": "High / next-up, important but not blocking"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 0,
      "created_at": "2026-05-02T11:41:18Z",
      "updated_at": "2026-05-02T13:57:18Z",
      "closed_at": "2026-05-02T13:53:26Z",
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
      "body": "**Severity:** P2 — public surface drifts from `.claude/agents/` and `.claude/skills/`.\n\n## Resolution\n\nResolved by PR #208 (merge commit `0f7da6a`) on 2026-05-02.\n\nCurrent source-derived counts at resolution time:\n\n- 33 agents from `.claude/agents/*.md` excluding `README.md`.\n- 32 skill directories with `SKILL.md` under `.claude/skills/`.\n\n## Symptom\n\n`sites/index.html:437` advertises \"All 30 agents in the repo\". Actual count is **33** agents (`.claude/agents/*.md` minus `README.md`).\n\nHero counts (`sites/index.html:51-61`) claim \"11 stages, 10 conductor skills, 6+ AI tools\". `.claude/skills/` ships **16 first-party skill directories** today.\n\nThe site roster groups agents into `Maintain the kit` / `Build a feature` / `Govern delivery` / `Stand up a new project` and never lists `brand-reviewer`, `design-lead`, etc.\n\n## Impact\n\n- New adopters quote stale figures (\"30 agents\") in their own docs.\n- Counts diverge silently each PR that adds an agent or skill.\n- Makes brand and onboarding harder to maintain.\n\n## Proposed fix\n\nGenerate the agent count + skill count + roster sections in `sites/index.html` from `.claude/agents/` and `.claude/skills/` at build time. Hook into the v0.8 content-driven product page (#106) when that lands; in the meantime, ship a deterministic `check:site-counts` advisory check.\n\n## Acceptance\n\n- [x] Either: live-generate counts/listings in `sites/index.html` (preferred), OR add a `check:site-counts` advisory that fails when counts drift. Implemented as `check:public-surfaces`.\n- [x] One-pass correction: bump current copy to `33 agents` + current source-derived skill count.\n- [x] Roster groups updated to include `brand-reviewer`, `design-lead`, `product-page-designer`, `orchestrator` (or document why they're not listed).\n\n## Pointers\n\n- [`sites/index.html`](https://github.com/Luis85/agentic-workflow/blob/main/sites/index.html) — lines 51-61, 313, 435-525\n- [`.claude/agents/`](https://github.com/Luis85/agentic-workflow/tree/main/.claude/agents) — 33 files (excluding README)\n- [`.claude/skills/`](https://github.com/Luis85/agentic-workflow/tree/main/.claude/skills) — 32 directories with `SKILL.md` at resolution time\n\nRelates to #98 (v0.7 automation hardening) and #106 (v0.8 content-driven product page).",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/193/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/193/timeline",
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
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/193",
    "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
    "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/193/labels{/name}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/193/comments",
    "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/193/events",
    "html_url": "https://github.com/Luis85/agentic-workflow/issues/193",
    "id": 4368798252,
    "node_id": "I_kwDOSNUxQM8AAAABBGaSLA",
    "number": 193,
    "title": "bug(P2): sites/index.html agent count + skill count drift from .claude/agents/ and .claude/skills/",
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
        "id": 10796282314,
        "node_id": "LA_kwDOSNUxQM8AAAACg4Ixyg",
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/bug",
        "name": "bug",
        "color": "d73a4a",
        "default": true,
        "description": "Something isn't working"
      },
      {
        "id": 10837081881,
        "node_id": "LA_kwDOSNUxQM8AAAAChfC_GQ",
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/product-page",
        "name": "product-page",
        "color": "ededed",
        "default": false,
        "description": null
      },
      {
        "id": 10845759289,
        "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
        "name": "P2",
        "color": "d93f0b",
        "default": false,
        "description": "High / next-up, important but not blocking"
      }
    ],
    "state": "closed",
    "locked": false,
    "assignees": [],
    "milestone": null,
    "comments": 0,
    "created_at": "2026-05-02T11:41:18Z",
    "updated_at": "2026-05-02T13:57:18Z",
    "closed_at": "2026-05-02T13:53:26Z",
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
    "body": "**Severity:** P2 — public surface drifts from `.claude/agents/` and `.claude/skills/`.\n\n## Resolution\n\nResolved by PR #208 (merge commit `0f7da6a`) on 2026-05-02.\n\nCurrent source-derived counts at resolution time:\n\n- 33 agents from `.claude/agents/*.md` excluding `README.md`.\n- 32 skill directories with `SKILL.md` under `.claude/skills/`.\n\n## Symptom\n\n`sites/index.html:437` advertises \"All 30 agents in the repo\". Actual count is **33** agents (`.claude/agents/*.md` minus `README.md`).\n\nHero counts (`sites/index.html:51-61`) claim \"11 stages, 10 conductor skills, 6+ AI tools\". `.claude/skills/` ships **16 first-party skill directories** today.\n\nThe site roster groups agents into `Maintain the kit` / `Build a feature` / `Govern delivery` / `Stand up a new project` and never lists `brand-reviewer`, `design-lead`, etc.\n\n## Impact\n\n- New adopters quote stale figures (\"30 agents\") in their own docs.\n- Counts diverge silently each PR that adds an agent or skill.\n- Makes brand and onboarding harder to maintain.\n\n## Proposed fix\n\nGenerate the agent count + skill count + roster sections in `sites/index.html` from `.claude/agents/` and `.claude/skills/` at build time. Hook into the v0.8 content-driven product page (#106) when that lands; in the meantime, ship a deterministic `check:site-counts` advisory check.\n\n## Acceptance\n\n- [x] Either: live-generate counts/listings in `sites/index.html` (preferred), OR add a `check:site-counts` advisory that fails when counts drift. Implemented as `check:public-surfaces`.\n- [x] One-pass correction: bump current copy to `33 agents` + current source-derived skill count.\n- [x] Roster groups updated to include `brand-reviewer`, `design-lead`, `product-page-designer`, `orchestrator` (or document why they're not listed).\n\n## Pointers\n\n- [`sites/index.html`](https://github.com/Luis85/agentic-workflow/blob/main/sites/index.html) — lines 51-61, 313, 435-525\n- [`.claude/agents/`](https://github.com/Luis85/agentic-workflow/tree/main/.claude/agents) — 33 files (excluding README)\n- [`.claude/skills/`](https://github.com/Luis85/agentic-workflow/tree/main/.claude/skills) — 32 directories with `SKILL.md` at resolution time\n\nRelates to #98 (v0.7 automation hardening) and #106 (v0.8 content-driven product page).",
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
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/193/reactions",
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
    "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/193/timeline",
    "performed_via_github_app": null,
    "state_reason": "completed",
    "pinned_comment": null
  },
  "comments": [],
  "events": [
    {
      "id": 25094453494,
      "node_id": "CE_lADOSNUxQM8AAAABBGaSLM8AAAAF17749g",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25094453494",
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
      "created_at": "2026-05-02T13:53:26Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/193",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/193/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/193/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/193/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/193",
        "id": 4368798252,
        "node_id": "I_kwDOSNUxQM8AAAABBGaSLA",
        "number": 193,
        "title": "bug(P2): sites/index.html agent count + skill count drift from .claude/agents/ and .claude/skills/",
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
            "id": 10796282314,
            "node_id": "LA_kwDOSNUxQM8AAAACg4Ixyg",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/bug",
            "name": "bug",
            "color": "d73a4a",
            "default": true,
            "description": "Something isn't working"
          },
          {
            "id": 10837081881,
            "node_id": "LA_kwDOSNUxQM8AAAAChfC_GQ",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/product-page",
            "name": "product-page",
            "color": "ededed",
            "default": false,
            "description": null
          },
          {
            "id": 10845759289,
            "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
            "name": "P2",
            "color": "d93f0b",
            "default": false,
            "description": "High / next-up, important but not blocking"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 0,
        "created_at": "2026-05-02T11:41:18Z",
        "updated_at": "2026-05-02T13:57:18Z",
        "closed_at": "2026-05-02T13:53:26Z",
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
        "body": "**Severity:** P2 — public surface drifts from `.claude/agents/` and `.claude/skills/`.\n\n## Resolution\n\nResolved by PR #208 (merge commit `0f7da6a`) on 2026-05-02.\n\nCurrent source-derived counts at resolution time:\n\n- 33 agents from `.claude/agents/*.md` excluding `README.md`.\n- 32 skill directories with `SKILL.md` under `.claude/skills/`.\n\n## Symptom\n\n`sites/index.html:437` advertises \"All 30 agents in the repo\". Actual count is **33** agents (`.claude/agents/*.md` minus `README.md`).\n\nHero counts (`sites/index.html:51-61`) claim \"11 stages, 10 conductor skills, 6+ AI tools\". `.claude/skills/` ships **16 first-party skill directories** today.\n\nThe site roster groups agents into `Maintain the kit` / `Build a feature` / `Govern delivery` / `Stand up a new project` and never lists `brand-reviewer`, `design-lead`, etc.\n\n## Impact\n\n- New adopters quote stale figures (\"30 agents\") in their own docs.\n- Counts diverge silently each PR that adds an agent or skill.\n- Makes brand and onboarding harder to maintain.\n\n## Proposed fix\n\nGenerate the agent count + skill count + roster sections in `sites/index.html` from `.claude/agents/` and `.claude/skills/` at build time. Hook into the v0.8 content-driven product page (#106) when that lands; in the meantime, ship a deterministic `check:site-counts` advisory check.\n\n## Acceptance\n\n- [x] Either: live-generate counts/listings in `sites/index.html` (preferred), OR add a `check:site-counts` advisory that fails when counts drift. Implemented as `check:public-surfaces`.\n- [x] One-pass correction: bump current copy to `33 agents` + current source-derived skill count.\n- [x] Roster groups updated to include `brand-reviewer`, `design-lead`, `product-page-designer`, `orchestrator` (or document why they're not listed).\n\n## Pointers\n\n- [`sites/index.html`](https://github.com/Luis85/agentic-workflow/blob/main/sites/index.html) — lines 51-61, 313, 435-525\n- [`.claude/agents/`](https://github.com/Luis85/agentic-workflow/tree/main/.claude/agents) — 33 files (excluding README)\n- [`.claude/skills/`](https://github.com/Luis85/agentic-workflow/tree/main/.claude/skills) — 32 directories with `SKILL.md` at resolution time\n\nRelates to #98 (v0.7 automation hardening) and #106 (v0.8 content-driven product page).",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/193/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/193/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25094320419,
      "node_id": "LE_lADOSNUxQM8AAAABBGaSLM8AAAAF17zxIw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25094320419",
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
      "created_at": "2026-05-02T13:41:33Z",
      "label": {
        "name": "P2",
        "color": "d93f0b"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/193",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/193/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/193/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/193/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/193",
        "id": 4368798252,
        "node_id": "I_kwDOSNUxQM8AAAABBGaSLA",
        "number": 193,
        "title": "bug(P2): sites/index.html agent count + skill count drift from .claude/agents/ and .claude/skills/",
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
            "id": 10796282314,
            "node_id": "LA_kwDOSNUxQM8AAAACg4Ixyg",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/bug",
            "name": "bug",
            "color": "d73a4a",
            "default": true,
            "description": "Something isn't working"
          },
          {
            "id": 10837081881,
            "node_id": "LA_kwDOSNUxQM8AAAAChfC_GQ",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/product-page",
            "name": "product-page",
            "color": "ededed",
            "default": false,
            "description": null
          },
          {
            "id": 10845759289,
            "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
            "name": "P2",
            "color": "d93f0b",
            "default": false,
            "description": "High / next-up, important but not blocking"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 0,
        "created_at": "2026-05-02T11:41:18Z",
        "updated_at": "2026-05-02T13:57:18Z",
        "closed_at": "2026-05-02T13:53:26Z",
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
        "body": "**Severity:** P2 — public surface drifts from `.claude/agents/` and `.claude/skills/`.\n\n## Resolution\n\nResolved by PR #208 (merge commit `0f7da6a`) on 2026-05-02.\n\nCurrent source-derived counts at resolution time:\n\n- 33 agents from `.claude/agents/*.md` excluding `README.md`.\n- 32 skill directories with `SKILL.md` under `.claude/skills/`.\n\n## Symptom\n\n`sites/index.html:437` advertises \"All 30 agents in the repo\". Actual count is **33** agents (`.claude/agents/*.md` minus `README.md`).\n\nHero counts (`sites/index.html:51-61`) claim \"11 stages, 10 conductor skills, 6+ AI tools\". `.claude/skills/` ships **16 first-party skill directories** today.\n\nThe site roster groups agents into `Maintain the kit` / `Build a feature` / `Govern delivery` / `Stand up a new project` and never lists `brand-reviewer`, `design-lead`, etc.\n\n## Impact\n\n- New adopters quote stale figures (\"30 agents\") in their own docs.\n- Counts diverge silently each PR that adds an agent or skill.\n- Makes brand and onboarding harder to maintain.\n\n## Proposed fix\n\nGenerate the agent count + skill count + roster sections in `sites/index.html` from `.claude/agents/` and `.claude/skills/` at build time. Hook into the v0.8 content-driven product page (#106) when that lands; in the meantime, ship a deterministic `check:site-counts` advisory check.\n\n## Acceptance\n\n- [x] Either: live-generate counts/listings in `sites/index.html` (preferred), OR add a `check:site-counts` advisory that fails when counts drift. Implemented as `check:public-surfaces`.\n- [x] One-pass correction: bump current copy to `33 agents` + current source-derived skill count.\n- [x] Roster groups updated to include `brand-reviewer`, `design-lead`, `product-page-designer`, `orchestrator` (or document why they're not listed).\n\n## Pointers\n\n- [`sites/index.html`](https://github.com/Luis85/agentic-workflow/blob/main/sites/index.html) — lines 51-61, 313, 435-525\n- [`.claude/agents/`](https://github.com/Luis85/agentic-workflow/tree/main/.claude/agents) — 33 files (excluding README)\n- [`.claude/skills/`](https://github.com/Luis85/agentic-workflow/tree/main/.claude/skills) — 32 directories with `SKILL.md` at resolution time\n\nRelates to #98 (v0.7 automation hardening) and #106 (v0.8 content-driven product page).",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/193/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/193/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25093250805,
      "node_id": "LE_lADOSNUxQM8AAAABBGaSLM8AAAAF16ye9Q",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25093250805",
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
        "name": "product-page",
        "color": "ededed"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/193",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/193/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/193/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/193/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/193",
        "id": 4368798252,
        "node_id": "I_kwDOSNUxQM8AAAABBGaSLA",
        "number": 193,
        "title": "bug(P2): sites/index.html agent count + skill count drift from .claude/agents/ and .claude/skills/",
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
            "id": 10796282314,
            "node_id": "LA_kwDOSNUxQM8AAAACg4Ixyg",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/bug",
            "name": "bug",
            "color": "d73a4a",
            "default": true,
            "description": "Something isn't working"
          },
          {
            "id": 10837081881,
            "node_id": "LA_kwDOSNUxQM8AAAAChfC_GQ",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/product-page",
            "name": "product-page",
            "color": "ededed",
            "default": false,
            "description": null
          },
          {
            "id": 10845759289,
            "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
            "name": "P2",
            "color": "d93f0b",
            "default": false,
            "description": "High / next-up, important but not blocking"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 0,
        "created_at": "2026-05-02T11:41:18Z",
        "updated_at": "2026-05-02T13:57:18Z",
        "closed_at": "2026-05-02T13:53:26Z",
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
        "body": "**Severity:** P2 — public surface drifts from `.claude/agents/` and `.claude/skills/`.\n\n## Resolution\n\nResolved by PR #208 (merge commit `0f7da6a`) on 2026-05-02.\n\nCurrent source-derived counts at resolution time:\n\n- 33 agents from `.claude/agents/*.md` excluding `README.md`.\n- 32 skill directories with `SKILL.md` under `.claude/skills/`.\n\n## Symptom\n\n`sites/index.html:437` advertises \"All 30 agents in the repo\". Actual count is **33** agents (`.claude/agents/*.md` minus `README.md`).\n\nHero counts (`sites/index.html:51-61`) claim \"11 stages, 10 conductor skills, 6+ AI tools\". `.claude/skills/` ships **16 first-party skill directories** today.\n\nThe site roster groups agents into `Maintain the kit` / `Build a feature` / `Govern delivery` / `Stand up a new project` and never lists `brand-reviewer`, `design-lead`, etc.\n\n## Impact\n\n- New adopters quote stale figures (\"30 agents\") in their own docs.\n- Counts diverge silently each PR that adds an agent or skill.\n- Makes brand and onboarding harder to maintain.\n\n## Proposed fix\n\nGenerate the agent count + skill count + roster sections in `sites/index.html` from `.claude/agents/` and `.claude/skills/` at build time. Hook into the v0.8 content-driven product page (#106) when that lands; in the meantime, ship a deterministic `check:site-counts` advisory check.\n\n## Acceptance\n\n- [x] Either: live-generate counts/listings in `sites/index.html` (preferred), OR add a `check:site-counts` advisory that fails when counts drift. Implemented as `check:public-surfaces`.\n- [x] One-pass correction: bump current copy to `33 agents` + current source-derived skill count.\n- [x] Roster groups updated to include `brand-reviewer`, `design-lead`, `product-page-designer`, `orchestrator` (or document why they're not listed).\n\n## Pointers\n\n- [`sites/index.html`](https://github.com/Luis85/agentic-workflow/blob/main/sites/index.html) — lines 51-61, 313, 435-525\n- [`.claude/agents/`](https://github.com/Luis85/agentic-workflow/tree/main/.claude/agents) — 33 files (excluding README)\n- [`.claude/skills/`](https://github.com/Luis85/agentic-workflow/tree/main/.claude/skills) — 32 directories with `SKILL.md` at resolution time\n\nRelates to #98 (v0.7 automation hardening) and #106 (v0.8 content-driven product page).",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/193/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/193/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25093250789,
      "node_id": "LE_lADOSNUxQM8AAAABBGaSLM8AAAAF16ye5Q",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25093250789",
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
        "name": "bug",
        "color": "d73a4a"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/193",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/193/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/193/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/193/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/193",
        "id": 4368798252,
        "node_id": "I_kwDOSNUxQM8AAAABBGaSLA",
        "number": 193,
        "title": "bug(P2): sites/index.html agent count + skill count drift from .claude/agents/ and .claude/skills/",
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
            "id": 10796282314,
            "node_id": "LA_kwDOSNUxQM8AAAACg4Ixyg",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/bug",
            "name": "bug",
            "color": "d73a4a",
            "default": true,
            "description": "Something isn't working"
          },
          {
            "id": 10837081881,
            "node_id": "LA_kwDOSNUxQM8AAAAChfC_GQ",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/product-page",
            "name": "product-page",
            "color": "ededed",
            "default": false,
            "description": null
          },
          {
            "id": 10845759289,
            "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
            "name": "P2",
            "color": "d93f0b",
            "default": false,
            "description": "High / next-up, important but not blocking"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 0,
        "created_at": "2026-05-02T11:41:18Z",
        "updated_at": "2026-05-02T13:57:18Z",
        "closed_at": "2026-05-02T13:53:26Z",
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
        "body": "**Severity:** P2 — public surface drifts from `.claude/agents/` and `.claude/skills/`.\n\n## Resolution\n\nResolved by PR #208 (merge commit `0f7da6a`) on 2026-05-02.\n\nCurrent source-derived counts at resolution time:\n\n- 33 agents from `.claude/agents/*.md` excluding `README.md`.\n- 32 skill directories with `SKILL.md` under `.claude/skills/`.\n\n## Symptom\n\n`sites/index.html:437` advertises \"All 30 agents in the repo\". Actual count is **33** agents (`.claude/agents/*.md` minus `README.md`).\n\nHero counts (`sites/index.html:51-61`) claim \"11 stages, 10 conductor skills, 6+ AI tools\". `.claude/skills/` ships **16 first-party skill directories** today.\n\nThe site roster groups agents into `Maintain the kit` / `Build a feature` / `Govern delivery` / `Stand up a new project` and never lists `brand-reviewer`, `design-lead`, etc.\n\n## Impact\n\n- New adopters quote stale figures (\"30 agents\") in their own docs.\n- Counts diverge silently each PR that adds an agent or skill.\n- Makes brand and onboarding harder to maintain.\n\n## Proposed fix\n\nGenerate the agent count + skill count + roster sections in `sites/index.html` from `.claude/agents/` and `.claude/skills/` at build time. Hook into the v0.8 content-driven product page (#106) when that lands; in the meantime, ship a deterministic `check:site-counts` advisory check.\n\n## Acceptance\n\n- [x] Either: live-generate counts/listings in `sites/index.html` (preferred), OR add a `check:site-counts` advisory that fails when counts drift. Implemented as `check:public-surfaces`.\n- [x] One-pass correction: bump current copy to `33 agents` + current source-derived skill count.\n- [x] Roster groups updated to include `brand-reviewer`, `design-lead`, `product-page-designer`, `orchestrator` (or document why they're not listed).\n\n## Pointers\n\n- [`sites/index.html`](https://github.com/Luis85/agentic-workflow/blob/main/sites/index.html) — lines 51-61, 313, 435-525\n- [`.claude/agents/`](https://github.com/Luis85/agentic-workflow/tree/main/.claude/agents) — 33 files (excluding README)\n- [`.claude/skills/`](https://github.com/Luis85/agentic-workflow/tree/main/.claude/skills) — 32 directories with `SKILL.md` at resolution time\n\nRelates to #98 (v0.7 automation hardening) and #106 (v0.8 content-driven product page).",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/193/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/193/timeline",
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
