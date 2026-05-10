---
number: 145
kind: issue
type: issue
type_locked: false
title: v0.8.1 — Product box feature
aliases:
  - v0.8.1 — Product box feature
state: open
state_reason: null
url: https://github.com/Luis85/agentic-workflow/issues/145
author: Luis85
labels:
  - enhancement
  - roadmap
  - product-page
  - v0.8.1
  - P3
  - roadmap:product-page
milestone: null
assignees: []
created_at: 2026-05-01T15:01:56Z
updated_at: 2026-05-05T18:48:56Z
closed_at: null
comments_count: 1
events_count: 11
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
  - roadmap
  - product-page
  - v0.8.1
  - P3
  - roadmap:product-page
  - kind/issue
  - type/issue
  - status/planned
---

# v0.8.1 — Product box feature

Source: https://github.com/Luis85/agentic-workflow/issues/145

## Body

> **Release line:** v0.8.1 — patch release on top of v0.8 (Content-driven product page generator, #106).

## What

Implement the **product-box** feature: an early-stage, public visualization of the envisioned product, paired with the existing product page through a marker-slot contract. Ships as **v0.8.1** since it extends the v0.8 product-page surface without changing its content contract.

## Status

✅ Design PR #144 merged.
✅ Prior ADR slot bump PR #146 merged.
🟡 ADR re-allocation correction opened: #206 updates the tracked plan/spec from the occupied ADR-0019 slot to **ADR-0023**.

## Pick up here

This issue is the canonical entry point for executing the implementation plan after #206 merges.

### 1. Read the design spec
[`docs/superpowers/specs/2026-05-01-product-box-design.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/superpowers/specs/2026-05-01-product-box-design.md)

### 2. Read the implementation plan
[`docs/superpowers/plans/2026-05-01-product-box.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/superpowers/plans/2026-05-01-product-box.md)

### 3. Kick off implementation

```bash
# from repo root, on main:
git pull
git worktree add -b feat/product-box .worktrees/product-box main
cd .worktrees/product-box
npm ci
```

Then follow the plan starting at **Chunk 1, Task 1.2** (Task 1.1's spec/plan presence-check is now a confirmation step — both files are tracked on main).

### 4. Use subagent-driven development
Invoke the `superpowers:subagent-driven-development` skill. The plan has 7 chunks, each gated by `plan-document-reviewer`. Fresh subagent per task. Two-stage review per chunk.

## Plan structure (7 chunks)

| Chunk | Scope |
|---|---|
| 1 | Foundation — branch, **ADR-0023**, methodology doc |
| 2 | `box.yml` schema + content libs (validate, derive-status, derive-stage, skill-hash, source resolver) |
| 3 | Pure renderer (HTML / CSS / SVG) + snapshot tests under `tests/scripts/product-box/` |
| 4 | Slot injector (idempotent, with append fallback) |
| 5 | Skill, agent, slash command, auto-hooks |
| 6 | Verify-gate check `check:product-box` (schema, tokens, slot integrity, drift) |
| 7 | Initial generation, indexes, end-to-end manual test, PR |

Each chunk ends with a commit and a reviewer dispatch.

## Acceptance criteria

- All 7 chunks committed to `feat/product-box`.
- `npm run verify` green on the branch (includes new `check:product-box`).
- All `tests/scripts/product-box/*.test.ts` pass.
- ADR-0023 filed and indexed.
- `sites/box/index.html` renders the 3D box, embedded card injected into `sites/index.html` at the marker slot.
- Manual one-shot before merge: open the box page, verify three viewport widths, toggle prefers-reduced-motion, check og-card.svg.
- PR opened, Codex review drained, CI green.
- Release notes tag this work as **v0.8.1** (patch on the v0.8 line).

## Reviewer verdicts (pre-execution)

- Spec — Approved (advisory tweaks applied; F3/F4 fixed in PR #144 review).
- Plan — Approved (5 issues from writing-plans reviewer + 2 from Codex addressed: orchestrate file location, targeted-test runner, PowerShell-safe one-shot file, hash-placeholder warning, agent color, hardcoded path, copy/restore dance).

## Out of scope

- Feature-level boxes (one-per-spec) — explicitly deferred to a future ADR.
- Pixel-perfect 3D photorealism — CSS-only is sufficient.
- Visual regression / cross-browser matrix beyond modern evergreen.
- Pricing, integrations, customer logos, roadmap commitments on the box face.

## Tracking

- Release line: **v0.8.1** (under v0.8, #106)
- Design PR (merged): #144
- ADR re-allocation correction: #206
- Spec: `docs/superpowers/specs/2026-05-01-product-box-design.md`
- Plan: `docs/superpowers/plans/2026-05-01-product-box.md`
- ADR (to file in Chunk 1): `docs/adr/0023-add-product-box-feature.md`
- Methodology (to file in Chunk 1): `docs/product-box.md`

🤖 Generated with [Claude Code](https://claude.com/claude-code)

## Comments

### Comment 4360054486

- Author: Luis85
- Created: 2026-05-01T15:28:40Z
- Updated: 2026-05-01T15:28:40Z
- URL: https://github.com/Luis85/agentic-workflow/issues/145#issuecomment-4360054486

## Heads-up: ADR slot bumped

Slots 0017 and 0018 were claimed by parallel-merging PRs:
- ADR-0017 → `adopt-inputs-folder-as-canonical-ingestion-zone`
- ADR-0018 → `sites-consumes-tokens`

Product-box now uses **ADR-0019**. Follow-up PR #146 rewrites all references in the merged spec and plan.

When picking up implementation:
- Wait for #146 to merge (small docs-only PR).
- The plan's Chunk 1 Task 1.2 then files `docs/adr/0019-add-product-box-feature.md` (not 0017).
- Spec and plan paths stay the same (`docs/superpowers/specs/2026-05-01-product-box-design.md`, `docs/superpowers/plans/2026-05-01-product-box.md`).

No other plan steps change.

## Issue Events

```json
[
  {
    "id": 25189824982,
    "node_id": "LE_lADOSNUxQM8AAAABBC0JH88AAAAF3W451g",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25189824982",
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
    "created_at": "2026-05-05T18:48:56Z",
    "label": {
      "name": "roadmap:product-page",
      "color": "22d3ee"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/145",
      "id": 4365027615,
      "node_id": "I_kwDOSNUxQM8AAAABBC0JHw",
      "number": 145,
      "title": "v0.8.1 — Product box feature",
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
        },
        {
          "id": 10832181916,
          "node_id": "LA_kwDOSNUxQM8AAAAChaX6nA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap",
          "name": "roadmap",
          "color": "5319e7",
          "default": false,
          "description": "Roadmap epic / version-tracking issue"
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
          "id": 10841685271,
          "node_id": "LA_kwDOSNUxQM8AAAAChjb9Fw",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/v0.8.1",
          "name": "v0.8.1",
          "color": "ededed",
          "default": false,
          "description": "v0.8.1 patch release"
        },
        {
          "id": 10845759385,
          "node_id": "LA_kwDOSNUxQM8AAAAChnUnmQ",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P3",
          "name": "P3",
          "color": "fbca04",
          "default": false,
          "description": "Medium / planned, can wait"
        },
        {
          "id": 10872208191,
          "node_id": "LA_kwDOSNUxQM8AAAACiAi7Pw",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:product-page",
          "name": "roadmap:product-page",
          "color": "22d3ee",
          "default": false,
          "description": "Content-driven product page generator and product-box visualization on GitHub Pages"
        }
      ],
      "state": "open",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 1,
      "created_at": "2026-05-01T15:01:56Z",
      "updated_at": "2026-05-05T18:48:56Z",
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
      "body": "> **Release line:** v0.8.1 — patch release on top of v0.8 (Content-driven product page generator, #106).\n\n## What\n\nImplement the **product-box** feature: an early-stage, public visualization of the envisioned product, paired with the existing product page through a marker-slot contract. Ships as **v0.8.1** since it extends the v0.8 product-page surface without changing its content contract.\n\n## Status\n\n✅ Design PR #144 merged.\n✅ Prior ADR slot bump PR #146 merged.\n🟡 ADR re-allocation correction opened: #206 updates the tracked plan/spec from the occupied ADR-0019 slot to **ADR-0023**.\n\n## Pick up here\n\nThis issue is the canonical entry point for executing the implementation plan after #206 merges.\n\n### 1. Read the design spec\n[`docs/superpowers/specs/2026-05-01-product-box-design.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/superpowers/specs/2026-05-01-product-box-design.md)\n\n### 2. Read the implementation plan\n[`docs/superpowers/plans/2026-05-01-product-box.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/superpowers/plans/2026-05-01-product-box.md)\n\n### 3. Kick off implementation\n\n```bash\n# from repo root, on main:\ngit pull\ngit worktree add -b feat/product-box .worktrees/product-box main\ncd .worktrees/product-box\nnpm ci\n```\n\nThen follow the plan starting at **Chunk 1, Task 1.2** (Task 1.1's spec/plan presence-check is now a confirmation step — both files are tracked on main).\n\n### 4. Use subagent-driven development\nInvoke the `superpowers:subagent-driven-development` skill. The plan has 7 chunks, each gated by `plan-document-reviewer`. Fresh subagent per task. Two-stage review per chunk.\n\n## Plan structure (7 chunks)\n\n| Chunk | Scope |\n|---|---|\n| 1 | Foundation — branch, **ADR-0023**, methodology doc |\n| 2 | `box.yml` schema + content libs (validate, derive-status, derive-stage, skill-hash, source resolver) |\n| 3 | Pure renderer (HTML / CSS / SVG) + snapshot tests under `tests/scripts/product-box/` |\n| 4 | Slot injector (idempotent, with append fallback) |\n| 5 | Skill, agent, slash command, auto-hooks |\n| 6 | Verify-gate check `check:product-box` (schema, tokens, slot integrity, drift) |\n| 7 | Initial generation, indexes, end-to-end manual test, PR |\n\nEach chunk ends with a commit and a reviewer dispatch.\n\n## Acceptance criteria\n\n- All 7 chunks committed to `feat/product-box`.\n- `npm run verify` green on the branch (includes new `check:product-box`).\n- All `tests/scripts/product-box/*.test.ts` pass.\n- ADR-0023 filed and indexed.\n- `sites/box/index.html` renders the 3D box, embedded card injected into `sites/index.html` at the marker slot.\n- Manual one-shot before merge: open the box page, verify three viewport widths, toggle prefers-reduced-motion, check og-card.svg.\n- PR opened, Codex review drained, CI green.\n- Release notes tag this work as **v0.8.1** (patch on the v0.8 line).\n\n## Reviewer verdicts (pre-execution)\n\n- Spec — Approved (advisory tweaks applied; F3/F4 fixed in PR #144 review).\n- Plan — Approved (5 issues from writing-plans reviewer + 2 from Codex addressed: orchestrate file location, targeted-test runner, PowerShell-safe one-shot file, hash-placeholder warning, agent color, hardcoded path, copy/restore dance).\n\n## Out of scope\n\n- Feature-level boxes (one-per-spec) — explicitly deferred to a future ADR.\n- Pixel-perfect 3D photorealism — CSS-only is sufficient.\n- Visual regression / cross-browser matrix beyond modern evergreen.\n- Pricing, integrations, customer logos, roadmap commitments on the box face.\n\n## Tracking\n\n- Release line: **v0.8.1** (under v0.8, #106)\n- Design PR (merged): #144\n- ADR re-allocation correction: #206\n- Spec: `docs/superpowers/specs/2026-05-01-product-box-design.md`\n- Plan: `docs/superpowers/plans/2026-05-01-product-box.md`\n- ADR (to file in Chunk 1): `docs/adr/0023-add-product-box-feature.md`\n- Methodology (to file in Chunk 1): `docs/product-box.md`\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)\n",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145/timeline",
      "performed_via_github_app": null,
      "state_reason": null,
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25113527988,
    "node_id": "LE_lADOSNUxQM8AAAABBC0JH88AAAAF2OIGtA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25113527988",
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
    "created_at": "2026-05-03T22:38:14Z",
    "label": {
      "name": "roadmap",
      "color": "5319e7"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/145",
      "id": 4365027615,
      "node_id": "I_kwDOSNUxQM8AAAABBC0JHw",
      "number": 145,
      "title": "v0.8.1 — Product box feature",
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
        },
        {
          "id": 10832181916,
          "node_id": "LA_kwDOSNUxQM8AAAAChaX6nA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap",
          "name": "roadmap",
          "color": "5319e7",
          "default": false,
          "description": "Roadmap epic / version-tracking issue"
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
          "id": 10841685271,
          "node_id": "LA_kwDOSNUxQM8AAAAChjb9Fw",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/v0.8.1",
          "name": "v0.8.1",
          "color": "ededed",
          "default": false,
          "description": "v0.8.1 patch release"
        },
        {
          "id": 10845759385,
          "node_id": "LA_kwDOSNUxQM8AAAAChnUnmQ",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P3",
          "name": "P3",
          "color": "fbca04",
          "default": false,
          "description": "Medium / planned, can wait"
        },
        {
          "id": 10872208191,
          "node_id": "LA_kwDOSNUxQM8AAAACiAi7Pw",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:product-page",
          "name": "roadmap:product-page",
          "color": "22d3ee",
          "default": false,
          "description": "Content-driven product page generator and product-box visualization on GitHub Pages"
        }
      ],
      "state": "open",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 1,
      "created_at": "2026-05-01T15:01:56Z",
      "updated_at": "2026-05-05T18:48:56Z",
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
      "body": "> **Release line:** v0.8.1 — patch release on top of v0.8 (Content-driven product page generator, #106).\n\n## What\n\nImplement the **product-box** feature: an early-stage, public visualization of the envisioned product, paired with the existing product page through a marker-slot contract. Ships as **v0.8.1** since it extends the v0.8 product-page surface without changing its content contract.\n\n## Status\n\n✅ Design PR #144 merged.\n✅ Prior ADR slot bump PR #146 merged.\n🟡 ADR re-allocation correction opened: #206 updates the tracked plan/spec from the occupied ADR-0019 slot to **ADR-0023**.\n\n## Pick up here\n\nThis issue is the canonical entry point for executing the implementation plan after #206 merges.\n\n### 1. Read the design spec\n[`docs/superpowers/specs/2026-05-01-product-box-design.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/superpowers/specs/2026-05-01-product-box-design.md)\n\n### 2. Read the implementation plan\n[`docs/superpowers/plans/2026-05-01-product-box.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/superpowers/plans/2026-05-01-product-box.md)\n\n### 3. Kick off implementation\n\n```bash\n# from repo root, on main:\ngit pull\ngit worktree add -b feat/product-box .worktrees/product-box main\ncd .worktrees/product-box\nnpm ci\n```\n\nThen follow the plan starting at **Chunk 1, Task 1.2** (Task 1.1's spec/plan presence-check is now a confirmation step — both files are tracked on main).\n\n### 4. Use subagent-driven development\nInvoke the `superpowers:subagent-driven-development` skill. The plan has 7 chunks, each gated by `plan-document-reviewer`. Fresh subagent per task. Two-stage review per chunk.\n\n## Plan structure (7 chunks)\n\n| Chunk | Scope |\n|---|---|\n| 1 | Foundation — branch, **ADR-0023**, methodology doc |\n| 2 | `box.yml` schema + content libs (validate, derive-status, derive-stage, skill-hash, source resolver) |\n| 3 | Pure renderer (HTML / CSS / SVG) + snapshot tests under `tests/scripts/product-box/` |\n| 4 | Slot injector (idempotent, with append fallback) |\n| 5 | Skill, agent, slash command, auto-hooks |\n| 6 | Verify-gate check `check:product-box` (schema, tokens, slot integrity, drift) |\n| 7 | Initial generation, indexes, end-to-end manual test, PR |\n\nEach chunk ends with a commit and a reviewer dispatch.\n\n## Acceptance criteria\n\n- All 7 chunks committed to `feat/product-box`.\n- `npm run verify` green on the branch (includes new `check:product-box`).\n- All `tests/scripts/product-box/*.test.ts` pass.\n- ADR-0023 filed and indexed.\n- `sites/box/index.html` renders the 3D box, embedded card injected into `sites/index.html` at the marker slot.\n- Manual one-shot before merge: open the box page, verify three viewport widths, toggle prefers-reduced-motion, check og-card.svg.\n- PR opened, Codex review drained, CI green.\n- Release notes tag this work as **v0.8.1** (patch on the v0.8 line).\n\n## Reviewer verdicts (pre-execution)\n\n- Spec — Approved (advisory tweaks applied; F3/F4 fixed in PR #144 review).\n- Plan — Approved (5 issues from writing-plans reviewer + 2 from Codex addressed: orchestrate file location, targeted-test runner, PowerShell-safe one-shot file, hash-placeholder warning, agent color, hardcoded path, copy/restore dance).\n\n## Out of scope\n\n- Feature-level boxes (one-per-spec) — explicitly deferred to a future ADR.\n- Pixel-perfect 3D photorealism — CSS-only is sufficient.\n- Visual regression / cross-browser matrix beyond modern evergreen.\n- Pricing, integrations, customer logos, roadmap commitments on the box face.\n\n## Tracking\n\n- Release line: **v0.8.1** (under v0.8, #106)\n- Design PR (merged): #144\n- ADR re-allocation correction: #206\n- Spec: `docs/superpowers/specs/2026-05-01-product-box-design.md`\n- Plan: `docs/superpowers/plans/2026-05-01-product-box.md`\n- ADR (to file in Chunk 1): `docs/adr/0023-add-product-box-feature.md`\n- Methodology (to file in Chunk 1): `docs/product-box.md`\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)\n",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145/timeline",
      "performed_via_github_app": null,
      "state_reason": null,
      "pinned_comment": null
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
  },
  {
    "id": 25113527982,
    "node_id": "LE_lADOSNUxQM8AAAABBC0JH88AAAAF2OIGrg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25113527982",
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
    "created_at": "2026-05-03T22:38:14Z",
    "label": {
      "name": "P3",
      "color": "fbca04"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/145",
      "id": 4365027615,
      "node_id": "I_kwDOSNUxQM8AAAABBC0JHw",
      "number": 145,
      "title": "v0.8.1 — Product box feature",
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
        },
        {
          "id": 10832181916,
          "node_id": "LA_kwDOSNUxQM8AAAAChaX6nA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap",
          "name": "roadmap",
          "color": "5319e7",
          "default": false,
          "description": "Roadmap epic / version-tracking issue"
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
          "id": 10841685271,
          "node_id": "LA_kwDOSNUxQM8AAAAChjb9Fw",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/v0.8.1",
          "name": "v0.8.1",
          "color": "ededed",
          "default": false,
          "description": "v0.8.1 patch release"
        },
        {
          "id": 10845759385,
          "node_id": "LA_kwDOSNUxQM8AAAAChnUnmQ",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P3",
          "name": "P3",
          "color": "fbca04",
          "default": false,
          "description": "Medium / planned, can wait"
        },
        {
          "id": 10872208191,
          "node_id": "LA_kwDOSNUxQM8AAAACiAi7Pw",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:product-page",
          "name": "roadmap:product-page",
          "color": "22d3ee",
          "default": false,
          "description": "Content-driven product page generator and product-box visualization on GitHub Pages"
        }
      ],
      "state": "open",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 1,
      "created_at": "2026-05-01T15:01:56Z",
      "updated_at": "2026-05-05T18:48:56Z",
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
      "body": "> **Release line:** v0.8.1 — patch release on top of v0.8 (Content-driven product page generator, #106).\n\n## What\n\nImplement the **product-box** feature: an early-stage, public visualization of the envisioned product, paired with the existing product page through a marker-slot contract. Ships as **v0.8.1** since it extends the v0.8 product-page surface without changing its content contract.\n\n## Status\n\n✅ Design PR #144 merged.\n✅ Prior ADR slot bump PR #146 merged.\n🟡 ADR re-allocation correction opened: #206 updates the tracked plan/spec from the occupied ADR-0019 slot to **ADR-0023**.\n\n## Pick up here\n\nThis issue is the canonical entry point for executing the implementation plan after #206 merges.\n\n### 1. Read the design spec\n[`docs/superpowers/specs/2026-05-01-product-box-design.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/superpowers/specs/2026-05-01-product-box-design.md)\n\n### 2. Read the implementation plan\n[`docs/superpowers/plans/2026-05-01-product-box.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/superpowers/plans/2026-05-01-product-box.md)\n\n### 3. Kick off implementation\n\n```bash\n# from repo root, on main:\ngit pull\ngit worktree add -b feat/product-box .worktrees/product-box main\ncd .worktrees/product-box\nnpm ci\n```\n\nThen follow the plan starting at **Chunk 1, Task 1.2** (Task 1.1's spec/plan presence-check is now a confirmation step — both files are tracked on main).\n\n### 4. Use subagent-driven development\nInvoke the `superpowers:subagent-driven-development` skill. The plan has 7 chunks, each gated by `plan-document-reviewer`. Fresh subagent per task. Two-stage review per chunk.\n\n## Plan structure (7 chunks)\n\n| Chunk | Scope |\n|---|---|\n| 1 | Foundation — branch, **ADR-0023**, methodology doc |\n| 2 | `box.yml` schema + content libs (validate, derive-status, derive-stage, skill-hash, source resolver) |\n| 3 | Pure renderer (HTML / CSS / SVG) + snapshot tests under `tests/scripts/product-box/` |\n| 4 | Slot injector (idempotent, with append fallback) |\n| 5 | Skill, agent, slash command, auto-hooks |\n| 6 | Verify-gate check `check:product-box` (schema, tokens, slot integrity, drift) |\n| 7 | Initial generation, indexes, end-to-end manual test, PR |\n\nEach chunk ends with a commit and a reviewer dispatch.\n\n## Acceptance criteria\n\n- All 7 chunks committed to `feat/product-box`.\n- `npm run verify` green on the branch (includes new `check:product-box`).\n- All `tests/scripts/product-box/*.test.ts` pass.\n- ADR-0023 filed and indexed.\n- `sites/box/index.html` renders the 3D box, embedded card injected into `sites/index.html` at the marker slot.\n- Manual one-shot before merge: open the box page, verify three viewport widths, toggle prefers-reduced-motion, check og-card.svg.\n- PR opened, Codex review drained, CI green.\n- Release notes tag this work as **v0.8.1** (patch on the v0.8 line).\n\n## Reviewer verdicts (pre-execution)\n\n- Spec — Approved (advisory tweaks applied; F3/F4 fixed in PR #144 review).\n- Plan — Approved (5 issues from writing-plans reviewer + 2 from Codex addressed: orchestrate file location, targeted-test runner, PowerShell-safe one-shot file, hash-placeholder warning, agent color, hardcoded path, copy/restore dance).\n\n## Out of scope\n\n- Feature-level boxes (one-per-spec) — explicitly deferred to a future ADR.\n- Pixel-perfect 3D photorealism — CSS-only is sufficient.\n- Visual regression / cross-browser matrix beyond modern evergreen.\n- Pricing, integrations, customer logos, roadmap commitments on the box face.\n\n## Tracking\n\n- Release line: **v0.8.1** (under v0.8, #106)\n- Design PR (merged): #144\n- ADR re-allocation correction: #206\n- Spec: `docs/superpowers/specs/2026-05-01-product-box-design.md`\n- Plan: `docs/superpowers/plans/2026-05-01-product-box.md`\n- ADR (to file in Chunk 1): `docs/adr/0023-add-product-box-feature.md`\n- Methodology (to file in Chunk 1): `docs/product-box.md`\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)\n",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145/timeline",
      "performed_via_github_app": null,
      "state_reason": null,
      "pinned_comment": null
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
  },
  {
    "id": 25094343182,
    "node_id": "UNLE_lADOSNUxQM8AAAABBC0JH88AAAAF171KDg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25094343182",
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
    "event": "unlabeled",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-05-02T13:43:55Z",
    "label": {
      "name": "P3",
      "color": "fbca04"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/145",
      "id": 4365027615,
      "node_id": "I_kwDOSNUxQM8AAAABBC0JHw",
      "number": 145,
      "title": "v0.8.1 — Product box feature",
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
        },
        {
          "id": 10832181916,
          "node_id": "LA_kwDOSNUxQM8AAAAChaX6nA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap",
          "name": "roadmap",
          "color": "5319e7",
          "default": false,
          "description": "Roadmap epic / version-tracking issue"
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
          "id": 10841685271,
          "node_id": "LA_kwDOSNUxQM8AAAAChjb9Fw",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/v0.8.1",
          "name": "v0.8.1",
          "color": "ededed",
          "default": false,
          "description": "v0.8.1 patch release"
        },
        {
          "id": 10845759385,
          "node_id": "LA_kwDOSNUxQM8AAAAChnUnmQ",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P3",
          "name": "P3",
          "color": "fbca04",
          "default": false,
          "description": "Medium / planned, can wait"
        },
        {
          "id": 10872208191,
          "node_id": "LA_kwDOSNUxQM8AAAACiAi7Pw",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:product-page",
          "name": "roadmap:product-page",
          "color": "22d3ee",
          "default": false,
          "description": "Content-driven product page generator and product-box visualization on GitHub Pages"
        }
      ],
      "state": "open",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 1,
      "created_at": "2026-05-01T15:01:56Z",
      "updated_at": "2026-05-05T18:48:56Z",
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
      "body": "> **Release line:** v0.8.1 — patch release on top of v0.8 (Content-driven product page generator, #106).\n\n## What\n\nImplement the **product-box** feature: an early-stage, public visualization of the envisioned product, paired with the existing product page through a marker-slot contract. Ships as **v0.8.1** since it extends the v0.8 product-page surface without changing its content contract.\n\n## Status\n\n✅ Design PR #144 merged.\n✅ Prior ADR slot bump PR #146 merged.\n🟡 ADR re-allocation correction opened: #206 updates the tracked plan/spec from the occupied ADR-0019 slot to **ADR-0023**.\n\n## Pick up here\n\nThis issue is the canonical entry point for executing the implementation plan after #206 merges.\n\n### 1. Read the design spec\n[`docs/superpowers/specs/2026-05-01-product-box-design.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/superpowers/specs/2026-05-01-product-box-design.md)\n\n### 2. Read the implementation plan\n[`docs/superpowers/plans/2026-05-01-product-box.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/superpowers/plans/2026-05-01-product-box.md)\n\n### 3. Kick off implementation\n\n```bash\n# from repo root, on main:\ngit pull\ngit worktree add -b feat/product-box .worktrees/product-box main\ncd .worktrees/product-box\nnpm ci\n```\n\nThen follow the plan starting at **Chunk 1, Task 1.2** (Task 1.1's spec/plan presence-check is now a confirmation step — both files are tracked on main).\n\n### 4. Use subagent-driven development\nInvoke the `superpowers:subagent-driven-development` skill. The plan has 7 chunks, each gated by `plan-document-reviewer`. Fresh subagent per task. Two-stage review per chunk.\n\n## Plan structure (7 chunks)\n\n| Chunk | Scope |\n|---|---|\n| 1 | Foundation — branch, **ADR-0023**, methodology doc |\n| 2 | `box.yml` schema + content libs (validate, derive-status, derive-stage, skill-hash, source resolver) |\n| 3 | Pure renderer (HTML / CSS / SVG) + snapshot tests under `tests/scripts/product-box/` |\n| 4 | Slot injector (idempotent, with append fallback) |\n| 5 | Skill, agent, slash command, auto-hooks |\n| 6 | Verify-gate check `check:product-box` (schema, tokens, slot integrity, drift) |\n| 7 | Initial generation, indexes, end-to-end manual test, PR |\n\nEach chunk ends with a commit and a reviewer dispatch.\n\n## Acceptance criteria\n\n- All 7 chunks committed to `feat/product-box`.\n- `npm run verify` green on the branch (includes new `check:product-box`).\n- All `tests/scripts/product-box/*.test.ts` pass.\n- ADR-0023 filed and indexed.\n- `sites/box/index.html` renders the 3D box, embedded card injected into `sites/index.html` at the marker slot.\n- Manual one-shot before merge: open the box page, verify three viewport widths, toggle prefers-reduced-motion, check og-card.svg.\n- PR opened, Codex review drained, CI green.\n- Release notes tag this work as **v0.8.1** (patch on the v0.8 line).\n\n## Reviewer verdicts (pre-execution)\n\n- Spec — Approved (advisory tweaks applied; F3/F4 fixed in PR #144 review).\n- Plan — Approved (5 issues from writing-plans reviewer + 2 from Codex addressed: orchestrate file location, targeted-test runner, PowerShell-safe one-shot file, hash-placeholder warning, agent color, hardcoded path, copy/restore dance).\n\n## Out of scope\n\n- Feature-level boxes (one-per-spec) — explicitly deferred to a future ADR.\n- Pixel-perfect 3D photorealism — CSS-only is sufficient.\n- Visual regression / cross-browser matrix beyond modern evergreen.\n- Pricing, integrations, customer logos, roadmap commitments on the box face.\n\n## Tracking\n\n- Release line: **v0.8.1** (under v0.8, #106)\n- Design PR (merged): #144\n- ADR re-allocation correction: #206\n- Spec: `docs/superpowers/specs/2026-05-01-product-box-design.md`\n- Plan: `docs/superpowers/plans/2026-05-01-product-box.md`\n- ADR (to file in Chunk 1): `docs/adr/0023-add-product-box-feature.md`\n- Methodology (to file in Chunk 1): `docs/product-box.md`\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)\n",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145/timeline",
      "performed_via_github_app": null,
      "state_reason": null,
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25094322064,
    "node_id": "LE_lADOSNUxQM8AAAABBC0JH88AAAAF17z3kA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25094322064",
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
    "created_at": "2026-05-02T13:41:44Z",
    "label": {
      "name": "P3",
      "color": "fbca04"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/145",
      "id": 4365027615,
      "node_id": "I_kwDOSNUxQM8AAAABBC0JHw",
      "number": 145,
      "title": "v0.8.1 — Product box feature",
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
        },
        {
          "id": 10832181916,
          "node_id": "LA_kwDOSNUxQM8AAAAChaX6nA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap",
          "name": "roadmap",
          "color": "5319e7",
          "default": false,
          "description": "Roadmap epic / version-tracking issue"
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
          "id": 10841685271,
          "node_id": "LA_kwDOSNUxQM8AAAAChjb9Fw",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/v0.8.1",
          "name": "v0.8.1",
          "color": "ededed",
          "default": false,
          "description": "v0.8.1 patch release"
        },
        {
          "id": 10845759385,
          "node_id": "LA_kwDOSNUxQM8AAAAChnUnmQ",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P3",
          "name": "P3",
          "color": "fbca04",
          "default": false,
          "description": "Medium / planned, can wait"
        },
        {
          "id": 10872208191,
          "node_id": "LA_kwDOSNUxQM8AAAACiAi7Pw",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:product-page",
          "name": "roadmap:product-page",
          "color": "22d3ee",
          "default": false,
          "description": "Content-driven product page generator and product-box visualization on GitHub Pages"
        }
      ],
      "state": "open",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 1,
      "created_at": "2026-05-01T15:01:56Z",
      "updated_at": "2026-05-05T18:48:56Z",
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
      "body": "> **Release line:** v0.8.1 — patch release on top of v0.8 (Content-driven product page generator, #106).\n\n## What\n\nImplement the **product-box** feature: an early-stage, public visualization of the envisioned product, paired with the existing product page through a marker-slot contract. Ships as **v0.8.1** since it extends the v0.8 product-page surface without changing its content contract.\n\n## Status\n\n✅ Design PR #144 merged.\n✅ Prior ADR slot bump PR #146 merged.\n🟡 ADR re-allocation correction opened: #206 updates the tracked plan/spec from the occupied ADR-0019 slot to **ADR-0023**.\n\n## Pick up here\n\nThis issue is the canonical entry point for executing the implementation plan after #206 merges.\n\n### 1. Read the design spec\n[`docs/superpowers/specs/2026-05-01-product-box-design.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/superpowers/specs/2026-05-01-product-box-design.md)\n\n### 2. Read the implementation plan\n[`docs/superpowers/plans/2026-05-01-product-box.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/superpowers/plans/2026-05-01-product-box.md)\n\n### 3. Kick off implementation\n\n```bash\n# from repo root, on main:\ngit pull\ngit worktree add -b feat/product-box .worktrees/product-box main\ncd .worktrees/product-box\nnpm ci\n```\n\nThen follow the plan starting at **Chunk 1, Task 1.2** (Task 1.1's spec/plan presence-check is now a confirmation step — both files are tracked on main).\n\n### 4. Use subagent-driven development\nInvoke the `superpowers:subagent-driven-development` skill. The plan has 7 chunks, each gated by `plan-document-reviewer`. Fresh subagent per task. Two-stage review per chunk.\n\n## Plan structure (7 chunks)\n\n| Chunk | Scope |\n|---|---|\n| 1 | Foundation — branch, **ADR-0023**, methodology doc |\n| 2 | `box.yml` schema + content libs (validate, derive-status, derive-stage, skill-hash, source resolver) |\n| 3 | Pure renderer (HTML / CSS / SVG) + snapshot tests under `tests/scripts/product-box/` |\n| 4 | Slot injector (idempotent, with append fallback) |\n| 5 | Skill, agent, slash command, auto-hooks |\n| 6 | Verify-gate check `check:product-box` (schema, tokens, slot integrity, drift) |\n| 7 | Initial generation, indexes, end-to-end manual test, PR |\n\nEach chunk ends with a commit and a reviewer dispatch.\n\n## Acceptance criteria\n\n- All 7 chunks committed to `feat/product-box`.\n- `npm run verify` green on the branch (includes new `check:product-box`).\n- All `tests/scripts/product-box/*.test.ts` pass.\n- ADR-0023 filed and indexed.\n- `sites/box/index.html` renders the 3D box, embedded card injected into `sites/index.html` at the marker slot.\n- Manual one-shot before merge: open the box page, verify three viewport widths, toggle prefers-reduced-motion, check og-card.svg.\n- PR opened, Codex review drained, CI green.\n- Release notes tag this work as **v0.8.1** (patch on the v0.8 line).\n\n## Reviewer verdicts (pre-execution)\n\n- Spec — Approved (advisory tweaks applied; F3/F4 fixed in PR #144 review).\n- Plan — Approved (5 issues from writing-plans reviewer + 2 from Codex addressed: orchestrate file location, targeted-test runner, PowerShell-safe one-shot file, hash-placeholder warning, agent color, hardcoded path, copy/restore dance).\n\n## Out of scope\n\n- Feature-level boxes (one-per-spec) — explicitly deferred to a future ADR.\n- Pixel-perfect 3D photorealism — CSS-only is sufficient.\n- Visual regression / cross-browser matrix beyond modern evergreen.\n- Pricing, integrations, customer logos, roadmap commitments on the box face.\n\n## Tracking\n\n- Release line: **v0.8.1** (under v0.8, #106)\n- Design PR (merged): #144\n- ADR re-allocation correction: #206\n- Spec: `docs/superpowers/specs/2026-05-01-product-box-design.md`\n- Plan: `docs/superpowers/plans/2026-05-01-product-box.md`\n- ADR (to file in Chunk 1): `docs/adr/0023-add-product-box-feature.md`\n- Methodology (to file in Chunk 1): `docs/product-box.md`\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)\n",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145/timeline",
      "performed_via_github_app": null,
      "state_reason": null,
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25084818999,
    "node_id": "LE_lADOSNUxQM8AAAABBC0JH88AAAAF1yv2Nw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25084818999",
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
    "created_at": "2026-05-01T22:49:08Z",
    "label": {
      "name": "v0.8.1",
      "color": "ededed"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/145",
      "id": 4365027615,
      "node_id": "I_kwDOSNUxQM8AAAABBC0JHw",
      "number": 145,
      "title": "v0.8.1 — Product box feature",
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
        },
        {
          "id": 10832181916,
          "node_id": "LA_kwDOSNUxQM8AAAAChaX6nA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap",
          "name": "roadmap",
          "color": "5319e7",
          "default": false,
          "description": "Roadmap epic / version-tracking issue"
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
          "id": 10841685271,
          "node_id": "LA_kwDOSNUxQM8AAAAChjb9Fw",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/v0.8.1",
          "name": "v0.8.1",
          "color": "ededed",
          "default": false,
          "description": "v0.8.1 patch release"
        },
        {
          "id": 10845759385,
          "node_id": "LA_kwDOSNUxQM8AAAAChnUnmQ",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P3",
          "name": "P3",
          "color": "fbca04",
          "default": false,
          "description": "Medium / planned, can wait"
        },
        {
          "id": 10872208191,
          "node_id": "LA_kwDOSNUxQM8AAAACiAi7Pw",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:product-page",
          "name": "roadmap:product-page",
          "color": "22d3ee",
          "default": false,
          "description": "Content-driven product page generator and product-box visualization on GitHub Pages"
        }
      ],
      "state": "open",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 1,
      "created_at": "2026-05-01T15:01:56Z",
      "updated_at": "2026-05-05T18:48:56Z",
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
      "body": "> **Release line:** v0.8.1 — patch release on top of v0.8 (Content-driven product page generator, #106).\n\n## What\n\nImplement the **product-box** feature: an early-stage, public visualization of the envisioned product, paired with the existing product page through a marker-slot contract. Ships as **v0.8.1** since it extends the v0.8 product-page surface without changing its content contract.\n\n## Status\n\n✅ Design PR #144 merged.\n✅ Prior ADR slot bump PR #146 merged.\n🟡 ADR re-allocation correction opened: #206 updates the tracked plan/spec from the occupied ADR-0019 slot to **ADR-0023**.\n\n## Pick up here\n\nThis issue is the canonical entry point for executing the implementation plan after #206 merges.\n\n### 1. Read the design spec\n[`docs/superpowers/specs/2026-05-01-product-box-design.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/superpowers/specs/2026-05-01-product-box-design.md)\n\n### 2. Read the implementation plan\n[`docs/superpowers/plans/2026-05-01-product-box.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/superpowers/plans/2026-05-01-product-box.md)\n\n### 3. Kick off implementation\n\n```bash\n# from repo root, on main:\ngit pull\ngit worktree add -b feat/product-box .worktrees/product-box main\ncd .worktrees/product-box\nnpm ci\n```\n\nThen follow the plan starting at **Chunk 1, Task 1.2** (Task 1.1's spec/plan presence-check is now a confirmation step — both files are tracked on main).\n\n### 4. Use subagent-driven development\nInvoke the `superpowers:subagent-driven-development` skill. The plan has 7 chunks, each gated by `plan-document-reviewer`. Fresh subagent per task. Two-stage review per chunk.\n\n## Plan structure (7 chunks)\n\n| Chunk | Scope |\n|---|---|\n| 1 | Foundation — branch, **ADR-0023**, methodology doc |\n| 2 | `box.yml` schema + content libs (validate, derive-status, derive-stage, skill-hash, source resolver) |\n| 3 | Pure renderer (HTML / CSS / SVG) + snapshot tests under `tests/scripts/product-box/` |\n| 4 | Slot injector (idempotent, with append fallback) |\n| 5 | Skill, agent, slash command, auto-hooks |\n| 6 | Verify-gate check `check:product-box` (schema, tokens, slot integrity, drift) |\n| 7 | Initial generation, indexes, end-to-end manual test, PR |\n\nEach chunk ends with a commit and a reviewer dispatch.\n\n## Acceptance criteria\n\n- All 7 chunks committed to `feat/product-box`.\n- `npm run verify` green on the branch (includes new `check:product-box`).\n- All `tests/scripts/product-box/*.test.ts` pass.\n- ADR-0023 filed and indexed.\n- `sites/box/index.html` renders the 3D box, embedded card injected into `sites/index.html` at the marker slot.\n- Manual one-shot before merge: open the box page, verify three viewport widths, toggle prefers-reduced-motion, check og-card.svg.\n- PR opened, Codex review drained, CI green.\n- Release notes tag this work as **v0.8.1** (patch on the v0.8 line).\n\n## Reviewer verdicts (pre-execution)\n\n- Spec — Approved (advisory tweaks applied; F3/F4 fixed in PR #144 review).\n- Plan — Approved (5 issues from writing-plans reviewer + 2 from Codex addressed: orchestrate file location, targeted-test runner, PowerShell-safe one-shot file, hash-placeholder warning, agent color, hardcoded path, copy/restore dance).\n\n## Out of scope\n\n- Feature-level boxes (one-per-spec) — explicitly deferred to a future ADR.\n- Pixel-perfect 3D photorealism — CSS-only is sufficient.\n- Visual regression / cross-browser matrix beyond modern evergreen.\n- Pricing, integrations, customer logos, roadmap commitments on the box face.\n\n## Tracking\n\n- Release line: **v0.8.1** (under v0.8, #106)\n- Design PR (merged): #144\n- ADR re-allocation correction: #206\n- Spec: `docs/superpowers/specs/2026-05-01-product-box-design.md`\n- Plan: `docs/superpowers/plans/2026-05-01-product-box.md`\n- ADR (to file in Chunk 1): `docs/adr/0023-add-product-box-feature.md`\n- Methodology (to file in Chunk 1): `docs/product-box.md`\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)\n",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145/timeline",
      "performed_via_github_app": null,
      "state_reason": null,
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25084818994,
    "node_id": "UNLE_lADOSNUxQM8AAAABBC0JH88AAAAF1yv2Mg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25084818994",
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
    "event": "unlabeled",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-05-01T22:49:08Z",
    "label": {
      "name": "v0.8",
      "color": "ededed"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/145",
      "id": 4365027615,
      "node_id": "I_kwDOSNUxQM8AAAABBC0JHw",
      "number": 145,
      "title": "v0.8.1 — Product box feature",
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
        },
        {
          "id": 10832181916,
          "node_id": "LA_kwDOSNUxQM8AAAAChaX6nA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap",
          "name": "roadmap",
          "color": "5319e7",
          "default": false,
          "description": "Roadmap epic / version-tracking issue"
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
          "id": 10841685271,
          "node_id": "LA_kwDOSNUxQM8AAAAChjb9Fw",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/v0.8.1",
          "name": "v0.8.1",
          "color": "ededed",
          "default": false,
          "description": "v0.8.1 patch release"
        },
        {
          "id": 10845759385,
          "node_id": "LA_kwDOSNUxQM8AAAAChnUnmQ",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P3",
          "name": "P3",
          "color": "fbca04",
          "default": false,
          "description": "Medium / planned, can wait"
        },
        {
          "id": 10872208191,
          "node_id": "LA_kwDOSNUxQM8AAAACiAi7Pw",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:product-page",
          "name": "roadmap:product-page",
          "color": "22d3ee",
          "default": false,
          "description": "Content-driven product page generator and product-box visualization on GitHub Pages"
        }
      ],
      "state": "open",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 1,
      "created_at": "2026-05-01T15:01:56Z",
      "updated_at": "2026-05-05T18:48:56Z",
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
      "body": "> **Release line:** v0.8.1 — patch release on top of v0.8 (Content-driven product page generator, #106).\n\n## What\n\nImplement the **product-box** feature: an early-stage, public visualization of the envisioned product, paired with the existing product page through a marker-slot contract. Ships as **v0.8.1** since it extends the v0.8 product-page surface without changing its content contract.\n\n## Status\n\n✅ Design PR #144 merged.\n✅ Prior ADR slot bump PR #146 merged.\n🟡 ADR re-allocation correction opened: #206 updates the tracked plan/spec from the occupied ADR-0019 slot to **ADR-0023**.\n\n## Pick up here\n\nThis issue is the canonical entry point for executing the implementation plan after #206 merges.\n\n### 1. Read the design spec\n[`docs/superpowers/specs/2026-05-01-product-box-design.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/superpowers/specs/2026-05-01-product-box-design.md)\n\n### 2. Read the implementation plan\n[`docs/superpowers/plans/2026-05-01-product-box.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/superpowers/plans/2026-05-01-product-box.md)\n\n### 3. Kick off implementation\n\n```bash\n# from repo root, on main:\ngit pull\ngit worktree add -b feat/product-box .worktrees/product-box main\ncd .worktrees/product-box\nnpm ci\n```\n\nThen follow the plan starting at **Chunk 1, Task 1.2** (Task 1.1's spec/plan presence-check is now a confirmation step — both files are tracked on main).\n\n### 4. Use subagent-driven development\nInvoke the `superpowers:subagent-driven-development` skill. The plan has 7 chunks, each gated by `plan-document-reviewer`. Fresh subagent per task. Two-stage review per chunk.\n\n## Plan structure (7 chunks)\n\n| Chunk | Scope |\n|---|---|\n| 1 | Foundation — branch, **ADR-0023**, methodology doc |\n| 2 | `box.yml` schema + content libs (validate, derive-status, derive-stage, skill-hash, source resolver) |\n| 3 | Pure renderer (HTML / CSS / SVG) + snapshot tests under `tests/scripts/product-box/` |\n| 4 | Slot injector (idempotent, with append fallback) |\n| 5 | Skill, agent, slash command, auto-hooks |\n| 6 | Verify-gate check `check:product-box` (schema, tokens, slot integrity, drift) |\n| 7 | Initial generation, indexes, end-to-end manual test, PR |\n\nEach chunk ends with a commit and a reviewer dispatch.\n\n## Acceptance criteria\n\n- All 7 chunks committed to `feat/product-box`.\n- `npm run verify` green on the branch (includes new `check:product-box`).\n- All `tests/scripts/product-box/*.test.ts` pass.\n- ADR-0023 filed and indexed.\n- `sites/box/index.html` renders the 3D box, embedded card injected into `sites/index.html` at the marker slot.\n- Manual one-shot before merge: open the box page, verify three viewport widths, toggle prefers-reduced-motion, check og-card.svg.\n- PR opened, Codex review drained, CI green.\n- Release notes tag this work as **v0.8.1** (patch on the v0.8 line).\n\n## Reviewer verdicts (pre-execution)\n\n- Spec — Approved (advisory tweaks applied; F3/F4 fixed in PR #144 review).\n- Plan — Approved (5 issues from writing-plans reviewer + 2 from Codex addressed: orchestrate file location, targeted-test runner, PowerShell-safe one-shot file, hash-placeholder warning, agent color, hardcoded path, copy/restore dance).\n\n## Out of scope\n\n- Feature-level boxes (one-per-spec) — explicitly deferred to a future ADR.\n- Pixel-perfect 3D photorealism — CSS-only is sufficient.\n- Visual regression / cross-browser matrix beyond modern evergreen.\n- Pricing, integrations, customer logos, roadmap commitments on the box face.\n\n## Tracking\n\n- Release line: **v0.8.1** (under v0.8, #106)\n- Design PR (merged): #144\n- ADR re-allocation correction: #206\n- Spec: `docs/superpowers/specs/2026-05-01-product-box-design.md`\n- Plan: `docs/superpowers/plans/2026-05-01-product-box.md`\n- ADR (to file in Chunk 1): `docs/adr/0023-add-product-box-feature.md`\n- Methodology (to file in Chunk 1): `docs/product-box.md`\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)\n",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145/timeline",
      "performed_via_github_app": null,
      "state_reason": null,
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25084789097,
    "node_id": "RTE_lADOSNUxQM8AAAABBC0JH88AAAAF1yuBaQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25084789097",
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
    "event": "renamed",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-05-01T22:47:30Z",
    "rename": {
      "from": "Implement product-box feature (per plan 2026-05-01)",
      "to": "v0.8.1 — Product box feature"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/145",
      "id": 4365027615,
      "node_id": "I_kwDOSNUxQM8AAAABBC0JHw",
      "number": 145,
      "title": "v0.8.1 — Product box feature",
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
        },
        {
          "id": 10832181916,
          "node_id": "LA_kwDOSNUxQM8AAAAChaX6nA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap",
          "name": "roadmap",
          "color": "5319e7",
          "default": false,
          "description": "Roadmap epic / version-tracking issue"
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
          "id": 10841685271,
          "node_id": "LA_kwDOSNUxQM8AAAAChjb9Fw",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/v0.8.1",
          "name": "v0.8.1",
          "color": "ededed",
          "default": false,
          "description": "v0.8.1 patch release"
        },
        {
          "id": 10845759385,
          "node_id": "LA_kwDOSNUxQM8AAAAChnUnmQ",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P3",
          "name": "P3",
          "color": "fbca04",
          "default": false,
          "description": "Medium / planned, can wait"
        },
        {
          "id": 10872208191,
          "node_id": "LA_kwDOSNUxQM8AAAACiAi7Pw",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:product-page",
          "name": "roadmap:product-page",
          "color": "22d3ee",
          "default": false,
          "description": "Content-driven product page generator and product-box visualization on GitHub Pages"
        }
      ],
      "state": "open",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 1,
      "created_at": "2026-05-01T15:01:56Z",
      "updated_at": "2026-05-05T18:48:56Z",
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
      "body": "> **Release line:** v0.8.1 — patch release on top of v0.8 (Content-driven product page generator, #106).\n\n## What\n\nImplement the **product-box** feature: an early-stage, public visualization of the envisioned product, paired with the existing product page through a marker-slot contract. Ships as **v0.8.1** since it extends the v0.8 product-page surface without changing its content contract.\n\n## Status\n\n✅ Design PR #144 merged.\n✅ Prior ADR slot bump PR #146 merged.\n🟡 ADR re-allocation correction opened: #206 updates the tracked plan/spec from the occupied ADR-0019 slot to **ADR-0023**.\n\n## Pick up here\n\nThis issue is the canonical entry point for executing the implementation plan after #206 merges.\n\n### 1. Read the design spec\n[`docs/superpowers/specs/2026-05-01-product-box-design.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/superpowers/specs/2026-05-01-product-box-design.md)\n\n### 2. Read the implementation plan\n[`docs/superpowers/plans/2026-05-01-product-box.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/superpowers/plans/2026-05-01-product-box.md)\n\n### 3. Kick off implementation\n\n```bash\n# from repo root, on main:\ngit pull\ngit worktree add -b feat/product-box .worktrees/product-box main\ncd .worktrees/product-box\nnpm ci\n```\n\nThen follow the plan starting at **Chunk 1, Task 1.2** (Task 1.1's spec/plan presence-check is now a confirmation step — both files are tracked on main).\n\n### 4. Use subagent-driven development\nInvoke the `superpowers:subagent-driven-development` skill. The plan has 7 chunks, each gated by `plan-document-reviewer`. Fresh subagent per task. Two-stage review per chunk.\n\n## Plan structure (7 chunks)\n\n| Chunk | Scope |\n|---|---|\n| 1 | Foundation — branch, **ADR-0023**, methodology doc |\n| 2 | `box.yml` schema + content libs (validate, derive-status, derive-stage, skill-hash, source resolver) |\n| 3 | Pure renderer (HTML / CSS / SVG) + snapshot tests under `tests/scripts/product-box/` |\n| 4 | Slot injector (idempotent, with append fallback) |\n| 5 | Skill, agent, slash command, auto-hooks |\n| 6 | Verify-gate check `check:product-box` (schema, tokens, slot integrity, drift) |\n| 7 | Initial generation, indexes, end-to-end manual test, PR |\n\nEach chunk ends with a commit and a reviewer dispatch.\n\n## Acceptance criteria\n\n- All 7 chunks committed to `feat/product-box`.\n- `npm run verify` green on the branch (includes new `check:product-box`).\n- All `tests/scripts/product-box/*.test.ts` pass.\n- ADR-0023 filed and indexed.\n- `sites/box/index.html` renders the 3D box, embedded card injected into `sites/index.html` at the marker slot.\n- Manual one-shot before merge: open the box page, verify three viewport widths, toggle prefers-reduced-motion, check og-card.svg.\n- PR opened, Codex review drained, CI green.\n- Release notes tag this work as **v0.8.1** (patch on the v0.8 line).\n\n## Reviewer verdicts (pre-execution)\n\n- Spec — Approved (advisory tweaks applied; F3/F4 fixed in PR #144 review).\n- Plan — Approved (5 issues from writing-plans reviewer + 2 from Codex addressed: orchestrate file location, targeted-test runner, PowerShell-safe one-shot file, hash-placeholder warning, agent color, hardcoded path, copy/restore dance).\n\n## Out of scope\n\n- Feature-level boxes (one-per-spec) — explicitly deferred to a future ADR.\n- Pixel-perfect 3D photorealism — CSS-only is sufficient.\n- Visual regression / cross-browser matrix beyond modern evergreen.\n- Pricing, integrations, customer logos, roadmap commitments on the box face.\n\n## Tracking\n\n- Release line: **v0.8.1** (under v0.8, #106)\n- Design PR (merged): #144\n- ADR re-allocation correction: #206\n- Spec: `docs/superpowers/specs/2026-05-01-product-box-design.md`\n- Plan: `docs/superpowers/plans/2026-05-01-product-box.md`\n- ADR (to file in Chunk 1): `docs/adr/0023-add-product-box-feature.md`\n- Methodology (to file in Chunk 1): `docs/product-box.md`\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)\n",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145/timeline",
      "performed_via_github_app": null,
      "state_reason": null,
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25084789079,
    "node_id": "LE_lADOSNUxQM8AAAABBC0JH88AAAAF1yuBVw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25084789079",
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
    "created_at": "2026-05-01T22:47:30Z",
    "label": {
      "name": "v0.8",
      "color": "ededed"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/145",
      "id": 4365027615,
      "node_id": "I_kwDOSNUxQM8AAAABBC0JHw",
      "number": 145,
      "title": "v0.8.1 — Product box feature",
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
        },
        {
          "id": 10832181916,
          "node_id": "LA_kwDOSNUxQM8AAAAChaX6nA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap",
          "name": "roadmap",
          "color": "5319e7",
          "default": false,
          "description": "Roadmap epic / version-tracking issue"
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
          "id": 10841685271,
          "node_id": "LA_kwDOSNUxQM8AAAAChjb9Fw",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/v0.8.1",
          "name": "v0.8.1",
          "color": "ededed",
          "default": false,
          "description": "v0.8.1 patch release"
        },
        {
          "id": 10845759385,
          "node_id": "LA_kwDOSNUxQM8AAAAChnUnmQ",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P3",
          "name": "P3",
          "color": "fbca04",
          "default": false,
          "description": "Medium / planned, can wait"
        },
        {
          "id": 10872208191,
          "node_id": "LA_kwDOSNUxQM8AAAACiAi7Pw",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:product-page",
          "name": "roadmap:product-page",
          "color": "22d3ee",
          "default": false,
          "description": "Content-driven product page generator and product-box visualization on GitHub Pages"
        }
      ],
      "state": "open",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 1,
      "created_at": "2026-05-01T15:01:56Z",
      "updated_at": "2026-05-05T18:48:56Z",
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
      "body": "> **Release line:** v0.8.1 — patch release on top of v0.8 (Content-driven product page generator, #106).\n\n## What\n\nImplement the **product-box** feature: an early-stage, public visualization of the envisioned product, paired with the existing product page through a marker-slot contract. Ships as **v0.8.1** since it extends the v0.8 product-page surface without changing its content contract.\n\n## Status\n\n✅ Design PR #144 merged.\n✅ Prior ADR slot bump PR #146 merged.\n🟡 ADR re-allocation correction opened: #206 updates the tracked plan/spec from the occupied ADR-0019 slot to **ADR-0023**.\n\n## Pick up here\n\nThis issue is the canonical entry point for executing the implementation plan after #206 merges.\n\n### 1. Read the design spec\n[`docs/superpowers/specs/2026-05-01-product-box-design.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/superpowers/specs/2026-05-01-product-box-design.md)\n\n### 2. Read the implementation plan\n[`docs/superpowers/plans/2026-05-01-product-box.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/superpowers/plans/2026-05-01-product-box.md)\n\n### 3. Kick off implementation\n\n```bash\n# from repo root, on main:\ngit pull\ngit worktree add -b feat/product-box .worktrees/product-box main\ncd .worktrees/product-box\nnpm ci\n```\n\nThen follow the plan starting at **Chunk 1, Task 1.2** (Task 1.1's spec/plan presence-check is now a confirmation step — both files are tracked on main).\n\n### 4. Use subagent-driven development\nInvoke the `superpowers:subagent-driven-development` skill. The plan has 7 chunks, each gated by `plan-document-reviewer`. Fresh subagent per task. Two-stage review per chunk.\n\n## Plan structure (7 chunks)\n\n| Chunk | Scope |\n|---|---|\n| 1 | Foundation — branch, **ADR-0023**, methodology doc |\n| 2 | `box.yml` schema + content libs (validate, derive-status, derive-stage, skill-hash, source resolver) |\n| 3 | Pure renderer (HTML / CSS / SVG) + snapshot tests under `tests/scripts/product-box/` |\n| 4 | Slot injector (idempotent, with append fallback) |\n| 5 | Skill, agent, slash command, auto-hooks |\n| 6 | Verify-gate check `check:product-box` (schema, tokens, slot integrity, drift) |\n| 7 | Initial generation, indexes, end-to-end manual test, PR |\n\nEach chunk ends with a commit and a reviewer dispatch.\n\n## Acceptance criteria\n\n- All 7 chunks committed to `feat/product-box`.\n- `npm run verify` green on the branch (includes new `check:product-box`).\n- All `tests/scripts/product-box/*.test.ts` pass.\n- ADR-0023 filed and indexed.\n- `sites/box/index.html` renders the 3D box, embedded card injected into `sites/index.html` at the marker slot.\n- Manual one-shot before merge: open the box page, verify three viewport widths, toggle prefers-reduced-motion, check og-card.svg.\n- PR opened, Codex review drained, CI green.\n- Release notes tag this work as **v0.8.1** (patch on the v0.8 line).\n\n## Reviewer verdicts (pre-execution)\n\n- Spec — Approved (advisory tweaks applied; F3/F4 fixed in PR #144 review).\n- Plan — Approved (5 issues from writing-plans reviewer + 2 from Codex addressed: orchestrate file location, targeted-test runner, PowerShell-safe one-shot file, hash-placeholder warning, agent color, hardcoded path, copy/restore dance).\n\n## Out of scope\n\n- Feature-level boxes (one-per-spec) — explicitly deferred to a future ADR.\n- Pixel-perfect 3D photorealism — CSS-only is sufficient.\n- Visual regression / cross-browser matrix beyond modern evergreen.\n- Pricing, integrations, customer logos, roadmap commitments on the box face.\n\n## Tracking\n\n- Release line: **v0.8.1** (under v0.8, #106)\n- Design PR (merged): #144\n- ADR re-allocation correction: #206\n- Spec: `docs/superpowers/specs/2026-05-01-product-box-design.md`\n- Plan: `docs/superpowers/plans/2026-05-01-product-box.md`\n- ADR (to file in Chunk 1): `docs/adr/0023-add-product-box-feature.md`\n- Methodology (to file in Chunk 1): `docs/product-box.md`\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)\n",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145/timeline",
      "performed_via_github_app": null,
      "state_reason": null,
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25073395101,
    "node_id": "LE_lADOSNUxQM8AAAABBC0JH88AAAAF1n2lnQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25073395101",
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
    "created_at": "2026-05-01T15:01:57Z",
    "label": {
      "name": "product-page",
      "color": "ededed"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/145",
      "id": 4365027615,
      "node_id": "I_kwDOSNUxQM8AAAABBC0JHw",
      "number": 145,
      "title": "v0.8.1 — Product box feature",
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
        },
        {
          "id": 10832181916,
          "node_id": "LA_kwDOSNUxQM8AAAAChaX6nA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap",
          "name": "roadmap",
          "color": "5319e7",
          "default": false,
          "description": "Roadmap epic / version-tracking issue"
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
          "id": 10841685271,
          "node_id": "LA_kwDOSNUxQM8AAAAChjb9Fw",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/v0.8.1",
          "name": "v0.8.1",
          "color": "ededed",
          "default": false,
          "description": "v0.8.1 patch release"
        },
        {
          "id": 10845759385,
          "node_id": "LA_kwDOSNUxQM8AAAAChnUnmQ",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P3",
          "name": "P3",
          "color": "fbca04",
          "default": false,
          "description": "Medium / planned, can wait"
        },
        {
          "id": 10872208191,
          "node_id": "LA_kwDOSNUxQM8AAAACiAi7Pw",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:product-page",
          "name": "roadmap:product-page",
          "color": "22d3ee",
          "default": false,
          "description": "Content-driven product page generator and product-box visualization on GitHub Pages"
        }
      ],
      "state": "open",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 1,
      "created_at": "2026-05-01T15:01:56Z",
      "updated_at": "2026-05-05T18:48:56Z",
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
      "body": "> **Release line:** v0.8.1 — patch release on top of v0.8 (Content-driven product page generator, #106).\n\n## What\n\nImplement the **product-box** feature: an early-stage, public visualization of the envisioned product, paired with the existing product page through a marker-slot contract. Ships as **v0.8.1** since it extends the v0.8 product-page surface without changing its content contract.\n\n## Status\n\n✅ Design PR #144 merged.\n✅ Prior ADR slot bump PR #146 merged.\n🟡 ADR re-allocation correction opened: #206 updates the tracked plan/spec from the occupied ADR-0019 slot to **ADR-0023**.\n\n## Pick up here\n\nThis issue is the canonical entry point for executing the implementation plan after #206 merges.\n\n### 1. Read the design spec\n[`docs/superpowers/specs/2026-05-01-product-box-design.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/superpowers/specs/2026-05-01-product-box-design.md)\n\n### 2. Read the implementation plan\n[`docs/superpowers/plans/2026-05-01-product-box.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/superpowers/plans/2026-05-01-product-box.md)\n\n### 3. Kick off implementation\n\n```bash\n# from repo root, on main:\ngit pull\ngit worktree add -b feat/product-box .worktrees/product-box main\ncd .worktrees/product-box\nnpm ci\n```\n\nThen follow the plan starting at **Chunk 1, Task 1.2** (Task 1.1's spec/plan presence-check is now a confirmation step — both files are tracked on main).\n\n### 4. Use subagent-driven development\nInvoke the `superpowers:subagent-driven-development` skill. The plan has 7 chunks, each gated by `plan-document-reviewer`. Fresh subagent per task. Two-stage review per chunk.\n\n## Plan structure (7 chunks)\n\n| Chunk | Scope |\n|---|---|\n| 1 | Foundation — branch, **ADR-0023**, methodology doc |\n| 2 | `box.yml` schema + content libs (validate, derive-status, derive-stage, skill-hash, source resolver) |\n| 3 | Pure renderer (HTML / CSS / SVG) + snapshot tests under `tests/scripts/product-box/` |\n| 4 | Slot injector (idempotent, with append fallback) |\n| 5 | Skill, agent, slash command, auto-hooks |\n| 6 | Verify-gate check `check:product-box` (schema, tokens, slot integrity, drift) |\n| 7 | Initial generation, indexes, end-to-end manual test, PR |\n\nEach chunk ends with a commit and a reviewer dispatch.\n\n## Acceptance criteria\n\n- All 7 chunks committed to `feat/product-box`.\n- `npm run verify` green on the branch (includes new `check:product-box`).\n- All `tests/scripts/product-box/*.test.ts` pass.\n- ADR-0023 filed and indexed.\n- `sites/box/index.html` renders the 3D box, embedded card injected into `sites/index.html` at the marker slot.\n- Manual one-shot before merge: open the box page, verify three viewport widths, toggle prefers-reduced-motion, check og-card.svg.\n- PR opened, Codex review drained, CI green.\n- Release notes tag this work as **v0.8.1** (patch on the v0.8 line).\n\n## Reviewer verdicts (pre-execution)\n\n- Spec — Approved (advisory tweaks applied; F3/F4 fixed in PR #144 review).\n- Plan — Approved (5 issues from writing-plans reviewer + 2 from Codex addressed: orchestrate file location, targeted-test runner, PowerShell-safe one-shot file, hash-placeholder warning, agent color, hardcoded path, copy/restore dance).\n\n## Out of scope\n\n- Feature-level boxes (one-per-spec) — explicitly deferred to a future ADR.\n- Pixel-perfect 3D photorealism — CSS-only is sufficient.\n- Visual regression / cross-browser matrix beyond modern evergreen.\n- Pricing, integrations, customer logos, roadmap commitments on the box face.\n\n## Tracking\n\n- Release line: **v0.8.1** (under v0.8, #106)\n- Design PR (merged): #144\n- ADR re-allocation correction: #206\n- Spec: `docs/superpowers/specs/2026-05-01-product-box-design.md`\n- Plan: `docs/superpowers/plans/2026-05-01-product-box.md`\n- ADR (to file in Chunk 1): `docs/adr/0023-add-product-box-feature.md`\n- Methodology (to file in Chunk 1): `docs/product-box.md`\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)\n",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145/timeline",
      "performed_via_github_app": null,
      "state_reason": null,
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25073395041,
    "node_id": "LE_lADOSNUxQM8AAAABBC0JH88AAAAF1n2lYQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25073395041",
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
    "created_at": "2026-05-01T15:01:57Z",
    "label": {
      "name": "enhancement",
      "color": "a2eeef"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/145",
      "id": 4365027615,
      "node_id": "I_kwDOSNUxQM8AAAABBC0JHw",
      "number": 145,
      "title": "v0.8.1 — Product box feature",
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
        },
        {
          "id": 10832181916,
          "node_id": "LA_kwDOSNUxQM8AAAAChaX6nA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap",
          "name": "roadmap",
          "color": "5319e7",
          "default": false,
          "description": "Roadmap epic / version-tracking issue"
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
          "id": 10841685271,
          "node_id": "LA_kwDOSNUxQM8AAAAChjb9Fw",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/v0.8.1",
          "name": "v0.8.1",
          "color": "ededed",
          "default": false,
          "description": "v0.8.1 patch release"
        },
        {
          "id": 10845759385,
          "node_id": "LA_kwDOSNUxQM8AAAAChnUnmQ",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P3",
          "name": "P3",
          "color": "fbca04",
          "default": false,
          "description": "Medium / planned, can wait"
        },
        {
          "id": 10872208191,
          "node_id": "LA_kwDOSNUxQM8AAAACiAi7Pw",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:product-page",
          "name": "roadmap:product-page",
          "color": "22d3ee",
          "default": false,
          "description": "Content-driven product page generator and product-box visualization on GitHub Pages"
        }
      ],
      "state": "open",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 1,
      "created_at": "2026-05-01T15:01:56Z",
      "updated_at": "2026-05-05T18:48:56Z",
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
      "body": "> **Release line:** v0.8.1 — patch release on top of v0.8 (Content-driven product page generator, #106).\n\n## What\n\nImplement the **product-box** feature: an early-stage, public visualization of the envisioned product, paired with the existing product page through a marker-slot contract. Ships as **v0.8.1** since it extends the v0.8 product-page surface without changing its content contract.\n\n## Status\n\n✅ Design PR #144 merged.\n✅ Prior ADR slot bump PR #146 merged.\n🟡 ADR re-allocation correction opened: #206 updates the tracked plan/spec from the occupied ADR-0019 slot to **ADR-0023**.\n\n## Pick up here\n\nThis issue is the canonical entry point for executing the implementation plan after #206 merges.\n\n### 1. Read the design spec\n[`docs/superpowers/specs/2026-05-01-product-box-design.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/superpowers/specs/2026-05-01-product-box-design.md)\n\n### 2. Read the implementation plan\n[`docs/superpowers/plans/2026-05-01-product-box.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/superpowers/plans/2026-05-01-product-box.md)\n\n### 3. Kick off implementation\n\n```bash\n# from repo root, on main:\ngit pull\ngit worktree add -b feat/product-box .worktrees/product-box main\ncd .worktrees/product-box\nnpm ci\n```\n\nThen follow the plan starting at **Chunk 1, Task 1.2** (Task 1.1's spec/plan presence-check is now a confirmation step — both files are tracked on main).\n\n### 4. Use subagent-driven development\nInvoke the `superpowers:subagent-driven-development` skill. The plan has 7 chunks, each gated by `plan-document-reviewer`. Fresh subagent per task. Two-stage review per chunk.\n\n## Plan structure (7 chunks)\n\n| Chunk | Scope |\n|---|---|\n| 1 | Foundation — branch, **ADR-0023**, methodology doc |\n| 2 | `box.yml` schema + content libs (validate, derive-status, derive-stage, skill-hash, source resolver) |\n| 3 | Pure renderer (HTML / CSS / SVG) + snapshot tests under `tests/scripts/product-box/` |\n| 4 | Slot injector (idempotent, with append fallback) |\n| 5 | Skill, agent, slash command, auto-hooks |\n| 6 | Verify-gate check `check:product-box` (schema, tokens, slot integrity, drift) |\n| 7 | Initial generation, indexes, end-to-end manual test, PR |\n\nEach chunk ends with a commit and a reviewer dispatch.\n\n## Acceptance criteria\n\n- All 7 chunks committed to `feat/product-box`.\n- `npm run verify` green on the branch (includes new `check:product-box`).\n- All `tests/scripts/product-box/*.test.ts` pass.\n- ADR-0023 filed and indexed.\n- `sites/box/index.html` renders the 3D box, embedded card injected into `sites/index.html` at the marker slot.\n- Manual one-shot before merge: open the box page, verify three viewport widths, toggle prefers-reduced-motion, check og-card.svg.\n- PR opened, Codex review drained, CI green.\n- Release notes tag this work as **v0.8.1** (patch on the v0.8 line).\n\n## Reviewer verdicts (pre-execution)\n\n- Spec — Approved (advisory tweaks applied; F3/F4 fixed in PR #144 review).\n- Plan — Approved (5 issues from writing-plans reviewer + 2 from Codex addressed: orchestrate file location, targeted-test runner, PowerShell-safe one-shot file, hash-placeholder warning, agent color, hardcoded path, copy/restore dance).\n\n## Out of scope\n\n- Feature-level boxes (one-per-spec) — explicitly deferred to a future ADR.\n- Pixel-perfect 3D photorealism — CSS-only is sufficient.\n- Visual regression / cross-browser matrix beyond modern evergreen.\n- Pricing, integrations, customer logos, roadmap commitments on the box face.\n\n## Tracking\n\n- Release line: **v0.8.1** (under v0.8, #106)\n- Design PR (merged): #144\n- ADR re-allocation correction: #206\n- Spec: `docs/superpowers/specs/2026-05-01-product-box-design.md`\n- Plan: `docs/superpowers/plans/2026-05-01-product-box.md`\n- ADR (to file in Chunk 1): `docs/adr/0023-add-product-box-feature.md`\n- Methodology (to file in Chunk 1): `docs/product-box.md`\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)\n",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145/timeline",
      "performed_via_github_app": null,
      "state_reason": null,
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
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145",
    "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
    "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145/labels{/name}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145/comments",
    "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145/events",
    "html_url": "https://github.com/Luis85/agentic-workflow/issues/145",
    "id": 4365027615,
    "node_id": "I_kwDOSNUxQM8AAAABBC0JHw",
    "number": 145,
    "title": "v0.8.1 — Product box feature",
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
      },
      {
        "id": 10832181916,
        "node_id": "LA_kwDOSNUxQM8AAAAChaX6nA",
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap",
        "name": "roadmap",
        "color": "5319e7",
        "default": false,
        "description": "Roadmap epic / version-tracking issue"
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
        "id": 10841685271,
        "node_id": "LA_kwDOSNUxQM8AAAAChjb9Fw",
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/v0.8.1",
        "name": "v0.8.1",
        "color": "ededed",
        "default": false,
        "description": "v0.8.1 patch release"
      },
      {
        "id": 10845759385,
        "node_id": "LA_kwDOSNUxQM8AAAAChnUnmQ",
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P3",
        "name": "P3",
        "color": "fbca04",
        "default": false,
        "description": "Medium / planned, can wait"
      },
      {
        "id": 10872208191,
        "node_id": "LA_kwDOSNUxQM8AAAACiAi7Pw",
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:product-page",
        "name": "roadmap:product-page",
        "color": "22d3ee",
        "default": false,
        "description": "Content-driven product page generator and product-box visualization on GitHub Pages"
      }
    ],
    "state": "open",
    "locked": false,
    "assignees": [],
    "milestone": null,
    "comments": 1,
    "created_at": "2026-05-01T15:01:56Z",
    "updated_at": "2026-05-05T18:48:56Z",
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
    "body": "> **Release line:** v0.8.1 — patch release on top of v0.8 (Content-driven product page generator, #106).\n\n## What\n\nImplement the **product-box** feature: an early-stage, public visualization of the envisioned product, paired with the existing product page through a marker-slot contract. Ships as **v0.8.1** since it extends the v0.8 product-page surface without changing its content contract.\n\n## Status\n\n✅ Design PR #144 merged.\n✅ Prior ADR slot bump PR #146 merged.\n🟡 ADR re-allocation correction opened: #206 updates the tracked plan/spec from the occupied ADR-0019 slot to **ADR-0023**.\n\n## Pick up here\n\nThis issue is the canonical entry point for executing the implementation plan after #206 merges.\n\n### 1. Read the design spec\n[`docs/superpowers/specs/2026-05-01-product-box-design.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/superpowers/specs/2026-05-01-product-box-design.md)\n\n### 2. Read the implementation plan\n[`docs/superpowers/plans/2026-05-01-product-box.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/superpowers/plans/2026-05-01-product-box.md)\n\n### 3. Kick off implementation\n\n```bash\n# from repo root, on main:\ngit pull\ngit worktree add -b feat/product-box .worktrees/product-box main\ncd .worktrees/product-box\nnpm ci\n```\n\nThen follow the plan starting at **Chunk 1, Task 1.2** (Task 1.1's spec/plan presence-check is now a confirmation step — both files are tracked on main).\n\n### 4. Use subagent-driven development\nInvoke the `superpowers:subagent-driven-development` skill. The plan has 7 chunks, each gated by `plan-document-reviewer`. Fresh subagent per task. Two-stage review per chunk.\n\n## Plan structure (7 chunks)\n\n| Chunk | Scope |\n|---|---|\n| 1 | Foundation — branch, **ADR-0023**, methodology doc |\n| 2 | `box.yml` schema + content libs (validate, derive-status, derive-stage, skill-hash, source resolver) |\n| 3 | Pure renderer (HTML / CSS / SVG) + snapshot tests under `tests/scripts/product-box/` |\n| 4 | Slot injector (idempotent, with append fallback) |\n| 5 | Skill, agent, slash command, auto-hooks |\n| 6 | Verify-gate check `check:product-box` (schema, tokens, slot integrity, drift) |\n| 7 | Initial generation, indexes, end-to-end manual test, PR |\n\nEach chunk ends with a commit and a reviewer dispatch.\n\n## Acceptance criteria\n\n- All 7 chunks committed to `feat/product-box`.\n- `npm run verify` green on the branch (includes new `check:product-box`).\n- All `tests/scripts/product-box/*.test.ts` pass.\n- ADR-0023 filed and indexed.\n- `sites/box/index.html` renders the 3D box, embedded card injected into `sites/index.html` at the marker slot.\n- Manual one-shot before merge: open the box page, verify three viewport widths, toggle prefers-reduced-motion, check og-card.svg.\n- PR opened, Codex review drained, CI green.\n- Release notes tag this work as **v0.8.1** (patch on the v0.8 line).\n\n## Reviewer verdicts (pre-execution)\n\n- Spec — Approved (advisory tweaks applied; F3/F4 fixed in PR #144 review).\n- Plan — Approved (5 issues from writing-plans reviewer + 2 from Codex addressed: orchestrate file location, targeted-test runner, PowerShell-safe one-shot file, hash-placeholder warning, agent color, hardcoded path, copy/restore dance).\n\n## Out of scope\n\n- Feature-level boxes (one-per-spec) — explicitly deferred to a future ADR.\n- Pixel-perfect 3D photorealism — CSS-only is sufficient.\n- Visual regression / cross-browser matrix beyond modern evergreen.\n- Pricing, integrations, customer logos, roadmap commitments on the box face.\n\n## Tracking\n\n- Release line: **v0.8.1** (under v0.8, #106)\n- Design PR (merged): #144\n- ADR re-allocation correction: #206\n- Spec: `docs/superpowers/specs/2026-05-01-product-box-design.md`\n- Plan: `docs/superpowers/plans/2026-05-01-product-box.md`\n- ADR (to file in Chunk 1): `docs/adr/0023-add-product-box-feature.md`\n- Methodology (to file in Chunk 1): `docs/product-box.md`\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)\n",
    "closed_by": null,
    "reactions": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145/reactions",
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
    "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145/timeline",
    "performed_via_github_app": null,
    "state_reason": null,
    "pinned_comment": null
  },
  "comments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4360054486",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/145#issuecomment-4360054486",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145",
      "id": 4360054486,
      "node_id": "IC_kwDOSNUxQM8AAAABA-Em1g",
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
      "created_at": "2026-05-01T15:28:40Z",
      "updated_at": "2026-05-01T15:28:40Z",
      "body": "## Heads-up: ADR slot bumped\n\nSlots 0017 and 0018 were claimed by parallel-merging PRs:\n- ADR-0017 → `adopt-inputs-folder-as-canonical-ingestion-zone`\n- ADR-0018 → `sites-consumes-tokens`\n\nProduct-box now uses **ADR-0019**. Follow-up PR #146 rewrites all references in the merged spec and plan.\n\nWhen picking up implementation:\n- Wait for #146 to merge (small docs-only PR).\n- The plan's Chunk 1 Task 1.2 then files `docs/adr/0019-add-product-box-feature.md` (not 0017).\n- Spec and plan paths stay the same (`docs/superpowers/specs/2026-05-01-product-box-design.md`, `docs/superpowers/plans/2026-05-01-product-box.md`).\n\nNo other plan steps change.",
      "author_association": "OWNER",
      "pin": null,
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4360054486/reactions",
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
      "id": 25189824982,
      "node_id": "LE_lADOSNUxQM8AAAABBC0JH88AAAAF3W451g",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25189824982",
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
      "created_at": "2026-05-05T18:48:56Z",
      "label": {
        "name": "roadmap:product-page",
        "color": "22d3ee"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/145",
        "id": 4365027615,
        "node_id": "I_kwDOSNUxQM8AAAABBC0JHw",
        "number": 145,
        "title": "v0.8.1 — Product box feature",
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
          },
          {
            "id": 10832181916,
            "node_id": "LA_kwDOSNUxQM8AAAAChaX6nA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap",
            "name": "roadmap",
            "color": "5319e7",
            "default": false,
            "description": "Roadmap epic / version-tracking issue"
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
            "id": 10841685271,
            "node_id": "LA_kwDOSNUxQM8AAAAChjb9Fw",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/v0.8.1",
            "name": "v0.8.1",
            "color": "ededed",
            "default": false,
            "description": "v0.8.1 patch release"
          },
          {
            "id": 10845759385,
            "node_id": "LA_kwDOSNUxQM8AAAAChnUnmQ",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P3",
            "name": "P3",
            "color": "fbca04",
            "default": false,
            "description": "Medium / planned, can wait"
          },
          {
            "id": 10872208191,
            "node_id": "LA_kwDOSNUxQM8AAAACiAi7Pw",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:product-page",
            "name": "roadmap:product-page",
            "color": "22d3ee",
            "default": false,
            "description": "Content-driven product page generator and product-box visualization on GitHub Pages"
          }
        ],
        "state": "open",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 1,
        "created_at": "2026-05-01T15:01:56Z",
        "updated_at": "2026-05-05T18:48:56Z",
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
        "body": "> **Release line:** v0.8.1 — patch release on top of v0.8 (Content-driven product page generator, #106).\n\n## What\n\nImplement the **product-box** feature: an early-stage, public visualization of the envisioned product, paired with the existing product page through a marker-slot contract. Ships as **v0.8.1** since it extends the v0.8 product-page surface without changing its content contract.\n\n## Status\n\n✅ Design PR #144 merged.\n✅ Prior ADR slot bump PR #146 merged.\n🟡 ADR re-allocation correction opened: #206 updates the tracked plan/spec from the occupied ADR-0019 slot to **ADR-0023**.\n\n## Pick up here\n\nThis issue is the canonical entry point for executing the implementation plan after #206 merges.\n\n### 1. Read the design spec\n[`docs/superpowers/specs/2026-05-01-product-box-design.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/superpowers/specs/2026-05-01-product-box-design.md)\n\n### 2. Read the implementation plan\n[`docs/superpowers/plans/2026-05-01-product-box.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/superpowers/plans/2026-05-01-product-box.md)\n\n### 3. Kick off implementation\n\n```bash\n# from repo root, on main:\ngit pull\ngit worktree add -b feat/product-box .worktrees/product-box main\ncd .worktrees/product-box\nnpm ci\n```\n\nThen follow the plan starting at **Chunk 1, Task 1.2** (Task 1.1's spec/plan presence-check is now a confirmation step — both files are tracked on main).\n\n### 4. Use subagent-driven development\nInvoke the `superpowers:subagent-driven-development` skill. The plan has 7 chunks, each gated by `plan-document-reviewer`. Fresh subagent per task. Two-stage review per chunk.\n\n## Plan structure (7 chunks)\n\n| Chunk | Scope |\n|---|---|\n| 1 | Foundation — branch, **ADR-0023**, methodology doc |\n| 2 | `box.yml` schema + content libs (validate, derive-status, derive-stage, skill-hash, source resolver) |\n| 3 | Pure renderer (HTML / CSS / SVG) + snapshot tests under `tests/scripts/product-box/` |\n| 4 | Slot injector (idempotent, with append fallback) |\n| 5 | Skill, agent, slash command, auto-hooks |\n| 6 | Verify-gate check `check:product-box` (schema, tokens, slot integrity, drift) |\n| 7 | Initial generation, indexes, end-to-end manual test, PR |\n\nEach chunk ends with a commit and a reviewer dispatch.\n\n## Acceptance criteria\n\n- All 7 chunks committed to `feat/product-box`.\n- `npm run verify` green on the branch (includes new `check:product-box`).\n- All `tests/scripts/product-box/*.test.ts` pass.\n- ADR-0023 filed and indexed.\n- `sites/box/index.html` renders the 3D box, embedded card injected into `sites/index.html` at the marker slot.\n- Manual one-shot before merge: open the box page, verify three viewport widths, toggle prefers-reduced-motion, check og-card.svg.\n- PR opened, Codex review drained, CI green.\n- Release notes tag this work as **v0.8.1** (patch on the v0.8 line).\n\n## Reviewer verdicts (pre-execution)\n\n- Spec — Approved (advisory tweaks applied; F3/F4 fixed in PR #144 review).\n- Plan — Approved (5 issues from writing-plans reviewer + 2 from Codex addressed: orchestrate file location, targeted-test runner, PowerShell-safe one-shot file, hash-placeholder warning, agent color, hardcoded path, copy/restore dance).\n\n## Out of scope\n\n- Feature-level boxes (one-per-spec) — explicitly deferred to a future ADR.\n- Pixel-perfect 3D photorealism — CSS-only is sufficient.\n- Visual regression / cross-browser matrix beyond modern evergreen.\n- Pricing, integrations, customer logos, roadmap commitments on the box face.\n\n## Tracking\n\n- Release line: **v0.8.1** (under v0.8, #106)\n- Design PR (merged): #144\n- ADR re-allocation correction: #206\n- Spec: `docs/superpowers/specs/2026-05-01-product-box-design.md`\n- Plan: `docs/superpowers/plans/2026-05-01-product-box.md`\n- ADR (to file in Chunk 1): `docs/adr/0023-add-product-box-feature.md`\n- Methodology (to file in Chunk 1): `docs/product-box.md`\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)\n",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145/timeline",
        "performed_via_github_app": null,
        "state_reason": null,
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25113527988,
      "node_id": "LE_lADOSNUxQM8AAAABBC0JH88AAAAF2OIGtA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25113527988",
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
      "created_at": "2026-05-03T22:38:14Z",
      "label": {
        "name": "roadmap",
        "color": "5319e7"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/145",
        "id": 4365027615,
        "node_id": "I_kwDOSNUxQM8AAAABBC0JHw",
        "number": 145,
        "title": "v0.8.1 — Product box feature",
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
          },
          {
            "id": 10832181916,
            "node_id": "LA_kwDOSNUxQM8AAAAChaX6nA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap",
            "name": "roadmap",
            "color": "5319e7",
            "default": false,
            "description": "Roadmap epic / version-tracking issue"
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
            "id": 10841685271,
            "node_id": "LA_kwDOSNUxQM8AAAAChjb9Fw",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/v0.8.1",
            "name": "v0.8.1",
            "color": "ededed",
            "default": false,
            "description": "v0.8.1 patch release"
          },
          {
            "id": 10845759385,
            "node_id": "LA_kwDOSNUxQM8AAAAChnUnmQ",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P3",
            "name": "P3",
            "color": "fbca04",
            "default": false,
            "description": "Medium / planned, can wait"
          },
          {
            "id": 10872208191,
            "node_id": "LA_kwDOSNUxQM8AAAACiAi7Pw",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:product-page",
            "name": "roadmap:product-page",
            "color": "22d3ee",
            "default": false,
            "description": "Content-driven product page generator and product-box visualization on GitHub Pages"
          }
        ],
        "state": "open",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 1,
        "created_at": "2026-05-01T15:01:56Z",
        "updated_at": "2026-05-05T18:48:56Z",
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
        "body": "> **Release line:** v0.8.1 — patch release on top of v0.8 (Content-driven product page generator, #106).\n\n## What\n\nImplement the **product-box** feature: an early-stage, public visualization of the envisioned product, paired with the existing product page through a marker-slot contract. Ships as **v0.8.1** since it extends the v0.8 product-page surface without changing its content contract.\n\n## Status\n\n✅ Design PR #144 merged.\n✅ Prior ADR slot bump PR #146 merged.\n🟡 ADR re-allocation correction opened: #206 updates the tracked plan/spec from the occupied ADR-0019 slot to **ADR-0023**.\n\n## Pick up here\n\nThis issue is the canonical entry point for executing the implementation plan after #206 merges.\n\n### 1. Read the design spec\n[`docs/superpowers/specs/2026-05-01-product-box-design.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/superpowers/specs/2026-05-01-product-box-design.md)\n\n### 2. Read the implementation plan\n[`docs/superpowers/plans/2026-05-01-product-box.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/superpowers/plans/2026-05-01-product-box.md)\n\n### 3. Kick off implementation\n\n```bash\n# from repo root, on main:\ngit pull\ngit worktree add -b feat/product-box .worktrees/product-box main\ncd .worktrees/product-box\nnpm ci\n```\n\nThen follow the plan starting at **Chunk 1, Task 1.2** (Task 1.1's spec/plan presence-check is now a confirmation step — both files are tracked on main).\n\n### 4. Use subagent-driven development\nInvoke the `superpowers:subagent-driven-development` skill. The plan has 7 chunks, each gated by `plan-document-reviewer`. Fresh subagent per task. Two-stage review per chunk.\n\n## Plan structure (7 chunks)\n\n| Chunk | Scope |\n|---|---|\n| 1 | Foundation — branch, **ADR-0023**, methodology doc |\n| 2 | `box.yml` schema + content libs (validate, derive-status, derive-stage, skill-hash, source resolver) |\n| 3 | Pure renderer (HTML / CSS / SVG) + snapshot tests under `tests/scripts/product-box/` |\n| 4 | Slot injector (idempotent, with append fallback) |\n| 5 | Skill, agent, slash command, auto-hooks |\n| 6 | Verify-gate check `check:product-box` (schema, tokens, slot integrity, drift) |\n| 7 | Initial generation, indexes, end-to-end manual test, PR |\n\nEach chunk ends with a commit and a reviewer dispatch.\n\n## Acceptance criteria\n\n- All 7 chunks committed to `feat/product-box`.\n- `npm run verify` green on the branch (includes new `check:product-box`).\n- All `tests/scripts/product-box/*.test.ts` pass.\n- ADR-0023 filed and indexed.\n- `sites/box/index.html` renders the 3D box, embedded card injected into `sites/index.html` at the marker slot.\n- Manual one-shot before merge: open the box page, verify three viewport widths, toggle prefers-reduced-motion, check og-card.svg.\n- PR opened, Codex review drained, CI green.\n- Release notes tag this work as **v0.8.1** (patch on the v0.8 line).\n\n## Reviewer verdicts (pre-execution)\n\n- Spec — Approved (advisory tweaks applied; F3/F4 fixed in PR #144 review).\n- Plan — Approved (5 issues from writing-plans reviewer + 2 from Codex addressed: orchestrate file location, targeted-test runner, PowerShell-safe one-shot file, hash-placeholder warning, agent color, hardcoded path, copy/restore dance).\n\n## Out of scope\n\n- Feature-level boxes (one-per-spec) — explicitly deferred to a future ADR.\n- Pixel-perfect 3D photorealism — CSS-only is sufficient.\n- Visual regression / cross-browser matrix beyond modern evergreen.\n- Pricing, integrations, customer logos, roadmap commitments on the box face.\n\n## Tracking\n\n- Release line: **v0.8.1** (under v0.8, #106)\n- Design PR (merged): #144\n- ADR re-allocation correction: #206\n- Spec: `docs/superpowers/specs/2026-05-01-product-box-design.md`\n- Plan: `docs/superpowers/plans/2026-05-01-product-box.md`\n- ADR (to file in Chunk 1): `docs/adr/0023-add-product-box-feature.md`\n- Methodology (to file in Chunk 1): `docs/product-box.md`\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)\n",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145/timeline",
        "performed_via_github_app": null,
        "state_reason": null,
        "pinned_comment": null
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
    },
    {
      "id": 25113527982,
      "node_id": "LE_lADOSNUxQM8AAAABBC0JH88AAAAF2OIGrg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25113527982",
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
      "created_at": "2026-05-03T22:38:14Z",
      "label": {
        "name": "P3",
        "color": "fbca04"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/145",
        "id": 4365027615,
        "node_id": "I_kwDOSNUxQM8AAAABBC0JHw",
        "number": 145,
        "title": "v0.8.1 — Product box feature",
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
          },
          {
            "id": 10832181916,
            "node_id": "LA_kwDOSNUxQM8AAAAChaX6nA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap",
            "name": "roadmap",
            "color": "5319e7",
            "default": false,
            "description": "Roadmap epic / version-tracking issue"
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
            "id": 10841685271,
            "node_id": "LA_kwDOSNUxQM8AAAAChjb9Fw",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/v0.8.1",
            "name": "v0.8.1",
            "color": "ededed",
            "default": false,
            "description": "v0.8.1 patch release"
          },
          {
            "id": 10845759385,
            "node_id": "LA_kwDOSNUxQM8AAAAChnUnmQ",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P3",
            "name": "P3",
            "color": "fbca04",
            "default": false,
            "description": "Medium / planned, can wait"
          },
          {
            "id": 10872208191,
            "node_id": "LA_kwDOSNUxQM8AAAACiAi7Pw",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:product-page",
            "name": "roadmap:product-page",
            "color": "22d3ee",
            "default": false,
            "description": "Content-driven product page generator and product-box visualization on GitHub Pages"
          }
        ],
        "state": "open",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 1,
        "created_at": "2026-05-01T15:01:56Z",
        "updated_at": "2026-05-05T18:48:56Z",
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
        "body": "> **Release line:** v0.8.1 — patch release on top of v0.8 (Content-driven product page generator, #106).\n\n## What\n\nImplement the **product-box** feature: an early-stage, public visualization of the envisioned product, paired with the existing product page through a marker-slot contract. Ships as **v0.8.1** since it extends the v0.8 product-page surface without changing its content contract.\n\n## Status\n\n✅ Design PR #144 merged.\n✅ Prior ADR slot bump PR #146 merged.\n🟡 ADR re-allocation correction opened: #206 updates the tracked plan/spec from the occupied ADR-0019 slot to **ADR-0023**.\n\n## Pick up here\n\nThis issue is the canonical entry point for executing the implementation plan after #206 merges.\n\n### 1. Read the design spec\n[`docs/superpowers/specs/2026-05-01-product-box-design.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/superpowers/specs/2026-05-01-product-box-design.md)\n\n### 2. Read the implementation plan\n[`docs/superpowers/plans/2026-05-01-product-box.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/superpowers/plans/2026-05-01-product-box.md)\n\n### 3. Kick off implementation\n\n```bash\n# from repo root, on main:\ngit pull\ngit worktree add -b feat/product-box .worktrees/product-box main\ncd .worktrees/product-box\nnpm ci\n```\n\nThen follow the plan starting at **Chunk 1, Task 1.2** (Task 1.1's spec/plan presence-check is now a confirmation step — both files are tracked on main).\n\n### 4. Use subagent-driven development\nInvoke the `superpowers:subagent-driven-development` skill. The plan has 7 chunks, each gated by `plan-document-reviewer`. Fresh subagent per task. Two-stage review per chunk.\n\n## Plan structure (7 chunks)\n\n| Chunk | Scope |\n|---|---|\n| 1 | Foundation — branch, **ADR-0023**, methodology doc |\n| 2 | `box.yml` schema + content libs (validate, derive-status, derive-stage, skill-hash, source resolver) |\n| 3 | Pure renderer (HTML / CSS / SVG) + snapshot tests under `tests/scripts/product-box/` |\n| 4 | Slot injector (idempotent, with append fallback) |\n| 5 | Skill, agent, slash command, auto-hooks |\n| 6 | Verify-gate check `check:product-box` (schema, tokens, slot integrity, drift) |\n| 7 | Initial generation, indexes, end-to-end manual test, PR |\n\nEach chunk ends with a commit and a reviewer dispatch.\n\n## Acceptance criteria\n\n- All 7 chunks committed to `feat/product-box`.\n- `npm run verify` green on the branch (includes new `check:product-box`).\n- All `tests/scripts/product-box/*.test.ts` pass.\n- ADR-0023 filed and indexed.\n- `sites/box/index.html` renders the 3D box, embedded card injected into `sites/index.html` at the marker slot.\n- Manual one-shot before merge: open the box page, verify three viewport widths, toggle prefers-reduced-motion, check og-card.svg.\n- PR opened, Codex review drained, CI green.\n- Release notes tag this work as **v0.8.1** (patch on the v0.8 line).\n\n## Reviewer verdicts (pre-execution)\n\n- Spec — Approved (advisory tweaks applied; F3/F4 fixed in PR #144 review).\n- Plan — Approved (5 issues from writing-plans reviewer + 2 from Codex addressed: orchestrate file location, targeted-test runner, PowerShell-safe one-shot file, hash-placeholder warning, agent color, hardcoded path, copy/restore dance).\n\n## Out of scope\n\n- Feature-level boxes (one-per-spec) — explicitly deferred to a future ADR.\n- Pixel-perfect 3D photorealism — CSS-only is sufficient.\n- Visual regression / cross-browser matrix beyond modern evergreen.\n- Pricing, integrations, customer logos, roadmap commitments on the box face.\n\n## Tracking\n\n- Release line: **v0.8.1** (under v0.8, #106)\n- Design PR (merged): #144\n- ADR re-allocation correction: #206\n- Spec: `docs/superpowers/specs/2026-05-01-product-box-design.md`\n- Plan: `docs/superpowers/plans/2026-05-01-product-box.md`\n- ADR (to file in Chunk 1): `docs/adr/0023-add-product-box-feature.md`\n- Methodology (to file in Chunk 1): `docs/product-box.md`\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)\n",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145/timeline",
        "performed_via_github_app": null,
        "state_reason": null,
        "pinned_comment": null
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
    },
    {
      "id": 25094343182,
      "node_id": "UNLE_lADOSNUxQM8AAAABBC0JH88AAAAF171KDg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25094343182",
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
      "event": "unlabeled",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-05-02T13:43:55Z",
      "label": {
        "name": "P3",
        "color": "fbca04"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/145",
        "id": 4365027615,
        "node_id": "I_kwDOSNUxQM8AAAABBC0JHw",
        "number": 145,
        "title": "v0.8.1 — Product box feature",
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
          },
          {
            "id": 10832181916,
            "node_id": "LA_kwDOSNUxQM8AAAAChaX6nA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap",
            "name": "roadmap",
            "color": "5319e7",
            "default": false,
            "description": "Roadmap epic / version-tracking issue"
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
            "id": 10841685271,
            "node_id": "LA_kwDOSNUxQM8AAAAChjb9Fw",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/v0.8.1",
            "name": "v0.8.1",
            "color": "ededed",
            "default": false,
            "description": "v0.8.1 patch release"
          },
          {
            "id": 10845759385,
            "node_id": "LA_kwDOSNUxQM8AAAAChnUnmQ",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P3",
            "name": "P3",
            "color": "fbca04",
            "default": false,
            "description": "Medium / planned, can wait"
          },
          {
            "id": 10872208191,
            "node_id": "LA_kwDOSNUxQM8AAAACiAi7Pw",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:product-page",
            "name": "roadmap:product-page",
            "color": "22d3ee",
            "default": false,
            "description": "Content-driven product page generator and product-box visualization on GitHub Pages"
          }
        ],
        "state": "open",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 1,
        "created_at": "2026-05-01T15:01:56Z",
        "updated_at": "2026-05-05T18:48:56Z",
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
        "body": "> **Release line:** v0.8.1 — patch release on top of v0.8 (Content-driven product page generator, #106).\n\n## What\n\nImplement the **product-box** feature: an early-stage, public visualization of the envisioned product, paired with the existing product page through a marker-slot contract. Ships as **v0.8.1** since it extends the v0.8 product-page surface without changing its content contract.\n\n## Status\n\n✅ Design PR #144 merged.\n✅ Prior ADR slot bump PR #146 merged.\n🟡 ADR re-allocation correction opened: #206 updates the tracked plan/spec from the occupied ADR-0019 slot to **ADR-0023**.\n\n## Pick up here\n\nThis issue is the canonical entry point for executing the implementation plan after #206 merges.\n\n### 1. Read the design spec\n[`docs/superpowers/specs/2026-05-01-product-box-design.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/superpowers/specs/2026-05-01-product-box-design.md)\n\n### 2. Read the implementation plan\n[`docs/superpowers/plans/2026-05-01-product-box.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/superpowers/plans/2026-05-01-product-box.md)\n\n### 3. Kick off implementation\n\n```bash\n# from repo root, on main:\ngit pull\ngit worktree add -b feat/product-box .worktrees/product-box main\ncd .worktrees/product-box\nnpm ci\n```\n\nThen follow the plan starting at **Chunk 1, Task 1.2** (Task 1.1's spec/plan presence-check is now a confirmation step — both files are tracked on main).\n\n### 4. Use subagent-driven development\nInvoke the `superpowers:subagent-driven-development` skill. The plan has 7 chunks, each gated by `plan-document-reviewer`. Fresh subagent per task. Two-stage review per chunk.\n\n## Plan structure (7 chunks)\n\n| Chunk | Scope |\n|---|---|\n| 1 | Foundation — branch, **ADR-0023**, methodology doc |\n| 2 | `box.yml` schema + content libs (validate, derive-status, derive-stage, skill-hash, source resolver) |\n| 3 | Pure renderer (HTML / CSS / SVG) + snapshot tests under `tests/scripts/product-box/` |\n| 4 | Slot injector (idempotent, with append fallback) |\n| 5 | Skill, agent, slash command, auto-hooks |\n| 6 | Verify-gate check `check:product-box` (schema, tokens, slot integrity, drift) |\n| 7 | Initial generation, indexes, end-to-end manual test, PR |\n\nEach chunk ends with a commit and a reviewer dispatch.\n\n## Acceptance criteria\n\n- All 7 chunks committed to `feat/product-box`.\n- `npm run verify` green on the branch (includes new `check:product-box`).\n- All `tests/scripts/product-box/*.test.ts` pass.\n- ADR-0023 filed and indexed.\n- `sites/box/index.html` renders the 3D box, embedded card injected into `sites/index.html` at the marker slot.\n- Manual one-shot before merge: open the box page, verify three viewport widths, toggle prefers-reduced-motion, check og-card.svg.\n- PR opened, Codex review drained, CI green.\n- Release notes tag this work as **v0.8.1** (patch on the v0.8 line).\n\n## Reviewer verdicts (pre-execution)\n\n- Spec — Approved (advisory tweaks applied; F3/F4 fixed in PR #144 review).\n- Plan — Approved (5 issues from writing-plans reviewer + 2 from Codex addressed: orchestrate file location, targeted-test runner, PowerShell-safe one-shot file, hash-placeholder warning, agent color, hardcoded path, copy/restore dance).\n\n## Out of scope\n\n- Feature-level boxes (one-per-spec) — explicitly deferred to a future ADR.\n- Pixel-perfect 3D photorealism — CSS-only is sufficient.\n- Visual regression / cross-browser matrix beyond modern evergreen.\n- Pricing, integrations, customer logos, roadmap commitments on the box face.\n\n## Tracking\n\n- Release line: **v0.8.1** (under v0.8, #106)\n- Design PR (merged): #144\n- ADR re-allocation correction: #206\n- Spec: `docs/superpowers/specs/2026-05-01-product-box-design.md`\n- Plan: `docs/superpowers/plans/2026-05-01-product-box.md`\n- ADR (to file in Chunk 1): `docs/adr/0023-add-product-box-feature.md`\n- Methodology (to file in Chunk 1): `docs/product-box.md`\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)\n",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145/timeline",
        "performed_via_github_app": null,
        "state_reason": null,
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25094322064,
      "node_id": "LE_lADOSNUxQM8AAAABBC0JH88AAAAF17z3kA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25094322064",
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
      "created_at": "2026-05-02T13:41:44Z",
      "label": {
        "name": "P3",
        "color": "fbca04"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/145",
        "id": 4365027615,
        "node_id": "I_kwDOSNUxQM8AAAABBC0JHw",
        "number": 145,
        "title": "v0.8.1 — Product box feature",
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
          },
          {
            "id": 10832181916,
            "node_id": "LA_kwDOSNUxQM8AAAAChaX6nA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap",
            "name": "roadmap",
            "color": "5319e7",
            "default": false,
            "description": "Roadmap epic / version-tracking issue"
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
            "id": 10841685271,
            "node_id": "LA_kwDOSNUxQM8AAAAChjb9Fw",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/v0.8.1",
            "name": "v0.8.1",
            "color": "ededed",
            "default": false,
            "description": "v0.8.1 patch release"
          },
          {
            "id": 10845759385,
            "node_id": "LA_kwDOSNUxQM8AAAAChnUnmQ",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P3",
            "name": "P3",
            "color": "fbca04",
            "default": false,
            "description": "Medium / planned, can wait"
          },
          {
            "id": 10872208191,
            "node_id": "LA_kwDOSNUxQM8AAAACiAi7Pw",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:product-page",
            "name": "roadmap:product-page",
            "color": "22d3ee",
            "default": false,
            "description": "Content-driven product page generator and product-box visualization on GitHub Pages"
          }
        ],
        "state": "open",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 1,
        "created_at": "2026-05-01T15:01:56Z",
        "updated_at": "2026-05-05T18:48:56Z",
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
        "body": "> **Release line:** v0.8.1 — patch release on top of v0.8 (Content-driven product page generator, #106).\n\n## What\n\nImplement the **product-box** feature: an early-stage, public visualization of the envisioned product, paired with the existing product page through a marker-slot contract. Ships as **v0.8.1** since it extends the v0.8 product-page surface without changing its content contract.\n\n## Status\n\n✅ Design PR #144 merged.\n✅ Prior ADR slot bump PR #146 merged.\n🟡 ADR re-allocation correction opened: #206 updates the tracked plan/spec from the occupied ADR-0019 slot to **ADR-0023**.\n\n## Pick up here\n\nThis issue is the canonical entry point for executing the implementation plan after #206 merges.\n\n### 1. Read the design spec\n[`docs/superpowers/specs/2026-05-01-product-box-design.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/superpowers/specs/2026-05-01-product-box-design.md)\n\n### 2. Read the implementation plan\n[`docs/superpowers/plans/2026-05-01-product-box.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/superpowers/plans/2026-05-01-product-box.md)\n\n### 3. Kick off implementation\n\n```bash\n# from repo root, on main:\ngit pull\ngit worktree add -b feat/product-box .worktrees/product-box main\ncd .worktrees/product-box\nnpm ci\n```\n\nThen follow the plan starting at **Chunk 1, Task 1.2** (Task 1.1's spec/plan presence-check is now a confirmation step — both files are tracked on main).\n\n### 4. Use subagent-driven development\nInvoke the `superpowers:subagent-driven-development` skill. The plan has 7 chunks, each gated by `plan-document-reviewer`. Fresh subagent per task. Two-stage review per chunk.\n\n## Plan structure (7 chunks)\n\n| Chunk | Scope |\n|---|---|\n| 1 | Foundation — branch, **ADR-0023**, methodology doc |\n| 2 | `box.yml` schema + content libs (validate, derive-status, derive-stage, skill-hash, source resolver) |\n| 3 | Pure renderer (HTML / CSS / SVG) + snapshot tests under `tests/scripts/product-box/` |\n| 4 | Slot injector (idempotent, with append fallback) |\n| 5 | Skill, agent, slash command, auto-hooks |\n| 6 | Verify-gate check `check:product-box` (schema, tokens, slot integrity, drift) |\n| 7 | Initial generation, indexes, end-to-end manual test, PR |\n\nEach chunk ends with a commit and a reviewer dispatch.\n\n## Acceptance criteria\n\n- All 7 chunks committed to `feat/product-box`.\n- `npm run verify` green on the branch (includes new `check:product-box`).\n- All `tests/scripts/product-box/*.test.ts` pass.\n- ADR-0023 filed and indexed.\n- `sites/box/index.html` renders the 3D box, embedded card injected into `sites/index.html` at the marker slot.\n- Manual one-shot before merge: open the box page, verify three viewport widths, toggle prefers-reduced-motion, check og-card.svg.\n- PR opened, Codex review drained, CI green.\n- Release notes tag this work as **v0.8.1** (patch on the v0.8 line).\n\n## Reviewer verdicts (pre-execution)\n\n- Spec — Approved (advisory tweaks applied; F3/F4 fixed in PR #144 review).\n- Plan — Approved (5 issues from writing-plans reviewer + 2 from Codex addressed: orchestrate file location, targeted-test runner, PowerShell-safe one-shot file, hash-placeholder warning, agent color, hardcoded path, copy/restore dance).\n\n## Out of scope\n\n- Feature-level boxes (one-per-spec) — explicitly deferred to a future ADR.\n- Pixel-perfect 3D photorealism — CSS-only is sufficient.\n- Visual regression / cross-browser matrix beyond modern evergreen.\n- Pricing, integrations, customer logos, roadmap commitments on the box face.\n\n## Tracking\n\n- Release line: **v0.8.1** (under v0.8, #106)\n- Design PR (merged): #144\n- ADR re-allocation correction: #206\n- Spec: `docs/superpowers/specs/2026-05-01-product-box-design.md`\n- Plan: `docs/superpowers/plans/2026-05-01-product-box.md`\n- ADR (to file in Chunk 1): `docs/adr/0023-add-product-box-feature.md`\n- Methodology (to file in Chunk 1): `docs/product-box.md`\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)\n",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145/timeline",
        "performed_via_github_app": null,
        "state_reason": null,
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25084818999,
      "node_id": "LE_lADOSNUxQM8AAAABBC0JH88AAAAF1yv2Nw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25084818999",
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
      "created_at": "2026-05-01T22:49:08Z",
      "label": {
        "name": "v0.8.1",
        "color": "ededed"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/145",
        "id": 4365027615,
        "node_id": "I_kwDOSNUxQM8AAAABBC0JHw",
        "number": 145,
        "title": "v0.8.1 — Product box feature",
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
          },
          {
            "id": 10832181916,
            "node_id": "LA_kwDOSNUxQM8AAAAChaX6nA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap",
            "name": "roadmap",
            "color": "5319e7",
            "default": false,
            "description": "Roadmap epic / version-tracking issue"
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
            "id": 10841685271,
            "node_id": "LA_kwDOSNUxQM8AAAAChjb9Fw",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/v0.8.1",
            "name": "v0.8.1",
            "color": "ededed",
            "default": false,
            "description": "v0.8.1 patch release"
          },
          {
            "id": 10845759385,
            "node_id": "LA_kwDOSNUxQM8AAAAChnUnmQ",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P3",
            "name": "P3",
            "color": "fbca04",
            "default": false,
            "description": "Medium / planned, can wait"
          },
          {
            "id": 10872208191,
            "node_id": "LA_kwDOSNUxQM8AAAACiAi7Pw",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:product-page",
            "name": "roadmap:product-page",
            "color": "22d3ee",
            "default": false,
            "description": "Content-driven product page generator and product-box visualization on GitHub Pages"
          }
        ],
        "state": "open",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 1,
        "created_at": "2026-05-01T15:01:56Z",
        "updated_at": "2026-05-05T18:48:56Z",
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
        "body": "> **Release line:** v0.8.1 — patch release on top of v0.8 (Content-driven product page generator, #106).\n\n## What\n\nImplement the **product-box** feature: an early-stage, public visualization of the envisioned product, paired with the existing product page through a marker-slot contract. Ships as **v0.8.1** since it extends the v0.8 product-page surface without changing its content contract.\n\n## Status\n\n✅ Design PR #144 merged.\n✅ Prior ADR slot bump PR #146 merged.\n🟡 ADR re-allocation correction opened: #206 updates the tracked plan/spec from the occupied ADR-0019 slot to **ADR-0023**.\n\n## Pick up here\n\nThis issue is the canonical entry point for executing the implementation plan after #206 merges.\n\n### 1. Read the design spec\n[`docs/superpowers/specs/2026-05-01-product-box-design.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/superpowers/specs/2026-05-01-product-box-design.md)\n\n### 2. Read the implementation plan\n[`docs/superpowers/plans/2026-05-01-product-box.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/superpowers/plans/2026-05-01-product-box.md)\n\n### 3. Kick off implementation\n\n```bash\n# from repo root, on main:\ngit pull\ngit worktree add -b feat/product-box .worktrees/product-box main\ncd .worktrees/product-box\nnpm ci\n```\n\nThen follow the plan starting at **Chunk 1, Task 1.2** (Task 1.1's spec/plan presence-check is now a confirmation step — both files are tracked on main).\n\n### 4. Use subagent-driven development\nInvoke the `superpowers:subagent-driven-development` skill. The plan has 7 chunks, each gated by `plan-document-reviewer`. Fresh subagent per task. Two-stage review per chunk.\n\n## Plan structure (7 chunks)\n\n| Chunk | Scope |\n|---|---|\n| 1 | Foundation — branch, **ADR-0023**, methodology doc |\n| 2 | `box.yml` schema + content libs (validate, derive-status, derive-stage, skill-hash, source resolver) |\n| 3 | Pure renderer (HTML / CSS / SVG) + snapshot tests under `tests/scripts/product-box/` |\n| 4 | Slot injector (idempotent, with append fallback) |\n| 5 | Skill, agent, slash command, auto-hooks |\n| 6 | Verify-gate check `check:product-box` (schema, tokens, slot integrity, drift) |\n| 7 | Initial generation, indexes, end-to-end manual test, PR |\n\nEach chunk ends with a commit and a reviewer dispatch.\n\n## Acceptance criteria\n\n- All 7 chunks committed to `feat/product-box`.\n- `npm run verify` green on the branch (includes new `check:product-box`).\n- All `tests/scripts/product-box/*.test.ts` pass.\n- ADR-0023 filed and indexed.\n- `sites/box/index.html` renders the 3D box, embedded card injected into `sites/index.html` at the marker slot.\n- Manual one-shot before merge: open the box page, verify three viewport widths, toggle prefers-reduced-motion, check og-card.svg.\n- PR opened, Codex review drained, CI green.\n- Release notes tag this work as **v0.8.1** (patch on the v0.8 line).\n\n## Reviewer verdicts (pre-execution)\n\n- Spec — Approved (advisory tweaks applied; F3/F4 fixed in PR #144 review).\n- Plan — Approved (5 issues from writing-plans reviewer + 2 from Codex addressed: orchestrate file location, targeted-test runner, PowerShell-safe one-shot file, hash-placeholder warning, agent color, hardcoded path, copy/restore dance).\n\n## Out of scope\n\n- Feature-level boxes (one-per-spec) — explicitly deferred to a future ADR.\n- Pixel-perfect 3D photorealism — CSS-only is sufficient.\n- Visual regression / cross-browser matrix beyond modern evergreen.\n- Pricing, integrations, customer logos, roadmap commitments on the box face.\n\n## Tracking\n\n- Release line: **v0.8.1** (under v0.8, #106)\n- Design PR (merged): #144\n- ADR re-allocation correction: #206\n- Spec: `docs/superpowers/specs/2026-05-01-product-box-design.md`\n- Plan: `docs/superpowers/plans/2026-05-01-product-box.md`\n- ADR (to file in Chunk 1): `docs/adr/0023-add-product-box-feature.md`\n- Methodology (to file in Chunk 1): `docs/product-box.md`\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)\n",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145/timeline",
        "performed_via_github_app": null,
        "state_reason": null,
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25084818994,
      "node_id": "UNLE_lADOSNUxQM8AAAABBC0JH88AAAAF1yv2Mg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25084818994",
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
      "event": "unlabeled",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-05-01T22:49:08Z",
      "label": {
        "name": "v0.8",
        "color": "ededed"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/145",
        "id": 4365027615,
        "node_id": "I_kwDOSNUxQM8AAAABBC0JHw",
        "number": 145,
        "title": "v0.8.1 — Product box feature",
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
          },
          {
            "id": 10832181916,
            "node_id": "LA_kwDOSNUxQM8AAAAChaX6nA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap",
            "name": "roadmap",
            "color": "5319e7",
            "default": false,
            "description": "Roadmap epic / version-tracking issue"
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
            "id": 10841685271,
            "node_id": "LA_kwDOSNUxQM8AAAAChjb9Fw",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/v0.8.1",
            "name": "v0.8.1",
            "color": "ededed",
            "default": false,
            "description": "v0.8.1 patch release"
          },
          {
            "id": 10845759385,
            "node_id": "LA_kwDOSNUxQM8AAAAChnUnmQ",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P3",
            "name": "P3",
            "color": "fbca04",
            "default": false,
            "description": "Medium / planned, can wait"
          },
          {
            "id": 10872208191,
            "node_id": "LA_kwDOSNUxQM8AAAACiAi7Pw",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:product-page",
            "name": "roadmap:product-page",
            "color": "22d3ee",
            "default": false,
            "description": "Content-driven product page generator and product-box visualization on GitHub Pages"
          }
        ],
        "state": "open",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 1,
        "created_at": "2026-05-01T15:01:56Z",
        "updated_at": "2026-05-05T18:48:56Z",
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
        "body": "> **Release line:** v0.8.1 — patch release on top of v0.8 (Content-driven product page generator, #106).\n\n## What\n\nImplement the **product-box** feature: an early-stage, public visualization of the envisioned product, paired with the existing product page through a marker-slot contract. Ships as **v0.8.1** since it extends the v0.8 product-page surface without changing its content contract.\n\n## Status\n\n✅ Design PR #144 merged.\n✅ Prior ADR slot bump PR #146 merged.\n🟡 ADR re-allocation correction opened: #206 updates the tracked plan/spec from the occupied ADR-0019 slot to **ADR-0023**.\n\n## Pick up here\n\nThis issue is the canonical entry point for executing the implementation plan after #206 merges.\n\n### 1. Read the design spec\n[`docs/superpowers/specs/2026-05-01-product-box-design.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/superpowers/specs/2026-05-01-product-box-design.md)\n\n### 2. Read the implementation plan\n[`docs/superpowers/plans/2026-05-01-product-box.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/superpowers/plans/2026-05-01-product-box.md)\n\n### 3. Kick off implementation\n\n```bash\n# from repo root, on main:\ngit pull\ngit worktree add -b feat/product-box .worktrees/product-box main\ncd .worktrees/product-box\nnpm ci\n```\n\nThen follow the plan starting at **Chunk 1, Task 1.2** (Task 1.1's spec/plan presence-check is now a confirmation step — both files are tracked on main).\n\n### 4. Use subagent-driven development\nInvoke the `superpowers:subagent-driven-development` skill. The plan has 7 chunks, each gated by `plan-document-reviewer`. Fresh subagent per task. Two-stage review per chunk.\n\n## Plan structure (7 chunks)\n\n| Chunk | Scope |\n|---|---|\n| 1 | Foundation — branch, **ADR-0023**, methodology doc |\n| 2 | `box.yml` schema + content libs (validate, derive-status, derive-stage, skill-hash, source resolver) |\n| 3 | Pure renderer (HTML / CSS / SVG) + snapshot tests under `tests/scripts/product-box/` |\n| 4 | Slot injector (idempotent, with append fallback) |\n| 5 | Skill, agent, slash command, auto-hooks |\n| 6 | Verify-gate check `check:product-box` (schema, tokens, slot integrity, drift) |\n| 7 | Initial generation, indexes, end-to-end manual test, PR |\n\nEach chunk ends with a commit and a reviewer dispatch.\n\n## Acceptance criteria\n\n- All 7 chunks committed to `feat/product-box`.\n- `npm run verify` green on the branch (includes new `check:product-box`).\n- All `tests/scripts/product-box/*.test.ts` pass.\n- ADR-0023 filed and indexed.\n- `sites/box/index.html` renders the 3D box, embedded card injected into `sites/index.html` at the marker slot.\n- Manual one-shot before merge: open the box page, verify three viewport widths, toggle prefers-reduced-motion, check og-card.svg.\n- PR opened, Codex review drained, CI green.\n- Release notes tag this work as **v0.8.1** (patch on the v0.8 line).\n\n## Reviewer verdicts (pre-execution)\n\n- Spec — Approved (advisory tweaks applied; F3/F4 fixed in PR #144 review).\n- Plan — Approved (5 issues from writing-plans reviewer + 2 from Codex addressed: orchestrate file location, targeted-test runner, PowerShell-safe one-shot file, hash-placeholder warning, agent color, hardcoded path, copy/restore dance).\n\n## Out of scope\n\n- Feature-level boxes (one-per-spec) — explicitly deferred to a future ADR.\n- Pixel-perfect 3D photorealism — CSS-only is sufficient.\n- Visual regression / cross-browser matrix beyond modern evergreen.\n- Pricing, integrations, customer logos, roadmap commitments on the box face.\n\n## Tracking\n\n- Release line: **v0.8.1** (under v0.8, #106)\n- Design PR (merged): #144\n- ADR re-allocation correction: #206\n- Spec: `docs/superpowers/specs/2026-05-01-product-box-design.md`\n- Plan: `docs/superpowers/plans/2026-05-01-product-box.md`\n- ADR (to file in Chunk 1): `docs/adr/0023-add-product-box-feature.md`\n- Methodology (to file in Chunk 1): `docs/product-box.md`\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)\n",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145/timeline",
        "performed_via_github_app": null,
        "state_reason": null,
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25084789097,
      "node_id": "RTE_lADOSNUxQM8AAAABBC0JH88AAAAF1yuBaQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25084789097",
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
      "event": "renamed",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-05-01T22:47:30Z",
      "rename": {
        "from": "Implement product-box feature (per plan 2026-05-01)",
        "to": "v0.8.1 — Product box feature"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/145",
        "id": 4365027615,
        "node_id": "I_kwDOSNUxQM8AAAABBC0JHw",
        "number": 145,
        "title": "v0.8.1 — Product box feature",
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
          },
          {
            "id": 10832181916,
            "node_id": "LA_kwDOSNUxQM8AAAAChaX6nA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap",
            "name": "roadmap",
            "color": "5319e7",
            "default": false,
            "description": "Roadmap epic / version-tracking issue"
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
            "id": 10841685271,
            "node_id": "LA_kwDOSNUxQM8AAAAChjb9Fw",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/v0.8.1",
            "name": "v0.8.1",
            "color": "ededed",
            "default": false,
            "description": "v0.8.1 patch release"
          },
          {
            "id": 10845759385,
            "node_id": "LA_kwDOSNUxQM8AAAAChnUnmQ",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P3",
            "name": "P3",
            "color": "fbca04",
            "default": false,
            "description": "Medium / planned, can wait"
          },
          {
            "id": 10872208191,
            "node_id": "LA_kwDOSNUxQM8AAAACiAi7Pw",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:product-page",
            "name": "roadmap:product-page",
            "color": "22d3ee",
            "default": false,
            "description": "Content-driven product page generator and product-box visualization on GitHub Pages"
          }
        ],
        "state": "open",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 1,
        "created_at": "2026-05-01T15:01:56Z",
        "updated_at": "2026-05-05T18:48:56Z",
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
        "body": "> **Release line:** v0.8.1 — patch release on top of v0.8 (Content-driven product page generator, #106).\n\n## What\n\nImplement the **product-box** feature: an early-stage, public visualization of the envisioned product, paired with the existing product page through a marker-slot contract. Ships as **v0.8.1** since it extends the v0.8 product-page surface without changing its content contract.\n\n## Status\n\n✅ Design PR #144 merged.\n✅ Prior ADR slot bump PR #146 merged.\n🟡 ADR re-allocation correction opened: #206 updates the tracked plan/spec from the occupied ADR-0019 slot to **ADR-0023**.\n\n## Pick up here\n\nThis issue is the canonical entry point for executing the implementation plan after #206 merges.\n\n### 1. Read the design spec\n[`docs/superpowers/specs/2026-05-01-product-box-design.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/superpowers/specs/2026-05-01-product-box-design.md)\n\n### 2. Read the implementation plan\n[`docs/superpowers/plans/2026-05-01-product-box.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/superpowers/plans/2026-05-01-product-box.md)\n\n### 3. Kick off implementation\n\n```bash\n# from repo root, on main:\ngit pull\ngit worktree add -b feat/product-box .worktrees/product-box main\ncd .worktrees/product-box\nnpm ci\n```\n\nThen follow the plan starting at **Chunk 1, Task 1.2** (Task 1.1's spec/plan presence-check is now a confirmation step — both files are tracked on main).\n\n### 4. Use subagent-driven development\nInvoke the `superpowers:subagent-driven-development` skill. The plan has 7 chunks, each gated by `plan-document-reviewer`. Fresh subagent per task. Two-stage review per chunk.\n\n## Plan structure (7 chunks)\n\n| Chunk | Scope |\n|---|---|\n| 1 | Foundation — branch, **ADR-0023**, methodology doc |\n| 2 | `box.yml` schema + content libs (validate, derive-status, derive-stage, skill-hash, source resolver) |\n| 3 | Pure renderer (HTML / CSS / SVG) + snapshot tests under `tests/scripts/product-box/` |\n| 4 | Slot injector (idempotent, with append fallback) |\n| 5 | Skill, agent, slash command, auto-hooks |\n| 6 | Verify-gate check `check:product-box` (schema, tokens, slot integrity, drift) |\n| 7 | Initial generation, indexes, end-to-end manual test, PR |\n\nEach chunk ends with a commit and a reviewer dispatch.\n\n## Acceptance criteria\n\n- All 7 chunks committed to `feat/product-box`.\n- `npm run verify` green on the branch (includes new `check:product-box`).\n- All `tests/scripts/product-box/*.test.ts` pass.\n- ADR-0023 filed and indexed.\n- `sites/box/index.html` renders the 3D box, embedded card injected into `sites/index.html` at the marker slot.\n- Manual one-shot before merge: open the box page, verify three viewport widths, toggle prefers-reduced-motion, check og-card.svg.\n- PR opened, Codex review drained, CI green.\n- Release notes tag this work as **v0.8.1** (patch on the v0.8 line).\n\n## Reviewer verdicts (pre-execution)\n\n- Spec — Approved (advisory tweaks applied; F3/F4 fixed in PR #144 review).\n- Plan — Approved (5 issues from writing-plans reviewer + 2 from Codex addressed: orchestrate file location, targeted-test runner, PowerShell-safe one-shot file, hash-placeholder warning, agent color, hardcoded path, copy/restore dance).\n\n## Out of scope\n\n- Feature-level boxes (one-per-spec) — explicitly deferred to a future ADR.\n- Pixel-perfect 3D photorealism — CSS-only is sufficient.\n- Visual regression / cross-browser matrix beyond modern evergreen.\n- Pricing, integrations, customer logos, roadmap commitments on the box face.\n\n## Tracking\n\n- Release line: **v0.8.1** (under v0.8, #106)\n- Design PR (merged): #144\n- ADR re-allocation correction: #206\n- Spec: `docs/superpowers/specs/2026-05-01-product-box-design.md`\n- Plan: `docs/superpowers/plans/2026-05-01-product-box.md`\n- ADR (to file in Chunk 1): `docs/adr/0023-add-product-box-feature.md`\n- Methodology (to file in Chunk 1): `docs/product-box.md`\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)\n",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145/timeline",
        "performed_via_github_app": null,
        "state_reason": null,
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25084789079,
      "node_id": "LE_lADOSNUxQM8AAAABBC0JH88AAAAF1yuBVw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25084789079",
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
      "created_at": "2026-05-01T22:47:30Z",
      "label": {
        "name": "v0.8",
        "color": "ededed"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/145",
        "id": 4365027615,
        "node_id": "I_kwDOSNUxQM8AAAABBC0JHw",
        "number": 145,
        "title": "v0.8.1 — Product box feature",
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
          },
          {
            "id": 10832181916,
            "node_id": "LA_kwDOSNUxQM8AAAAChaX6nA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap",
            "name": "roadmap",
            "color": "5319e7",
            "default": false,
            "description": "Roadmap epic / version-tracking issue"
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
            "id": 10841685271,
            "node_id": "LA_kwDOSNUxQM8AAAAChjb9Fw",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/v0.8.1",
            "name": "v0.8.1",
            "color": "ededed",
            "default": false,
            "description": "v0.8.1 patch release"
          },
          {
            "id": 10845759385,
            "node_id": "LA_kwDOSNUxQM8AAAAChnUnmQ",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P3",
            "name": "P3",
            "color": "fbca04",
            "default": false,
            "description": "Medium / planned, can wait"
          },
          {
            "id": 10872208191,
            "node_id": "LA_kwDOSNUxQM8AAAACiAi7Pw",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:product-page",
            "name": "roadmap:product-page",
            "color": "22d3ee",
            "default": false,
            "description": "Content-driven product page generator and product-box visualization on GitHub Pages"
          }
        ],
        "state": "open",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 1,
        "created_at": "2026-05-01T15:01:56Z",
        "updated_at": "2026-05-05T18:48:56Z",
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
        "body": "> **Release line:** v0.8.1 — patch release on top of v0.8 (Content-driven product page generator, #106).\n\n## What\n\nImplement the **product-box** feature: an early-stage, public visualization of the envisioned product, paired with the existing product page through a marker-slot contract. Ships as **v0.8.1** since it extends the v0.8 product-page surface without changing its content contract.\n\n## Status\n\n✅ Design PR #144 merged.\n✅ Prior ADR slot bump PR #146 merged.\n🟡 ADR re-allocation correction opened: #206 updates the tracked plan/spec from the occupied ADR-0019 slot to **ADR-0023**.\n\n## Pick up here\n\nThis issue is the canonical entry point for executing the implementation plan after #206 merges.\n\n### 1. Read the design spec\n[`docs/superpowers/specs/2026-05-01-product-box-design.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/superpowers/specs/2026-05-01-product-box-design.md)\n\n### 2. Read the implementation plan\n[`docs/superpowers/plans/2026-05-01-product-box.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/superpowers/plans/2026-05-01-product-box.md)\n\n### 3. Kick off implementation\n\n```bash\n# from repo root, on main:\ngit pull\ngit worktree add -b feat/product-box .worktrees/product-box main\ncd .worktrees/product-box\nnpm ci\n```\n\nThen follow the plan starting at **Chunk 1, Task 1.2** (Task 1.1's spec/plan presence-check is now a confirmation step — both files are tracked on main).\n\n### 4. Use subagent-driven development\nInvoke the `superpowers:subagent-driven-development` skill. The plan has 7 chunks, each gated by `plan-document-reviewer`. Fresh subagent per task. Two-stage review per chunk.\n\n## Plan structure (7 chunks)\n\n| Chunk | Scope |\n|---|---|\n| 1 | Foundation — branch, **ADR-0023**, methodology doc |\n| 2 | `box.yml` schema + content libs (validate, derive-status, derive-stage, skill-hash, source resolver) |\n| 3 | Pure renderer (HTML / CSS / SVG) + snapshot tests under `tests/scripts/product-box/` |\n| 4 | Slot injector (idempotent, with append fallback) |\n| 5 | Skill, agent, slash command, auto-hooks |\n| 6 | Verify-gate check `check:product-box` (schema, tokens, slot integrity, drift) |\n| 7 | Initial generation, indexes, end-to-end manual test, PR |\n\nEach chunk ends with a commit and a reviewer dispatch.\n\n## Acceptance criteria\n\n- All 7 chunks committed to `feat/product-box`.\n- `npm run verify` green on the branch (includes new `check:product-box`).\n- All `tests/scripts/product-box/*.test.ts` pass.\n- ADR-0023 filed and indexed.\n- `sites/box/index.html` renders the 3D box, embedded card injected into `sites/index.html` at the marker slot.\n- Manual one-shot before merge: open the box page, verify three viewport widths, toggle prefers-reduced-motion, check og-card.svg.\n- PR opened, Codex review drained, CI green.\n- Release notes tag this work as **v0.8.1** (patch on the v0.8 line).\n\n## Reviewer verdicts (pre-execution)\n\n- Spec — Approved (advisory tweaks applied; F3/F4 fixed in PR #144 review).\n- Plan — Approved (5 issues from writing-plans reviewer + 2 from Codex addressed: orchestrate file location, targeted-test runner, PowerShell-safe one-shot file, hash-placeholder warning, agent color, hardcoded path, copy/restore dance).\n\n## Out of scope\n\n- Feature-level boxes (one-per-spec) — explicitly deferred to a future ADR.\n- Pixel-perfect 3D photorealism — CSS-only is sufficient.\n- Visual regression / cross-browser matrix beyond modern evergreen.\n- Pricing, integrations, customer logos, roadmap commitments on the box face.\n\n## Tracking\n\n- Release line: **v0.8.1** (under v0.8, #106)\n- Design PR (merged): #144\n- ADR re-allocation correction: #206\n- Spec: `docs/superpowers/specs/2026-05-01-product-box-design.md`\n- Plan: `docs/superpowers/plans/2026-05-01-product-box.md`\n- ADR (to file in Chunk 1): `docs/adr/0023-add-product-box-feature.md`\n- Methodology (to file in Chunk 1): `docs/product-box.md`\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)\n",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145/timeline",
        "performed_via_github_app": null,
        "state_reason": null,
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25073395101,
      "node_id": "LE_lADOSNUxQM8AAAABBC0JH88AAAAF1n2lnQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25073395101",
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
      "created_at": "2026-05-01T15:01:57Z",
      "label": {
        "name": "product-page",
        "color": "ededed"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/145",
        "id": 4365027615,
        "node_id": "I_kwDOSNUxQM8AAAABBC0JHw",
        "number": 145,
        "title": "v0.8.1 — Product box feature",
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
          },
          {
            "id": 10832181916,
            "node_id": "LA_kwDOSNUxQM8AAAAChaX6nA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap",
            "name": "roadmap",
            "color": "5319e7",
            "default": false,
            "description": "Roadmap epic / version-tracking issue"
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
            "id": 10841685271,
            "node_id": "LA_kwDOSNUxQM8AAAAChjb9Fw",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/v0.8.1",
            "name": "v0.8.1",
            "color": "ededed",
            "default": false,
            "description": "v0.8.1 patch release"
          },
          {
            "id": 10845759385,
            "node_id": "LA_kwDOSNUxQM8AAAAChnUnmQ",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P3",
            "name": "P3",
            "color": "fbca04",
            "default": false,
            "description": "Medium / planned, can wait"
          },
          {
            "id": 10872208191,
            "node_id": "LA_kwDOSNUxQM8AAAACiAi7Pw",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:product-page",
            "name": "roadmap:product-page",
            "color": "22d3ee",
            "default": false,
            "description": "Content-driven product page generator and product-box visualization on GitHub Pages"
          }
        ],
        "state": "open",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 1,
        "created_at": "2026-05-01T15:01:56Z",
        "updated_at": "2026-05-05T18:48:56Z",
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
        "body": "> **Release line:** v0.8.1 — patch release on top of v0.8 (Content-driven product page generator, #106).\n\n## What\n\nImplement the **product-box** feature: an early-stage, public visualization of the envisioned product, paired with the existing product page through a marker-slot contract. Ships as **v0.8.1** since it extends the v0.8 product-page surface without changing its content contract.\n\n## Status\n\n✅ Design PR #144 merged.\n✅ Prior ADR slot bump PR #146 merged.\n🟡 ADR re-allocation correction opened: #206 updates the tracked plan/spec from the occupied ADR-0019 slot to **ADR-0023**.\n\n## Pick up here\n\nThis issue is the canonical entry point for executing the implementation plan after #206 merges.\n\n### 1. Read the design spec\n[`docs/superpowers/specs/2026-05-01-product-box-design.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/superpowers/specs/2026-05-01-product-box-design.md)\n\n### 2. Read the implementation plan\n[`docs/superpowers/plans/2026-05-01-product-box.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/superpowers/plans/2026-05-01-product-box.md)\n\n### 3. Kick off implementation\n\n```bash\n# from repo root, on main:\ngit pull\ngit worktree add -b feat/product-box .worktrees/product-box main\ncd .worktrees/product-box\nnpm ci\n```\n\nThen follow the plan starting at **Chunk 1, Task 1.2** (Task 1.1's spec/plan presence-check is now a confirmation step — both files are tracked on main).\n\n### 4. Use subagent-driven development\nInvoke the `superpowers:subagent-driven-development` skill. The plan has 7 chunks, each gated by `plan-document-reviewer`. Fresh subagent per task. Two-stage review per chunk.\n\n## Plan structure (7 chunks)\n\n| Chunk | Scope |\n|---|---|\n| 1 | Foundation — branch, **ADR-0023**, methodology doc |\n| 2 | `box.yml` schema + content libs (validate, derive-status, derive-stage, skill-hash, source resolver) |\n| 3 | Pure renderer (HTML / CSS / SVG) + snapshot tests under `tests/scripts/product-box/` |\n| 4 | Slot injector (idempotent, with append fallback) |\n| 5 | Skill, agent, slash command, auto-hooks |\n| 6 | Verify-gate check `check:product-box` (schema, tokens, slot integrity, drift) |\n| 7 | Initial generation, indexes, end-to-end manual test, PR |\n\nEach chunk ends with a commit and a reviewer dispatch.\n\n## Acceptance criteria\n\n- All 7 chunks committed to `feat/product-box`.\n- `npm run verify` green on the branch (includes new `check:product-box`).\n- All `tests/scripts/product-box/*.test.ts` pass.\n- ADR-0023 filed and indexed.\n- `sites/box/index.html` renders the 3D box, embedded card injected into `sites/index.html` at the marker slot.\n- Manual one-shot before merge: open the box page, verify three viewport widths, toggle prefers-reduced-motion, check og-card.svg.\n- PR opened, Codex review drained, CI green.\n- Release notes tag this work as **v0.8.1** (patch on the v0.8 line).\n\n## Reviewer verdicts (pre-execution)\n\n- Spec — Approved (advisory tweaks applied; F3/F4 fixed in PR #144 review).\n- Plan — Approved (5 issues from writing-plans reviewer + 2 from Codex addressed: orchestrate file location, targeted-test runner, PowerShell-safe one-shot file, hash-placeholder warning, agent color, hardcoded path, copy/restore dance).\n\n## Out of scope\n\n- Feature-level boxes (one-per-spec) — explicitly deferred to a future ADR.\n- Pixel-perfect 3D photorealism — CSS-only is sufficient.\n- Visual regression / cross-browser matrix beyond modern evergreen.\n- Pricing, integrations, customer logos, roadmap commitments on the box face.\n\n## Tracking\n\n- Release line: **v0.8.1** (under v0.8, #106)\n- Design PR (merged): #144\n- ADR re-allocation correction: #206\n- Spec: `docs/superpowers/specs/2026-05-01-product-box-design.md`\n- Plan: `docs/superpowers/plans/2026-05-01-product-box.md`\n- ADR (to file in Chunk 1): `docs/adr/0023-add-product-box-feature.md`\n- Methodology (to file in Chunk 1): `docs/product-box.md`\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)\n",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145/timeline",
        "performed_via_github_app": null,
        "state_reason": null,
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25073395041,
      "node_id": "LE_lADOSNUxQM8AAAABBC0JH88AAAAF1n2lYQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25073395041",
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
      "created_at": "2026-05-01T15:01:57Z",
      "label": {
        "name": "enhancement",
        "color": "a2eeef"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/145",
        "id": 4365027615,
        "node_id": "I_kwDOSNUxQM8AAAABBC0JHw",
        "number": 145,
        "title": "v0.8.1 — Product box feature",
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
          },
          {
            "id": 10832181916,
            "node_id": "LA_kwDOSNUxQM8AAAAChaX6nA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap",
            "name": "roadmap",
            "color": "5319e7",
            "default": false,
            "description": "Roadmap epic / version-tracking issue"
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
            "id": 10841685271,
            "node_id": "LA_kwDOSNUxQM8AAAAChjb9Fw",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/v0.8.1",
            "name": "v0.8.1",
            "color": "ededed",
            "default": false,
            "description": "v0.8.1 patch release"
          },
          {
            "id": 10845759385,
            "node_id": "LA_kwDOSNUxQM8AAAAChnUnmQ",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P3",
            "name": "P3",
            "color": "fbca04",
            "default": false,
            "description": "Medium / planned, can wait"
          },
          {
            "id": 10872208191,
            "node_id": "LA_kwDOSNUxQM8AAAACiAi7Pw",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:product-page",
            "name": "roadmap:product-page",
            "color": "22d3ee",
            "default": false,
            "description": "Content-driven product page generator and product-box visualization on GitHub Pages"
          }
        ],
        "state": "open",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 1,
        "created_at": "2026-05-01T15:01:56Z",
        "updated_at": "2026-05-05T18:48:56Z",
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
        "body": "> **Release line:** v0.8.1 — patch release on top of v0.8 (Content-driven product page generator, #106).\n\n## What\n\nImplement the **product-box** feature: an early-stage, public visualization of the envisioned product, paired with the existing product page through a marker-slot contract. Ships as **v0.8.1** since it extends the v0.8 product-page surface without changing its content contract.\n\n## Status\n\n✅ Design PR #144 merged.\n✅ Prior ADR slot bump PR #146 merged.\n🟡 ADR re-allocation correction opened: #206 updates the tracked plan/spec from the occupied ADR-0019 slot to **ADR-0023**.\n\n## Pick up here\n\nThis issue is the canonical entry point for executing the implementation plan after #206 merges.\n\n### 1. Read the design spec\n[`docs/superpowers/specs/2026-05-01-product-box-design.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/superpowers/specs/2026-05-01-product-box-design.md)\n\n### 2. Read the implementation plan\n[`docs/superpowers/plans/2026-05-01-product-box.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/superpowers/plans/2026-05-01-product-box.md)\n\n### 3. Kick off implementation\n\n```bash\n# from repo root, on main:\ngit pull\ngit worktree add -b feat/product-box .worktrees/product-box main\ncd .worktrees/product-box\nnpm ci\n```\n\nThen follow the plan starting at **Chunk 1, Task 1.2** (Task 1.1's spec/plan presence-check is now a confirmation step — both files are tracked on main).\n\n### 4. Use subagent-driven development\nInvoke the `superpowers:subagent-driven-development` skill. The plan has 7 chunks, each gated by `plan-document-reviewer`. Fresh subagent per task. Two-stage review per chunk.\n\n## Plan structure (7 chunks)\n\n| Chunk | Scope |\n|---|---|\n| 1 | Foundation — branch, **ADR-0023**, methodology doc |\n| 2 | `box.yml` schema + content libs (validate, derive-status, derive-stage, skill-hash, source resolver) |\n| 3 | Pure renderer (HTML / CSS / SVG) + snapshot tests under `tests/scripts/product-box/` |\n| 4 | Slot injector (idempotent, with append fallback) |\n| 5 | Skill, agent, slash command, auto-hooks |\n| 6 | Verify-gate check `check:product-box` (schema, tokens, slot integrity, drift) |\n| 7 | Initial generation, indexes, end-to-end manual test, PR |\n\nEach chunk ends with a commit and a reviewer dispatch.\n\n## Acceptance criteria\n\n- All 7 chunks committed to `feat/product-box`.\n- `npm run verify` green on the branch (includes new `check:product-box`).\n- All `tests/scripts/product-box/*.test.ts` pass.\n- ADR-0023 filed and indexed.\n- `sites/box/index.html` renders the 3D box, embedded card injected into `sites/index.html` at the marker slot.\n- Manual one-shot before merge: open the box page, verify three viewport widths, toggle prefers-reduced-motion, check og-card.svg.\n- PR opened, Codex review drained, CI green.\n- Release notes tag this work as **v0.8.1** (patch on the v0.8 line).\n\n## Reviewer verdicts (pre-execution)\n\n- Spec — Approved (advisory tweaks applied; F3/F4 fixed in PR #144 review).\n- Plan — Approved (5 issues from writing-plans reviewer + 2 from Codex addressed: orchestrate file location, targeted-test runner, PowerShell-safe one-shot file, hash-placeholder warning, agent color, hardcoded path, copy/restore dance).\n\n## Out of scope\n\n- Feature-level boxes (one-per-spec) — explicitly deferred to a future ADR.\n- Pixel-perfect 3D photorealism — CSS-only is sufficient.\n- Visual regression / cross-browser matrix beyond modern evergreen.\n- Pricing, integrations, customer logos, roadmap commitments on the box face.\n\n## Tracking\n\n- Release line: **v0.8.1** (under v0.8, #106)\n- Design PR (merged): #144\n- ADR re-allocation correction: #206\n- Spec: `docs/superpowers/specs/2026-05-01-product-box-design.md`\n- Plan: `docs/superpowers/plans/2026-05-01-product-box.md`\n- ADR (to file in Chunk 1): `docs/adr/0023-add-product-box-feature.md`\n- Methodology (to file in Chunk 1): `docs/product-box.md`\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)\n",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/145/timeline",
        "performed_via_github_app": null,
        "state_reason": null,
        "pinned_comment": null
      },
      "performed_via_github_app": null
    }
  ]
}
```

</details>
