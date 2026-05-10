---
number: 178
kind: pull-request
type: pull-request
type_locked: false
title: "feat(v06): PR-D hook packs (T-V06-008 + T-V06-009)"
aliases:
  - "feat(v06): PR-D hook packs (T-V06-008 + T-V06-009)"
state: open
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/178
author: Luis85
labels:
  - roadmap:hook-packs
milestone: null
assignees: []
created_at: 2026-05-02T09:37:57Z
updated_at: 2026-05-05T21:15:39Z
closed_at: null
comments_count: 0
events_count: 2
locked: false
feature_slug: null
stage: null
roadmap_status: planned
draft: true
merged: false
merged_at: null
merge_commit_sha: 0aec1a1c6b1f418b21981e27e364d0d2fba197f0
base_ref: develop
head_ref: feat/v06-hook-packs
review_count: 0
review_comments_count: 0
commit_count: 6
changed_files: 1
additions: 97
deletions: 0
tags:
  - roadmap:hook-packs
  - kind/pull-request
  - type/pull-request
  - status/planned
---

# feat(v06): PR-D hook packs (T-V06-008 + T-V06-009)

Source: https://github.com/Luis85/agentic-workflow/pull/178

## Body

## Current branch context

- Base retargeted to `develop` on 2026-05-04 after Shape B became the repository default.
- Merged `origin/develop` into head branch `feat/v06-hook-packs` and pushed `8e8dad1` during this refresh.
- PR remains draft until its scope-specific CLAR and Definition of Done items are complete.

## Refs

- Tracking issue: #91
- Milestone: v0.6
- Tasks: **T-V06-008**, **T-V06-009**
- Plan: [`specs/version-0-6-plan/pr-plan-d-hook-packs.md`](https://github.com/Luis85/agentic-workflow/blob/feat/v06-hook-packs/specs/version-0-6-plan/pr-plan-d-hook-packs.md)

## Scope

Provide opt-in deterministic guardrails for worktree, branch, Markdown, secret, and risky-command checks. Advisory/dry-run by default; promotion to blocking requires maintainer ADR.

| Task | Owner role | Description |
|---|---|---|
| T-V06-008 | architect | Define hook pack contracts — scope, dry-run defaults, false-positive handling, disable paths, promotion criteria |
| T-V06-009 | dev | Implement advisory hook examples + docs |

## Spec references

- [requirements.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/requirements.md) — REQ-V06-005, REQ-V06-006, REQ-V06-012
- [design.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/design.md) — *Hook pack model*
- [spec.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/spec.md) — SPEC-V06-004
- [tasks.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/tasks.md) — T-V06-008, T-V06-009

## Requirements satisfied

- **REQ-V06-005** — Add opt-in hook packs (should)
- **REQ-V06-006** — Document hook safety + disable paths (must)
- **REQ-V06-012** — Keep v0.6 opt-in and reversible (must)
- **NFR-V06-003** — Hooks start opt-in and reversible
- **SPEC-V06-004** — Hook pack contract

## Test scenarios

| ID | Scenario | Expected |
|---|---|---|
| TEST-V06-005 | Maintainer enables hook packs advisory | Hooks report findings; no silent block |
| TEST-V06-006 | Hook false positive occurs | Docs explain disable / bypass / remediation |
| TEST-V06-012 | Default contributor runs verify after v0.6 | New hooks impose no mandatory opt-in behavior |

## Hook packs (per design.md)

| Pack | Trigger class | Initial behavior |
|---|---|---|
| Worktree guard | session start / pre-tool-use | Warn when editing outside `.worktrees/<slug>` for non-trivial work |
| Branch guard | pre-git operation | Warn or block direct commits/pushes to `main`/`develop` |
| Markdown guard | post-edit / stop | Targeted frontmatter, link, spec-state, product-page checks |
| Secret/risky guard | pre-tool-use | Warn on suspicious secrets, destructive commands, release/publish |
| Handoff context | session start | Surface current `workflow-state` + open clarifications |

## Files of interest

- New `docs/hooks.md`
- New `.claude/hooks/` (advisory examples)
- New `.claude/settings.example.json`
- `.claude/settings.json` — only if unavoidable (default contributor path must remain unchanged)
- `tools/automation-registry.yml` — if registering new automation

## Definition of Done

- [ ] T-V06-008 hook contracts landed
- [ ] T-V06-009 advisory example hooks for ≥3 packs
- [ ] Disable + bypass procedures documented per pack
- [ ] No mandatory opt-in change to default contributor path
- [ ] `npm run verify` green
- [ ] PR title matches `feat(v06): ...`

## CLAR resolution

None required.

## Coordination

- No file overlap with other Wave 1 PRs.
- T-V06-012 (positioning) cites hook guardrails after merge.

## Workflow refs

- [AGENTS.md](https://github.com/Luis85/agentic-workflow/blob/develop/AGENTS.md)
- [docs/specorator.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/specorator.md)
- [docs/verify-gate.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/verify-gate.md)
- [docs/branching.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/branching.md)
- [docs/worktrees.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/worktrees.md)
- [.claude/settings.json](https://github.com/Luis85/agentic-workflow/blob/develop/.claude/settings.json)

## Comments
_No comments._

## Issue Events

```json
[
  {
    "id": 25189839361,
    "node_id": "LE_lADOSNUxQM8AAAABBGMgS88AAAAF3W5yAQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25189839361",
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
    "created_at": "2026-05-05T18:49:23Z",
    "label": {
      "name": "roadmap:hook-packs",
      "color": "22d3ee"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/178",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/178/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/178/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/178/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/178",
      "id": 4368572491,
      "node_id": "PR_kwDOSNUxQM7Xn9tq",
      "number": 178,
      "title": "feat(v06): PR-D hook packs (T-V06-008 + T-V06-009)",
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
          "id": 10872207334,
          "node_id": "LA_kwDOSNUxQM8AAAACiAi35g",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:hook-packs",
          "name": "roadmap:hook-packs",
          "color": "22d3ee",
          "default": false,
          "description": "Opt-in Claude Code hook packs — worktree, branch, markdown, secrets, transition guards"
        }
      ],
      "state": "open",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 0,
      "created_at": "2026-05-02T09:37:57Z",
      "updated_at": "2026-05-05T21:15:39Z",
      "closed_at": null,
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": true,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/178",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/178",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/178.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/178.patch",
        "merged_at": null
      },
      "body": "## Current branch context\n\n- Base retargeted to `develop` on 2026-05-04 after Shape B became the repository default.\n- Merged `origin/develop` into head branch `feat/v06-hook-packs` and pushed `8e8dad1` during this refresh.\n- PR remains draft until its scope-specific CLAR and Definition of Done items are complete.\n\n## Refs\n\n- Tracking issue: #91\n- Milestone: v0.6\n- Tasks: **T-V06-008**, **T-V06-009**\n- Plan: [`specs/version-0-6-plan/pr-plan-d-hook-packs.md`](https://github.com/Luis85/agentic-workflow/blob/feat/v06-hook-packs/specs/version-0-6-plan/pr-plan-d-hook-packs.md)\n\n## Scope\n\nProvide opt-in deterministic guardrails for worktree, branch, Markdown, secret, and risky-command checks. Advisory/dry-run by default; promotion to blocking requires maintainer ADR.\n\n| Task | Owner role | Description |\n|---|---|---|\n| T-V06-008 | architect | Define hook pack contracts — scope, dry-run defaults, false-positive handling, disable paths, promotion criteria |\n| T-V06-009 | dev | Implement advisory hook examples + docs |\n\n## Spec references\n\n- [requirements.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/requirements.md) — REQ-V06-005, REQ-V06-006, REQ-V06-012\n- [design.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/design.md) — *Hook pack model*\n- [spec.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/spec.md) — SPEC-V06-004\n- [tasks.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/tasks.md) — T-V06-008, T-V06-009\n\n## Requirements satisfied\n\n- **REQ-V06-005** — Add opt-in hook packs (should)\n- **REQ-V06-006** — Document hook safety + disable paths (must)\n- **REQ-V06-012** — Keep v0.6 opt-in and reversible (must)\n- **NFR-V06-003** — Hooks start opt-in and reversible\n- **SPEC-V06-004** — Hook pack contract\n\n## Test scenarios\n\n| ID | Scenario | Expected |\n|---|---|---|\n| TEST-V06-005 | Maintainer enables hook packs advisory | Hooks report findings; no silent block |\n| TEST-V06-006 | Hook false positive occurs | Docs explain disable / bypass / remediation |\n| TEST-V06-012 | Default contributor runs verify after v0.6 | New hooks impose no mandatory opt-in behavior |\n\n## Hook packs (per design.md)\n\n| Pack | Trigger class | Initial behavior |\n|---|---|---|\n| Worktree guard | session start / pre-tool-use | Warn when editing outside `.worktrees/<slug>` for non-trivial work |\n| Branch guard | pre-git operation | Warn or block direct commits/pushes to `main`/`develop` |\n| Markdown guard | post-edit / stop | Targeted frontmatter, link, spec-state, product-page checks |\n| Secret/risky guard | pre-tool-use | Warn on suspicious secrets, destructive commands, release/publish |\n| Handoff context | session start | Surface current `workflow-state` + open clarifications |\n\n## Files of interest\n\n- New `docs/hooks.md`\n- New `.claude/hooks/` (advisory examples)\n- New `.claude/settings.example.json`\n- `.claude/settings.json` — only if unavoidable (default contributor path must remain unchanged)\n- `tools/automation-registry.yml` — if registering new automation\n\n## Definition of Done\n\n- [ ] T-V06-008 hook contracts landed\n- [ ] T-V06-009 advisory example hooks for ≥3 packs\n- [ ] Disable + bypass procedures documented per pack\n- [ ] No mandatory opt-in change to default contributor path\n- [ ] `npm run verify` green\n- [ ] PR title matches `feat(v06): ...`\n\n## CLAR resolution\n\nNone required.\n\n## Coordination\n\n- No file overlap with other Wave 1 PRs.\n- T-V06-012 (positioning) cites hook guardrails after merge.\n\n## Workflow refs\n\n- [AGENTS.md](https://github.com/Luis85/agentic-workflow/blob/develop/AGENTS.md)\n- [docs/specorator.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/specorator.md)\n- [docs/verify-gate.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/verify-gate.md)\n- [docs/branching.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/branching.md)\n- [docs/worktrees.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/worktrees.md)\n- [.claude/settings.json](https://github.com/Luis85/agentic-workflow/blob/develop/.claude/settings.json)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/178/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/178/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25113482493,
    "node_id": "BRCE_lADOSNUxQM8AAAABBGMgS88AAAAF2OFU_Q",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25113482493",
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
    "created_at": "2026-05-03T22:33:15Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/178",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/178/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/178/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/178/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/178",
      "id": 4368572491,
      "node_id": "PR_kwDOSNUxQM7Xn9tq",
      "number": 178,
      "title": "feat(v06): PR-D hook packs (T-V06-008 + T-V06-009)",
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
          "id": 10872207334,
          "node_id": "LA_kwDOSNUxQM8AAAACiAi35g",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:hook-packs",
          "name": "roadmap:hook-packs",
          "color": "22d3ee",
          "default": false,
          "description": "Opt-in Claude Code hook packs — worktree, branch, markdown, secrets, transition guards"
        }
      ],
      "state": "open",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 0,
      "created_at": "2026-05-02T09:37:57Z",
      "updated_at": "2026-05-05T21:15:39Z",
      "closed_at": null,
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": true,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/178",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/178",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/178.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/178.patch",
        "merged_at": null
      },
      "body": "## Current branch context\n\n- Base retargeted to `develop` on 2026-05-04 after Shape B became the repository default.\n- Merged `origin/develop` into head branch `feat/v06-hook-packs` and pushed `8e8dad1` during this refresh.\n- PR remains draft until its scope-specific CLAR and Definition of Done items are complete.\n\n## Refs\n\n- Tracking issue: #91\n- Milestone: v0.6\n- Tasks: **T-V06-008**, **T-V06-009**\n- Plan: [`specs/version-0-6-plan/pr-plan-d-hook-packs.md`](https://github.com/Luis85/agentic-workflow/blob/feat/v06-hook-packs/specs/version-0-6-plan/pr-plan-d-hook-packs.md)\n\n## Scope\n\nProvide opt-in deterministic guardrails for worktree, branch, Markdown, secret, and risky-command checks. Advisory/dry-run by default; promotion to blocking requires maintainer ADR.\n\n| Task | Owner role | Description |\n|---|---|---|\n| T-V06-008 | architect | Define hook pack contracts — scope, dry-run defaults, false-positive handling, disable paths, promotion criteria |\n| T-V06-009 | dev | Implement advisory hook examples + docs |\n\n## Spec references\n\n- [requirements.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/requirements.md) — REQ-V06-005, REQ-V06-006, REQ-V06-012\n- [design.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/design.md) — *Hook pack model*\n- [spec.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/spec.md) — SPEC-V06-004\n- [tasks.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/tasks.md) — T-V06-008, T-V06-009\n\n## Requirements satisfied\n\n- **REQ-V06-005** — Add opt-in hook packs (should)\n- **REQ-V06-006** — Document hook safety + disable paths (must)\n- **REQ-V06-012** — Keep v0.6 opt-in and reversible (must)\n- **NFR-V06-003** — Hooks start opt-in and reversible\n- **SPEC-V06-004** — Hook pack contract\n\n## Test scenarios\n\n| ID | Scenario | Expected |\n|---|---|---|\n| TEST-V06-005 | Maintainer enables hook packs advisory | Hooks report findings; no silent block |\n| TEST-V06-006 | Hook false positive occurs | Docs explain disable / bypass / remediation |\n| TEST-V06-012 | Default contributor runs verify after v0.6 | New hooks impose no mandatory opt-in behavior |\n\n## Hook packs (per design.md)\n\n| Pack | Trigger class | Initial behavior |\n|---|---|---|\n| Worktree guard | session start / pre-tool-use | Warn when editing outside `.worktrees/<slug>` for non-trivial work |\n| Branch guard | pre-git operation | Warn or block direct commits/pushes to `main`/`develop` |\n| Markdown guard | post-edit / stop | Targeted frontmatter, link, spec-state, product-page checks |\n| Secret/risky guard | pre-tool-use | Warn on suspicious secrets, destructive commands, release/publish |\n| Handoff context | session start | Surface current `workflow-state` + open clarifications |\n\n## Files of interest\n\n- New `docs/hooks.md`\n- New `.claude/hooks/` (advisory examples)\n- New `.claude/settings.example.json`\n- `.claude/settings.json` — only if unavoidable (default contributor path must remain unchanged)\n- `tools/automation-registry.yml` — if registering new automation\n\n## Definition of Done\n\n- [ ] T-V06-008 hook contracts landed\n- [ ] T-V06-009 advisory example hooks for ≥3 packs\n- [ ] Disable + bypass procedures documented per pack\n- [ ] No mandatory opt-in change to default contributor path\n- [ ] `npm run verify` green\n- [ ] PR title matches `feat(v06): ...`\n\n## CLAR resolution\n\nNone required.\n\n## Coordination\n\n- No file overlap with other Wave 1 PRs.\n- T-V06-012 (positioning) cites hook guardrails after merge.\n\n## Workflow refs\n\n- [AGENTS.md](https://github.com/Luis85/agentic-workflow/blob/develop/AGENTS.md)\n- [docs/specorator.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/specorator.md)\n- [docs/verify-gate.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/verify-gate.md)\n- [docs/branching.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/branching.md)\n- [docs/worktrees.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/worktrees.md)\n- [.claude/settings.json](https://github.com/Luis85/agentic-workflow/blob/develop/.claude/settings.json)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/178/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/178/timeline",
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
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/178",
    "id": 3617577834,
    "node_id": "PR_kwDOSNUxQM7Xn9tq",
    "html_url": "https://github.com/Luis85/agentic-workflow/pull/178",
    "diff_url": "https://github.com/Luis85/agentic-workflow/pull/178.diff",
    "patch_url": "https://github.com/Luis85/agentic-workflow/pull/178.patch",
    "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/178",
    "number": 178,
    "state": "open",
    "locked": false,
    "title": "feat(v06): PR-D hook packs (T-V06-008 + T-V06-009)",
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
    "body": "## Current branch context\n\n- Base retargeted to `develop` on 2026-05-04 after Shape B became the repository default.\n- Merged `origin/develop` into head branch `feat/v06-hook-packs` and pushed `8e8dad1` during this refresh.\n- PR remains draft until its scope-specific CLAR and Definition of Done items are complete.\n\n## Refs\n\n- Tracking issue: #91\n- Milestone: v0.6\n- Tasks: **T-V06-008**, **T-V06-009**\n- Plan: [`specs/version-0-6-plan/pr-plan-d-hook-packs.md`](https://github.com/Luis85/agentic-workflow/blob/feat/v06-hook-packs/specs/version-0-6-plan/pr-plan-d-hook-packs.md)\n\n## Scope\n\nProvide opt-in deterministic guardrails for worktree, branch, Markdown, secret, and risky-command checks. Advisory/dry-run by default; promotion to blocking requires maintainer ADR.\n\n| Task | Owner role | Description |\n|---|---|---|\n| T-V06-008 | architect | Define hook pack contracts — scope, dry-run defaults, false-positive handling, disable paths, promotion criteria |\n| T-V06-009 | dev | Implement advisory hook examples + docs |\n\n## Spec references\n\n- [requirements.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/requirements.md) — REQ-V06-005, REQ-V06-006, REQ-V06-012\n- [design.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/design.md) — *Hook pack model*\n- [spec.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/spec.md) — SPEC-V06-004\n- [tasks.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/tasks.md) — T-V06-008, T-V06-009\n\n## Requirements satisfied\n\n- **REQ-V06-005** — Add opt-in hook packs (should)\n- **REQ-V06-006** — Document hook safety + disable paths (must)\n- **REQ-V06-012** — Keep v0.6 opt-in and reversible (must)\n- **NFR-V06-003** — Hooks start opt-in and reversible\n- **SPEC-V06-004** — Hook pack contract\n\n## Test scenarios\n\n| ID | Scenario | Expected |\n|---|---|---|\n| TEST-V06-005 | Maintainer enables hook packs advisory | Hooks report findings; no silent block |\n| TEST-V06-006 | Hook false positive occurs | Docs explain disable / bypass / remediation |\n| TEST-V06-012 | Default contributor runs verify after v0.6 | New hooks impose no mandatory opt-in behavior |\n\n## Hook packs (per design.md)\n\n| Pack | Trigger class | Initial behavior |\n|---|---|---|\n| Worktree guard | session start / pre-tool-use | Warn when editing outside `.worktrees/<slug>` for non-trivial work |\n| Branch guard | pre-git operation | Warn or block direct commits/pushes to `main`/`develop` |\n| Markdown guard | post-edit / stop | Targeted frontmatter, link, spec-state, product-page checks |\n| Secret/risky guard | pre-tool-use | Warn on suspicious secrets, destructive commands, release/publish |\n| Handoff context | session start | Surface current `workflow-state` + open clarifications |\n\n## Files of interest\n\n- New `docs/hooks.md`\n- New `.claude/hooks/` (advisory examples)\n- New `.claude/settings.example.json`\n- `.claude/settings.json` — only if unavoidable (default contributor path must remain unchanged)\n- `tools/automation-registry.yml` — if registering new automation\n\n## Definition of Done\n\n- [ ] T-V06-008 hook contracts landed\n- [ ] T-V06-009 advisory example hooks for ≥3 packs\n- [ ] Disable + bypass procedures documented per pack\n- [ ] No mandatory opt-in change to default contributor path\n- [ ] `npm run verify` green\n- [ ] PR title matches `feat(v06): ...`\n\n## CLAR resolution\n\nNone required.\n\n## Coordination\n\n- No file overlap with other Wave 1 PRs.\n- T-V06-012 (positioning) cites hook guardrails after merge.\n\n## Workflow refs\n\n- [AGENTS.md](https://github.com/Luis85/agentic-workflow/blob/develop/AGENTS.md)\n- [docs/specorator.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/specorator.md)\n- [docs/verify-gate.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/verify-gate.md)\n- [docs/branching.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/branching.md)\n- [docs/worktrees.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/worktrees.md)\n- [.claude/settings.json](https://github.com/Luis85/agentic-workflow/blob/develop/.claude/settings.json)",
    "created_at": "2026-05-02T09:37:57Z",
    "updated_at": "2026-05-05T21:15:39Z",
    "closed_at": null,
    "merged_at": null,
    "merge_commit_sha": "0aec1a1c6b1f418b21981e27e364d0d2fba197f0",
    "assignees": [],
    "requested_reviewers": [],
    "requested_teams": [],
    "labels": [
      {
        "id": 10872207334,
        "node_id": "LA_kwDOSNUxQM8AAAACiAi35g",
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:hook-packs",
        "name": "roadmap:hook-packs",
        "color": "22d3ee",
        "default": false,
        "description": "Opt-in Claude Code hook packs — worktree, branch, markdown, secrets, transition guards"
      }
    ],
    "milestone": null,
    "draft": true,
    "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/178/commits",
    "review_comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/178/comments",
    "review_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/178/comments",
    "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/d28fe044e2043e743602781068e5ed9a6b218b4c",
    "head": {
      "label": "Luis85:feat/v06-hook-packs",
      "ref": "feat/v06-hook-packs",
      "sha": "d28fe044e2043e743602781068e5ed9a6b218b4c",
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
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/178"
      },
      "html": {
        "href": "https://github.com/Luis85/agentic-workflow/pull/178"
      },
      "issue": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/178"
      },
      "comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/178/comments"
      },
      "review_comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/178/comments"
      },
      "review_comment": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}"
      },
      "commits": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/178/commits"
      },
      "statuses": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/d28fe044e2043e743602781068e5ed9a6b218b4c"
      }
    },
    "author_association": "OWNER",
    "auto_merge": null,
    "assignee": null,
    "active_lock_reason": null,
    "commits": 6,
    "changed_files": 1,
    "additions": 97,
    "deletions": 0
  },
  "comments": [],
  "events": [
    {
      "id": 25189839361,
      "node_id": "LE_lADOSNUxQM8AAAABBGMgS88AAAAF3W5yAQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25189839361",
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
      "created_at": "2026-05-05T18:49:23Z",
      "label": {
        "name": "roadmap:hook-packs",
        "color": "22d3ee"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/178",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/178/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/178/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/178/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/178",
        "id": 4368572491,
        "node_id": "PR_kwDOSNUxQM7Xn9tq",
        "number": 178,
        "title": "feat(v06): PR-D hook packs (T-V06-008 + T-V06-009)",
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
            "id": 10872207334,
            "node_id": "LA_kwDOSNUxQM8AAAACiAi35g",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:hook-packs",
            "name": "roadmap:hook-packs",
            "color": "22d3ee",
            "default": false,
            "description": "Opt-in Claude Code hook packs — worktree, branch, markdown, secrets, transition guards"
          }
        ],
        "state": "open",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 0,
        "created_at": "2026-05-02T09:37:57Z",
        "updated_at": "2026-05-05T21:15:39Z",
        "closed_at": null,
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": true,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/178",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/178",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/178.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/178.patch",
          "merged_at": null
        },
        "body": "## Current branch context\n\n- Base retargeted to `develop` on 2026-05-04 after Shape B became the repository default.\n- Merged `origin/develop` into head branch `feat/v06-hook-packs` and pushed `8e8dad1` during this refresh.\n- PR remains draft until its scope-specific CLAR and Definition of Done items are complete.\n\n## Refs\n\n- Tracking issue: #91\n- Milestone: v0.6\n- Tasks: **T-V06-008**, **T-V06-009**\n- Plan: [`specs/version-0-6-plan/pr-plan-d-hook-packs.md`](https://github.com/Luis85/agentic-workflow/blob/feat/v06-hook-packs/specs/version-0-6-plan/pr-plan-d-hook-packs.md)\n\n## Scope\n\nProvide opt-in deterministic guardrails for worktree, branch, Markdown, secret, and risky-command checks. Advisory/dry-run by default; promotion to blocking requires maintainer ADR.\n\n| Task | Owner role | Description |\n|---|---|---|\n| T-V06-008 | architect | Define hook pack contracts — scope, dry-run defaults, false-positive handling, disable paths, promotion criteria |\n| T-V06-009 | dev | Implement advisory hook examples + docs |\n\n## Spec references\n\n- [requirements.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/requirements.md) — REQ-V06-005, REQ-V06-006, REQ-V06-012\n- [design.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/design.md) — *Hook pack model*\n- [spec.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/spec.md) — SPEC-V06-004\n- [tasks.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/tasks.md) — T-V06-008, T-V06-009\n\n## Requirements satisfied\n\n- **REQ-V06-005** — Add opt-in hook packs (should)\n- **REQ-V06-006** — Document hook safety + disable paths (must)\n- **REQ-V06-012** — Keep v0.6 opt-in and reversible (must)\n- **NFR-V06-003** — Hooks start opt-in and reversible\n- **SPEC-V06-004** — Hook pack contract\n\n## Test scenarios\n\n| ID | Scenario | Expected |\n|---|---|---|\n| TEST-V06-005 | Maintainer enables hook packs advisory | Hooks report findings; no silent block |\n| TEST-V06-006 | Hook false positive occurs | Docs explain disable / bypass / remediation |\n| TEST-V06-012 | Default contributor runs verify after v0.6 | New hooks impose no mandatory opt-in behavior |\n\n## Hook packs (per design.md)\n\n| Pack | Trigger class | Initial behavior |\n|---|---|---|\n| Worktree guard | session start / pre-tool-use | Warn when editing outside `.worktrees/<slug>` for non-trivial work |\n| Branch guard | pre-git operation | Warn or block direct commits/pushes to `main`/`develop` |\n| Markdown guard | post-edit / stop | Targeted frontmatter, link, spec-state, product-page checks |\n| Secret/risky guard | pre-tool-use | Warn on suspicious secrets, destructive commands, release/publish |\n| Handoff context | session start | Surface current `workflow-state` + open clarifications |\n\n## Files of interest\n\n- New `docs/hooks.md`\n- New `.claude/hooks/` (advisory examples)\n- New `.claude/settings.example.json`\n- `.claude/settings.json` — only if unavoidable (default contributor path must remain unchanged)\n- `tools/automation-registry.yml` — if registering new automation\n\n## Definition of Done\n\n- [ ] T-V06-008 hook contracts landed\n- [ ] T-V06-009 advisory example hooks for ≥3 packs\n- [ ] Disable + bypass procedures documented per pack\n- [ ] No mandatory opt-in change to default contributor path\n- [ ] `npm run verify` green\n- [ ] PR title matches `feat(v06): ...`\n\n## CLAR resolution\n\nNone required.\n\n## Coordination\n\n- No file overlap with other Wave 1 PRs.\n- T-V06-012 (positioning) cites hook guardrails after merge.\n\n## Workflow refs\n\n- [AGENTS.md](https://github.com/Luis85/agentic-workflow/blob/develop/AGENTS.md)\n- [docs/specorator.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/specorator.md)\n- [docs/verify-gate.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/verify-gate.md)\n- [docs/branching.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/branching.md)\n- [docs/worktrees.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/worktrees.md)\n- [.claude/settings.json](https://github.com/Luis85/agentic-workflow/blob/develop/.claude/settings.json)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/178/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/178/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25113482493,
      "node_id": "BRCE_lADOSNUxQM8AAAABBGMgS88AAAAF2OFU_Q",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25113482493",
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
      "created_at": "2026-05-03T22:33:15Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/178",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/178/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/178/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/178/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/178",
        "id": 4368572491,
        "node_id": "PR_kwDOSNUxQM7Xn9tq",
        "number": 178,
        "title": "feat(v06): PR-D hook packs (T-V06-008 + T-V06-009)",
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
            "id": 10872207334,
            "node_id": "LA_kwDOSNUxQM8AAAACiAi35g",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:hook-packs",
            "name": "roadmap:hook-packs",
            "color": "22d3ee",
            "default": false,
            "description": "Opt-in Claude Code hook packs — worktree, branch, markdown, secrets, transition guards"
          }
        ],
        "state": "open",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 0,
        "created_at": "2026-05-02T09:37:57Z",
        "updated_at": "2026-05-05T21:15:39Z",
        "closed_at": null,
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": true,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/178",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/178",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/178.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/178.patch",
          "merged_at": null
        },
        "body": "## Current branch context\n\n- Base retargeted to `develop` on 2026-05-04 after Shape B became the repository default.\n- Merged `origin/develop` into head branch `feat/v06-hook-packs` and pushed `8e8dad1` during this refresh.\n- PR remains draft until its scope-specific CLAR and Definition of Done items are complete.\n\n## Refs\n\n- Tracking issue: #91\n- Milestone: v0.6\n- Tasks: **T-V06-008**, **T-V06-009**\n- Plan: [`specs/version-0-6-plan/pr-plan-d-hook-packs.md`](https://github.com/Luis85/agentic-workflow/blob/feat/v06-hook-packs/specs/version-0-6-plan/pr-plan-d-hook-packs.md)\n\n## Scope\n\nProvide opt-in deterministic guardrails for worktree, branch, Markdown, secret, and risky-command checks. Advisory/dry-run by default; promotion to blocking requires maintainer ADR.\n\n| Task | Owner role | Description |\n|---|---|---|\n| T-V06-008 | architect | Define hook pack contracts — scope, dry-run defaults, false-positive handling, disable paths, promotion criteria |\n| T-V06-009 | dev | Implement advisory hook examples + docs |\n\n## Spec references\n\n- [requirements.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/requirements.md) — REQ-V06-005, REQ-V06-006, REQ-V06-012\n- [design.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/design.md) — *Hook pack model*\n- [spec.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/spec.md) — SPEC-V06-004\n- [tasks.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/tasks.md) — T-V06-008, T-V06-009\n\n## Requirements satisfied\n\n- **REQ-V06-005** — Add opt-in hook packs (should)\n- **REQ-V06-006** — Document hook safety + disable paths (must)\n- **REQ-V06-012** — Keep v0.6 opt-in and reversible (must)\n- **NFR-V06-003** — Hooks start opt-in and reversible\n- **SPEC-V06-004** — Hook pack contract\n\n## Test scenarios\n\n| ID | Scenario | Expected |\n|---|---|---|\n| TEST-V06-005 | Maintainer enables hook packs advisory | Hooks report findings; no silent block |\n| TEST-V06-006 | Hook false positive occurs | Docs explain disable / bypass / remediation |\n| TEST-V06-012 | Default contributor runs verify after v0.6 | New hooks impose no mandatory opt-in behavior |\n\n## Hook packs (per design.md)\n\n| Pack | Trigger class | Initial behavior |\n|---|---|---|\n| Worktree guard | session start / pre-tool-use | Warn when editing outside `.worktrees/<slug>` for non-trivial work |\n| Branch guard | pre-git operation | Warn or block direct commits/pushes to `main`/`develop` |\n| Markdown guard | post-edit / stop | Targeted frontmatter, link, spec-state, product-page checks |\n| Secret/risky guard | pre-tool-use | Warn on suspicious secrets, destructive commands, release/publish |\n| Handoff context | session start | Surface current `workflow-state` + open clarifications |\n\n## Files of interest\n\n- New `docs/hooks.md`\n- New `.claude/hooks/` (advisory examples)\n- New `.claude/settings.example.json`\n- `.claude/settings.json` — only if unavoidable (default contributor path must remain unchanged)\n- `tools/automation-registry.yml` — if registering new automation\n\n## Definition of Done\n\n- [ ] T-V06-008 hook contracts landed\n- [ ] T-V06-009 advisory example hooks for ≥3 packs\n- [ ] Disable + bypass procedures documented per pack\n- [ ] No mandatory opt-in change to default contributor path\n- [ ] `npm run verify` green\n- [ ] PR title matches `feat(v06): ...`\n\n## CLAR resolution\n\nNone required.\n\n## Coordination\n\n- No file overlap with other Wave 1 PRs.\n- T-V06-012 (positioning) cites hook guardrails after merge.\n\n## Workflow refs\n\n- [AGENTS.md](https://github.com/Luis85/agentic-workflow/blob/develop/AGENTS.md)\n- [docs/specorator.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/specorator.md)\n- [docs/verify-gate.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/verify-gate.md)\n- [docs/branching.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/branching.md)\n- [docs/worktrees.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/worktrees.md)\n- [.claude/settings.json](https://github.com/Luis85/agentic-workflow/blob/develop/.claude/settings.json)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/178/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/178/timeline",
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
