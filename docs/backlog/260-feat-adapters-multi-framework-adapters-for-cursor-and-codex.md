---
number: 260
kind: issue
type: issue
type_locked: false
title: "feat(adapters): multi-framework adapters for Cursor and Codex"
aliases:
  - "feat(adapters): multi-framework adapters for Cursor and Codex"
state: closed
state_reason: completed
url: https://github.com/Luis85/agentic-workflow/issues/260
author: Luis85
labels:
  - enhancement
  - roadmap:cross-tool-adapters
milestone: null
assignees: []
created_at: 2026-05-03T12:36:49Z
updated_at: 2026-05-05T18:49:43Z
closed_at: 2026-05-03T13:44:42Z
comments_count: 0
events_count: 3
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
  - enhancement
  - roadmap:cross-tool-adapters
  - kind/issue
  - type/issue
  - status/cancelled
---

# feat(adapters): multi-framework adapters for Cursor and Codex

Source: https://github.com/Luis85/agentic-workflow/issues/260

## Body

## Summary

Add a Node.js generation script (`npm run adapters:sync`) and companion drift check (`npm run adapters:check`) that convert the canonical Specorator Claude baseline (`.claude/agents/`, `.claude/skills/`, `AGENTS.md`) into framework-adapter files for Cursor (`.cursor/rules/*.mdc`) and Codex (new files under `.codex/agents/` and `.codex/skills/`). Generated files are additive — no canonical Claude file is touched. Drift detection wires into `npm run verify` and is CI-provider agnostic.

## Why

Per `docs/specorator-product/product.md` Strategic Priority 3, Specorator should stay portable across AI coding tools while preserving `AGENTS.md` and the workflow docs as source of truth. Today, Cursor and Codex users either ignore `.claude/` surfaces or hand-translate them — and the translations drift silently when canonical files change.

## Planning artifacts

Full lifecycle planning (Stages 1–6) lives under `specs/multi-framework-adapters/`:

- **Idea** — `specs/multi-framework-adapters/idea.md` (IDEA-ADAPT-001)
- **Research** — `specs/multi-framework-adapters/research.md` (RESEARCH-ADAPT-001) — 8 questions answered, Cursor `.mdc` format, Codex `AGENTS.md` walk, `cursor-doctor` validator, sync strategy
- **Requirements** — `specs/multi-framework-adapters/requirements.md` v2.2 (PRD-ADAPT-001) — REQ-ADAPT-001a..017, NFR-ADAPT-001..007, NG1..NG9
- **Design** — `specs/multi-framework-adapters/design.md` (DESIGN-ADAPT-001) — Parts A (UX/CLI flows), B (terminal output, file structure), C (architecture, 12-step pipeline)
- **Specification** — `specs/multi-framework-adapters/spec.md` (SPECDOC-ADAPT-001) — 10 interfaces, 5 data structures, 23 edge cases, 40 test scenarios
- **Tasks** — `specs/multi-framework-adapters/tasks.md` (TASKS-ADAPT-001) — 33 tasks across 10 phases, TDD-ordered

## ADRs

- **ADR-0028** — Treat the Claude baseline as the canonical source for multi-framework adapters
- **ADR-0029** — Make the multi-framework adapter pipeline additive-only over canonical sources

## Scope highlights

- **Cursor output**: `.cursor/rules/agent-<slug>.mdc`, `.cursor/rules/skill-<slug>.mdc`, `.cursor/rules/project-conventions.mdc` (flat layout, agent-requested rules, one always-apply for project conventions)
- **Codex output**: `.codex/agents/<slug>.md`, `.codex/skills/<slug>.md`, `.codex/agents/INDEX.md` (discovered via manual one-time `AGENTS.md` pointer)
- **Manifest**: `.cursor/rules/.adapter-manifest.json` with top-level `script_hash`, `sources[]`, `outputs[]`, `generated_at`
- **Validation**: `cursor-doctor` pinned `devDependency`
- **CI integration**: via `npm run verify` only — no provider-specific files (NG9)

## Out of scope (this issue)

- Aider, Copilot, Gemini, or any framework beyond Cursor/Codex (require separate ADRs)
- Two-way sync (canonical → adapters only)
- GUI tooling
- Modification of any canonical file

## This PR

Ships planning artifacts + ADRs only. Implementation (T-ADAPT-001..033) lands in follow-up PRs per `tasks.md`.

## Comments
_No comments._

## Issue Events

```json
[
  {
    "id": 25189850561,
    "node_id": "LE_lADOSNUxQM8AAAABBJSfbs8AAAAF3W6dwQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25189850561",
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
    "created_at": "2026-05-05T18:49:43Z",
    "label": {
      "name": "roadmap:cross-tool-adapters",
      "color": "22d3ee"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/260",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/260/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/260/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/260/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/260",
      "id": 4371816302,
      "node_id": "I_kwDOSNUxQM8AAAABBJSfbg",
      "number": 260,
      "title": "feat(adapters): multi-framework adapters for Cursor and Codex",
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
      "comments": 0,
      "created_at": "2026-05-03T12:36:49Z",
      "updated_at": "2026-05-05T18:49:43Z",
      "closed_at": "2026-05-03T13:44:42Z",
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
      "body": "## Summary\n\nAdd a Node.js generation script (`npm run adapters:sync`) and companion drift check (`npm run adapters:check`) that convert the canonical Specorator Claude baseline (`.claude/agents/`, `.claude/skills/`, `AGENTS.md`) into framework-adapter files for Cursor (`.cursor/rules/*.mdc`) and Codex (new files under `.codex/agents/` and `.codex/skills/`). Generated files are additive — no canonical Claude file is touched. Drift detection wires into `npm run verify` and is CI-provider agnostic.\n\n## Why\n\nPer `docs/specorator-product/product.md` Strategic Priority 3, Specorator should stay portable across AI coding tools while preserving `AGENTS.md` and the workflow docs as source of truth. Today, Cursor and Codex users either ignore `.claude/` surfaces or hand-translate them — and the translations drift silently when canonical files change.\n\n## Planning artifacts\n\nFull lifecycle planning (Stages 1–6) lives under `specs/multi-framework-adapters/`:\n\n- **Idea** — `specs/multi-framework-adapters/idea.md` (IDEA-ADAPT-001)\n- **Research** — `specs/multi-framework-adapters/research.md` (RESEARCH-ADAPT-001) — 8 questions answered, Cursor `.mdc` format, Codex `AGENTS.md` walk, `cursor-doctor` validator, sync strategy\n- **Requirements** — `specs/multi-framework-adapters/requirements.md` v2.2 (PRD-ADAPT-001) — REQ-ADAPT-001a..017, NFR-ADAPT-001..007, NG1..NG9\n- **Design** — `specs/multi-framework-adapters/design.md` (DESIGN-ADAPT-001) — Parts A (UX/CLI flows), B (terminal output, file structure), C (architecture, 12-step pipeline)\n- **Specification** — `specs/multi-framework-adapters/spec.md` (SPECDOC-ADAPT-001) — 10 interfaces, 5 data structures, 23 edge cases, 40 test scenarios\n- **Tasks** — `specs/multi-framework-adapters/tasks.md` (TASKS-ADAPT-001) — 33 tasks across 10 phases, TDD-ordered\n\n## ADRs\n\n- **ADR-0028** — Treat the Claude baseline as the canonical source for multi-framework adapters\n- **ADR-0029** — Make the multi-framework adapter pipeline additive-only over canonical sources\n\n## Scope highlights\n\n- **Cursor output**: `.cursor/rules/agent-<slug>.mdc`, `.cursor/rules/skill-<slug>.mdc`, `.cursor/rules/project-conventions.mdc` (flat layout, agent-requested rules, one always-apply for project conventions)\n- **Codex output**: `.codex/agents/<slug>.md`, `.codex/skills/<slug>.md`, `.codex/agents/INDEX.md` (discovered via manual one-time `AGENTS.md` pointer)\n- **Manifest**: `.cursor/rules/.adapter-manifest.json` with top-level `script_hash`, `sources[]`, `outputs[]`, `generated_at`\n- **Validation**: `cursor-doctor` pinned `devDependency`\n- **CI integration**: via `npm run verify` only — no provider-specific files (NG9)\n\n## Out of scope (this issue)\n\n- Aider, Copilot, Gemini, or any framework beyond Cursor/Codex (require separate ADRs)\n- Two-way sync (canonical → adapters only)\n- GUI tooling\n- Modification of any canonical file\n\n## This PR\n\nShips planning artifacts + ADRs only. Implementation (T-ADAPT-001..033) lands in follow-up PRs per `tasks.md`.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/260/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/260/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25107814566,
    "node_id": "CE_lADOSNUxQM8AAAABBJSfbs8AAAAF2IrYpg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25107814566",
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
    "created_at": "2026-05-03T13:44:42Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/260",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/260/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/260/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/260/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/260",
      "id": 4371816302,
      "node_id": "I_kwDOSNUxQM8AAAABBJSfbg",
      "number": 260,
      "title": "feat(adapters): multi-framework adapters for Cursor and Codex",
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
      "comments": 0,
      "created_at": "2026-05-03T12:36:49Z",
      "updated_at": "2026-05-05T18:49:43Z",
      "closed_at": "2026-05-03T13:44:42Z",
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
      "body": "## Summary\n\nAdd a Node.js generation script (`npm run adapters:sync`) and companion drift check (`npm run adapters:check`) that convert the canonical Specorator Claude baseline (`.claude/agents/`, `.claude/skills/`, `AGENTS.md`) into framework-adapter files for Cursor (`.cursor/rules/*.mdc`) and Codex (new files under `.codex/agents/` and `.codex/skills/`). Generated files are additive — no canonical Claude file is touched. Drift detection wires into `npm run verify` and is CI-provider agnostic.\n\n## Why\n\nPer `docs/specorator-product/product.md` Strategic Priority 3, Specorator should stay portable across AI coding tools while preserving `AGENTS.md` and the workflow docs as source of truth. Today, Cursor and Codex users either ignore `.claude/` surfaces or hand-translate them — and the translations drift silently when canonical files change.\n\n## Planning artifacts\n\nFull lifecycle planning (Stages 1–6) lives under `specs/multi-framework-adapters/`:\n\n- **Idea** — `specs/multi-framework-adapters/idea.md` (IDEA-ADAPT-001)\n- **Research** — `specs/multi-framework-adapters/research.md` (RESEARCH-ADAPT-001) — 8 questions answered, Cursor `.mdc` format, Codex `AGENTS.md` walk, `cursor-doctor` validator, sync strategy\n- **Requirements** — `specs/multi-framework-adapters/requirements.md` v2.2 (PRD-ADAPT-001) — REQ-ADAPT-001a..017, NFR-ADAPT-001..007, NG1..NG9\n- **Design** — `specs/multi-framework-adapters/design.md` (DESIGN-ADAPT-001) — Parts A (UX/CLI flows), B (terminal output, file structure), C (architecture, 12-step pipeline)\n- **Specification** — `specs/multi-framework-adapters/spec.md` (SPECDOC-ADAPT-001) — 10 interfaces, 5 data structures, 23 edge cases, 40 test scenarios\n- **Tasks** — `specs/multi-framework-adapters/tasks.md` (TASKS-ADAPT-001) — 33 tasks across 10 phases, TDD-ordered\n\n## ADRs\n\n- **ADR-0028** — Treat the Claude baseline as the canonical source for multi-framework adapters\n- **ADR-0029** — Make the multi-framework adapter pipeline additive-only over canonical sources\n\n## Scope highlights\n\n- **Cursor output**: `.cursor/rules/agent-<slug>.mdc`, `.cursor/rules/skill-<slug>.mdc`, `.cursor/rules/project-conventions.mdc` (flat layout, agent-requested rules, one always-apply for project conventions)\n- **Codex output**: `.codex/agents/<slug>.md`, `.codex/skills/<slug>.md`, `.codex/agents/INDEX.md` (discovered via manual one-time `AGENTS.md` pointer)\n- **Manifest**: `.cursor/rules/.adapter-manifest.json` with top-level `script_hash`, `sources[]`, `outputs[]`, `generated_at`\n- **Validation**: `cursor-doctor` pinned `devDependency`\n- **CI integration**: via `npm run verify` only — no provider-specific files (NG9)\n\n## Out of scope (this issue)\n\n- Aider, Copilot, Gemini, or any framework beyond Cursor/Codex (require separate ADRs)\n- Two-way sync (canonical → adapters only)\n- GUI tooling\n- Modification of any canonical file\n\n## This PR\n\nShips planning artifacts + ADRs only. Implementation (T-ADAPT-001..033) lands in follow-up PRs per `tasks.md`.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/260/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/260/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25107078119,
    "node_id": "LE_lADOSNUxQM8AAAABBJSfbs8AAAAF2H-b5w",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25107078119",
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
    "created_at": "2026-05-03T12:36:51Z",
    "label": {
      "name": "enhancement",
      "color": "a2eeef"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/260",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/260/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/260/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/260/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/260",
      "id": 4371816302,
      "node_id": "I_kwDOSNUxQM8AAAABBJSfbg",
      "number": 260,
      "title": "feat(adapters): multi-framework adapters for Cursor and Codex",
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
      "comments": 0,
      "created_at": "2026-05-03T12:36:49Z",
      "updated_at": "2026-05-05T18:49:43Z",
      "closed_at": "2026-05-03T13:44:42Z",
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
      "body": "## Summary\n\nAdd a Node.js generation script (`npm run adapters:sync`) and companion drift check (`npm run adapters:check`) that convert the canonical Specorator Claude baseline (`.claude/agents/`, `.claude/skills/`, `AGENTS.md`) into framework-adapter files for Cursor (`.cursor/rules/*.mdc`) and Codex (new files under `.codex/agents/` and `.codex/skills/`). Generated files are additive — no canonical Claude file is touched. Drift detection wires into `npm run verify` and is CI-provider agnostic.\n\n## Why\n\nPer `docs/specorator-product/product.md` Strategic Priority 3, Specorator should stay portable across AI coding tools while preserving `AGENTS.md` and the workflow docs as source of truth. Today, Cursor and Codex users either ignore `.claude/` surfaces or hand-translate them — and the translations drift silently when canonical files change.\n\n## Planning artifacts\n\nFull lifecycle planning (Stages 1–6) lives under `specs/multi-framework-adapters/`:\n\n- **Idea** — `specs/multi-framework-adapters/idea.md` (IDEA-ADAPT-001)\n- **Research** — `specs/multi-framework-adapters/research.md` (RESEARCH-ADAPT-001) — 8 questions answered, Cursor `.mdc` format, Codex `AGENTS.md` walk, `cursor-doctor` validator, sync strategy\n- **Requirements** — `specs/multi-framework-adapters/requirements.md` v2.2 (PRD-ADAPT-001) — REQ-ADAPT-001a..017, NFR-ADAPT-001..007, NG1..NG9\n- **Design** — `specs/multi-framework-adapters/design.md` (DESIGN-ADAPT-001) — Parts A (UX/CLI flows), B (terminal output, file structure), C (architecture, 12-step pipeline)\n- **Specification** — `specs/multi-framework-adapters/spec.md` (SPECDOC-ADAPT-001) — 10 interfaces, 5 data structures, 23 edge cases, 40 test scenarios\n- **Tasks** — `specs/multi-framework-adapters/tasks.md` (TASKS-ADAPT-001) — 33 tasks across 10 phases, TDD-ordered\n\n## ADRs\n\n- **ADR-0028** — Treat the Claude baseline as the canonical source for multi-framework adapters\n- **ADR-0029** — Make the multi-framework adapter pipeline additive-only over canonical sources\n\n## Scope highlights\n\n- **Cursor output**: `.cursor/rules/agent-<slug>.mdc`, `.cursor/rules/skill-<slug>.mdc`, `.cursor/rules/project-conventions.mdc` (flat layout, agent-requested rules, one always-apply for project conventions)\n- **Codex output**: `.codex/agents/<slug>.md`, `.codex/skills/<slug>.md`, `.codex/agents/INDEX.md` (discovered via manual one-time `AGENTS.md` pointer)\n- **Manifest**: `.cursor/rules/.adapter-manifest.json` with top-level `script_hash`, `sources[]`, `outputs[]`, `generated_at`\n- **Validation**: `cursor-doctor` pinned `devDependency`\n- **CI integration**: via `npm run verify` only — no provider-specific files (NG9)\n\n## Out of scope (this issue)\n\n- Aider, Copilot, Gemini, or any framework beyond Cursor/Codex (require separate ADRs)\n- Two-way sync (canonical → adapters only)\n- GUI tooling\n- Modification of any canonical file\n\n## This PR\n\nShips planning artifacts + ADRs only. Implementation (T-ADAPT-001..033) lands in follow-up PRs per `tasks.md`.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/260/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/260/timeline",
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
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/260",
    "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
    "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/260/labels{/name}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/260/comments",
    "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/260/events",
    "html_url": "https://github.com/Luis85/agentic-workflow/issues/260",
    "id": 4371816302,
    "node_id": "I_kwDOSNUxQM8AAAABBJSfbg",
    "number": 260,
    "title": "feat(adapters): multi-framework adapters for Cursor and Codex",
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
    "comments": 0,
    "created_at": "2026-05-03T12:36:49Z",
    "updated_at": "2026-05-05T18:49:43Z",
    "closed_at": "2026-05-03T13:44:42Z",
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
    "body": "## Summary\n\nAdd a Node.js generation script (`npm run adapters:sync`) and companion drift check (`npm run adapters:check`) that convert the canonical Specorator Claude baseline (`.claude/agents/`, `.claude/skills/`, `AGENTS.md`) into framework-adapter files for Cursor (`.cursor/rules/*.mdc`) and Codex (new files under `.codex/agents/` and `.codex/skills/`). Generated files are additive — no canonical Claude file is touched. Drift detection wires into `npm run verify` and is CI-provider agnostic.\n\n## Why\n\nPer `docs/specorator-product/product.md` Strategic Priority 3, Specorator should stay portable across AI coding tools while preserving `AGENTS.md` and the workflow docs as source of truth. Today, Cursor and Codex users either ignore `.claude/` surfaces or hand-translate them — and the translations drift silently when canonical files change.\n\n## Planning artifacts\n\nFull lifecycle planning (Stages 1–6) lives under `specs/multi-framework-adapters/`:\n\n- **Idea** — `specs/multi-framework-adapters/idea.md` (IDEA-ADAPT-001)\n- **Research** — `specs/multi-framework-adapters/research.md` (RESEARCH-ADAPT-001) — 8 questions answered, Cursor `.mdc` format, Codex `AGENTS.md` walk, `cursor-doctor` validator, sync strategy\n- **Requirements** — `specs/multi-framework-adapters/requirements.md` v2.2 (PRD-ADAPT-001) — REQ-ADAPT-001a..017, NFR-ADAPT-001..007, NG1..NG9\n- **Design** — `specs/multi-framework-adapters/design.md` (DESIGN-ADAPT-001) — Parts A (UX/CLI flows), B (terminal output, file structure), C (architecture, 12-step pipeline)\n- **Specification** — `specs/multi-framework-adapters/spec.md` (SPECDOC-ADAPT-001) — 10 interfaces, 5 data structures, 23 edge cases, 40 test scenarios\n- **Tasks** — `specs/multi-framework-adapters/tasks.md` (TASKS-ADAPT-001) — 33 tasks across 10 phases, TDD-ordered\n\n## ADRs\n\n- **ADR-0028** — Treat the Claude baseline as the canonical source for multi-framework adapters\n- **ADR-0029** — Make the multi-framework adapter pipeline additive-only over canonical sources\n\n## Scope highlights\n\n- **Cursor output**: `.cursor/rules/agent-<slug>.mdc`, `.cursor/rules/skill-<slug>.mdc`, `.cursor/rules/project-conventions.mdc` (flat layout, agent-requested rules, one always-apply for project conventions)\n- **Codex output**: `.codex/agents/<slug>.md`, `.codex/skills/<slug>.md`, `.codex/agents/INDEX.md` (discovered via manual one-time `AGENTS.md` pointer)\n- **Manifest**: `.cursor/rules/.adapter-manifest.json` with top-level `script_hash`, `sources[]`, `outputs[]`, `generated_at`\n- **Validation**: `cursor-doctor` pinned `devDependency`\n- **CI integration**: via `npm run verify` only — no provider-specific files (NG9)\n\n## Out of scope (this issue)\n\n- Aider, Copilot, Gemini, or any framework beyond Cursor/Codex (require separate ADRs)\n- Two-way sync (canonical → adapters only)\n- GUI tooling\n- Modification of any canonical file\n\n## This PR\n\nShips planning artifacts + ADRs only. Implementation (T-ADAPT-001..033) lands in follow-up PRs per `tasks.md`.",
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
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/260/reactions",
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
    "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/260/timeline",
    "performed_via_github_app": null,
    "state_reason": "completed",
    "pinned_comment": null
  },
  "comments": [],
  "events": [
    {
      "id": 25189850561,
      "node_id": "LE_lADOSNUxQM8AAAABBJSfbs8AAAAF3W6dwQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25189850561",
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
      "created_at": "2026-05-05T18:49:43Z",
      "label": {
        "name": "roadmap:cross-tool-adapters",
        "color": "22d3ee"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/260",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/260/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/260/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/260/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/260",
        "id": 4371816302,
        "node_id": "I_kwDOSNUxQM8AAAABBJSfbg",
        "number": 260,
        "title": "feat(adapters): multi-framework adapters for Cursor and Codex",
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
        "comments": 0,
        "created_at": "2026-05-03T12:36:49Z",
        "updated_at": "2026-05-05T18:49:43Z",
        "closed_at": "2026-05-03T13:44:42Z",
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
        "body": "## Summary\n\nAdd a Node.js generation script (`npm run adapters:sync`) and companion drift check (`npm run adapters:check`) that convert the canonical Specorator Claude baseline (`.claude/agents/`, `.claude/skills/`, `AGENTS.md`) into framework-adapter files for Cursor (`.cursor/rules/*.mdc`) and Codex (new files under `.codex/agents/` and `.codex/skills/`). Generated files are additive — no canonical Claude file is touched. Drift detection wires into `npm run verify` and is CI-provider agnostic.\n\n## Why\n\nPer `docs/specorator-product/product.md` Strategic Priority 3, Specorator should stay portable across AI coding tools while preserving `AGENTS.md` and the workflow docs as source of truth. Today, Cursor and Codex users either ignore `.claude/` surfaces or hand-translate them — and the translations drift silently when canonical files change.\n\n## Planning artifacts\n\nFull lifecycle planning (Stages 1–6) lives under `specs/multi-framework-adapters/`:\n\n- **Idea** — `specs/multi-framework-adapters/idea.md` (IDEA-ADAPT-001)\n- **Research** — `specs/multi-framework-adapters/research.md` (RESEARCH-ADAPT-001) — 8 questions answered, Cursor `.mdc` format, Codex `AGENTS.md` walk, `cursor-doctor` validator, sync strategy\n- **Requirements** — `specs/multi-framework-adapters/requirements.md` v2.2 (PRD-ADAPT-001) — REQ-ADAPT-001a..017, NFR-ADAPT-001..007, NG1..NG9\n- **Design** — `specs/multi-framework-adapters/design.md` (DESIGN-ADAPT-001) — Parts A (UX/CLI flows), B (terminal output, file structure), C (architecture, 12-step pipeline)\n- **Specification** — `specs/multi-framework-adapters/spec.md` (SPECDOC-ADAPT-001) — 10 interfaces, 5 data structures, 23 edge cases, 40 test scenarios\n- **Tasks** — `specs/multi-framework-adapters/tasks.md` (TASKS-ADAPT-001) — 33 tasks across 10 phases, TDD-ordered\n\n## ADRs\n\n- **ADR-0028** — Treat the Claude baseline as the canonical source for multi-framework adapters\n- **ADR-0029** — Make the multi-framework adapter pipeline additive-only over canonical sources\n\n## Scope highlights\n\n- **Cursor output**: `.cursor/rules/agent-<slug>.mdc`, `.cursor/rules/skill-<slug>.mdc`, `.cursor/rules/project-conventions.mdc` (flat layout, agent-requested rules, one always-apply for project conventions)\n- **Codex output**: `.codex/agents/<slug>.md`, `.codex/skills/<slug>.md`, `.codex/agents/INDEX.md` (discovered via manual one-time `AGENTS.md` pointer)\n- **Manifest**: `.cursor/rules/.adapter-manifest.json` with top-level `script_hash`, `sources[]`, `outputs[]`, `generated_at`\n- **Validation**: `cursor-doctor` pinned `devDependency`\n- **CI integration**: via `npm run verify` only — no provider-specific files (NG9)\n\n## Out of scope (this issue)\n\n- Aider, Copilot, Gemini, or any framework beyond Cursor/Codex (require separate ADRs)\n- Two-way sync (canonical → adapters only)\n- GUI tooling\n- Modification of any canonical file\n\n## This PR\n\nShips planning artifacts + ADRs only. Implementation (T-ADAPT-001..033) lands in follow-up PRs per `tasks.md`.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/260/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/260/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25107814566,
      "node_id": "CE_lADOSNUxQM8AAAABBJSfbs8AAAAF2IrYpg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25107814566",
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
      "created_at": "2026-05-03T13:44:42Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/260",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/260/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/260/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/260/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/260",
        "id": 4371816302,
        "node_id": "I_kwDOSNUxQM8AAAABBJSfbg",
        "number": 260,
        "title": "feat(adapters): multi-framework adapters for Cursor and Codex",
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
        "comments": 0,
        "created_at": "2026-05-03T12:36:49Z",
        "updated_at": "2026-05-05T18:49:43Z",
        "closed_at": "2026-05-03T13:44:42Z",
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
        "body": "## Summary\n\nAdd a Node.js generation script (`npm run adapters:sync`) and companion drift check (`npm run adapters:check`) that convert the canonical Specorator Claude baseline (`.claude/agents/`, `.claude/skills/`, `AGENTS.md`) into framework-adapter files for Cursor (`.cursor/rules/*.mdc`) and Codex (new files under `.codex/agents/` and `.codex/skills/`). Generated files are additive — no canonical Claude file is touched. Drift detection wires into `npm run verify` and is CI-provider agnostic.\n\n## Why\n\nPer `docs/specorator-product/product.md` Strategic Priority 3, Specorator should stay portable across AI coding tools while preserving `AGENTS.md` and the workflow docs as source of truth. Today, Cursor and Codex users either ignore `.claude/` surfaces or hand-translate them — and the translations drift silently when canonical files change.\n\n## Planning artifacts\n\nFull lifecycle planning (Stages 1–6) lives under `specs/multi-framework-adapters/`:\n\n- **Idea** — `specs/multi-framework-adapters/idea.md` (IDEA-ADAPT-001)\n- **Research** — `specs/multi-framework-adapters/research.md` (RESEARCH-ADAPT-001) — 8 questions answered, Cursor `.mdc` format, Codex `AGENTS.md` walk, `cursor-doctor` validator, sync strategy\n- **Requirements** — `specs/multi-framework-adapters/requirements.md` v2.2 (PRD-ADAPT-001) — REQ-ADAPT-001a..017, NFR-ADAPT-001..007, NG1..NG9\n- **Design** — `specs/multi-framework-adapters/design.md` (DESIGN-ADAPT-001) — Parts A (UX/CLI flows), B (terminal output, file structure), C (architecture, 12-step pipeline)\n- **Specification** — `specs/multi-framework-adapters/spec.md` (SPECDOC-ADAPT-001) — 10 interfaces, 5 data structures, 23 edge cases, 40 test scenarios\n- **Tasks** — `specs/multi-framework-adapters/tasks.md` (TASKS-ADAPT-001) — 33 tasks across 10 phases, TDD-ordered\n\n## ADRs\n\n- **ADR-0028** — Treat the Claude baseline as the canonical source for multi-framework adapters\n- **ADR-0029** — Make the multi-framework adapter pipeline additive-only over canonical sources\n\n## Scope highlights\n\n- **Cursor output**: `.cursor/rules/agent-<slug>.mdc`, `.cursor/rules/skill-<slug>.mdc`, `.cursor/rules/project-conventions.mdc` (flat layout, agent-requested rules, one always-apply for project conventions)\n- **Codex output**: `.codex/agents/<slug>.md`, `.codex/skills/<slug>.md`, `.codex/agents/INDEX.md` (discovered via manual one-time `AGENTS.md` pointer)\n- **Manifest**: `.cursor/rules/.adapter-manifest.json` with top-level `script_hash`, `sources[]`, `outputs[]`, `generated_at`\n- **Validation**: `cursor-doctor` pinned `devDependency`\n- **CI integration**: via `npm run verify` only — no provider-specific files (NG9)\n\n## Out of scope (this issue)\n\n- Aider, Copilot, Gemini, or any framework beyond Cursor/Codex (require separate ADRs)\n- Two-way sync (canonical → adapters only)\n- GUI tooling\n- Modification of any canonical file\n\n## This PR\n\nShips planning artifacts + ADRs only. Implementation (T-ADAPT-001..033) lands in follow-up PRs per `tasks.md`.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/260/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/260/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25107078119,
      "node_id": "LE_lADOSNUxQM8AAAABBJSfbs8AAAAF2H-b5w",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25107078119",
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
      "created_at": "2026-05-03T12:36:51Z",
      "label": {
        "name": "enhancement",
        "color": "a2eeef"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/260",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/260/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/260/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/260/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/260",
        "id": 4371816302,
        "node_id": "I_kwDOSNUxQM8AAAABBJSfbg",
        "number": 260,
        "title": "feat(adapters): multi-framework adapters for Cursor and Codex",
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
        "comments": 0,
        "created_at": "2026-05-03T12:36:49Z",
        "updated_at": "2026-05-05T18:49:43Z",
        "closed_at": "2026-05-03T13:44:42Z",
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
        "body": "## Summary\n\nAdd a Node.js generation script (`npm run adapters:sync`) and companion drift check (`npm run adapters:check`) that convert the canonical Specorator Claude baseline (`.claude/agents/`, `.claude/skills/`, `AGENTS.md`) into framework-adapter files for Cursor (`.cursor/rules/*.mdc`) and Codex (new files under `.codex/agents/` and `.codex/skills/`). Generated files are additive — no canonical Claude file is touched. Drift detection wires into `npm run verify` and is CI-provider agnostic.\n\n## Why\n\nPer `docs/specorator-product/product.md` Strategic Priority 3, Specorator should stay portable across AI coding tools while preserving `AGENTS.md` and the workflow docs as source of truth. Today, Cursor and Codex users either ignore `.claude/` surfaces or hand-translate them — and the translations drift silently when canonical files change.\n\n## Planning artifacts\n\nFull lifecycle planning (Stages 1–6) lives under `specs/multi-framework-adapters/`:\n\n- **Idea** — `specs/multi-framework-adapters/idea.md` (IDEA-ADAPT-001)\n- **Research** — `specs/multi-framework-adapters/research.md` (RESEARCH-ADAPT-001) — 8 questions answered, Cursor `.mdc` format, Codex `AGENTS.md` walk, `cursor-doctor` validator, sync strategy\n- **Requirements** — `specs/multi-framework-adapters/requirements.md` v2.2 (PRD-ADAPT-001) — REQ-ADAPT-001a..017, NFR-ADAPT-001..007, NG1..NG9\n- **Design** — `specs/multi-framework-adapters/design.md` (DESIGN-ADAPT-001) — Parts A (UX/CLI flows), B (terminal output, file structure), C (architecture, 12-step pipeline)\n- **Specification** — `specs/multi-framework-adapters/spec.md` (SPECDOC-ADAPT-001) — 10 interfaces, 5 data structures, 23 edge cases, 40 test scenarios\n- **Tasks** — `specs/multi-framework-adapters/tasks.md` (TASKS-ADAPT-001) — 33 tasks across 10 phases, TDD-ordered\n\n## ADRs\n\n- **ADR-0028** — Treat the Claude baseline as the canonical source for multi-framework adapters\n- **ADR-0029** — Make the multi-framework adapter pipeline additive-only over canonical sources\n\n## Scope highlights\n\n- **Cursor output**: `.cursor/rules/agent-<slug>.mdc`, `.cursor/rules/skill-<slug>.mdc`, `.cursor/rules/project-conventions.mdc` (flat layout, agent-requested rules, one always-apply for project conventions)\n- **Codex output**: `.codex/agents/<slug>.md`, `.codex/skills/<slug>.md`, `.codex/agents/INDEX.md` (discovered via manual one-time `AGENTS.md` pointer)\n- **Manifest**: `.cursor/rules/.adapter-manifest.json` with top-level `script_hash`, `sources[]`, `outputs[]`, `generated_at`\n- **Validation**: `cursor-doctor` pinned `devDependency`\n- **CI integration**: via `npm run verify` only — no provider-specific files (NG9)\n\n## Out of scope (this issue)\n\n- Aider, Copilot, Gemini, or any framework beyond Cursor/Codex (require separate ADRs)\n- Two-way sync (canonical → adapters only)\n- GUI tooling\n- Modification of any canonical file\n\n## This PR\n\nShips planning artifacts + ADRs only. Implementation (T-ADAPT-001..033) lands in follow-up PRs per `tasks.md`.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/260/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/260/timeline",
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
