---
number: 210
kind: pull-request
type: pull-request
type_locked: false
title: "docs(zod-script-validation): land specs + ADR-0023 for v0.7.1"
aliases:
  - "docs(zod-script-validation): land specs + ADR-0023 for v0.7.1"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/210
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-02T13:58:19Z
updated_at: 2026-05-02T14:06:40Z
closed_at: 2026-05-02T14:06:39Z
comments_count: 0
events_count: 4
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-02T14:06:39Z
merge_commit_sha: 29995c47a4598f4712499d5f4f11d63b283a6ded
base_ref: main
head_ref: feat/zod-script-validation
review_count: 0
review_comments_count: 0
commit_count: 2
changed_files: 10
additions: 3185
deletions: 0
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

# docs(zod-script-validation): land specs + ADR-0023 for v0.7.1

Source: https://github.com/Luis85/agentic-workflow/pull/210

## Body

## Summary

Lands the spec-driven artifacts (Stages 1–6 + arc42 baseline + ADR-0023) for the **zod runtime-validation** feature targeting **v0.7.1**.

This PR contains **docs only — no code**. Implementation lands in follow-up PRs against this branch (or its successor) per `tasks.md`.

Roadmap epic: #209 (parent: #98 v0.7).

## What's included

| Artifact | ID | Status |
|---|---|---|
| `specs/zod-script-validation/idea.md` | `IDEA-ZSV-001` | accepted |
| `specs/zod-script-validation/research.md` | `RESEARCH-ZSV-001` | complete |
| `specs/zod-script-validation/requirements.md` | `PRD-ZSV-001` | accepted (13 EARS reqs, 5 NFRs, all `must`) |
| `specs/zod-script-validation/arc42-questionnaire.md` | `ARC42-ZSV-001` | answered |
| `specs/zod-script-validation/design.md` | `DESIGN-ZSV-001` | accepted (Part C only; UX+UI skipped) |
| `specs/zod-script-validation/spec.md` | `SPECDOC-ZSV-001` | accepted (8 SPECs, 14 ECs, 24 tests) |
| `specs/zod-script-validation/tasks.md` | `TASKS-ZSV-001` | accepted (14 tasks, tracer-bullet, 4 per-target slice pairs) |
| `specs/zod-script-validation/workflow-state.md` | — | current_stage: implementation |
| `docs/adr/0023-adopt-zod-as-first-runtime-dependency.md` | `ADR-0023` | **accepted** |
| `docs/adr/README.md` | — | regenerated index |

## Decisions locked

- **CLAR-001** — Scope: scripts-only (four parsers).
- **CLAR-002** — Dep policy: `zod ^4.0.0` in `dependencies`. ADR-0023 formalises.
- **CLAR-003** — Wrapper module: shared `scripts/lib/zod-diagnostic.ts`.
- **CLAR-004** — Schema location: sibling files for readiness + spec-state; inline for contract + traceability.
- **CLAR-005** — Test fixtures: inline (4×2 fixtures total).

## Risks surfaced (with mitigations)

`RISK-ZSV-001` supply-chain (first runtime dep), `RISK-ZSV-002` zod major churn, `RISK-ZSV-003` error-format regression, `RISK-ZSV-004` test-coverage gap during atomic migration, `RISK-ZSV-005` `parseSimpleYaml` boundary, `RISK-ZSV-006` semantic mis-classification, `RISK-ZSV-007` circular-import risk between sibling schema/parser modules. Mitigations recorded in design.md and arc42-questionnaire.md §11.

## Migration order (locked)

1. `release-package-contract.ts`
2. `release-readiness.ts`
3. `spec-state.ts`
4. `traceability.ts`

Each per-target migration ships as one atomic commit (schema + wrapper integration + tests + parser refactor).

## Verify gate

`npm run verify` green locally on this branch — 18 gates pass, 209 tests.

## Test plan

- [x] `npm run verify` green locally before push.
- [ ] CI verify gate green on PR.
- [ ] PR-title check (Conventional Commits).
- [ ] Spell check.
- [ ] Reviewer confirms ADR-0023 status `accepted` is intentional (yes — flipped at design gate per arc42-baseline skill Step 3).
- [ ] Reviewer scans `tasks.md` ordering against migration order in research/design.
- [ ] No code changes in this PR — implementation lands in follow-up PRs starting with T-ZSV-001.

## Glossary follow-ups (non-blocking)

`Diagnostic`, `ZodError`, `wrapper`, `schema-conformance test` flagged in `tasks.md` for `/glossary:new` if cross-feature durability is needed before Stage 7.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

## Comments
_No comments._

## Issue Events

```json
[
  {
    "id": 25094575426,
    "node_id": "HRDE_lADOSNUxQM8AAAABBGsWzM8AAAAF18DVQg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25094575426",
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
    "created_at": "2026-05-02T14:06:40Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/210",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/210/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/210/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/210/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/210",
      "id": 4369094348,
      "node_id": "PR_kwDOSNUxQM7Xpeeu",
      "number": 210,
      "title": "docs(zod-script-validation): land specs + ADR-0023 for v0.7.1",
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
      "created_at": "2026-05-02T13:58:19Z",
      "updated_at": "2026-05-02T14:06:40Z",
      "closed_at": "2026-05-02T14:06:39Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/210",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/210",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/210.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/210.patch",
        "merged_at": "2026-05-02T14:06:39Z"
      },
      "body": "## Summary\n\nLands the spec-driven artifacts (Stages 1–6 + arc42 baseline + ADR-0023) for the **zod runtime-validation** feature targeting **v0.7.1**.\n\nThis PR contains **docs only — no code**. Implementation lands in follow-up PRs against this branch (or its successor) per `tasks.md`.\n\nRoadmap epic: #209 (parent: #98 v0.7).\n\n## What's included\n\n| Artifact | ID | Status |\n|---|---|---|\n| `specs/zod-script-validation/idea.md` | `IDEA-ZSV-001` | accepted |\n| `specs/zod-script-validation/research.md` | `RESEARCH-ZSV-001` | complete |\n| `specs/zod-script-validation/requirements.md` | `PRD-ZSV-001` | accepted (13 EARS reqs, 5 NFRs, all `must`) |\n| `specs/zod-script-validation/arc42-questionnaire.md` | `ARC42-ZSV-001` | answered |\n| `specs/zod-script-validation/design.md` | `DESIGN-ZSV-001` | accepted (Part C only; UX+UI skipped) |\n| `specs/zod-script-validation/spec.md` | `SPECDOC-ZSV-001` | accepted (8 SPECs, 14 ECs, 24 tests) |\n| `specs/zod-script-validation/tasks.md` | `TASKS-ZSV-001` | accepted (14 tasks, tracer-bullet, 4 per-target slice pairs) |\n| `specs/zod-script-validation/workflow-state.md` | — | current_stage: implementation |\n| `docs/adr/0023-adopt-zod-as-first-runtime-dependency.md` | `ADR-0023` | **accepted** |\n| `docs/adr/README.md` | — | regenerated index |\n\n## Decisions locked\n\n- **CLAR-001** — Scope: scripts-only (four parsers).\n- **CLAR-002** — Dep policy: `zod ^4.0.0` in `dependencies`. ADR-0023 formalises.\n- **CLAR-003** — Wrapper module: shared `scripts/lib/zod-diagnostic.ts`.\n- **CLAR-004** — Schema location: sibling files for readiness + spec-state; inline for contract + traceability.\n- **CLAR-005** — Test fixtures: inline (4×2 fixtures total).\n\n## Risks surfaced (with mitigations)\n\n`RISK-ZSV-001` supply-chain (first runtime dep), `RISK-ZSV-002` zod major churn, `RISK-ZSV-003` error-format regression, `RISK-ZSV-004` test-coverage gap during atomic migration, `RISK-ZSV-005` `parseSimpleYaml` boundary, `RISK-ZSV-006` semantic mis-classification, `RISK-ZSV-007` circular-import risk between sibling schema/parser modules. Mitigations recorded in design.md and arc42-questionnaire.md §11.\n\n## Migration order (locked)\n\n1. `release-package-contract.ts`\n2. `release-readiness.ts`\n3. `spec-state.ts`\n4. `traceability.ts`\n\nEach per-target migration ships as one atomic commit (schema + wrapper integration + tests + parser refactor).\n\n## Verify gate\n\n`npm run verify` green locally on this branch — 18 gates pass, 209 tests.\n\n## Test plan\n\n- [x] `npm run verify` green locally before push.\n- [ ] CI verify gate green on PR.\n- [ ] PR-title check (Conventional Commits).\n- [ ] Spell check.\n- [ ] Reviewer confirms ADR-0023 status `accepted` is intentional (yes — flipped at design gate per arc42-baseline skill Step 3).\n- [ ] Reviewer scans `tasks.md` ordering against migration order in research/design.\n- [ ] No code changes in this PR — implementation lands in follow-up PRs starting with T-ZSV-001.\n\n## Glossary follow-ups (non-blocking)\n\n`Diagnostic`, `ZodError`, `wrapper`, `schema-conformance test` flagged in `tasks.md` for `/glossary:new` if cross-feature durability is needed before Stage 7.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/210/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/210/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25094575236,
    "node_id": "CE_lADOSNUxQM8AAAABBGsWzM8AAAAF18DUhA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25094575236",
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
    "created_at": "2026-05-02T14:06:39Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/210",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/210/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/210/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/210/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/210",
      "id": 4369094348,
      "node_id": "PR_kwDOSNUxQM7Xpeeu",
      "number": 210,
      "title": "docs(zod-script-validation): land specs + ADR-0023 for v0.7.1",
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
      "created_at": "2026-05-02T13:58:19Z",
      "updated_at": "2026-05-02T14:06:40Z",
      "closed_at": "2026-05-02T14:06:39Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/210",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/210",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/210.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/210.patch",
        "merged_at": "2026-05-02T14:06:39Z"
      },
      "body": "## Summary\n\nLands the spec-driven artifacts (Stages 1–6 + arc42 baseline + ADR-0023) for the **zod runtime-validation** feature targeting **v0.7.1**.\n\nThis PR contains **docs only — no code**. Implementation lands in follow-up PRs against this branch (or its successor) per `tasks.md`.\n\nRoadmap epic: #209 (parent: #98 v0.7).\n\n## What's included\n\n| Artifact | ID | Status |\n|---|---|---|\n| `specs/zod-script-validation/idea.md` | `IDEA-ZSV-001` | accepted |\n| `specs/zod-script-validation/research.md` | `RESEARCH-ZSV-001` | complete |\n| `specs/zod-script-validation/requirements.md` | `PRD-ZSV-001` | accepted (13 EARS reqs, 5 NFRs, all `must`) |\n| `specs/zod-script-validation/arc42-questionnaire.md` | `ARC42-ZSV-001` | answered |\n| `specs/zod-script-validation/design.md` | `DESIGN-ZSV-001` | accepted (Part C only; UX+UI skipped) |\n| `specs/zod-script-validation/spec.md` | `SPECDOC-ZSV-001` | accepted (8 SPECs, 14 ECs, 24 tests) |\n| `specs/zod-script-validation/tasks.md` | `TASKS-ZSV-001` | accepted (14 tasks, tracer-bullet, 4 per-target slice pairs) |\n| `specs/zod-script-validation/workflow-state.md` | — | current_stage: implementation |\n| `docs/adr/0023-adopt-zod-as-first-runtime-dependency.md` | `ADR-0023` | **accepted** |\n| `docs/adr/README.md` | — | regenerated index |\n\n## Decisions locked\n\n- **CLAR-001** — Scope: scripts-only (four parsers).\n- **CLAR-002** — Dep policy: `zod ^4.0.0` in `dependencies`. ADR-0023 formalises.\n- **CLAR-003** — Wrapper module: shared `scripts/lib/zod-diagnostic.ts`.\n- **CLAR-004** — Schema location: sibling files for readiness + spec-state; inline for contract + traceability.\n- **CLAR-005** — Test fixtures: inline (4×2 fixtures total).\n\n## Risks surfaced (with mitigations)\n\n`RISK-ZSV-001` supply-chain (first runtime dep), `RISK-ZSV-002` zod major churn, `RISK-ZSV-003` error-format regression, `RISK-ZSV-004` test-coverage gap during atomic migration, `RISK-ZSV-005` `parseSimpleYaml` boundary, `RISK-ZSV-006` semantic mis-classification, `RISK-ZSV-007` circular-import risk between sibling schema/parser modules. Mitigations recorded in design.md and arc42-questionnaire.md §11.\n\n## Migration order (locked)\n\n1. `release-package-contract.ts`\n2. `release-readiness.ts`\n3. `spec-state.ts`\n4. `traceability.ts`\n\nEach per-target migration ships as one atomic commit (schema + wrapper integration + tests + parser refactor).\n\n## Verify gate\n\n`npm run verify` green locally on this branch — 18 gates pass, 209 tests.\n\n## Test plan\n\n- [x] `npm run verify` green locally before push.\n- [ ] CI verify gate green on PR.\n- [ ] PR-title check (Conventional Commits).\n- [ ] Spell check.\n- [ ] Reviewer confirms ADR-0023 status `accepted` is intentional (yes — flipped at design gate per arc42-baseline skill Step 3).\n- [ ] Reviewer scans `tasks.md` ordering against migration order in research/design.\n- [ ] No code changes in this PR — implementation lands in follow-up PRs starting with T-ZSV-001.\n\n## Glossary follow-ups (non-blocking)\n\n`Diagnostic`, `ZodError`, `wrapper`, `schema-conformance test` flagged in `tasks.md` for `/glossary:new` if cross-feature durability is needed before Stage 7.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/210/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/210/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25094575215,
    "node_id": "ME_lADOSNUxQM8AAAABBGsWzM8AAAAF18DUbw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25094575215",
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
    "commit_id": "29995c47a4598f4712499d5f4f11d63b283a6ded",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/29995c47a4598f4712499d5f4f11d63b283a6ded",
    "created_at": "2026-05-02T14:06:39Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/210",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/210/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/210/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/210/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/210",
      "id": 4369094348,
      "node_id": "PR_kwDOSNUxQM7Xpeeu",
      "number": 210,
      "title": "docs(zod-script-validation): land specs + ADR-0023 for v0.7.1",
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
      "created_at": "2026-05-02T13:58:19Z",
      "updated_at": "2026-05-02T14:06:40Z",
      "closed_at": "2026-05-02T14:06:39Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/210",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/210",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/210.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/210.patch",
        "merged_at": "2026-05-02T14:06:39Z"
      },
      "body": "## Summary\n\nLands the spec-driven artifacts (Stages 1–6 + arc42 baseline + ADR-0023) for the **zod runtime-validation** feature targeting **v0.7.1**.\n\nThis PR contains **docs only — no code**. Implementation lands in follow-up PRs against this branch (or its successor) per `tasks.md`.\n\nRoadmap epic: #209 (parent: #98 v0.7).\n\n## What's included\n\n| Artifact | ID | Status |\n|---|---|---|\n| `specs/zod-script-validation/idea.md` | `IDEA-ZSV-001` | accepted |\n| `specs/zod-script-validation/research.md` | `RESEARCH-ZSV-001` | complete |\n| `specs/zod-script-validation/requirements.md` | `PRD-ZSV-001` | accepted (13 EARS reqs, 5 NFRs, all `must`) |\n| `specs/zod-script-validation/arc42-questionnaire.md` | `ARC42-ZSV-001` | answered |\n| `specs/zod-script-validation/design.md` | `DESIGN-ZSV-001` | accepted (Part C only; UX+UI skipped) |\n| `specs/zod-script-validation/spec.md` | `SPECDOC-ZSV-001` | accepted (8 SPECs, 14 ECs, 24 tests) |\n| `specs/zod-script-validation/tasks.md` | `TASKS-ZSV-001` | accepted (14 tasks, tracer-bullet, 4 per-target slice pairs) |\n| `specs/zod-script-validation/workflow-state.md` | — | current_stage: implementation |\n| `docs/adr/0023-adopt-zod-as-first-runtime-dependency.md` | `ADR-0023` | **accepted** |\n| `docs/adr/README.md` | — | regenerated index |\n\n## Decisions locked\n\n- **CLAR-001** — Scope: scripts-only (four parsers).\n- **CLAR-002** — Dep policy: `zod ^4.0.0` in `dependencies`. ADR-0023 formalises.\n- **CLAR-003** — Wrapper module: shared `scripts/lib/zod-diagnostic.ts`.\n- **CLAR-004** — Schema location: sibling files for readiness + spec-state; inline for contract + traceability.\n- **CLAR-005** — Test fixtures: inline (4×2 fixtures total).\n\n## Risks surfaced (with mitigations)\n\n`RISK-ZSV-001` supply-chain (first runtime dep), `RISK-ZSV-002` zod major churn, `RISK-ZSV-003` error-format regression, `RISK-ZSV-004` test-coverage gap during atomic migration, `RISK-ZSV-005` `parseSimpleYaml` boundary, `RISK-ZSV-006` semantic mis-classification, `RISK-ZSV-007` circular-import risk between sibling schema/parser modules. Mitigations recorded in design.md and arc42-questionnaire.md §11.\n\n## Migration order (locked)\n\n1. `release-package-contract.ts`\n2. `release-readiness.ts`\n3. `spec-state.ts`\n4. `traceability.ts`\n\nEach per-target migration ships as one atomic commit (schema + wrapper integration + tests + parser refactor).\n\n## Verify gate\n\n`npm run verify` green locally on this branch — 18 gates pass, 209 tests.\n\n## Test plan\n\n- [x] `npm run verify` green locally before push.\n- [ ] CI verify gate green on PR.\n- [ ] PR-title check (Conventional Commits).\n- [ ] Spell check.\n- [ ] Reviewer confirms ADR-0023 status `accepted` is intentional (yes — flipped at design gate per arc42-baseline skill Step 3).\n- [ ] Reviewer scans `tasks.md` ordering against migration order in research/design.\n- [ ] No code changes in this PR — implementation lands in follow-up PRs starting with T-ZSV-001.\n\n## Glossary follow-ups (non-blocking)\n\n`Diagnostic`, `ZodError`, `wrapper`, `schema-conformance test` flagged in `tasks.md` for `/glossary:new` if cross-feature durability is needed before Stage 7.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/210/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/210/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25094537404,
    "node_id": "RFRE_lADOSNUxQM8AAAABBGsWzM8AAAAF18BAvA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25094537404",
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
    "event": "ready_for_review",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-05-02T14:02:52Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/210",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/210/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/210/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/210/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/210",
      "id": 4369094348,
      "node_id": "PR_kwDOSNUxQM7Xpeeu",
      "number": 210,
      "title": "docs(zod-script-validation): land specs + ADR-0023 for v0.7.1",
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
      "created_at": "2026-05-02T13:58:19Z",
      "updated_at": "2026-05-02T14:06:40Z",
      "closed_at": "2026-05-02T14:06:39Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/210",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/210",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/210.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/210.patch",
        "merged_at": "2026-05-02T14:06:39Z"
      },
      "body": "## Summary\n\nLands the spec-driven artifacts (Stages 1–6 + arc42 baseline + ADR-0023) for the **zod runtime-validation** feature targeting **v0.7.1**.\n\nThis PR contains **docs only — no code**. Implementation lands in follow-up PRs against this branch (or its successor) per `tasks.md`.\n\nRoadmap epic: #209 (parent: #98 v0.7).\n\n## What's included\n\n| Artifact | ID | Status |\n|---|---|---|\n| `specs/zod-script-validation/idea.md` | `IDEA-ZSV-001` | accepted |\n| `specs/zod-script-validation/research.md` | `RESEARCH-ZSV-001` | complete |\n| `specs/zod-script-validation/requirements.md` | `PRD-ZSV-001` | accepted (13 EARS reqs, 5 NFRs, all `must`) |\n| `specs/zod-script-validation/arc42-questionnaire.md` | `ARC42-ZSV-001` | answered |\n| `specs/zod-script-validation/design.md` | `DESIGN-ZSV-001` | accepted (Part C only; UX+UI skipped) |\n| `specs/zod-script-validation/spec.md` | `SPECDOC-ZSV-001` | accepted (8 SPECs, 14 ECs, 24 tests) |\n| `specs/zod-script-validation/tasks.md` | `TASKS-ZSV-001` | accepted (14 tasks, tracer-bullet, 4 per-target slice pairs) |\n| `specs/zod-script-validation/workflow-state.md` | — | current_stage: implementation |\n| `docs/adr/0023-adopt-zod-as-first-runtime-dependency.md` | `ADR-0023` | **accepted** |\n| `docs/adr/README.md` | — | regenerated index |\n\n## Decisions locked\n\n- **CLAR-001** — Scope: scripts-only (four parsers).\n- **CLAR-002** — Dep policy: `zod ^4.0.0` in `dependencies`. ADR-0023 formalises.\n- **CLAR-003** — Wrapper module: shared `scripts/lib/zod-diagnostic.ts`.\n- **CLAR-004** — Schema location: sibling files for readiness + spec-state; inline for contract + traceability.\n- **CLAR-005** — Test fixtures: inline (4×2 fixtures total).\n\n## Risks surfaced (with mitigations)\n\n`RISK-ZSV-001` supply-chain (first runtime dep), `RISK-ZSV-002` zod major churn, `RISK-ZSV-003` error-format regression, `RISK-ZSV-004` test-coverage gap during atomic migration, `RISK-ZSV-005` `parseSimpleYaml` boundary, `RISK-ZSV-006` semantic mis-classification, `RISK-ZSV-007` circular-import risk between sibling schema/parser modules. Mitigations recorded in design.md and arc42-questionnaire.md §11.\n\n## Migration order (locked)\n\n1. `release-package-contract.ts`\n2. `release-readiness.ts`\n3. `spec-state.ts`\n4. `traceability.ts`\n\nEach per-target migration ships as one atomic commit (schema + wrapper integration + tests + parser refactor).\n\n## Verify gate\n\n`npm run verify` green locally on this branch — 18 gates pass, 209 tests.\n\n## Test plan\n\n- [x] `npm run verify` green locally before push.\n- [ ] CI verify gate green on PR.\n- [ ] PR-title check (Conventional Commits).\n- [ ] Spell check.\n- [ ] Reviewer confirms ADR-0023 status `accepted` is intentional (yes — flipped at design gate per arc42-baseline skill Step 3).\n- [ ] Reviewer scans `tasks.md` ordering against migration order in research/design.\n- [ ] No code changes in this PR — implementation lands in follow-up PRs starting with T-ZSV-001.\n\n## Glossary follow-ups (non-blocking)\n\n`Diagnostic`, `ZodError`, `wrapper`, `schema-conformance test` flagged in `tasks.md` for `/glossary:new` if cross-feature durability is needed before Stage 7.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/210/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/210/timeline",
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
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/210",
    "id": 3617974190,
    "node_id": "PR_kwDOSNUxQM7Xpeeu",
    "html_url": "https://github.com/Luis85/agentic-workflow/pull/210",
    "diff_url": "https://github.com/Luis85/agentic-workflow/pull/210.diff",
    "patch_url": "https://github.com/Luis85/agentic-workflow/pull/210.patch",
    "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/210",
    "number": 210,
    "state": "closed",
    "locked": false,
    "title": "docs(zod-script-validation): land specs + ADR-0023 for v0.7.1",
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
    "body": "## Summary\n\nLands the spec-driven artifacts (Stages 1–6 + arc42 baseline + ADR-0023) for the **zod runtime-validation** feature targeting **v0.7.1**.\n\nThis PR contains **docs only — no code**. Implementation lands in follow-up PRs against this branch (or its successor) per `tasks.md`.\n\nRoadmap epic: #209 (parent: #98 v0.7).\n\n## What's included\n\n| Artifact | ID | Status |\n|---|---|---|\n| `specs/zod-script-validation/idea.md` | `IDEA-ZSV-001` | accepted |\n| `specs/zod-script-validation/research.md` | `RESEARCH-ZSV-001` | complete |\n| `specs/zod-script-validation/requirements.md` | `PRD-ZSV-001` | accepted (13 EARS reqs, 5 NFRs, all `must`) |\n| `specs/zod-script-validation/arc42-questionnaire.md` | `ARC42-ZSV-001` | answered |\n| `specs/zod-script-validation/design.md` | `DESIGN-ZSV-001` | accepted (Part C only; UX+UI skipped) |\n| `specs/zod-script-validation/spec.md` | `SPECDOC-ZSV-001` | accepted (8 SPECs, 14 ECs, 24 tests) |\n| `specs/zod-script-validation/tasks.md` | `TASKS-ZSV-001` | accepted (14 tasks, tracer-bullet, 4 per-target slice pairs) |\n| `specs/zod-script-validation/workflow-state.md` | — | current_stage: implementation |\n| `docs/adr/0023-adopt-zod-as-first-runtime-dependency.md` | `ADR-0023` | **accepted** |\n| `docs/adr/README.md` | — | regenerated index |\n\n## Decisions locked\n\n- **CLAR-001** — Scope: scripts-only (four parsers).\n- **CLAR-002** — Dep policy: `zod ^4.0.0` in `dependencies`. ADR-0023 formalises.\n- **CLAR-003** — Wrapper module: shared `scripts/lib/zod-diagnostic.ts`.\n- **CLAR-004** — Schema location: sibling files for readiness + spec-state; inline for contract + traceability.\n- **CLAR-005** — Test fixtures: inline (4×2 fixtures total).\n\n## Risks surfaced (with mitigations)\n\n`RISK-ZSV-001` supply-chain (first runtime dep), `RISK-ZSV-002` zod major churn, `RISK-ZSV-003` error-format regression, `RISK-ZSV-004` test-coverage gap during atomic migration, `RISK-ZSV-005` `parseSimpleYaml` boundary, `RISK-ZSV-006` semantic mis-classification, `RISK-ZSV-007` circular-import risk between sibling schema/parser modules. Mitigations recorded in design.md and arc42-questionnaire.md §11.\n\n## Migration order (locked)\n\n1. `release-package-contract.ts`\n2. `release-readiness.ts`\n3. `spec-state.ts`\n4. `traceability.ts`\n\nEach per-target migration ships as one atomic commit (schema + wrapper integration + tests + parser refactor).\n\n## Verify gate\n\n`npm run verify` green locally on this branch — 18 gates pass, 209 tests.\n\n## Test plan\n\n- [x] `npm run verify` green locally before push.\n- [ ] CI verify gate green on PR.\n- [ ] PR-title check (Conventional Commits).\n- [ ] Spell check.\n- [ ] Reviewer confirms ADR-0023 status `accepted` is intentional (yes — flipped at design gate per arc42-baseline skill Step 3).\n- [ ] Reviewer scans `tasks.md` ordering against migration order in research/design.\n- [ ] No code changes in this PR — implementation lands in follow-up PRs starting with T-ZSV-001.\n\n## Glossary follow-ups (non-blocking)\n\n`Diagnostic`, `ZodError`, `wrapper`, `schema-conformance test` flagged in `tasks.md` for `/glossary:new` if cross-feature durability is needed before Stage 7.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
    "created_at": "2026-05-02T13:58:19Z",
    "updated_at": "2026-05-02T14:06:40Z",
    "closed_at": "2026-05-02T14:06:39Z",
    "merged_at": "2026-05-02T14:06:39Z",
    "merge_commit_sha": "29995c47a4598f4712499d5f4f11d63b283a6ded",
    "assignees": [],
    "requested_reviewers": [],
    "requested_teams": [],
    "labels": [],
    "milestone": null,
    "draft": false,
    "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/210/commits",
    "review_comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/210/comments",
    "review_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/210/comments",
    "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/d71d5c78ac8e1a2abf19d2b236d7aa8c3f53fae0",
    "head": {
      "label": "Luis85:feat/zod-script-validation",
      "ref": "feat/zod-script-validation",
      "sha": "d71d5c78ac8e1a2abf19d2b236d7aa8c3f53fae0",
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
      "sha": "0f7da6aed8cab7c3c13398c1500fb26ee8f5a262",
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
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/210"
      },
      "html": {
        "href": "https://github.com/Luis85/agentic-workflow/pull/210"
      },
      "issue": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/210"
      },
      "comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/210/comments"
      },
      "review_comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/210/comments"
      },
      "review_comment": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}"
      },
      "commits": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/210/commits"
      },
      "statuses": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/d71d5c78ac8e1a2abf19d2b236d7aa8c3f53fae0"
      }
    },
    "author_association": "OWNER",
    "auto_merge": null,
    "assignee": null,
    "active_lock_reason": null,
    "commits": 2,
    "changed_files": 10,
    "additions": 3185,
    "deletions": 0
  },
  "comments": [],
  "events": [
    {
      "id": 25094575426,
      "node_id": "HRDE_lADOSNUxQM8AAAABBGsWzM8AAAAF18DVQg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25094575426",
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
      "created_at": "2026-05-02T14:06:40Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/210",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/210/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/210/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/210/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/210",
        "id": 4369094348,
        "node_id": "PR_kwDOSNUxQM7Xpeeu",
        "number": 210,
        "title": "docs(zod-script-validation): land specs + ADR-0023 for v0.7.1",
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
        "created_at": "2026-05-02T13:58:19Z",
        "updated_at": "2026-05-02T14:06:40Z",
        "closed_at": "2026-05-02T14:06:39Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/210",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/210",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/210.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/210.patch",
          "merged_at": "2026-05-02T14:06:39Z"
        },
        "body": "## Summary\n\nLands the spec-driven artifacts (Stages 1–6 + arc42 baseline + ADR-0023) for the **zod runtime-validation** feature targeting **v0.7.1**.\n\nThis PR contains **docs only — no code**. Implementation lands in follow-up PRs against this branch (or its successor) per `tasks.md`.\n\nRoadmap epic: #209 (parent: #98 v0.7).\n\n## What's included\n\n| Artifact | ID | Status |\n|---|---|---|\n| `specs/zod-script-validation/idea.md` | `IDEA-ZSV-001` | accepted |\n| `specs/zod-script-validation/research.md` | `RESEARCH-ZSV-001` | complete |\n| `specs/zod-script-validation/requirements.md` | `PRD-ZSV-001` | accepted (13 EARS reqs, 5 NFRs, all `must`) |\n| `specs/zod-script-validation/arc42-questionnaire.md` | `ARC42-ZSV-001` | answered |\n| `specs/zod-script-validation/design.md` | `DESIGN-ZSV-001` | accepted (Part C only; UX+UI skipped) |\n| `specs/zod-script-validation/spec.md` | `SPECDOC-ZSV-001` | accepted (8 SPECs, 14 ECs, 24 tests) |\n| `specs/zod-script-validation/tasks.md` | `TASKS-ZSV-001` | accepted (14 tasks, tracer-bullet, 4 per-target slice pairs) |\n| `specs/zod-script-validation/workflow-state.md` | — | current_stage: implementation |\n| `docs/adr/0023-adopt-zod-as-first-runtime-dependency.md` | `ADR-0023` | **accepted** |\n| `docs/adr/README.md` | — | regenerated index |\n\n## Decisions locked\n\n- **CLAR-001** — Scope: scripts-only (four parsers).\n- **CLAR-002** — Dep policy: `zod ^4.0.0` in `dependencies`. ADR-0023 formalises.\n- **CLAR-003** — Wrapper module: shared `scripts/lib/zod-diagnostic.ts`.\n- **CLAR-004** — Schema location: sibling files for readiness + spec-state; inline for contract + traceability.\n- **CLAR-005** — Test fixtures: inline (4×2 fixtures total).\n\n## Risks surfaced (with mitigations)\n\n`RISK-ZSV-001` supply-chain (first runtime dep), `RISK-ZSV-002` zod major churn, `RISK-ZSV-003` error-format regression, `RISK-ZSV-004` test-coverage gap during atomic migration, `RISK-ZSV-005` `parseSimpleYaml` boundary, `RISK-ZSV-006` semantic mis-classification, `RISK-ZSV-007` circular-import risk between sibling schema/parser modules. Mitigations recorded in design.md and arc42-questionnaire.md §11.\n\n## Migration order (locked)\n\n1. `release-package-contract.ts`\n2. `release-readiness.ts`\n3. `spec-state.ts`\n4. `traceability.ts`\n\nEach per-target migration ships as one atomic commit (schema + wrapper integration + tests + parser refactor).\n\n## Verify gate\n\n`npm run verify` green locally on this branch — 18 gates pass, 209 tests.\n\n## Test plan\n\n- [x] `npm run verify` green locally before push.\n- [ ] CI verify gate green on PR.\n- [ ] PR-title check (Conventional Commits).\n- [ ] Spell check.\n- [ ] Reviewer confirms ADR-0023 status `accepted` is intentional (yes — flipped at design gate per arc42-baseline skill Step 3).\n- [ ] Reviewer scans `tasks.md` ordering against migration order in research/design.\n- [ ] No code changes in this PR — implementation lands in follow-up PRs starting with T-ZSV-001.\n\n## Glossary follow-ups (non-blocking)\n\n`Diagnostic`, `ZodError`, `wrapper`, `schema-conformance test` flagged in `tasks.md` for `/glossary:new` if cross-feature durability is needed before Stage 7.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/210/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/210/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25094575236,
      "node_id": "CE_lADOSNUxQM8AAAABBGsWzM8AAAAF18DUhA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25094575236",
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
      "created_at": "2026-05-02T14:06:39Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/210",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/210/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/210/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/210/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/210",
        "id": 4369094348,
        "node_id": "PR_kwDOSNUxQM7Xpeeu",
        "number": 210,
        "title": "docs(zod-script-validation): land specs + ADR-0023 for v0.7.1",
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
        "created_at": "2026-05-02T13:58:19Z",
        "updated_at": "2026-05-02T14:06:40Z",
        "closed_at": "2026-05-02T14:06:39Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/210",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/210",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/210.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/210.patch",
          "merged_at": "2026-05-02T14:06:39Z"
        },
        "body": "## Summary\n\nLands the spec-driven artifacts (Stages 1–6 + arc42 baseline + ADR-0023) for the **zod runtime-validation** feature targeting **v0.7.1**.\n\nThis PR contains **docs only — no code**. Implementation lands in follow-up PRs against this branch (or its successor) per `tasks.md`.\n\nRoadmap epic: #209 (parent: #98 v0.7).\n\n## What's included\n\n| Artifact | ID | Status |\n|---|---|---|\n| `specs/zod-script-validation/idea.md` | `IDEA-ZSV-001` | accepted |\n| `specs/zod-script-validation/research.md` | `RESEARCH-ZSV-001` | complete |\n| `specs/zod-script-validation/requirements.md` | `PRD-ZSV-001` | accepted (13 EARS reqs, 5 NFRs, all `must`) |\n| `specs/zod-script-validation/arc42-questionnaire.md` | `ARC42-ZSV-001` | answered |\n| `specs/zod-script-validation/design.md` | `DESIGN-ZSV-001` | accepted (Part C only; UX+UI skipped) |\n| `specs/zod-script-validation/spec.md` | `SPECDOC-ZSV-001` | accepted (8 SPECs, 14 ECs, 24 tests) |\n| `specs/zod-script-validation/tasks.md` | `TASKS-ZSV-001` | accepted (14 tasks, tracer-bullet, 4 per-target slice pairs) |\n| `specs/zod-script-validation/workflow-state.md` | — | current_stage: implementation |\n| `docs/adr/0023-adopt-zod-as-first-runtime-dependency.md` | `ADR-0023` | **accepted** |\n| `docs/adr/README.md` | — | regenerated index |\n\n## Decisions locked\n\n- **CLAR-001** — Scope: scripts-only (four parsers).\n- **CLAR-002** — Dep policy: `zod ^4.0.0` in `dependencies`. ADR-0023 formalises.\n- **CLAR-003** — Wrapper module: shared `scripts/lib/zod-diagnostic.ts`.\n- **CLAR-004** — Schema location: sibling files for readiness + spec-state; inline for contract + traceability.\n- **CLAR-005** — Test fixtures: inline (4×2 fixtures total).\n\n## Risks surfaced (with mitigations)\n\n`RISK-ZSV-001` supply-chain (first runtime dep), `RISK-ZSV-002` zod major churn, `RISK-ZSV-003` error-format regression, `RISK-ZSV-004` test-coverage gap during atomic migration, `RISK-ZSV-005` `parseSimpleYaml` boundary, `RISK-ZSV-006` semantic mis-classification, `RISK-ZSV-007` circular-import risk between sibling schema/parser modules. Mitigations recorded in design.md and arc42-questionnaire.md §11.\n\n## Migration order (locked)\n\n1. `release-package-contract.ts`\n2. `release-readiness.ts`\n3. `spec-state.ts`\n4. `traceability.ts`\n\nEach per-target migration ships as one atomic commit (schema + wrapper integration + tests + parser refactor).\n\n## Verify gate\n\n`npm run verify` green locally on this branch — 18 gates pass, 209 tests.\n\n## Test plan\n\n- [x] `npm run verify` green locally before push.\n- [ ] CI verify gate green on PR.\n- [ ] PR-title check (Conventional Commits).\n- [ ] Spell check.\n- [ ] Reviewer confirms ADR-0023 status `accepted` is intentional (yes — flipped at design gate per arc42-baseline skill Step 3).\n- [ ] Reviewer scans `tasks.md` ordering against migration order in research/design.\n- [ ] No code changes in this PR — implementation lands in follow-up PRs starting with T-ZSV-001.\n\n## Glossary follow-ups (non-blocking)\n\n`Diagnostic`, `ZodError`, `wrapper`, `schema-conformance test` flagged in `tasks.md` for `/glossary:new` if cross-feature durability is needed before Stage 7.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/210/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/210/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25094575215,
      "node_id": "ME_lADOSNUxQM8AAAABBGsWzM8AAAAF18DUbw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25094575215",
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
      "commit_id": "29995c47a4598f4712499d5f4f11d63b283a6ded",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/29995c47a4598f4712499d5f4f11d63b283a6ded",
      "created_at": "2026-05-02T14:06:39Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/210",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/210/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/210/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/210/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/210",
        "id": 4369094348,
        "node_id": "PR_kwDOSNUxQM7Xpeeu",
        "number": 210,
        "title": "docs(zod-script-validation): land specs + ADR-0023 for v0.7.1",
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
        "created_at": "2026-05-02T13:58:19Z",
        "updated_at": "2026-05-02T14:06:40Z",
        "closed_at": "2026-05-02T14:06:39Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/210",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/210",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/210.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/210.patch",
          "merged_at": "2026-05-02T14:06:39Z"
        },
        "body": "## Summary\n\nLands the spec-driven artifacts (Stages 1–6 + arc42 baseline + ADR-0023) for the **zod runtime-validation** feature targeting **v0.7.1**.\n\nThis PR contains **docs only — no code**. Implementation lands in follow-up PRs against this branch (or its successor) per `tasks.md`.\n\nRoadmap epic: #209 (parent: #98 v0.7).\n\n## What's included\n\n| Artifact | ID | Status |\n|---|---|---|\n| `specs/zod-script-validation/idea.md` | `IDEA-ZSV-001` | accepted |\n| `specs/zod-script-validation/research.md` | `RESEARCH-ZSV-001` | complete |\n| `specs/zod-script-validation/requirements.md` | `PRD-ZSV-001` | accepted (13 EARS reqs, 5 NFRs, all `must`) |\n| `specs/zod-script-validation/arc42-questionnaire.md` | `ARC42-ZSV-001` | answered |\n| `specs/zod-script-validation/design.md` | `DESIGN-ZSV-001` | accepted (Part C only; UX+UI skipped) |\n| `specs/zod-script-validation/spec.md` | `SPECDOC-ZSV-001` | accepted (8 SPECs, 14 ECs, 24 tests) |\n| `specs/zod-script-validation/tasks.md` | `TASKS-ZSV-001` | accepted (14 tasks, tracer-bullet, 4 per-target slice pairs) |\n| `specs/zod-script-validation/workflow-state.md` | — | current_stage: implementation |\n| `docs/adr/0023-adopt-zod-as-first-runtime-dependency.md` | `ADR-0023` | **accepted** |\n| `docs/adr/README.md` | — | regenerated index |\n\n## Decisions locked\n\n- **CLAR-001** — Scope: scripts-only (four parsers).\n- **CLAR-002** — Dep policy: `zod ^4.0.0` in `dependencies`. ADR-0023 formalises.\n- **CLAR-003** — Wrapper module: shared `scripts/lib/zod-diagnostic.ts`.\n- **CLAR-004** — Schema location: sibling files for readiness + spec-state; inline for contract + traceability.\n- **CLAR-005** — Test fixtures: inline (4×2 fixtures total).\n\n## Risks surfaced (with mitigations)\n\n`RISK-ZSV-001` supply-chain (first runtime dep), `RISK-ZSV-002` zod major churn, `RISK-ZSV-003` error-format regression, `RISK-ZSV-004` test-coverage gap during atomic migration, `RISK-ZSV-005` `parseSimpleYaml` boundary, `RISK-ZSV-006` semantic mis-classification, `RISK-ZSV-007` circular-import risk between sibling schema/parser modules. Mitigations recorded in design.md and arc42-questionnaire.md §11.\n\n## Migration order (locked)\n\n1. `release-package-contract.ts`\n2. `release-readiness.ts`\n3. `spec-state.ts`\n4. `traceability.ts`\n\nEach per-target migration ships as one atomic commit (schema + wrapper integration + tests + parser refactor).\n\n## Verify gate\n\n`npm run verify` green locally on this branch — 18 gates pass, 209 tests.\n\n## Test plan\n\n- [x] `npm run verify` green locally before push.\n- [ ] CI verify gate green on PR.\n- [ ] PR-title check (Conventional Commits).\n- [ ] Spell check.\n- [ ] Reviewer confirms ADR-0023 status `accepted` is intentional (yes — flipped at design gate per arc42-baseline skill Step 3).\n- [ ] Reviewer scans `tasks.md` ordering against migration order in research/design.\n- [ ] No code changes in this PR — implementation lands in follow-up PRs starting with T-ZSV-001.\n\n## Glossary follow-ups (non-blocking)\n\n`Diagnostic`, `ZodError`, `wrapper`, `schema-conformance test` flagged in `tasks.md` for `/glossary:new` if cross-feature durability is needed before Stage 7.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/210/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/210/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25094537404,
      "node_id": "RFRE_lADOSNUxQM8AAAABBGsWzM8AAAAF18BAvA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25094537404",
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
      "event": "ready_for_review",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-05-02T14:02:52Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/210",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/210/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/210/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/210/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/210",
        "id": 4369094348,
        "node_id": "PR_kwDOSNUxQM7Xpeeu",
        "number": 210,
        "title": "docs(zod-script-validation): land specs + ADR-0023 for v0.7.1",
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
        "created_at": "2026-05-02T13:58:19Z",
        "updated_at": "2026-05-02T14:06:40Z",
        "closed_at": "2026-05-02T14:06:39Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/210",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/210",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/210.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/210.patch",
          "merged_at": "2026-05-02T14:06:39Z"
        },
        "body": "## Summary\n\nLands the spec-driven artifacts (Stages 1–6 + arc42 baseline + ADR-0023) for the **zod runtime-validation** feature targeting **v0.7.1**.\n\nThis PR contains **docs only — no code**. Implementation lands in follow-up PRs against this branch (or its successor) per `tasks.md`.\n\nRoadmap epic: #209 (parent: #98 v0.7).\n\n## What's included\n\n| Artifact | ID | Status |\n|---|---|---|\n| `specs/zod-script-validation/idea.md` | `IDEA-ZSV-001` | accepted |\n| `specs/zod-script-validation/research.md` | `RESEARCH-ZSV-001` | complete |\n| `specs/zod-script-validation/requirements.md` | `PRD-ZSV-001` | accepted (13 EARS reqs, 5 NFRs, all `must`) |\n| `specs/zod-script-validation/arc42-questionnaire.md` | `ARC42-ZSV-001` | answered |\n| `specs/zod-script-validation/design.md` | `DESIGN-ZSV-001` | accepted (Part C only; UX+UI skipped) |\n| `specs/zod-script-validation/spec.md` | `SPECDOC-ZSV-001` | accepted (8 SPECs, 14 ECs, 24 tests) |\n| `specs/zod-script-validation/tasks.md` | `TASKS-ZSV-001` | accepted (14 tasks, tracer-bullet, 4 per-target slice pairs) |\n| `specs/zod-script-validation/workflow-state.md` | — | current_stage: implementation |\n| `docs/adr/0023-adopt-zod-as-first-runtime-dependency.md` | `ADR-0023` | **accepted** |\n| `docs/adr/README.md` | — | regenerated index |\n\n## Decisions locked\n\n- **CLAR-001** — Scope: scripts-only (four parsers).\n- **CLAR-002** — Dep policy: `zod ^4.0.0` in `dependencies`. ADR-0023 formalises.\n- **CLAR-003** — Wrapper module: shared `scripts/lib/zod-diagnostic.ts`.\n- **CLAR-004** — Schema location: sibling files for readiness + spec-state; inline for contract + traceability.\n- **CLAR-005** — Test fixtures: inline (4×2 fixtures total).\n\n## Risks surfaced (with mitigations)\n\n`RISK-ZSV-001` supply-chain (first runtime dep), `RISK-ZSV-002` zod major churn, `RISK-ZSV-003` error-format regression, `RISK-ZSV-004` test-coverage gap during atomic migration, `RISK-ZSV-005` `parseSimpleYaml` boundary, `RISK-ZSV-006` semantic mis-classification, `RISK-ZSV-007` circular-import risk between sibling schema/parser modules. Mitigations recorded in design.md and arc42-questionnaire.md §11.\n\n## Migration order (locked)\n\n1. `release-package-contract.ts`\n2. `release-readiness.ts`\n3. `spec-state.ts`\n4. `traceability.ts`\n\nEach per-target migration ships as one atomic commit (schema + wrapper integration + tests + parser refactor).\n\n## Verify gate\n\n`npm run verify` green locally on this branch — 18 gates pass, 209 tests.\n\n## Test plan\n\n- [x] `npm run verify` green locally before push.\n- [ ] CI verify gate green on PR.\n- [ ] PR-title check (Conventional Commits).\n- [ ] Spell check.\n- [ ] Reviewer confirms ADR-0023 status `accepted` is intentional (yes — flipped at design gate per arc42-baseline skill Step 3).\n- [ ] Reviewer scans `tasks.md` ordering against migration order in research/design.\n- [ ] No code changes in this PR — implementation lands in follow-up PRs starting with T-ZSV-001.\n\n## Glossary follow-ups (non-blocking)\n\n`Diagnostic`, `ZodError`, `wrapper`, `schema-conformance test` flagged in `tasks.md` for `/glossary:new` if cross-feature durability is needed before Stage 7.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/210/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/210/timeline",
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
