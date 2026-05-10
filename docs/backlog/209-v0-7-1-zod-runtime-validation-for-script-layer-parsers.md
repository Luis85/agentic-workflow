---
number: 209
kind: issue
type: issue
type_locked: false
title: v0.7.1 — Zod runtime validation for script-layer parsers
aliases:
  - v0.7.1 — Zod runtime validation for script-layer parsers
state: open
state_reason: null
url: https://github.com/Luis85/agentic-workflow/issues/209
author: Luis85
labels:
  - enhancement
  - dependencies
  - area:scripts
  - roadmap
  - P2
  - v0.7.1
  - roadmap:automation-hardening
milestone: null
assignees: []
created_at: 2026-05-02T13:49:43Z
updated_at: 2026-05-05T18:49:00Z
closed_at: null
comments_count: 1
events_count: 7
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
  - dependencies
  - area:scripts
  - roadmap
  - P2
  - v0.7.1
  - roadmap:automation-hardening
  - kind/issue
  - type/issue
  - status/planned
---

# v0.7.1 — Zod runtime validation for script-layer parsers

Source: https://github.com/Luis85/agentic-workflow/issues/209

## Body

**v0.7.1 — Zod runtime validation for script-layer parsers**

Patch release of [v0.7](https://github.com/Luis85/agentic-workflow/issues/98). Adopts `zod ^4.x` as the first runtime dependency and migrates four `scripts/lib/` parsers from hand-rolled `typeof` guards to declarative schemas, preserving the stable `RELEASE_READINESS_*` and `RELEASE_PKG_*` diagnostic-code surfaces via a thin wrapper.

## Why

- Current `scripts/lib/` parsers validate input shapes with hand-rolled `typeof` ladders. Failures are noisy, error messages inconsistent, and TypeScript gets no inference from the validation logic.
- `package.json` `"files"` ships `scripts/` to consumers; today `dependencies` is empty. Any runtime guard imported by a shipped script must land in `dependencies`, not `devDependencies`.
- Stable `RELEASE_READINESS_*` and `RELEASE_PKG_*` diagnostic codes are a consumer-facing surface and must remain byte-identical.

See `specs/zod-script-validation/` (in-flight on branch `feat/zod-script-validation`).

## Scope

**In:**
- `scripts/lib/release-package-contract.ts` — inline schema, wrapper for `RELEASE_PKG_*`.
- `scripts/lib/release-readiness.ts` — sibling `release-readiness-schema.ts`, wrapper for `RELEASE_READINESS_*`. Semantic carve-outs (`checkTagAtMain`, quality-signal thresholds) remain imperative.
- `scripts/lib/spec-state.ts` — sibling `spec-state-schema.ts` + post-schema imperative consistency pass.
- `scripts/lib/traceability.ts` — inline regex schema for `area`.
- `scripts/lib/zod-diagnostic.ts` (new shared wrapper).
- `package.json` — `dependencies: { zod: ^4.0.0 }`; `npm-shrinkwrap.json` regen.
- `docs/specorator-product/tech.md` — first-runtime-dep note + ADR-0023 reference.

**Out (deferred):**
- Markdown frontmatter validation across the broader workflow artifact set.
- Replacing `parseSimpleYaml` (zod validates its `Record<string, unknown>` output).
- Renaming or reshaping any `RELEASE_READINESS_*` / `RELEASE_PKG_*` identifier.

## Spec artifacts (in worktree until merged)

- [`specs/zod-script-validation/idea.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/specs/zod-script-validation/idea.md) — IDEA-ZSV-001 (accepted).
- [`specs/zod-script-validation/research.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/specs/zod-script-validation/research.md) — RESEARCH-ZSV-001 (zod ^4 vs valibot vs assertShape, migration order, error format, test strategy).
- [`specs/zod-script-validation/requirements.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/specs/zod-script-validation/requirements.md) — PRD-ZSV-001 (13 EARS reqs, 5 NFRs, all `must`).
- [`specs/zod-script-validation/arc42-questionnaire.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/specs/zod-script-validation/arc42-questionnaire.md) — ARC42-ZSV-001 (answered).
- [`specs/zod-script-validation/design.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/specs/zod-script-validation/design.md) — DESIGN-ZSV-001 (Part C only; Parts A+B skipped).
- [`specs/zod-script-validation/spec.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/specs/zod-script-validation/spec.md) — SPECDOC-ZSV-001 (8 SPECs, 14 edge cases, 24 tests).
- [`specs/zod-script-validation/tasks.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/specs/zod-script-validation/tasks.md) — TASKS-ZSV-001 (14 tasks, tracer-bullet, 4 per-target slice pairs).
- [`docs/adr/0023-adopt-zod-as-first-runtime-dependency.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/docs/adr/0023-adopt-zod-as-first-runtime-dependency.md) — ADR-0023 (accepted).

## Migration order

1. `release-package-contract.ts` — cleanest, smallest surface.
2. `release-readiness.ts` — largest (six shape schemas + args).
3. `spec-state.ts` — cross-property consistency complexity.
4. `traceability.ts` — single regex.

Each per-target migration ships as one atomic commit (schema + wrapper integration + tests + parser refactor) per RISK-ZSV-004 mitigation.

## Definition of done (from tasks.md)

- All four target parsers route their shape validation through zod schemas.
- `RELEASE_READINESS_*` and `RELEASE_PKG_*` diagnostic codes byte-identical for all currently-tested fixtures (REQ-ZSV-005, REQ-ZSV-006).
- `npm run verify` green; `npm run test:scripts` green with all 24 `TEST-ZSV-NNN` cases added.
- `package.json` `dependencies` carries `zod ^4.0.0`; `npm-shrinkwrap.json` regenerated.
- `docs/specorator-product/tech.md` references ADR-0023 and notes first runtime dep.
- `npm run verify` wall-clock regression ≤ 5% vs pre-migration baseline (NFR-ZSV-001).

## Open follow-ups (non-blocking)

- Glossary entries for `Diagnostic`, `ZodError`, `wrapper`, `schema-conformance test` — flagged in `tasks.md`. Run `/glossary:new "<term>"` before broader cross-feature reuse if needed.

## Status

Currently on Stage 7 (Implementation), starting at T-ZSV-001 (dep-landing scaffolding slice). Worktree: `.worktrees/zod-script-validation/` on branch `feat/zod-script-validation`.

Parent: #98 (v0.7 epic).

## Comments

### Comment 4367347698

- Author: Luis85
- Created: 2026-05-03T22:37:50Z
- Updated: 2026-05-03T22:37:50Z
- URL: https://github.com/Luis85/agentic-workflow/issues/209#issuecomment-4367347698

Status refresh (2026-05-03): planning artifacts and ADR landed via #210, but the runtime parser migration is not complete. This remains open and is currently downstream of #292, because the quality-tooling blocker should be cleared before continuing non-urgent feature implementation.

## Issue Events

```json
[
  {
    "id": 25189826843,
    "node_id": "LE_lADOSNUxQM8AAAABBGq4js8AAAAF3W5BGw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25189826843",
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
    "created_at": "2026-05-05T18:49:00Z",
    "label": {
      "name": "roadmap:automation-hardening",
      "color": "22d3ee"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/209",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/209/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/209/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/209/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/209",
      "id": 4369070222,
      "node_id": "I_kwDOSNUxQM8AAAABBGq4jg",
      "number": 209,
      "title": "v0.7.1 — Zod runtime validation for script-layer parsers",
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
          "id": 10815538354,
          "node_id": "LA_kwDOSNUxQM8AAAAChKgEsg",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/dependencies",
          "name": "dependencies",
          "color": "0366d6",
          "default": false,
          "description": "Dependency updates"
        },
        {
          "id": 10815538356,
          "node_id": "LA_kwDOSNUxQM8AAAAChKgEtA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:scripts",
          "name": "area:scripts",
          "color": "5319e7",
          "default": false,
          "description": "Script tooling and verification"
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
          "id": 10845759289,
          "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
          "name": "P2",
          "color": "d93f0b",
          "default": false,
          "description": "High / next-up, important but not blocking"
        },
        {
          "id": 10845806063,
          "node_id": "LA_kwDOSNUxQM8AAAAChnXd7w",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/v0.7.1",
          "name": "v0.7.1",
          "color": "ededed",
          "default": false,
          "description": "v0.7.1 patch release"
        },
        {
          "id": 10872207947,
          "node_id": "LA_kwDOSNUxQM8AAAACiAi6Sw",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:automation-hardening",
          "name": "roadmap:automation-hardening",
          "color": "22d3ee",
          "default": false,
          "description": "v0.7 automation contract — registry, verify tiers, agent checks, Zod runtime validation"
        }
      ],
      "state": "open",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 1,
      "created_at": "2026-05-02T13:49:43Z",
      "updated_at": "2026-05-05T18:49:00Z",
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
      "body": "**v0.7.1 — Zod runtime validation for script-layer parsers**\n\nPatch release of [v0.7](https://github.com/Luis85/agentic-workflow/issues/98). Adopts `zod ^4.x` as the first runtime dependency and migrates four `scripts/lib/` parsers from hand-rolled `typeof` guards to declarative schemas, preserving the stable `RELEASE_READINESS_*` and `RELEASE_PKG_*` diagnostic-code surfaces via a thin wrapper.\n\n## Why\n\n- Current `scripts/lib/` parsers validate input shapes with hand-rolled `typeof` ladders. Failures are noisy, error messages inconsistent, and TypeScript gets no inference from the validation logic.\n- `package.json` `\"files\"` ships `scripts/` to consumers; today `dependencies` is empty. Any runtime guard imported by a shipped script must land in `dependencies`, not `devDependencies`.\n- Stable `RELEASE_READINESS_*` and `RELEASE_PKG_*` diagnostic codes are a consumer-facing surface and must remain byte-identical.\n\nSee `specs/zod-script-validation/` (in-flight on branch `feat/zod-script-validation`).\n\n## Scope\n\n**In:**\n- `scripts/lib/release-package-contract.ts` — inline schema, wrapper for `RELEASE_PKG_*`.\n- `scripts/lib/release-readiness.ts` — sibling `release-readiness-schema.ts`, wrapper for `RELEASE_READINESS_*`. Semantic carve-outs (`checkTagAtMain`, quality-signal thresholds) remain imperative.\n- `scripts/lib/spec-state.ts` — sibling `spec-state-schema.ts` + post-schema imperative consistency pass.\n- `scripts/lib/traceability.ts` — inline regex schema for `area`.\n- `scripts/lib/zod-diagnostic.ts` (new shared wrapper).\n- `package.json` — `dependencies: { zod: ^4.0.0 }`; `npm-shrinkwrap.json` regen.\n- `docs/specorator-product/tech.md` — first-runtime-dep note + ADR-0023 reference.\n\n**Out (deferred):**\n- Markdown frontmatter validation across the broader workflow artifact set.\n- Replacing `parseSimpleYaml` (zod validates its `Record<string, unknown>` output).\n- Renaming or reshaping any `RELEASE_READINESS_*` / `RELEASE_PKG_*` identifier.\n\n## Spec artifacts (in worktree until merged)\n\n- [`specs/zod-script-validation/idea.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/specs/zod-script-validation/idea.md) — IDEA-ZSV-001 (accepted).\n- [`specs/zod-script-validation/research.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/specs/zod-script-validation/research.md) — RESEARCH-ZSV-001 (zod ^4 vs valibot vs assertShape, migration order, error format, test strategy).\n- [`specs/zod-script-validation/requirements.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/specs/zod-script-validation/requirements.md) — PRD-ZSV-001 (13 EARS reqs, 5 NFRs, all `must`).\n- [`specs/zod-script-validation/arc42-questionnaire.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/specs/zod-script-validation/arc42-questionnaire.md) — ARC42-ZSV-001 (answered).\n- [`specs/zod-script-validation/design.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/specs/zod-script-validation/design.md) — DESIGN-ZSV-001 (Part C only; Parts A+B skipped).\n- [`specs/zod-script-validation/spec.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/specs/zod-script-validation/spec.md) — SPECDOC-ZSV-001 (8 SPECs, 14 edge cases, 24 tests).\n- [`specs/zod-script-validation/tasks.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/specs/zod-script-validation/tasks.md) — TASKS-ZSV-001 (14 tasks, tracer-bullet, 4 per-target slice pairs).\n- [`docs/adr/0023-adopt-zod-as-first-runtime-dependency.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/docs/adr/0023-adopt-zod-as-first-runtime-dependency.md) — ADR-0023 (accepted).\n\n## Migration order\n\n1. `release-package-contract.ts` — cleanest, smallest surface.\n2. `release-readiness.ts` — largest (six shape schemas + args).\n3. `spec-state.ts` — cross-property consistency complexity.\n4. `traceability.ts` — single regex.\n\nEach per-target migration ships as one atomic commit (schema + wrapper integration + tests + parser refactor) per RISK-ZSV-004 mitigation.\n\n## Definition of done (from tasks.md)\n\n- All four target parsers route their shape validation through zod schemas.\n- `RELEASE_READINESS_*` and `RELEASE_PKG_*` diagnostic codes byte-identical for all currently-tested fixtures (REQ-ZSV-005, REQ-ZSV-006).\n- `npm run verify` green; `npm run test:scripts` green with all 24 `TEST-ZSV-NNN` cases added.\n- `package.json` `dependencies` carries `zod ^4.0.0`; `npm-shrinkwrap.json` regenerated.\n- `docs/specorator-product/tech.md` references ADR-0023 and notes first runtime dep.\n- `npm run verify` wall-clock regression ≤ 5% vs pre-migration baseline (NFR-ZSV-001).\n\n## Open follow-ups (non-blocking)\n\n- Glossary entries for `Diagnostic`, `ZodError`, `wrapper`, `schema-conformance test` — flagged in `tasks.md`. Run `/glossary:new \"<term>\"` before broader cross-feature reuse if needed.\n\n## Status\n\nCurrently on Stage 7 (Implementation), starting at T-ZSV-001 (dep-landing scaffolding slice). Worktree: `.worktrees/zod-script-validation/` on branch `feat/zod-script-validation`.\n\nParent: #98 (v0.7 epic).",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/209/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/209/timeline",
      "performed_via_github_app": null,
      "state_reason": null,
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25094410488,
    "node_id": "LE_lADOSNUxQM8AAAABBGq4js8AAAAF175Q-A",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25094410488",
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
    "created_at": "2026-05-02T13:49:45Z",
    "label": {
      "name": "v0.7.1",
      "color": "ededed"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/209",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/209/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/209/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/209/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/209",
      "id": 4369070222,
      "node_id": "I_kwDOSNUxQM8AAAABBGq4jg",
      "number": 209,
      "title": "v0.7.1 — Zod runtime validation for script-layer parsers",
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
          "id": 10815538354,
          "node_id": "LA_kwDOSNUxQM8AAAAChKgEsg",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/dependencies",
          "name": "dependencies",
          "color": "0366d6",
          "default": false,
          "description": "Dependency updates"
        },
        {
          "id": 10815538356,
          "node_id": "LA_kwDOSNUxQM8AAAAChKgEtA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:scripts",
          "name": "area:scripts",
          "color": "5319e7",
          "default": false,
          "description": "Script tooling and verification"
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
          "id": 10845759289,
          "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
          "name": "P2",
          "color": "d93f0b",
          "default": false,
          "description": "High / next-up, important but not blocking"
        },
        {
          "id": 10845806063,
          "node_id": "LA_kwDOSNUxQM8AAAAChnXd7w",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/v0.7.1",
          "name": "v0.7.1",
          "color": "ededed",
          "default": false,
          "description": "v0.7.1 patch release"
        },
        {
          "id": 10872207947,
          "node_id": "LA_kwDOSNUxQM8AAAACiAi6Sw",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:automation-hardening",
          "name": "roadmap:automation-hardening",
          "color": "22d3ee",
          "default": false,
          "description": "v0.7 automation contract — registry, verify tiers, agent checks, Zod runtime validation"
        }
      ],
      "state": "open",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 1,
      "created_at": "2026-05-02T13:49:43Z",
      "updated_at": "2026-05-05T18:49:00Z",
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
      "body": "**v0.7.1 — Zod runtime validation for script-layer parsers**\n\nPatch release of [v0.7](https://github.com/Luis85/agentic-workflow/issues/98). Adopts `zod ^4.x` as the first runtime dependency and migrates four `scripts/lib/` parsers from hand-rolled `typeof` guards to declarative schemas, preserving the stable `RELEASE_READINESS_*` and `RELEASE_PKG_*` diagnostic-code surfaces via a thin wrapper.\n\n## Why\n\n- Current `scripts/lib/` parsers validate input shapes with hand-rolled `typeof` ladders. Failures are noisy, error messages inconsistent, and TypeScript gets no inference from the validation logic.\n- `package.json` `\"files\"` ships `scripts/` to consumers; today `dependencies` is empty. Any runtime guard imported by a shipped script must land in `dependencies`, not `devDependencies`.\n- Stable `RELEASE_READINESS_*` and `RELEASE_PKG_*` diagnostic codes are a consumer-facing surface and must remain byte-identical.\n\nSee `specs/zod-script-validation/` (in-flight on branch `feat/zod-script-validation`).\n\n## Scope\n\n**In:**\n- `scripts/lib/release-package-contract.ts` — inline schema, wrapper for `RELEASE_PKG_*`.\n- `scripts/lib/release-readiness.ts` — sibling `release-readiness-schema.ts`, wrapper for `RELEASE_READINESS_*`. Semantic carve-outs (`checkTagAtMain`, quality-signal thresholds) remain imperative.\n- `scripts/lib/spec-state.ts` — sibling `spec-state-schema.ts` + post-schema imperative consistency pass.\n- `scripts/lib/traceability.ts` — inline regex schema for `area`.\n- `scripts/lib/zod-diagnostic.ts` (new shared wrapper).\n- `package.json` — `dependencies: { zod: ^4.0.0 }`; `npm-shrinkwrap.json` regen.\n- `docs/specorator-product/tech.md` — first-runtime-dep note + ADR-0023 reference.\n\n**Out (deferred):**\n- Markdown frontmatter validation across the broader workflow artifact set.\n- Replacing `parseSimpleYaml` (zod validates its `Record<string, unknown>` output).\n- Renaming or reshaping any `RELEASE_READINESS_*` / `RELEASE_PKG_*` identifier.\n\n## Spec artifacts (in worktree until merged)\n\n- [`specs/zod-script-validation/idea.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/specs/zod-script-validation/idea.md) — IDEA-ZSV-001 (accepted).\n- [`specs/zod-script-validation/research.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/specs/zod-script-validation/research.md) — RESEARCH-ZSV-001 (zod ^4 vs valibot vs assertShape, migration order, error format, test strategy).\n- [`specs/zod-script-validation/requirements.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/specs/zod-script-validation/requirements.md) — PRD-ZSV-001 (13 EARS reqs, 5 NFRs, all `must`).\n- [`specs/zod-script-validation/arc42-questionnaire.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/specs/zod-script-validation/arc42-questionnaire.md) — ARC42-ZSV-001 (answered).\n- [`specs/zod-script-validation/design.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/specs/zod-script-validation/design.md) — DESIGN-ZSV-001 (Part C only; Parts A+B skipped).\n- [`specs/zod-script-validation/spec.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/specs/zod-script-validation/spec.md) — SPECDOC-ZSV-001 (8 SPECs, 14 edge cases, 24 tests).\n- [`specs/zod-script-validation/tasks.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/specs/zod-script-validation/tasks.md) — TASKS-ZSV-001 (14 tasks, tracer-bullet, 4 per-target slice pairs).\n- [`docs/adr/0023-adopt-zod-as-first-runtime-dependency.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/docs/adr/0023-adopt-zod-as-first-runtime-dependency.md) — ADR-0023 (accepted).\n\n## Migration order\n\n1. `release-package-contract.ts` — cleanest, smallest surface.\n2. `release-readiness.ts` — largest (six shape schemas + args).\n3. `spec-state.ts` — cross-property consistency complexity.\n4. `traceability.ts` — single regex.\n\nEach per-target migration ships as one atomic commit (schema + wrapper integration + tests + parser refactor) per RISK-ZSV-004 mitigation.\n\n## Definition of done (from tasks.md)\n\n- All four target parsers route their shape validation through zod schemas.\n- `RELEASE_READINESS_*` and `RELEASE_PKG_*` diagnostic codes byte-identical for all currently-tested fixtures (REQ-ZSV-005, REQ-ZSV-006).\n- `npm run verify` green; `npm run test:scripts` green with all 24 `TEST-ZSV-NNN` cases added.\n- `package.json` `dependencies` carries `zod ^4.0.0`; `npm-shrinkwrap.json` regenerated.\n- `docs/specorator-product/tech.md` references ADR-0023 and notes first runtime dep.\n- `npm run verify` wall-clock regression ≤ 5% vs pre-migration baseline (NFR-ZSV-001).\n\n## Open follow-ups (non-blocking)\n\n- Glossary entries for `Diagnostic`, `ZodError`, `wrapper`, `schema-conformance test` — flagged in `tasks.md`. Run `/glossary:new \"<term>\"` before broader cross-feature reuse if needed.\n\n## Status\n\nCurrently on Stage 7 (Implementation), starting at T-ZSV-001 (dep-landing scaffolding slice). Worktree: `.worktrees/zod-script-validation/` on branch `feat/zod-script-validation`.\n\nParent: #98 (v0.7 epic).",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/209/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/209/timeline",
      "performed_via_github_app": null,
      "state_reason": null,
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25094410472,
    "node_id": "LE_lADOSNUxQM8AAAABBGq4js8AAAAF175Q6A",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25094410472",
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
    "created_at": "2026-05-02T13:49:44Z",
    "label": {
      "name": "P2",
      "color": "d93f0b"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/209",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/209/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/209/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/209/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/209",
      "id": 4369070222,
      "node_id": "I_kwDOSNUxQM8AAAABBGq4jg",
      "number": 209,
      "title": "v0.7.1 — Zod runtime validation for script-layer parsers",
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
          "id": 10815538354,
          "node_id": "LA_kwDOSNUxQM8AAAAChKgEsg",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/dependencies",
          "name": "dependencies",
          "color": "0366d6",
          "default": false,
          "description": "Dependency updates"
        },
        {
          "id": 10815538356,
          "node_id": "LA_kwDOSNUxQM8AAAAChKgEtA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:scripts",
          "name": "area:scripts",
          "color": "5319e7",
          "default": false,
          "description": "Script tooling and verification"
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
          "id": 10845759289,
          "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
          "name": "P2",
          "color": "d93f0b",
          "default": false,
          "description": "High / next-up, important but not blocking"
        },
        {
          "id": 10845806063,
          "node_id": "LA_kwDOSNUxQM8AAAAChnXd7w",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/v0.7.1",
          "name": "v0.7.1",
          "color": "ededed",
          "default": false,
          "description": "v0.7.1 patch release"
        },
        {
          "id": 10872207947,
          "node_id": "LA_kwDOSNUxQM8AAAACiAi6Sw",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:automation-hardening",
          "name": "roadmap:automation-hardening",
          "color": "22d3ee",
          "default": false,
          "description": "v0.7 automation contract — registry, verify tiers, agent checks, Zod runtime validation"
        }
      ],
      "state": "open",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 1,
      "created_at": "2026-05-02T13:49:43Z",
      "updated_at": "2026-05-05T18:49:00Z",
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
      "body": "**v0.7.1 — Zod runtime validation for script-layer parsers**\n\nPatch release of [v0.7](https://github.com/Luis85/agentic-workflow/issues/98). Adopts `zod ^4.x` as the first runtime dependency and migrates four `scripts/lib/` parsers from hand-rolled `typeof` guards to declarative schemas, preserving the stable `RELEASE_READINESS_*` and `RELEASE_PKG_*` diagnostic-code surfaces via a thin wrapper.\n\n## Why\n\n- Current `scripts/lib/` parsers validate input shapes with hand-rolled `typeof` ladders. Failures are noisy, error messages inconsistent, and TypeScript gets no inference from the validation logic.\n- `package.json` `\"files\"` ships `scripts/` to consumers; today `dependencies` is empty. Any runtime guard imported by a shipped script must land in `dependencies`, not `devDependencies`.\n- Stable `RELEASE_READINESS_*` and `RELEASE_PKG_*` diagnostic codes are a consumer-facing surface and must remain byte-identical.\n\nSee `specs/zod-script-validation/` (in-flight on branch `feat/zod-script-validation`).\n\n## Scope\n\n**In:**\n- `scripts/lib/release-package-contract.ts` — inline schema, wrapper for `RELEASE_PKG_*`.\n- `scripts/lib/release-readiness.ts` — sibling `release-readiness-schema.ts`, wrapper for `RELEASE_READINESS_*`. Semantic carve-outs (`checkTagAtMain`, quality-signal thresholds) remain imperative.\n- `scripts/lib/spec-state.ts` — sibling `spec-state-schema.ts` + post-schema imperative consistency pass.\n- `scripts/lib/traceability.ts` — inline regex schema for `area`.\n- `scripts/lib/zod-diagnostic.ts` (new shared wrapper).\n- `package.json` — `dependencies: { zod: ^4.0.0 }`; `npm-shrinkwrap.json` regen.\n- `docs/specorator-product/tech.md` — first-runtime-dep note + ADR-0023 reference.\n\n**Out (deferred):**\n- Markdown frontmatter validation across the broader workflow artifact set.\n- Replacing `parseSimpleYaml` (zod validates its `Record<string, unknown>` output).\n- Renaming or reshaping any `RELEASE_READINESS_*` / `RELEASE_PKG_*` identifier.\n\n## Spec artifacts (in worktree until merged)\n\n- [`specs/zod-script-validation/idea.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/specs/zod-script-validation/idea.md) — IDEA-ZSV-001 (accepted).\n- [`specs/zod-script-validation/research.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/specs/zod-script-validation/research.md) — RESEARCH-ZSV-001 (zod ^4 vs valibot vs assertShape, migration order, error format, test strategy).\n- [`specs/zod-script-validation/requirements.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/specs/zod-script-validation/requirements.md) — PRD-ZSV-001 (13 EARS reqs, 5 NFRs, all `must`).\n- [`specs/zod-script-validation/arc42-questionnaire.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/specs/zod-script-validation/arc42-questionnaire.md) — ARC42-ZSV-001 (answered).\n- [`specs/zod-script-validation/design.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/specs/zod-script-validation/design.md) — DESIGN-ZSV-001 (Part C only; Parts A+B skipped).\n- [`specs/zod-script-validation/spec.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/specs/zod-script-validation/spec.md) — SPECDOC-ZSV-001 (8 SPECs, 14 edge cases, 24 tests).\n- [`specs/zod-script-validation/tasks.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/specs/zod-script-validation/tasks.md) — TASKS-ZSV-001 (14 tasks, tracer-bullet, 4 per-target slice pairs).\n- [`docs/adr/0023-adopt-zod-as-first-runtime-dependency.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/docs/adr/0023-adopt-zod-as-first-runtime-dependency.md) — ADR-0023 (accepted).\n\n## Migration order\n\n1. `release-package-contract.ts` — cleanest, smallest surface.\n2. `release-readiness.ts` — largest (six shape schemas + args).\n3. `spec-state.ts` — cross-property consistency complexity.\n4. `traceability.ts` — single regex.\n\nEach per-target migration ships as one atomic commit (schema + wrapper integration + tests + parser refactor) per RISK-ZSV-004 mitigation.\n\n## Definition of done (from tasks.md)\n\n- All four target parsers route their shape validation through zod schemas.\n- `RELEASE_READINESS_*` and `RELEASE_PKG_*` diagnostic codes byte-identical for all currently-tested fixtures (REQ-ZSV-005, REQ-ZSV-006).\n- `npm run verify` green; `npm run test:scripts` green with all 24 `TEST-ZSV-NNN` cases added.\n- `package.json` `dependencies` carries `zod ^4.0.0`; `npm-shrinkwrap.json` regenerated.\n- `docs/specorator-product/tech.md` references ADR-0023 and notes first runtime dep.\n- `npm run verify` wall-clock regression ≤ 5% vs pre-migration baseline (NFR-ZSV-001).\n\n## Open follow-ups (non-blocking)\n\n- Glossary entries for `Diagnostic`, `ZodError`, `wrapper`, `schema-conformance test` — flagged in `tasks.md`. Run `/glossary:new \"<term>\"` before broader cross-feature reuse if needed.\n\n## Status\n\nCurrently on Stage 7 (Implementation), starting at T-ZSV-001 (dep-landing scaffolding slice). Worktree: `.worktrees/zod-script-validation/` on branch `feat/zod-script-validation`.\n\nParent: #98 (v0.7 epic).",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/209/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/209/timeline",
      "performed_via_github_app": null,
      "state_reason": null,
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25094410460,
    "node_id": "LE_lADOSNUxQM8AAAABBGq4js8AAAAF175Q3A",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25094410460",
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
    "created_at": "2026-05-02T13:49:44Z",
    "label": {
      "name": "roadmap",
      "color": "5319e7"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/209",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/209/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/209/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/209/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/209",
      "id": 4369070222,
      "node_id": "I_kwDOSNUxQM8AAAABBGq4jg",
      "number": 209,
      "title": "v0.7.1 — Zod runtime validation for script-layer parsers",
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
          "id": 10815538354,
          "node_id": "LA_kwDOSNUxQM8AAAAChKgEsg",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/dependencies",
          "name": "dependencies",
          "color": "0366d6",
          "default": false,
          "description": "Dependency updates"
        },
        {
          "id": 10815538356,
          "node_id": "LA_kwDOSNUxQM8AAAAChKgEtA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:scripts",
          "name": "area:scripts",
          "color": "5319e7",
          "default": false,
          "description": "Script tooling and verification"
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
          "id": 10845759289,
          "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
          "name": "P2",
          "color": "d93f0b",
          "default": false,
          "description": "High / next-up, important but not blocking"
        },
        {
          "id": 10845806063,
          "node_id": "LA_kwDOSNUxQM8AAAAChnXd7w",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/v0.7.1",
          "name": "v0.7.1",
          "color": "ededed",
          "default": false,
          "description": "v0.7.1 patch release"
        },
        {
          "id": 10872207947,
          "node_id": "LA_kwDOSNUxQM8AAAACiAi6Sw",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:automation-hardening",
          "name": "roadmap:automation-hardening",
          "color": "22d3ee",
          "default": false,
          "description": "v0.7 automation contract — registry, verify tiers, agent checks, Zod runtime validation"
        }
      ],
      "state": "open",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 1,
      "created_at": "2026-05-02T13:49:43Z",
      "updated_at": "2026-05-05T18:49:00Z",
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
      "body": "**v0.7.1 — Zod runtime validation for script-layer parsers**\n\nPatch release of [v0.7](https://github.com/Luis85/agentic-workflow/issues/98). Adopts `zod ^4.x` as the first runtime dependency and migrates four `scripts/lib/` parsers from hand-rolled `typeof` guards to declarative schemas, preserving the stable `RELEASE_READINESS_*` and `RELEASE_PKG_*` diagnostic-code surfaces via a thin wrapper.\n\n## Why\n\n- Current `scripts/lib/` parsers validate input shapes with hand-rolled `typeof` ladders. Failures are noisy, error messages inconsistent, and TypeScript gets no inference from the validation logic.\n- `package.json` `\"files\"` ships `scripts/` to consumers; today `dependencies` is empty. Any runtime guard imported by a shipped script must land in `dependencies`, not `devDependencies`.\n- Stable `RELEASE_READINESS_*` and `RELEASE_PKG_*` diagnostic codes are a consumer-facing surface and must remain byte-identical.\n\nSee `specs/zod-script-validation/` (in-flight on branch `feat/zod-script-validation`).\n\n## Scope\n\n**In:**\n- `scripts/lib/release-package-contract.ts` — inline schema, wrapper for `RELEASE_PKG_*`.\n- `scripts/lib/release-readiness.ts` — sibling `release-readiness-schema.ts`, wrapper for `RELEASE_READINESS_*`. Semantic carve-outs (`checkTagAtMain`, quality-signal thresholds) remain imperative.\n- `scripts/lib/spec-state.ts` — sibling `spec-state-schema.ts` + post-schema imperative consistency pass.\n- `scripts/lib/traceability.ts` — inline regex schema for `area`.\n- `scripts/lib/zod-diagnostic.ts` (new shared wrapper).\n- `package.json` — `dependencies: { zod: ^4.0.0 }`; `npm-shrinkwrap.json` regen.\n- `docs/specorator-product/tech.md` — first-runtime-dep note + ADR-0023 reference.\n\n**Out (deferred):**\n- Markdown frontmatter validation across the broader workflow artifact set.\n- Replacing `parseSimpleYaml` (zod validates its `Record<string, unknown>` output).\n- Renaming or reshaping any `RELEASE_READINESS_*` / `RELEASE_PKG_*` identifier.\n\n## Spec artifacts (in worktree until merged)\n\n- [`specs/zod-script-validation/idea.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/specs/zod-script-validation/idea.md) — IDEA-ZSV-001 (accepted).\n- [`specs/zod-script-validation/research.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/specs/zod-script-validation/research.md) — RESEARCH-ZSV-001 (zod ^4 vs valibot vs assertShape, migration order, error format, test strategy).\n- [`specs/zod-script-validation/requirements.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/specs/zod-script-validation/requirements.md) — PRD-ZSV-001 (13 EARS reqs, 5 NFRs, all `must`).\n- [`specs/zod-script-validation/arc42-questionnaire.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/specs/zod-script-validation/arc42-questionnaire.md) — ARC42-ZSV-001 (answered).\n- [`specs/zod-script-validation/design.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/specs/zod-script-validation/design.md) — DESIGN-ZSV-001 (Part C only; Parts A+B skipped).\n- [`specs/zod-script-validation/spec.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/specs/zod-script-validation/spec.md) — SPECDOC-ZSV-001 (8 SPECs, 14 edge cases, 24 tests).\n- [`specs/zod-script-validation/tasks.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/specs/zod-script-validation/tasks.md) — TASKS-ZSV-001 (14 tasks, tracer-bullet, 4 per-target slice pairs).\n- [`docs/adr/0023-adopt-zod-as-first-runtime-dependency.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/docs/adr/0023-adopt-zod-as-first-runtime-dependency.md) — ADR-0023 (accepted).\n\n## Migration order\n\n1. `release-package-contract.ts` — cleanest, smallest surface.\n2. `release-readiness.ts` — largest (six shape schemas + args).\n3. `spec-state.ts` — cross-property consistency complexity.\n4. `traceability.ts` — single regex.\n\nEach per-target migration ships as one atomic commit (schema + wrapper integration + tests + parser refactor) per RISK-ZSV-004 mitigation.\n\n## Definition of done (from tasks.md)\n\n- All four target parsers route their shape validation through zod schemas.\n- `RELEASE_READINESS_*` and `RELEASE_PKG_*` diagnostic codes byte-identical for all currently-tested fixtures (REQ-ZSV-005, REQ-ZSV-006).\n- `npm run verify` green; `npm run test:scripts` green with all 24 `TEST-ZSV-NNN` cases added.\n- `package.json` `dependencies` carries `zod ^4.0.0`; `npm-shrinkwrap.json` regenerated.\n- `docs/specorator-product/tech.md` references ADR-0023 and notes first runtime dep.\n- `npm run verify` wall-clock regression ≤ 5% vs pre-migration baseline (NFR-ZSV-001).\n\n## Open follow-ups (non-blocking)\n\n- Glossary entries for `Diagnostic`, `ZodError`, `wrapper`, `schema-conformance test` — flagged in `tasks.md`. Run `/glossary:new \"<term>\"` before broader cross-feature reuse if needed.\n\n## Status\n\nCurrently on Stage 7 (Implementation), starting at T-ZSV-001 (dep-landing scaffolding slice). Worktree: `.worktrees/zod-script-validation/` on branch `feat/zod-script-validation`.\n\nParent: #98 (v0.7 epic).",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/209/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/209/timeline",
      "performed_via_github_app": null,
      "state_reason": null,
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25094410438,
    "node_id": "LE_lADOSNUxQM8AAAABBGq4js8AAAAF175Qxg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25094410438",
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
    "created_at": "2026-05-02T13:49:44Z",
    "label": {
      "name": "area:scripts",
      "color": "5319e7"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/209",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/209/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/209/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/209/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/209",
      "id": 4369070222,
      "node_id": "I_kwDOSNUxQM8AAAABBGq4jg",
      "number": 209,
      "title": "v0.7.1 — Zod runtime validation for script-layer parsers",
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
          "id": 10815538354,
          "node_id": "LA_kwDOSNUxQM8AAAAChKgEsg",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/dependencies",
          "name": "dependencies",
          "color": "0366d6",
          "default": false,
          "description": "Dependency updates"
        },
        {
          "id": 10815538356,
          "node_id": "LA_kwDOSNUxQM8AAAAChKgEtA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:scripts",
          "name": "area:scripts",
          "color": "5319e7",
          "default": false,
          "description": "Script tooling and verification"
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
          "id": 10845759289,
          "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
          "name": "P2",
          "color": "d93f0b",
          "default": false,
          "description": "High / next-up, important but not blocking"
        },
        {
          "id": 10845806063,
          "node_id": "LA_kwDOSNUxQM8AAAAChnXd7w",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/v0.7.1",
          "name": "v0.7.1",
          "color": "ededed",
          "default": false,
          "description": "v0.7.1 patch release"
        },
        {
          "id": 10872207947,
          "node_id": "LA_kwDOSNUxQM8AAAACiAi6Sw",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:automation-hardening",
          "name": "roadmap:automation-hardening",
          "color": "22d3ee",
          "default": false,
          "description": "v0.7 automation contract — registry, verify tiers, agent checks, Zod runtime validation"
        }
      ],
      "state": "open",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 1,
      "created_at": "2026-05-02T13:49:43Z",
      "updated_at": "2026-05-05T18:49:00Z",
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
      "body": "**v0.7.1 — Zod runtime validation for script-layer parsers**\n\nPatch release of [v0.7](https://github.com/Luis85/agentic-workflow/issues/98). Adopts `zod ^4.x` as the first runtime dependency and migrates four `scripts/lib/` parsers from hand-rolled `typeof` guards to declarative schemas, preserving the stable `RELEASE_READINESS_*` and `RELEASE_PKG_*` diagnostic-code surfaces via a thin wrapper.\n\n## Why\n\n- Current `scripts/lib/` parsers validate input shapes with hand-rolled `typeof` ladders. Failures are noisy, error messages inconsistent, and TypeScript gets no inference from the validation logic.\n- `package.json` `\"files\"` ships `scripts/` to consumers; today `dependencies` is empty. Any runtime guard imported by a shipped script must land in `dependencies`, not `devDependencies`.\n- Stable `RELEASE_READINESS_*` and `RELEASE_PKG_*` diagnostic codes are a consumer-facing surface and must remain byte-identical.\n\nSee `specs/zod-script-validation/` (in-flight on branch `feat/zod-script-validation`).\n\n## Scope\n\n**In:**\n- `scripts/lib/release-package-contract.ts` — inline schema, wrapper for `RELEASE_PKG_*`.\n- `scripts/lib/release-readiness.ts` — sibling `release-readiness-schema.ts`, wrapper for `RELEASE_READINESS_*`. Semantic carve-outs (`checkTagAtMain`, quality-signal thresholds) remain imperative.\n- `scripts/lib/spec-state.ts` — sibling `spec-state-schema.ts` + post-schema imperative consistency pass.\n- `scripts/lib/traceability.ts` — inline regex schema for `area`.\n- `scripts/lib/zod-diagnostic.ts` (new shared wrapper).\n- `package.json` — `dependencies: { zod: ^4.0.0 }`; `npm-shrinkwrap.json` regen.\n- `docs/specorator-product/tech.md` — first-runtime-dep note + ADR-0023 reference.\n\n**Out (deferred):**\n- Markdown frontmatter validation across the broader workflow artifact set.\n- Replacing `parseSimpleYaml` (zod validates its `Record<string, unknown>` output).\n- Renaming or reshaping any `RELEASE_READINESS_*` / `RELEASE_PKG_*` identifier.\n\n## Spec artifacts (in worktree until merged)\n\n- [`specs/zod-script-validation/idea.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/specs/zod-script-validation/idea.md) — IDEA-ZSV-001 (accepted).\n- [`specs/zod-script-validation/research.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/specs/zod-script-validation/research.md) — RESEARCH-ZSV-001 (zod ^4 vs valibot vs assertShape, migration order, error format, test strategy).\n- [`specs/zod-script-validation/requirements.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/specs/zod-script-validation/requirements.md) — PRD-ZSV-001 (13 EARS reqs, 5 NFRs, all `must`).\n- [`specs/zod-script-validation/arc42-questionnaire.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/specs/zod-script-validation/arc42-questionnaire.md) — ARC42-ZSV-001 (answered).\n- [`specs/zod-script-validation/design.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/specs/zod-script-validation/design.md) — DESIGN-ZSV-001 (Part C only; Parts A+B skipped).\n- [`specs/zod-script-validation/spec.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/specs/zod-script-validation/spec.md) — SPECDOC-ZSV-001 (8 SPECs, 14 edge cases, 24 tests).\n- [`specs/zod-script-validation/tasks.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/specs/zod-script-validation/tasks.md) — TASKS-ZSV-001 (14 tasks, tracer-bullet, 4 per-target slice pairs).\n- [`docs/adr/0023-adopt-zod-as-first-runtime-dependency.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/docs/adr/0023-adopt-zod-as-first-runtime-dependency.md) — ADR-0023 (accepted).\n\n## Migration order\n\n1. `release-package-contract.ts` — cleanest, smallest surface.\n2. `release-readiness.ts` — largest (six shape schemas + args).\n3. `spec-state.ts` — cross-property consistency complexity.\n4. `traceability.ts` — single regex.\n\nEach per-target migration ships as one atomic commit (schema + wrapper integration + tests + parser refactor) per RISK-ZSV-004 mitigation.\n\n## Definition of done (from tasks.md)\n\n- All four target parsers route their shape validation through zod schemas.\n- `RELEASE_READINESS_*` and `RELEASE_PKG_*` diagnostic codes byte-identical for all currently-tested fixtures (REQ-ZSV-005, REQ-ZSV-006).\n- `npm run verify` green; `npm run test:scripts` green with all 24 `TEST-ZSV-NNN` cases added.\n- `package.json` `dependencies` carries `zod ^4.0.0`; `npm-shrinkwrap.json` regenerated.\n- `docs/specorator-product/tech.md` references ADR-0023 and notes first runtime dep.\n- `npm run verify` wall-clock regression ≤ 5% vs pre-migration baseline (NFR-ZSV-001).\n\n## Open follow-ups (non-blocking)\n\n- Glossary entries for `Diagnostic`, `ZodError`, `wrapper`, `schema-conformance test` — flagged in `tasks.md`. Run `/glossary:new \"<term>\"` before broader cross-feature reuse if needed.\n\n## Status\n\nCurrently on Stage 7 (Implementation), starting at T-ZSV-001 (dep-landing scaffolding slice). Worktree: `.worktrees/zod-script-validation/` on branch `feat/zod-script-validation`.\n\nParent: #98 (v0.7 epic).",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/209/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/209/timeline",
      "performed_via_github_app": null,
      "state_reason": null,
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25094410426,
    "node_id": "LE_lADOSNUxQM8AAAABBGq4js8AAAAF175Qug",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25094410426",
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
    "created_at": "2026-05-02T13:49:44Z",
    "label": {
      "name": "dependencies",
      "color": "0366d6"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/209",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/209/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/209/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/209/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/209",
      "id": 4369070222,
      "node_id": "I_kwDOSNUxQM8AAAABBGq4jg",
      "number": 209,
      "title": "v0.7.1 — Zod runtime validation for script-layer parsers",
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
          "id": 10815538354,
          "node_id": "LA_kwDOSNUxQM8AAAAChKgEsg",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/dependencies",
          "name": "dependencies",
          "color": "0366d6",
          "default": false,
          "description": "Dependency updates"
        },
        {
          "id": 10815538356,
          "node_id": "LA_kwDOSNUxQM8AAAAChKgEtA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:scripts",
          "name": "area:scripts",
          "color": "5319e7",
          "default": false,
          "description": "Script tooling and verification"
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
          "id": 10845759289,
          "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
          "name": "P2",
          "color": "d93f0b",
          "default": false,
          "description": "High / next-up, important but not blocking"
        },
        {
          "id": 10845806063,
          "node_id": "LA_kwDOSNUxQM8AAAAChnXd7w",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/v0.7.1",
          "name": "v0.7.1",
          "color": "ededed",
          "default": false,
          "description": "v0.7.1 patch release"
        },
        {
          "id": 10872207947,
          "node_id": "LA_kwDOSNUxQM8AAAACiAi6Sw",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:automation-hardening",
          "name": "roadmap:automation-hardening",
          "color": "22d3ee",
          "default": false,
          "description": "v0.7 automation contract — registry, verify tiers, agent checks, Zod runtime validation"
        }
      ],
      "state": "open",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 1,
      "created_at": "2026-05-02T13:49:43Z",
      "updated_at": "2026-05-05T18:49:00Z",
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
      "body": "**v0.7.1 — Zod runtime validation for script-layer parsers**\n\nPatch release of [v0.7](https://github.com/Luis85/agentic-workflow/issues/98). Adopts `zod ^4.x` as the first runtime dependency and migrates four `scripts/lib/` parsers from hand-rolled `typeof` guards to declarative schemas, preserving the stable `RELEASE_READINESS_*` and `RELEASE_PKG_*` diagnostic-code surfaces via a thin wrapper.\n\n## Why\n\n- Current `scripts/lib/` parsers validate input shapes with hand-rolled `typeof` ladders. Failures are noisy, error messages inconsistent, and TypeScript gets no inference from the validation logic.\n- `package.json` `\"files\"` ships `scripts/` to consumers; today `dependencies` is empty. Any runtime guard imported by a shipped script must land in `dependencies`, not `devDependencies`.\n- Stable `RELEASE_READINESS_*` and `RELEASE_PKG_*` diagnostic codes are a consumer-facing surface and must remain byte-identical.\n\nSee `specs/zod-script-validation/` (in-flight on branch `feat/zod-script-validation`).\n\n## Scope\n\n**In:**\n- `scripts/lib/release-package-contract.ts` — inline schema, wrapper for `RELEASE_PKG_*`.\n- `scripts/lib/release-readiness.ts` — sibling `release-readiness-schema.ts`, wrapper for `RELEASE_READINESS_*`. Semantic carve-outs (`checkTagAtMain`, quality-signal thresholds) remain imperative.\n- `scripts/lib/spec-state.ts` — sibling `spec-state-schema.ts` + post-schema imperative consistency pass.\n- `scripts/lib/traceability.ts` — inline regex schema for `area`.\n- `scripts/lib/zod-diagnostic.ts` (new shared wrapper).\n- `package.json` — `dependencies: { zod: ^4.0.0 }`; `npm-shrinkwrap.json` regen.\n- `docs/specorator-product/tech.md` — first-runtime-dep note + ADR-0023 reference.\n\n**Out (deferred):**\n- Markdown frontmatter validation across the broader workflow artifact set.\n- Replacing `parseSimpleYaml` (zod validates its `Record<string, unknown>` output).\n- Renaming or reshaping any `RELEASE_READINESS_*` / `RELEASE_PKG_*` identifier.\n\n## Spec artifacts (in worktree until merged)\n\n- [`specs/zod-script-validation/idea.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/specs/zod-script-validation/idea.md) — IDEA-ZSV-001 (accepted).\n- [`specs/zod-script-validation/research.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/specs/zod-script-validation/research.md) — RESEARCH-ZSV-001 (zod ^4 vs valibot vs assertShape, migration order, error format, test strategy).\n- [`specs/zod-script-validation/requirements.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/specs/zod-script-validation/requirements.md) — PRD-ZSV-001 (13 EARS reqs, 5 NFRs, all `must`).\n- [`specs/zod-script-validation/arc42-questionnaire.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/specs/zod-script-validation/arc42-questionnaire.md) — ARC42-ZSV-001 (answered).\n- [`specs/zod-script-validation/design.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/specs/zod-script-validation/design.md) — DESIGN-ZSV-001 (Part C only; Parts A+B skipped).\n- [`specs/zod-script-validation/spec.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/specs/zod-script-validation/spec.md) — SPECDOC-ZSV-001 (8 SPECs, 14 edge cases, 24 tests).\n- [`specs/zod-script-validation/tasks.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/specs/zod-script-validation/tasks.md) — TASKS-ZSV-001 (14 tasks, tracer-bullet, 4 per-target slice pairs).\n- [`docs/adr/0023-adopt-zod-as-first-runtime-dependency.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/docs/adr/0023-adopt-zod-as-first-runtime-dependency.md) — ADR-0023 (accepted).\n\n## Migration order\n\n1. `release-package-contract.ts` — cleanest, smallest surface.\n2. `release-readiness.ts` — largest (six shape schemas + args).\n3. `spec-state.ts` — cross-property consistency complexity.\n4. `traceability.ts` — single regex.\n\nEach per-target migration ships as one atomic commit (schema + wrapper integration + tests + parser refactor) per RISK-ZSV-004 mitigation.\n\n## Definition of done (from tasks.md)\n\n- All four target parsers route their shape validation through zod schemas.\n- `RELEASE_READINESS_*` and `RELEASE_PKG_*` diagnostic codes byte-identical for all currently-tested fixtures (REQ-ZSV-005, REQ-ZSV-006).\n- `npm run verify` green; `npm run test:scripts` green with all 24 `TEST-ZSV-NNN` cases added.\n- `package.json` `dependencies` carries `zod ^4.0.0`; `npm-shrinkwrap.json` regenerated.\n- `docs/specorator-product/tech.md` references ADR-0023 and notes first runtime dep.\n- `npm run verify` wall-clock regression ≤ 5% vs pre-migration baseline (NFR-ZSV-001).\n\n## Open follow-ups (non-blocking)\n\n- Glossary entries for `Diagnostic`, `ZodError`, `wrapper`, `schema-conformance test` — flagged in `tasks.md`. Run `/glossary:new \"<term>\"` before broader cross-feature reuse if needed.\n\n## Status\n\nCurrently on Stage 7 (Implementation), starting at T-ZSV-001 (dep-landing scaffolding slice). Worktree: `.worktrees/zod-script-validation/` on branch `feat/zod-script-validation`.\n\nParent: #98 (v0.7 epic).",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/209/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/209/timeline",
      "performed_via_github_app": null,
      "state_reason": null,
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25094410416,
    "node_id": "LE_lADOSNUxQM8AAAABBGq4js8AAAAF175QsA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25094410416",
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
    "created_at": "2026-05-02T13:49:44Z",
    "label": {
      "name": "enhancement",
      "color": "a2eeef"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/209",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/209/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/209/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/209/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/209",
      "id": 4369070222,
      "node_id": "I_kwDOSNUxQM8AAAABBGq4jg",
      "number": 209,
      "title": "v0.7.1 — Zod runtime validation for script-layer parsers",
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
          "id": 10815538354,
          "node_id": "LA_kwDOSNUxQM8AAAAChKgEsg",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/dependencies",
          "name": "dependencies",
          "color": "0366d6",
          "default": false,
          "description": "Dependency updates"
        },
        {
          "id": 10815538356,
          "node_id": "LA_kwDOSNUxQM8AAAAChKgEtA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:scripts",
          "name": "area:scripts",
          "color": "5319e7",
          "default": false,
          "description": "Script tooling and verification"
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
          "id": 10845759289,
          "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
          "name": "P2",
          "color": "d93f0b",
          "default": false,
          "description": "High / next-up, important but not blocking"
        },
        {
          "id": 10845806063,
          "node_id": "LA_kwDOSNUxQM8AAAAChnXd7w",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/v0.7.1",
          "name": "v0.7.1",
          "color": "ededed",
          "default": false,
          "description": "v0.7.1 patch release"
        },
        {
          "id": 10872207947,
          "node_id": "LA_kwDOSNUxQM8AAAACiAi6Sw",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:automation-hardening",
          "name": "roadmap:automation-hardening",
          "color": "22d3ee",
          "default": false,
          "description": "v0.7 automation contract — registry, verify tiers, agent checks, Zod runtime validation"
        }
      ],
      "state": "open",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 1,
      "created_at": "2026-05-02T13:49:43Z",
      "updated_at": "2026-05-05T18:49:00Z",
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
      "body": "**v0.7.1 — Zod runtime validation for script-layer parsers**\n\nPatch release of [v0.7](https://github.com/Luis85/agentic-workflow/issues/98). Adopts `zod ^4.x` as the first runtime dependency and migrates four `scripts/lib/` parsers from hand-rolled `typeof` guards to declarative schemas, preserving the stable `RELEASE_READINESS_*` and `RELEASE_PKG_*` diagnostic-code surfaces via a thin wrapper.\n\n## Why\n\n- Current `scripts/lib/` parsers validate input shapes with hand-rolled `typeof` ladders. Failures are noisy, error messages inconsistent, and TypeScript gets no inference from the validation logic.\n- `package.json` `\"files\"` ships `scripts/` to consumers; today `dependencies` is empty. Any runtime guard imported by a shipped script must land in `dependencies`, not `devDependencies`.\n- Stable `RELEASE_READINESS_*` and `RELEASE_PKG_*` diagnostic codes are a consumer-facing surface and must remain byte-identical.\n\nSee `specs/zod-script-validation/` (in-flight on branch `feat/zod-script-validation`).\n\n## Scope\n\n**In:**\n- `scripts/lib/release-package-contract.ts` — inline schema, wrapper for `RELEASE_PKG_*`.\n- `scripts/lib/release-readiness.ts` — sibling `release-readiness-schema.ts`, wrapper for `RELEASE_READINESS_*`. Semantic carve-outs (`checkTagAtMain`, quality-signal thresholds) remain imperative.\n- `scripts/lib/spec-state.ts` — sibling `spec-state-schema.ts` + post-schema imperative consistency pass.\n- `scripts/lib/traceability.ts` — inline regex schema for `area`.\n- `scripts/lib/zod-diagnostic.ts` (new shared wrapper).\n- `package.json` — `dependencies: { zod: ^4.0.0 }`; `npm-shrinkwrap.json` regen.\n- `docs/specorator-product/tech.md` — first-runtime-dep note + ADR-0023 reference.\n\n**Out (deferred):**\n- Markdown frontmatter validation across the broader workflow artifact set.\n- Replacing `parseSimpleYaml` (zod validates its `Record<string, unknown>` output).\n- Renaming or reshaping any `RELEASE_READINESS_*` / `RELEASE_PKG_*` identifier.\n\n## Spec artifacts (in worktree until merged)\n\n- [`specs/zod-script-validation/idea.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/specs/zod-script-validation/idea.md) — IDEA-ZSV-001 (accepted).\n- [`specs/zod-script-validation/research.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/specs/zod-script-validation/research.md) — RESEARCH-ZSV-001 (zod ^4 vs valibot vs assertShape, migration order, error format, test strategy).\n- [`specs/zod-script-validation/requirements.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/specs/zod-script-validation/requirements.md) — PRD-ZSV-001 (13 EARS reqs, 5 NFRs, all `must`).\n- [`specs/zod-script-validation/arc42-questionnaire.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/specs/zod-script-validation/arc42-questionnaire.md) — ARC42-ZSV-001 (answered).\n- [`specs/zod-script-validation/design.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/specs/zod-script-validation/design.md) — DESIGN-ZSV-001 (Part C only; Parts A+B skipped).\n- [`specs/zod-script-validation/spec.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/specs/zod-script-validation/spec.md) — SPECDOC-ZSV-001 (8 SPECs, 14 edge cases, 24 tests).\n- [`specs/zod-script-validation/tasks.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/specs/zod-script-validation/tasks.md) — TASKS-ZSV-001 (14 tasks, tracer-bullet, 4 per-target slice pairs).\n- [`docs/adr/0023-adopt-zod-as-first-runtime-dependency.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/docs/adr/0023-adopt-zod-as-first-runtime-dependency.md) — ADR-0023 (accepted).\n\n## Migration order\n\n1. `release-package-contract.ts` — cleanest, smallest surface.\n2. `release-readiness.ts` — largest (six shape schemas + args).\n3. `spec-state.ts` — cross-property consistency complexity.\n4. `traceability.ts` — single regex.\n\nEach per-target migration ships as one atomic commit (schema + wrapper integration + tests + parser refactor) per RISK-ZSV-004 mitigation.\n\n## Definition of done (from tasks.md)\n\n- All four target parsers route their shape validation through zod schemas.\n- `RELEASE_READINESS_*` and `RELEASE_PKG_*` diagnostic codes byte-identical for all currently-tested fixtures (REQ-ZSV-005, REQ-ZSV-006).\n- `npm run verify` green; `npm run test:scripts` green with all 24 `TEST-ZSV-NNN` cases added.\n- `package.json` `dependencies` carries `zod ^4.0.0`; `npm-shrinkwrap.json` regenerated.\n- `docs/specorator-product/tech.md` references ADR-0023 and notes first runtime dep.\n- `npm run verify` wall-clock regression ≤ 5% vs pre-migration baseline (NFR-ZSV-001).\n\n## Open follow-ups (non-blocking)\n\n- Glossary entries for `Diagnostic`, `ZodError`, `wrapper`, `schema-conformance test` — flagged in `tasks.md`. Run `/glossary:new \"<term>\"` before broader cross-feature reuse if needed.\n\n## Status\n\nCurrently on Stage 7 (Implementation), starting at T-ZSV-001 (dep-landing scaffolding slice). Worktree: `.worktrees/zod-script-validation/` on branch `feat/zod-script-validation`.\n\nParent: #98 (v0.7 epic).",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/209/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/209/timeline",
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
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/209",
    "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
    "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/209/labels{/name}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/209/comments",
    "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/209/events",
    "html_url": "https://github.com/Luis85/agentic-workflow/issues/209",
    "id": 4369070222,
    "node_id": "I_kwDOSNUxQM8AAAABBGq4jg",
    "number": 209,
    "title": "v0.7.1 — Zod runtime validation for script-layer parsers",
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
        "id": 10815538354,
        "node_id": "LA_kwDOSNUxQM8AAAAChKgEsg",
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/dependencies",
        "name": "dependencies",
        "color": "0366d6",
        "default": false,
        "description": "Dependency updates"
      },
      {
        "id": 10815538356,
        "node_id": "LA_kwDOSNUxQM8AAAAChKgEtA",
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:scripts",
        "name": "area:scripts",
        "color": "5319e7",
        "default": false,
        "description": "Script tooling and verification"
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
        "id": 10845759289,
        "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
        "name": "P2",
        "color": "d93f0b",
        "default": false,
        "description": "High / next-up, important but not blocking"
      },
      {
        "id": 10845806063,
        "node_id": "LA_kwDOSNUxQM8AAAAChnXd7w",
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/v0.7.1",
        "name": "v0.7.1",
        "color": "ededed",
        "default": false,
        "description": "v0.7.1 patch release"
      },
      {
        "id": 10872207947,
        "node_id": "LA_kwDOSNUxQM8AAAACiAi6Sw",
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:automation-hardening",
        "name": "roadmap:automation-hardening",
        "color": "22d3ee",
        "default": false,
        "description": "v0.7 automation contract — registry, verify tiers, agent checks, Zod runtime validation"
      }
    ],
    "state": "open",
    "locked": false,
    "assignees": [],
    "milestone": null,
    "comments": 1,
    "created_at": "2026-05-02T13:49:43Z",
    "updated_at": "2026-05-05T18:49:00Z",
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
    "body": "**v0.7.1 — Zod runtime validation for script-layer parsers**\n\nPatch release of [v0.7](https://github.com/Luis85/agentic-workflow/issues/98). Adopts `zod ^4.x` as the first runtime dependency and migrates four `scripts/lib/` parsers from hand-rolled `typeof` guards to declarative schemas, preserving the stable `RELEASE_READINESS_*` and `RELEASE_PKG_*` diagnostic-code surfaces via a thin wrapper.\n\n## Why\n\n- Current `scripts/lib/` parsers validate input shapes with hand-rolled `typeof` ladders. Failures are noisy, error messages inconsistent, and TypeScript gets no inference from the validation logic.\n- `package.json` `\"files\"` ships `scripts/` to consumers; today `dependencies` is empty. Any runtime guard imported by a shipped script must land in `dependencies`, not `devDependencies`.\n- Stable `RELEASE_READINESS_*` and `RELEASE_PKG_*` diagnostic codes are a consumer-facing surface and must remain byte-identical.\n\nSee `specs/zod-script-validation/` (in-flight on branch `feat/zod-script-validation`).\n\n## Scope\n\n**In:**\n- `scripts/lib/release-package-contract.ts` — inline schema, wrapper for `RELEASE_PKG_*`.\n- `scripts/lib/release-readiness.ts` — sibling `release-readiness-schema.ts`, wrapper for `RELEASE_READINESS_*`. Semantic carve-outs (`checkTagAtMain`, quality-signal thresholds) remain imperative.\n- `scripts/lib/spec-state.ts` — sibling `spec-state-schema.ts` + post-schema imperative consistency pass.\n- `scripts/lib/traceability.ts` — inline regex schema for `area`.\n- `scripts/lib/zod-diagnostic.ts` (new shared wrapper).\n- `package.json` — `dependencies: { zod: ^4.0.0 }`; `npm-shrinkwrap.json` regen.\n- `docs/specorator-product/tech.md` — first-runtime-dep note + ADR-0023 reference.\n\n**Out (deferred):**\n- Markdown frontmatter validation across the broader workflow artifact set.\n- Replacing `parseSimpleYaml` (zod validates its `Record<string, unknown>` output).\n- Renaming or reshaping any `RELEASE_READINESS_*` / `RELEASE_PKG_*` identifier.\n\n## Spec artifacts (in worktree until merged)\n\n- [`specs/zod-script-validation/idea.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/specs/zod-script-validation/idea.md) — IDEA-ZSV-001 (accepted).\n- [`specs/zod-script-validation/research.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/specs/zod-script-validation/research.md) — RESEARCH-ZSV-001 (zod ^4 vs valibot vs assertShape, migration order, error format, test strategy).\n- [`specs/zod-script-validation/requirements.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/specs/zod-script-validation/requirements.md) — PRD-ZSV-001 (13 EARS reqs, 5 NFRs, all `must`).\n- [`specs/zod-script-validation/arc42-questionnaire.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/specs/zod-script-validation/arc42-questionnaire.md) — ARC42-ZSV-001 (answered).\n- [`specs/zod-script-validation/design.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/specs/zod-script-validation/design.md) — DESIGN-ZSV-001 (Part C only; Parts A+B skipped).\n- [`specs/zod-script-validation/spec.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/specs/zod-script-validation/spec.md) — SPECDOC-ZSV-001 (8 SPECs, 14 edge cases, 24 tests).\n- [`specs/zod-script-validation/tasks.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/specs/zod-script-validation/tasks.md) — TASKS-ZSV-001 (14 tasks, tracer-bullet, 4 per-target slice pairs).\n- [`docs/adr/0023-adopt-zod-as-first-runtime-dependency.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/docs/adr/0023-adopt-zod-as-first-runtime-dependency.md) — ADR-0023 (accepted).\n\n## Migration order\n\n1. `release-package-contract.ts` — cleanest, smallest surface.\n2. `release-readiness.ts` — largest (six shape schemas + args).\n3. `spec-state.ts` — cross-property consistency complexity.\n4. `traceability.ts` — single regex.\n\nEach per-target migration ships as one atomic commit (schema + wrapper integration + tests + parser refactor) per RISK-ZSV-004 mitigation.\n\n## Definition of done (from tasks.md)\n\n- All four target parsers route their shape validation through zod schemas.\n- `RELEASE_READINESS_*` and `RELEASE_PKG_*` diagnostic codes byte-identical for all currently-tested fixtures (REQ-ZSV-005, REQ-ZSV-006).\n- `npm run verify` green; `npm run test:scripts` green with all 24 `TEST-ZSV-NNN` cases added.\n- `package.json` `dependencies` carries `zod ^4.0.0`; `npm-shrinkwrap.json` regenerated.\n- `docs/specorator-product/tech.md` references ADR-0023 and notes first runtime dep.\n- `npm run verify` wall-clock regression ≤ 5% vs pre-migration baseline (NFR-ZSV-001).\n\n## Open follow-ups (non-blocking)\n\n- Glossary entries for `Diagnostic`, `ZodError`, `wrapper`, `schema-conformance test` — flagged in `tasks.md`. Run `/glossary:new \"<term>\"` before broader cross-feature reuse if needed.\n\n## Status\n\nCurrently on Stage 7 (Implementation), starting at T-ZSV-001 (dep-landing scaffolding slice). Worktree: `.worktrees/zod-script-validation/` on branch `feat/zod-script-validation`.\n\nParent: #98 (v0.7 epic).",
    "closed_by": null,
    "reactions": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/209/reactions",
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
    "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/209/timeline",
    "performed_via_github_app": null,
    "state_reason": null,
    "pinned_comment": null
  },
  "comments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4367347698",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/209#issuecomment-4367347698",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/209",
      "id": 4367347698,
      "node_id": "IC_kwDOSNUxQM8AAAABBFBv8g",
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
      "created_at": "2026-05-03T22:37:50Z",
      "updated_at": "2026-05-03T22:37:50Z",
      "body": "Status refresh (2026-05-03): planning artifacts and ADR landed via #210, but the runtime parser migration is not complete. This remains open and is currently downstream of #292, because the quality-tooling blocker should be cleared before continuing non-urgent feature implementation.",
      "author_association": "OWNER",
      "pin": null,
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4367347698/reactions",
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
    }
  ],
  "events": [
    {
      "id": 25189826843,
      "node_id": "LE_lADOSNUxQM8AAAABBGq4js8AAAAF3W5BGw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25189826843",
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
      "created_at": "2026-05-05T18:49:00Z",
      "label": {
        "name": "roadmap:automation-hardening",
        "color": "22d3ee"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/209",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/209/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/209/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/209/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/209",
        "id": 4369070222,
        "node_id": "I_kwDOSNUxQM8AAAABBGq4jg",
        "number": 209,
        "title": "v0.7.1 — Zod runtime validation for script-layer parsers",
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
            "id": 10815538354,
            "node_id": "LA_kwDOSNUxQM8AAAAChKgEsg",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/dependencies",
            "name": "dependencies",
            "color": "0366d6",
            "default": false,
            "description": "Dependency updates"
          },
          {
            "id": 10815538356,
            "node_id": "LA_kwDOSNUxQM8AAAAChKgEtA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:scripts",
            "name": "area:scripts",
            "color": "5319e7",
            "default": false,
            "description": "Script tooling and verification"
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
            "id": 10845759289,
            "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
            "name": "P2",
            "color": "d93f0b",
            "default": false,
            "description": "High / next-up, important but not blocking"
          },
          {
            "id": 10845806063,
            "node_id": "LA_kwDOSNUxQM8AAAAChnXd7w",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/v0.7.1",
            "name": "v0.7.1",
            "color": "ededed",
            "default": false,
            "description": "v0.7.1 patch release"
          },
          {
            "id": 10872207947,
            "node_id": "LA_kwDOSNUxQM8AAAACiAi6Sw",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:automation-hardening",
            "name": "roadmap:automation-hardening",
            "color": "22d3ee",
            "default": false,
            "description": "v0.7 automation contract — registry, verify tiers, agent checks, Zod runtime validation"
          }
        ],
        "state": "open",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 1,
        "created_at": "2026-05-02T13:49:43Z",
        "updated_at": "2026-05-05T18:49:00Z",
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
        "body": "**v0.7.1 — Zod runtime validation for script-layer parsers**\n\nPatch release of [v0.7](https://github.com/Luis85/agentic-workflow/issues/98). Adopts `zod ^4.x` as the first runtime dependency and migrates four `scripts/lib/` parsers from hand-rolled `typeof` guards to declarative schemas, preserving the stable `RELEASE_READINESS_*` and `RELEASE_PKG_*` diagnostic-code surfaces via a thin wrapper.\n\n## Why\n\n- Current `scripts/lib/` parsers validate input shapes with hand-rolled `typeof` ladders. Failures are noisy, error messages inconsistent, and TypeScript gets no inference from the validation logic.\n- `package.json` `\"files\"` ships `scripts/` to consumers; today `dependencies` is empty. Any runtime guard imported by a shipped script must land in `dependencies`, not `devDependencies`.\n- Stable `RELEASE_READINESS_*` and `RELEASE_PKG_*` diagnostic codes are a consumer-facing surface and must remain byte-identical.\n\nSee `specs/zod-script-validation/` (in-flight on branch `feat/zod-script-validation`).\n\n## Scope\n\n**In:**\n- `scripts/lib/release-package-contract.ts` — inline schema, wrapper for `RELEASE_PKG_*`.\n- `scripts/lib/release-readiness.ts` — sibling `release-readiness-schema.ts`, wrapper for `RELEASE_READINESS_*`. Semantic carve-outs (`checkTagAtMain`, quality-signal thresholds) remain imperative.\n- `scripts/lib/spec-state.ts` — sibling `spec-state-schema.ts` + post-schema imperative consistency pass.\n- `scripts/lib/traceability.ts` — inline regex schema for `area`.\n- `scripts/lib/zod-diagnostic.ts` (new shared wrapper).\n- `package.json` — `dependencies: { zod: ^4.0.0 }`; `npm-shrinkwrap.json` regen.\n- `docs/specorator-product/tech.md` — first-runtime-dep note + ADR-0023 reference.\n\n**Out (deferred):**\n- Markdown frontmatter validation across the broader workflow artifact set.\n- Replacing `parseSimpleYaml` (zod validates its `Record<string, unknown>` output).\n- Renaming or reshaping any `RELEASE_READINESS_*` / `RELEASE_PKG_*` identifier.\n\n## Spec artifacts (in worktree until merged)\n\n- [`specs/zod-script-validation/idea.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/specs/zod-script-validation/idea.md) — IDEA-ZSV-001 (accepted).\n- [`specs/zod-script-validation/research.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/specs/zod-script-validation/research.md) — RESEARCH-ZSV-001 (zod ^4 vs valibot vs assertShape, migration order, error format, test strategy).\n- [`specs/zod-script-validation/requirements.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/specs/zod-script-validation/requirements.md) — PRD-ZSV-001 (13 EARS reqs, 5 NFRs, all `must`).\n- [`specs/zod-script-validation/arc42-questionnaire.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/specs/zod-script-validation/arc42-questionnaire.md) — ARC42-ZSV-001 (answered).\n- [`specs/zod-script-validation/design.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/specs/zod-script-validation/design.md) — DESIGN-ZSV-001 (Part C only; Parts A+B skipped).\n- [`specs/zod-script-validation/spec.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/specs/zod-script-validation/spec.md) — SPECDOC-ZSV-001 (8 SPECs, 14 edge cases, 24 tests).\n- [`specs/zod-script-validation/tasks.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/specs/zod-script-validation/tasks.md) — TASKS-ZSV-001 (14 tasks, tracer-bullet, 4 per-target slice pairs).\n- [`docs/adr/0023-adopt-zod-as-first-runtime-dependency.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/docs/adr/0023-adopt-zod-as-first-runtime-dependency.md) — ADR-0023 (accepted).\n\n## Migration order\n\n1. `release-package-contract.ts` — cleanest, smallest surface.\n2. `release-readiness.ts` — largest (six shape schemas + args).\n3. `spec-state.ts` — cross-property consistency complexity.\n4. `traceability.ts` — single regex.\n\nEach per-target migration ships as one atomic commit (schema + wrapper integration + tests + parser refactor) per RISK-ZSV-004 mitigation.\n\n## Definition of done (from tasks.md)\n\n- All four target parsers route their shape validation through zod schemas.\n- `RELEASE_READINESS_*` and `RELEASE_PKG_*` diagnostic codes byte-identical for all currently-tested fixtures (REQ-ZSV-005, REQ-ZSV-006).\n- `npm run verify` green; `npm run test:scripts` green with all 24 `TEST-ZSV-NNN` cases added.\n- `package.json` `dependencies` carries `zod ^4.0.0`; `npm-shrinkwrap.json` regenerated.\n- `docs/specorator-product/tech.md` references ADR-0023 and notes first runtime dep.\n- `npm run verify` wall-clock regression ≤ 5% vs pre-migration baseline (NFR-ZSV-001).\n\n## Open follow-ups (non-blocking)\n\n- Glossary entries for `Diagnostic`, `ZodError`, `wrapper`, `schema-conformance test` — flagged in `tasks.md`. Run `/glossary:new \"<term>\"` before broader cross-feature reuse if needed.\n\n## Status\n\nCurrently on Stage 7 (Implementation), starting at T-ZSV-001 (dep-landing scaffolding slice). Worktree: `.worktrees/zod-script-validation/` on branch `feat/zod-script-validation`.\n\nParent: #98 (v0.7 epic).",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/209/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/209/timeline",
        "performed_via_github_app": null,
        "state_reason": null,
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25094410488,
      "node_id": "LE_lADOSNUxQM8AAAABBGq4js8AAAAF175Q-A",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25094410488",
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
      "created_at": "2026-05-02T13:49:45Z",
      "label": {
        "name": "v0.7.1",
        "color": "ededed"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/209",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/209/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/209/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/209/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/209",
        "id": 4369070222,
        "node_id": "I_kwDOSNUxQM8AAAABBGq4jg",
        "number": 209,
        "title": "v0.7.1 — Zod runtime validation for script-layer parsers",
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
            "id": 10815538354,
            "node_id": "LA_kwDOSNUxQM8AAAAChKgEsg",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/dependencies",
            "name": "dependencies",
            "color": "0366d6",
            "default": false,
            "description": "Dependency updates"
          },
          {
            "id": 10815538356,
            "node_id": "LA_kwDOSNUxQM8AAAAChKgEtA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:scripts",
            "name": "area:scripts",
            "color": "5319e7",
            "default": false,
            "description": "Script tooling and verification"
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
            "id": 10845759289,
            "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
            "name": "P2",
            "color": "d93f0b",
            "default": false,
            "description": "High / next-up, important but not blocking"
          },
          {
            "id": 10845806063,
            "node_id": "LA_kwDOSNUxQM8AAAAChnXd7w",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/v0.7.1",
            "name": "v0.7.1",
            "color": "ededed",
            "default": false,
            "description": "v0.7.1 patch release"
          },
          {
            "id": 10872207947,
            "node_id": "LA_kwDOSNUxQM8AAAACiAi6Sw",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:automation-hardening",
            "name": "roadmap:automation-hardening",
            "color": "22d3ee",
            "default": false,
            "description": "v0.7 automation contract — registry, verify tiers, agent checks, Zod runtime validation"
          }
        ],
        "state": "open",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 1,
        "created_at": "2026-05-02T13:49:43Z",
        "updated_at": "2026-05-05T18:49:00Z",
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
        "body": "**v0.7.1 — Zod runtime validation for script-layer parsers**\n\nPatch release of [v0.7](https://github.com/Luis85/agentic-workflow/issues/98). Adopts `zod ^4.x` as the first runtime dependency and migrates four `scripts/lib/` parsers from hand-rolled `typeof` guards to declarative schemas, preserving the stable `RELEASE_READINESS_*` and `RELEASE_PKG_*` diagnostic-code surfaces via a thin wrapper.\n\n## Why\n\n- Current `scripts/lib/` parsers validate input shapes with hand-rolled `typeof` ladders. Failures are noisy, error messages inconsistent, and TypeScript gets no inference from the validation logic.\n- `package.json` `\"files\"` ships `scripts/` to consumers; today `dependencies` is empty. Any runtime guard imported by a shipped script must land in `dependencies`, not `devDependencies`.\n- Stable `RELEASE_READINESS_*` and `RELEASE_PKG_*` diagnostic codes are a consumer-facing surface and must remain byte-identical.\n\nSee `specs/zod-script-validation/` (in-flight on branch `feat/zod-script-validation`).\n\n## Scope\n\n**In:**\n- `scripts/lib/release-package-contract.ts` — inline schema, wrapper for `RELEASE_PKG_*`.\n- `scripts/lib/release-readiness.ts` — sibling `release-readiness-schema.ts`, wrapper for `RELEASE_READINESS_*`. Semantic carve-outs (`checkTagAtMain`, quality-signal thresholds) remain imperative.\n- `scripts/lib/spec-state.ts` — sibling `spec-state-schema.ts` + post-schema imperative consistency pass.\n- `scripts/lib/traceability.ts` — inline regex schema for `area`.\n- `scripts/lib/zod-diagnostic.ts` (new shared wrapper).\n- `package.json` — `dependencies: { zod: ^4.0.0 }`; `npm-shrinkwrap.json` regen.\n- `docs/specorator-product/tech.md` — first-runtime-dep note + ADR-0023 reference.\n\n**Out (deferred):**\n- Markdown frontmatter validation across the broader workflow artifact set.\n- Replacing `parseSimpleYaml` (zod validates its `Record<string, unknown>` output).\n- Renaming or reshaping any `RELEASE_READINESS_*` / `RELEASE_PKG_*` identifier.\n\n## Spec artifacts (in worktree until merged)\n\n- [`specs/zod-script-validation/idea.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/specs/zod-script-validation/idea.md) — IDEA-ZSV-001 (accepted).\n- [`specs/zod-script-validation/research.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/specs/zod-script-validation/research.md) — RESEARCH-ZSV-001 (zod ^4 vs valibot vs assertShape, migration order, error format, test strategy).\n- [`specs/zod-script-validation/requirements.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/specs/zod-script-validation/requirements.md) — PRD-ZSV-001 (13 EARS reqs, 5 NFRs, all `must`).\n- [`specs/zod-script-validation/arc42-questionnaire.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/specs/zod-script-validation/arc42-questionnaire.md) — ARC42-ZSV-001 (answered).\n- [`specs/zod-script-validation/design.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/specs/zod-script-validation/design.md) — DESIGN-ZSV-001 (Part C only; Parts A+B skipped).\n- [`specs/zod-script-validation/spec.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/specs/zod-script-validation/spec.md) — SPECDOC-ZSV-001 (8 SPECs, 14 edge cases, 24 tests).\n- [`specs/zod-script-validation/tasks.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/specs/zod-script-validation/tasks.md) — TASKS-ZSV-001 (14 tasks, tracer-bullet, 4 per-target slice pairs).\n- [`docs/adr/0023-adopt-zod-as-first-runtime-dependency.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/docs/adr/0023-adopt-zod-as-first-runtime-dependency.md) — ADR-0023 (accepted).\n\n## Migration order\n\n1. `release-package-contract.ts` — cleanest, smallest surface.\n2. `release-readiness.ts` — largest (six shape schemas + args).\n3. `spec-state.ts` — cross-property consistency complexity.\n4. `traceability.ts` — single regex.\n\nEach per-target migration ships as one atomic commit (schema + wrapper integration + tests + parser refactor) per RISK-ZSV-004 mitigation.\n\n## Definition of done (from tasks.md)\n\n- All four target parsers route their shape validation through zod schemas.\n- `RELEASE_READINESS_*` and `RELEASE_PKG_*` diagnostic codes byte-identical for all currently-tested fixtures (REQ-ZSV-005, REQ-ZSV-006).\n- `npm run verify` green; `npm run test:scripts` green with all 24 `TEST-ZSV-NNN` cases added.\n- `package.json` `dependencies` carries `zod ^4.0.0`; `npm-shrinkwrap.json` regenerated.\n- `docs/specorator-product/tech.md` references ADR-0023 and notes first runtime dep.\n- `npm run verify` wall-clock regression ≤ 5% vs pre-migration baseline (NFR-ZSV-001).\n\n## Open follow-ups (non-blocking)\n\n- Glossary entries for `Diagnostic`, `ZodError`, `wrapper`, `schema-conformance test` — flagged in `tasks.md`. Run `/glossary:new \"<term>\"` before broader cross-feature reuse if needed.\n\n## Status\n\nCurrently on Stage 7 (Implementation), starting at T-ZSV-001 (dep-landing scaffolding slice). Worktree: `.worktrees/zod-script-validation/` on branch `feat/zod-script-validation`.\n\nParent: #98 (v0.7 epic).",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/209/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/209/timeline",
        "performed_via_github_app": null,
        "state_reason": null,
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25094410472,
      "node_id": "LE_lADOSNUxQM8AAAABBGq4js8AAAAF175Q6A",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25094410472",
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
      "created_at": "2026-05-02T13:49:44Z",
      "label": {
        "name": "P2",
        "color": "d93f0b"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/209",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/209/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/209/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/209/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/209",
        "id": 4369070222,
        "node_id": "I_kwDOSNUxQM8AAAABBGq4jg",
        "number": 209,
        "title": "v0.7.1 — Zod runtime validation for script-layer parsers",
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
            "id": 10815538354,
            "node_id": "LA_kwDOSNUxQM8AAAAChKgEsg",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/dependencies",
            "name": "dependencies",
            "color": "0366d6",
            "default": false,
            "description": "Dependency updates"
          },
          {
            "id": 10815538356,
            "node_id": "LA_kwDOSNUxQM8AAAAChKgEtA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:scripts",
            "name": "area:scripts",
            "color": "5319e7",
            "default": false,
            "description": "Script tooling and verification"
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
            "id": 10845759289,
            "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
            "name": "P2",
            "color": "d93f0b",
            "default": false,
            "description": "High / next-up, important but not blocking"
          },
          {
            "id": 10845806063,
            "node_id": "LA_kwDOSNUxQM8AAAAChnXd7w",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/v0.7.1",
            "name": "v0.7.1",
            "color": "ededed",
            "default": false,
            "description": "v0.7.1 patch release"
          },
          {
            "id": 10872207947,
            "node_id": "LA_kwDOSNUxQM8AAAACiAi6Sw",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:automation-hardening",
            "name": "roadmap:automation-hardening",
            "color": "22d3ee",
            "default": false,
            "description": "v0.7 automation contract — registry, verify tiers, agent checks, Zod runtime validation"
          }
        ],
        "state": "open",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 1,
        "created_at": "2026-05-02T13:49:43Z",
        "updated_at": "2026-05-05T18:49:00Z",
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
        "body": "**v0.7.1 — Zod runtime validation for script-layer parsers**\n\nPatch release of [v0.7](https://github.com/Luis85/agentic-workflow/issues/98). Adopts `zod ^4.x` as the first runtime dependency and migrates four `scripts/lib/` parsers from hand-rolled `typeof` guards to declarative schemas, preserving the stable `RELEASE_READINESS_*` and `RELEASE_PKG_*` diagnostic-code surfaces via a thin wrapper.\n\n## Why\n\n- Current `scripts/lib/` parsers validate input shapes with hand-rolled `typeof` ladders. Failures are noisy, error messages inconsistent, and TypeScript gets no inference from the validation logic.\n- `package.json` `\"files\"` ships `scripts/` to consumers; today `dependencies` is empty. Any runtime guard imported by a shipped script must land in `dependencies`, not `devDependencies`.\n- Stable `RELEASE_READINESS_*` and `RELEASE_PKG_*` diagnostic codes are a consumer-facing surface and must remain byte-identical.\n\nSee `specs/zod-script-validation/` (in-flight on branch `feat/zod-script-validation`).\n\n## Scope\n\n**In:**\n- `scripts/lib/release-package-contract.ts` — inline schema, wrapper for `RELEASE_PKG_*`.\n- `scripts/lib/release-readiness.ts` — sibling `release-readiness-schema.ts`, wrapper for `RELEASE_READINESS_*`. Semantic carve-outs (`checkTagAtMain`, quality-signal thresholds) remain imperative.\n- `scripts/lib/spec-state.ts` — sibling `spec-state-schema.ts` + post-schema imperative consistency pass.\n- `scripts/lib/traceability.ts` — inline regex schema for `area`.\n- `scripts/lib/zod-diagnostic.ts` (new shared wrapper).\n- `package.json` — `dependencies: { zod: ^4.0.0 }`; `npm-shrinkwrap.json` regen.\n- `docs/specorator-product/tech.md` — first-runtime-dep note + ADR-0023 reference.\n\n**Out (deferred):**\n- Markdown frontmatter validation across the broader workflow artifact set.\n- Replacing `parseSimpleYaml` (zod validates its `Record<string, unknown>` output).\n- Renaming or reshaping any `RELEASE_READINESS_*` / `RELEASE_PKG_*` identifier.\n\n## Spec artifacts (in worktree until merged)\n\n- [`specs/zod-script-validation/idea.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/specs/zod-script-validation/idea.md) — IDEA-ZSV-001 (accepted).\n- [`specs/zod-script-validation/research.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/specs/zod-script-validation/research.md) — RESEARCH-ZSV-001 (zod ^4 vs valibot vs assertShape, migration order, error format, test strategy).\n- [`specs/zod-script-validation/requirements.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/specs/zod-script-validation/requirements.md) — PRD-ZSV-001 (13 EARS reqs, 5 NFRs, all `must`).\n- [`specs/zod-script-validation/arc42-questionnaire.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/specs/zod-script-validation/arc42-questionnaire.md) — ARC42-ZSV-001 (answered).\n- [`specs/zod-script-validation/design.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/specs/zod-script-validation/design.md) — DESIGN-ZSV-001 (Part C only; Parts A+B skipped).\n- [`specs/zod-script-validation/spec.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/specs/zod-script-validation/spec.md) — SPECDOC-ZSV-001 (8 SPECs, 14 edge cases, 24 tests).\n- [`specs/zod-script-validation/tasks.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/specs/zod-script-validation/tasks.md) — TASKS-ZSV-001 (14 tasks, tracer-bullet, 4 per-target slice pairs).\n- [`docs/adr/0023-adopt-zod-as-first-runtime-dependency.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/docs/adr/0023-adopt-zod-as-first-runtime-dependency.md) — ADR-0023 (accepted).\n\n## Migration order\n\n1. `release-package-contract.ts` — cleanest, smallest surface.\n2. `release-readiness.ts` — largest (six shape schemas + args).\n3. `spec-state.ts` — cross-property consistency complexity.\n4. `traceability.ts` — single regex.\n\nEach per-target migration ships as one atomic commit (schema + wrapper integration + tests + parser refactor) per RISK-ZSV-004 mitigation.\n\n## Definition of done (from tasks.md)\n\n- All four target parsers route their shape validation through zod schemas.\n- `RELEASE_READINESS_*` and `RELEASE_PKG_*` diagnostic codes byte-identical for all currently-tested fixtures (REQ-ZSV-005, REQ-ZSV-006).\n- `npm run verify` green; `npm run test:scripts` green with all 24 `TEST-ZSV-NNN` cases added.\n- `package.json` `dependencies` carries `zod ^4.0.0`; `npm-shrinkwrap.json` regenerated.\n- `docs/specorator-product/tech.md` references ADR-0023 and notes first runtime dep.\n- `npm run verify` wall-clock regression ≤ 5% vs pre-migration baseline (NFR-ZSV-001).\n\n## Open follow-ups (non-blocking)\n\n- Glossary entries for `Diagnostic`, `ZodError`, `wrapper`, `schema-conformance test` — flagged in `tasks.md`. Run `/glossary:new \"<term>\"` before broader cross-feature reuse if needed.\n\n## Status\n\nCurrently on Stage 7 (Implementation), starting at T-ZSV-001 (dep-landing scaffolding slice). Worktree: `.worktrees/zod-script-validation/` on branch `feat/zod-script-validation`.\n\nParent: #98 (v0.7 epic).",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/209/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/209/timeline",
        "performed_via_github_app": null,
        "state_reason": null,
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25094410460,
      "node_id": "LE_lADOSNUxQM8AAAABBGq4js8AAAAF175Q3A",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25094410460",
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
      "created_at": "2026-05-02T13:49:44Z",
      "label": {
        "name": "roadmap",
        "color": "5319e7"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/209",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/209/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/209/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/209/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/209",
        "id": 4369070222,
        "node_id": "I_kwDOSNUxQM8AAAABBGq4jg",
        "number": 209,
        "title": "v0.7.1 — Zod runtime validation for script-layer parsers",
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
            "id": 10815538354,
            "node_id": "LA_kwDOSNUxQM8AAAAChKgEsg",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/dependencies",
            "name": "dependencies",
            "color": "0366d6",
            "default": false,
            "description": "Dependency updates"
          },
          {
            "id": 10815538356,
            "node_id": "LA_kwDOSNUxQM8AAAAChKgEtA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:scripts",
            "name": "area:scripts",
            "color": "5319e7",
            "default": false,
            "description": "Script tooling and verification"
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
            "id": 10845759289,
            "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
            "name": "P2",
            "color": "d93f0b",
            "default": false,
            "description": "High / next-up, important but not blocking"
          },
          {
            "id": 10845806063,
            "node_id": "LA_kwDOSNUxQM8AAAAChnXd7w",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/v0.7.1",
            "name": "v0.7.1",
            "color": "ededed",
            "default": false,
            "description": "v0.7.1 patch release"
          },
          {
            "id": 10872207947,
            "node_id": "LA_kwDOSNUxQM8AAAACiAi6Sw",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:automation-hardening",
            "name": "roadmap:automation-hardening",
            "color": "22d3ee",
            "default": false,
            "description": "v0.7 automation contract — registry, verify tiers, agent checks, Zod runtime validation"
          }
        ],
        "state": "open",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 1,
        "created_at": "2026-05-02T13:49:43Z",
        "updated_at": "2026-05-05T18:49:00Z",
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
        "body": "**v0.7.1 — Zod runtime validation for script-layer parsers**\n\nPatch release of [v0.7](https://github.com/Luis85/agentic-workflow/issues/98). Adopts `zod ^4.x` as the first runtime dependency and migrates four `scripts/lib/` parsers from hand-rolled `typeof` guards to declarative schemas, preserving the stable `RELEASE_READINESS_*` and `RELEASE_PKG_*` diagnostic-code surfaces via a thin wrapper.\n\n## Why\n\n- Current `scripts/lib/` parsers validate input shapes with hand-rolled `typeof` ladders. Failures are noisy, error messages inconsistent, and TypeScript gets no inference from the validation logic.\n- `package.json` `\"files\"` ships `scripts/` to consumers; today `dependencies` is empty. Any runtime guard imported by a shipped script must land in `dependencies`, not `devDependencies`.\n- Stable `RELEASE_READINESS_*` and `RELEASE_PKG_*` diagnostic codes are a consumer-facing surface and must remain byte-identical.\n\nSee `specs/zod-script-validation/` (in-flight on branch `feat/zod-script-validation`).\n\n## Scope\n\n**In:**\n- `scripts/lib/release-package-contract.ts` — inline schema, wrapper for `RELEASE_PKG_*`.\n- `scripts/lib/release-readiness.ts` — sibling `release-readiness-schema.ts`, wrapper for `RELEASE_READINESS_*`. Semantic carve-outs (`checkTagAtMain`, quality-signal thresholds) remain imperative.\n- `scripts/lib/spec-state.ts` — sibling `spec-state-schema.ts` + post-schema imperative consistency pass.\n- `scripts/lib/traceability.ts` — inline regex schema for `area`.\n- `scripts/lib/zod-diagnostic.ts` (new shared wrapper).\n- `package.json` — `dependencies: { zod: ^4.0.0 }`; `npm-shrinkwrap.json` regen.\n- `docs/specorator-product/tech.md` — first-runtime-dep note + ADR-0023 reference.\n\n**Out (deferred):**\n- Markdown frontmatter validation across the broader workflow artifact set.\n- Replacing `parseSimpleYaml` (zod validates its `Record<string, unknown>` output).\n- Renaming or reshaping any `RELEASE_READINESS_*` / `RELEASE_PKG_*` identifier.\n\n## Spec artifacts (in worktree until merged)\n\n- [`specs/zod-script-validation/idea.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/specs/zod-script-validation/idea.md) — IDEA-ZSV-001 (accepted).\n- [`specs/zod-script-validation/research.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/specs/zod-script-validation/research.md) — RESEARCH-ZSV-001 (zod ^4 vs valibot vs assertShape, migration order, error format, test strategy).\n- [`specs/zod-script-validation/requirements.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/specs/zod-script-validation/requirements.md) — PRD-ZSV-001 (13 EARS reqs, 5 NFRs, all `must`).\n- [`specs/zod-script-validation/arc42-questionnaire.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/specs/zod-script-validation/arc42-questionnaire.md) — ARC42-ZSV-001 (answered).\n- [`specs/zod-script-validation/design.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/specs/zod-script-validation/design.md) — DESIGN-ZSV-001 (Part C only; Parts A+B skipped).\n- [`specs/zod-script-validation/spec.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/specs/zod-script-validation/spec.md) — SPECDOC-ZSV-001 (8 SPECs, 14 edge cases, 24 tests).\n- [`specs/zod-script-validation/tasks.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/specs/zod-script-validation/tasks.md) — TASKS-ZSV-001 (14 tasks, tracer-bullet, 4 per-target slice pairs).\n- [`docs/adr/0023-adopt-zod-as-first-runtime-dependency.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/docs/adr/0023-adopt-zod-as-first-runtime-dependency.md) — ADR-0023 (accepted).\n\n## Migration order\n\n1. `release-package-contract.ts` — cleanest, smallest surface.\n2. `release-readiness.ts` — largest (six shape schemas + args).\n3. `spec-state.ts` — cross-property consistency complexity.\n4. `traceability.ts` — single regex.\n\nEach per-target migration ships as one atomic commit (schema + wrapper integration + tests + parser refactor) per RISK-ZSV-004 mitigation.\n\n## Definition of done (from tasks.md)\n\n- All four target parsers route their shape validation through zod schemas.\n- `RELEASE_READINESS_*` and `RELEASE_PKG_*` diagnostic codes byte-identical for all currently-tested fixtures (REQ-ZSV-005, REQ-ZSV-006).\n- `npm run verify` green; `npm run test:scripts` green with all 24 `TEST-ZSV-NNN` cases added.\n- `package.json` `dependencies` carries `zod ^4.0.0`; `npm-shrinkwrap.json` regenerated.\n- `docs/specorator-product/tech.md` references ADR-0023 and notes first runtime dep.\n- `npm run verify` wall-clock regression ≤ 5% vs pre-migration baseline (NFR-ZSV-001).\n\n## Open follow-ups (non-blocking)\n\n- Glossary entries for `Diagnostic`, `ZodError`, `wrapper`, `schema-conformance test` — flagged in `tasks.md`. Run `/glossary:new \"<term>\"` before broader cross-feature reuse if needed.\n\n## Status\n\nCurrently on Stage 7 (Implementation), starting at T-ZSV-001 (dep-landing scaffolding slice). Worktree: `.worktrees/zod-script-validation/` on branch `feat/zod-script-validation`.\n\nParent: #98 (v0.7 epic).",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/209/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/209/timeline",
        "performed_via_github_app": null,
        "state_reason": null,
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25094410438,
      "node_id": "LE_lADOSNUxQM8AAAABBGq4js8AAAAF175Qxg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25094410438",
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
      "created_at": "2026-05-02T13:49:44Z",
      "label": {
        "name": "area:scripts",
        "color": "5319e7"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/209",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/209/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/209/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/209/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/209",
        "id": 4369070222,
        "node_id": "I_kwDOSNUxQM8AAAABBGq4jg",
        "number": 209,
        "title": "v0.7.1 — Zod runtime validation for script-layer parsers",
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
            "id": 10815538354,
            "node_id": "LA_kwDOSNUxQM8AAAAChKgEsg",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/dependencies",
            "name": "dependencies",
            "color": "0366d6",
            "default": false,
            "description": "Dependency updates"
          },
          {
            "id": 10815538356,
            "node_id": "LA_kwDOSNUxQM8AAAAChKgEtA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:scripts",
            "name": "area:scripts",
            "color": "5319e7",
            "default": false,
            "description": "Script tooling and verification"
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
            "id": 10845759289,
            "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
            "name": "P2",
            "color": "d93f0b",
            "default": false,
            "description": "High / next-up, important but not blocking"
          },
          {
            "id": 10845806063,
            "node_id": "LA_kwDOSNUxQM8AAAAChnXd7w",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/v0.7.1",
            "name": "v0.7.1",
            "color": "ededed",
            "default": false,
            "description": "v0.7.1 patch release"
          },
          {
            "id": 10872207947,
            "node_id": "LA_kwDOSNUxQM8AAAACiAi6Sw",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:automation-hardening",
            "name": "roadmap:automation-hardening",
            "color": "22d3ee",
            "default": false,
            "description": "v0.7 automation contract — registry, verify tiers, agent checks, Zod runtime validation"
          }
        ],
        "state": "open",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 1,
        "created_at": "2026-05-02T13:49:43Z",
        "updated_at": "2026-05-05T18:49:00Z",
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
        "body": "**v0.7.1 — Zod runtime validation for script-layer parsers**\n\nPatch release of [v0.7](https://github.com/Luis85/agentic-workflow/issues/98). Adopts `zod ^4.x` as the first runtime dependency and migrates four `scripts/lib/` parsers from hand-rolled `typeof` guards to declarative schemas, preserving the stable `RELEASE_READINESS_*` and `RELEASE_PKG_*` diagnostic-code surfaces via a thin wrapper.\n\n## Why\n\n- Current `scripts/lib/` parsers validate input shapes with hand-rolled `typeof` ladders. Failures are noisy, error messages inconsistent, and TypeScript gets no inference from the validation logic.\n- `package.json` `\"files\"` ships `scripts/` to consumers; today `dependencies` is empty. Any runtime guard imported by a shipped script must land in `dependencies`, not `devDependencies`.\n- Stable `RELEASE_READINESS_*` and `RELEASE_PKG_*` diagnostic codes are a consumer-facing surface and must remain byte-identical.\n\nSee `specs/zod-script-validation/` (in-flight on branch `feat/zod-script-validation`).\n\n## Scope\n\n**In:**\n- `scripts/lib/release-package-contract.ts` — inline schema, wrapper for `RELEASE_PKG_*`.\n- `scripts/lib/release-readiness.ts` — sibling `release-readiness-schema.ts`, wrapper for `RELEASE_READINESS_*`. Semantic carve-outs (`checkTagAtMain`, quality-signal thresholds) remain imperative.\n- `scripts/lib/spec-state.ts` — sibling `spec-state-schema.ts` + post-schema imperative consistency pass.\n- `scripts/lib/traceability.ts` — inline regex schema for `area`.\n- `scripts/lib/zod-diagnostic.ts` (new shared wrapper).\n- `package.json` — `dependencies: { zod: ^4.0.0 }`; `npm-shrinkwrap.json` regen.\n- `docs/specorator-product/tech.md` — first-runtime-dep note + ADR-0023 reference.\n\n**Out (deferred):**\n- Markdown frontmatter validation across the broader workflow artifact set.\n- Replacing `parseSimpleYaml` (zod validates its `Record<string, unknown>` output).\n- Renaming or reshaping any `RELEASE_READINESS_*` / `RELEASE_PKG_*` identifier.\n\n## Spec artifacts (in worktree until merged)\n\n- [`specs/zod-script-validation/idea.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/specs/zod-script-validation/idea.md) — IDEA-ZSV-001 (accepted).\n- [`specs/zod-script-validation/research.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/specs/zod-script-validation/research.md) — RESEARCH-ZSV-001 (zod ^4 vs valibot vs assertShape, migration order, error format, test strategy).\n- [`specs/zod-script-validation/requirements.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/specs/zod-script-validation/requirements.md) — PRD-ZSV-001 (13 EARS reqs, 5 NFRs, all `must`).\n- [`specs/zod-script-validation/arc42-questionnaire.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/specs/zod-script-validation/arc42-questionnaire.md) — ARC42-ZSV-001 (answered).\n- [`specs/zod-script-validation/design.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/specs/zod-script-validation/design.md) — DESIGN-ZSV-001 (Part C only; Parts A+B skipped).\n- [`specs/zod-script-validation/spec.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/specs/zod-script-validation/spec.md) — SPECDOC-ZSV-001 (8 SPECs, 14 edge cases, 24 tests).\n- [`specs/zod-script-validation/tasks.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/specs/zod-script-validation/tasks.md) — TASKS-ZSV-001 (14 tasks, tracer-bullet, 4 per-target slice pairs).\n- [`docs/adr/0023-adopt-zod-as-first-runtime-dependency.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/docs/adr/0023-adopt-zod-as-first-runtime-dependency.md) — ADR-0023 (accepted).\n\n## Migration order\n\n1. `release-package-contract.ts` — cleanest, smallest surface.\n2. `release-readiness.ts` — largest (six shape schemas + args).\n3. `spec-state.ts` — cross-property consistency complexity.\n4. `traceability.ts` — single regex.\n\nEach per-target migration ships as one atomic commit (schema + wrapper integration + tests + parser refactor) per RISK-ZSV-004 mitigation.\n\n## Definition of done (from tasks.md)\n\n- All four target parsers route their shape validation through zod schemas.\n- `RELEASE_READINESS_*` and `RELEASE_PKG_*` diagnostic codes byte-identical for all currently-tested fixtures (REQ-ZSV-005, REQ-ZSV-006).\n- `npm run verify` green; `npm run test:scripts` green with all 24 `TEST-ZSV-NNN` cases added.\n- `package.json` `dependencies` carries `zod ^4.0.0`; `npm-shrinkwrap.json` regenerated.\n- `docs/specorator-product/tech.md` references ADR-0023 and notes first runtime dep.\n- `npm run verify` wall-clock regression ≤ 5% vs pre-migration baseline (NFR-ZSV-001).\n\n## Open follow-ups (non-blocking)\n\n- Glossary entries for `Diagnostic`, `ZodError`, `wrapper`, `schema-conformance test` — flagged in `tasks.md`. Run `/glossary:new \"<term>\"` before broader cross-feature reuse if needed.\n\n## Status\n\nCurrently on Stage 7 (Implementation), starting at T-ZSV-001 (dep-landing scaffolding slice). Worktree: `.worktrees/zod-script-validation/` on branch `feat/zod-script-validation`.\n\nParent: #98 (v0.7 epic).",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/209/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/209/timeline",
        "performed_via_github_app": null,
        "state_reason": null,
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25094410426,
      "node_id": "LE_lADOSNUxQM8AAAABBGq4js8AAAAF175Qug",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25094410426",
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
      "created_at": "2026-05-02T13:49:44Z",
      "label": {
        "name": "dependencies",
        "color": "0366d6"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/209",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/209/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/209/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/209/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/209",
        "id": 4369070222,
        "node_id": "I_kwDOSNUxQM8AAAABBGq4jg",
        "number": 209,
        "title": "v0.7.1 — Zod runtime validation for script-layer parsers",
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
            "id": 10815538354,
            "node_id": "LA_kwDOSNUxQM8AAAAChKgEsg",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/dependencies",
            "name": "dependencies",
            "color": "0366d6",
            "default": false,
            "description": "Dependency updates"
          },
          {
            "id": 10815538356,
            "node_id": "LA_kwDOSNUxQM8AAAAChKgEtA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:scripts",
            "name": "area:scripts",
            "color": "5319e7",
            "default": false,
            "description": "Script tooling and verification"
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
            "id": 10845759289,
            "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
            "name": "P2",
            "color": "d93f0b",
            "default": false,
            "description": "High / next-up, important but not blocking"
          },
          {
            "id": 10845806063,
            "node_id": "LA_kwDOSNUxQM8AAAAChnXd7w",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/v0.7.1",
            "name": "v0.7.1",
            "color": "ededed",
            "default": false,
            "description": "v0.7.1 patch release"
          },
          {
            "id": 10872207947,
            "node_id": "LA_kwDOSNUxQM8AAAACiAi6Sw",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:automation-hardening",
            "name": "roadmap:automation-hardening",
            "color": "22d3ee",
            "default": false,
            "description": "v0.7 automation contract — registry, verify tiers, agent checks, Zod runtime validation"
          }
        ],
        "state": "open",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 1,
        "created_at": "2026-05-02T13:49:43Z",
        "updated_at": "2026-05-05T18:49:00Z",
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
        "body": "**v0.7.1 — Zod runtime validation for script-layer parsers**\n\nPatch release of [v0.7](https://github.com/Luis85/agentic-workflow/issues/98). Adopts `zod ^4.x` as the first runtime dependency and migrates four `scripts/lib/` parsers from hand-rolled `typeof` guards to declarative schemas, preserving the stable `RELEASE_READINESS_*` and `RELEASE_PKG_*` diagnostic-code surfaces via a thin wrapper.\n\n## Why\n\n- Current `scripts/lib/` parsers validate input shapes with hand-rolled `typeof` ladders. Failures are noisy, error messages inconsistent, and TypeScript gets no inference from the validation logic.\n- `package.json` `\"files\"` ships `scripts/` to consumers; today `dependencies` is empty. Any runtime guard imported by a shipped script must land in `dependencies`, not `devDependencies`.\n- Stable `RELEASE_READINESS_*` and `RELEASE_PKG_*` diagnostic codes are a consumer-facing surface and must remain byte-identical.\n\nSee `specs/zod-script-validation/` (in-flight on branch `feat/zod-script-validation`).\n\n## Scope\n\n**In:**\n- `scripts/lib/release-package-contract.ts` — inline schema, wrapper for `RELEASE_PKG_*`.\n- `scripts/lib/release-readiness.ts` — sibling `release-readiness-schema.ts`, wrapper for `RELEASE_READINESS_*`. Semantic carve-outs (`checkTagAtMain`, quality-signal thresholds) remain imperative.\n- `scripts/lib/spec-state.ts` — sibling `spec-state-schema.ts` + post-schema imperative consistency pass.\n- `scripts/lib/traceability.ts` — inline regex schema for `area`.\n- `scripts/lib/zod-diagnostic.ts` (new shared wrapper).\n- `package.json` — `dependencies: { zod: ^4.0.0 }`; `npm-shrinkwrap.json` regen.\n- `docs/specorator-product/tech.md` — first-runtime-dep note + ADR-0023 reference.\n\n**Out (deferred):**\n- Markdown frontmatter validation across the broader workflow artifact set.\n- Replacing `parseSimpleYaml` (zod validates its `Record<string, unknown>` output).\n- Renaming or reshaping any `RELEASE_READINESS_*` / `RELEASE_PKG_*` identifier.\n\n## Spec artifacts (in worktree until merged)\n\n- [`specs/zod-script-validation/idea.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/specs/zod-script-validation/idea.md) — IDEA-ZSV-001 (accepted).\n- [`specs/zod-script-validation/research.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/specs/zod-script-validation/research.md) — RESEARCH-ZSV-001 (zod ^4 vs valibot vs assertShape, migration order, error format, test strategy).\n- [`specs/zod-script-validation/requirements.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/specs/zod-script-validation/requirements.md) — PRD-ZSV-001 (13 EARS reqs, 5 NFRs, all `must`).\n- [`specs/zod-script-validation/arc42-questionnaire.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/specs/zod-script-validation/arc42-questionnaire.md) — ARC42-ZSV-001 (answered).\n- [`specs/zod-script-validation/design.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/specs/zod-script-validation/design.md) — DESIGN-ZSV-001 (Part C only; Parts A+B skipped).\n- [`specs/zod-script-validation/spec.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/specs/zod-script-validation/spec.md) — SPECDOC-ZSV-001 (8 SPECs, 14 edge cases, 24 tests).\n- [`specs/zod-script-validation/tasks.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/specs/zod-script-validation/tasks.md) — TASKS-ZSV-001 (14 tasks, tracer-bullet, 4 per-target slice pairs).\n- [`docs/adr/0023-adopt-zod-as-first-runtime-dependency.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/docs/adr/0023-adopt-zod-as-first-runtime-dependency.md) — ADR-0023 (accepted).\n\n## Migration order\n\n1. `release-package-contract.ts` — cleanest, smallest surface.\n2. `release-readiness.ts` — largest (six shape schemas + args).\n3. `spec-state.ts` — cross-property consistency complexity.\n4. `traceability.ts` — single regex.\n\nEach per-target migration ships as one atomic commit (schema + wrapper integration + tests + parser refactor) per RISK-ZSV-004 mitigation.\n\n## Definition of done (from tasks.md)\n\n- All four target parsers route their shape validation through zod schemas.\n- `RELEASE_READINESS_*` and `RELEASE_PKG_*` diagnostic codes byte-identical for all currently-tested fixtures (REQ-ZSV-005, REQ-ZSV-006).\n- `npm run verify` green; `npm run test:scripts` green with all 24 `TEST-ZSV-NNN` cases added.\n- `package.json` `dependencies` carries `zod ^4.0.0`; `npm-shrinkwrap.json` regenerated.\n- `docs/specorator-product/tech.md` references ADR-0023 and notes first runtime dep.\n- `npm run verify` wall-clock regression ≤ 5% vs pre-migration baseline (NFR-ZSV-001).\n\n## Open follow-ups (non-blocking)\n\n- Glossary entries for `Diagnostic`, `ZodError`, `wrapper`, `schema-conformance test` — flagged in `tasks.md`. Run `/glossary:new \"<term>\"` before broader cross-feature reuse if needed.\n\n## Status\n\nCurrently on Stage 7 (Implementation), starting at T-ZSV-001 (dep-landing scaffolding slice). Worktree: `.worktrees/zod-script-validation/` on branch `feat/zod-script-validation`.\n\nParent: #98 (v0.7 epic).",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/209/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/209/timeline",
        "performed_via_github_app": null,
        "state_reason": null,
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25094410416,
      "node_id": "LE_lADOSNUxQM8AAAABBGq4js8AAAAF175QsA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25094410416",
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
      "created_at": "2026-05-02T13:49:44Z",
      "label": {
        "name": "enhancement",
        "color": "a2eeef"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/209",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/209/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/209/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/209/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/209",
        "id": 4369070222,
        "node_id": "I_kwDOSNUxQM8AAAABBGq4jg",
        "number": 209,
        "title": "v0.7.1 — Zod runtime validation for script-layer parsers",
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
            "id": 10815538354,
            "node_id": "LA_kwDOSNUxQM8AAAAChKgEsg",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/dependencies",
            "name": "dependencies",
            "color": "0366d6",
            "default": false,
            "description": "Dependency updates"
          },
          {
            "id": 10815538356,
            "node_id": "LA_kwDOSNUxQM8AAAAChKgEtA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:scripts",
            "name": "area:scripts",
            "color": "5319e7",
            "default": false,
            "description": "Script tooling and verification"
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
            "id": 10845759289,
            "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
            "name": "P2",
            "color": "d93f0b",
            "default": false,
            "description": "High / next-up, important but not blocking"
          },
          {
            "id": 10845806063,
            "node_id": "LA_kwDOSNUxQM8AAAAChnXd7w",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/v0.7.1",
            "name": "v0.7.1",
            "color": "ededed",
            "default": false,
            "description": "v0.7.1 patch release"
          },
          {
            "id": 10872207947,
            "node_id": "LA_kwDOSNUxQM8AAAACiAi6Sw",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:automation-hardening",
            "name": "roadmap:automation-hardening",
            "color": "22d3ee",
            "default": false,
            "description": "v0.7 automation contract — registry, verify tiers, agent checks, Zod runtime validation"
          }
        ],
        "state": "open",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 1,
        "created_at": "2026-05-02T13:49:43Z",
        "updated_at": "2026-05-05T18:49:00Z",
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
        "body": "**v0.7.1 — Zod runtime validation for script-layer parsers**\n\nPatch release of [v0.7](https://github.com/Luis85/agentic-workflow/issues/98). Adopts `zod ^4.x` as the first runtime dependency and migrates four `scripts/lib/` parsers from hand-rolled `typeof` guards to declarative schemas, preserving the stable `RELEASE_READINESS_*` and `RELEASE_PKG_*` diagnostic-code surfaces via a thin wrapper.\n\n## Why\n\n- Current `scripts/lib/` parsers validate input shapes with hand-rolled `typeof` ladders. Failures are noisy, error messages inconsistent, and TypeScript gets no inference from the validation logic.\n- `package.json` `\"files\"` ships `scripts/` to consumers; today `dependencies` is empty. Any runtime guard imported by a shipped script must land in `dependencies`, not `devDependencies`.\n- Stable `RELEASE_READINESS_*` and `RELEASE_PKG_*` diagnostic codes are a consumer-facing surface and must remain byte-identical.\n\nSee `specs/zod-script-validation/` (in-flight on branch `feat/zod-script-validation`).\n\n## Scope\n\n**In:**\n- `scripts/lib/release-package-contract.ts` — inline schema, wrapper for `RELEASE_PKG_*`.\n- `scripts/lib/release-readiness.ts` — sibling `release-readiness-schema.ts`, wrapper for `RELEASE_READINESS_*`. Semantic carve-outs (`checkTagAtMain`, quality-signal thresholds) remain imperative.\n- `scripts/lib/spec-state.ts` — sibling `spec-state-schema.ts` + post-schema imperative consistency pass.\n- `scripts/lib/traceability.ts` — inline regex schema for `area`.\n- `scripts/lib/zod-diagnostic.ts` (new shared wrapper).\n- `package.json` — `dependencies: { zod: ^4.0.0 }`; `npm-shrinkwrap.json` regen.\n- `docs/specorator-product/tech.md` — first-runtime-dep note + ADR-0023 reference.\n\n**Out (deferred):**\n- Markdown frontmatter validation across the broader workflow artifact set.\n- Replacing `parseSimpleYaml` (zod validates its `Record<string, unknown>` output).\n- Renaming or reshaping any `RELEASE_READINESS_*` / `RELEASE_PKG_*` identifier.\n\n## Spec artifacts (in worktree until merged)\n\n- [`specs/zod-script-validation/idea.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/specs/zod-script-validation/idea.md) — IDEA-ZSV-001 (accepted).\n- [`specs/zod-script-validation/research.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/specs/zod-script-validation/research.md) — RESEARCH-ZSV-001 (zod ^4 vs valibot vs assertShape, migration order, error format, test strategy).\n- [`specs/zod-script-validation/requirements.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/specs/zod-script-validation/requirements.md) — PRD-ZSV-001 (13 EARS reqs, 5 NFRs, all `must`).\n- [`specs/zod-script-validation/arc42-questionnaire.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/specs/zod-script-validation/arc42-questionnaire.md) — ARC42-ZSV-001 (answered).\n- [`specs/zod-script-validation/design.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/specs/zod-script-validation/design.md) — DESIGN-ZSV-001 (Part C only; Parts A+B skipped).\n- [`specs/zod-script-validation/spec.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/specs/zod-script-validation/spec.md) — SPECDOC-ZSV-001 (8 SPECs, 14 edge cases, 24 tests).\n- [`specs/zod-script-validation/tasks.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/specs/zod-script-validation/tasks.md) — TASKS-ZSV-001 (14 tasks, tracer-bullet, 4 per-target slice pairs).\n- [`docs/adr/0023-adopt-zod-as-first-runtime-dependency.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/docs/adr/0023-adopt-zod-as-first-runtime-dependency.md) — ADR-0023 (accepted).\n\n## Migration order\n\n1. `release-package-contract.ts` — cleanest, smallest surface.\n2. `release-readiness.ts` — largest (six shape schemas + args).\n3. `spec-state.ts` — cross-property consistency complexity.\n4. `traceability.ts` — single regex.\n\nEach per-target migration ships as one atomic commit (schema + wrapper integration + tests + parser refactor) per RISK-ZSV-004 mitigation.\n\n## Definition of done (from tasks.md)\n\n- All four target parsers route their shape validation through zod schemas.\n- `RELEASE_READINESS_*` and `RELEASE_PKG_*` diagnostic codes byte-identical for all currently-tested fixtures (REQ-ZSV-005, REQ-ZSV-006).\n- `npm run verify` green; `npm run test:scripts` green with all 24 `TEST-ZSV-NNN` cases added.\n- `package.json` `dependencies` carries `zod ^4.0.0`; `npm-shrinkwrap.json` regenerated.\n- `docs/specorator-product/tech.md` references ADR-0023 and notes first runtime dep.\n- `npm run verify` wall-clock regression ≤ 5% vs pre-migration baseline (NFR-ZSV-001).\n\n## Open follow-ups (non-blocking)\n\n- Glossary entries for `Diagnostic`, `ZodError`, `wrapper`, `schema-conformance test` — flagged in `tasks.md`. Run `/glossary:new \"<term>\"` before broader cross-feature reuse if needed.\n\n## Status\n\nCurrently on Stage 7 (Implementation), starting at T-ZSV-001 (dep-landing scaffolding slice). Worktree: `.worktrees/zod-script-validation/` on branch `feat/zod-script-validation`.\n\nParent: #98 (v0.7 epic).",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/209/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/209/timeline",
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
