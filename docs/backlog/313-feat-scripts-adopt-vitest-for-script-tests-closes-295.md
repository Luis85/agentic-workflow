---
number: 313
kind: pull-request
type: pull-request
type_locked: false
title: "feat(scripts): adopt Vitest for script tests (closes #295)"
aliases:
  - "feat(scripts): adopt Vitest for script tests (closes #295)"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/313
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-06T15:38:12Z
updated_at: 2026-05-06T15:54:53Z
closed_at: 2026-05-06T15:54:53Z
comments_count: 0
events_count: 2
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-06T15:54:52Z
merge_commit_sha: 48f6e5f5058d7b9569443e4c455b121698ecb6ec
base_ref: develop
head_ref: feat/issue-295-adopt-vitest
review_count: 0
review_comments_count: 0
commit_count: 12
changed_files: 50
additions: 4504
deletions: 207
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

# feat(scripts): adopt Vitest for script tests (closes #295)

Source: https://github.com/Luis85/agentic-workflow/pull/313

## Body

## Summary

Migrates script tests from `node --test` (custom `tsx scripts/test-scripts.ts` runner) to **Vitest**. Closes #295.

- `vitest@^4.1.5` added as dev-dep; `vitest.config.ts` at repo root (Node env, explicit imports, no globals).
- `scripts/test-scripts.ts` refactored to a thin Vitest forwarder — preserves `npm run test` / `npm run test:scripts` contract, automation-registry path, and generated TypeDoc page.
- Atomic per-file import swap across all 29 `tests/scripts/*.test.ts` files: `import test from "node:test"` → `import { test } from "vitest"`. `node:assert/strict` kept as-is.
- Docs updated: `docs/verify-gate.md`, `docs/pr-ci-gate.md`, `scripts/README.md`, `docs/scripts/README.md`, generated `docs/scripts/test-scripts/README.md`.

## Spec workflow

Full spec lifecycle artifacts under `specs/adopt-vitest/`: idea → requirements → design → spec → tasks → implementation-log → test-plan → test-report → review → traceability. Research stage skipped (issue body served as research artifact). Approved by reviewer at S=LOW (4 nits, zero S0/S1).

## Pre/post baseline

| | Pre-migration | Post-migration |
|---|---|---|
| Test files | 28 | **29** *(one new file added since spec audit)* |
| Passing tests | 291 | **317** |
| Failures | 0 | 0 |
| Skips | 0 | 0 |
| Wall time | n/a (baseline unrecoverable on branch — see R-VITEST-003) | ~6.6s |

## New contributor commands

```bash
# Full suite
npm run test:scripts

# Single file
npm run test:scripts -- tests/scripts/repo.test.ts

# Name filter
npm run test:scripts -- -t "toPosix"
```

## Test plan

- [x] `npm run typecheck:scripts` — exit 0
- [x] `npm run test:scripts` — 29 files / 317 tests / 0 failed
- [x] `npm run check:fast` — exit 0
- [x] `npm run check:automation-registry` — exit 0
- [x] `npm run check:workflow-docs` — exit 0
- [x] `npm run check:script-docs` — exit 0
- [x] `npm run check:specs` — exit 0
- [x] `npm run check:traceability` — exit 0
- [x] `npm run verify` — exit 0 (19.4s)
- [x] Wrapper smoke: full suite, single-file filter, name filter, missing-file (non-zero exit)

## Notes

- One in-flight clarification resolved by dev: **CLAR-VITEST-004** — Windows wrapper invokes `node node_modules/vitest/vitest.mjs` rather than `node_modules/.bin/vitest.cmd` directly (CVE-2024-27980 mitigation in Node ≥20). Runtime semantics identical; logged in `implementation-log.md`.
- Reviewer findings R-VITEST-002 / R-VITEST-004 carry forward as separate Specorator-improvement issues (out of scope here).
- Stage 10 (release notes) deferred until merge; Stage 11 (retro) follows.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

## Comments
_No comments._

## Issue Events

```json
[
  {
    "id": 25226251038,
    "node_id": "CE_lADOSNUxQM8AAAABBdJGQ88AAAAF35oLHg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25226251038",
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
    "created_at": "2026-05-06T15:54:53Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/313",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/313/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/313/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/313/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/313",
      "id": 4392633923,
      "node_id": "PR_kwDOSNUxQM7Y1NQU",
      "number": 313,
      "title": "feat(scripts): adopt Vitest for script tests (closes #295)",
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
      "created_at": "2026-05-06T15:38:12Z",
      "updated_at": "2026-05-06T15:54:53Z",
      "closed_at": "2026-05-06T15:54:53Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/313",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/313",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/313.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/313.patch",
        "merged_at": "2026-05-06T15:54:52Z"
      },
      "body": "## Summary\n\nMigrates script tests from `node --test` (custom `tsx scripts/test-scripts.ts` runner) to **Vitest**. Closes #295.\n\n- `vitest@^4.1.5` added as dev-dep; `vitest.config.ts` at repo root (Node env, explicit imports, no globals).\n- `scripts/test-scripts.ts` refactored to a thin Vitest forwarder — preserves `npm run test` / `npm run test:scripts` contract, automation-registry path, and generated TypeDoc page.\n- Atomic per-file import swap across all 29 `tests/scripts/*.test.ts` files: `import test from \"node:test\"` → `import { test } from \"vitest\"`. `node:assert/strict` kept as-is.\n- Docs updated: `docs/verify-gate.md`, `docs/pr-ci-gate.md`, `scripts/README.md`, `docs/scripts/README.md`, generated `docs/scripts/test-scripts/README.md`.\n\n## Spec workflow\n\nFull spec lifecycle artifacts under `specs/adopt-vitest/`: idea → requirements → design → spec → tasks → implementation-log → test-plan → test-report → review → traceability. Research stage skipped (issue body served as research artifact). Approved by reviewer at S=LOW (4 nits, zero S0/S1).\n\n## Pre/post baseline\n\n| | Pre-migration | Post-migration |\n|---|---|---|\n| Test files | 28 | **29** *(one new file added since spec audit)* |\n| Passing tests | 291 | **317** |\n| Failures | 0 | 0 |\n| Skips | 0 | 0 |\n| Wall time | n/a (baseline unrecoverable on branch — see R-VITEST-003) | ~6.6s |\n\n## New contributor commands\n\n```bash\n# Full suite\nnpm run test:scripts\n\n# Single file\nnpm run test:scripts -- tests/scripts/repo.test.ts\n\n# Name filter\nnpm run test:scripts -- -t \"toPosix\"\n```\n\n## Test plan\n\n- [x] `npm run typecheck:scripts` — exit 0\n- [x] `npm run test:scripts` — 29 files / 317 tests / 0 failed\n- [x] `npm run check:fast` — exit 0\n- [x] `npm run check:automation-registry` — exit 0\n- [x] `npm run check:workflow-docs` — exit 0\n- [x] `npm run check:script-docs` — exit 0\n- [x] `npm run check:specs` — exit 0\n- [x] `npm run check:traceability` — exit 0\n- [x] `npm run verify` — exit 0 (19.4s)\n- [x] Wrapper smoke: full suite, single-file filter, name filter, missing-file (non-zero exit)\n\n## Notes\n\n- One in-flight clarification resolved by dev: **CLAR-VITEST-004** — Windows wrapper invokes `node node_modules/vitest/vitest.mjs` rather than `node_modules/.bin/vitest.cmd` directly (CVE-2024-27980 mitigation in Node ≥20). Runtime semantics identical; logged in `implementation-log.md`.\n- Reviewer findings R-VITEST-002 / R-VITEST-004 carry forward as separate Specorator-improvement issues (out of scope here).\n- Stage 10 (release notes) deferred until merge; Stage 11 (retro) follows.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/313/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/313/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25226250761,
    "node_id": "ME_lADOSNUxQM8AAAABBdJGQ88AAAAF35oKCQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25226250761",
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
    "commit_id": "48f6e5f5058d7b9569443e4c455b121698ecb6ec",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/48f6e5f5058d7b9569443e4c455b121698ecb6ec",
    "created_at": "2026-05-06T15:54:52Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/313",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/313/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/313/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/313/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/313",
      "id": 4392633923,
      "node_id": "PR_kwDOSNUxQM7Y1NQU",
      "number": 313,
      "title": "feat(scripts): adopt Vitest for script tests (closes #295)",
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
      "created_at": "2026-05-06T15:38:12Z",
      "updated_at": "2026-05-06T15:54:53Z",
      "closed_at": "2026-05-06T15:54:53Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/313",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/313",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/313.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/313.patch",
        "merged_at": "2026-05-06T15:54:52Z"
      },
      "body": "## Summary\n\nMigrates script tests from `node --test` (custom `tsx scripts/test-scripts.ts` runner) to **Vitest**. Closes #295.\n\n- `vitest@^4.1.5` added as dev-dep; `vitest.config.ts` at repo root (Node env, explicit imports, no globals).\n- `scripts/test-scripts.ts` refactored to a thin Vitest forwarder — preserves `npm run test` / `npm run test:scripts` contract, automation-registry path, and generated TypeDoc page.\n- Atomic per-file import swap across all 29 `tests/scripts/*.test.ts` files: `import test from \"node:test\"` → `import { test } from \"vitest\"`. `node:assert/strict` kept as-is.\n- Docs updated: `docs/verify-gate.md`, `docs/pr-ci-gate.md`, `scripts/README.md`, `docs/scripts/README.md`, generated `docs/scripts/test-scripts/README.md`.\n\n## Spec workflow\n\nFull spec lifecycle artifacts under `specs/adopt-vitest/`: idea → requirements → design → spec → tasks → implementation-log → test-plan → test-report → review → traceability. Research stage skipped (issue body served as research artifact). Approved by reviewer at S=LOW (4 nits, zero S0/S1).\n\n## Pre/post baseline\n\n| | Pre-migration | Post-migration |\n|---|---|---|\n| Test files | 28 | **29** *(one new file added since spec audit)* |\n| Passing tests | 291 | **317** |\n| Failures | 0 | 0 |\n| Skips | 0 | 0 |\n| Wall time | n/a (baseline unrecoverable on branch — see R-VITEST-003) | ~6.6s |\n\n## New contributor commands\n\n```bash\n# Full suite\nnpm run test:scripts\n\n# Single file\nnpm run test:scripts -- tests/scripts/repo.test.ts\n\n# Name filter\nnpm run test:scripts -- -t \"toPosix\"\n```\n\n## Test plan\n\n- [x] `npm run typecheck:scripts` — exit 0\n- [x] `npm run test:scripts` — 29 files / 317 tests / 0 failed\n- [x] `npm run check:fast` — exit 0\n- [x] `npm run check:automation-registry` — exit 0\n- [x] `npm run check:workflow-docs` — exit 0\n- [x] `npm run check:script-docs` — exit 0\n- [x] `npm run check:specs` — exit 0\n- [x] `npm run check:traceability` — exit 0\n- [x] `npm run verify` — exit 0 (19.4s)\n- [x] Wrapper smoke: full suite, single-file filter, name filter, missing-file (non-zero exit)\n\n## Notes\n\n- One in-flight clarification resolved by dev: **CLAR-VITEST-004** — Windows wrapper invokes `node node_modules/vitest/vitest.mjs` rather than `node_modules/.bin/vitest.cmd` directly (CVE-2024-27980 mitigation in Node ≥20). Runtime semantics identical; logged in `implementation-log.md`.\n- Reviewer findings R-VITEST-002 / R-VITEST-004 carry forward as separate Specorator-improvement issues (out of scope here).\n- Stage 10 (release notes) deferred until merge; Stage 11 (retro) follows.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/313/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/313/timeline",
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
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/313",
    "id": 3637826580,
    "node_id": "PR_kwDOSNUxQM7Y1NQU",
    "html_url": "https://github.com/Luis85/agentic-workflow/pull/313",
    "diff_url": "https://github.com/Luis85/agentic-workflow/pull/313.diff",
    "patch_url": "https://github.com/Luis85/agentic-workflow/pull/313.patch",
    "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/313",
    "number": 313,
    "state": "closed",
    "locked": false,
    "title": "feat(scripts): adopt Vitest for script tests (closes #295)",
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
    "body": "## Summary\n\nMigrates script tests from `node --test` (custom `tsx scripts/test-scripts.ts` runner) to **Vitest**. Closes #295.\n\n- `vitest@^4.1.5` added as dev-dep; `vitest.config.ts` at repo root (Node env, explicit imports, no globals).\n- `scripts/test-scripts.ts` refactored to a thin Vitest forwarder — preserves `npm run test` / `npm run test:scripts` contract, automation-registry path, and generated TypeDoc page.\n- Atomic per-file import swap across all 29 `tests/scripts/*.test.ts` files: `import test from \"node:test\"` → `import { test } from \"vitest\"`. `node:assert/strict` kept as-is.\n- Docs updated: `docs/verify-gate.md`, `docs/pr-ci-gate.md`, `scripts/README.md`, `docs/scripts/README.md`, generated `docs/scripts/test-scripts/README.md`.\n\n## Spec workflow\n\nFull spec lifecycle artifacts under `specs/adopt-vitest/`: idea → requirements → design → spec → tasks → implementation-log → test-plan → test-report → review → traceability. Research stage skipped (issue body served as research artifact). Approved by reviewer at S=LOW (4 nits, zero S0/S1).\n\n## Pre/post baseline\n\n| | Pre-migration | Post-migration |\n|---|---|---|\n| Test files | 28 | **29** *(one new file added since spec audit)* |\n| Passing tests | 291 | **317** |\n| Failures | 0 | 0 |\n| Skips | 0 | 0 |\n| Wall time | n/a (baseline unrecoverable on branch — see R-VITEST-003) | ~6.6s |\n\n## New contributor commands\n\n```bash\n# Full suite\nnpm run test:scripts\n\n# Single file\nnpm run test:scripts -- tests/scripts/repo.test.ts\n\n# Name filter\nnpm run test:scripts -- -t \"toPosix\"\n```\n\n## Test plan\n\n- [x] `npm run typecheck:scripts` — exit 0\n- [x] `npm run test:scripts` — 29 files / 317 tests / 0 failed\n- [x] `npm run check:fast` — exit 0\n- [x] `npm run check:automation-registry` — exit 0\n- [x] `npm run check:workflow-docs` — exit 0\n- [x] `npm run check:script-docs` — exit 0\n- [x] `npm run check:specs` — exit 0\n- [x] `npm run check:traceability` — exit 0\n- [x] `npm run verify` — exit 0 (19.4s)\n- [x] Wrapper smoke: full suite, single-file filter, name filter, missing-file (non-zero exit)\n\n## Notes\n\n- One in-flight clarification resolved by dev: **CLAR-VITEST-004** — Windows wrapper invokes `node node_modules/vitest/vitest.mjs` rather than `node_modules/.bin/vitest.cmd` directly (CVE-2024-27980 mitigation in Node ≥20). Runtime semantics identical; logged in `implementation-log.md`.\n- Reviewer findings R-VITEST-002 / R-VITEST-004 carry forward as separate Specorator-improvement issues (out of scope here).\n- Stage 10 (release notes) deferred until merge; Stage 11 (retro) follows.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
    "created_at": "2026-05-06T15:38:12Z",
    "updated_at": "2026-05-06T15:54:53Z",
    "closed_at": "2026-05-06T15:54:53Z",
    "merged_at": "2026-05-06T15:54:52Z",
    "merge_commit_sha": "48f6e5f5058d7b9569443e4c455b121698ecb6ec",
    "assignees": [],
    "requested_reviewers": [],
    "requested_teams": [],
    "labels": [],
    "milestone": null,
    "draft": false,
    "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/313/commits",
    "review_comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/313/comments",
    "review_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/313/comments",
    "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/5e6201c3a88e0512add29bdc7fdc1a0bd09333c3",
    "head": {
      "label": "Luis85:feat/issue-295-adopt-vitest",
      "ref": "feat/issue-295-adopt-vitest",
      "sha": "5e6201c3a88e0512add29bdc7fdc1a0bd09333c3",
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
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/313"
      },
      "html": {
        "href": "https://github.com/Luis85/agentic-workflow/pull/313"
      },
      "issue": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/313"
      },
      "comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/313/comments"
      },
      "review_comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/313/comments"
      },
      "review_comment": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}"
      },
      "commits": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/313/commits"
      },
      "statuses": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/5e6201c3a88e0512add29bdc7fdc1a0bd09333c3"
      }
    },
    "author_association": "OWNER",
    "auto_merge": null,
    "assignee": null,
    "active_lock_reason": null,
    "commits": 12,
    "changed_files": 50,
    "additions": 4504,
    "deletions": 207
  },
  "comments": [],
  "events": [
    {
      "id": 25226251038,
      "node_id": "CE_lADOSNUxQM8AAAABBdJGQ88AAAAF35oLHg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25226251038",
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
      "created_at": "2026-05-06T15:54:53Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/313",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/313/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/313/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/313/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/313",
        "id": 4392633923,
        "node_id": "PR_kwDOSNUxQM7Y1NQU",
        "number": 313,
        "title": "feat(scripts): adopt Vitest for script tests (closes #295)",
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
        "created_at": "2026-05-06T15:38:12Z",
        "updated_at": "2026-05-06T15:54:53Z",
        "closed_at": "2026-05-06T15:54:53Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/313",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/313",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/313.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/313.patch",
          "merged_at": "2026-05-06T15:54:52Z"
        },
        "body": "## Summary\n\nMigrates script tests from `node --test` (custom `tsx scripts/test-scripts.ts` runner) to **Vitest**. Closes #295.\n\n- `vitest@^4.1.5` added as dev-dep; `vitest.config.ts` at repo root (Node env, explicit imports, no globals).\n- `scripts/test-scripts.ts` refactored to a thin Vitest forwarder — preserves `npm run test` / `npm run test:scripts` contract, automation-registry path, and generated TypeDoc page.\n- Atomic per-file import swap across all 29 `tests/scripts/*.test.ts` files: `import test from \"node:test\"` → `import { test } from \"vitest\"`. `node:assert/strict` kept as-is.\n- Docs updated: `docs/verify-gate.md`, `docs/pr-ci-gate.md`, `scripts/README.md`, `docs/scripts/README.md`, generated `docs/scripts/test-scripts/README.md`.\n\n## Spec workflow\n\nFull spec lifecycle artifacts under `specs/adopt-vitest/`: idea → requirements → design → spec → tasks → implementation-log → test-plan → test-report → review → traceability. Research stage skipped (issue body served as research artifact). Approved by reviewer at S=LOW (4 nits, zero S0/S1).\n\n## Pre/post baseline\n\n| | Pre-migration | Post-migration |\n|---|---|---|\n| Test files | 28 | **29** *(one new file added since spec audit)* |\n| Passing tests | 291 | **317** |\n| Failures | 0 | 0 |\n| Skips | 0 | 0 |\n| Wall time | n/a (baseline unrecoverable on branch — see R-VITEST-003) | ~6.6s |\n\n## New contributor commands\n\n```bash\n# Full suite\nnpm run test:scripts\n\n# Single file\nnpm run test:scripts -- tests/scripts/repo.test.ts\n\n# Name filter\nnpm run test:scripts -- -t \"toPosix\"\n```\n\n## Test plan\n\n- [x] `npm run typecheck:scripts` — exit 0\n- [x] `npm run test:scripts` — 29 files / 317 tests / 0 failed\n- [x] `npm run check:fast` — exit 0\n- [x] `npm run check:automation-registry` — exit 0\n- [x] `npm run check:workflow-docs` — exit 0\n- [x] `npm run check:script-docs` — exit 0\n- [x] `npm run check:specs` — exit 0\n- [x] `npm run check:traceability` — exit 0\n- [x] `npm run verify` — exit 0 (19.4s)\n- [x] Wrapper smoke: full suite, single-file filter, name filter, missing-file (non-zero exit)\n\n## Notes\n\n- One in-flight clarification resolved by dev: **CLAR-VITEST-004** — Windows wrapper invokes `node node_modules/vitest/vitest.mjs` rather than `node_modules/.bin/vitest.cmd` directly (CVE-2024-27980 mitigation in Node ≥20). Runtime semantics identical; logged in `implementation-log.md`.\n- Reviewer findings R-VITEST-002 / R-VITEST-004 carry forward as separate Specorator-improvement issues (out of scope here).\n- Stage 10 (release notes) deferred until merge; Stage 11 (retro) follows.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/313/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/313/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25226250761,
      "node_id": "ME_lADOSNUxQM8AAAABBdJGQ88AAAAF35oKCQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25226250761",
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
      "commit_id": "48f6e5f5058d7b9569443e4c455b121698ecb6ec",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/48f6e5f5058d7b9569443e4c455b121698ecb6ec",
      "created_at": "2026-05-06T15:54:52Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/313",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/313/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/313/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/313/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/313",
        "id": 4392633923,
        "node_id": "PR_kwDOSNUxQM7Y1NQU",
        "number": 313,
        "title": "feat(scripts): adopt Vitest for script tests (closes #295)",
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
        "created_at": "2026-05-06T15:38:12Z",
        "updated_at": "2026-05-06T15:54:53Z",
        "closed_at": "2026-05-06T15:54:53Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/313",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/313",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/313.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/313.patch",
          "merged_at": "2026-05-06T15:54:52Z"
        },
        "body": "## Summary\n\nMigrates script tests from `node --test` (custom `tsx scripts/test-scripts.ts` runner) to **Vitest**. Closes #295.\n\n- `vitest@^4.1.5` added as dev-dep; `vitest.config.ts` at repo root (Node env, explicit imports, no globals).\n- `scripts/test-scripts.ts` refactored to a thin Vitest forwarder — preserves `npm run test` / `npm run test:scripts` contract, automation-registry path, and generated TypeDoc page.\n- Atomic per-file import swap across all 29 `tests/scripts/*.test.ts` files: `import test from \"node:test\"` → `import { test } from \"vitest\"`. `node:assert/strict` kept as-is.\n- Docs updated: `docs/verify-gate.md`, `docs/pr-ci-gate.md`, `scripts/README.md`, `docs/scripts/README.md`, generated `docs/scripts/test-scripts/README.md`.\n\n## Spec workflow\n\nFull spec lifecycle artifacts under `specs/adopt-vitest/`: idea → requirements → design → spec → tasks → implementation-log → test-plan → test-report → review → traceability. Research stage skipped (issue body served as research artifact). Approved by reviewer at S=LOW (4 nits, zero S0/S1).\n\n## Pre/post baseline\n\n| | Pre-migration | Post-migration |\n|---|---|---|\n| Test files | 28 | **29** *(one new file added since spec audit)* |\n| Passing tests | 291 | **317** |\n| Failures | 0 | 0 |\n| Skips | 0 | 0 |\n| Wall time | n/a (baseline unrecoverable on branch — see R-VITEST-003) | ~6.6s |\n\n## New contributor commands\n\n```bash\n# Full suite\nnpm run test:scripts\n\n# Single file\nnpm run test:scripts -- tests/scripts/repo.test.ts\n\n# Name filter\nnpm run test:scripts -- -t \"toPosix\"\n```\n\n## Test plan\n\n- [x] `npm run typecheck:scripts` — exit 0\n- [x] `npm run test:scripts` — 29 files / 317 tests / 0 failed\n- [x] `npm run check:fast` — exit 0\n- [x] `npm run check:automation-registry` — exit 0\n- [x] `npm run check:workflow-docs` — exit 0\n- [x] `npm run check:script-docs` — exit 0\n- [x] `npm run check:specs` — exit 0\n- [x] `npm run check:traceability` — exit 0\n- [x] `npm run verify` — exit 0 (19.4s)\n- [x] Wrapper smoke: full suite, single-file filter, name filter, missing-file (non-zero exit)\n\n## Notes\n\n- One in-flight clarification resolved by dev: **CLAR-VITEST-004** — Windows wrapper invokes `node node_modules/vitest/vitest.mjs` rather than `node_modules/.bin/vitest.cmd` directly (CVE-2024-27980 mitigation in Node ≥20). Runtime semantics identical; logged in `implementation-log.md`.\n- Reviewer findings R-VITEST-002 / R-VITEST-004 carry forward as separate Specorator-improvement issues (out of scope here).\n- Stage 10 (release notes) deferred until merge; Stage 11 (retro) follows.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/313/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/313/timeline",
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
