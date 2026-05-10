---
number: 336
kind: issue
type: issue
type_locked: false
title: "feat: integrate impeccable.style to improve AI-driven design capabilities"
aliases:
  - "feat: integrate impeccable.style to improve AI-driven design capabilities"
state: open
state_reason: null
url: https://github.com/Luis85/agentic-workflow/issues/336
author: Luis85
labels:
  - enhancement
milestone: null
assignees: []
created_at: 2026-05-07T10:47:19Z
updated_at: 2026-05-07T10:47:19Z
closed_at: null
comments_count: 0
events_count: 1
locked: false
feature_slug: null
stage: null
roadmap_status: planned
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
  - enhancement
  - kind/issue
  - type/issue
  - status/planned
---

# feat: integrate impeccable.style to improve AI-driven design capabilities

Source: https://github.com/Luis85/agentic-workflow/issues/336

## Body

## Problem

Design decisions inside the Specorator workflow are currently governed only by the brand tokens in `.claude/skills/specorator-design/`. There is no structured mechanism to enforce design principles at the point of generation, detect anti-patterns in produced UI code, or give AI agents 23 actionable design commands covering typography, colour, motion, and layout.

As the product page migrates to Astro (#335) and the framework's UI surface grows, the gap between "generates valid markup" and "generates well-designed markup" will widen without intentional tooling.

## Solution

Integrate [**Impeccable**](https://impeccable.style) — an open-source (Apache 2.0) design skill for AI coding assistants that provides:

- **23 design commands** — structured instructions covering typography, colour, motion, and layout that any AI coding agent (Claude Code, Cursor, Copilot, Gemini CLI) can invoke.
- **27 anti-pattern detection rules** — runnable via `npx impeccable detect` to catch common design mistakes in generated or hand-written code.
- **`PRODUCT.md` + `DESIGN.md` context files** — loaded by the AI agent to ground design decisions in product intent and visual conventions.
- **Native Tailwind + Astro support** — reads existing token files and Tailwind config; works with Astro out of the box.

## Integration Plan

### 1. Install the skill

```bash
npx skills add pbakaus/impeccable
```

This adds the Impeccable skill to `.claude/skills/` so Claude Code can invoke design commands during implementation tasks.

### 2. Wire `DESIGN.md` to Specorator brand tokens

Create `DESIGN.md` at repo root (or `sites/DESIGN.md` for the Astro site) that references the canonical brand tokens in `.claude/skills/specorator-design/`. Impeccable reads this file to ground its design commands in Specorator's visual identity rather than generic defaults.

### 3. Add `npx impeccable detect` to the verify gate

Add a `check:design` task to `scripts/lib/tasks.ts` that runs `npx impeccable detect` against changed files under `sites/`. This surfaces design anti-patterns as verify-gate failures before a PR is opened, consistent with the existing quality-gate pattern.

### 4. Document in design steering

Update `docs/specorator-product/ux.md` and `.claude/skills/specorator-design/` to reference Impeccable as the active design-command layer, so agents and contributors know which tool owns design enforcement.

## Requirements

- [ ] `npx skills add pbakaus/impeccable` executed and skill committed under `.claude/skills/impeccable/`.
- [ ] `DESIGN.md` (or `sites/DESIGN.md`) created, referencing Specorator brand tokens.
- [ ] `check:design` task added to `scripts/lib/tasks.ts`; `npx impeccable detect` runs against `sites/` in the verify gate.
- [ ] `docs/specorator-product/ux.md` updated to reference Impeccable.
- [ ] `.claude/skills/specorator-design/` updated to note Impeccable as the enforcement layer.
- [ ] ADR recorded for the Impeccable adoption decision.
- [ ] `npm run verify` passes after the change.

## Out of Scope

- Replacing existing brand tokens in `.claude/skills/specorator-design/` — Impeccable reads those tokens, it does not replace them.
- Chrome Extension or plugin setup — CLI + skill integration is sufficient.
- Enforcement on non-`sites/` files in the first iteration.

## References

- https://impeccable.style
- Current brand tokens: `.claude/skills/specorator-design/`
- Astro migration: #335
- Design steering: `docs/specorator-product/ux.md`
- [`docs/sink.md`](docs/sink.md)

## Comments
_No comments._

## Issue Events

```json
[
  {
    "id": 25257380862,
    "node_id": "LE_lADOSNUxQM8AAAABBiZDW88AAAAF4XUL_g",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25257380862",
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
    "created_at": "2026-05-07T10:47:21Z",
    "label": {
      "name": "enhancement",
      "color": "a2eeef"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/336",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/336/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/336/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/336/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/336",
      "id": 4398138203,
      "node_id": "I_kwDOSNUxQM8AAAABBiZDWw",
      "number": 336,
      "title": "feat: integrate impeccable.style to improve AI-driven design capabilities",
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
          "id": 10796282344,
          "node_id": "LA_kwDOSNUxQM8AAAACg4Ix6A",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/enhancement",
          "name": "enhancement",
          "color": "a2eeef",
          "default": true,
          "description": "New feature or request"
        }
      ],
      "state": "open",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 0,
      "created_at": "2026-05-07T10:47:19Z",
      "updated_at": "2026-05-07T10:47:19Z",
      "closed_at": null,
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
      "body": "## Problem\n\nDesign decisions inside the Specorator workflow are currently governed only by the brand tokens in `.claude/skills/specorator-design/`. There is no structured mechanism to enforce design principles at the point of generation, detect anti-patterns in produced UI code, or give AI agents 23 actionable design commands covering typography, colour, motion, and layout.\n\nAs the product page migrates to Astro (#335) and the framework's UI surface grows, the gap between \"generates valid markup\" and \"generates well-designed markup\" will widen without intentional tooling.\n\n## Solution\n\nIntegrate [**Impeccable**](https://impeccable.style) — an open-source (Apache 2.0) design skill for AI coding assistants that provides:\n\n- **23 design commands** — structured instructions covering typography, colour, motion, and layout that any AI coding agent (Claude Code, Cursor, Copilot, Gemini CLI) can invoke.\n- **27 anti-pattern detection rules** — runnable via `npx impeccable detect` to catch common design mistakes in generated or hand-written code.\n- **`PRODUCT.md` + `DESIGN.md` context files** — loaded by the AI agent to ground design decisions in product intent and visual conventions.\n- **Native Tailwind + Astro support** — reads existing token files and Tailwind config; works with Astro out of the box.\n\n## Integration Plan\n\n### 1. Install the skill\n\n```bash\nnpx skills add pbakaus/impeccable\n```\n\nThis adds the Impeccable skill to `.claude/skills/` so Claude Code can invoke design commands during implementation tasks.\n\n### 2. Wire `DESIGN.md` to Specorator brand tokens\n\nCreate `DESIGN.md` at repo root (or `sites/DESIGN.md` for the Astro site) that references the canonical brand tokens in `.claude/skills/specorator-design/`. Impeccable reads this file to ground its design commands in Specorator's visual identity rather than generic defaults.\n\n### 3. Add `npx impeccable detect` to the verify gate\n\nAdd a `check:design` task to `scripts/lib/tasks.ts` that runs `npx impeccable detect` against changed files under `sites/`. This surfaces design anti-patterns as verify-gate failures before a PR is opened, consistent with the existing quality-gate pattern.\n\n### 4. Document in design steering\n\nUpdate `docs/specorator-product/ux.md` and `.claude/skills/specorator-design/` to reference Impeccable as the active design-command layer, so agents and contributors know which tool owns design enforcement.\n\n## Requirements\n\n- [ ] `npx skills add pbakaus/impeccable` executed and skill committed under `.claude/skills/impeccable/`.\n- [ ] `DESIGN.md` (or `sites/DESIGN.md`) created, referencing Specorator brand tokens.\n- [ ] `check:design` task added to `scripts/lib/tasks.ts`; `npx impeccable detect` runs against `sites/` in the verify gate.\n- [ ] `docs/specorator-product/ux.md` updated to reference Impeccable.\n- [ ] `.claude/skills/specorator-design/` updated to note Impeccable as the enforcement layer.\n- [ ] ADR recorded for the Impeccable adoption decision.\n- [ ] `npm run verify` passes after the change.\n\n## Out of Scope\n\n- Replacing existing brand tokens in `.claude/skills/specorator-design/` — Impeccable reads those tokens, it does not replace them.\n- Chrome Extension or plugin setup — CLI + skill integration is sufficient.\n- Enforcement on non-`sites/` files in the first iteration.\n\n## References\n\n- https://impeccable.style\n- Current brand tokens: `.claude/skills/specorator-design/`\n- Astro migration: #335\n- Design steering: `docs/specorator-product/ux.md`\n- [`docs/sink.md`](docs/sink.md)\n",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/336/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/336/timeline",
      "performed_via_github_app": {
        "id": 1236702,
        "client_id": "Iv23liqTIFEtdIu6Vn1r",
        "slug": "claude",
        "node_id": "A_kwHOBIuudM4AEt7e",
        "owner": {
          "login": "anthropics",
          "id": 76263028,
          "node_id": "MDEyOk9yZ2FuaXphdGlvbjc2MjYzMDI4",
          "avatar_url": "https://avatars.githubusercontent.com/u/76263028?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/anthropics",
          "html_url": "https://github.com/anthropics",
          "followers_url": "https://api.github.com/users/anthropics/followers",
          "following_url": "https://api.github.com/users/anthropics/following{/other_user}",
          "gists_url": "https://api.github.com/users/anthropics/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/anthropics/starred{/owner}{/repo}",
          "subscriptions_url": "https://api.github.com/users/anthropics/subscriptions",
          "organizations_url": "https://api.github.com/users/anthropics/orgs",
          "repos_url": "https://api.github.com/users/anthropics/repos",
          "events_url": "https://api.github.com/users/anthropics/events{/privacy}",
          "received_events_url": "https://api.github.com/users/anthropics/received_events",
          "type": "Organization",
          "user_view_type": "public",
          "site_admin": false
        },
        "name": "Claude",
        "description": "Run Claude Code from your GitHub Pull Requests and Issues to respond to reviewer feedback, fix CI errors, or modify code, turning it into a virtual teammate that works alongside your development pipelines.\r\n\r\nThis is built on the publicly available Claude Code SDK.",
        "external_url": "https://anthropic.com/claude-code",
        "html_url": "https://github.com/apps/claude",
        "created_at": "2025-04-30T17:54:24Z",
        "updated_at": "2026-04-20T23:41:22Z",
        "permissions": {
          "actions": "read",
          "checks": "write",
          "contents": "write",
          "discussions": "write",
          "issues": "write",
          "metadata": "read",
          "pull_requests": "write",
          "repository_hooks": "write",
          "workflows": "write"
        },
        "events": [
          "check_run",
          "check_suite",
          "commit_comment",
          "discussion",
          "discussion_comment",
          "issues",
          "issue_comment",
          "merge_queue_entry",
          "pull_request",
          "pull_request_review",
          "pull_request_review_comment",
          "push",
          "release",
          "repository_dispatch",
          "sub_issues",
          "workflow_dispatch",
          "workflow_job",
          "workflow_run"
        ]
      },
      "state_reason": null,
      "pinned_comment": null
    },
    "performed_via_github_app": {
      "id": 1236702,
      "client_id": "Iv23liqTIFEtdIu6Vn1r",
      "slug": "claude",
      "node_id": "A_kwHOBIuudM4AEt7e",
      "owner": {
        "login": "anthropics",
        "id": 76263028,
        "node_id": "MDEyOk9yZ2FuaXphdGlvbjc2MjYzMDI4",
        "avatar_url": "https://avatars.githubusercontent.com/u/76263028?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/anthropics",
        "html_url": "https://github.com/anthropics",
        "followers_url": "https://api.github.com/users/anthropics/followers",
        "following_url": "https://api.github.com/users/anthropics/following{/other_user}",
        "gists_url": "https://api.github.com/users/anthropics/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/anthropics/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/anthropics/subscriptions",
        "organizations_url": "https://api.github.com/users/anthropics/orgs",
        "repos_url": "https://api.github.com/users/anthropics/repos",
        "events_url": "https://api.github.com/users/anthropics/events{/privacy}",
        "received_events_url": "https://api.github.com/users/anthropics/received_events",
        "type": "Organization",
        "user_view_type": "public",
        "site_admin": false
      },
      "name": "Claude",
      "description": "Run Claude Code from your GitHub Pull Requests and Issues to respond to reviewer feedback, fix CI errors, or modify code, turning it into a virtual teammate that works alongside your development pipelines.\r\n\r\nThis is built on the publicly available Claude Code SDK.",
      "external_url": "https://anthropic.com/claude-code",
      "html_url": "https://github.com/apps/claude",
      "created_at": "2025-04-30T17:54:24Z",
      "updated_at": "2026-04-20T23:41:22Z",
      "permissions": {
        "actions": "read",
        "checks": "write",
        "contents": "write",
        "discussions": "write",
        "issues": "write",
        "metadata": "read",
        "pull_requests": "write",
        "repository_hooks": "write",
        "workflows": "write"
      },
      "events": [
        "check_run",
        "check_suite",
        "commit_comment",
        "discussion",
        "discussion_comment",
        "issues",
        "issue_comment",
        "merge_queue_entry",
        "pull_request",
        "pull_request_review",
        "pull_request_review_comment",
        "push",
        "release",
        "repository_dispatch",
        "sub_issues",
        "workflow_dispatch",
        "workflow_job",
        "workflow_run"
      ]
    }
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
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/336",
    "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
    "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/336/labels{/name}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/336/comments",
    "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/336/events",
    "html_url": "https://github.com/Luis85/agentic-workflow/issues/336",
    "id": 4398138203,
    "node_id": "I_kwDOSNUxQM8AAAABBiZDWw",
    "number": 336,
    "title": "feat: integrate impeccable.style to improve AI-driven design capabilities",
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
        "id": 10796282344,
        "node_id": "LA_kwDOSNUxQM8AAAACg4Ix6A",
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/enhancement",
        "name": "enhancement",
        "color": "a2eeef",
        "default": true,
        "description": "New feature or request"
      }
    ],
    "state": "open",
    "locked": false,
    "assignees": [],
    "milestone": null,
    "comments": 0,
    "created_at": "2026-05-07T10:47:19Z",
    "updated_at": "2026-05-07T10:47:19Z",
    "closed_at": null,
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
    "body": "## Problem\n\nDesign decisions inside the Specorator workflow are currently governed only by the brand tokens in `.claude/skills/specorator-design/`. There is no structured mechanism to enforce design principles at the point of generation, detect anti-patterns in produced UI code, or give AI agents 23 actionable design commands covering typography, colour, motion, and layout.\n\nAs the product page migrates to Astro (#335) and the framework's UI surface grows, the gap between \"generates valid markup\" and \"generates well-designed markup\" will widen without intentional tooling.\n\n## Solution\n\nIntegrate [**Impeccable**](https://impeccable.style) — an open-source (Apache 2.0) design skill for AI coding assistants that provides:\n\n- **23 design commands** — structured instructions covering typography, colour, motion, and layout that any AI coding agent (Claude Code, Cursor, Copilot, Gemini CLI) can invoke.\n- **27 anti-pattern detection rules** — runnable via `npx impeccable detect` to catch common design mistakes in generated or hand-written code.\n- **`PRODUCT.md` + `DESIGN.md` context files** — loaded by the AI agent to ground design decisions in product intent and visual conventions.\n- **Native Tailwind + Astro support** — reads existing token files and Tailwind config; works with Astro out of the box.\n\n## Integration Plan\n\n### 1. Install the skill\n\n```bash\nnpx skills add pbakaus/impeccable\n```\n\nThis adds the Impeccable skill to `.claude/skills/` so Claude Code can invoke design commands during implementation tasks.\n\n### 2. Wire `DESIGN.md` to Specorator brand tokens\n\nCreate `DESIGN.md` at repo root (or `sites/DESIGN.md` for the Astro site) that references the canonical brand tokens in `.claude/skills/specorator-design/`. Impeccable reads this file to ground its design commands in Specorator's visual identity rather than generic defaults.\n\n### 3. Add `npx impeccable detect` to the verify gate\n\nAdd a `check:design` task to `scripts/lib/tasks.ts` that runs `npx impeccable detect` against changed files under `sites/`. This surfaces design anti-patterns as verify-gate failures before a PR is opened, consistent with the existing quality-gate pattern.\n\n### 4. Document in design steering\n\nUpdate `docs/specorator-product/ux.md` and `.claude/skills/specorator-design/` to reference Impeccable as the active design-command layer, so agents and contributors know which tool owns design enforcement.\n\n## Requirements\n\n- [ ] `npx skills add pbakaus/impeccable` executed and skill committed under `.claude/skills/impeccable/`.\n- [ ] `DESIGN.md` (or `sites/DESIGN.md`) created, referencing Specorator brand tokens.\n- [ ] `check:design` task added to `scripts/lib/tasks.ts`; `npx impeccable detect` runs against `sites/` in the verify gate.\n- [ ] `docs/specorator-product/ux.md` updated to reference Impeccable.\n- [ ] `.claude/skills/specorator-design/` updated to note Impeccable as the enforcement layer.\n- [ ] ADR recorded for the Impeccable adoption decision.\n- [ ] `npm run verify` passes after the change.\n\n## Out of Scope\n\n- Replacing existing brand tokens in `.claude/skills/specorator-design/` — Impeccable reads those tokens, it does not replace them.\n- Chrome Extension or plugin setup — CLI + skill integration is sufficient.\n- Enforcement on non-`sites/` files in the first iteration.\n\n## References\n\n- https://impeccable.style\n- Current brand tokens: `.claude/skills/specorator-design/`\n- Astro migration: #335\n- Design steering: `docs/specorator-product/ux.md`\n- [`docs/sink.md`](docs/sink.md)\n",
    "closed_by": null,
    "reactions": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/336/reactions",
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
    "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/336/timeline",
    "performed_via_github_app": {
      "id": 1236702,
      "client_id": "Iv23liqTIFEtdIu6Vn1r",
      "slug": "claude",
      "node_id": "A_kwHOBIuudM4AEt7e",
      "owner": {
        "login": "anthropics",
        "id": 76263028,
        "node_id": "MDEyOk9yZ2FuaXphdGlvbjc2MjYzMDI4",
        "avatar_url": "https://avatars.githubusercontent.com/u/76263028?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/anthropics",
        "html_url": "https://github.com/anthropics",
        "followers_url": "https://api.github.com/users/anthropics/followers",
        "following_url": "https://api.github.com/users/anthropics/following{/other_user}",
        "gists_url": "https://api.github.com/users/anthropics/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/anthropics/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/anthropics/subscriptions",
        "organizations_url": "https://api.github.com/users/anthropics/orgs",
        "repos_url": "https://api.github.com/users/anthropics/repos",
        "events_url": "https://api.github.com/users/anthropics/events{/privacy}",
        "received_events_url": "https://api.github.com/users/anthropics/received_events",
        "type": "Organization",
        "user_view_type": "public",
        "site_admin": false
      },
      "name": "Claude",
      "description": "Run Claude Code from your GitHub Pull Requests and Issues to respond to reviewer feedback, fix CI errors, or modify code, turning it into a virtual teammate that works alongside your development pipelines.\r\n\r\nThis is built on the publicly available Claude Code SDK.",
      "external_url": "https://anthropic.com/claude-code",
      "html_url": "https://github.com/apps/claude",
      "created_at": "2025-04-30T17:54:24Z",
      "updated_at": "2026-04-20T23:41:22Z",
      "permissions": {
        "actions": "read",
        "checks": "write",
        "contents": "write",
        "discussions": "write",
        "issues": "write",
        "metadata": "read",
        "pull_requests": "write",
        "repository_hooks": "write",
        "workflows": "write"
      },
      "events": [
        "check_run",
        "check_suite",
        "commit_comment",
        "discussion",
        "discussion_comment",
        "issues",
        "issue_comment",
        "merge_queue_entry",
        "pull_request",
        "pull_request_review",
        "pull_request_review_comment",
        "push",
        "release",
        "repository_dispatch",
        "sub_issues",
        "workflow_dispatch",
        "workflow_job",
        "workflow_run"
      ]
    },
    "state_reason": null,
    "pinned_comment": null
  },
  "comments": [],
  "events": [
    {
      "id": 25257380862,
      "node_id": "LE_lADOSNUxQM8AAAABBiZDW88AAAAF4XUL_g",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25257380862",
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
      "created_at": "2026-05-07T10:47:21Z",
      "label": {
        "name": "enhancement",
        "color": "a2eeef"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/336",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/336/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/336/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/336/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/336",
        "id": 4398138203,
        "node_id": "I_kwDOSNUxQM8AAAABBiZDWw",
        "number": 336,
        "title": "feat: integrate impeccable.style to improve AI-driven design capabilities",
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
            "id": 10796282344,
            "node_id": "LA_kwDOSNUxQM8AAAACg4Ix6A",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/enhancement",
            "name": "enhancement",
            "color": "a2eeef",
            "default": true,
            "description": "New feature or request"
          }
        ],
        "state": "open",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 0,
        "created_at": "2026-05-07T10:47:19Z",
        "updated_at": "2026-05-07T10:47:19Z",
        "closed_at": null,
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
        "body": "## Problem\n\nDesign decisions inside the Specorator workflow are currently governed only by the brand tokens in `.claude/skills/specorator-design/`. There is no structured mechanism to enforce design principles at the point of generation, detect anti-patterns in produced UI code, or give AI agents 23 actionable design commands covering typography, colour, motion, and layout.\n\nAs the product page migrates to Astro (#335) and the framework's UI surface grows, the gap between \"generates valid markup\" and \"generates well-designed markup\" will widen without intentional tooling.\n\n## Solution\n\nIntegrate [**Impeccable**](https://impeccable.style) — an open-source (Apache 2.0) design skill for AI coding assistants that provides:\n\n- **23 design commands** — structured instructions covering typography, colour, motion, and layout that any AI coding agent (Claude Code, Cursor, Copilot, Gemini CLI) can invoke.\n- **27 anti-pattern detection rules** — runnable via `npx impeccable detect` to catch common design mistakes in generated or hand-written code.\n- **`PRODUCT.md` + `DESIGN.md` context files** — loaded by the AI agent to ground design decisions in product intent and visual conventions.\n- **Native Tailwind + Astro support** — reads existing token files and Tailwind config; works with Astro out of the box.\n\n## Integration Plan\n\n### 1. Install the skill\n\n```bash\nnpx skills add pbakaus/impeccable\n```\n\nThis adds the Impeccable skill to `.claude/skills/` so Claude Code can invoke design commands during implementation tasks.\n\n### 2. Wire `DESIGN.md` to Specorator brand tokens\n\nCreate `DESIGN.md` at repo root (or `sites/DESIGN.md` for the Astro site) that references the canonical brand tokens in `.claude/skills/specorator-design/`. Impeccable reads this file to ground its design commands in Specorator's visual identity rather than generic defaults.\n\n### 3. Add `npx impeccable detect` to the verify gate\n\nAdd a `check:design` task to `scripts/lib/tasks.ts` that runs `npx impeccable detect` against changed files under `sites/`. This surfaces design anti-patterns as verify-gate failures before a PR is opened, consistent with the existing quality-gate pattern.\n\n### 4. Document in design steering\n\nUpdate `docs/specorator-product/ux.md` and `.claude/skills/specorator-design/` to reference Impeccable as the active design-command layer, so agents and contributors know which tool owns design enforcement.\n\n## Requirements\n\n- [ ] `npx skills add pbakaus/impeccable` executed and skill committed under `.claude/skills/impeccable/`.\n- [ ] `DESIGN.md` (or `sites/DESIGN.md`) created, referencing Specorator brand tokens.\n- [ ] `check:design` task added to `scripts/lib/tasks.ts`; `npx impeccable detect` runs against `sites/` in the verify gate.\n- [ ] `docs/specorator-product/ux.md` updated to reference Impeccable.\n- [ ] `.claude/skills/specorator-design/` updated to note Impeccable as the enforcement layer.\n- [ ] ADR recorded for the Impeccable adoption decision.\n- [ ] `npm run verify` passes after the change.\n\n## Out of Scope\n\n- Replacing existing brand tokens in `.claude/skills/specorator-design/` — Impeccable reads those tokens, it does not replace them.\n- Chrome Extension or plugin setup — CLI + skill integration is sufficient.\n- Enforcement on non-`sites/` files in the first iteration.\n\n## References\n\n- https://impeccable.style\n- Current brand tokens: `.claude/skills/specorator-design/`\n- Astro migration: #335\n- Design steering: `docs/specorator-product/ux.md`\n- [`docs/sink.md`](docs/sink.md)\n",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/336/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/336/timeline",
        "performed_via_github_app": {
          "id": 1236702,
          "client_id": "Iv23liqTIFEtdIu6Vn1r",
          "slug": "claude",
          "node_id": "A_kwHOBIuudM4AEt7e",
          "owner": {
            "login": "anthropics",
            "id": 76263028,
            "node_id": "MDEyOk9yZ2FuaXphdGlvbjc2MjYzMDI4",
            "avatar_url": "https://avatars.githubusercontent.com/u/76263028?v=4",
            "gravatar_id": "",
            "url": "https://api.github.com/users/anthropics",
            "html_url": "https://github.com/anthropics",
            "followers_url": "https://api.github.com/users/anthropics/followers",
            "following_url": "https://api.github.com/users/anthropics/following{/other_user}",
            "gists_url": "https://api.github.com/users/anthropics/gists{/gist_id}",
            "starred_url": "https://api.github.com/users/anthropics/starred{/owner}{/repo}",
            "subscriptions_url": "https://api.github.com/users/anthropics/subscriptions",
            "organizations_url": "https://api.github.com/users/anthropics/orgs",
            "repos_url": "https://api.github.com/users/anthropics/repos",
            "events_url": "https://api.github.com/users/anthropics/events{/privacy}",
            "received_events_url": "https://api.github.com/users/anthropics/received_events",
            "type": "Organization",
            "user_view_type": "public",
            "site_admin": false
          },
          "name": "Claude",
          "description": "Run Claude Code from your GitHub Pull Requests and Issues to respond to reviewer feedback, fix CI errors, or modify code, turning it into a virtual teammate that works alongside your development pipelines.\r\n\r\nThis is built on the publicly available Claude Code SDK.",
          "external_url": "https://anthropic.com/claude-code",
          "html_url": "https://github.com/apps/claude",
          "created_at": "2025-04-30T17:54:24Z",
          "updated_at": "2026-04-20T23:41:22Z",
          "permissions": {
            "actions": "read",
            "checks": "write",
            "contents": "write",
            "discussions": "write",
            "issues": "write",
            "metadata": "read",
            "pull_requests": "write",
            "repository_hooks": "write",
            "workflows": "write"
          },
          "events": [
            "check_run",
            "check_suite",
            "commit_comment",
            "discussion",
            "discussion_comment",
            "issues",
            "issue_comment",
            "merge_queue_entry",
            "pull_request",
            "pull_request_review",
            "pull_request_review_comment",
            "push",
            "release",
            "repository_dispatch",
            "sub_issues",
            "workflow_dispatch",
            "workflow_job",
            "workflow_run"
          ]
        },
        "state_reason": null,
        "pinned_comment": null
      },
      "performed_via_github_app": {
        "id": 1236702,
        "client_id": "Iv23liqTIFEtdIu6Vn1r",
        "slug": "claude",
        "node_id": "A_kwHOBIuudM4AEt7e",
        "owner": {
          "login": "anthropics",
          "id": 76263028,
          "node_id": "MDEyOk9yZ2FuaXphdGlvbjc2MjYzMDI4",
          "avatar_url": "https://avatars.githubusercontent.com/u/76263028?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/anthropics",
          "html_url": "https://github.com/anthropics",
          "followers_url": "https://api.github.com/users/anthropics/followers",
          "following_url": "https://api.github.com/users/anthropics/following{/other_user}",
          "gists_url": "https://api.github.com/users/anthropics/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/anthropics/starred{/owner}{/repo}",
          "subscriptions_url": "https://api.github.com/users/anthropics/subscriptions",
          "organizations_url": "https://api.github.com/users/anthropics/orgs",
          "repos_url": "https://api.github.com/users/anthropics/repos",
          "events_url": "https://api.github.com/users/anthropics/events{/privacy}",
          "received_events_url": "https://api.github.com/users/anthropics/received_events",
          "type": "Organization",
          "user_view_type": "public",
          "site_admin": false
        },
        "name": "Claude",
        "description": "Run Claude Code from your GitHub Pull Requests and Issues to respond to reviewer feedback, fix CI errors, or modify code, turning it into a virtual teammate that works alongside your development pipelines.\r\n\r\nThis is built on the publicly available Claude Code SDK.",
        "external_url": "https://anthropic.com/claude-code",
        "html_url": "https://github.com/apps/claude",
        "created_at": "2025-04-30T17:54:24Z",
        "updated_at": "2026-04-20T23:41:22Z",
        "permissions": {
          "actions": "read",
          "checks": "write",
          "contents": "write",
          "discussions": "write",
          "issues": "write",
          "metadata": "read",
          "pull_requests": "write",
          "repository_hooks": "write",
          "workflows": "write"
        },
        "events": [
          "check_run",
          "check_suite",
          "commit_comment",
          "discussion",
          "discussion_comment",
          "issues",
          "issue_comment",
          "merge_queue_entry",
          "pull_request",
          "pull_request_review",
          "pull_request_review_comment",
          "push",
          "release",
          "repository_dispatch",
          "sub_issues",
          "workflow_dispatch",
          "workflow_job",
          "workflow_run"
        ]
      }
    }
  ]
}
```

</details>
