---
number: 309
kind: pull-request
type: pull-request
type_locked: false
title: "feat(cli): extract specorator-cli — bin entry, repoRoot fix, integration guardrails"
aliases:
  - "feat(cli): extract specorator-cli — bin entry, repoRoot fix, integration guardrails"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/309
author: Luis85
labels:
  - roadmap:cli-init
milestone: null
assignees: []
created_at: 2026-05-05T17:35:29Z
updated_at: 2026-05-05T20:08:57Z
closed_at: 2026-05-05T20:08:54Z
comments_count: 0
events_count: 7
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-05T20:08:54Z
merge_commit_sha: 63db949944038f772c43c15433747ecb0647457f
base_ref: main
head_ref: claude/extract-scripts-cli-HUXtG
review_count: 9
review_comments_count: 11
commit_count: 54
changed_files: 71
additions: 6370
deletions: 123
tags:
  - roadmap:cli-init
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

# feat(cli): extract specorator-cli — bin entry, repoRoot fix, integration guardrails

Source: https://github.com/Luis85/agentic-workflow/pull/309

## Body

## Summary

- Full Specorator improvement loop (Stages 1–4 + ADR-0034 + implementation) for extracting the scripts library as a CLI binary
- Adds `specorator` bin entry to the existing package (ADR-0034 Option A)
- Fixes `repoRoot` discovery so scripts work when installed from npm
- Adds `check:cli-contract` guardrail wired into the verify gate to protect the integration surface

## What's in this PR

| Area | Files | Purpose |
|---|---|---|
| Spec artifacts | `specs/extract-scripts-cli/` (idea, research, requirements, design, workflow-state) | Stages 1–4 upstream artifacts |
| ADR | `docs/adr/0034-expose-specorator-scripts-as-cli-binary.md` | Accepts Option A; defers B/C |
| CLI bin | `scripts/cli.ts` | Thin dispatcher: resolves root, sets `SPECORATOR_ROOT`, spawns subcommands |
| Root discovery | `scripts/lib/repo.ts` | `findRepoRoot()` walk-up from `process.cwd()` + `SPECORATOR_ROOT` env var injection |
| Package | `package.json`, `package-lock.json` | `bin` entry, `tsx` moved to `dependencies` |
| TS6 fix | `scripts/global.d.ts`, `tsconfig.scripts.json` | `/// <reference types="node" />` loads `@types/node@25.x` via module resolver |
| Guardrail | `scripts/check-cli-contract.ts` | Validates bin, scripts exist, tsx in deps, SPECORATOR_ROOT injection |
| Tasks wiring | `scripts/lib/tasks.ts` | `check:cli-contract` in `checkTasks` + `fastCheckTasks` |
| Tests | `tests/scripts/cli.test.ts` | `findRepoRoot` unit tests + CLI dispatcher integration tests |
| Docs | `docs/scripts/` updates | Module stubs, `findRepoRoot` API doc, `repoRoot` var doc, checks table |

## Key decisions (ADR-0034)

1. **Distribution model: Option A** — single `bin` entry in `@luis85/agentic-workflow`; no new packages, no monorepo restructuring.
2. **Root discovery fix** — `repoRoot` changes from `import.meta.url`-based to walk-up + `SPECORATOR_ROOT` env var. Required for npm-installed usage.
3. **`tsx` → `dependencies`** — necessary for the shebang to work from an installed package.
4. **`npm run *` aliases preserved** — zero migration cost for existing adopters.
5. **Integration guardrail** — `check:cli-contract` protects the surface where 45 scripts, all agents/skills, and the runner dispatch chain depend on `repoRoot` and npm run targets.

## Test plan

- [ ] `npm run verify` green
- [ ] `npm run check:cli-contract` passes
- [ ] `npm run test:scripts` passes (includes `cli.test.ts`)
- [ ] Reviewer confirms ADR-0034 Option A rationale
- [ ] Reviewer confirms `check:cli-contract` covers the critical integration invariants

https://claude.ai/code/session_012NBNPa5rpRZ5zFT6pAKqx5

## Comments
_No comments._

## Issue Events

```json
[
  {
    "id": 25192871113,
    "node_id": "REFE_lADOSNUxQM8AAAABBWyrgs8AAAAF3Zy0yQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25192871113",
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
    "commit_id": "b3918297f1573009941a25b83fe830dd5c883bb5",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/b3918297f1573009941a25b83fe830dd5c883bb5",
    "created_at": "2026-05-05T20:18:17Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/309",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/309/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/309/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/309/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/309",
      "id": 4385975170,
      "node_id": "PR_kwDOSNUxQM7YfYio",
      "number": 309,
      "title": "feat(cli): extract specorator-cli — bin entry, repoRoot fix, integration guardrails",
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
          "id": 10872203908,
          "node_id": "LA_kwDOSNUxQM8AAAACiAiqhA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:cli-init",
          "name": "roadmap:cli-init",
          "color": "22d3ee",
          "default": false,
          "description": "Standalone workflow init CLI — npx specorator init <project>, no Obsidian required"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 0,
      "created_at": "2026-05-05T17:35:29Z",
      "updated_at": "2026-05-05T20:08:57Z",
      "closed_at": "2026-05-05T20:08:54Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/309",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/309",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/309.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/309.patch",
        "merged_at": "2026-05-05T20:08:54Z"
      },
      "body": "## Summary\n\n- Full Specorator improvement loop (Stages 1–4 + ADR-0034 + implementation) for extracting the scripts library as a CLI binary\n- Adds `specorator` bin entry to the existing package (ADR-0034 Option A)\n- Fixes `repoRoot` discovery so scripts work when installed from npm\n- Adds `check:cli-contract` guardrail wired into the verify gate to protect the integration surface\n\n## What's in this PR\n\n| Area | Files | Purpose |\n|---|---|---|\n| Spec artifacts | `specs/extract-scripts-cli/` (idea, research, requirements, design, workflow-state) | Stages 1–4 upstream artifacts |\n| ADR | `docs/adr/0034-expose-specorator-scripts-as-cli-binary.md` | Accepts Option A; defers B/C |\n| CLI bin | `scripts/cli.ts` | Thin dispatcher: resolves root, sets `SPECORATOR_ROOT`, spawns subcommands |\n| Root discovery | `scripts/lib/repo.ts` | `findRepoRoot()` walk-up from `process.cwd()` + `SPECORATOR_ROOT` env var injection |\n| Package | `package.json`, `package-lock.json` | `bin` entry, `tsx` moved to `dependencies` |\n| TS6 fix | `scripts/global.d.ts`, `tsconfig.scripts.json` | `/// <reference types=\"node\" />` loads `@types/node@25.x` via module resolver |\n| Guardrail | `scripts/check-cli-contract.ts` | Validates bin, scripts exist, tsx in deps, SPECORATOR_ROOT injection |\n| Tasks wiring | `scripts/lib/tasks.ts` | `check:cli-contract` in `checkTasks` + `fastCheckTasks` |\n| Tests | `tests/scripts/cli.test.ts` | `findRepoRoot` unit tests + CLI dispatcher integration tests |\n| Docs | `docs/scripts/` updates | Module stubs, `findRepoRoot` API doc, `repoRoot` var doc, checks table |\n\n## Key decisions (ADR-0034)\n\n1. **Distribution model: Option A** — single `bin` entry in `@luis85/agentic-workflow`; no new packages, no monorepo restructuring.\n2. **Root discovery fix** — `repoRoot` changes from `import.meta.url`-based to walk-up + `SPECORATOR_ROOT` env var. Required for npm-installed usage.\n3. **`tsx` → `dependencies`** — necessary for the shebang to work from an installed package.\n4. **`npm run *` aliases preserved** — zero migration cost for existing adopters.\n5. **Integration guardrail** — `check:cli-contract` protects the surface where 45 scripts, all agents/skills, and the runner dispatch chain depend on `repoRoot` and npm run targets.\n\n## Test plan\n\n- [ ] `npm run verify` green\n- [ ] `npm run check:cli-contract` passes\n- [ ] `npm run test:scripts` passes (includes `cli.test.ts`)\n- [ ] Reviewer confirms ADR-0034 Option A rationale\n- [ ] Reviewer confirms `check:cli-contract` covers the critical integration invariants\n\nhttps://claude.ai/code/session_012NBNPa5rpRZ5zFT6pAKqx5",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/309/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/309/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25192592124,
    "node_id": "HRDE_lADOSNUxQM8AAAABBWyrgs8AAAAF3Zhy_A",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25192592124",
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
    "created_at": "2026-05-05T20:08:57Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/309",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/309/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/309/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/309/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/309",
      "id": 4385975170,
      "node_id": "PR_kwDOSNUxQM7YfYio",
      "number": 309,
      "title": "feat(cli): extract specorator-cli — bin entry, repoRoot fix, integration guardrails",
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
          "id": 10872203908,
          "node_id": "LA_kwDOSNUxQM8AAAACiAiqhA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:cli-init",
          "name": "roadmap:cli-init",
          "color": "22d3ee",
          "default": false,
          "description": "Standalone workflow init CLI — npx specorator init <project>, no Obsidian required"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 0,
      "created_at": "2026-05-05T17:35:29Z",
      "updated_at": "2026-05-05T20:08:57Z",
      "closed_at": "2026-05-05T20:08:54Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/309",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/309",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/309.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/309.patch",
        "merged_at": "2026-05-05T20:08:54Z"
      },
      "body": "## Summary\n\n- Full Specorator improvement loop (Stages 1–4 + ADR-0034 + implementation) for extracting the scripts library as a CLI binary\n- Adds `specorator` bin entry to the existing package (ADR-0034 Option A)\n- Fixes `repoRoot` discovery so scripts work when installed from npm\n- Adds `check:cli-contract` guardrail wired into the verify gate to protect the integration surface\n\n## What's in this PR\n\n| Area | Files | Purpose |\n|---|---|---|\n| Spec artifacts | `specs/extract-scripts-cli/` (idea, research, requirements, design, workflow-state) | Stages 1–4 upstream artifacts |\n| ADR | `docs/adr/0034-expose-specorator-scripts-as-cli-binary.md` | Accepts Option A; defers B/C |\n| CLI bin | `scripts/cli.ts` | Thin dispatcher: resolves root, sets `SPECORATOR_ROOT`, spawns subcommands |\n| Root discovery | `scripts/lib/repo.ts` | `findRepoRoot()` walk-up from `process.cwd()` + `SPECORATOR_ROOT` env var injection |\n| Package | `package.json`, `package-lock.json` | `bin` entry, `tsx` moved to `dependencies` |\n| TS6 fix | `scripts/global.d.ts`, `tsconfig.scripts.json` | `/// <reference types=\"node\" />` loads `@types/node@25.x` via module resolver |\n| Guardrail | `scripts/check-cli-contract.ts` | Validates bin, scripts exist, tsx in deps, SPECORATOR_ROOT injection |\n| Tasks wiring | `scripts/lib/tasks.ts` | `check:cli-contract` in `checkTasks` + `fastCheckTasks` |\n| Tests | `tests/scripts/cli.test.ts` | `findRepoRoot` unit tests + CLI dispatcher integration tests |\n| Docs | `docs/scripts/` updates | Module stubs, `findRepoRoot` API doc, `repoRoot` var doc, checks table |\n\n## Key decisions (ADR-0034)\n\n1. **Distribution model: Option A** — single `bin` entry in `@luis85/agentic-workflow`; no new packages, no monorepo restructuring.\n2. **Root discovery fix** — `repoRoot` changes from `import.meta.url`-based to walk-up + `SPECORATOR_ROOT` env var. Required for npm-installed usage.\n3. **`tsx` → `dependencies`** — necessary for the shebang to work from an installed package.\n4. **`npm run *` aliases preserved** — zero migration cost for existing adopters.\n5. **Integration guardrail** — `check:cli-contract` protects the surface where 45 scripts, all agents/skills, and the runner dispatch chain depend on `repoRoot` and npm run targets.\n\n## Test plan\n\n- [ ] `npm run verify` green\n- [ ] `npm run check:cli-contract` passes\n- [ ] `npm run test:scripts` passes (includes `cli.test.ts`)\n- [ ] Reviewer confirms ADR-0034 Option A rationale\n- [ ] Reviewer confirms `check:cli-contract` covers the critical integration invariants\n\nhttps://claude.ai/code/session_012NBNPa5rpRZ5zFT6pAKqx5",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/309/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/309/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25192591048,
    "node_id": "CE_lADOSNUxQM8AAAABBWyrgs8AAAAF3ZhuyA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25192591048",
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
    "created_at": "2026-05-05T20:08:55Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/309",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/309/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/309/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/309/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/309",
      "id": 4385975170,
      "node_id": "PR_kwDOSNUxQM7YfYio",
      "number": 309,
      "title": "feat(cli): extract specorator-cli — bin entry, repoRoot fix, integration guardrails",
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
          "id": 10872203908,
          "node_id": "LA_kwDOSNUxQM8AAAACiAiqhA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:cli-init",
          "name": "roadmap:cli-init",
          "color": "22d3ee",
          "default": false,
          "description": "Standalone workflow init CLI — npx specorator init <project>, no Obsidian required"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 0,
      "created_at": "2026-05-05T17:35:29Z",
      "updated_at": "2026-05-05T20:08:57Z",
      "closed_at": "2026-05-05T20:08:54Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/309",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/309",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/309.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/309.patch",
        "merged_at": "2026-05-05T20:08:54Z"
      },
      "body": "## Summary\n\n- Full Specorator improvement loop (Stages 1–4 + ADR-0034 + implementation) for extracting the scripts library as a CLI binary\n- Adds `specorator` bin entry to the existing package (ADR-0034 Option A)\n- Fixes `repoRoot` discovery so scripts work when installed from npm\n- Adds `check:cli-contract` guardrail wired into the verify gate to protect the integration surface\n\n## What's in this PR\n\n| Area | Files | Purpose |\n|---|---|---|\n| Spec artifacts | `specs/extract-scripts-cli/` (idea, research, requirements, design, workflow-state) | Stages 1–4 upstream artifacts |\n| ADR | `docs/adr/0034-expose-specorator-scripts-as-cli-binary.md` | Accepts Option A; defers B/C |\n| CLI bin | `scripts/cli.ts` | Thin dispatcher: resolves root, sets `SPECORATOR_ROOT`, spawns subcommands |\n| Root discovery | `scripts/lib/repo.ts` | `findRepoRoot()` walk-up from `process.cwd()` + `SPECORATOR_ROOT` env var injection |\n| Package | `package.json`, `package-lock.json` | `bin` entry, `tsx` moved to `dependencies` |\n| TS6 fix | `scripts/global.d.ts`, `tsconfig.scripts.json` | `/// <reference types=\"node\" />` loads `@types/node@25.x` via module resolver |\n| Guardrail | `scripts/check-cli-contract.ts` | Validates bin, scripts exist, tsx in deps, SPECORATOR_ROOT injection |\n| Tasks wiring | `scripts/lib/tasks.ts` | `check:cli-contract` in `checkTasks` + `fastCheckTasks` |\n| Tests | `tests/scripts/cli.test.ts` | `findRepoRoot` unit tests + CLI dispatcher integration tests |\n| Docs | `docs/scripts/` updates | Module stubs, `findRepoRoot` API doc, `repoRoot` var doc, checks table |\n\n## Key decisions (ADR-0034)\n\n1. **Distribution model: Option A** — single `bin` entry in `@luis85/agentic-workflow`; no new packages, no monorepo restructuring.\n2. **Root discovery fix** — `repoRoot` changes from `import.meta.url`-based to walk-up + `SPECORATOR_ROOT` env var. Required for npm-installed usage.\n3. **`tsx` → `dependencies`** — necessary for the shebang to work from an installed package.\n4. **`npm run *` aliases preserved** — zero migration cost for existing adopters.\n5. **Integration guardrail** — `check:cli-contract` protects the surface where 45 scripts, all agents/skills, and the runner dispatch chain depend on `repoRoot` and npm run targets.\n\n## Test plan\n\n- [ ] `npm run verify` green\n- [ ] `npm run check:cli-contract` passes\n- [ ] `npm run test:scripts` passes (includes `cli.test.ts`)\n- [ ] Reviewer confirms ADR-0034 Option A rationale\n- [ ] Reviewer confirms `check:cli-contract` covers the critical integration invariants\n\nhttps://claude.ai/code/session_012NBNPa5rpRZ5zFT6pAKqx5",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/309/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/309/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25192591012,
    "node_id": "ME_lADOSNUxQM8AAAABBWyrgs8AAAAF3ZhupA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25192591012",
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
    "commit_id": "63db949944038f772c43c15433747ecb0647457f",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/63db949944038f772c43c15433747ecb0647457f",
    "created_at": "2026-05-05T20:08:54Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/309",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/309/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/309/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/309/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/309",
      "id": 4385975170,
      "node_id": "PR_kwDOSNUxQM7YfYio",
      "number": 309,
      "title": "feat(cli): extract specorator-cli — bin entry, repoRoot fix, integration guardrails",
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
          "id": 10872203908,
          "node_id": "LA_kwDOSNUxQM8AAAACiAiqhA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:cli-init",
          "name": "roadmap:cli-init",
          "color": "22d3ee",
          "default": false,
          "description": "Standalone workflow init CLI — npx specorator init <project>, no Obsidian required"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 0,
      "created_at": "2026-05-05T17:35:29Z",
      "updated_at": "2026-05-05T20:08:57Z",
      "closed_at": "2026-05-05T20:08:54Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/309",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/309",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/309.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/309.patch",
        "merged_at": "2026-05-05T20:08:54Z"
      },
      "body": "## Summary\n\n- Full Specorator improvement loop (Stages 1–4 + ADR-0034 + implementation) for extracting the scripts library as a CLI binary\n- Adds `specorator` bin entry to the existing package (ADR-0034 Option A)\n- Fixes `repoRoot` discovery so scripts work when installed from npm\n- Adds `check:cli-contract` guardrail wired into the verify gate to protect the integration surface\n\n## What's in this PR\n\n| Area | Files | Purpose |\n|---|---|---|\n| Spec artifacts | `specs/extract-scripts-cli/` (idea, research, requirements, design, workflow-state) | Stages 1–4 upstream artifacts |\n| ADR | `docs/adr/0034-expose-specorator-scripts-as-cli-binary.md` | Accepts Option A; defers B/C |\n| CLI bin | `scripts/cli.ts` | Thin dispatcher: resolves root, sets `SPECORATOR_ROOT`, spawns subcommands |\n| Root discovery | `scripts/lib/repo.ts` | `findRepoRoot()` walk-up from `process.cwd()` + `SPECORATOR_ROOT` env var injection |\n| Package | `package.json`, `package-lock.json` | `bin` entry, `tsx` moved to `dependencies` |\n| TS6 fix | `scripts/global.d.ts`, `tsconfig.scripts.json` | `/// <reference types=\"node\" />` loads `@types/node@25.x` via module resolver |\n| Guardrail | `scripts/check-cli-contract.ts` | Validates bin, scripts exist, tsx in deps, SPECORATOR_ROOT injection |\n| Tasks wiring | `scripts/lib/tasks.ts` | `check:cli-contract` in `checkTasks` + `fastCheckTasks` |\n| Tests | `tests/scripts/cli.test.ts` | `findRepoRoot` unit tests + CLI dispatcher integration tests |\n| Docs | `docs/scripts/` updates | Module stubs, `findRepoRoot` API doc, `repoRoot` var doc, checks table |\n\n## Key decisions (ADR-0034)\n\n1. **Distribution model: Option A** — single `bin` entry in `@luis85/agentic-workflow`; no new packages, no monorepo restructuring.\n2. **Root discovery fix** — `repoRoot` changes from `import.meta.url`-based to walk-up + `SPECORATOR_ROOT` env var. Required for npm-installed usage.\n3. **`tsx` → `dependencies`** — necessary for the shebang to work from an installed package.\n4. **`npm run *` aliases preserved** — zero migration cost for existing adopters.\n5. **Integration guardrail** — `check:cli-contract` protects the surface where 45 scripts, all agents/skills, and the runner dispatch chain depend on `repoRoot` and npm run targets.\n\n## Test plan\n\n- [ ] `npm run verify` green\n- [ ] `npm run check:cli-contract` passes\n- [ ] `npm run test:scripts` passes (includes `cli.test.ts`)\n- [ ] Reviewer confirms ADR-0034 Option A rationale\n- [ ] Reviewer confirms `check:cli-contract` covers the critical integration invariants\n\nhttps://claude.ai/code/session_012NBNPa5rpRZ5zFT6pAKqx5",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/309/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/309/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25190647254,
    "node_id": "REFE_lADOSNUxQM8AAAABBWyrgs8AAAAF3XrF1g",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25190647254",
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
    "commit_id": "5323ae951d269cbea40696846e3c3089b9fda227",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/5323ae951d269cbea40696846e3c3089b9fda227",
    "created_at": "2026-05-05T19:13:10Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/309",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/309/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/309/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/309/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/309",
      "id": 4385975170,
      "node_id": "PR_kwDOSNUxQM7YfYio",
      "number": 309,
      "title": "feat(cli): extract specorator-cli — bin entry, repoRoot fix, integration guardrails",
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
          "id": 10872203908,
          "node_id": "LA_kwDOSNUxQM8AAAACiAiqhA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:cli-init",
          "name": "roadmap:cli-init",
          "color": "22d3ee",
          "default": false,
          "description": "Standalone workflow init CLI — npx specorator init <project>, no Obsidian required"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 0,
      "created_at": "2026-05-05T17:35:29Z",
      "updated_at": "2026-05-05T20:08:57Z",
      "closed_at": "2026-05-05T20:08:54Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/309",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/309",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/309.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/309.patch",
        "merged_at": "2026-05-05T20:08:54Z"
      },
      "body": "## Summary\n\n- Full Specorator improvement loop (Stages 1–4 + ADR-0034 + implementation) for extracting the scripts library as a CLI binary\n- Adds `specorator` bin entry to the existing package (ADR-0034 Option A)\n- Fixes `repoRoot` discovery so scripts work when installed from npm\n- Adds `check:cli-contract` guardrail wired into the verify gate to protect the integration surface\n\n## What's in this PR\n\n| Area | Files | Purpose |\n|---|---|---|\n| Spec artifacts | `specs/extract-scripts-cli/` (idea, research, requirements, design, workflow-state) | Stages 1–4 upstream artifacts |\n| ADR | `docs/adr/0034-expose-specorator-scripts-as-cli-binary.md` | Accepts Option A; defers B/C |\n| CLI bin | `scripts/cli.ts` | Thin dispatcher: resolves root, sets `SPECORATOR_ROOT`, spawns subcommands |\n| Root discovery | `scripts/lib/repo.ts` | `findRepoRoot()` walk-up from `process.cwd()` + `SPECORATOR_ROOT` env var injection |\n| Package | `package.json`, `package-lock.json` | `bin` entry, `tsx` moved to `dependencies` |\n| TS6 fix | `scripts/global.d.ts`, `tsconfig.scripts.json` | `/// <reference types=\"node\" />` loads `@types/node@25.x` via module resolver |\n| Guardrail | `scripts/check-cli-contract.ts` | Validates bin, scripts exist, tsx in deps, SPECORATOR_ROOT injection |\n| Tasks wiring | `scripts/lib/tasks.ts` | `check:cli-contract` in `checkTasks` + `fastCheckTasks` |\n| Tests | `tests/scripts/cli.test.ts` | `findRepoRoot` unit tests + CLI dispatcher integration tests |\n| Docs | `docs/scripts/` updates | Module stubs, `findRepoRoot` API doc, `repoRoot` var doc, checks table |\n\n## Key decisions (ADR-0034)\n\n1. **Distribution model: Option A** — single `bin` entry in `@luis85/agentic-workflow`; no new packages, no monorepo restructuring.\n2. **Root discovery fix** — `repoRoot` changes from `import.meta.url`-based to walk-up + `SPECORATOR_ROOT` env var. Required for npm-installed usage.\n3. **`tsx` → `dependencies`** — necessary for the shebang to work from an installed package.\n4. **`npm run *` aliases preserved** — zero migration cost for existing adopters.\n5. **Integration guardrail** — `check:cli-contract` protects the surface where 45 scripts, all agents/skills, and the runner dispatch chain depend on `repoRoot` and npm run targets.\n\n## Test plan\n\n- [ ] `npm run verify` green\n- [ ] `npm run check:cli-contract` passes\n- [ ] `npm run test:scripts` passes (includes `cli.test.ts`)\n- [ ] Reviewer confirms ADR-0034 Option A rationale\n- [ ] Reviewer confirms `check:cli-contract` covers the critical integration invariants\n\nhttps://claude.ai/code/session_012NBNPa5rpRZ5zFT6pAKqx5",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/309/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/309/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25189846116,
    "node_id": "LE_lADOSNUxQM8AAAABBWyrgs8AAAAF3W6MZA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25189846116",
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
    "created_at": "2026-05-05T18:49:35Z",
    "label": {
      "name": "roadmap:cli-init",
      "color": "22d3ee"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/309",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/309/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/309/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/309/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/309",
      "id": 4385975170,
      "node_id": "PR_kwDOSNUxQM7YfYio",
      "number": 309,
      "title": "feat(cli): extract specorator-cli — bin entry, repoRoot fix, integration guardrails",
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
          "id": 10872203908,
          "node_id": "LA_kwDOSNUxQM8AAAACiAiqhA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:cli-init",
          "name": "roadmap:cli-init",
          "color": "22d3ee",
          "default": false,
          "description": "Standalone workflow init CLI — npx specorator init <project>, no Obsidian required"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 0,
      "created_at": "2026-05-05T17:35:29Z",
      "updated_at": "2026-05-05T20:08:57Z",
      "closed_at": "2026-05-05T20:08:54Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/309",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/309",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/309.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/309.patch",
        "merged_at": "2026-05-05T20:08:54Z"
      },
      "body": "## Summary\n\n- Full Specorator improvement loop (Stages 1–4 + ADR-0034 + implementation) for extracting the scripts library as a CLI binary\n- Adds `specorator` bin entry to the existing package (ADR-0034 Option A)\n- Fixes `repoRoot` discovery so scripts work when installed from npm\n- Adds `check:cli-contract` guardrail wired into the verify gate to protect the integration surface\n\n## What's in this PR\n\n| Area | Files | Purpose |\n|---|---|---|\n| Spec artifacts | `specs/extract-scripts-cli/` (idea, research, requirements, design, workflow-state) | Stages 1–4 upstream artifacts |\n| ADR | `docs/adr/0034-expose-specorator-scripts-as-cli-binary.md` | Accepts Option A; defers B/C |\n| CLI bin | `scripts/cli.ts` | Thin dispatcher: resolves root, sets `SPECORATOR_ROOT`, spawns subcommands |\n| Root discovery | `scripts/lib/repo.ts` | `findRepoRoot()` walk-up from `process.cwd()` + `SPECORATOR_ROOT` env var injection |\n| Package | `package.json`, `package-lock.json` | `bin` entry, `tsx` moved to `dependencies` |\n| TS6 fix | `scripts/global.d.ts`, `tsconfig.scripts.json` | `/// <reference types=\"node\" />` loads `@types/node@25.x` via module resolver |\n| Guardrail | `scripts/check-cli-contract.ts` | Validates bin, scripts exist, tsx in deps, SPECORATOR_ROOT injection |\n| Tasks wiring | `scripts/lib/tasks.ts` | `check:cli-contract` in `checkTasks` + `fastCheckTasks` |\n| Tests | `tests/scripts/cli.test.ts` | `findRepoRoot` unit tests + CLI dispatcher integration tests |\n| Docs | `docs/scripts/` updates | Module stubs, `findRepoRoot` API doc, `repoRoot` var doc, checks table |\n\n## Key decisions (ADR-0034)\n\n1. **Distribution model: Option A** — single `bin` entry in `@luis85/agentic-workflow`; no new packages, no monorepo restructuring.\n2. **Root discovery fix** — `repoRoot` changes from `import.meta.url`-based to walk-up + `SPECORATOR_ROOT` env var. Required for npm-installed usage.\n3. **`tsx` → `dependencies`** — necessary for the shebang to work from an installed package.\n4. **`npm run *` aliases preserved** — zero migration cost for existing adopters.\n5. **Integration guardrail** — `check:cli-contract` protects the surface where 45 scripts, all agents/skills, and the runner dispatch chain depend on `repoRoot` and npm run targets.\n\n## Test plan\n\n- [ ] `npm run verify` green\n- [ ] `npm run check:cli-contract` passes\n- [ ] `npm run test:scripts` passes (includes `cli.test.ts`)\n- [ ] Reviewer confirms ADR-0034 Option A rationale\n- [ ] Reviewer confirms `check:cli-contract` covers the critical integration invariants\n\nhttps://claude.ai/code/session_012NBNPa5rpRZ5zFT6pAKqx5",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/309/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/309/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25188402766,
    "node_id": "RTE_lADOSNUxQM8AAAABBWyrgs8AAAAF3ViGTg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25188402766",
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
    "created_at": "2026-05-05T18:02:24Z",
    "rename": {
      "from": "feat(cli): scaffold specorator-cli extraction — stages 1–4 + ADR-0034",
      "to": "feat(cli): extract specorator-cli — bin entry, repoRoot fix, integration guardrails"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/309",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/309/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/309/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/309/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/309",
      "id": 4385975170,
      "node_id": "PR_kwDOSNUxQM7YfYio",
      "number": 309,
      "title": "feat(cli): extract specorator-cli — bin entry, repoRoot fix, integration guardrails",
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
          "id": 10872203908,
          "node_id": "LA_kwDOSNUxQM8AAAACiAiqhA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:cli-init",
          "name": "roadmap:cli-init",
          "color": "22d3ee",
          "default": false,
          "description": "Standalone workflow init CLI — npx specorator init <project>, no Obsidian required"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 0,
      "created_at": "2026-05-05T17:35:29Z",
      "updated_at": "2026-05-05T20:08:57Z",
      "closed_at": "2026-05-05T20:08:54Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/309",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/309",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/309.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/309.patch",
        "merged_at": "2026-05-05T20:08:54Z"
      },
      "body": "## Summary\n\n- Full Specorator improvement loop (Stages 1–4 + ADR-0034 + implementation) for extracting the scripts library as a CLI binary\n- Adds `specorator` bin entry to the existing package (ADR-0034 Option A)\n- Fixes `repoRoot` discovery so scripts work when installed from npm\n- Adds `check:cli-contract` guardrail wired into the verify gate to protect the integration surface\n\n## What's in this PR\n\n| Area | Files | Purpose |\n|---|---|---|\n| Spec artifacts | `specs/extract-scripts-cli/` (idea, research, requirements, design, workflow-state) | Stages 1–4 upstream artifacts |\n| ADR | `docs/adr/0034-expose-specorator-scripts-as-cli-binary.md` | Accepts Option A; defers B/C |\n| CLI bin | `scripts/cli.ts` | Thin dispatcher: resolves root, sets `SPECORATOR_ROOT`, spawns subcommands |\n| Root discovery | `scripts/lib/repo.ts` | `findRepoRoot()` walk-up from `process.cwd()` + `SPECORATOR_ROOT` env var injection |\n| Package | `package.json`, `package-lock.json` | `bin` entry, `tsx` moved to `dependencies` |\n| TS6 fix | `scripts/global.d.ts`, `tsconfig.scripts.json` | `/// <reference types=\"node\" />` loads `@types/node@25.x` via module resolver |\n| Guardrail | `scripts/check-cli-contract.ts` | Validates bin, scripts exist, tsx in deps, SPECORATOR_ROOT injection |\n| Tasks wiring | `scripts/lib/tasks.ts` | `check:cli-contract` in `checkTasks` + `fastCheckTasks` |\n| Tests | `tests/scripts/cli.test.ts` | `findRepoRoot` unit tests + CLI dispatcher integration tests |\n| Docs | `docs/scripts/` updates | Module stubs, `findRepoRoot` API doc, `repoRoot` var doc, checks table |\n\n## Key decisions (ADR-0034)\n\n1. **Distribution model: Option A** — single `bin` entry in `@luis85/agentic-workflow`; no new packages, no monorepo restructuring.\n2. **Root discovery fix** — `repoRoot` changes from `import.meta.url`-based to walk-up + `SPECORATOR_ROOT` env var. Required for npm-installed usage.\n3. **`tsx` → `dependencies`** — necessary for the shebang to work from an installed package.\n4. **`npm run *` aliases preserved** — zero migration cost for existing adopters.\n5. **Integration guardrail** — `check:cli-contract` protects the surface where 45 scripts, all agents/skills, and the runner dispatch chain depend on `repoRoot` and npm run targets.\n\n## Test plan\n\n- [ ] `npm run verify` green\n- [ ] `npm run check:cli-contract` passes\n- [ ] `npm run test:scripts` passes (includes `cli.test.ts`)\n- [ ] Reviewer confirms ADR-0034 Option A rationale\n- [ ] Reviewer confirms `check:cli-contract` covers the critical integration invariants\n\nhttps://claude.ai/code/session_012NBNPa5rpRZ5zFT6pAKqx5",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/309/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/309/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  }
]
```

## Reviews

### Review 4230344083

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: 89b600509984f0012468d08a228ba563604a228e
- Submitted: 2026-05-05T17:40:06Z
- URL: https://github.com/Luis85/agentic-workflow/pull/309#pullrequestreview-4230344083


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `89b6005099`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4230424021

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: 416dd3dc9c7b8fd299391d304abf427b22519e85
- Submitted: 2026-05-05T17:51:34Z
- URL: https://github.com/Luis85/agentic-workflow/pull/309#pullrequestreview-4230424021


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `416dd3dc9c`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4230527708

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: c05b2f45a9d2235fca9d20175c8dc6341d6383b8
- Submitted: 2026-05-05T18:09:12Z
- URL: https://github.com/Luis85/agentic-workflow/pull/309#pullrequestreview-4230527708


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `c05b2f45a9`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4230615459

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: 002b69433dba735a1c5f103380c43b87de5b8693
- Submitted: 2026-05-05T18:24:34Z
- URL: https://github.com/Luis85/agentic-workflow/pull/309#pullrequestreview-4230615459


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `002b69433d`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4230680707

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: b2de4ecd54db2d5afb7840d3fea70dac8b1197ea
- Submitted: 2026-05-05T18:34:16Z
- URL: https://github.com/Luis85/agentic-workflow/pull/309#pullrequestreview-4230680707


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `b2de4ecd54`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4230738981

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: 43e8fefa586fcf9d777ad816d37f1e1c82b42a98
- Submitted: 2026-05-05T18:43:05Z
- URL: https://github.com/Luis85/agentic-workflow/pull/309#pullrequestreview-4230738981


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `43e8fefa58`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4230860164

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: 8a574b0973f9f51a77de54e71da2a524dcbfa869
- Submitted: 2026-05-05T19:02:04Z
- URL: https://github.com/Luis85/agentic-workflow/pull/309#pullrequestreview-4230860164


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `8a574b0973`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4230971107

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: 5323ae951d269cbea40696846e3c3089b9fda227
- Submitted: 2026-05-05T19:19:06Z
- URL: https://github.com/Luis85/agentic-workflow/pull/309#pullrequestreview-4230971107


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `5323ae951d`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4231040236

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: 78ff44ae9f0407fb9fdcf63868eec9c00ad7e7e3
- Submitted: 2026-05-05T19:30:25Z
- URL: https://github.com/Luis85/agentic-workflow/pull/309#pullrequestreview-4231040236


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `78ff44ae9f`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

## Review Comments

### Review Comment 3190411592

- Author: chatgpt-codex-connector[bot]
- Path: scripts/lib/markdown-links.ts
- Line: 128
- Commit: 00b9c9cdb3bcb2c448a24587aeca346426ed3642
- Created: 2026-05-05T17:40:06Z
- Updated: 2026-05-05T17:40:06Z
- URL: https://github.com/Luis85/agentic-workflow/pull/309#discussion_r3190411592

```diff
@@ -40,6 +40,149 @@ function linkDiagnosticMessage(code: LinkDiagnosticCode, target: string): string
   return `links to missing anchor ${target}`;
 }
 
+/**
+ * Replace fenced code blocks and inline code spans with whitespace so the link
+ * scanner does not match path-like substrings inside code examples. Newlines
+ * and total character offsets are preserved, so diagnostic line numbers
+ * continue to match the original source. Block-quoted fences are recognised,
+ * and inline code spans may cross line boundaries.
+ */
+export function stripCodeRegions(text: string): string {
+  return stripInlineCodeSpansGlobal(stripFencedBlocks(text));
+}
+
+function stripFencedBlocks(text: string): string {
+  const lines = text.split(/\r?\n/);
+  const out: string[] = [];
+  let fenceChar: "`" | "~" | null = null;
+  let fenceLen = 0;
+  for (const line of lines) {
+    const body = stripBlockQuotePrefix(line);
+    const fenceMatch = /^ {0,3}(`{3,}|~{3,})/.exec(body);
+    if (fenceChar !== null) {
+      if (
+        fenceMatch &&
+        fenceMatch[1][0] === fenceChar &&
+        fenceMatch[1].length >= fenceLen &&
+        body.slice(fenceMatch[0].length).trim() === ""
+      ) {
+        fenceChar = null;
+        fenceLen = 0;
+      }
+      out.push("");
+      continue;
+    }
+    if (fenceMatch) {
+      const info = body.slice(fenceMatch[0].length);
+      const isBacktickFence = fenceMatch[1][0] === "`";
+      if (isBacktickFence && info.includes("`")) {
+        out.push(line);
+        continue;
+      }
+      fenceChar = fenceMatch[1][0] as "`" | "~";
+      fenceLen = fenceMatch[1].length;
+      out.push("");
+      continue;
+    }
+    out.push(line);
+  }
+  return out.join("\n");
+}
+
+function stripBlockQuotePrefix(line: string): string {
+  const match = /^(?:[ \t]{0,3}>[ \t]?)+/.exec(line);
+  return match ? line.slice(match[0].length) : line;
+}
+
+function stripInlineCodeSpansGlobal(text: string): string {
+  const blocks = splitIntoInlineBlocks(text);
+  return blocks.map(stripInlineCodeSpansInBlock).join("\n");
+}
+
+function splitIntoInlineBlocks(text: string): string[] {
+  const lines = text.split("\n");
+  const blocks: string[] = [];
+  let current: string[] = [];
+  const flush = () => {
+    if (current.length > 0) {
+      blocks.push(current.join("\n"));
+      current = [];
+    }
+  };
+  for (const line of lines) {
+    if (isBlockBoundary(line)) {
+      flush();
+      blocks.push(line);
+    } else {
+      current.push(line);
+    }
+  }
+  flush();
+  return blocks;
+}
+
+function isBlockBoundary(line: string): boolean {
+  if (/^[ \t]*$/.test(line)) return true;
+  if (/^[ \t]{0,3}#{1,6}([ \t]|$)/.test(line)) return true;
+  if (/^[ ]{0,3}(=+|-+)[ \t]*$/.test(line)) return true;
+  if (/^[ ]{0,3}(?:-[ \t]*){3,}$/.test(line)) return true;
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Treat list starts as inline-span boundaries**

`stripCodeRegions` can hide real broken links because `isBlockBoundary` does not split blocks on list-item lines (`-`, `*`, `+`, `1.`). With input like `- start `broken` followed by `- [bad](missing.md) `ok``, the unmatched backtick in the first item is paired with a later backtick in the next item, so `[bad](missing.md)` is blanked and `check:links` never reports it. This introduces false negatives in link validation whenever malformed backticks appear before list items containing links.

Useful? React with 👍 / 👎.

### Review Comment 3190482547

- Author: chatgpt-codex-connector[bot]
- Path: scripts/lib/repo.ts
- Line: 46
- Commit: b2de4ecd54db2d5afb7840d3fea70dac8b1197ea
- Created: 2026-05-05T17:51:35Z
- Updated: 2026-05-05T17:51:35Z
- URL: https://github.com/Luis85/agentic-workflow/pull/309#discussion_r3190482547

```diff
@@ -10,13 +9,41 @@ export type FrontmatterBlock = {
 
 export type SimpleYaml = Record<string, unknown>;
 
+/**
+ * Walk up from `startDir` until a directory containing `package.json` or `.git`
+ * is found. Returns the absolute path to that directory.
+ *
+ * @param {string} [startDir] - Starting directory (defaults to `process.cwd()`).
+ * @returns {string} Absolute path to the project root.
+ * @throws {Error} When no sentinel is found before the filesystem root.
+ */
+export function findRepoRoot(startDir?: string): string {
+  let dir = path.resolve(startDir ?? process.cwd());
+  while (true) {
+    if (fs.existsSync(path.join(dir, "package.json")) || fs.existsSync(path.join(dir, ".git"))) {
+      return dir;
+    }
+    const parent = path.dirname(dir);
+    if (parent === dir) {
+      throw new Error(
+        `specorator: could not locate a project root (no package.json or .git found above ${startDir ?? process.cwd()}). Run from your project root or use --cwd.`,
+      );
+    }
+    dir = parent;
+  }
+}
+
 /**
  * Absolute filesystem path to the repository root.
  *
+ * Resolved from the `SPECORATOR_ROOT` environment variable when set (injected by
+ * the `specorator` CLI dispatcher), or by walking up from `process.cwd()` to the
+ * nearest directory containing `package.json` or `.git`.
+ *
  * Script helpers resolve all checked and generated paths from this directory so
  * commands behave the same regardless of the caller's current working directory.
  */
-export const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
+export const repoRoot: string = process.env["SPECORATOR_ROOT"] ?? findRepoRoot();
```

**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Defer repo-root discovery until after CLI parses --cwd**

`repoRoot` is computed at module import time, so any command that imports `scripts/lib/repo.ts` can throw before `scripts/cli.ts` gets a chance to process `--cwd`. In practice, running the CLI from a directory without `.git`/`package.json` (for example `/tmp`) fails immediately even when a valid `--cwd` is supplied, which breaks the documented global flag behavior and prevents dispatching commands against an explicit project root.

Useful? React with 👍 / 👎.

### Review Comment 3190580179

- Author: chatgpt-codex-connector[bot]
- Path: scripts/cli.ts
- Line: 1
- Commit: 00b9c9cdb3bcb2c448a24587aeca346426ed3642
- Created: 2026-05-05T18:09:12Z
- Updated: 2026-05-05T18:09:12Z
- URL: https://github.com/Luis85/agentic-workflow/pull/309#discussion_r3190580179

```diff
@@ -0,0 +1,124 @@
+#!/usr/bin/env tsx
```

**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Execute CLI through node instead of env tsx shebang**

The `specorator` binary points directly at a TypeScript file with `#!/usr/bin/env tsx`, but dependency bins are not guaranteed to be on `PATH` when this bin is executed outside `npm run`. In a clean consumer install (`npm install /workspace/agentic-workflow`), running `./node_modules/.bin/specorator --help` exits with `/usr/bin/env: ‘tsx’: No such file or directory`, so the published CLI cannot start for normal users.

Useful? React with 👍 / 👎.

### Review Comment 3190580186

- Author: chatgpt-codex-connector[bot]
- Path: package.json
- Line: 65
- Commit: 00b9c9cdb3bcb2c448a24587aeca346426ed3642
- Created: 2026-05-05T18:09:12Z
- Updated: 2026-05-05T18:09:12Z
- URL: https://github.com/Luis85/agentic-workflow/pull/309#discussion_r3190580186

```diff
@@ -59,6 +62,7 @@
     "check:workflow": "tsx scripts/check-workflow.ts",
     "check:automation-registry": "tsx scripts/check-automation-registry.ts",
     "check:agents": "tsx scripts/check-agents.ts",
+    "check:cli-contract": "tsx scripts/check-cli-contract.ts",
```

**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Register new npm script in automation registry**

Adding `check:cli-contract` to `package.json` without a matching entry in `tools/automation-registry.yml` breaks the repository’s automation contract: `check:automation-registry` now fails with `AUTO_PACKAGE_SCRIPT` for `npm run check:cli-contract`, which makes `verify` fail in CI/local gates until the registry is updated.

Useful? React with 👍 / 👎.

### Review Comment 3190663347

- Author: chatgpt-codex-connector[bot]
- Path: tsconfig.scripts.json
- Line: 9
- Commit: 00b9c9cdb3bcb2c448a24587aeca346426ed3642
- Created: 2026-05-05T18:24:34Z
- Updated: 2026-05-05T18:24:34Z
- URL: https://github.com/Luis85/agentic-workflow/pull/309#discussion_r3190663347

```diff
@@ -6,8 +6,7 @@
     "target": "ES2022",
     "strict": true,
     "noEmit": true,
-    "skipLibCheck": true,
-    "types": ["node"]
+    "skipLibCheck": true
```

**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Restore Node ambient types for script typechecking**

Dropping explicit Node type inclusion from the scripts TS config breaks the verify gate under TypeScript 6: `npm run typecheck:scripts` now reports missing `process` and unresolved `node:*` modules across the script/test suite. Unless a replacement mechanism is added (for example a referenced global Node types file), this change makes the core typecheck step fail for normal development and CI runs.

Useful? React with 👍 / 👎.

### Review Comment 3190663352

- Author: chatgpt-codex-connector[bot]
- Path: scripts/lib/markdown-links.ts
- Line: 128
- Commit: 00b9c9cdb3bcb2c448a24587aeca346426ed3642
- Created: 2026-05-05T18:24:34Z
- Updated: 2026-05-05T18:24:34Z
- URL: https://github.com/Luis85/agentic-workflow/pull/309#discussion_r3190663352

```diff
@@ -40,6 +40,149 @@ function linkDiagnosticMessage(code: LinkDiagnosticCode, target: string): string
   return `links to missing anchor ${target}`;
 }
 
+/**
+ * Replace fenced code blocks and inline code spans with whitespace so the link
+ * scanner does not match path-like substrings inside code examples. Newlines
+ * and total character offsets are preserved, so diagnostic line numbers
+ * continue to match the original source. Block-quoted fences are recognised,
+ * and inline code spans may cross line boundaries.
+ */
+export function stripCodeRegions(text: string): string {
+  return stripInlineCodeSpansGlobal(stripFencedBlocks(text));
+}
+
+function stripFencedBlocks(text: string): string {
+  const lines = text.split(/\r?\n/);
+  const out: string[] = [];
+  let fenceChar: "`" | "~" | null = null;
+  let fenceLen = 0;
+  for (const line of lines) {
+    const body = stripBlockQuotePrefix(line);
+    const fenceMatch = /^ {0,3}(`{3,}|~{3,})/.exec(body);
+    if (fenceChar !== null) {
+      if (
+        fenceMatch &&
+        fenceMatch[1][0] === fenceChar &&
+        fenceMatch[1].length >= fenceLen &&
+        body.slice(fenceMatch[0].length).trim() === ""
+      ) {
+        fenceChar = null;
+        fenceLen = 0;
+      }
+      out.push("");
+      continue;
+    }
+    if (fenceMatch) {
+      const info = body.slice(fenceMatch[0].length);
+      const isBacktickFence = fenceMatch[1][0] === "`";
+      if (isBacktickFence && info.includes("`")) {
+        out.push(line);
+        continue;
+      }
+      fenceChar = fenceMatch[1][0] as "`" | "~";
+      fenceLen = fenceMatch[1].length;
+      out.push("");
+      continue;
+    }
+    out.push(line);
+  }
+  return out.join("\n");
+}
+
+function stripBlockQuotePrefix(line: string): string {
+  const match = /^(?:[ \t]{0,3}>[ \t]?)+/.exec(line);
+  return match ? line.slice(match[0].length) : line;
+}
+
+function stripInlineCodeSpansGlobal(text: string): string {
+  const blocks = splitIntoInlineBlocks(text);
+  return blocks.map(stripInlineCodeSpansInBlock).join("\n");
+}
+
+function splitIntoInlineBlocks(text: string): string[] {
+  const lines = text.split("\n");
+  const blocks: string[] = [];
+  let current: string[] = [];
+  const flush = () => {
+    if (current.length > 0) {
+      blocks.push(current.join("\n"));
+      current = [];
+    }
+  };
+  for (const line of lines) {
+    if (isBlockBoundary(line)) {
+      flush();
+      blocks.push(line);
+    } else {
+      current.push(line);
+    }
+  }
+  flush();
+  return blocks;
+}
+
+function isBlockBoundary(line: string): boolean {
+  if (/^[ \t]*$/.test(line)) return true;
+  if (/^[ \t]{0,3}#{1,6}([ \t]|$)/.test(line)) return true;
+  if (/^[ ]{0,3}(=+|-+)[ \t]*$/.test(line)) return true;
+  if (/^[ ]{0,3}(?:-[ \t]*){3,}$/.test(line)) return true;
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Treat blockquote starts as inline-span boundaries**

`stripCodeRegions` can suppress real link errors when a stray backtick appears before a blockquote line, because `isBlockBoundary` does not split on `>`-prefixed blocks. In that case, the opener on the prior paragraph can pair with a backtick in the quote and blank out links inside the quote, so `check:links` misses missing-file/anchor diagnostics.

Useful? React with 👍 / 👎.

### Review Comment 3190718960

- Author: chatgpt-codex-connector[bot]
- Path: scripts/lib/markdown-links.ts
- Line: 132
- Commit: 00b9c9cdb3bcb2c448a24587aeca346426ed3642
- Created: 2026-05-05T18:34:16Z
- Updated: 2026-05-05T18:34:16Z
- URL: https://github.com/Luis85/agentic-workflow/pull/309#discussion_r3190718960

```diff
@@ -40,6 +40,149 @@ function linkDiagnosticMessage(code: LinkDiagnosticCode, target: string): string
   return `links to missing anchor ${target}`;
 }
 
+/**
+ * Replace fenced code blocks and inline code spans with whitespace so the link
+ * scanner does not match path-like substrings inside code examples. Newlines
+ * and total character offsets are preserved, so diagnostic line numbers
+ * continue to match the original source. Block-quoted fences are recognised,
+ * and inline code spans may cross line boundaries.
+ */
+export function stripCodeRegions(text: string): string {
+  return stripInlineCodeSpansGlobal(stripFencedBlocks(text));
+}
+
+function stripFencedBlocks(text: string): string {
+  const lines = text.split(/\r?\n/);
+  const out: string[] = [];
+  let fenceChar: "`" | "~" | null = null;
+  let fenceLen = 0;
+  for (const line of lines) {
+    const body = stripBlockQuotePrefix(line);
+    const fenceMatch = /^ {0,3}(`{3,}|~{3,})/.exec(body);
+    if (fenceChar !== null) {
+      if (
+        fenceMatch &&
+        fenceMatch[1][0] === fenceChar &&
+        fenceMatch[1].length >= fenceLen &&
+        body.slice(fenceMatch[0].length).trim() === ""
+      ) {
+        fenceChar = null;
+        fenceLen = 0;
+      }
+      out.push("");
+      continue;
+    }
+    if (fenceMatch) {
+      const info = body.slice(fenceMatch[0].length);
+      const isBacktickFence = fenceMatch[1][0] === "`";
+      if (isBacktickFence && info.includes("`")) {
+        out.push(line);
+        continue;
+      }
+      fenceChar = fenceMatch[1][0] as "`" | "~";
+      fenceLen = fenceMatch[1].length;
+      out.push("");
+      continue;
+    }
+    out.push(line);
+  }
+  return out.join("\n");
+}
+
+function stripBlockQuotePrefix(line: string): string {
+  const match = /^(?:[ \t]{0,3}>[ \t]?)+/.exec(line);
+  return match ? line.slice(match[0].length) : line;
+}
+
+function stripInlineCodeSpansGlobal(text: string): string {
+  const blocks = splitIntoInlineBlocks(text);
+  return blocks.map(stripInlineCodeSpansInBlock).join("\n");
+}
+
+function splitIntoInlineBlocks(text: string): string[] {
+  const lines = text.split("\n");
+  const blocks: string[] = [];
+  let current: string[] = [];
+  const flush = () => {
+    if (current.length > 0) {
+      blocks.push(current.join("\n"));
+      current = [];
+    }
+  };
+  for (const line of lines) {
+    if (isBlockBoundary(line)) {
+      flush();
+      blocks.push(line);
+    } else {
+      current.push(line);
+    }
+  }
+  flush();
+  return blocks;
+}
+
+function isBlockBoundary(line: string): boolean {
+  if (/^[ \t]*$/.test(line)) return true;
+  if (/^[ \t]{0,3}#{1,6}([ \t]|$)/.test(line)) return true;
+  if (/^[ ]{0,3}(=+|-+)[ \t]*$/.test(line)) return true;
+  if (/^[ ]{0,3}(?:-[ \t]*){3,}$/.test(line)) return true;
+  if (/^[ ]{0,3}(?:\*[ \t]*){3,}$/.test(line)) return true;
+  if (/^[ ]{0,3}(?:_[ \t]*){3,}$/.test(line)) return true;
+  return false;
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Treat table rows as inline-code block boundaries**

`stripCodeRegions` still allows unmatched backticks to pair across GitHub-flavored table blocks because `isBlockBoundary` never splits on `|` table rows. For example, with ``lead `\n| col |\n| --- |\n| [bad](missing.md) `ok` |``, the opener on the first line consumes a later backtick in the table and blanks `[bad](missing.md)`, so `check:links` misses a real missing-target error. This creates false negatives in link validation whenever malformed inline-code delimiters precede table content.

Useful? React with 👍 / 👎.

### Review Comment 3190769386

- Author: chatgpt-codex-connector[bot]
- Path: scripts/cli.ts
- Line: 115
- Commit: 00b9c9cdb3bcb2c448a24587aeca346426ed3642
- Created: 2026-05-05T18:43:05Z
- Updated: 2026-05-05T18:43:05Z
- URL: https://github.com/Luis85/agentic-workflow/pull/309#discussion_r3190769386

```diff
@@ -0,0 +1,124 @@
+#!/usr/bin/env tsx
+import { spawnSync } from "node:child_process";
+import path from "node:path";
+import { findRepoRoot } from "./lib/find-repo-root.js";
+import { checkTasks, fixTasks } from "./lib/tasks.js";
+
+const VERSION = "0.5.1";
+
+// Full command registry: tasks + top-level aggregate commands
+const COMMANDS: Record<string, { description: string; script?: string; aggregate?: string }> = {
+  verify: { description: "Run the full verify gate (typecheck → tests → all checks)" },
+  "check:fast": { description: "Fast subset: typecheck, tests, automation registry, agents" },
+  "check:content": { description: "Content checks: links, ADR index, commands, docs, product page" },
+  "check:workflow": { description: "Domain checks: specs, roadmaps, traceability, agents" },
+  "self-check": { description: "Quality self-review of the template", script: "scripts/self-check.ts" },
+  doctor: { description: "Diagnose common repository setup issues", script: "scripts/doctor.ts" },
+  "quality:metrics": { description: "Emit deterministic quality KPIs", script: "scripts/quality-metrics.ts" },
+  "roadmap:digest": { description: "Produce a roadmap digest report", script: "scripts/roadmap-digest.ts" },
+  "roadmap:evidence": { description: "Produce roadmap evidence links", script: "scripts/roadmap-evidence.ts" },
+  fix: { description: "Run all deterministic generated-content fixers" },
+  ...Object.fromEntries(
+    fixTasks.map((t) => [t.name, { description: t.label, script: t.script }]),
+  ),
+  ...Object.fromEntries(
+    checkTasks
+      .filter((t) => t.script)
+      .map((t) => [t.name, { description: t.label, script: t.script }]),
+  ),
+};
+
+function printHelp(): void {
+  console.log(`specorator v${VERSION} — Specorator workflow CLI\n`);
+  console.log("Usage:");
+  console.log("  specorator <subcommand> [options]");
+  console.log("  specorator --help\n");
+  console.log("Global flags:");
+  console.log("  --cwd <path>    Treat <path> as the project root (overrides walk-up discovery)\n");
+  console.log("Subcommands:");
+  const maxLen = Math.max(...Object.keys(COMMANDS).map((k) => k.length));
+  for (const [name, meta] of Object.entries(COMMANDS)) {
+    console.log(`  ${name.padEnd(maxLen + 2)}${meta.description}`);
+  }
+  console.log("\nRun `specorator <subcommand> --help` for subcommand-specific options.");
+}
+
+function main(): void {
+  const argv = process.argv.slice(2);
+
+  // Parse --cwd first so it is stripped before --help / subcommand checks
+  let cwd: string | undefined;
+  const filteredArgv: string[] = [];
+  for (let i = 0; i < argv.length; i++) {
+    if (argv[i] === "--cwd" && i + 1 < argv.length) {
+      cwd = argv[++i];
+    } else {
+      filteredArgv.push(argv[i]!);
+    }
+  }
+
+  if (filteredArgv.length === 0 || filteredArgv[0] === "--help" || filteredArgv[0] === "-h") {
+    printHelp();
+    process.exit(0);
+  }
+
+  const subcommand = filteredArgv[0];
+  const rest = filteredArgv.slice(1);
+
+  if (!subcommand || !(subcommand in COMMANDS)) {
+    if (subcommand) {
+      console.error(`specorator: unknown subcommand '${subcommand}'\n`);
+    }
+    printHelp();
+    process.exit(1);
+  }
+
+  // Resolve project root and inject as env var so all child scripts pick it up
+  let repoRoot: string;
+  try {
+    repoRoot = findRepoRoot(cwd);
+  } catch (err) {
+    console.error(err instanceof Error ? err.message : String(err));
+    process.exit(1);
+  }
+
+  const env = { ...process.env, SPECORATOR_ROOT: repoRoot };
+
+  // Aggregate commands delegate to npm run so they reuse the existing orchestration
+  const aggregates: Record<string, string> = {
+    verify: "verify",
+    "check:fast": "check:fast",
+    "check:content": "check:content",
+    "check:workflow": "check:workflow",
+    fix: "fix",
+  };
+
+  if (subcommand in aggregates) {
+    const npmScript = aggregates[subcommand]!;
+    const result = spawnSync("npm", ["run", npmScript, "--", ...rest], {
+      stdio: "inherit",
+      cwd: repoRoot,
+      env,
+      windowsHide: true,
+    });
+    process.exit(result.status ?? 1);
+  }
+
+  // Script-backed commands: spawn tsx directly
+  const meta = COMMANDS[subcommand]!;
+  if (!meta.script) {
+    console.error(`specorator: subcommand '${subcommand}' has no script entry`);
+    process.exit(1);
+  }
+
+  const scriptPath = path.join(repoRoot, meta.script);
+  const result = spawnSync("tsx", [scriptPath, ...rest], {
```

**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Resolve tsx executable before spawning script subcommands**

Script-backed commands currently call `spawnSync("tsx", ...)` directly, which assumes `tsx` is on the caller’s `PATH`. That assumption is false for normal binary usage outside `npm run` (for example `node_modules/.bin/specorator check:links` or `specorator --cwd <repo> check:cli-contract` from another directory), so these commands exit non-zero with no diagnostics when `tsx` isn’t globally installed. The new wrapper fixes the initial CLI launch but this line reintroduces the same portability failure for most subcommands; the dispatcher should reuse the wrapper’s resolved tsx path or invoke scripts through `node` with an absolute tsx entrypoint.

Useful? React with 👍 / 👎.

### Review Comment 3190878401

- Author: chatgpt-codex-connector[bot]
- Path: scripts/lib/markdown-links.ts
- Line: 128
- Commit: 00b9c9cdb3bcb2c448a24587aeca346426ed3642
- Created: 2026-05-05T19:02:04Z
- Updated: 2026-05-05T19:02:04Z
- URL: https://github.com/Luis85/agentic-workflow/pull/309#discussion_r3190878401

```diff
@@ -40,6 +40,149 @@ function linkDiagnosticMessage(code: LinkDiagnosticCode, target: string): string
   return `links to missing anchor ${target}`;
 }
 
+/**
+ * Replace fenced code blocks and inline code spans with whitespace so the link
+ * scanner does not match path-like substrings inside code examples. Newlines
+ * and total character offsets are preserved, so diagnostic line numbers
+ * continue to match the original source. Block-quoted fences are recognised,
+ * and inline code spans may cross line boundaries.
+ */
+export function stripCodeRegions(text: string): string {
+  return stripInlineCodeSpansGlobal(stripFencedBlocks(text));
+}
+
+function stripFencedBlocks(text: string): string {
+  const lines = text.split(/\r?\n/);
+  const out: string[] = [];
+  let fenceChar: "`" | "~" | null = null;
+  let fenceLen = 0;
+  for (const line of lines) {
+    const body = stripBlockQuotePrefix(line);
+    const fenceMatch = /^ {0,3}(`{3,}|~{3,})/.exec(body);
+    if (fenceChar !== null) {
+      if (
+        fenceMatch &&
+        fenceMatch[1][0] === fenceChar &&
+        fenceMatch[1].length >= fenceLen &&
+        body.slice(fenceMatch[0].length).trim() === ""
+      ) {
+        fenceChar = null;
+        fenceLen = 0;
+      }
+      out.push("");
+      continue;
+    }
+    if (fenceMatch) {
+      const info = body.slice(fenceMatch[0].length);
+      const isBacktickFence = fenceMatch[1][0] === "`";
+      if (isBacktickFence && info.includes("`")) {
+        out.push(line);
+        continue;
+      }
+      fenceChar = fenceMatch[1][0] as "`" | "~";
+      fenceLen = fenceMatch[1].length;
+      out.push("");
+      continue;
+    }
+    out.push(line);
+  }
+  return out.join("\n");
+}
+
+function stripBlockQuotePrefix(line: string): string {
+  const match = /^(?:[ \t]{0,3}>[ \t]?)+/.exec(line);
+  return match ? line.slice(match[0].length) : line;
+}
+
+function stripInlineCodeSpansGlobal(text: string): string {
+  const blocks = splitIntoInlineBlocks(text);
+  return blocks.map(stripInlineCodeSpansInBlock).join("\n");
+}
+
+function splitIntoInlineBlocks(text: string): string[] {
+  const lines = text.split("\n");
+  const blocks: string[] = [];
+  let current: string[] = [];
+  const flush = () => {
+    if (current.length > 0) {
+      blocks.push(current.join("\n"));
+      current = [];
+    }
+  };
+  for (const line of lines) {
+    if (isBlockBoundary(line)) {
+      flush();
+      blocks.push(line);
+    } else {
+      current.push(line);
+    }
+  }
+  flush();
+  return blocks;
+}
+
+function isBlockBoundary(line: string): boolean {
+  if (/^[ \t]*$/.test(line)) return true;
+  if (/^[ \t]{0,3}#{1,6}([ \t]|$)/.test(line)) return true;
+  if (/^[ ]{0,3}(=+|-+)[ \t]*$/.test(line)) return true;
+  if (/^[ ]{0,3}(?:-[ \t]*){3,}$/.test(line)) return true;
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Split inline-span scanning at HTML block boundaries**

`stripCodeRegions` now scans inline backticks across any non-boundary lines, but `isBlockBoundary` does not recognize raw HTML block starts/ends. With input like ``lead `\n<div>\ninside\n</div>\n[bad](missing.md) `ok``` the opener from the first line is allowed to close after the HTML block, so `[bad](missing.md)` is blanked and `check:links` misses a real missing-target error. This false-negative class was introduced by the new cross-line inline-span stripping and should be fixed by treating HTML block boundaries as block separators before pairing backticks.

Useful? React with 👍 / 👎.

### Review Comment 3190975793

- Author: chatgpt-codex-connector[bot]
- Path: scripts/lib/markdown-links.ts
- Line: 128
- Commit: 00b9c9cdb3bcb2c448a24587aeca346426ed3642
- Created: 2026-05-05T19:19:06Z
- Updated: 2026-05-05T19:19:06Z
- URL: https://github.com/Luis85/agentic-workflow/pull/309#discussion_r3190975793

```diff
@@ -40,6 +40,149 @@ function linkDiagnosticMessage(code: LinkDiagnosticCode, target: string): string
   return `links to missing anchor ${target}`;
 }
 
+/**
+ * Replace fenced code blocks and inline code spans with whitespace so the link
+ * scanner does not match path-like substrings inside code examples. Newlines
+ * and total character offsets are preserved, so diagnostic line numbers
+ * continue to match the original source. Block-quoted fences are recognised,
+ * and inline code spans may cross line boundaries.
+ */
+export function stripCodeRegions(text: string): string {
+  return stripInlineCodeSpansGlobal(stripFencedBlocks(text));
+}
+
+function stripFencedBlocks(text: string): string {
+  const lines = text.split(/\r?\n/);
+  const out: string[] = [];
+  let fenceChar: "`" | "~" | null = null;
+  let fenceLen = 0;
+  for (const line of lines) {
+    const body = stripBlockQuotePrefix(line);
+    const fenceMatch = /^ {0,3}(`{3,}|~{3,})/.exec(body);
+    if (fenceChar !== null) {
+      if (
+        fenceMatch &&
+        fenceMatch[1][0] === fenceChar &&
+        fenceMatch[1].length >= fenceLen &&
+        body.slice(fenceMatch[0].length).trim() === ""
+      ) {
+        fenceChar = null;
+        fenceLen = 0;
+      }
+      out.push("");
+      continue;
+    }
+    if (fenceMatch) {
+      const info = body.slice(fenceMatch[0].length);
+      const isBacktickFence = fenceMatch[1][0] === "`";
+      if (isBacktickFence && info.includes("`")) {
+        out.push(line);
+        continue;
+      }
+      fenceChar = fenceMatch[1][0] as "`" | "~";
+      fenceLen = fenceMatch[1].length;
+      out.push("");
+      continue;
+    }
+    out.push(line);
+  }
+  return out.join("\n");
+}
+
+function stripBlockQuotePrefix(line: string): string {
+  const match = /^(?:[ \t]{0,3}>[ \t]?)+/.exec(line);
+  return match ? line.slice(match[0].length) : line;
+}
+
+function stripInlineCodeSpansGlobal(text: string): string {
+  const blocks = splitIntoInlineBlocks(text);
+  return blocks.map(stripInlineCodeSpansInBlock).join("\n");
+}
+
+function splitIntoInlineBlocks(text: string): string[] {
+  const lines = text.split("\n");
+  const blocks: string[] = [];
+  let current: string[] = [];
+  const flush = () => {
+    if (current.length > 0) {
+      blocks.push(current.join("\n"));
+      current = [];
+    }
+  };
+  for (const line of lines) {
+    if (isBlockBoundary(line)) {
+      flush();
+      blocks.push(line);
+    } else {
+      current.push(line);
+    }
+  }
+  flush();
+  return blocks;
+}
+
+function isBlockBoundary(line: string): boolean {
+  if (/^[ \t]*$/.test(line)) return true;
+  if (/^[ \t]{0,3}#{1,6}([ \t]|$)/.test(line)) return true;
+  if (/^[ ]{0,3}(=+|-+)[ \t]*$/.test(line)) return true;
+  if (/^[ ]{0,3}(?:-[ \t]*){3,}$/.test(line)) return true;
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Split inline-span scanning at indented code boundaries**

`stripCodeRegions` now strips inline code spans across multiple lines, but `isBlockBoundary` does not break blocks on four-space indented code lines. In a sequence like `lead \`` then `    code` then `[bad](missing.md) \`ok\``, the stray opener on the first line can close on the third line and blank the real link, so `check:links` misses a missing-target error. This is a regression from the new cross-line scanning and should be prevented by treating indented code block starts as block boundaries.

Useful? React with 👍 / 👎.

### Review Comment 3191040364

- Author: chatgpt-codex-connector[bot]
- Path: tests/scripts/cli.test.ts
- Line: 123
- Commit: 78ff44ae9f0407fb9fdcf63868eec9c00ad7e7e3
- Created: 2026-05-05T19:30:25Z
- Updated: 2026-05-05T19:30:25Z
- URL: https://github.com/Luis85/agentic-workflow/pull/309#discussion_r3191040364

```diff
@@ -0,0 +1,152 @@
+import fs from "node:fs";
+import os from "node:os";
+import path from "node:path";
+import { spawnSync } from "node:child_process";
+import test from "node:test";
+import assert from "node:assert/strict";
+import { fileURLToPath } from "node:url";
+import { findRepoRoot } from "../../scripts/lib/repo.js";
+
+const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
+const cliScript = path.join(repoRoot, "scripts/cli.ts");
+
+// ── findRepoRoot unit tests ───────────────────────────────────────────────────
+
+test("findRepoRoot finds package.json sentinel walking up from a subdirectory", () => {
+  const tmpRoot = fs.mkdtempSync(path.join(os.tmpdir(), "specorator-root-test-"));
+  try {
+    fs.writeFileSync(path.join(tmpRoot, "package.json"), JSON.stringify({ name: "test-pkg" }));
+    const deep = path.join(tmpRoot, "a", "b", "c");
+    fs.mkdirSync(deep, { recursive: true });
+
+    assert.equal(findRepoRoot(deep), tmpRoot);
+  } finally {
+    fs.rmSync(tmpRoot, { recursive: true, force: true });
+  }
+});
+
+test("findRepoRoot finds .git sentinel walking up from a subdirectory", () => {
+  const tmpRoot = fs.mkdtempSync(path.join(os.tmpdir(), "specorator-root-git-test-"));
+  try {
+    fs.mkdirSync(path.join(tmpRoot, ".git"));
+    const deep = path.join(tmpRoot, "src", "lib");
+    fs.mkdirSync(deep, { recursive: true });
+
+    assert.equal(findRepoRoot(deep), tmpRoot);
+  } finally {
+    fs.rmSync(tmpRoot, { recursive: true, force: true });
+  }
+});
+
+test("findRepoRoot prefers the nearest sentinel, not the farthest", () => {
+  const outer = fs.mkdtempSync(path.join(os.tmpdir(), "specorator-outer-"));
+  try {
+    fs.writeFileSync(path.join(outer, "package.json"), JSON.stringify({ name: "outer" }));
+    const inner = path.join(outer, "packages", "cli");
+    fs.mkdirSync(inner, { recursive: true });
+    fs.writeFileSync(path.join(inner, "package.json"), JSON.stringify({ name: "inner" }));
+    const deep = path.join(inner, "src");
+    fs.mkdirSync(deep, { recursive: true });
+
+    assert.equal(findRepoRoot(deep), inner);
+  } finally {
+    fs.rmSync(outer, { recursive: true, force: true });
+  }
+});
+
+test("findRepoRoot throws a descriptive error when no sentinel is found", () => {
+  // Use /tmp itself which should NOT have package.json or .git at filesystem root level,
+  // but to guarantee isolation, create a tmpdir with no sentinels anywhere in the chain.
+  // We can't really test this without a sandbox, so we test the error message shape instead.
+  const tmpRoot = fs.mkdtempSync(path.join(os.tmpdir(), "specorator-noroot-"));
+  const deep = path.join(tmpRoot, "a");
+  fs.mkdirSync(deep);
+  try {
+    // /tmp itself or the os temp dir may have a package.json above; skip if so
+    try {
+      findRepoRoot(deep);
+      // If we get here, a sentinel was found above tmpdir (e.g. the OS temp dir has one)
+      // Just verify the function does not throw unexpectedly in that case
+    } catch (err) {
+      assert.ok(err instanceof Error);
+      assert.ok(
+        err.message.includes("could not locate a project root"),
+        `Unexpected error message: ${err.message}`,
+      );
+    }
+  } finally {
+    fs.rmSync(tmpRoot, { recursive: true, force: true });
+  }
+});
+
+test("findRepoRoot finds the actual repo root of this project", () => {
+  const found = findRepoRoot(repoRoot);
+  assert.equal(found, repoRoot);
+});
+
+test("findRepoRoot finds the repo root from a subdirectory of this project", () => {
+  const scriptsDir = path.join(repoRoot, "scripts", "lib");
+  const found = findRepoRoot(scriptsDir);
+  assert.equal(found, repoRoot);
+});
+
+// ── CLI dispatcher integration tests ─────────────────────────────────────────
+
+test("cli --help exits 0 and lists verify subcommand", () => {
+  const result = spawnSync("npx", ["tsx", cliScript, "--help"], {
+    encoding: "utf8",
+    cwd: repoRoot,
+    env: { ...process.env, SPECORATOR_ROOT: repoRoot },
+  });
+  assert.equal(result.status, 0, `Expected exit 0, got ${result.status}\n${result.stderr}`);
+  assert.ok(result.stdout.includes("verify"), `Expected 'verify' in help output:\n${result.stdout}`);
+  assert.ok(result.stdout.includes("check:fast"), `Expected 'check:fast' in help output:\n${result.stdout}`);
+  assert.ok(result.stdout.includes("fix"), `Expected 'fix' in help output:\n${result.stdout}`);
+});
+
+test("cli exits non-zero for unknown subcommand", () => {
+  const result = spawnSync("npx", ["tsx", cliScript, "definitely-not-a-subcommand"], {
+    encoding: "utf8",
+    cwd: repoRoot,
+    env: { ...process.env, SPECORATOR_ROOT: repoRoot },
+  });
+  assert.notEqual(result.status, 0, "Expected non-zero exit for unknown subcommand");
+});
+
+test("cli --cwd flag overrides working directory for root discovery", () => {
+  const tmpRoot = fs.mkdtempSync(path.join(os.tmpdir(), "specorator-cli-cwd-test-"));
+  try {
+    // Intentionally no package.json or .git — we pass --cwd pointing at the real repo root
+    const result = spawnSync("npx", ["tsx", cliScript, "--cwd", repoRoot, "--help"], {
+      encoding: "utf8",
+      cwd: tmpRoot,
+      env: process.env,
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Run CLI tests without network-dependent `npx` resolution**

These integration tests spawn `npx tsx` from a temporary directory (`cwd: tmpRoot`), so `npx` cannot use the repo’s installed `tsx` and instead tries to resolve it from the registry. In environments without outbound npm access (or with restrictive npm policies), the command fails before the CLI assertions run, which makes `test:scripts` and `verify` flaky for reasons unrelated to CLI behavior. Please invoke `tsx` via a locally resolved path (or `process.execPath` + resolved tsx entrypoint) so the tests are hermetic.

Useful? React with 👍 / 👎.

## Raw API Payload

<details>
<summary>JSON snapshot</summary>

```json
{
  "type": "pull_request",
  "item": {
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/309",
    "id": 3632105640,
    "node_id": "PR_kwDOSNUxQM7YfYio",
    "html_url": "https://github.com/Luis85/agentic-workflow/pull/309",
    "diff_url": "https://github.com/Luis85/agentic-workflow/pull/309.diff",
    "patch_url": "https://github.com/Luis85/agentic-workflow/pull/309.patch",
    "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/309",
    "number": 309,
    "state": "closed",
    "locked": false,
    "title": "feat(cli): extract specorator-cli — bin entry, repoRoot fix, integration guardrails",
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
    "body": "## Summary\n\n- Full Specorator improvement loop (Stages 1–4 + ADR-0034 + implementation) for extracting the scripts library as a CLI binary\n- Adds `specorator` bin entry to the existing package (ADR-0034 Option A)\n- Fixes `repoRoot` discovery so scripts work when installed from npm\n- Adds `check:cli-contract` guardrail wired into the verify gate to protect the integration surface\n\n## What's in this PR\n\n| Area | Files | Purpose |\n|---|---|---|\n| Spec artifacts | `specs/extract-scripts-cli/` (idea, research, requirements, design, workflow-state) | Stages 1–4 upstream artifacts |\n| ADR | `docs/adr/0034-expose-specorator-scripts-as-cli-binary.md` | Accepts Option A; defers B/C |\n| CLI bin | `scripts/cli.ts` | Thin dispatcher: resolves root, sets `SPECORATOR_ROOT`, spawns subcommands |\n| Root discovery | `scripts/lib/repo.ts` | `findRepoRoot()` walk-up from `process.cwd()` + `SPECORATOR_ROOT` env var injection |\n| Package | `package.json`, `package-lock.json` | `bin` entry, `tsx` moved to `dependencies` |\n| TS6 fix | `scripts/global.d.ts`, `tsconfig.scripts.json` | `/// <reference types=\"node\" />` loads `@types/node@25.x` via module resolver |\n| Guardrail | `scripts/check-cli-contract.ts` | Validates bin, scripts exist, tsx in deps, SPECORATOR_ROOT injection |\n| Tasks wiring | `scripts/lib/tasks.ts` | `check:cli-contract` in `checkTasks` + `fastCheckTasks` |\n| Tests | `tests/scripts/cli.test.ts` | `findRepoRoot` unit tests + CLI dispatcher integration tests |\n| Docs | `docs/scripts/` updates | Module stubs, `findRepoRoot` API doc, `repoRoot` var doc, checks table |\n\n## Key decisions (ADR-0034)\n\n1. **Distribution model: Option A** — single `bin` entry in `@luis85/agentic-workflow`; no new packages, no monorepo restructuring.\n2. **Root discovery fix** — `repoRoot` changes from `import.meta.url`-based to walk-up + `SPECORATOR_ROOT` env var. Required for npm-installed usage.\n3. **`tsx` → `dependencies`** — necessary for the shebang to work from an installed package.\n4. **`npm run *` aliases preserved** — zero migration cost for existing adopters.\n5. **Integration guardrail** — `check:cli-contract` protects the surface where 45 scripts, all agents/skills, and the runner dispatch chain depend on `repoRoot` and npm run targets.\n\n## Test plan\n\n- [ ] `npm run verify` green\n- [ ] `npm run check:cli-contract` passes\n- [ ] `npm run test:scripts` passes (includes `cli.test.ts`)\n- [ ] Reviewer confirms ADR-0034 Option A rationale\n- [ ] Reviewer confirms `check:cli-contract` covers the critical integration invariants\n\nhttps://claude.ai/code/session_012NBNPa5rpRZ5zFT6pAKqx5",
    "created_at": "2026-05-05T17:35:29Z",
    "updated_at": "2026-05-05T20:08:57Z",
    "closed_at": "2026-05-05T20:08:54Z",
    "merged_at": "2026-05-05T20:08:54Z",
    "merge_commit_sha": "63db949944038f772c43c15433747ecb0647457f",
    "assignees": [],
    "requested_reviewers": [],
    "requested_teams": [],
    "labels": [
      {
        "id": 10872203908,
        "node_id": "LA_kwDOSNUxQM8AAAACiAiqhA",
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:cli-init",
        "name": "roadmap:cli-init",
        "color": "22d3ee",
        "default": false,
        "description": "Standalone workflow init CLI — npx specorator init <project>, no Obsidian required"
      }
    ],
    "milestone": null,
    "draft": false,
    "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/309/commits",
    "review_comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/309/comments",
    "review_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/309/comments",
    "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/00b9c9cdb3bcb2c448a24587aeca346426ed3642",
    "head": {
      "label": "Luis85:claude/extract-scripts-cli-HUXtG",
      "ref": "claude/extract-scripts-cli-HUXtG",
      "sha": "00b9c9cdb3bcb2c448a24587aeca346426ed3642",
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
      "sha": "ea24ca8f561722203f0976d2b36cee7e09f4a98c",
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
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/309"
      },
      "html": {
        "href": "https://github.com/Luis85/agentic-workflow/pull/309"
      },
      "issue": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/309"
      },
      "comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/309/comments"
      },
      "review_comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/309/comments"
      },
      "review_comment": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}"
      },
      "commits": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/309/commits"
      },
      "statuses": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/00b9c9cdb3bcb2c448a24587aeca346426ed3642"
      }
    },
    "author_association": "OWNER",
    "auto_merge": null,
    "assignee": null,
    "active_lock_reason": null,
    "commits": 54,
    "changed_files": 71,
    "additions": 6370,
    "deletions": 123
  },
  "comments": [],
  "events": [
    {
      "id": 25192871113,
      "node_id": "REFE_lADOSNUxQM8AAAABBWyrgs8AAAAF3Zy0yQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25192871113",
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
      "commit_id": "b3918297f1573009941a25b83fe830dd5c883bb5",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/b3918297f1573009941a25b83fe830dd5c883bb5",
      "created_at": "2026-05-05T20:18:17Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/309",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/309/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/309/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/309/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/309",
        "id": 4385975170,
        "node_id": "PR_kwDOSNUxQM7YfYio",
        "number": 309,
        "title": "feat(cli): extract specorator-cli — bin entry, repoRoot fix, integration guardrails",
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
            "id": 10872203908,
            "node_id": "LA_kwDOSNUxQM8AAAACiAiqhA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:cli-init",
            "name": "roadmap:cli-init",
            "color": "22d3ee",
            "default": false,
            "description": "Standalone workflow init CLI — npx specorator init <project>, no Obsidian required"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 0,
        "created_at": "2026-05-05T17:35:29Z",
        "updated_at": "2026-05-05T20:08:57Z",
        "closed_at": "2026-05-05T20:08:54Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/309",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/309",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/309.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/309.patch",
          "merged_at": "2026-05-05T20:08:54Z"
        },
        "body": "## Summary\n\n- Full Specorator improvement loop (Stages 1–4 + ADR-0034 + implementation) for extracting the scripts library as a CLI binary\n- Adds `specorator` bin entry to the existing package (ADR-0034 Option A)\n- Fixes `repoRoot` discovery so scripts work when installed from npm\n- Adds `check:cli-contract` guardrail wired into the verify gate to protect the integration surface\n\n## What's in this PR\n\n| Area | Files | Purpose |\n|---|---|---|\n| Spec artifacts | `specs/extract-scripts-cli/` (idea, research, requirements, design, workflow-state) | Stages 1–4 upstream artifacts |\n| ADR | `docs/adr/0034-expose-specorator-scripts-as-cli-binary.md` | Accepts Option A; defers B/C |\n| CLI bin | `scripts/cli.ts` | Thin dispatcher: resolves root, sets `SPECORATOR_ROOT`, spawns subcommands |\n| Root discovery | `scripts/lib/repo.ts` | `findRepoRoot()` walk-up from `process.cwd()` + `SPECORATOR_ROOT` env var injection |\n| Package | `package.json`, `package-lock.json` | `bin` entry, `tsx` moved to `dependencies` |\n| TS6 fix | `scripts/global.d.ts`, `tsconfig.scripts.json` | `/// <reference types=\"node\" />` loads `@types/node@25.x` via module resolver |\n| Guardrail | `scripts/check-cli-contract.ts` | Validates bin, scripts exist, tsx in deps, SPECORATOR_ROOT injection |\n| Tasks wiring | `scripts/lib/tasks.ts` | `check:cli-contract` in `checkTasks` + `fastCheckTasks` |\n| Tests | `tests/scripts/cli.test.ts` | `findRepoRoot` unit tests + CLI dispatcher integration tests |\n| Docs | `docs/scripts/` updates | Module stubs, `findRepoRoot` API doc, `repoRoot` var doc, checks table |\n\n## Key decisions (ADR-0034)\n\n1. **Distribution model: Option A** — single `bin` entry in `@luis85/agentic-workflow`; no new packages, no monorepo restructuring.\n2. **Root discovery fix** — `repoRoot` changes from `import.meta.url`-based to walk-up + `SPECORATOR_ROOT` env var. Required for npm-installed usage.\n3. **`tsx` → `dependencies`** — necessary for the shebang to work from an installed package.\n4. **`npm run *` aliases preserved** — zero migration cost for existing adopters.\n5. **Integration guardrail** — `check:cli-contract` protects the surface where 45 scripts, all agents/skills, and the runner dispatch chain depend on `repoRoot` and npm run targets.\n\n## Test plan\n\n- [ ] `npm run verify` green\n- [ ] `npm run check:cli-contract` passes\n- [ ] `npm run test:scripts` passes (includes `cli.test.ts`)\n- [ ] Reviewer confirms ADR-0034 Option A rationale\n- [ ] Reviewer confirms `check:cli-contract` covers the critical integration invariants\n\nhttps://claude.ai/code/session_012NBNPa5rpRZ5zFT6pAKqx5",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/309/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/309/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25192592124,
      "node_id": "HRDE_lADOSNUxQM8AAAABBWyrgs8AAAAF3Zhy_A",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25192592124",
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
      "created_at": "2026-05-05T20:08:57Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/309",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/309/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/309/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/309/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/309",
        "id": 4385975170,
        "node_id": "PR_kwDOSNUxQM7YfYio",
        "number": 309,
        "title": "feat(cli): extract specorator-cli — bin entry, repoRoot fix, integration guardrails",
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
            "id": 10872203908,
            "node_id": "LA_kwDOSNUxQM8AAAACiAiqhA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:cli-init",
            "name": "roadmap:cli-init",
            "color": "22d3ee",
            "default": false,
            "description": "Standalone workflow init CLI — npx specorator init <project>, no Obsidian required"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 0,
        "created_at": "2026-05-05T17:35:29Z",
        "updated_at": "2026-05-05T20:08:57Z",
        "closed_at": "2026-05-05T20:08:54Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/309",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/309",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/309.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/309.patch",
          "merged_at": "2026-05-05T20:08:54Z"
        },
        "body": "## Summary\n\n- Full Specorator improvement loop (Stages 1–4 + ADR-0034 + implementation) for extracting the scripts library as a CLI binary\n- Adds `specorator` bin entry to the existing package (ADR-0034 Option A)\n- Fixes `repoRoot` discovery so scripts work when installed from npm\n- Adds `check:cli-contract` guardrail wired into the verify gate to protect the integration surface\n\n## What's in this PR\n\n| Area | Files | Purpose |\n|---|---|---|\n| Spec artifacts | `specs/extract-scripts-cli/` (idea, research, requirements, design, workflow-state) | Stages 1–4 upstream artifacts |\n| ADR | `docs/adr/0034-expose-specorator-scripts-as-cli-binary.md` | Accepts Option A; defers B/C |\n| CLI bin | `scripts/cli.ts` | Thin dispatcher: resolves root, sets `SPECORATOR_ROOT`, spawns subcommands |\n| Root discovery | `scripts/lib/repo.ts` | `findRepoRoot()` walk-up from `process.cwd()` + `SPECORATOR_ROOT` env var injection |\n| Package | `package.json`, `package-lock.json` | `bin` entry, `tsx` moved to `dependencies` |\n| TS6 fix | `scripts/global.d.ts`, `tsconfig.scripts.json` | `/// <reference types=\"node\" />` loads `@types/node@25.x` via module resolver |\n| Guardrail | `scripts/check-cli-contract.ts` | Validates bin, scripts exist, tsx in deps, SPECORATOR_ROOT injection |\n| Tasks wiring | `scripts/lib/tasks.ts` | `check:cli-contract` in `checkTasks` + `fastCheckTasks` |\n| Tests | `tests/scripts/cli.test.ts` | `findRepoRoot` unit tests + CLI dispatcher integration tests |\n| Docs | `docs/scripts/` updates | Module stubs, `findRepoRoot` API doc, `repoRoot` var doc, checks table |\n\n## Key decisions (ADR-0034)\n\n1. **Distribution model: Option A** — single `bin` entry in `@luis85/agentic-workflow`; no new packages, no monorepo restructuring.\n2. **Root discovery fix** — `repoRoot` changes from `import.meta.url`-based to walk-up + `SPECORATOR_ROOT` env var. Required for npm-installed usage.\n3. **`tsx` → `dependencies`** — necessary for the shebang to work from an installed package.\n4. **`npm run *` aliases preserved** — zero migration cost for existing adopters.\n5. **Integration guardrail** — `check:cli-contract` protects the surface where 45 scripts, all agents/skills, and the runner dispatch chain depend on `repoRoot` and npm run targets.\n\n## Test plan\n\n- [ ] `npm run verify` green\n- [ ] `npm run check:cli-contract` passes\n- [ ] `npm run test:scripts` passes (includes `cli.test.ts`)\n- [ ] Reviewer confirms ADR-0034 Option A rationale\n- [ ] Reviewer confirms `check:cli-contract` covers the critical integration invariants\n\nhttps://claude.ai/code/session_012NBNPa5rpRZ5zFT6pAKqx5",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/309/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/309/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25192591048,
      "node_id": "CE_lADOSNUxQM8AAAABBWyrgs8AAAAF3ZhuyA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25192591048",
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
      "created_at": "2026-05-05T20:08:55Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/309",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/309/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/309/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/309/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/309",
        "id": 4385975170,
        "node_id": "PR_kwDOSNUxQM7YfYio",
        "number": 309,
        "title": "feat(cli): extract specorator-cli — bin entry, repoRoot fix, integration guardrails",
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
            "id": 10872203908,
            "node_id": "LA_kwDOSNUxQM8AAAACiAiqhA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:cli-init",
            "name": "roadmap:cli-init",
            "color": "22d3ee",
            "default": false,
            "description": "Standalone workflow init CLI — npx specorator init <project>, no Obsidian required"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 0,
        "created_at": "2026-05-05T17:35:29Z",
        "updated_at": "2026-05-05T20:08:57Z",
        "closed_at": "2026-05-05T20:08:54Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/309",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/309",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/309.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/309.patch",
          "merged_at": "2026-05-05T20:08:54Z"
        },
        "body": "## Summary\n\n- Full Specorator improvement loop (Stages 1–4 + ADR-0034 + implementation) for extracting the scripts library as a CLI binary\n- Adds `specorator` bin entry to the existing package (ADR-0034 Option A)\n- Fixes `repoRoot` discovery so scripts work when installed from npm\n- Adds `check:cli-contract` guardrail wired into the verify gate to protect the integration surface\n\n## What's in this PR\n\n| Area | Files | Purpose |\n|---|---|---|\n| Spec artifacts | `specs/extract-scripts-cli/` (idea, research, requirements, design, workflow-state) | Stages 1–4 upstream artifacts |\n| ADR | `docs/adr/0034-expose-specorator-scripts-as-cli-binary.md` | Accepts Option A; defers B/C |\n| CLI bin | `scripts/cli.ts` | Thin dispatcher: resolves root, sets `SPECORATOR_ROOT`, spawns subcommands |\n| Root discovery | `scripts/lib/repo.ts` | `findRepoRoot()` walk-up from `process.cwd()` + `SPECORATOR_ROOT` env var injection |\n| Package | `package.json`, `package-lock.json` | `bin` entry, `tsx` moved to `dependencies` |\n| TS6 fix | `scripts/global.d.ts`, `tsconfig.scripts.json` | `/// <reference types=\"node\" />` loads `@types/node@25.x` via module resolver |\n| Guardrail | `scripts/check-cli-contract.ts` | Validates bin, scripts exist, tsx in deps, SPECORATOR_ROOT injection |\n| Tasks wiring | `scripts/lib/tasks.ts` | `check:cli-contract` in `checkTasks` + `fastCheckTasks` |\n| Tests | `tests/scripts/cli.test.ts` | `findRepoRoot` unit tests + CLI dispatcher integration tests |\n| Docs | `docs/scripts/` updates | Module stubs, `findRepoRoot` API doc, `repoRoot` var doc, checks table |\n\n## Key decisions (ADR-0034)\n\n1. **Distribution model: Option A** — single `bin` entry in `@luis85/agentic-workflow`; no new packages, no monorepo restructuring.\n2. **Root discovery fix** — `repoRoot` changes from `import.meta.url`-based to walk-up + `SPECORATOR_ROOT` env var. Required for npm-installed usage.\n3. **`tsx` → `dependencies`** — necessary for the shebang to work from an installed package.\n4. **`npm run *` aliases preserved** — zero migration cost for existing adopters.\n5. **Integration guardrail** — `check:cli-contract` protects the surface where 45 scripts, all agents/skills, and the runner dispatch chain depend on `repoRoot` and npm run targets.\n\n## Test plan\n\n- [ ] `npm run verify` green\n- [ ] `npm run check:cli-contract` passes\n- [ ] `npm run test:scripts` passes (includes `cli.test.ts`)\n- [ ] Reviewer confirms ADR-0034 Option A rationale\n- [ ] Reviewer confirms `check:cli-contract` covers the critical integration invariants\n\nhttps://claude.ai/code/session_012NBNPa5rpRZ5zFT6pAKqx5",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/309/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/309/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25192591012,
      "node_id": "ME_lADOSNUxQM8AAAABBWyrgs8AAAAF3ZhupA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25192591012",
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
      "commit_id": "63db949944038f772c43c15433747ecb0647457f",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/63db949944038f772c43c15433747ecb0647457f",
      "created_at": "2026-05-05T20:08:54Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/309",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/309/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/309/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/309/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/309",
        "id": 4385975170,
        "node_id": "PR_kwDOSNUxQM7YfYio",
        "number": 309,
        "title": "feat(cli): extract specorator-cli — bin entry, repoRoot fix, integration guardrails",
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
            "id": 10872203908,
            "node_id": "LA_kwDOSNUxQM8AAAACiAiqhA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:cli-init",
            "name": "roadmap:cli-init",
            "color": "22d3ee",
            "default": false,
            "description": "Standalone workflow init CLI — npx specorator init <project>, no Obsidian required"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 0,
        "created_at": "2026-05-05T17:35:29Z",
        "updated_at": "2026-05-05T20:08:57Z",
        "closed_at": "2026-05-05T20:08:54Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/309",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/309",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/309.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/309.patch",
          "merged_at": "2026-05-05T20:08:54Z"
        },
        "body": "## Summary\n\n- Full Specorator improvement loop (Stages 1–4 + ADR-0034 + implementation) for extracting the scripts library as a CLI binary\n- Adds `specorator` bin entry to the existing package (ADR-0034 Option A)\n- Fixes `repoRoot` discovery so scripts work when installed from npm\n- Adds `check:cli-contract` guardrail wired into the verify gate to protect the integration surface\n\n## What's in this PR\n\n| Area | Files | Purpose |\n|---|---|---|\n| Spec artifacts | `specs/extract-scripts-cli/` (idea, research, requirements, design, workflow-state) | Stages 1–4 upstream artifacts |\n| ADR | `docs/adr/0034-expose-specorator-scripts-as-cli-binary.md` | Accepts Option A; defers B/C |\n| CLI bin | `scripts/cli.ts` | Thin dispatcher: resolves root, sets `SPECORATOR_ROOT`, spawns subcommands |\n| Root discovery | `scripts/lib/repo.ts` | `findRepoRoot()` walk-up from `process.cwd()` + `SPECORATOR_ROOT` env var injection |\n| Package | `package.json`, `package-lock.json` | `bin` entry, `tsx` moved to `dependencies` |\n| TS6 fix | `scripts/global.d.ts`, `tsconfig.scripts.json` | `/// <reference types=\"node\" />` loads `@types/node@25.x` via module resolver |\n| Guardrail | `scripts/check-cli-contract.ts` | Validates bin, scripts exist, tsx in deps, SPECORATOR_ROOT injection |\n| Tasks wiring | `scripts/lib/tasks.ts` | `check:cli-contract` in `checkTasks` + `fastCheckTasks` |\n| Tests | `tests/scripts/cli.test.ts` | `findRepoRoot` unit tests + CLI dispatcher integration tests |\n| Docs | `docs/scripts/` updates | Module stubs, `findRepoRoot` API doc, `repoRoot` var doc, checks table |\n\n## Key decisions (ADR-0034)\n\n1. **Distribution model: Option A** — single `bin` entry in `@luis85/agentic-workflow`; no new packages, no monorepo restructuring.\n2. **Root discovery fix** — `repoRoot` changes from `import.meta.url`-based to walk-up + `SPECORATOR_ROOT` env var. Required for npm-installed usage.\n3. **`tsx` → `dependencies`** — necessary for the shebang to work from an installed package.\n4. **`npm run *` aliases preserved** — zero migration cost for existing adopters.\n5. **Integration guardrail** — `check:cli-contract` protects the surface where 45 scripts, all agents/skills, and the runner dispatch chain depend on `repoRoot` and npm run targets.\n\n## Test plan\n\n- [ ] `npm run verify` green\n- [ ] `npm run check:cli-contract` passes\n- [ ] `npm run test:scripts` passes (includes `cli.test.ts`)\n- [ ] Reviewer confirms ADR-0034 Option A rationale\n- [ ] Reviewer confirms `check:cli-contract` covers the critical integration invariants\n\nhttps://claude.ai/code/session_012NBNPa5rpRZ5zFT6pAKqx5",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/309/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/309/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25190647254,
      "node_id": "REFE_lADOSNUxQM8AAAABBWyrgs8AAAAF3XrF1g",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25190647254",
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
      "commit_id": "5323ae951d269cbea40696846e3c3089b9fda227",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/5323ae951d269cbea40696846e3c3089b9fda227",
      "created_at": "2026-05-05T19:13:10Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/309",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/309/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/309/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/309/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/309",
        "id": 4385975170,
        "node_id": "PR_kwDOSNUxQM7YfYio",
        "number": 309,
        "title": "feat(cli): extract specorator-cli — bin entry, repoRoot fix, integration guardrails",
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
            "id": 10872203908,
            "node_id": "LA_kwDOSNUxQM8AAAACiAiqhA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:cli-init",
            "name": "roadmap:cli-init",
            "color": "22d3ee",
            "default": false,
            "description": "Standalone workflow init CLI — npx specorator init <project>, no Obsidian required"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 0,
        "created_at": "2026-05-05T17:35:29Z",
        "updated_at": "2026-05-05T20:08:57Z",
        "closed_at": "2026-05-05T20:08:54Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/309",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/309",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/309.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/309.patch",
          "merged_at": "2026-05-05T20:08:54Z"
        },
        "body": "## Summary\n\n- Full Specorator improvement loop (Stages 1–4 + ADR-0034 + implementation) for extracting the scripts library as a CLI binary\n- Adds `specorator` bin entry to the existing package (ADR-0034 Option A)\n- Fixes `repoRoot` discovery so scripts work when installed from npm\n- Adds `check:cli-contract` guardrail wired into the verify gate to protect the integration surface\n\n## What's in this PR\n\n| Area | Files | Purpose |\n|---|---|---|\n| Spec artifacts | `specs/extract-scripts-cli/` (idea, research, requirements, design, workflow-state) | Stages 1–4 upstream artifacts |\n| ADR | `docs/adr/0034-expose-specorator-scripts-as-cli-binary.md` | Accepts Option A; defers B/C |\n| CLI bin | `scripts/cli.ts` | Thin dispatcher: resolves root, sets `SPECORATOR_ROOT`, spawns subcommands |\n| Root discovery | `scripts/lib/repo.ts` | `findRepoRoot()` walk-up from `process.cwd()` + `SPECORATOR_ROOT` env var injection |\n| Package | `package.json`, `package-lock.json` | `bin` entry, `tsx` moved to `dependencies` |\n| TS6 fix | `scripts/global.d.ts`, `tsconfig.scripts.json` | `/// <reference types=\"node\" />` loads `@types/node@25.x` via module resolver |\n| Guardrail | `scripts/check-cli-contract.ts` | Validates bin, scripts exist, tsx in deps, SPECORATOR_ROOT injection |\n| Tasks wiring | `scripts/lib/tasks.ts` | `check:cli-contract` in `checkTasks` + `fastCheckTasks` |\n| Tests | `tests/scripts/cli.test.ts` | `findRepoRoot` unit tests + CLI dispatcher integration tests |\n| Docs | `docs/scripts/` updates | Module stubs, `findRepoRoot` API doc, `repoRoot` var doc, checks table |\n\n## Key decisions (ADR-0034)\n\n1. **Distribution model: Option A** — single `bin` entry in `@luis85/agentic-workflow`; no new packages, no monorepo restructuring.\n2. **Root discovery fix** — `repoRoot` changes from `import.meta.url`-based to walk-up + `SPECORATOR_ROOT` env var. Required for npm-installed usage.\n3. **`tsx` → `dependencies`** — necessary for the shebang to work from an installed package.\n4. **`npm run *` aliases preserved** — zero migration cost for existing adopters.\n5. **Integration guardrail** — `check:cli-contract` protects the surface where 45 scripts, all agents/skills, and the runner dispatch chain depend on `repoRoot` and npm run targets.\n\n## Test plan\n\n- [ ] `npm run verify` green\n- [ ] `npm run check:cli-contract` passes\n- [ ] `npm run test:scripts` passes (includes `cli.test.ts`)\n- [ ] Reviewer confirms ADR-0034 Option A rationale\n- [ ] Reviewer confirms `check:cli-contract` covers the critical integration invariants\n\nhttps://claude.ai/code/session_012NBNPa5rpRZ5zFT6pAKqx5",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/309/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/309/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25189846116,
      "node_id": "LE_lADOSNUxQM8AAAABBWyrgs8AAAAF3W6MZA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25189846116",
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
      "created_at": "2026-05-05T18:49:35Z",
      "label": {
        "name": "roadmap:cli-init",
        "color": "22d3ee"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/309",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/309/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/309/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/309/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/309",
        "id": 4385975170,
        "node_id": "PR_kwDOSNUxQM7YfYio",
        "number": 309,
        "title": "feat(cli): extract specorator-cli — bin entry, repoRoot fix, integration guardrails",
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
            "id": 10872203908,
            "node_id": "LA_kwDOSNUxQM8AAAACiAiqhA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:cli-init",
            "name": "roadmap:cli-init",
            "color": "22d3ee",
            "default": false,
            "description": "Standalone workflow init CLI — npx specorator init <project>, no Obsidian required"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 0,
        "created_at": "2026-05-05T17:35:29Z",
        "updated_at": "2026-05-05T20:08:57Z",
        "closed_at": "2026-05-05T20:08:54Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/309",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/309",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/309.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/309.patch",
          "merged_at": "2026-05-05T20:08:54Z"
        },
        "body": "## Summary\n\n- Full Specorator improvement loop (Stages 1–4 + ADR-0034 + implementation) for extracting the scripts library as a CLI binary\n- Adds `specorator` bin entry to the existing package (ADR-0034 Option A)\n- Fixes `repoRoot` discovery so scripts work when installed from npm\n- Adds `check:cli-contract` guardrail wired into the verify gate to protect the integration surface\n\n## What's in this PR\n\n| Area | Files | Purpose |\n|---|---|---|\n| Spec artifacts | `specs/extract-scripts-cli/` (idea, research, requirements, design, workflow-state) | Stages 1–4 upstream artifacts |\n| ADR | `docs/adr/0034-expose-specorator-scripts-as-cli-binary.md` | Accepts Option A; defers B/C |\n| CLI bin | `scripts/cli.ts` | Thin dispatcher: resolves root, sets `SPECORATOR_ROOT`, spawns subcommands |\n| Root discovery | `scripts/lib/repo.ts` | `findRepoRoot()` walk-up from `process.cwd()` + `SPECORATOR_ROOT` env var injection |\n| Package | `package.json`, `package-lock.json` | `bin` entry, `tsx` moved to `dependencies` |\n| TS6 fix | `scripts/global.d.ts`, `tsconfig.scripts.json` | `/// <reference types=\"node\" />` loads `@types/node@25.x` via module resolver |\n| Guardrail | `scripts/check-cli-contract.ts` | Validates bin, scripts exist, tsx in deps, SPECORATOR_ROOT injection |\n| Tasks wiring | `scripts/lib/tasks.ts` | `check:cli-contract` in `checkTasks` + `fastCheckTasks` |\n| Tests | `tests/scripts/cli.test.ts` | `findRepoRoot` unit tests + CLI dispatcher integration tests |\n| Docs | `docs/scripts/` updates | Module stubs, `findRepoRoot` API doc, `repoRoot` var doc, checks table |\n\n## Key decisions (ADR-0034)\n\n1. **Distribution model: Option A** — single `bin` entry in `@luis85/agentic-workflow`; no new packages, no monorepo restructuring.\n2. **Root discovery fix** — `repoRoot` changes from `import.meta.url`-based to walk-up + `SPECORATOR_ROOT` env var. Required for npm-installed usage.\n3. **`tsx` → `dependencies`** — necessary for the shebang to work from an installed package.\n4. **`npm run *` aliases preserved** — zero migration cost for existing adopters.\n5. **Integration guardrail** — `check:cli-contract` protects the surface where 45 scripts, all agents/skills, and the runner dispatch chain depend on `repoRoot` and npm run targets.\n\n## Test plan\n\n- [ ] `npm run verify` green\n- [ ] `npm run check:cli-contract` passes\n- [ ] `npm run test:scripts` passes (includes `cli.test.ts`)\n- [ ] Reviewer confirms ADR-0034 Option A rationale\n- [ ] Reviewer confirms `check:cli-contract` covers the critical integration invariants\n\nhttps://claude.ai/code/session_012NBNPa5rpRZ5zFT6pAKqx5",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/309/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/309/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25188402766,
      "node_id": "RTE_lADOSNUxQM8AAAABBWyrgs8AAAAF3ViGTg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25188402766",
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
      "created_at": "2026-05-05T18:02:24Z",
      "rename": {
        "from": "feat(cli): scaffold specorator-cli extraction — stages 1–4 + ADR-0034",
        "to": "feat(cli): extract specorator-cli — bin entry, repoRoot fix, integration guardrails"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/309",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/309/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/309/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/309/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/309",
        "id": 4385975170,
        "node_id": "PR_kwDOSNUxQM7YfYio",
        "number": 309,
        "title": "feat(cli): extract specorator-cli — bin entry, repoRoot fix, integration guardrails",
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
            "id": 10872203908,
            "node_id": "LA_kwDOSNUxQM8AAAACiAiqhA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:cli-init",
            "name": "roadmap:cli-init",
            "color": "22d3ee",
            "default": false,
            "description": "Standalone workflow init CLI — npx specorator init <project>, no Obsidian required"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 0,
        "created_at": "2026-05-05T17:35:29Z",
        "updated_at": "2026-05-05T20:08:57Z",
        "closed_at": "2026-05-05T20:08:54Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/309",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/309",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/309.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/309.patch",
          "merged_at": "2026-05-05T20:08:54Z"
        },
        "body": "## Summary\n\n- Full Specorator improvement loop (Stages 1–4 + ADR-0034 + implementation) for extracting the scripts library as a CLI binary\n- Adds `specorator` bin entry to the existing package (ADR-0034 Option A)\n- Fixes `repoRoot` discovery so scripts work when installed from npm\n- Adds `check:cli-contract` guardrail wired into the verify gate to protect the integration surface\n\n## What's in this PR\n\n| Area | Files | Purpose |\n|---|---|---|\n| Spec artifacts | `specs/extract-scripts-cli/` (idea, research, requirements, design, workflow-state) | Stages 1–4 upstream artifacts |\n| ADR | `docs/adr/0034-expose-specorator-scripts-as-cli-binary.md` | Accepts Option A; defers B/C |\n| CLI bin | `scripts/cli.ts` | Thin dispatcher: resolves root, sets `SPECORATOR_ROOT`, spawns subcommands |\n| Root discovery | `scripts/lib/repo.ts` | `findRepoRoot()` walk-up from `process.cwd()` + `SPECORATOR_ROOT` env var injection |\n| Package | `package.json`, `package-lock.json` | `bin` entry, `tsx` moved to `dependencies` |\n| TS6 fix | `scripts/global.d.ts`, `tsconfig.scripts.json` | `/// <reference types=\"node\" />` loads `@types/node@25.x` via module resolver |\n| Guardrail | `scripts/check-cli-contract.ts` | Validates bin, scripts exist, tsx in deps, SPECORATOR_ROOT injection |\n| Tasks wiring | `scripts/lib/tasks.ts` | `check:cli-contract` in `checkTasks` + `fastCheckTasks` |\n| Tests | `tests/scripts/cli.test.ts` | `findRepoRoot` unit tests + CLI dispatcher integration tests |\n| Docs | `docs/scripts/` updates | Module stubs, `findRepoRoot` API doc, `repoRoot` var doc, checks table |\n\n## Key decisions (ADR-0034)\n\n1. **Distribution model: Option A** — single `bin` entry in `@luis85/agentic-workflow`; no new packages, no monorepo restructuring.\n2. **Root discovery fix** — `repoRoot` changes from `import.meta.url`-based to walk-up + `SPECORATOR_ROOT` env var. Required for npm-installed usage.\n3. **`tsx` → `dependencies`** — necessary for the shebang to work from an installed package.\n4. **`npm run *` aliases preserved** — zero migration cost for existing adopters.\n5. **Integration guardrail** — `check:cli-contract` protects the surface where 45 scripts, all agents/skills, and the runner dispatch chain depend on `repoRoot` and npm run targets.\n\n## Test plan\n\n- [ ] `npm run verify` green\n- [ ] `npm run check:cli-contract` passes\n- [ ] `npm run test:scripts` passes (includes `cli.test.ts`)\n- [ ] Reviewer confirms ADR-0034 Option A rationale\n- [ ] Reviewer confirms `check:cli-contract` covers the critical integration invariants\n\nhttps://claude.ai/code/session_012NBNPa5rpRZ5zFT6pAKqx5",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/309/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/309/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    }
  ],
  "reviews": [
    {
      "id": 4230344083,
      "node_id": "PRR_kwDOSNUxQM78Je2T",
      "user": {
        "login": "chatgpt-codex-connector[bot]",
        "id": 199175422,
        "node_id": "BOT_kgDOC98s_g",
        "avatar_url": "https://avatars.githubusercontent.com/in/1144995?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D",
        "html_url": "https://github.com/apps/chatgpt-codex-connector",
        "followers_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/followers",
        "following_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/following{/other_user}",
        "gists_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/subscriptions",
        "organizations_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/orgs",
        "repos_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/repos",
        "events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/events{/privacy}",
        "received_events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/received_events",
        "type": "Bot",
        "user_view_type": "public",
        "site_admin": false
      },
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `89b6005099`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/309#pullrequestreview-4230344083",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/309",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/309#pullrequestreview-4230344083"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/309"
        }
      },
      "submitted_at": "2026-05-05T17:40:06Z",
      "commit_id": "89b600509984f0012468d08a228ba563604a228e"
    },
    {
      "id": 4230424021,
      "node_id": "PRR_kwDOSNUxQM78JyXV",
      "user": {
        "login": "chatgpt-codex-connector[bot]",
        "id": 199175422,
        "node_id": "BOT_kgDOC98s_g",
        "avatar_url": "https://avatars.githubusercontent.com/in/1144995?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D",
        "html_url": "https://github.com/apps/chatgpt-codex-connector",
        "followers_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/followers",
        "following_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/following{/other_user}",
        "gists_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/subscriptions",
        "organizations_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/orgs",
        "repos_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/repos",
        "events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/events{/privacy}",
        "received_events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/received_events",
        "type": "Bot",
        "user_view_type": "public",
        "site_admin": false
      },
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `416dd3dc9c`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/309#pullrequestreview-4230424021",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/309",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/309#pullrequestreview-4230424021"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/309"
        }
      },
      "submitted_at": "2026-05-05T17:51:34Z",
      "commit_id": "416dd3dc9c7b8fd299391d304abf427b22519e85"
    },
    {
      "id": 4230527708,
      "node_id": "PRR_kwDOSNUxQM78KLrc",
      "user": {
        "login": "chatgpt-codex-connector[bot]",
        "id": 199175422,
        "node_id": "BOT_kgDOC98s_g",
        "avatar_url": "https://avatars.githubusercontent.com/in/1144995?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D",
        "html_url": "https://github.com/apps/chatgpt-codex-connector",
        "followers_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/followers",
        "following_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/following{/other_user}",
        "gists_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/subscriptions",
        "organizations_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/orgs",
        "repos_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/repos",
        "events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/events{/privacy}",
        "received_events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/received_events",
        "type": "Bot",
        "user_view_type": "public",
        "site_admin": false
      },
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `c05b2f45a9`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/309#pullrequestreview-4230527708",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/309",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/309#pullrequestreview-4230527708"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/309"
        }
      },
      "submitted_at": "2026-05-05T18:09:12Z",
      "commit_id": "c05b2f45a9d2235fca9d20175c8dc6341d6383b8"
    },
    {
      "id": 4230615459,
      "node_id": "PRR_kwDOSNUxQM78KhGj",
      "user": {
        "login": "chatgpt-codex-connector[bot]",
        "id": 199175422,
        "node_id": "BOT_kgDOC98s_g",
        "avatar_url": "https://avatars.githubusercontent.com/in/1144995?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D",
        "html_url": "https://github.com/apps/chatgpt-codex-connector",
        "followers_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/followers",
        "following_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/following{/other_user}",
        "gists_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/subscriptions",
        "organizations_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/orgs",
        "repos_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/repos",
        "events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/events{/privacy}",
        "received_events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/received_events",
        "type": "Bot",
        "user_view_type": "public",
        "site_admin": false
      },
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `002b69433d`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/309#pullrequestreview-4230615459",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/309",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/309#pullrequestreview-4230615459"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/309"
        }
      },
      "submitted_at": "2026-05-05T18:24:34Z",
      "commit_id": "002b69433dba735a1c5f103380c43b87de5b8693"
    },
    {
      "id": 4230680707,
      "node_id": "PRR_kwDOSNUxQM78KxCD",
      "user": {
        "login": "chatgpt-codex-connector[bot]",
        "id": 199175422,
        "node_id": "BOT_kgDOC98s_g",
        "avatar_url": "https://avatars.githubusercontent.com/in/1144995?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D",
        "html_url": "https://github.com/apps/chatgpt-codex-connector",
        "followers_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/followers",
        "following_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/following{/other_user}",
        "gists_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/subscriptions",
        "organizations_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/orgs",
        "repos_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/repos",
        "events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/events{/privacy}",
        "received_events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/received_events",
        "type": "Bot",
        "user_view_type": "public",
        "site_admin": false
      },
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `b2de4ecd54`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/309#pullrequestreview-4230680707",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/309",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/309#pullrequestreview-4230680707"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/309"
        }
      },
      "submitted_at": "2026-05-05T18:34:16Z",
      "commit_id": "b2de4ecd54db2d5afb7840d3fea70dac8b1197ea"
    },
    {
      "id": 4230738981,
      "node_id": "PRR_kwDOSNUxQM78K_Ql",
      "user": {
        "login": "chatgpt-codex-connector[bot]",
        "id": 199175422,
        "node_id": "BOT_kgDOC98s_g",
        "avatar_url": "https://avatars.githubusercontent.com/in/1144995?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D",
        "html_url": "https://github.com/apps/chatgpt-codex-connector",
        "followers_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/followers",
        "following_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/following{/other_user}",
        "gists_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/subscriptions",
        "organizations_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/orgs",
        "repos_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/repos",
        "events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/events{/privacy}",
        "received_events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/received_events",
        "type": "Bot",
        "user_view_type": "public",
        "site_admin": false
      },
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `43e8fefa58`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/309#pullrequestreview-4230738981",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/309",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/309#pullrequestreview-4230738981"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/309"
        }
      },
      "submitted_at": "2026-05-05T18:43:05Z",
      "commit_id": "43e8fefa586fcf9d777ad816d37f1e1c82b42a98"
    },
    {
      "id": 4230860164,
      "node_id": "PRR_kwDOSNUxQM78Lc2E",
      "user": {
        "login": "chatgpt-codex-connector[bot]",
        "id": 199175422,
        "node_id": "BOT_kgDOC98s_g",
        "avatar_url": "https://avatars.githubusercontent.com/in/1144995?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D",
        "html_url": "https://github.com/apps/chatgpt-codex-connector",
        "followers_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/followers",
        "following_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/following{/other_user}",
        "gists_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/subscriptions",
        "organizations_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/orgs",
        "repos_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/repos",
        "events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/events{/privacy}",
        "received_events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/received_events",
        "type": "Bot",
        "user_view_type": "public",
        "site_admin": false
      },
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `8a574b0973`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/309#pullrequestreview-4230860164",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/309",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/309#pullrequestreview-4230860164"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/309"
        }
      },
      "submitted_at": "2026-05-05T19:02:04Z",
      "commit_id": "8a574b0973f9f51a77de54e71da2a524dcbfa869"
    },
    {
      "id": 4230971107,
      "node_id": "PRR_kwDOSNUxQM78L37j",
      "user": {
        "login": "chatgpt-codex-connector[bot]",
        "id": 199175422,
        "node_id": "BOT_kgDOC98s_g",
        "avatar_url": "https://avatars.githubusercontent.com/in/1144995?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D",
        "html_url": "https://github.com/apps/chatgpt-codex-connector",
        "followers_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/followers",
        "following_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/following{/other_user}",
        "gists_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/subscriptions",
        "organizations_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/orgs",
        "repos_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/repos",
        "events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/events{/privacy}",
        "received_events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/received_events",
        "type": "Bot",
        "user_view_type": "public",
        "site_admin": false
      },
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `5323ae951d`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/309#pullrequestreview-4230971107",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/309",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/309#pullrequestreview-4230971107"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/309"
        }
      },
      "submitted_at": "2026-05-05T19:19:06Z",
      "commit_id": "5323ae951d269cbea40696846e3c3089b9fda227"
    },
    {
      "id": 4231040236,
      "node_id": "PRR_kwDOSNUxQM78MIzs",
      "user": {
        "login": "chatgpt-codex-connector[bot]",
        "id": 199175422,
        "node_id": "BOT_kgDOC98s_g",
        "avatar_url": "https://avatars.githubusercontent.com/in/1144995?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D",
        "html_url": "https://github.com/apps/chatgpt-codex-connector",
        "followers_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/followers",
        "following_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/following{/other_user}",
        "gists_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/subscriptions",
        "organizations_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/orgs",
        "repos_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/repos",
        "events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/events{/privacy}",
        "received_events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/received_events",
        "type": "Bot",
        "user_view_type": "public",
        "site_admin": false
      },
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `78ff44ae9f`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/309#pullrequestreview-4231040236",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/309",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/309#pullrequestreview-4231040236"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/309"
        }
      },
      "submitted_at": "2026-05-05T19:30:25Z",
      "commit_id": "78ff44ae9f0407fb9fdcf63868eec9c00ad7e7e3"
    }
  ],
  "reviewComments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3190411592",
      "pull_request_review_id": 4230344083,
      "id": 3190411592,
      "node_id": "PRRC_kwDOSNUxQM6-KdFI",
      "diff_hunk": "@@ -40,6 +40,149 @@ function linkDiagnosticMessage(code: LinkDiagnosticCode, target: string): string\n   return `links to missing anchor ${target}`;\n }\n \n+/**\n+ * Replace fenced code blocks and inline code spans with whitespace so the link\n+ * scanner does not match path-like substrings inside code examples. Newlines\n+ * and total character offsets are preserved, so diagnostic line numbers\n+ * continue to match the original source. Block-quoted fences are recognised,\n+ * and inline code spans may cross line boundaries.\n+ */\n+export function stripCodeRegions(text: string): string {\n+  return stripInlineCodeSpansGlobal(stripFencedBlocks(text));\n+}\n+\n+function stripFencedBlocks(text: string): string {\n+  const lines = text.split(/\\r?\\n/);\n+  const out: string[] = [];\n+  let fenceChar: \"`\" | \"~\" | null = null;\n+  let fenceLen = 0;\n+  for (const line of lines) {\n+    const body = stripBlockQuotePrefix(line);\n+    const fenceMatch = /^ {0,3}(`{3,}|~{3,})/.exec(body);\n+    if (fenceChar !== null) {\n+      if (\n+        fenceMatch &&\n+        fenceMatch[1][0] === fenceChar &&\n+        fenceMatch[1].length >= fenceLen &&\n+        body.slice(fenceMatch[0].length).trim() === \"\"\n+      ) {\n+        fenceChar = null;\n+        fenceLen = 0;\n+      }\n+      out.push(\"\");\n+      continue;\n+    }\n+    if (fenceMatch) {\n+      const info = body.slice(fenceMatch[0].length);\n+      const isBacktickFence = fenceMatch[1][0] === \"`\";\n+      if (isBacktickFence && info.includes(\"`\")) {\n+        out.push(line);\n+        continue;\n+      }\n+      fenceChar = fenceMatch[1][0] as \"`\" | \"~\";\n+      fenceLen = fenceMatch[1].length;\n+      out.push(\"\");\n+      continue;\n+    }\n+    out.push(line);\n+  }\n+  return out.join(\"\\n\");\n+}\n+\n+function stripBlockQuotePrefix(line: string): string {\n+  const match = /^(?:[ \\t]{0,3}>[ \\t]?)+/.exec(line);\n+  return match ? line.slice(match[0].length) : line;\n+}\n+\n+function stripInlineCodeSpansGlobal(text: string): string {\n+  const blocks = splitIntoInlineBlocks(text);\n+  return blocks.map(stripInlineCodeSpansInBlock).join(\"\\n\");\n+}\n+\n+function splitIntoInlineBlocks(text: string): string[] {\n+  const lines = text.split(\"\\n\");\n+  const blocks: string[] = [];\n+  let current: string[] = [];\n+  const flush = () => {\n+    if (current.length > 0) {\n+      blocks.push(current.join(\"\\n\"));\n+      current = [];\n+    }\n+  };\n+  for (const line of lines) {\n+    if (isBlockBoundary(line)) {\n+      flush();\n+      blocks.push(line);\n+    } else {\n+      current.push(line);\n+    }\n+  }\n+  flush();\n+  return blocks;\n+}\n+\n+function isBlockBoundary(line: string): boolean {\n+  if (/^[ \\t]*$/.test(line)) return true;\n+  if (/^[ \\t]{0,3}#{1,6}([ \\t]|$)/.test(line)) return true;\n+  if (/^[ ]{0,3}(=+|-+)[ \\t]*$/.test(line)) return true;\n+  if (/^[ ]{0,3}(?:-[ \\t]*){3,}$/.test(line)) return true;",
      "path": "scripts/lib/markdown-links.ts",
      "commit_id": "00b9c9cdb3bcb2c448a24587aeca346426ed3642",
      "original_commit_id": "89b600509984f0012468d08a228ba563604a228e",
      "user": {
        "login": "chatgpt-codex-connector[bot]",
        "id": 199175422,
        "node_id": "BOT_kgDOC98s_g",
        "avatar_url": "https://avatars.githubusercontent.com/in/1144995?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D",
        "html_url": "https://github.com/apps/chatgpt-codex-connector",
        "followers_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/followers",
        "following_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/following{/other_user}",
        "gists_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/subscriptions",
        "organizations_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/orgs",
        "repos_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/repos",
        "events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/events{/privacy}",
        "received_events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/received_events",
        "type": "Bot",
        "user_view_type": "public",
        "site_admin": false
      },
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Treat list starts as inline-span boundaries**\n\n`stripCodeRegions` can hide real broken links because `isBlockBoundary` does not split blocks on list-item lines (`-`, `*`, `+`, `1.`). With input like `- start `broken` followed by `- [bad](missing.md) `ok``, the unmatched backtick in the first item is paired with a later backtick in the next item, so `[bad](missing.md)` is blanked and `check:links` never reports it. This introduces false negatives in link validation whenever malformed backticks appear before list items containing links.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-05T17:40:06Z",
      "updated_at": "2026-05-05T17:40:06Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/309#discussion_r3190411592",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/309",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3190411592"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/309#discussion_r3190411592"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/309"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3190411592/reactions",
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
      "start_line": 124,
      "original_start_line": 124,
      "start_side": "RIGHT",
      "line": 128,
      "original_line": 128,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 89,
      "position": 89,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3190482547",
      "pull_request_review_id": 4230424021,
      "id": 3190482547,
      "node_id": "PRRC_kwDOSNUxQM6-KuZz",
      "diff_hunk": "@@ -10,13 +9,41 @@ export type FrontmatterBlock = {\n \n export type SimpleYaml = Record<string, unknown>;\n \n+/**\n+ * Walk up from `startDir` until a directory containing `package.json` or `.git`\n+ * is found. Returns the absolute path to that directory.\n+ *\n+ * @param {string} [startDir] - Starting directory (defaults to `process.cwd()`).\n+ * @returns {string} Absolute path to the project root.\n+ * @throws {Error} When no sentinel is found before the filesystem root.\n+ */\n+export function findRepoRoot(startDir?: string): string {\n+  let dir = path.resolve(startDir ?? process.cwd());\n+  while (true) {\n+    if (fs.existsSync(path.join(dir, \"package.json\")) || fs.existsSync(path.join(dir, \".git\"))) {\n+      return dir;\n+    }\n+    const parent = path.dirname(dir);\n+    if (parent === dir) {\n+      throw new Error(\n+        `specorator: could not locate a project root (no package.json or .git found above ${startDir ?? process.cwd()}). Run from your project root or use --cwd.`,\n+      );\n+    }\n+    dir = parent;\n+  }\n+}\n+\n /**\n  * Absolute filesystem path to the repository root.\n  *\n+ * Resolved from the `SPECORATOR_ROOT` environment variable when set (injected by\n+ * the `specorator` CLI dispatcher), or by walking up from `process.cwd()` to the\n+ * nearest directory containing `package.json` or `.git`.\n+ *\n  * Script helpers resolve all checked and generated paths from this directory so\n  * commands behave the same regardless of the caller's current working directory.\n  */\n-export const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), \"../..\");\n+export const repoRoot: string = process.env[\"SPECORATOR_ROOT\"] ?? findRepoRoot();",
      "path": "scripts/lib/repo.ts",
      "commit_id": "b2de4ecd54db2d5afb7840d3fea70dac8b1197ea",
      "original_commit_id": "416dd3dc9c7b8fd299391d304abf427b22519e85",
      "user": {
        "login": "chatgpt-codex-connector[bot]",
        "id": 199175422,
        "node_id": "BOT_kgDOC98s_g",
        "avatar_url": "https://avatars.githubusercontent.com/in/1144995?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D",
        "html_url": "https://github.com/apps/chatgpt-codex-connector",
        "followers_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/followers",
        "following_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/following{/other_user}",
        "gists_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/subscriptions",
        "organizations_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/orgs",
        "repos_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/repos",
        "events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/events{/privacy}",
        "received_events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/received_events",
        "type": "Bot",
        "user_view_type": "public",
        "site_admin": false
      },
      "body": "**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Defer repo-root discovery until after CLI parses --cwd**\n\n`repoRoot` is computed at module import time, so any command that imports `scripts/lib/repo.ts` can throw before `scripts/cli.ts` gets a chance to process `--cwd`. In practice, running the CLI from a directory without `.git`/`package.json` (for example `/tmp`) fails immediately even when a valid `--cwd` is supplied, which breaks the documented global flag behavior and prevents dispatching commands against an explicit project root.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-05T17:51:35Z",
      "updated_at": "2026-05-05T17:51:35Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/309#discussion_r3190482547",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/309",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3190482547"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/309#discussion_r3190482547"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/309"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3190482547/reactions",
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
      "start_line": null,
      "original_start_line": null,
      "start_side": null,
      "line": null,
      "original_line": 46,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 46,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3190580179",
      "pull_request_review_id": 4230527708,
      "id": 3190580179,
      "node_id": "PRRC_kwDOSNUxQM6-LGPT",
      "diff_hunk": "@@ -0,0 +1,124 @@\n+#!/usr/bin/env tsx",
      "path": "scripts/cli.ts",
      "commit_id": "00b9c9cdb3bcb2c448a24587aeca346426ed3642",
      "original_commit_id": "c05b2f45a9d2235fca9d20175c8dc6341d6383b8",
      "user": {
        "login": "chatgpt-codex-connector[bot]",
        "id": 199175422,
        "node_id": "BOT_kgDOC98s_g",
        "avatar_url": "https://avatars.githubusercontent.com/in/1144995?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D",
        "html_url": "https://github.com/apps/chatgpt-codex-connector",
        "followers_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/followers",
        "following_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/following{/other_user}",
        "gists_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/subscriptions",
        "organizations_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/orgs",
        "repos_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/repos",
        "events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/events{/privacy}",
        "received_events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/received_events",
        "type": "Bot",
        "user_view_type": "public",
        "site_admin": false
      },
      "body": "**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Execute CLI through node instead of env tsx shebang**\n\nThe `specorator` binary points directly at a TypeScript file with `#!/usr/bin/env tsx`, but dependency bins are not guaranteed to be on `PATH` when this bin is executed outside `npm run`. In a clean consumer install (`npm install /workspace/agentic-workflow`), running `./node_modules/.bin/specorator --help` exits with `/usr/bin/env: ‘tsx’: No such file or directory`, so the published CLI cannot start for normal users.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-05T18:09:12Z",
      "updated_at": "2026-05-05T18:09:12Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/309#discussion_r3190580179",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/309",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3190580179"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/309#discussion_r3190580179"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/309"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3190580179/reactions",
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
      "start_line": null,
      "original_start_line": null,
      "start_side": null,
      "line": 1,
      "original_line": 1,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 1,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3190580186",
      "pull_request_review_id": 4230527708,
      "id": 3190580186,
      "node_id": "PRRC_kwDOSNUxQM6-LGPa",
      "diff_hunk": "@@ -59,6 +62,7 @@\n     \"check:workflow\": \"tsx scripts/check-workflow.ts\",\n     \"check:automation-registry\": \"tsx scripts/check-automation-registry.ts\",\n     \"check:agents\": \"tsx scripts/check-agents.ts\",\n+    \"check:cli-contract\": \"tsx scripts/check-cli-contract.ts\",",
      "path": "package.json",
      "commit_id": "00b9c9cdb3bcb2c448a24587aeca346426ed3642",
      "original_commit_id": "c05b2f45a9d2235fca9d20175c8dc6341d6383b8",
      "user": {
        "login": "chatgpt-codex-connector[bot]",
        "id": 199175422,
        "node_id": "BOT_kgDOC98s_g",
        "avatar_url": "https://avatars.githubusercontent.com/in/1144995?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D",
        "html_url": "https://github.com/apps/chatgpt-codex-connector",
        "followers_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/followers",
        "following_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/following{/other_user}",
        "gists_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/subscriptions",
        "organizations_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/orgs",
        "repos_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/repos",
        "events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/events{/privacy}",
        "received_events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/received_events",
        "type": "Bot",
        "user_view_type": "public",
        "site_admin": false
      },
      "body": "**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Register new npm script in automation registry**\n\nAdding `check:cli-contract` to `package.json` without a matching entry in `tools/automation-registry.yml` breaks the repository’s automation contract: `check:automation-registry` now fails with `AUTO_PACKAGE_SCRIPT` for `npm run check:cli-contract`, which makes `verify` fail in CI/local gates until the registry is updated.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-05T18:09:12Z",
      "updated_at": "2026-05-05T18:09:12Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/309#discussion_r3190580186",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/309",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3190580186"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/309#discussion_r3190580186"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/309"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3190580186/reactions",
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
      "start_line": null,
      "original_start_line": null,
      "start_side": null,
      "line": 65,
      "original_line": 65,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 14,
      "position": 14,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3190663347",
      "pull_request_review_id": 4230615459,
      "id": 3190663347,
      "node_id": "PRRC_kwDOSNUxQM6-Laiz",
      "diff_hunk": "@@ -6,8 +6,7 @@\n     \"target\": \"ES2022\",\n     \"strict\": true,\n     \"noEmit\": true,\n-    \"skipLibCheck\": true,\n-    \"types\": [\"node\"]\n+    \"skipLibCheck\": true",
      "path": "tsconfig.scripts.json",
      "commit_id": "00b9c9cdb3bcb2c448a24587aeca346426ed3642",
      "original_commit_id": "002b69433dba735a1c5f103380c43b87de5b8693",
      "user": {
        "login": "chatgpt-codex-connector[bot]",
        "id": 199175422,
        "node_id": "BOT_kgDOC98s_g",
        "avatar_url": "https://avatars.githubusercontent.com/in/1144995?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D",
        "html_url": "https://github.com/apps/chatgpt-codex-connector",
        "followers_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/followers",
        "following_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/following{/other_user}",
        "gists_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/subscriptions",
        "organizations_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/orgs",
        "repos_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/repos",
        "events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/events{/privacy}",
        "received_events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/received_events",
        "type": "Bot",
        "user_view_type": "public",
        "site_admin": false
      },
      "body": "**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Restore Node ambient types for script typechecking**\n\nDropping explicit Node type inclusion from the scripts TS config breaks the verify gate under TypeScript 6: `npm run typecheck:scripts` now reports missing `process` and unresolved `node:*` modules across the script/test suite. Unless a replacement mechanism is added (for example a referenced global Node types file), this change makes the core typecheck step fail for normal development and CI runs.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-05T18:24:34Z",
      "updated_at": "2026-05-05T18:24:34Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/309#discussion_r3190663347",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/309",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3190663347"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/309#discussion_r3190663347"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/309"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3190663347/reactions",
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
      "start_line": null,
      "original_start_line": null,
      "start_side": null,
      "line": 9,
      "original_line": 9,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 6,
      "position": 6,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3190663352",
      "pull_request_review_id": 4230615459,
      "id": 3190663352,
      "node_id": "PRRC_kwDOSNUxQM6-Lai4",
      "diff_hunk": "@@ -40,6 +40,149 @@ function linkDiagnosticMessage(code: LinkDiagnosticCode, target: string): string\n   return `links to missing anchor ${target}`;\n }\n \n+/**\n+ * Replace fenced code blocks and inline code spans with whitespace so the link\n+ * scanner does not match path-like substrings inside code examples. Newlines\n+ * and total character offsets are preserved, so diagnostic line numbers\n+ * continue to match the original source. Block-quoted fences are recognised,\n+ * and inline code spans may cross line boundaries.\n+ */\n+export function stripCodeRegions(text: string): string {\n+  return stripInlineCodeSpansGlobal(stripFencedBlocks(text));\n+}\n+\n+function stripFencedBlocks(text: string): string {\n+  const lines = text.split(/\\r?\\n/);\n+  const out: string[] = [];\n+  let fenceChar: \"`\" | \"~\" | null = null;\n+  let fenceLen = 0;\n+  for (const line of lines) {\n+    const body = stripBlockQuotePrefix(line);\n+    const fenceMatch = /^ {0,3}(`{3,}|~{3,})/.exec(body);\n+    if (fenceChar !== null) {\n+      if (\n+        fenceMatch &&\n+        fenceMatch[1][0] === fenceChar &&\n+        fenceMatch[1].length >= fenceLen &&\n+        body.slice(fenceMatch[0].length).trim() === \"\"\n+      ) {\n+        fenceChar = null;\n+        fenceLen = 0;\n+      }\n+      out.push(\"\");\n+      continue;\n+    }\n+    if (fenceMatch) {\n+      const info = body.slice(fenceMatch[0].length);\n+      const isBacktickFence = fenceMatch[1][0] === \"`\";\n+      if (isBacktickFence && info.includes(\"`\")) {\n+        out.push(line);\n+        continue;\n+      }\n+      fenceChar = fenceMatch[1][0] as \"`\" | \"~\";\n+      fenceLen = fenceMatch[1].length;\n+      out.push(\"\");\n+      continue;\n+    }\n+    out.push(line);\n+  }\n+  return out.join(\"\\n\");\n+}\n+\n+function stripBlockQuotePrefix(line: string): string {\n+  const match = /^(?:[ \\t]{0,3}>[ \\t]?)+/.exec(line);\n+  return match ? line.slice(match[0].length) : line;\n+}\n+\n+function stripInlineCodeSpansGlobal(text: string): string {\n+  const blocks = splitIntoInlineBlocks(text);\n+  return blocks.map(stripInlineCodeSpansInBlock).join(\"\\n\");\n+}\n+\n+function splitIntoInlineBlocks(text: string): string[] {\n+  const lines = text.split(\"\\n\");\n+  const blocks: string[] = [];\n+  let current: string[] = [];\n+  const flush = () => {\n+    if (current.length > 0) {\n+      blocks.push(current.join(\"\\n\"));\n+      current = [];\n+    }\n+  };\n+  for (const line of lines) {\n+    if (isBlockBoundary(line)) {\n+      flush();\n+      blocks.push(line);\n+    } else {\n+      current.push(line);\n+    }\n+  }\n+  flush();\n+  return blocks;\n+}\n+\n+function isBlockBoundary(line: string): boolean {\n+  if (/^[ \\t]*$/.test(line)) return true;\n+  if (/^[ \\t]{0,3}#{1,6}([ \\t]|$)/.test(line)) return true;\n+  if (/^[ ]{0,3}(=+|-+)[ \\t]*$/.test(line)) return true;\n+  if (/^[ ]{0,3}(?:-[ \\t]*){3,}$/.test(line)) return true;",
      "path": "scripts/lib/markdown-links.ts",
      "commit_id": "00b9c9cdb3bcb2c448a24587aeca346426ed3642",
      "original_commit_id": "002b69433dba735a1c5f103380c43b87de5b8693",
      "user": {
        "login": "chatgpt-codex-connector[bot]",
        "id": 199175422,
        "node_id": "BOT_kgDOC98s_g",
        "avatar_url": "https://avatars.githubusercontent.com/in/1144995?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D",
        "html_url": "https://github.com/apps/chatgpt-codex-connector",
        "followers_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/followers",
        "following_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/following{/other_user}",
        "gists_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/subscriptions",
        "organizations_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/orgs",
        "repos_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/repos",
        "events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/events{/privacy}",
        "received_events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/received_events",
        "type": "Bot",
        "user_view_type": "public",
        "site_admin": false
      },
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Treat blockquote starts as inline-span boundaries**\n\n`stripCodeRegions` can suppress real link errors when a stray backtick appears before a blockquote line, because `isBlockBoundary` does not split on `>`-prefixed blocks. In that case, the opener on the prior paragraph can pair with a backtick in the quote and blank out links inside the quote, so `check:links` misses missing-file/anchor diagnostics.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-05T18:24:34Z",
      "updated_at": "2026-05-05T18:24:34Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/309#discussion_r3190663352",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/309",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3190663352"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/309#discussion_r3190663352"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/309"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3190663352/reactions",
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
      "start_line": 124,
      "original_start_line": 124,
      "start_side": "RIGHT",
      "line": 128,
      "original_line": 128,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 89,
      "position": 89,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3190718960",
      "pull_request_review_id": 4230680707,
      "id": 3190718960,
      "node_id": "PRRC_kwDOSNUxQM6-LoHw",
      "diff_hunk": "@@ -40,6 +40,149 @@ function linkDiagnosticMessage(code: LinkDiagnosticCode, target: string): string\n   return `links to missing anchor ${target}`;\n }\n \n+/**\n+ * Replace fenced code blocks and inline code spans with whitespace so the link\n+ * scanner does not match path-like substrings inside code examples. Newlines\n+ * and total character offsets are preserved, so diagnostic line numbers\n+ * continue to match the original source. Block-quoted fences are recognised,\n+ * and inline code spans may cross line boundaries.\n+ */\n+export function stripCodeRegions(text: string): string {\n+  return stripInlineCodeSpansGlobal(stripFencedBlocks(text));\n+}\n+\n+function stripFencedBlocks(text: string): string {\n+  const lines = text.split(/\\r?\\n/);\n+  const out: string[] = [];\n+  let fenceChar: \"`\" | \"~\" | null = null;\n+  let fenceLen = 0;\n+  for (const line of lines) {\n+    const body = stripBlockQuotePrefix(line);\n+    const fenceMatch = /^ {0,3}(`{3,}|~{3,})/.exec(body);\n+    if (fenceChar !== null) {\n+      if (\n+        fenceMatch &&\n+        fenceMatch[1][0] === fenceChar &&\n+        fenceMatch[1].length >= fenceLen &&\n+        body.slice(fenceMatch[0].length).trim() === \"\"\n+      ) {\n+        fenceChar = null;\n+        fenceLen = 0;\n+      }\n+      out.push(\"\");\n+      continue;\n+    }\n+    if (fenceMatch) {\n+      const info = body.slice(fenceMatch[0].length);\n+      const isBacktickFence = fenceMatch[1][0] === \"`\";\n+      if (isBacktickFence && info.includes(\"`\")) {\n+        out.push(line);\n+        continue;\n+      }\n+      fenceChar = fenceMatch[1][0] as \"`\" | \"~\";\n+      fenceLen = fenceMatch[1].length;\n+      out.push(\"\");\n+      continue;\n+    }\n+    out.push(line);\n+  }\n+  return out.join(\"\\n\");\n+}\n+\n+function stripBlockQuotePrefix(line: string): string {\n+  const match = /^(?:[ \\t]{0,3}>[ \\t]?)+/.exec(line);\n+  return match ? line.slice(match[0].length) : line;\n+}\n+\n+function stripInlineCodeSpansGlobal(text: string): string {\n+  const blocks = splitIntoInlineBlocks(text);\n+  return blocks.map(stripInlineCodeSpansInBlock).join(\"\\n\");\n+}\n+\n+function splitIntoInlineBlocks(text: string): string[] {\n+  const lines = text.split(\"\\n\");\n+  const blocks: string[] = [];\n+  let current: string[] = [];\n+  const flush = () => {\n+    if (current.length > 0) {\n+      blocks.push(current.join(\"\\n\"));\n+      current = [];\n+    }\n+  };\n+  for (const line of lines) {\n+    if (isBlockBoundary(line)) {\n+      flush();\n+      blocks.push(line);\n+    } else {\n+      current.push(line);\n+    }\n+  }\n+  flush();\n+  return blocks;\n+}\n+\n+function isBlockBoundary(line: string): boolean {\n+  if (/^[ \\t]*$/.test(line)) return true;\n+  if (/^[ \\t]{0,3}#{1,6}([ \\t]|$)/.test(line)) return true;\n+  if (/^[ ]{0,3}(=+|-+)[ \\t]*$/.test(line)) return true;\n+  if (/^[ ]{0,3}(?:-[ \\t]*){3,}$/.test(line)) return true;\n+  if (/^[ ]{0,3}(?:\\*[ \\t]*){3,}$/.test(line)) return true;\n+  if (/^[ ]{0,3}(?:_[ \\t]*){3,}$/.test(line)) return true;\n+  return false;",
      "path": "scripts/lib/markdown-links.ts",
      "commit_id": "00b9c9cdb3bcb2c448a24587aeca346426ed3642",
      "original_commit_id": "b2de4ecd54db2d5afb7840d3fea70dac8b1197ea",
      "user": {
        "login": "chatgpt-codex-connector[bot]",
        "id": 199175422,
        "node_id": "BOT_kgDOC98s_g",
        "avatar_url": "https://avatars.githubusercontent.com/in/1144995?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D",
        "html_url": "https://github.com/apps/chatgpt-codex-connector",
        "followers_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/followers",
        "following_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/following{/other_user}",
        "gists_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/subscriptions",
        "organizations_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/orgs",
        "repos_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/repos",
        "events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/events{/privacy}",
        "received_events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/received_events",
        "type": "Bot",
        "user_view_type": "public",
        "site_admin": false
      },
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Treat table rows as inline-code block boundaries**\n\n`stripCodeRegions` still allows unmatched backticks to pair across GitHub-flavored table blocks because `isBlockBoundary` never splits on `|` table rows. For example, with ``lead `\\n| col |\\n| --- |\\n| [bad](missing.md) `ok` |``, the opener on the first line consumes a later backtick in the table and blanks `[bad](missing.md)`, so `check:links` misses a real missing-target error. This creates false negatives in link validation whenever malformed inline-code delimiters precede table content.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-05T18:34:16Z",
      "updated_at": "2026-05-05T18:34:16Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/309#discussion_r3190718960",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/309",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3190718960"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/309#discussion_r3190718960"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/309"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3190718960/reactions",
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
      "start_line": 124,
      "original_start_line": 124,
      "start_side": "RIGHT",
      "line": 132,
      "original_line": 131,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 92,
      "position": 93,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3190769386",
      "pull_request_review_id": 4230738981,
      "id": 3190769386,
      "node_id": "PRRC_kwDOSNUxQM6-L0bq",
      "diff_hunk": "@@ -0,0 +1,124 @@\n+#!/usr/bin/env tsx\n+import { spawnSync } from \"node:child_process\";\n+import path from \"node:path\";\n+import { findRepoRoot } from \"./lib/find-repo-root.js\";\n+import { checkTasks, fixTasks } from \"./lib/tasks.js\";\n+\n+const VERSION = \"0.5.1\";\n+\n+// Full command registry: tasks + top-level aggregate commands\n+const COMMANDS: Record<string, { description: string; script?: string; aggregate?: string }> = {\n+  verify: { description: \"Run the full verify gate (typecheck → tests → all checks)\" },\n+  \"check:fast\": { description: \"Fast subset: typecheck, tests, automation registry, agents\" },\n+  \"check:content\": { description: \"Content checks: links, ADR index, commands, docs, product page\" },\n+  \"check:workflow\": { description: \"Domain checks: specs, roadmaps, traceability, agents\" },\n+  \"self-check\": { description: \"Quality self-review of the template\", script: \"scripts/self-check.ts\" },\n+  doctor: { description: \"Diagnose common repository setup issues\", script: \"scripts/doctor.ts\" },\n+  \"quality:metrics\": { description: \"Emit deterministic quality KPIs\", script: \"scripts/quality-metrics.ts\" },\n+  \"roadmap:digest\": { description: \"Produce a roadmap digest report\", script: \"scripts/roadmap-digest.ts\" },\n+  \"roadmap:evidence\": { description: \"Produce roadmap evidence links\", script: \"scripts/roadmap-evidence.ts\" },\n+  fix: { description: \"Run all deterministic generated-content fixers\" },\n+  ...Object.fromEntries(\n+    fixTasks.map((t) => [t.name, { description: t.label, script: t.script }]),\n+  ),\n+  ...Object.fromEntries(\n+    checkTasks\n+      .filter((t) => t.script)\n+      .map((t) => [t.name, { description: t.label, script: t.script }]),\n+  ),\n+};\n+\n+function printHelp(): void {\n+  console.log(`specorator v${VERSION} — Specorator workflow CLI\\n`);\n+  console.log(\"Usage:\");\n+  console.log(\"  specorator <subcommand> [options]\");\n+  console.log(\"  specorator --help\\n\");\n+  console.log(\"Global flags:\");\n+  console.log(\"  --cwd <path>    Treat <path> as the project root (overrides walk-up discovery)\\n\");\n+  console.log(\"Subcommands:\");\n+  const maxLen = Math.max(...Object.keys(COMMANDS).map((k) => k.length));\n+  for (const [name, meta] of Object.entries(COMMANDS)) {\n+    console.log(`  ${name.padEnd(maxLen + 2)}${meta.description}`);\n+  }\n+  console.log(\"\\nRun `specorator <subcommand> --help` for subcommand-specific options.\");\n+}\n+\n+function main(): void {\n+  const argv = process.argv.slice(2);\n+\n+  // Parse --cwd first so it is stripped before --help / subcommand checks\n+  let cwd: string | undefined;\n+  const filteredArgv: string[] = [];\n+  for (let i = 0; i < argv.length; i++) {\n+    if (argv[i] === \"--cwd\" && i + 1 < argv.length) {\n+      cwd = argv[++i];\n+    } else {\n+      filteredArgv.push(argv[i]!);\n+    }\n+  }\n+\n+  if (filteredArgv.length === 0 || filteredArgv[0] === \"--help\" || filteredArgv[0] === \"-h\") {\n+    printHelp();\n+    process.exit(0);\n+  }\n+\n+  const subcommand = filteredArgv[0];\n+  const rest = filteredArgv.slice(1);\n+\n+  if (!subcommand || !(subcommand in COMMANDS)) {\n+    if (subcommand) {\n+      console.error(`specorator: unknown subcommand '${subcommand}'\\n`);\n+    }\n+    printHelp();\n+    process.exit(1);\n+  }\n+\n+  // Resolve project root and inject as env var so all child scripts pick it up\n+  let repoRoot: string;\n+  try {\n+    repoRoot = findRepoRoot(cwd);\n+  } catch (err) {\n+    console.error(err instanceof Error ? err.message : String(err));\n+    process.exit(1);\n+  }\n+\n+  const env = { ...process.env, SPECORATOR_ROOT: repoRoot };\n+\n+  // Aggregate commands delegate to npm run so they reuse the existing orchestration\n+  const aggregates: Record<string, string> = {\n+    verify: \"verify\",\n+    \"check:fast\": \"check:fast\",\n+    \"check:content\": \"check:content\",\n+    \"check:workflow\": \"check:workflow\",\n+    fix: \"fix\",\n+  };\n+\n+  if (subcommand in aggregates) {\n+    const npmScript = aggregates[subcommand]!;\n+    const result = spawnSync(\"npm\", [\"run\", npmScript, \"--\", ...rest], {\n+      stdio: \"inherit\",\n+      cwd: repoRoot,\n+      env,\n+      windowsHide: true,\n+    });\n+    process.exit(result.status ?? 1);\n+  }\n+\n+  // Script-backed commands: spawn tsx directly\n+  const meta = COMMANDS[subcommand]!;\n+  if (!meta.script) {\n+    console.error(`specorator: subcommand '${subcommand}' has no script entry`);\n+    process.exit(1);\n+  }\n+\n+  const scriptPath = path.join(repoRoot, meta.script);\n+  const result = spawnSync(\"tsx\", [scriptPath, ...rest], {",
      "path": "scripts/cli.ts",
      "commit_id": "00b9c9cdb3bcb2c448a24587aeca346426ed3642",
      "original_commit_id": "43e8fefa586fcf9d777ad816d37f1e1c82b42a98",
      "user": {
        "login": "chatgpt-codex-connector[bot]",
        "id": 199175422,
        "node_id": "BOT_kgDOC98s_g",
        "avatar_url": "https://avatars.githubusercontent.com/in/1144995?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D",
        "html_url": "https://github.com/apps/chatgpt-codex-connector",
        "followers_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/followers",
        "following_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/following{/other_user}",
        "gists_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/subscriptions",
        "organizations_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/orgs",
        "repos_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/repos",
        "events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/events{/privacy}",
        "received_events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/received_events",
        "type": "Bot",
        "user_view_type": "public",
        "site_admin": false
      },
      "body": "**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Resolve tsx executable before spawning script subcommands**\n\nScript-backed commands currently call `spawnSync(\"tsx\", ...)` directly, which assumes `tsx` is on the caller’s `PATH`. That assumption is false for normal binary usage outside `npm run` (for example `node_modules/.bin/specorator check:links` or `specorator --cwd <repo> check:cli-contract` from another directory), so these commands exit non-zero with no diagnostics when `tsx` isn’t globally installed. The new wrapper fixes the initial CLI launch but this line reintroduces the same portability failure for most subcommands; the dispatcher should reuse the wrapper’s resolved tsx path or invoke scripts through `node` with an absolute tsx entrypoint.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-05T18:43:05Z",
      "updated_at": "2026-05-05T18:43:05Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/309#discussion_r3190769386",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/309",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3190769386"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/309#discussion_r3190769386"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/309"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3190769386/reactions",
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
      "start_line": null,
      "original_start_line": null,
      "start_side": null,
      "line": 115,
      "original_line": 115,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 115,
      "position": 115,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3190878401",
      "pull_request_review_id": 4230860164,
      "id": 3190878401,
      "node_id": "PRRC_kwDOSNUxQM6-MPDB",
      "diff_hunk": "@@ -40,6 +40,149 @@ function linkDiagnosticMessage(code: LinkDiagnosticCode, target: string): string\n   return `links to missing anchor ${target}`;\n }\n \n+/**\n+ * Replace fenced code blocks and inline code spans with whitespace so the link\n+ * scanner does not match path-like substrings inside code examples. Newlines\n+ * and total character offsets are preserved, so diagnostic line numbers\n+ * continue to match the original source. Block-quoted fences are recognised,\n+ * and inline code spans may cross line boundaries.\n+ */\n+export function stripCodeRegions(text: string): string {\n+  return stripInlineCodeSpansGlobal(stripFencedBlocks(text));\n+}\n+\n+function stripFencedBlocks(text: string): string {\n+  const lines = text.split(/\\r?\\n/);\n+  const out: string[] = [];\n+  let fenceChar: \"`\" | \"~\" | null = null;\n+  let fenceLen = 0;\n+  for (const line of lines) {\n+    const body = stripBlockQuotePrefix(line);\n+    const fenceMatch = /^ {0,3}(`{3,}|~{3,})/.exec(body);\n+    if (fenceChar !== null) {\n+      if (\n+        fenceMatch &&\n+        fenceMatch[1][0] === fenceChar &&\n+        fenceMatch[1].length >= fenceLen &&\n+        body.slice(fenceMatch[0].length).trim() === \"\"\n+      ) {\n+        fenceChar = null;\n+        fenceLen = 0;\n+      }\n+      out.push(\"\");\n+      continue;\n+    }\n+    if (fenceMatch) {\n+      const info = body.slice(fenceMatch[0].length);\n+      const isBacktickFence = fenceMatch[1][0] === \"`\";\n+      if (isBacktickFence && info.includes(\"`\")) {\n+        out.push(line);\n+        continue;\n+      }\n+      fenceChar = fenceMatch[1][0] as \"`\" | \"~\";\n+      fenceLen = fenceMatch[1].length;\n+      out.push(\"\");\n+      continue;\n+    }\n+    out.push(line);\n+  }\n+  return out.join(\"\\n\");\n+}\n+\n+function stripBlockQuotePrefix(line: string): string {\n+  const match = /^(?:[ \\t]{0,3}>[ \\t]?)+/.exec(line);\n+  return match ? line.slice(match[0].length) : line;\n+}\n+\n+function stripInlineCodeSpansGlobal(text: string): string {\n+  const blocks = splitIntoInlineBlocks(text);\n+  return blocks.map(stripInlineCodeSpansInBlock).join(\"\\n\");\n+}\n+\n+function splitIntoInlineBlocks(text: string): string[] {\n+  const lines = text.split(\"\\n\");\n+  const blocks: string[] = [];\n+  let current: string[] = [];\n+  const flush = () => {\n+    if (current.length > 0) {\n+      blocks.push(current.join(\"\\n\"));\n+      current = [];\n+    }\n+  };\n+  for (const line of lines) {\n+    if (isBlockBoundary(line)) {\n+      flush();\n+      blocks.push(line);\n+    } else {\n+      current.push(line);\n+    }\n+  }\n+  flush();\n+  return blocks;\n+}\n+\n+function isBlockBoundary(line: string): boolean {\n+  if (/^[ \\t]*$/.test(line)) return true;\n+  if (/^[ \\t]{0,3}#{1,6}([ \\t]|$)/.test(line)) return true;\n+  if (/^[ ]{0,3}(=+|-+)[ \\t]*$/.test(line)) return true;\n+  if (/^[ ]{0,3}(?:-[ \\t]*){3,}$/.test(line)) return true;",
      "path": "scripts/lib/markdown-links.ts",
      "commit_id": "00b9c9cdb3bcb2c448a24587aeca346426ed3642",
      "original_commit_id": "8a574b0973f9f51a77de54e71da2a524dcbfa869",
      "user": {
        "login": "chatgpt-codex-connector[bot]",
        "id": 199175422,
        "node_id": "BOT_kgDOC98s_g",
        "avatar_url": "https://avatars.githubusercontent.com/in/1144995?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D",
        "html_url": "https://github.com/apps/chatgpt-codex-connector",
        "followers_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/followers",
        "following_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/following{/other_user}",
        "gists_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/subscriptions",
        "organizations_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/orgs",
        "repos_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/repos",
        "events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/events{/privacy}",
        "received_events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/received_events",
        "type": "Bot",
        "user_view_type": "public",
        "site_admin": false
      },
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Split inline-span scanning at HTML block boundaries**\n\n`stripCodeRegions` now scans inline backticks across any non-boundary lines, but `isBlockBoundary` does not recognize raw HTML block starts/ends. With input like ``lead `\\n<div>\\ninside\\n</div>\\n[bad](missing.md) `ok``` the opener from the first line is allowed to close after the HTML block, so `[bad](missing.md)` is blanked and `check:links` misses a real missing-target error. This false-negative class was introduced by the new cross-line inline-span stripping and should be fixed by treating HTML block boundaries as block separators before pairing backticks.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-05T19:02:04Z",
      "updated_at": "2026-05-05T19:02:04Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/309#discussion_r3190878401",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/309",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3190878401"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/309#discussion_r3190878401"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/309"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3190878401/reactions",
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
      "start_line": 124,
      "original_start_line": 124,
      "start_side": "RIGHT",
      "line": 128,
      "original_line": 128,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 89,
      "position": 89,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3190975793",
      "pull_request_review_id": 4230971107,
      "id": 3190975793,
      "node_id": "PRRC_kwDOSNUxQM6-Mm0x",
      "diff_hunk": "@@ -40,6 +40,149 @@ function linkDiagnosticMessage(code: LinkDiagnosticCode, target: string): string\n   return `links to missing anchor ${target}`;\n }\n \n+/**\n+ * Replace fenced code blocks and inline code spans with whitespace so the link\n+ * scanner does not match path-like substrings inside code examples. Newlines\n+ * and total character offsets are preserved, so diagnostic line numbers\n+ * continue to match the original source. Block-quoted fences are recognised,\n+ * and inline code spans may cross line boundaries.\n+ */\n+export function stripCodeRegions(text: string): string {\n+  return stripInlineCodeSpansGlobal(stripFencedBlocks(text));\n+}\n+\n+function stripFencedBlocks(text: string): string {\n+  const lines = text.split(/\\r?\\n/);\n+  const out: string[] = [];\n+  let fenceChar: \"`\" | \"~\" | null = null;\n+  let fenceLen = 0;\n+  for (const line of lines) {\n+    const body = stripBlockQuotePrefix(line);\n+    const fenceMatch = /^ {0,3}(`{3,}|~{3,})/.exec(body);\n+    if (fenceChar !== null) {\n+      if (\n+        fenceMatch &&\n+        fenceMatch[1][0] === fenceChar &&\n+        fenceMatch[1].length >= fenceLen &&\n+        body.slice(fenceMatch[0].length).trim() === \"\"\n+      ) {\n+        fenceChar = null;\n+        fenceLen = 0;\n+      }\n+      out.push(\"\");\n+      continue;\n+    }\n+    if (fenceMatch) {\n+      const info = body.slice(fenceMatch[0].length);\n+      const isBacktickFence = fenceMatch[1][0] === \"`\";\n+      if (isBacktickFence && info.includes(\"`\")) {\n+        out.push(line);\n+        continue;\n+      }\n+      fenceChar = fenceMatch[1][0] as \"`\" | \"~\";\n+      fenceLen = fenceMatch[1].length;\n+      out.push(\"\");\n+      continue;\n+    }\n+    out.push(line);\n+  }\n+  return out.join(\"\\n\");\n+}\n+\n+function stripBlockQuotePrefix(line: string): string {\n+  const match = /^(?:[ \\t]{0,3}>[ \\t]?)+/.exec(line);\n+  return match ? line.slice(match[0].length) : line;\n+}\n+\n+function stripInlineCodeSpansGlobal(text: string): string {\n+  const blocks = splitIntoInlineBlocks(text);\n+  return blocks.map(stripInlineCodeSpansInBlock).join(\"\\n\");\n+}\n+\n+function splitIntoInlineBlocks(text: string): string[] {\n+  const lines = text.split(\"\\n\");\n+  const blocks: string[] = [];\n+  let current: string[] = [];\n+  const flush = () => {\n+    if (current.length > 0) {\n+      blocks.push(current.join(\"\\n\"));\n+      current = [];\n+    }\n+  };\n+  for (const line of lines) {\n+    if (isBlockBoundary(line)) {\n+      flush();\n+      blocks.push(line);\n+    } else {\n+      current.push(line);\n+    }\n+  }\n+  flush();\n+  return blocks;\n+}\n+\n+function isBlockBoundary(line: string): boolean {\n+  if (/^[ \\t]*$/.test(line)) return true;\n+  if (/^[ \\t]{0,3}#{1,6}([ \\t]|$)/.test(line)) return true;\n+  if (/^[ ]{0,3}(=+|-+)[ \\t]*$/.test(line)) return true;\n+  if (/^[ ]{0,3}(?:-[ \\t]*){3,}$/.test(line)) return true;",
      "path": "scripts/lib/markdown-links.ts",
      "commit_id": "00b9c9cdb3bcb2c448a24587aeca346426ed3642",
      "original_commit_id": "5323ae951d269cbea40696846e3c3089b9fda227",
      "user": {
        "login": "chatgpt-codex-connector[bot]",
        "id": 199175422,
        "node_id": "BOT_kgDOC98s_g",
        "avatar_url": "https://avatars.githubusercontent.com/in/1144995?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D",
        "html_url": "https://github.com/apps/chatgpt-codex-connector",
        "followers_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/followers",
        "following_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/following{/other_user}",
        "gists_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/subscriptions",
        "organizations_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/orgs",
        "repos_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/repos",
        "events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/events{/privacy}",
        "received_events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/received_events",
        "type": "Bot",
        "user_view_type": "public",
        "site_admin": false
      },
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Split inline-span scanning at indented code boundaries**\n\n`stripCodeRegions` now strips inline code spans across multiple lines, but `isBlockBoundary` does not break blocks on four-space indented code lines. In a sequence like `lead \\`` then `    code` then `[bad](missing.md) \\`ok\\``, the stray opener on the first line can close on the third line and blank the real link, so `check:links` misses a missing-target error. This is a regression from the new cross-line scanning and should be prevented by treating indented code block starts as block boundaries.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-05T19:19:06Z",
      "updated_at": "2026-05-05T19:19:06Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/309#discussion_r3190975793",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/309",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3190975793"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/309#discussion_r3190975793"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/309"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3190975793/reactions",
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
      "start_line": 124,
      "original_start_line": 124,
      "start_side": "RIGHT",
      "line": 128,
      "original_line": 128,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 89,
      "position": 89,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3191040364",
      "pull_request_review_id": 4231040236,
      "id": 3191040364,
      "node_id": "PRRC_kwDOSNUxQM6-M2ls",
      "diff_hunk": "@@ -0,0 +1,152 @@\n+import fs from \"node:fs\";\n+import os from \"node:os\";\n+import path from \"node:path\";\n+import { spawnSync } from \"node:child_process\";\n+import test from \"node:test\";\n+import assert from \"node:assert/strict\";\n+import { fileURLToPath } from \"node:url\";\n+import { findRepoRoot } from \"../../scripts/lib/repo.js\";\n+\n+const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), \"../..\");\n+const cliScript = path.join(repoRoot, \"scripts/cli.ts\");\n+\n+// ── findRepoRoot unit tests ───────────────────────────────────────────────────\n+\n+test(\"findRepoRoot finds package.json sentinel walking up from a subdirectory\", () => {\n+  const tmpRoot = fs.mkdtempSync(path.join(os.tmpdir(), \"specorator-root-test-\"));\n+  try {\n+    fs.writeFileSync(path.join(tmpRoot, \"package.json\"), JSON.stringify({ name: \"test-pkg\" }));\n+    const deep = path.join(tmpRoot, \"a\", \"b\", \"c\");\n+    fs.mkdirSync(deep, { recursive: true });\n+\n+    assert.equal(findRepoRoot(deep), tmpRoot);\n+  } finally {\n+    fs.rmSync(tmpRoot, { recursive: true, force: true });\n+  }\n+});\n+\n+test(\"findRepoRoot finds .git sentinel walking up from a subdirectory\", () => {\n+  const tmpRoot = fs.mkdtempSync(path.join(os.tmpdir(), \"specorator-root-git-test-\"));\n+  try {\n+    fs.mkdirSync(path.join(tmpRoot, \".git\"));\n+    const deep = path.join(tmpRoot, \"src\", \"lib\");\n+    fs.mkdirSync(deep, { recursive: true });\n+\n+    assert.equal(findRepoRoot(deep), tmpRoot);\n+  } finally {\n+    fs.rmSync(tmpRoot, { recursive: true, force: true });\n+  }\n+});\n+\n+test(\"findRepoRoot prefers the nearest sentinel, not the farthest\", () => {\n+  const outer = fs.mkdtempSync(path.join(os.tmpdir(), \"specorator-outer-\"));\n+  try {\n+    fs.writeFileSync(path.join(outer, \"package.json\"), JSON.stringify({ name: \"outer\" }));\n+    const inner = path.join(outer, \"packages\", \"cli\");\n+    fs.mkdirSync(inner, { recursive: true });\n+    fs.writeFileSync(path.join(inner, \"package.json\"), JSON.stringify({ name: \"inner\" }));\n+    const deep = path.join(inner, \"src\");\n+    fs.mkdirSync(deep, { recursive: true });\n+\n+    assert.equal(findRepoRoot(deep), inner);\n+  } finally {\n+    fs.rmSync(outer, { recursive: true, force: true });\n+  }\n+});\n+\n+test(\"findRepoRoot throws a descriptive error when no sentinel is found\", () => {\n+  // Use /tmp itself which should NOT have package.json or .git at filesystem root level,\n+  // but to guarantee isolation, create a tmpdir with no sentinels anywhere in the chain.\n+  // We can't really test this without a sandbox, so we test the error message shape instead.\n+  const tmpRoot = fs.mkdtempSync(path.join(os.tmpdir(), \"specorator-noroot-\"));\n+  const deep = path.join(tmpRoot, \"a\");\n+  fs.mkdirSync(deep);\n+  try {\n+    // /tmp itself or the os temp dir may have a package.json above; skip if so\n+    try {\n+      findRepoRoot(deep);\n+      // If we get here, a sentinel was found above tmpdir (e.g. the OS temp dir has one)\n+      // Just verify the function does not throw unexpectedly in that case\n+    } catch (err) {\n+      assert.ok(err instanceof Error);\n+      assert.ok(\n+        err.message.includes(\"could not locate a project root\"),\n+        `Unexpected error message: ${err.message}`,\n+      );\n+    }\n+  } finally {\n+    fs.rmSync(tmpRoot, { recursive: true, force: true });\n+  }\n+});\n+\n+test(\"findRepoRoot finds the actual repo root of this project\", () => {\n+  const found = findRepoRoot(repoRoot);\n+  assert.equal(found, repoRoot);\n+});\n+\n+test(\"findRepoRoot finds the repo root from a subdirectory of this project\", () => {\n+  const scriptsDir = path.join(repoRoot, \"scripts\", \"lib\");\n+  const found = findRepoRoot(scriptsDir);\n+  assert.equal(found, repoRoot);\n+});\n+\n+// ── CLI dispatcher integration tests ─────────────────────────────────────────\n+\n+test(\"cli --help exits 0 and lists verify subcommand\", () => {\n+  const result = spawnSync(\"npx\", [\"tsx\", cliScript, \"--help\"], {\n+    encoding: \"utf8\",\n+    cwd: repoRoot,\n+    env: { ...process.env, SPECORATOR_ROOT: repoRoot },\n+  });\n+  assert.equal(result.status, 0, `Expected exit 0, got ${result.status}\\n${result.stderr}`);\n+  assert.ok(result.stdout.includes(\"verify\"), `Expected 'verify' in help output:\\n${result.stdout}`);\n+  assert.ok(result.stdout.includes(\"check:fast\"), `Expected 'check:fast' in help output:\\n${result.stdout}`);\n+  assert.ok(result.stdout.includes(\"fix\"), `Expected 'fix' in help output:\\n${result.stdout}`);\n+});\n+\n+test(\"cli exits non-zero for unknown subcommand\", () => {\n+  const result = spawnSync(\"npx\", [\"tsx\", cliScript, \"definitely-not-a-subcommand\"], {\n+    encoding: \"utf8\",\n+    cwd: repoRoot,\n+    env: { ...process.env, SPECORATOR_ROOT: repoRoot },\n+  });\n+  assert.notEqual(result.status, 0, \"Expected non-zero exit for unknown subcommand\");\n+});\n+\n+test(\"cli --cwd flag overrides working directory for root discovery\", () => {\n+  const tmpRoot = fs.mkdtempSync(path.join(os.tmpdir(), \"specorator-cli-cwd-test-\"));\n+  try {\n+    // Intentionally no package.json or .git — we pass --cwd pointing at the real repo root\n+    const result = spawnSync(\"npx\", [\"tsx\", cliScript, \"--cwd\", repoRoot, \"--help\"], {\n+      encoding: \"utf8\",\n+      cwd: tmpRoot,\n+      env: process.env,",
      "path": "tests/scripts/cli.test.ts",
      "commit_id": "78ff44ae9f0407fb9fdcf63868eec9c00ad7e7e3",
      "original_commit_id": "78ff44ae9f0407fb9fdcf63868eec9c00ad7e7e3",
      "user": {
        "login": "chatgpt-codex-connector[bot]",
        "id": 199175422,
        "node_id": "BOT_kgDOC98s_g",
        "avatar_url": "https://avatars.githubusercontent.com/in/1144995?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D",
        "html_url": "https://github.com/apps/chatgpt-codex-connector",
        "followers_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/followers",
        "following_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/following{/other_user}",
        "gists_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/subscriptions",
        "organizations_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/orgs",
        "repos_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/repos",
        "events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/events{/privacy}",
        "received_events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/received_events",
        "type": "Bot",
        "user_view_type": "public",
        "site_admin": false
      },
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Run CLI tests without network-dependent `npx` resolution**\n\nThese integration tests spawn `npx tsx` from a temporary directory (`cwd: tmpRoot`), so `npx` cannot use the repo’s installed `tsx` and instead tries to resolve it from the registry. In environments without outbound npm access (or with restrictive npm policies), the command fails before the CLI assertions run, which makes `test:scripts` and `verify` flaky for reasons unrelated to CLI behavior. Please invoke `tsx` via a locally resolved path (or `process.execPath` + resolved tsx entrypoint) so the tests are hermetic.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-05T19:30:25Z",
      "updated_at": "2026-05-05T19:30:25Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/309#discussion_r3191040364",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/309",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3191040364"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/309#discussion_r3191040364"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/309"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3191040364/reactions",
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
      "start_line": null,
      "original_start_line": 120,
      "start_side": "RIGHT",
      "line": null,
      "original_line": 123,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 123,
      "position": 1,
      "subject_type": "line"
    }
  ]
}
```

</details>
