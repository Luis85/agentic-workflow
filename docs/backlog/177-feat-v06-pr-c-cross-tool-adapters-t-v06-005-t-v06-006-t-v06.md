---
number: 177
kind: pull-request
type: pull-request
type_locked: false
title: "feat(v06): PR-C cross-tool adapters (T-V06-005 + T-V06-006 + T-V06-007)"
aliases:
  - "feat(v06): PR-C cross-tool adapters (T-V06-005 + T-V06-006 + T-V06-007)"
state: open
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/177
author: Luis85
labels:
  - roadmap:cross-tool-adapters
milestone: null
assignees: []
created_at: 2026-05-02T09:36:45Z
updated_at: 2026-05-05T21:15:39Z
closed_at: null
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: planned
draft: true
merged: false
merged_at: null
merge_commit_sha: 108f4dfdf92f8804ba71c73fc8cabdddd7a45358
base_ref: develop
head_ref: feat/v06-cross-tool-adapters
review_count: 0
review_comments_count: 0
commit_count: 6
changed_files: 1
additions: 113
deletions: 0
tags:
  - roadmap:cross-tool-adapters
  - kind/pull-request
  - type/pull-request
  - status/planned
---

# feat(v06): PR-C cross-tool adapters (T-V06-005 + T-V06-006 + T-V06-007)

Source: https://github.com/Luis85/agentic-workflow/pull/177

## Body

## Current branch context

- Base retargeted to `develop` on 2026-05-04 after Shape B became the repository default.
- Merged `origin/develop` into head branch `feat/v06-cross-tool-adapters` and pushed `9c156b4` during this refresh.
- PR remains draft until its scope-specific CLAR and Definition of Done items are complete.

## Refs

- Tracking issue: #91
- Milestone: v0.6
- Tasks: **T-V06-005**, **T-V06-006**, **T-V06-007**
- Plan: [`specs/version-0-6-plan/pr-plan-c-cross-tool-adapters.md`](https://github.com/Luis85/agentic-workflow/blob/feat/v06-cross-tool-adapters/specs/version-0-6-plan/pr-plan-c-cross-tool-adapters.md)

## Scope

Make Copilot, Codex, Cursor/Aider-style consumers first-class without fragmenting the source of truth.

| Task | Owner role | Description |
|---|---|---|
| T-V06-005 | architect | Map canonical sources → adapter surfaces; ownership + drift policy |
| T-V06-006 | dev | Add or document adapter paths for Copilot, Codex, ≥1 editor-agent surface |
| T-V06-007 | dev | Add deterministic drift check or maintenance docs |

## ⚠ CLAR resolution required (BLOCKING)

**CLAR-V06-001** — Confirm whether v0.6 ships the full adapter set or starts with Claude Code, Codex, and Copilot only. **Resolve in #91 before T-V06-005 begins.** Scopes T-V06-006 + T-V06-007.

## Spec references

- [requirements.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/requirements.md) — REQ-V06-003, REQ-V06-004
- [design.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/design.md) — *Cross-tool adapter model*
- [spec.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/spec.md) — SPEC-V06-003
- [tasks.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/tasks.md) — T-V06-005, T-V06-006, T-V06-007

## Requirements satisfied

- **REQ-V06-003** — Add cross-tool adapter surfaces (must)
- **REQ-V06-004** — Preserve `AGENTS.md` as source of truth (unwanted-behavior, must)
- **NFR-V06-002** — Adapter ownership clear; drift checks where practical
- **NFR-V06-004** — Markdown remains canonical artifact format
- **SPEC-V06-003** — Cross-tool adapter inventory

## Test scenarios

| ID | Scenario | Expected |
|---|---|---|
| TEST-V06-003 | Copilot/Codex user looks for native setup files | Adapter path exists; points to canonical workflow rules |
| TEST-V06-004 | Adapter content compared with canonical instructions | Drift prevented by generation, validation, or documented ownership |

## Adapter inventory (per design.md)

| Surface | Candidate path | Role |
|---|---|---|
| GitHub Copilot | `.github/copilot-instructions.md`, `.github/agents/`, `.github/skills/` | GitHub-native instructions |
| Codex | `.codex/`, `.agents/skills/`, plugin package | Codex delivery |
| Cursor / Aider / generic | `.cursor/rules/`, `.aider.conf.yml`, `AGENTS.md` references | Thin pointers |
| All tools | `AGENTS.md`, `docs/workflow-overview.md`, `templates/` | Canonical contract |

## Files of interest

- `AGENTS.md` — *Tool-specific notes*
- `.github/copilot-instructions.md` (new)
- `.codex/instructions.md`, `.codex/README.md`
- `.cursor/rules/` (new), `.aider.conf.yml` (optional)
- `docs/adapters.md` (new)
- `scripts/check-adapter-drift.ts` (new, conditional)
- `tools/automation-registry.yml`

## Definition of Done

- [ ] CLAR-V06-001 resolved on #91
- [ ] T-V06-005 inventory doc landed
- [ ] T-V06-006 adapter surfaces for ≥3 (Copilot + Codex + editor-agent)
- [ ] All adapter files reference `AGENTS.md` as source of truth
- [ ] T-V06-007 drift check OR maintenance doc landed
- [ ] `npm run verify` green
- [ ] PR title matches `feat(v06): ...`

## Coordination

- May lightly overlap PR-A on `AGENTS.md`. Per memory rule `feedback_parallel_pr_conflicts.md`: merge not rebase.
- T-V06-012 (positioning) cites adapters after merge.

## Workflow refs

- [AGENTS.md](https://github.com/Luis85/agentic-workflow/blob/develop/AGENTS.md)
- [docs/specorator.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/specorator.md)
- [.codex/README.md](https://github.com/Luis85/agentic-workflow/blob/develop/.codex/README.md)
- [docs/verify-gate.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/verify-gate.md)
- [tools/automation-registry.yml](https://github.com/Luis85/agentic-workflow/blob/develop/tools/automation-registry.yml)

## Comments
_No comments._

## Issue Events

```json
[
  {
    "id": 25189838349,
    "node_id": "LE_lADOSNUxQM8AAAABBGMYY88AAAAF3W5uDQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25189838349",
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
    "created_at": "2026-05-05T18:49:21Z",
    "label": {
      "name": "roadmap:cross-tool-adapters",
      "color": "22d3ee"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/177",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/177/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/177/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/177/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/177",
      "id": 4368570467,
      "node_id": "PR_kwDOSNUxQM7Xn9W4",
      "number": 177,
      "title": "feat(v06): PR-C cross-tool adapters (T-V06-005 + T-V06-006 + T-V06-007)",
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
          "id": 10872207102,
          "node_id": "LA_kwDOSNUxQM8AAAACiAi2_g",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:cross-tool-adapters",
          "name": "roadmap:cross-tool-adapters",
          "color": "22d3ee",
          "default": false,
          "description": "First-class Copilot, Codex, Cursor, Aider adapters; AGENTS.md stays canonical"
        }
      ],
      "state": "open",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 0,
      "created_at": "2026-05-02T09:36:45Z",
      "updated_at": "2026-05-05T21:15:39Z",
      "closed_at": null,
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": true,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/177",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/177",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/177.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/177.patch",
        "merged_at": null
      },
      "body": "## Current branch context\n\n- Base retargeted to `develop` on 2026-05-04 after Shape B became the repository default.\n- Merged `origin/develop` into head branch `feat/v06-cross-tool-adapters` and pushed `9c156b4` during this refresh.\n- PR remains draft until its scope-specific CLAR and Definition of Done items are complete.\n\n## Refs\n\n- Tracking issue: #91\n- Milestone: v0.6\n- Tasks: **T-V06-005**, **T-V06-006**, **T-V06-007**\n- Plan: [`specs/version-0-6-plan/pr-plan-c-cross-tool-adapters.md`](https://github.com/Luis85/agentic-workflow/blob/feat/v06-cross-tool-adapters/specs/version-0-6-plan/pr-plan-c-cross-tool-adapters.md)\n\n## Scope\n\nMake Copilot, Codex, Cursor/Aider-style consumers first-class without fragmenting the source of truth.\n\n| Task | Owner role | Description |\n|---|---|---|\n| T-V06-005 | architect | Map canonical sources → adapter surfaces; ownership + drift policy |\n| T-V06-006 | dev | Add or document adapter paths for Copilot, Codex, ≥1 editor-agent surface |\n| T-V06-007 | dev | Add deterministic drift check or maintenance docs |\n\n## ⚠ CLAR resolution required (BLOCKING)\n\n**CLAR-V06-001** — Confirm whether v0.6 ships the full adapter set or starts with Claude Code, Codex, and Copilot only. **Resolve in #91 before T-V06-005 begins.** Scopes T-V06-006 + T-V06-007.\n\n## Spec references\n\n- [requirements.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/requirements.md) — REQ-V06-003, REQ-V06-004\n- [design.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/design.md) — *Cross-tool adapter model*\n- [spec.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/spec.md) — SPEC-V06-003\n- [tasks.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/tasks.md) — T-V06-005, T-V06-006, T-V06-007\n\n## Requirements satisfied\n\n- **REQ-V06-003** — Add cross-tool adapter surfaces (must)\n- **REQ-V06-004** — Preserve `AGENTS.md` as source of truth (unwanted-behavior, must)\n- **NFR-V06-002** — Adapter ownership clear; drift checks where practical\n- **NFR-V06-004** — Markdown remains canonical artifact format\n- **SPEC-V06-003** — Cross-tool adapter inventory\n\n## Test scenarios\n\n| ID | Scenario | Expected |\n|---|---|---|\n| TEST-V06-003 | Copilot/Codex user looks for native setup files | Adapter path exists; points to canonical workflow rules |\n| TEST-V06-004 | Adapter content compared with canonical instructions | Drift prevented by generation, validation, or documented ownership |\n\n## Adapter inventory (per design.md)\n\n| Surface | Candidate path | Role |\n|---|---|---|\n| GitHub Copilot | `.github/copilot-instructions.md`, `.github/agents/`, `.github/skills/` | GitHub-native instructions |\n| Codex | `.codex/`, `.agents/skills/`, plugin package | Codex delivery |\n| Cursor / Aider / generic | `.cursor/rules/`, `.aider.conf.yml`, `AGENTS.md` references | Thin pointers |\n| All tools | `AGENTS.md`, `docs/workflow-overview.md`, `templates/` | Canonical contract |\n\n## Files of interest\n\n- `AGENTS.md` — *Tool-specific notes*\n- `.github/copilot-instructions.md` (new)\n- `.codex/instructions.md`, `.codex/README.md`\n- `.cursor/rules/` (new), `.aider.conf.yml` (optional)\n- `docs/adapters.md` (new)\n- `scripts/check-adapter-drift.ts` (new, conditional)\n- `tools/automation-registry.yml`\n\n## Definition of Done\n\n- [ ] CLAR-V06-001 resolved on #91\n- [ ] T-V06-005 inventory doc landed\n- [ ] T-V06-006 adapter surfaces for ≥3 (Copilot + Codex + editor-agent)\n- [ ] All adapter files reference `AGENTS.md` as source of truth\n- [ ] T-V06-007 drift check OR maintenance doc landed\n- [ ] `npm run verify` green\n- [ ] PR title matches `feat(v06): ...`\n\n## Coordination\n\n- May lightly overlap PR-A on `AGENTS.md`. Per memory rule `feedback_parallel_pr_conflicts.md`: merge not rebase.\n- T-V06-012 (positioning) cites adapters after merge.\n\n## Workflow refs\n\n- [AGENTS.md](https://github.com/Luis85/agentic-workflow/blob/develop/AGENTS.md)\n- [docs/specorator.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/specorator.md)\n- [.codex/README.md](https://github.com/Luis85/agentic-workflow/blob/develop/.codex/README.md)\n- [docs/verify-gate.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/verify-gate.md)\n- [tools/automation-registry.yml](https://github.com/Luis85/agentic-workflow/blob/develop/tools/automation-registry.yml)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/177/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/177/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25113482743,
    "node_id": "BRCE_lADOSNUxQM8AAAABBGMYY88AAAAF2OFV9w",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25113482743",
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
    "event": "base_ref_changed",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-05-03T22:33:17Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/177",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/177/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/177/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/177/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/177",
      "id": 4368570467,
      "node_id": "PR_kwDOSNUxQM7Xn9W4",
      "number": 177,
      "title": "feat(v06): PR-C cross-tool adapters (T-V06-005 + T-V06-006 + T-V06-007)",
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
          "id": 10872207102,
          "node_id": "LA_kwDOSNUxQM8AAAACiAi2_g",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:cross-tool-adapters",
          "name": "roadmap:cross-tool-adapters",
          "color": "22d3ee",
          "default": false,
          "description": "First-class Copilot, Codex, Cursor, Aider adapters; AGENTS.md stays canonical"
        }
      ],
      "state": "open",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 0,
      "created_at": "2026-05-02T09:36:45Z",
      "updated_at": "2026-05-05T21:15:39Z",
      "closed_at": null,
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": true,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/177",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/177",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/177.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/177.patch",
        "merged_at": null
      },
      "body": "## Current branch context\n\n- Base retargeted to `develop` on 2026-05-04 after Shape B became the repository default.\n- Merged `origin/develop` into head branch `feat/v06-cross-tool-adapters` and pushed `9c156b4` during this refresh.\n- PR remains draft until its scope-specific CLAR and Definition of Done items are complete.\n\n## Refs\n\n- Tracking issue: #91\n- Milestone: v0.6\n- Tasks: **T-V06-005**, **T-V06-006**, **T-V06-007**\n- Plan: [`specs/version-0-6-plan/pr-plan-c-cross-tool-adapters.md`](https://github.com/Luis85/agentic-workflow/blob/feat/v06-cross-tool-adapters/specs/version-0-6-plan/pr-plan-c-cross-tool-adapters.md)\n\n## Scope\n\nMake Copilot, Codex, Cursor/Aider-style consumers first-class without fragmenting the source of truth.\n\n| Task | Owner role | Description |\n|---|---|---|\n| T-V06-005 | architect | Map canonical sources → adapter surfaces; ownership + drift policy |\n| T-V06-006 | dev | Add or document adapter paths for Copilot, Codex, ≥1 editor-agent surface |\n| T-V06-007 | dev | Add deterministic drift check or maintenance docs |\n\n## ⚠ CLAR resolution required (BLOCKING)\n\n**CLAR-V06-001** — Confirm whether v0.6 ships the full adapter set or starts with Claude Code, Codex, and Copilot only. **Resolve in #91 before T-V06-005 begins.** Scopes T-V06-006 + T-V06-007.\n\n## Spec references\n\n- [requirements.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/requirements.md) — REQ-V06-003, REQ-V06-004\n- [design.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/design.md) — *Cross-tool adapter model*\n- [spec.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/spec.md) — SPEC-V06-003\n- [tasks.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/tasks.md) — T-V06-005, T-V06-006, T-V06-007\n\n## Requirements satisfied\n\n- **REQ-V06-003** — Add cross-tool adapter surfaces (must)\n- **REQ-V06-004** — Preserve `AGENTS.md` as source of truth (unwanted-behavior, must)\n- **NFR-V06-002** — Adapter ownership clear; drift checks where practical\n- **NFR-V06-004** — Markdown remains canonical artifact format\n- **SPEC-V06-003** — Cross-tool adapter inventory\n\n## Test scenarios\n\n| ID | Scenario | Expected |\n|---|---|---|\n| TEST-V06-003 | Copilot/Codex user looks for native setup files | Adapter path exists; points to canonical workflow rules |\n| TEST-V06-004 | Adapter content compared with canonical instructions | Drift prevented by generation, validation, or documented ownership |\n\n## Adapter inventory (per design.md)\n\n| Surface | Candidate path | Role |\n|---|---|---|\n| GitHub Copilot | `.github/copilot-instructions.md`, `.github/agents/`, `.github/skills/` | GitHub-native instructions |\n| Codex | `.codex/`, `.agents/skills/`, plugin package | Codex delivery |\n| Cursor / Aider / generic | `.cursor/rules/`, `.aider.conf.yml`, `AGENTS.md` references | Thin pointers |\n| All tools | `AGENTS.md`, `docs/workflow-overview.md`, `templates/` | Canonical contract |\n\n## Files of interest\n\n- `AGENTS.md` — *Tool-specific notes*\n- `.github/copilot-instructions.md` (new)\n- `.codex/instructions.md`, `.codex/README.md`\n- `.cursor/rules/` (new), `.aider.conf.yml` (optional)\n- `docs/adapters.md` (new)\n- `scripts/check-adapter-drift.ts` (new, conditional)\n- `tools/automation-registry.yml`\n\n## Definition of Done\n\n- [ ] CLAR-V06-001 resolved on #91\n- [ ] T-V06-005 inventory doc landed\n- [ ] T-V06-006 adapter surfaces for ≥3 (Copilot + Codex + editor-agent)\n- [ ] All adapter files reference `AGENTS.md` as source of truth\n- [ ] T-V06-007 drift check OR maintenance doc landed\n- [ ] `npm run verify` green\n- [ ] PR title matches `feat(v06): ...`\n\n## Coordination\n\n- May lightly overlap PR-A on `AGENTS.md`. Per memory rule `feedback_parallel_pr_conflicts.md`: merge not rebase.\n- T-V06-012 (positioning) cites adapters after merge.\n\n## Workflow refs\n\n- [AGENTS.md](https://github.com/Luis85/agentic-workflow/blob/develop/AGENTS.md)\n- [docs/specorator.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/specorator.md)\n- [.codex/README.md](https://github.com/Luis85/agentic-workflow/blob/develop/.codex/README.md)\n- [docs/verify-gate.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/verify-gate.md)\n- [tools/automation-registry.yml](https://github.com/Luis85/agentic-workflow/blob/develop/tools/automation-registry.yml)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/177/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/177/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25092354336,
    "node_id": "REFE_lADOSNUxQM8AAAABBGMYY88AAAAF157xIA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25092354336",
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
    "event": "referenced",
    "commit_id": "793bd96265fefc34812f14930715d9e944fdaf72",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/793bd96265fefc34812f14930715d9e944fdaf72",
    "created_at": "2026-05-02T09:47:09Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/177",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/177/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/177/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/177/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/177",
      "id": 4368570467,
      "node_id": "PR_kwDOSNUxQM7Xn9W4",
      "number": 177,
      "title": "feat(v06): PR-C cross-tool adapters (T-V06-005 + T-V06-006 + T-V06-007)",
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
          "id": 10872207102,
          "node_id": "LA_kwDOSNUxQM8AAAACiAi2_g",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:cross-tool-adapters",
          "name": "roadmap:cross-tool-adapters",
          "color": "22d3ee",
          "default": false,
          "description": "First-class Copilot, Codex, Cursor, Aider adapters; AGENTS.md stays canonical"
        }
      ],
      "state": "open",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 0,
      "created_at": "2026-05-02T09:36:45Z",
      "updated_at": "2026-05-05T21:15:39Z",
      "closed_at": null,
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": true,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/177",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/177",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/177.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/177.patch",
        "merged_at": null
      },
      "body": "## Current branch context\n\n- Base retargeted to `develop` on 2026-05-04 after Shape B became the repository default.\n- Merged `origin/develop` into head branch `feat/v06-cross-tool-adapters` and pushed `9c156b4` during this refresh.\n- PR remains draft until its scope-specific CLAR and Definition of Done items are complete.\n\n## Refs\n\n- Tracking issue: #91\n- Milestone: v0.6\n- Tasks: **T-V06-005**, **T-V06-006**, **T-V06-007**\n- Plan: [`specs/version-0-6-plan/pr-plan-c-cross-tool-adapters.md`](https://github.com/Luis85/agentic-workflow/blob/feat/v06-cross-tool-adapters/specs/version-0-6-plan/pr-plan-c-cross-tool-adapters.md)\n\n## Scope\n\nMake Copilot, Codex, Cursor/Aider-style consumers first-class without fragmenting the source of truth.\n\n| Task | Owner role | Description |\n|---|---|---|\n| T-V06-005 | architect | Map canonical sources → adapter surfaces; ownership + drift policy |\n| T-V06-006 | dev | Add or document adapter paths for Copilot, Codex, ≥1 editor-agent surface |\n| T-V06-007 | dev | Add deterministic drift check or maintenance docs |\n\n## ⚠ CLAR resolution required (BLOCKING)\n\n**CLAR-V06-001** — Confirm whether v0.6 ships the full adapter set or starts with Claude Code, Codex, and Copilot only. **Resolve in #91 before T-V06-005 begins.** Scopes T-V06-006 + T-V06-007.\n\n## Spec references\n\n- [requirements.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/requirements.md) — REQ-V06-003, REQ-V06-004\n- [design.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/design.md) — *Cross-tool adapter model*\n- [spec.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/spec.md) — SPEC-V06-003\n- [tasks.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/tasks.md) — T-V06-005, T-V06-006, T-V06-007\n\n## Requirements satisfied\n\n- **REQ-V06-003** — Add cross-tool adapter surfaces (must)\n- **REQ-V06-004** — Preserve `AGENTS.md` as source of truth (unwanted-behavior, must)\n- **NFR-V06-002** — Adapter ownership clear; drift checks where practical\n- **NFR-V06-004** — Markdown remains canonical artifact format\n- **SPEC-V06-003** — Cross-tool adapter inventory\n\n## Test scenarios\n\n| ID | Scenario | Expected |\n|---|---|---|\n| TEST-V06-003 | Copilot/Codex user looks for native setup files | Adapter path exists; points to canonical workflow rules |\n| TEST-V06-004 | Adapter content compared with canonical instructions | Drift prevented by generation, validation, or documented ownership |\n\n## Adapter inventory (per design.md)\n\n| Surface | Candidate path | Role |\n|---|---|---|\n| GitHub Copilot | `.github/copilot-instructions.md`, `.github/agents/`, `.github/skills/` | GitHub-native instructions |\n| Codex | `.codex/`, `.agents/skills/`, plugin package | Codex delivery |\n| Cursor / Aider / generic | `.cursor/rules/`, `.aider.conf.yml`, `AGENTS.md` references | Thin pointers |\n| All tools | `AGENTS.md`, `docs/workflow-overview.md`, `templates/` | Canonical contract |\n\n## Files of interest\n\n- `AGENTS.md` — *Tool-specific notes*\n- `.github/copilot-instructions.md` (new)\n- `.codex/instructions.md`, `.codex/README.md`\n- `.cursor/rules/` (new), `.aider.conf.yml` (optional)\n- `docs/adapters.md` (new)\n- `scripts/check-adapter-drift.ts` (new, conditional)\n- `tools/automation-registry.yml`\n\n## Definition of Done\n\n- [ ] CLAR-V06-001 resolved on #91\n- [ ] T-V06-005 inventory doc landed\n- [ ] T-V06-006 adapter surfaces for ≥3 (Copilot + Codex + editor-agent)\n- [ ] All adapter files reference `AGENTS.md` as source of truth\n- [ ] T-V06-007 drift check OR maintenance doc landed\n- [ ] `npm run verify` green\n- [ ] PR title matches `feat(v06): ...`\n\n## Coordination\n\n- May lightly overlap PR-A on `AGENTS.md`. Per memory rule `feedback_parallel_pr_conflicts.md`: merge not rebase.\n- T-V06-012 (positioning) cites adapters after merge.\n\n## Workflow refs\n\n- [AGENTS.md](https://github.com/Luis85/agentic-workflow/blob/develop/AGENTS.md)\n- [docs/specorator.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/specorator.md)\n- [.codex/README.md](https://github.com/Luis85/agentic-workflow/blob/develop/.codex/README.md)\n- [docs/verify-gate.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/verify-gate.md)\n- [tools/automation-registry.yml](https://github.com/Luis85/agentic-workflow/blob/develop/tools/automation-registry.yml)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/177/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/177/timeline",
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
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/177",
    "id": 3617576376,
    "node_id": "PR_kwDOSNUxQM7Xn9W4",
    "html_url": "https://github.com/Luis85/agentic-workflow/pull/177",
    "diff_url": "https://github.com/Luis85/agentic-workflow/pull/177.diff",
    "patch_url": "https://github.com/Luis85/agentic-workflow/pull/177.patch",
    "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/177",
    "number": 177,
    "state": "open",
    "locked": false,
    "title": "feat(v06): PR-C cross-tool adapters (T-V06-005 + T-V06-006 + T-V06-007)",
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
    "body": "## Current branch context\n\n- Base retargeted to `develop` on 2026-05-04 after Shape B became the repository default.\n- Merged `origin/develop` into head branch `feat/v06-cross-tool-adapters` and pushed `9c156b4` during this refresh.\n- PR remains draft until its scope-specific CLAR and Definition of Done items are complete.\n\n## Refs\n\n- Tracking issue: #91\n- Milestone: v0.6\n- Tasks: **T-V06-005**, **T-V06-006**, **T-V06-007**\n- Plan: [`specs/version-0-6-plan/pr-plan-c-cross-tool-adapters.md`](https://github.com/Luis85/agentic-workflow/blob/feat/v06-cross-tool-adapters/specs/version-0-6-plan/pr-plan-c-cross-tool-adapters.md)\n\n## Scope\n\nMake Copilot, Codex, Cursor/Aider-style consumers first-class without fragmenting the source of truth.\n\n| Task | Owner role | Description |\n|---|---|---|\n| T-V06-005 | architect | Map canonical sources → adapter surfaces; ownership + drift policy |\n| T-V06-006 | dev | Add or document adapter paths for Copilot, Codex, ≥1 editor-agent surface |\n| T-V06-007 | dev | Add deterministic drift check or maintenance docs |\n\n## ⚠ CLAR resolution required (BLOCKING)\n\n**CLAR-V06-001** — Confirm whether v0.6 ships the full adapter set or starts with Claude Code, Codex, and Copilot only. **Resolve in #91 before T-V06-005 begins.** Scopes T-V06-006 + T-V06-007.\n\n## Spec references\n\n- [requirements.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/requirements.md) — REQ-V06-003, REQ-V06-004\n- [design.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/design.md) — *Cross-tool adapter model*\n- [spec.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/spec.md) — SPEC-V06-003\n- [tasks.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/tasks.md) — T-V06-005, T-V06-006, T-V06-007\n\n## Requirements satisfied\n\n- **REQ-V06-003** — Add cross-tool adapter surfaces (must)\n- **REQ-V06-004** — Preserve `AGENTS.md` as source of truth (unwanted-behavior, must)\n- **NFR-V06-002** — Adapter ownership clear; drift checks where practical\n- **NFR-V06-004** — Markdown remains canonical artifact format\n- **SPEC-V06-003** — Cross-tool adapter inventory\n\n## Test scenarios\n\n| ID | Scenario | Expected |\n|---|---|---|\n| TEST-V06-003 | Copilot/Codex user looks for native setup files | Adapter path exists; points to canonical workflow rules |\n| TEST-V06-004 | Adapter content compared with canonical instructions | Drift prevented by generation, validation, or documented ownership |\n\n## Adapter inventory (per design.md)\n\n| Surface | Candidate path | Role |\n|---|---|---|\n| GitHub Copilot | `.github/copilot-instructions.md`, `.github/agents/`, `.github/skills/` | GitHub-native instructions |\n| Codex | `.codex/`, `.agents/skills/`, plugin package | Codex delivery |\n| Cursor / Aider / generic | `.cursor/rules/`, `.aider.conf.yml`, `AGENTS.md` references | Thin pointers |\n| All tools | `AGENTS.md`, `docs/workflow-overview.md`, `templates/` | Canonical contract |\n\n## Files of interest\n\n- `AGENTS.md` — *Tool-specific notes*\n- `.github/copilot-instructions.md` (new)\n- `.codex/instructions.md`, `.codex/README.md`\n- `.cursor/rules/` (new), `.aider.conf.yml` (optional)\n- `docs/adapters.md` (new)\n- `scripts/check-adapter-drift.ts` (new, conditional)\n- `tools/automation-registry.yml`\n\n## Definition of Done\n\n- [ ] CLAR-V06-001 resolved on #91\n- [ ] T-V06-005 inventory doc landed\n- [ ] T-V06-006 adapter surfaces for ≥3 (Copilot + Codex + editor-agent)\n- [ ] All adapter files reference `AGENTS.md` as source of truth\n- [ ] T-V06-007 drift check OR maintenance doc landed\n- [ ] `npm run verify` green\n- [ ] PR title matches `feat(v06): ...`\n\n## Coordination\n\n- May lightly overlap PR-A on `AGENTS.md`. Per memory rule `feedback_parallel_pr_conflicts.md`: merge not rebase.\n- T-V06-012 (positioning) cites adapters after merge.\n\n## Workflow refs\n\n- [AGENTS.md](https://github.com/Luis85/agentic-workflow/blob/develop/AGENTS.md)\n- [docs/specorator.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/specorator.md)\n- [.codex/README.md](https://github.com/Luis85/agentic-workflow/blob/develop/.codex/README.md)\n- [docs/verify-gate.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/verify-gate.md)\n- [tools/automation-registry.yml](https://github.com/Luis85/agentic-workflow/blob/develop/tools/automation-registry.yml)",
    "created_at": "2026-05-02T09:36:45Z",
    "updated_at": "2026-05-05T21:15:39Z",
    "closed_at": null,
    "merged_at": null,
    "merge_commit_sha": "108f4dfdf92f8804ba71c73fc8cabdddd7a45358",
    "assignees": [],
    "requested_reviewers": [],
    "requested_teams": [],
    "labels": [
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
    "milestone": null,
    "draft": true,
    "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/177/commits",
    "review_comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/177/comments",
    "review_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/177/comments",
    "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/ed9b89b7df8793d074d8198142d90879ceb05fe2",
    "head": {
      "label": "Luis85:feat/v06-cross-tool-adapters",
      "ref": "feat/v06-cross-tool-adapters",
      "sha": "ed9b89b7df8793d074d8198142d90879ceb05fe2",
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
      "sha": "41c2c5637a780180b8d4d6640f1b3f5b16c7d92c",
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
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/177"
      },
      "html": {
        "href": "https://github.com/Luis85/agentic-workflow/pull/177"
      },
      "issue": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/177"
      },
      "comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/177/comments"
      },
      "review_comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/177/comments"
      },
      "review_comment": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}"
      },
      "commits": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/177/commits"
      },
      "statuses": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/ed9b89b7df8793d074d8198142d90879ceb05fe2"
      }
    },
    "author_association": "OWNER",
    "auto_merge": null,
    "assignee": null,
    "active_lock_reason": null,
    "commits": 6,
    "changed_files": 1,
    "additions": 113,
    "deletions": 0
  },
  "comments": [],
  "events": [
    {
      "id": 25189838349,
      "node_id": "LE_lADOSNUxQM8AAAABBGMYY88AAAAF3W5uDQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25189838349",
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
      "created_at": "2026-05-05T18:49:21Z",
      "label": {
        "name": "roadmap:cross-tool-adapters",
        "color": "22d3ee"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/177",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/177/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/177/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/177/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/177",
        "id": 4368570467,
        "node_id": "PR_kwDOSNUxQM7Xn9W4",
        "number": 177,
        "title": "feat(v06): PR-C cross-tool adapters (T-V06-005 + T-V06-006 + T-V06-007)",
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
            "id": 10872207102,
            "node_id": "LA_kwDOSNUxQM8AAAACiAi2_g",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:cross-tool-adapters",
            "name": "roadmap:cross-tool-adapters",
            "color": "22d3ee",
            "default": false,
            "description": "First-class Copilot, Codex, Cursor, Aider adapters; AGENTS.md stays canonical"
          }
        ],
        "state": "open",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 0,
        "created_at": "2026-05-02T09:36:45Z",
        "updated_at": "2026-05-05T21:15:39Z",
        "closed_at": null,
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": true,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/177",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/177",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/177.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/177.patch",
          "merged_at": null
        },
        "body": "## Current branch context\n\n- Base retargeted to `develop` on 2026-05-04 after Shape B became the repository default.\n- Merged `origin/develop` into head branch `feat/v06-cross-tool-adapters` and pushed `9c156b4` during this refresh.\n- PR remains draft until its scope-specific CLAR and Definition of Done items are complete.\n\n## Refs\n\n- Tracking issue: #91\n- Milestone: v0.6\n- Tasks: **T-V06-005**, **T-V06-006**, **T-V06-007**\n- Plan: [`specs/version-0-6-plan/pr-plan-c-cross-tool-adapters.md`](https://github.com/Luis85/agentic-workflow/blob/feat/v06-cross-tool-adapters/specs/version-0-6-plan/pr-plan-c-cross-tool-adapters.md)\n\n## Scope\n\nMake Copilot, Codex, Cursor/Aider-style consumers first-class without fragmenting the source of truth.\n\n| Task | Owner role | Description |\n|---|---|---|\n| T-V06-005 | architect | Map canonical sources → adapter surfaces; ownership + drift policy |\n| T-V06-006 | dev | Add or document adapter paths for Copilot, Codex, ≥1 editor-agent surface |\n| T-V06-007 | dev | Add deterministic drift check or maintenance docs |\n\n## ⚠ CLAR resolution required (BLOCKING)\n\n**CLAR-V06-001** — Confirm whether v0.6 ships the full adapter set or starts with Claude Code, Codex, and Copilot only. **Resolve in #91 before T-V06-005 begins.** Scopes T-V06-006 + T-V06-007.\n\n## Spec references\n\n- [requirements.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/requirements.md) — REQ-V06-003, REQ-V06-004\n- [design.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/design.md) — *Cross-tool adapter model*\n- [spec.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/spec.md) — SPEC-V06-003\n- [tasks.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/tasks.md) — T-V06-005, T-V06-006, T-V06-007\n\n## Requirements satisfied\n\n- **REQ-V06-003** — Add cross-tool adapter surfaces (must)\n- **REQ-V06-004** — Preserve `AGENTS.md` as source of truth (unwanted-behavior, must)\n- **NFR-V06-002** — Adapter ownership clear; drift checks where practical\n- **NFR-V06-004** — Markdown remains canonical artifact format\n- **SPEC-V06-003** — Cross-tool adapter inventory\n\n## Test scenarios\n\n| ID | Scenario | Expected |\n|---|---|---|\n| TEST-V06-003 | Copilot/Codex user looks for native setup files | Adapter path exists; points to canonical workflow rules |\n| TEST-V06-004 | Adapter content compared with canonical instructions | Drift prevented by generation, validation, or documented ownership |\n\n## Adapter inventory (per design.md)\n\n| Surface | Candidate path | Role |\n|---|---|---|\n| GitHub Copilot | `.github/copilot-instructions.md`, `.github/agents/`, `.github/skills/` | GitHub-native instructions |\n| Codex | `.codex/`, `.agents/skills/`, plugin package | Codex delivery |\n| Cursor / Aider / generic | `.cursor/rules/`, `.aider.conf.yml`, `AGENTS.md` references | Thin pointers |\n| All tools | `AGENTS.md`, `docs/workflow-overview.md`, `templates/` | Canonical contract |\n\n## Files of interest\n\n- `AGENTS.md` — *Tool-specific notes*\n- `.github/copilot-instructions.md` (new)\n- `.codex/instructions.md`, `.codex/README.md`\n- `.cursor/rules/` (new), `.aider.conf.yml` (optional)\n- `docs/adapters.md` (new)\n- `scripts/check-adapter-drift.ts` (new, conditional)\n- `tools/automation-registry.yml`\n\n## Definition of Done\n\n- [ ] CLAR-V06-001 resolved on #91\n- [ ] T-V06-005 inventory doc landed\n- [ ] T-V06-006 adapter surfaces for ≥3 (Copilot + Codex + editor-agent)\n- [ ] All adapter files reference `AGENTS.md` as source of truth\n- [ ] T-V06-007 drift check OR maintenance doc landed\n- [ ] `npm run verify` green\n- [ ] PR title matches `feat(v06): ...`\n\n## Coordination\n\n- May lightly overlap PR-A on `AGENTS.md`. Per memory rule `feedback_parallel_pr_conflicts.md`: merge not rebase.\n- T-V06-012 (positioning) cites adapters after merge.\n\n## Workflow refs\n\n- [AGENTS.md](https://github.com/Luis85/agentic-workflow/blob/develop/AGENTS.md)\n- [docs/specorator.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/specorator.md)\n- [.codex/README.md](https://github.com/Luis85/agentic-workflow/blob/develop/.codex/README.md)\n- [docs/verify-gate.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/verify-gate.md)\n- [tools/automation-registry.yml](https://github.com/Luis85/agentic-workflow/blob/develop/tools/automation-registry.yml)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/177/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/177/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25113482743,
      "node_id": "BRCE_lADOSNUxQM8AAAABBGMYY88AAAAF2OFV9w",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25113482743",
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
      "event": "base_ref_changed",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-05-03T22:33:17Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/177",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/177/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/177/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/177/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/177",
        "id": 4368570467,
        "node_id": "PR_kwDOSNUxQM7Xn9W4",
        "number": 177,
        "title": "feat(v06): PR-C cross-tool adapters (T-V06-005 + T-V06-006 + T-V06-007)",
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
            "id": 10872207102,
            "node_id": "LA_kwDOSNUxQM8AAAACiAi2_g",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:cross-tool-adapters",
            "name": "roadmap:cross-tool-adapters",
            "color": "22d3ee",
            "default": false,
            "description": "First-class Copilot, Codex, Cursor, Aider adapters; AGENTS.md stays canonical"
          }
        ],
        "state": "open",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 0,
        "created_at": "2026-05-02T09:36:45Z",
        "updated_at": "2026-05-05T21:15:39Z",
        "closed_at": null,
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": true,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/177",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/177",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/177.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/177.patch",
          "merged_at": null
        },
        "body": "## Current branch context\n\n- Base retargeted to `develop` on 2026-05-04 after Shape B became the repository default.\n- Merged `origin/develop` into head branch `feat/v06-cross-tool-adapters` and pushed `9c156b4` during this refresh.\n- PR remains draft until its scope-specific CLAR and Definition of Done items are complete.\n\n## Refs\n\n- Tracking issue: #91\n- Milestone: v0.6\n- Tasks: **T-V06-005**, **T-V06-006**, **T-V06-007**\n- Plan: [`specs/version-0-6-plan/pr-plan-c-cross-tool-adapters.md`](https://github.com/Luis85/agentic-workflow/blob/feat/v06-cross-tool-adapters/specs/version-0-6-plan/pr-plan-c-cross-tool-adapters.md)\n\n## Scope\n\nMake Copilot, Codex, Cursor/Aider-style consumers first-class without fragmenting the source of truth.\n\n| Task | Owner role | Description |\n|---|---|---|\n| T-V06-005 | architect | Map canonical sources → adapter surfaces; ownership + drift policy |\n| T-V06-006 | dev | Add or document adapter paths for Copilot, Codex, ≥1 editor-agent surface |\n| T-V06-007 | dev | Add deterministic drift check or maintenance docs |\n\n## ⚠ CLAR resolution required (BLOCKING)\n\n**CLAR-V06-001** — Confirm whether v0.6 ships the full adapter set or starts with Claude Code, Codex, and Copilot only. **Resolve in #91 before T-V06-005 begins.** Scopes T-V06-006 + T-V06-007.\n\n## Spec references\n\n- [requirements.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/requirements.md) — REQ-V06-003, REQ-V06-004\n- [design.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/design.md) — *Cross-tool adapter model*\n- [spec.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/spec.md) — SPEC-V06-003\n- [tasks.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/tasks.md) — T-V06-005, T-V06-006, T-V06-007\n\n## Requirements satisfied\n\n- **REQ-V06-003** — Add cross-tool adapter surfaces (must)\n- **REQ-V06-004** — Preserve `AGENTS.md` as source of truth (unwanted-behavior, must)\n- **NFR-V06-002** — Adapter ownership clear; drift checks where practical\n- **NFR-V06-004** — Markdown remains canonical artifact format\n- **SPEC-V06-003** — Cross-tool adapter inventory\n\n## Test scenarios\n\n| ID | Scenario | Expected |\n|---|---|---|\n| TEST-V06-003 | Copilot/Codex user looks for native setup files | Adapter path exists; points to canonical workflow rules |\n| TEST-V06-004 | Adapter content compared with canonical instructions | Drift prevented by generation, validation, or documented ownership |\n\n## Adapter inventory (per design.md)\n\n| Surface | Candidate path | Role |\n|---|---|---|\n| GitHub Copilot | `.github/copilot-instructions.md`, `.github/agents/`, `.github/skills/` | GitHub-native instructions |\n| Codex | `.codex/`, `.agents/skills/`, plugin package | Codex delivery |\n| Cursor / Aider / generic | `.cursor/rules/`, `.aider.conf.yml`, `AGENTS.md` references | Thin pointers |\n| All tools | `AGENTS.md`, `docs/workflow-overview.md`, `templates/` | Canonical contract |\n\n## Files of interest\n\n- `AGENTS.md` — *Tool-specific notes*\n- `.github/copilot-instructions.md` (new)\n- `.codex/instructions.md`, `.codex/README.md`\n- `.cursor/rules/` (new), `.aider.conf.yml` (optional)\n- `docs/adapters.md` (new)\n- `scripts/check-adapter-drift.ts` (new, conditional)\n- `tools/automation-registry.yml`\n\n## Definition of Done\n\n- [ ] CLAR-V06-001 resolved on #91\n- [ ] T-V06-005 inventory doc landed\n- [ ] T-V06-006 adapter surfaces for ≥3 (Copilot + Codex + editor-agent)\n- [ ] All adapter files reference `AGENTS.md` as source of truth\n- [ ] T-V06-007 drift check OR maintenance doc landed\n- [ ] `npm run verify` green\n- [ ] PR title matches `feat(v06): ...`\n\n## Coordination\n\n- May lightly overlap PR-A on `AGENTS.md`. Per memory rule `feedback_parallel_pr_conflicts.md`: merge not rebase.\n- T-V06-012 (positioning) cites adapters after merge.\n\n## Workflow refs\n\n- [AGENTS.md](https://github.com/Luis85/agentic-workflow/blob/develop/AGENTS.md)\n- [docs/specorator.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/specorator.md)\n- [.codex/README.md](https://github.com/Luis85/agentic-workflow/blob/develop/.codex/README.md)\n- [docs/verify-gate.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/verify-gate.md)\n- [tools/automation-registry.yml](https://github.com/Luis85/agentic-workflow/blob/develop/tools/automation-registry.yml)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/177/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/177/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25092354336,
      "node_id": "REFE_lADOSNUxQM8AAAABBGMYY88AAAAF157xIA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25092354336",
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
      "event": "referenced",
      "commit_id": "793bd96265fefc34812f14930715d9e944fdaf72",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/793bd96265fefc34812f14930715d9e944fdaf72",
      "created_at": "2026-05-02T09:47:09Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/177",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/177/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/177/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/177/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/177",
        "id": 4368570467,
        "node_id": "PR_kwDOSNUxQM7Xn9W4",
        "number": 177,
        "title": "feat(v06): PR-C cross-tool adapters (T-V06-005 + T-V06-006 + T-V06-007)",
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
            "id": 10872207102,
            "node_id": "LA_kwDOSNUxQM8AAAACiAi2_g",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:cross-tool-adapters",
            "name": "roadmap:cross-tool-adapters",
            "color": "22d3ee",
            "default": false,
            "description": "First-class Copilot, Codex, Cursor, Aider adapters; AGENTS.md stays canonical"
          }
        ],
        "state": "open",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 0,
        "created_at": "2026-05-02T09:36:45Z",
        "updated_at": "2026-05-05T21:15:39Z",
        "closed_at": null,
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": true,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/177",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/177",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/177.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/177.patch",
          "merged_at": null
        },
        "body": "## Current branch context\n\n- Base retargeted to `develop` on 2026-05-04 after Shape B became the repository default.\n- Merged `origin/develop` into head branch `feat/v06-cross-tool-adapters` and pushed `9c156b4` during this refresh.\n- PR remains draft until its scope-specific CLAR and Definition of Done items are complete.\n\n## Refs\n\n- Tracking issue: #91\n- Milestone: v0.6\n- Tasks: **T-V06-005**, **T-V06-006**, **T-V06-007**\n- Plan: [`specs/version-0-6-plan/pr-plan-c-cross-tool-adapters.md`](https://github.com/Luis85/agentic-workflow/blob/feat/v06-cross-tool-adapters/specs/version-0-6-plan/pr-plan-c-cross-tool-adapters.md)\n\n## Scope\n\nMake Copilot, Codex, Cursor/Aider-style consumers first-class without fragmenting the source of truth.\n\n| Task | Owner role | Description |\n|---|---|---|\n| T-V06-005 | architect | Map canonical sources → adapter surfaces; ownership + drift policy |\n| T-V06-006 | dev | Add or document adapter paths for Copilot, Codex, ≥1 editor-agent surface |\n| T-V06-007 | dev | Add deterministic drift check or maintenance docs |\n\n## ⚠ CLAR resolution required (BLOCKING)\n\n**CLAR-V06-001** — Confirm whether v0.6 ships the full adapter set or starts with Claude Code, Codex, and Copilot only. **Resolve in #91 before T-V06-005 begins.** Scopes T-V06-006 + T-V06-007.\n\n## Spec references\n\n- [requirements.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/requirements.md) — REQ-V06-003, REQ-V06-004\n- [design.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/design.md) — *Cross-tool adapter model*\n- [spec.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/spec.md) — SPEC-V06-003\n- [tasks.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/tasks.md) — T-V06-005, T-V06-006, T-V06-007\n\n## Requirements satisfied\n\n- **REQ-V06-003** — Add cross-tool adapter surfaces (must)\n- **REQ-V06-004** — Preserve `AGENTS.md` as source of truth (unwanted-behavior, must)\n- **NFR-V06-002** — Adapter ownership clear; drift checks where practical\n- **NFR-V06-004** — Markdown remains canonical artifact format\n- **SPEC-V06-003** — Cross-tool adapter inventory\n\n## Test scenarios\n\n| ID | Scenario | Expected |\n|---|---|---|\n| TEST-V06-003 | Copilot/Codex user looks for native setup files | Adapter path exists; points to canonical workflow rules |\n| TEST-V06-004 | Adapter content compared with canonical instructions | Drift prevented by generation, validation, or documented ownership |\n\n## Adapter inventory (per design.md)\n\n| Surface | Candidate path | Role |\n|---|---|---|\n| GitHub Copilot | `.github/copilot-instructions.md`, `.github/agents/`, `.github/skills/` | GitHub-native instructions |\n| Codex | `.codex/`, `.agents/skills/`, plugin package | Codex delivery |\n| Cursor / Aider / generic | `.cursor/rules/`, `.aider.conf.yml`, `AGENTS.md` references | Thin pointers |\n| All tools | `AGENTS.md`, `docs/workflow-overview.md`, `templates/` | Canonical contract |\n\n## Files of interest\n\n- `AGENTS.md` — *Tool-specific notes*\n- `.github/copilot-instructions.md` (new)\n- `.codex/instructions.md`, `.codex/README.md`\n- `.cursor/rules/` (new), `.aider.conf.yml` (optional)\n- `docs/adapters.md` (new)\n- `scripts/check-adapter-drift.ts` (new, conditional)\n- `tools/automation-registry.yml`\n\n## Definition of Done\n\n- [ ] CLAR-V06-001 resolved on #91\n- [ ] T-V06-005 inventory doc landed\n- [ ] T-V06-006 adapter surfaces for ≥3 (Copilot + Codex + editor-agent)\n- [ ] All adapter files reference `AGENTS.md` as source of truth\n- [ ] T-V06-007 drift check OR maintenance doc landed\n- [ ] `npm run verify` green\n- [ ] PR title matches `feat(v06): ...`\n\n## Coordination\n\n- May lightly overlap PR-A on `AGENTS.md`. Per memory rule `feedback_parallel_pr_conflicts.md`: merge not rebase.\n- T-V06-012 (positioning) cites adapters after merge.\n\n## Workflow refs\n\n- [AGENTS.md](https://github.com/Luis85/agentic-workflow/blob/develop/AGENTS.md)\n- [docs/specorator.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/specorator.md)\n- [.codex/README.md](https://github.com/Luis85/agentic-workflow/blob/develop/.codex/README.md)\n- [docs/verify-gate.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/verify-gate.md)\n- [tools/automation-registry.yml](https://github.com/Luis85/agentic-workflow/blob/develop/tools/automation-registry.yml)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/177/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/177/timeline",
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
