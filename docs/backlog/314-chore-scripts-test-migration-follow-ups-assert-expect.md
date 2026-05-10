---
number: 314
kind: issue
type: issue
type_locked: false
title: "chore(scripts): test-migration follow-ups (assert→expect, coverage, stability loop)"
aliases:
  - "chore(scripts): test-migration follow-ups (assert→expect, coverage, stability loop)"
state: closed
state_reason: completed
url: https://github.com/Luis85/agentic-workflow/issues/314
author: Luis85
labels:
  - enhancement
  - area:scripts
  - P3
milestone: null
assignees: []
created_at: 2026-05-06T15:56:14Z
updated_at: 2026-05-07T21:03:43Z
closed_at: 2026-05-07T21:03:43Z
comments_count: 0
events_count: 6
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
  - area:scripts
  - P3
  - kind/issue
  - type/issue
  - status/cancelled
---

# chore(scripts): test-migration follow-ups (assert→expect, coverage, stability loop)

Source: https://github.com/Luis85/agentic-workflow/issues/314

## Body

## Context

Follow-ups from #295 / #313 (Adopt Vitest). The framework migration shipped with mechanical scope only — these items were explicitly deferred from that PR's scope (idea.md NG1 / NG3, CLAR-VITEST-002 resolution, reviewer R-VITEST-001) so the migration itself stayed atomic and reversible.

## Scope

### 1. Migrate `node:assert/strict` → Vitest `expect`

- **Origin:** CLAR-VITEST-002 — resolved by *keeping* `assert` during the migration to minimize per-file diff and risk.
- **Why follow up:** `expect` is Vitest's canonical assertion API; richer matchers, better failure output, idiomatic for contributors and template adopters.
- **Files:** all 29 `tests/scripts/*.test.ts`.
- **Acceptance:**
  - No `from \"node:assert/strict\"` imports remain in `tests/scripts/`.
  - `npm run test:scripts` still reports ≥ 29 files / ≥ 317 passing.
  - No coverage regression.

### 2. Add Vitest coverage reporting

- **Origin:** idea.md NG1 — coverage explicitly deferred from #295.
- **Scope:** add `@vitest/coverage-v8` (or equivalent), wire `npm run test:scripts:coverage`, decide whether coverage is a verify-gate stage or an opt-in (recommend opt-in initially; promote later if useful).
- **Acceptance:**
  - Coverage command produces a text + lcov report.
  - Documented in `scripts/README.md` and `docs/verify-gate.md` if promoted to a gate.
  - `tools/automation-registry.yml` updated.
  - No quality gate weakened.

### 3. Close R-VITEST-001 — complete the NFR-VITEST-002 stability loop

- **Origin:** reviewer finding on #313. Stability target: 10 consecutive `npm run test:scripts` runs with 0 flakes; only 5 were captured before review.
- **Action:** run 5 more, append evidence to `specs/adopt-vitest/test-report.md` (or attach in this issue as evidence) before stage 10 release notes.

### 4. (Optional) Document watch-mode contributor flow

- `vitest --watch` works out of the box via the wrapper. If the team wants it surfaced to contributors, add a one-liner to `scripts/README.md` and `docs/verify-gate.md`. Skip if no demand.

## Out of scope

- Browser/DOM testing.
- Replacing non-JS validators.
- Re-opening the wrapper-vs-direct decision (D1 stays).

## Risks / watchpoints

- `expect` migration may surface assertion-semantic drift (e.g., `assert.deepStrictEqual` vs `toEqual` Symbol/prototype handling). Sample 2-3 risk files first (`tests/scripts/runner.test.ts` is the highest-risk file from the original migration).
- Coverage instrumentation may slow `npm run verify`; benchmark before promoting to a gate.

## References

- Issue #295 — Adopt Vitest (parent).
- PR #313 — Vitest adoption (merged).
- `specs/adopt-vitest/` — full spec lifecycle for the parent migration.
- `specs/adopt-vitest/review.md` — R-VITEST-001 finding.

## Comments
_No comments._

## Issue Events

```json
[
  {
    "id": 25280225617,
    "node_id": "REFE_lADOSNUxQM8AAAABBdPbGM8AAAAF4tGhUQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25280225617",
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
    "commit_id": "d50c6adc8dc556ced1a97bf569494683cc9f1fd4",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/d50c6adc8dc556ced1a97bf569494683cc9f1fd4",
    "created_at": "2026-05-07T21:03:43Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/314",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/314/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/314/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/314/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/314",
      "id": 4392737560,
      "node_id": "I_kwDOSNUxQM8AAAABBdPbGA",
      "number": 314,
      "title": "chore(scripts): test-migration follow-ups (assert→expect, coverage, stability loop)",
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
          "id": 10815538356,
          "node_id": "LA_kwDOSNUxQM8AAAAChKgEtA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:scripts",
          "name": "area:scripts",
          "color": "5319e7",
          "default": false,
          "description": "Script tooling and verification"
        },
        {
          "id": 10845759385,
          "node_id": "LA_kwDOSNUxQM8AAAAChnUnmQ",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P3",
          "name": "P3",
          "color": "fbca04",
          "default": false,
          "description": "Medium / planned, can wait"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 0,
      "created_at": "2026-05-06T15:56:14Z",
      "updated_at": "2026-05-07T21:03:43Z",
      "closed_at": "2026-05-07T21:03:43Z",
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
      "body": "## Context\n\nFollow-ups from #295 / #313 (Adopt Vitest). The framework migration shipped with mechanical scope only — these items were explicitly deferred from that PR's scope (idea.md NG1 / NG3, CLAR-VITEST-002 resolution, reviewer R-VITEST-001) so the migration itself stayed atomic and reversible.\n\n## Scope\n\n### 1. Migrate `node:assert/strict` → Vitest `expect`\n\n- **Origin:** CLAR-VITEST-002 — resolved by *keeping* `assert` during the migration to minimize per-file diff and risk.\n- **Why follow up:** `expect` is Vitest's canonical assertion API; richer matchers, better failure output, idiomatic for contributors and template adopters.\n- **Files:** all 29 `tests/scripts/*.test.ts`.\n- **Acceptance:**\n  - No `from \\\"node:assert/strict\\\"` imports remain in `tests/scripts/`.\n  - `npm run test:scripts` still reports ≥ 29 files / ≥ 317 passing.\n  - No coverage regression.\n\n### 2. Add Vitest coverage reporting\n\n- **Origin:** idea.md NG1 — coverage explicitly deferred from #295.\n- **Scope:** add `@vitest/coverage-v8` (or equivalent), wire `npm run test:scripts:coverage`, decide whether coverage is a verify-gate stage or an opt-in (recommend opt-in initially; promote later if useful).\n- **Acceptance:**\n  - Coverage command produces a text + lcov report.\n  - Documented in `scripts/README.md` and `docs/verify-gate.md` if promoted to a gate.\n  - `tools/automation-registry.yml` updated.\n  - No quality gate weakened.\n\n### 3. Close R-VITEST-001 — complete the NFR-VITEST-002 stability loop\n\n- **Origin:** reviewer finding on #313. Stability target: 10 consecutive `npm run test:scripts` runs with 0 flakes; only 5 were captured before review.\n- **Action:** run 5 more, append evidence to `specs/adopt-vitest/test-report.md` (or attach in this issue as evidence) before stage 10 release notes.\n\n### 4. (Optional) Document watch-mode contributor flow\n\n- `vitest --watch` works out of the box via the wrapper. If the team wants it surfaced to contributors, add a one-liner to `scripts/README.md` and `docs/verify-gate.md`. Skip if no demand.\n\n## Out of scope\n\n- Browser/DOM testing.\n- Replacing non-JS validators.\n- Re-opening the wrapper-vs-direct decision (D1 stays).\n\n## Risks / watchpoints\n\n- `expect` migration may surface assertion-semantic drift (e.g., `assert.deepStrictEqual` vs `toEqual` Symbol/prototype handling). Sample 2-3 risk files first (`tests/scripts/runner.test.ts` is the highest-risk file from the original migration).\n- Coverage instrumentation may slow `npm run verify`; benchmark before promoting to a gate.\n\n## References\n\n- Issue #295 — Adopt Vitest (parent).\n- PR #313 — Vitest adoption (merged).\n- `specs/adopt-vitest/` — full spec lifecycle for the parent migration.\n- `specs/adopt-vitest/review.md` — R-VITEST-001 finding.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/314/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/314/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25280225573,
    "node_id": "CE_lADOSNUxQM8AAAABBdPbGM8AAAAF4tGhJQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25280225573",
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
    "created_at": "2026-05-07T21:03:43Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/314",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/314/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/314/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/314/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/314",
      "id": 4392737560,
      "node_id": "I_kwDOSNUxQM8AAAABBdPbGA",
      "number": 314,
      "title": "chore(scripts): test-migration follow-ups (assert→expect, coverage, stability loop)",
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
          "id": 10815538356,
          "node_id": "LA_kwDOSNUxQM8AAAAChKgEtA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:scripts",
          "name": "area:scripts",
          "color": "5319e7",
          "default": false,
          "description": "Script tooling and verification"
        },
        {
          "id": 10845759385,
          "node_id": "LA_kwDOSNUxQM8AAAAChnUnmQ",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P3",
          "name": "P3",
          "color": "fbca04",
          "default": false,
          "description": "Medium / planned, can wait"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 0,
      "created_at": "2026-05-06T15:56:14Z",
      "updated_at": "2026-05-07T21:03:43Z",
      "closed_at": "2026-05-07T21:03:43Z",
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
      "body": "## Context\n\nFollow-ups from #295 / #313 (Adopt Vitest). The framework migration shipped with mechanical scope only — these items were explicitly deferred from that PR's scope (idea.md NG1 / NG3, CLAR-VITEST-002 resolution, reviewer R-VITEST-001) so the migration itself stayed atomic and reversible.\n\n## Scope\n\n### 1. Migrate `node:assert/strict` → Vitest `expect`\n\n- **Origin:** CLAR-VITEST-002 — resolved by *keeping* `assert` during the migration to minimize per-file diff and risk.\n- **Why follow up:** `expect` is Vitest's canonical assertion API; richer matchers, better failure output, idiomatic for contributors and template adopters.\n- **Files:** all 29 `tests/scripts/*.test.ts`.\n- **Acceptance:**\n  - No `from \\\"node:assert/strict\\\"` imports remain in `tests/scripts/`.\n  - `npm run test:scripts` still reports ≥ 29 files / ≥ 317 passing.\n  - No coverage regression.\n\n### 2. Add Vitest coverage reporting\n\n- **Origin:** idea.md NG1 — coverage explicitly deferred from #295.\n- **Scope:** add `@vitest/coverage-v8` (or equivalent), wire `npm run test:scripts:coverage`, decide whether coverage is a verify-gate stage or an opt-in (recommend opt-in initially; promote later if useful).\n- **Acceptance:**\n  - Coverage command produces a text + lcov report.\n  - Documented in `scripts/README.md` and `docs/verify-gate.md` if promoted to a gate.\n  - `tools/automation-registry.yml` updated.\n  - No quality gate weakened.\n\n### 3. Close R-VITEST-001 — complete the NFR-VITEST-002 stability loop\n\n- **Origin:** reviewer finding on #313. Stability target: 10 consecutive `npm run test:scripts` runs with 0 flakes; only 5 were captured before review.\n- **Action:** run 5 more, append evidence to `specs/adopt-vitest/test-report.md` (or attach in this issue as evidence) before stage 10 release notes.\n\n### 4. (Optional) Document watch-mode contributor flow\n\n- `vitest --watch` works out of the box via the wrapper. If the team wants it surfaced to contributors, add a one-liner to `scripts/README.md` and `docs/verify-gate.md`. Skip if no demand.\n\n## Out of scope\n\n- Browser/DOM testing.\n- Replacing non-JS validators.\n- Re-opening the wrapper-vs-direct decision (D1 stays).\n\n## Risks / watchpoints\n\n- `expect` migration may surface assertion-semantic drift (e.g., `assert.deepStrictEqual` vs `toEqual` Symbol/prototype handling). Sample 2-3 risk files first (`tests/scripts/runner.test.ts` is the highest-risk file from the original migration).\n- Coverage instrumentation may slow `npm run verify`; benchmark before promoting to a gate.\n\n## References\n\n- Issue #295 — Adopt Vitest (parent).\n- PR #313 — Vitest adoption (merged).\n- `specs/adopt-vitest/` — full spec lifecycle for the parent migration.\n- `specs/adopt-vitest/review.md` — R-VITEST-001 finding.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/314/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/314/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25239842583,
    "node_id": "REFE_lADOSNUxQM8AAAABBdPbGM8AAAAF4GlvFw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25239842583",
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
    "commit_id": "8bc2db2022ba7e2b43c134eb68a14cb7e5bdbcca",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/8bc2db2022ba7e2b43c134eb68a14cb7e5bdbcca",
    "created_at": "2026-05-06T23:09:02Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/314",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/314/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/314/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/314/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/314",
      "id": 4392737560,
      "node_id": "I_kwDOSNUxQM8AAAABBdPbGA",
      "number": 314,
      "title": "chore(scripts): test-migration follow-ups (assert→expect, coverage, stability loop)",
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
          "id": 10815538356,
          "node_id": "LA_kwDOSNUxQM8AAAAChKgEtA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:scripts",
          "name": "area:scripts",
          "color": "5319e7",
          "default": false,
          "description": "Script tooling and verification"
        },
        {
          "id": 10845759385,
          "node_id": "LA_kwDOSNUxQM8AAAAChnUnmQ",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P3",
          "name": "P3",
          "color": "fbca04",
          "default": false,
          "description": "Medium / planned, can wait"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 0,
      "created_at": "2026-05-06T15:56:14Z",
      "updated_at": "2026-05-07T21:03:43Z",
      "closed_at": "2026-05-07T21:03:43Z",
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
      "body": "## Context\n\nFollow-ups from #295 / #313 (Adopt Vitest). The framework migration shipped with mechanical scope only — these items were explicitly deferred from that PR's scope (idea.md NG1 / NG3, CLAR-VITEST-002 resolution, reviewer R-VITEST-001) so the migration itself stayed atomic and reversible.\n\n## Scope\n\n### 1. Migrate `node:assert/strict` → Vitest `expect`\n\n- **Origin:** CLAR-VITEST-002 — resolved by *keeping* `assert` during the migration to minimize per-file diff and risk.\n- **Why follow up:** `expect` is Vitest's canonical assertion API; richer matchers, better failure output, idiomatic for contributors and template adopters.\n- **Files:** all 29 `tests/scripts/*.test.ts`.\n- **Acceptance:**\n  - No `from \\\"node:assert/strict\\\"` imports remain in `tests/scripts/`.\n  - `npm run test:scripts` still reports ≥ 29 files / ≥ 317 passing.\n  - No coverage regression.\n\n### 2. Add Vitest coverage reporting\n\n- **Origin:** idea.md NG1 — coverage explicitly deferred from #295.\n- **Scope:** add `@vitest/coverage-v8` (or equivalent), wire `npm run test:scripts:coverage`, decide whether coverage is a verify-gate stage or an opt-in (recommend opt-in initially; promote later if useful).\n- **Acceptance:**\n  - Coverage command produces a text + lcov report.\n  - Documented in `scripts/README.md` and `docs/verify-gate.md` if promoted to a gate.\n  - `tools/automation-registry.yml` updated.\n  - No quality gate weakened.\n\n### 3. Close R-VITEST-001 — complete the NFR-VITEST-002 stability loop\n\n- **Origin:** reviewer finding on #313. Stability target: 10 consecutive `npm run test:scripts` runs with 0 flakes; only 5 were captured before review.\n- **Action:** run 5 more, append evidence to `specs/adopt-vitest/test-report.md` (or attach in this issue as evidence) before stage 10 release notes.\n\n### 4. (Optional) Document watch-mode contributor flow\n\n- `vitest --watch` works out of the box via the wrapper. If the team wants it surfaced to contributors, add a one-liner to `scripts/README.md` and `docs/verify-gate.md`. Skip if no demand.\n\n## Out of scope\n\n- Browser/DOM testing.\n- Replacing non-JS validators.\n- Re-opening the wrapper-vs-direct decision (D1 stays).\n\n## Risks / watchpoints\n\n- `expect` migration may surface assertion-semantic drift (e.g., `assert.deepStrictEqual` vs `toEqual` Symbol/prototype handling). Sample 2-3 risk files first (`tests/scripts/runner.test.ts` is the highest-risk file from the original migration).\n- Coverage instrumentation may slow `npm run verify`; benchmark before promoting to a gate.\n\n## References\n\n- Issue #295 — Adopt Vitest (parent).\n- PR #313 — Vitest adoption (merged).\n- `specs/adopt-vitest/` — full spec lifecycle for the parent migration.\n- `specs/adopt-vitest/review.md` — R-VITEST-001 finding.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/314/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/314/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25226298344,
    "node_id": "LE_lADOSNUxQM8AAAABBdPbGM8AAAAF35rD6A",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25226298344",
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
    "created_at": "2026-05-06T15:56:16Z",
    "label": {
      "name": "P3",
      "color": "fbca04"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/314",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/314/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/314/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/314/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/314",
      "id": 4392737560,
      "node_id": "I_kwDOSNUxQM8AAAABBdPbGA",
      "number": 314,
      "title": "chore(scripts): test-migration follow-ups (assert→expect, coverage, stability loop)",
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
          "id": 10815538356,
          "node_id": "LA_kwDOSNUxQM8AAAAChKgEtA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:scripts",
          "name": "area:scripts",
          "color": "5319e7",
          "default": false,
          "description": "Script tooling and verification"
        },
        {
          "id": 10845759385,
          "node_id": "LA_kwDOSNUxQM8AAAAChnUnmQ",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P3",
          "name": "P3",
          "color": "fbca04",
          "default": false,
          "description": "Medium / planned, can wait"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 0,
      "created_at": "2026-05-06T15:56:14Z",
      "updated_at": "2026-05-07T21:03:43Z",
      "closed_at": "2026-05-07T21:03:43Z",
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
      "body": "## Context\n\nFollow-ups from #295 / #313 (Adopt Vitest). The framework migration shipped with mechanical scope only — these items were explicitly deferred from that PR's scope (idea.md NG1 / NG3, CLAR-VITEST-002 resolution, reviewer R-VITEST-001) so the migration itself stayed atomic and reversible.\n\n## Scope\n\n### 1. Migrate `node:assert/strict` → Vitest `expect`\n\n- **Origin:** CLAR-VITEST-002 — resolved by *keeping* `assert` during the migration to minimize per-file diff and risk.\n- **Why follow up:** `expect` is Vitest's canonical assertion API; richer matchers, better failure output, idiomatic for contributors and template adopters.\n- **Files:** all 29 `tests/scripts/*.test.ts`.\n- **Acceptance:**\n  - No `from \\\"node:assert/strict\\\"` imports remain in `tests/scripts/`.\n  - `npm run test:scripts` still reports ≥ 29 files / ≥ 317 passing.\n  - No coverage regression.\n\n### 2. Add Vitest coverage reporting\n\n- **Origin:** idea.md NG1 — coverage explicitly deferred from #295.\n- **Scope:** add `@vitest/coverage-v8` (or equivalent), wire `npm run test:scripts:coverage`, decide whether coverage is a verify-gate stage or an opt-in (recommend opt-in initially; promote later if useful).\n- **Acceptance:**\n  - Coverage command produces a text + lcov report.\n  - Documented in `scripts/README.md` and `docs/verify-gate.md` if promoted to a gate.\n  - `tools/automation-registry.yml` updated.\n  - No quality gate weakened.\n\n### 3. Close R-VITEST-001 — complete the NFR-VITEST-002 stability loop\n\n- **Origin:** reviewer finding on #313. Stability target: 10 consecutive `npm run test:scripts` runs with 0 flakes; only 5 were captured before review.\n- **Action:** run 5 more, append evidence to `specs/adopt-vitest/test-report.md` (or attach in this issue as evidence) before stage 10 release notes.\n\n### 4. (Optional) Document watch-mode contributor flow\n\n- `vitest --watch` works out of the box via the wrapper. If the team wants it surfaced to contributors, add a one-liner to `scripts/README.md` and `docs/verify-gate.md`. Skip if no demand.\n\n## Out of scope\n\n- Browser/DOM testing.\n- Replacing non-JS validators.\n- Re-opening the wrapper-vs-direct decision (D1 stays).\n\n## Risks / watchpoints\n\n- `expect` migration may surface assertion-semantic drift (e.g., `assert.deepStrictEqual` vs `toEqual` Symbol/prototype handling). Sample 2-3 risk files first (`tests/scripts/runner.test.ts` is the highest-risk file from the original migration).\n- Coverage instrumentation may slow `npm run verify`; benchmark before promoting to a gate.\n\n## References\n\n- Issue #295 — Adopt Vitest (parent).\n- PR #313 — Vitest adoption (merged).\n- `specs/adopt-vitest/` — full spec lifecycle for the parent migration.\n- `specs/adopt-vitest/review.md` — R-VITEST-001 finding.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/314/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/314/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25226298177,
    "node_id": "LE_lADOSNUxQM8AAAABBdPbGM8AAAAF35rDQQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25226298177",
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
    "created_at": "2026-05-06T15:56:16Z",
    "label": {
      "name": "area:scripts",
      "color": "5319e7"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/314",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/314/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/314/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/314/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/314",
      "id": 4392737560,
      "node_id": "I_kwDOSNUxQM8AAAABBdPbGA",
      "number": 314,
      "title": "chore(scripts): test-migration follow-ups (assert→expect, coverage, stability loop)",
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
          "id": 10815538356,
          "node_id": "LA_kwDOSNUxQM8AAAAChKgEtA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:scripts",
          "name": "area:scripts",
          "color": "5319e7",
          "default": false,
          "description": "Script tooling and verification"
        },
        {
          "id": 10845759385,
          "node_id": "LA_kwDOSNUxQM8AAAAChnUnmQ",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P3",
          "name": "P3",
          "color": "fbca04",
          "default": false,
          "description": "Medium / planned, can wait"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 0,
      "created_at": "2026-05-06T15:56:14Z",
      "updated_at": "2026-05-07T21:03:43Z",
      "closed_at": "2026-05-07T21:03:43Z",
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
      "body": "## Context\n\nFollow-ups from #295 / #313 (Adopt Vitest). The framework migration shipped with mechanical scope only — these items were explicitly deferred from that PR's scope (idea.md NG1 / NG3, CLAR-VITEST-002 resolution, reviewer R-VITEST-001) so the migration itself stayed atomic and reversible.\n\n## Scope\n\n### 1. Migrate `node:assert/strict` → Vitest `expect`\n\n- **Origin:** CLAR-VITEST-002 — resolved by *keeping* `assert` during the migration to minimize per-file diff and risk.\n- **Why follow up:** `expect` is Vitest's canonical assertion API; richer matchers, better failure output, idiomatic for contributors and template adopters.\n- **Files:** all 29 `tests/scripts/*.test.ts`.\n- **Acceptance:**\n  - No `from \\\"node:assert/strict\\\"` imports remain in `tests/scripts/`.\n  - `npm run test:scripts` still reports ≥ 29 files / ≥ 317 passing.\n  - No coverage regression.\n\n### 2. Add Vitest coverage reporting\n\n- **Origin:** idea.md NG1 — coverage explicitly deferred from #295.\n- **Scope:** add `@vitest/coverage-v8` (or equivalent), wire `npm run test:scripts:coverage`, decide whether coverage is a verify-gate stage or an opt-in (recommend opt-in initially; promote later if useful).\n- **Acceptance:**\n  - Coverage command produces a text + lcov report.\n  - Documented in `scripts/README.md` and `docs/verify-gate.md` if promoted to a gate.\n  - `tools/automation-registry.yml` updated.\n  - No quality gate weakened.\n\n### 3. Close R-VITEST-001 — complete the NFR-VITEST-002 stability loop\n\n- **Origin:** reviewer finding on #313. Stability target: 10 consecutive `npm run test:scripts` runs with 0 flakes; only 5 were captured before review.\n- **Action:** run 5 more, append evidence to `specs/adopt-vitest/test-report.md` (or attach in this issue as evidence) before stage 10 release notes.\n\n### 4. (Optional) Document watch-mode contributor flow\n\n- `vitest --watch` works out of the box via the wrapper. If the team wants it surfaced to contributors, add a one-liner to `scripts/README.md` and `docs/verify-gate.md`. Skip if no demand.\n\n## Out of scope\n\n- Browser/DOM testing.\n- Replacing non-JS validators.\n- Re-opening the wrapper-vs-direct decision (D1 stays).\n\n## Risks / watchpoints\n\n- `expect` migration may surface assertion-semantic drift (e.g., `assert.deepStrictEqual` vs `toEqual` Symbol/prototype handling). Sample 2-3 risk files first (`tests/scripts/runner.test.ts` is the highest-risk file from the original migration).\n- Coverage instrumentation may slow `npm run verify`; benchmark before promoting to a gate.\n\n## References\n\n- Issue #295 — Adopt Vitest (parent).\n- PR #313 — Vitest adoption (merged).\n- `specs/adopt-vitest/` — full spec lifecycle for the parent migration.\n- `specs/adopt-vitest/review.md` — R-VITEST-001 finding.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/314/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/314/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25226298064,
    "node_id": "LE_lADOSNUxQM8AAAABBdPbGM8AAAAF35rC0A",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25226298064",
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
    "created_at": "2026-05-06T15:56:16Z",
    "label": {
      "name": "enhancement",
      "color": "a2eeef"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/314",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/314/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/314/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/314/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/314",
      "id": 4392737560,
      "node_id": "I_kwDOSNUxQM8AAAABBdPbGA",
      "number": 314,
      "title": "chore(scripts): test-migration follow-ups (assert→expect, coverage, stability loop)",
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
          "id": 10815538356,
          "node_id": "LA_kwDOSNUxQM8AAAAChKgEtA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:scripts",
          "name": "area:scripts",
          "color": "5319e7",
          "default": false,
          "description": "Script tooling and verification"
        },
        {
          "id": 10845759385,
          "node_id": "LA_kwDOSNUxQM8AAAAChnUnmQ",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P3",
          "name": "P3",
          "color": "fbca04",
          "default": false,
          "description": "Medium / planned, can wait"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 0,
      "created_at": "2026-05-06T15:56:14Z",
      "updated_at": "2026-05-07T21:03:43Z",
      "closed_at": "2026-05-07T21:03:43Z",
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
      "body": "## Context\n\nFollow-ups from #295 / #313 (Adopt Vitest). The framework migration shipped with mechanical scope only — these items were explicitly deferred from that PR's scope (idea.md NG1 / NG3, CLAR-VITEST-002 resolution, reviewer R-VITEST-001) so the migration itself stayed atomic and reversible.\n\n## Scope\n\n### 1. Migrate `node:assert/strict` → Vitest `expect`\n\n- **Origin:** CLAR-VITEST-002 — resolved by *keeping* `assert` during the migration to minimize per-file diff and risk.\n- **Why follow up:** `expect` is Vitest's canonical assertion API; richer matchers, better failure output, idiomatic for contributors and template adopters.\n- **Files:** all 29 `tests/scripts/*.test.ts`.\n- **Acceptance:**\n  - No `from \\\"node:assert/strict\\\"` imports remain in `tests/scripts/`.\n  - `npm run test:scripts` still reports ≥ 29 files / ≥ 317 passing.\n  - No coverage regression.\n\n### 2. Add Vitest coverage reporting\n\n- **Origin:** idea.md NG1 — coverage explicitly deferred from #295.\n- **Scope:** add `@vitest/coverage-v8` (or equivalent), wire `npm run test:scripts:coverage`, decide whether coverage is a verify-gate stage or an opt-in (recommend opt-in initially; promote later if useful).\n- **Acceptance:**\n  - Coverage command produces a text + lcov report.\n  - Documented in `scripts/README.md` and `docs/verify-gate.md` if promoted to a gate.\n  - `tools/automation-registry.yml` updated.\n  - No quality gate weakened.\n\n### 3. Close R-VITEST-001 — complete the NFR-VITEST-002 stability loop\n\n- **Origin:** reviewer finding on #313. Stability target: 10 consecutive `npm run test:scripts` runs with 0 flakes; only 5 were captured before review.\n- **Action:** run 5 more, append evidence to `specs/adopt-vitest/test-report.md` (or attach in this issue as evidence) before stage 10 release notes.\n\n### 4. (Optional) Document watch-mode contributor flow\n\n- `vitest --watch` works out of the box via the wrapper. If the team wants it surfaced to contributors, add a one-liner to `scripts/README.md` and `docs/verify-gate.md`. Skip if no demand.\n\n## Out of scope\n\n- Browser/DOM testing.\n- Replacing non-JS validators.\n- Re-opening the wrapper-vs-direct decision (D1 stays).\n\n## Risks / watchpoints\n\n- `expect` migration may surface assertion-semantic drift (e.g., `assert.deepStrictEqual` vs `toEqual` Symbol/prototype handling). Sample 2-3 risk files first (`tests/scripts/runner.test.ts` is the highest-risk file from the original migration).\n- Coverage instrumentation may slow `npm run verify`; benchmark before promoting to a gate.\n\n## References\n\n- Issue #295 — Adopt Vitest (parent).\n- PR #313 — Vitest adoption (merged).\n- `specs/adopt-vitest/` — full spec lifecycle for the parent migration.\n- `specs/adopt-vitest/review.md` — R-VITEST-001 finding.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/314/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/314/timeline",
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
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/314",
    "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
    "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/314/labels{/name}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/314/comments",
    "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/314/events",
    "html_url": "https://github.com/Luis85/agentic-workflow/issues/314",
    "id": 4392737560,
    "node_id": "I_kwDOSNUxQM8AAAABBdPbGA",
    "number": 314,
    "title": "chore(scripts): test-migration follow-ups (assert→expect, coverage, stability loop)",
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
        "id": 10815538356,
        "node_id": "LA_kwDOSNUxQM8AAAAChKgEtA",
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:scripts",
        "name": "area:scripts",
        "color": "5319e7",
        "default": false,
        "description": "Script tooling and verification"
      },
      {
        "id": 10845759385,
        "node_id": "LA_kwDOSNUxQM8AAAAChnUnmQ",
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P3",
        "name": "P3",
        "color": "fbca04",
        "default": false,
        "description": "Medium / planned, can wait"
      }
    ],
    "state": "closed",
    "locked": false,
    "assignees": [],
    "milestone": null,
    "comments": 0,
    "created_at": "2026-05-06T15:56:14Z",
    "updated_at": "2026-05-07T21:03:43Z",
    "closed_at": "2026-05-07T21:03:43Z",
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
    "body": "## Context\n\nFollow-ups from #295 / #313 (Adopt Vitest). The framework migration shipped with mechanical scope only — these items were explicitly deferred from that PR's scope (idea.md NG1 / NG3, CLAR-VITEST-002 resolution, reviewer R-VITEST-001) so the migration itself stayed atomic and reversible.\n\n## Scope\n\n### 1. Migrate `node:assert/strict` → Vitest `expect`\n\n- **Origin:** CLAR-VITEST-002 — resolved by *keeping* `assert` during the migration to minimize per-file diff and risk.\n- **Why follow up:** `expect` is Vitest's canonical assertion API; richer matchers, better failure output, idiomatic for contributors and template adopters.\n- **Files:** all 29 `tests/scripts/*.test.ts`.\n- **Acceptance:**\n  - No `from \\\"node:assert/strict\\\"` imports remain in `tests/scripts/`.\n  - `npm run test:scripts` still reports ≥ 29 files / ≥ 317 passing.\n  - No coverage regression.\n\n### 2. Add Vitest coverage reporting\n\n- **Origin:** idea.md NG1 — coverage explicitly deferred from #295.\n- **Scope:** add `@vitest/coverage-v8` (or equivalent), wire `npm run test:scripts:coverage`, decide whether coverage is a verify-gate stage or an opt-in (recommend opt-in initially; promote later if useful).\n- **Acceptance:**\n  - Coverage command produces a text + lcov report.\n  - Documented in `scripts/README.md` and `docs/verify-gate.md` if promoted to a gate.\n  - `tools/automation-registry.yml` updated.\n  - No quality gate weakened.\n\n### 3. Close R-VITEST-001 — complete the NFR-VITEST-002 stability loop\n\n- **Origin:** reviewer finding on #313. Stability target: 10 consecutive `npm run test:scripts` runs with 0 flakes; only 5 were captured before review.\n- **Action:** run 5 more, append evidence to `specs/adopt-vitest/test-report.md` (or attach in this issue as evidence) before stage 10 release notes.\n\n### 4. (Optional) Document watch-mode contributor flow\n\n- `vitest --watch` works out of the box via the wrapper. If the team wants it surfaced to contributors, add a one-liner to `scripts/README.md` and `docs/verify-gate.md`. Skip if no demand.\n\n## Out of scope\n\n- Browser/DOM testing.\n- Replacing non-JS validators.\n- Re-opening the wrapper-vs-direct decision (D1 stays).\n\n## Risks / watchpoints\n\n- `expect` migration may surface assertion-semantic drift (e.g., `assert.deepStrictEqual` vs `toEqual` Symbol/prototype handling). Sample 2-3 risk files first (`tests/scripts/runner.test.ts` is the highest-risk file from the original migration).\n- Coverage instrumentation may slow `npm run verify`; benchmark before promoting to a gate.\n\n## References\n\n- Issue #295 — Adopt Vitest (parent).\n- PR #313 — Vitest adoption (merged).\n- `specs/adopt-vitest/` — full spec lifecycle for the parent migration.\n- `specs/adopt-vitest/review.md` — R-VITEST-001 finding.",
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
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/314/reactions",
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
    "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/314/timeline",
    "performed_via_github_app": null,
    "state_reason": "completed",
    "pinned_comment": null
  },
  "comments": [],
  "events": [
    {
      "id": 25280225617,
      "node_id": "REFE_lADOSNUxQM8AAAABBdPbGM8AAAAF4tGhUQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25280225617",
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
      "commit_id": "d50c6adc8dc556ced1a97bf569494683cc9f1fd4",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/d50c6adc8dc556ced1a97bf569494683cc9f1fd4",
      "created_at": "2026-05-07T21:03:43Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/314",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/314/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/314/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/314/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/314",
        "id": 4392737560,
        "node_id": "I_kwDOSNUxQM8AAAABBdPbGA",
        "number": 314,
        "title": "chore(scripts): test-migration follow-ups (assert→expect, coverage, stability loop)",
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
            "id": 10815538356,
            "node_id": "LA_kwDOSNUxQM8AAAAChKgEtA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:scripts",
            "name": "area:scripts",
            "color": "5319e7",
            "default": false,
            "description": "Script tooling and verification"
          },
          {
            "id": 10845759385,
            "node_id": "LA_kwDOSNUxQM8AAAAChnUnmQ",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P3",
            "name": "P3",
            "color": "fbca04",
            "default": false,
            "description": "Medium / planned, can wait"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 0,
        "created_at": "2026-05-06T15:56:14Z",
        "updated_at": "2026-05-07T21:03:43Z",
        "closed_at": "2026-05-07T21:03:43Z",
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
        "body": "## Context\n\nFollow-ups from #295 / #313 (Adopt Vitest). The framework migration shipped with mechanical scope only — these items were explicitly deferred from that PR's scope (idea.md NG1 / NG3, CLAR-VITEST-002 resolution, reviewer R-VITEST-001) so the migration itself stayed atomic and reversible.\n\n## Scope\n\n### 1. Migrate `node:assert/strict` → Vitest `expect`\n\n- **Origin:** CLAR-VITEST-002 — resolved by *keeping* `assert` during the migration to minimize per-file diff and risk.\n- **Why follow up:** `expect` is Vitest's canonical assertion API; richer matchers, better failure output, idiomatic for contributors and template adopters.\n- **Files:** all 29 `tests/scripts/*.test.ts`.\n- **Acceptance:**\n  - No `from \\\"node:assert/strict\\\"` imports remain in `tests/scripts/`.\n  - `npm run test:scripts` still reports ≥ 29 files / ≥ 317 passing.\n  - No coverage regression.\n\n### 2. Add Vitest coverage reporting\n\n- **Origin:** idea.md NG1 — coverage explicitly deferred from #295.\n- **Scope:** add `@vitest/coverage-v8` (or equivalent), wire `npm run test:scripts:coverage`, decide whether coverage is a verify-gate stage or an opt-in (recommend opt-in initially; promote later if useful).\n- **Acceptance:**\n  - Coverage command produces a text + lcov report.\n  - Documented in `scripts/README.md` and `docs/verify-gate.md` if promoted to a gate.\n  - `tools/automation-registry.yml` updated.\n  - No quality gate weakened.\n\n### 3. Close R-VITEST-001 — complete the NFR-VITEST-002 stability loop\n\n- **Origin:** reviewer finding on #313. Stability target: 10 consecutive `npm run test:scripts` runs with 0 flakes; only 5 were captured before review.\n- **Action:** run 5 more, append evidence to `specs/adopt-vitest/test-report.md` (or attach in this issue as evidence) before stage 10 release notes.\n\n### 4. (Optional) Document watch-mode contributor flow\n\n- `vitest --watch` works out of the box via the wrapper. If the team wants it surfaced to contributors, add a one-liner to `scripts/README.md` and `docs/verify-gate.md`. Skip if no demand.\n\n## Out of scope\n\n- Browser/DOM testing.\n- Replacing non-JS validators.\n- Re-opening the wrapper-vs-direct decision (D1 stays).\n\n## Risks / watchpoints\n\n- `expect` migration may surface assertion-semantic drift (e.g., `assert.deepStrictEqual` vs `toEqual` Symbol/prototype handling). Sample 2-3 risk files first (`tests/scripts/runner.test.ts` is the highest-risk file from the original migration).\n- Coverage instrumentation may slow `npm run verify`; benchmark before promoting to a gate.\n\n## References\n\n- Issue #295 — Adopt Vitest (parent).\n- PR #313 — Vitest adoption (merged).\n- `specs/adopt-vitest/` — full spec lifecycle for the parent migration.\n- `specs/adopt-vitest/review.md` — R-VITEST-001 finding.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/314/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/314/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25280225573,
      "node_id": "CE_lADOSNUxQM8AAAABBdPbGM8AAAAF4tGhJQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25280225573",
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
      "created_at": "2026-05-07T21:03:43Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/314",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/314/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/314/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/314/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/314",
        "id": 4392737560,
        "node_id": "I_kwDOSNUxQM8AAAABBdPbGA",
        "number": 314,
        "title": "chore(scripts): test-migration follow-ups (assert→expect, coverage, stability loop)",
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
            "id": 10815538356,
            "node_id": "LA_kwDOSNUxQM8AAAAChKgEtA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:scripts",
            "name": "area:scripts",
            "color": "5319e7",
            "default": false,
            "description": "Script tooling and verification"
          },
          {
            "id": 10845759385,
            "node_id": "LA_kwDOSNUxQM8AAAAChnUnmQ",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P3",
            "name": "P3",
            "color": "fbca04",
            "default": false,
            "description": "Medium / planned, can wait"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 0,
        "created_at": "2026-05-06T15:56:14Z",
        "updated_at": "2026-05-07T21:03:43Z",
        "closed_at": "2026-05-07T21:03:43Z",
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
        "body": "## Context\n\nFollow-ups from #295 / #313 (Adopt Vitest). The framework migration shipped with mechanical scope only — these items were explicitly deferred from that PR's scope (idea.md NG1 / NG3, CLAR-VITEST-002 resolution, reviewer R-VITEST-001) so the migration itself stayed atomic and reversible.\n\n## Scope\n\n### 1. Migrate `node:assert/strict` → Vitest `expect`\n\n- **Origin:** CLAR-VITEST-002 — resolved by *keeping* `assert` during the migration to minimize per-file diff and risk.\n- **Why follow up:** `expect` is Vitest's canonical assertion API; richer matchers, better failure output, idiomatic for contributors and template adopters.\n- **Files:** all 29 `tests/scripts/*.test.ts`.\n- **Acceptance:**\n  - No `from \\\"node:assert/strict\\\"` imports remain in `tests/scripts/`.\n  - `npm run test:scripts` still reports ≥ 29 files / ≥ 317 passing.\n  - No coverage regression.\n\n### 2. Add Vitest coverage reporting\n\n- **Origin:** idea.md NG1 — coverage explicitly deferred from #295.\n- **Scope:** add `@vitest/coverage-v8` (or equivalent), wire `npm run test:scripts:coverage`, decide whether coverage is a verify-gate stage or an opt-in (recommend opt-in initially; promote later if useful).\n- **Acceptance:**\n  - Coverage command produces a text + lcov report.\n  - Documented in `scripts/README.md` and `docs/verify-gate.md` if promoted to a gate.\n  - `tools/automation-registry.yml` updated.\n  - No quality gate weakened.\n\n### 3. Close R-VITEST-001 — complete the NFR-VITEST-002 stability loop\n\n- **Origin:** reviewer finding on #313. Stability target: 10 consecutive `npm run test:scripts` runs with 0 flakes; only 5 were captured before review.\n- **Action:** run 5 more, append evidence to `specs/adopt-vitest/test-report.md` (or attach in this issue as evidence) before stage 10 release notes.\n\n### 4. (Optional) Document watch-mode contributor flow\n\n- `vitest --watch` works out of the box via the wrapper. If the team wants it surfaced to contributors, add a one-liner to `scripts/README.md` and `docs/verify-gate.md`. Skip if no demand.\n\n## Out of scope\n\n- Browser/DOM testing.\n- Replacing non-JS validators.\n- Re-opening the wrapper-vs-direct decision (D1 stays).\n\n## Risks / watchpoints\n\n- `expect` migration may surface assertion-semantic drift (e.g., `assert.deepStrictEqual` vs `toEqual` Symbol/prototype handling). Sample 2-3 risk files first (`tests/scripts/runner.test.ts` is the highest-risk file from the original migration).\n- Coverage instrumentation may slow `npm run verify`; benchmark before promoting to a gate.\n\n## References\n\n- Issue #295 — Adopt Vitest (parent).\n- PR #313 — Vitest adoption (merged).\n- `specs/adopt-vitest/` — full spec lifecycle for the parent migration.\n- `specs/adopt-vitest/review.md` — R-VITEST-001 finding.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/314/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/314/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25239842583,
      "node_id": "REFE_lADOSNUxQM8AAAABBdPbGM8AAAAF4GlvFw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25239842583",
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
      "commit_id": "8bc2db2022ba7e2b43c134eb68a14cb7e5bdbcca",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/8bc2db2022ba7e2b43c134eb68a14cb7e5bdbcca",
      "created_at": "2026-05-06T23:09:02Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/314",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/314/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/314/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/314/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/314",
        "id": 4392737560,
        "node_id": "I_kwDOSNUxQM8AAAABBdPbGA",
        "number": 314,
        "title": "chore(scripts): test-migration follow-ups (assert→expect, coverage, stability loop)",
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
            "id": 10815538356,
            "node_id": "LA_kwDOSNUxQM8AAAAChKgEtA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:scripts",
            "name": "area:scripts",
            "color": "5319e7",
            "default": false,
            "description": "Script tooling and verification"
          },
          {
            "id": 10845759385,
            "node_id": "LA_kwDOSNUxQM8AAAAChnUnmQ",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P3",
            "name": "P3",
            "color": "fbca04",
            "default": false,
            "description": "Medium / planned, can wait"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 0,
        "created_at": "2026-05-06T15:56:14Z",
        "updated_at": "2026-05-07T21:03:43Z",
        "closed_at": "2026-05-07T21:03:43Z",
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
        "body": "## Context\n\nFollow-ups from #295 / #313 (Adopt Vitest). The framework migration shipped with mechanical scope only — these items were explicitly deferred from that PR's scope (idea.md NG1 / NG3, CLAR-VITEST-002 resolution, reviewer R-VITEST-001) so the migration itself stayed atomic and reversible.\n\n## Scope\n\n### 1. Migrate `node:assert/strict` → Vitest `expect`\n\n- **Origin:** CLAR-VITEST-002 — resolved by *keeping* `assert` during the migration to minimize per-file diff and risk.\n- **Why follow up:** `expect` is Vitest's canonical assertion API; richer matchers, better failure output, idiomatic for contributors and template adopters.\n- **Files:** all 29 `tests/scripts/*.test.ts`.\n- **Acceptance:**\n  - No `from \\\"node:assert/strict\\\"` imports remain in `tests/scripts/`.\n  - `npm run test:scripts` still reports ≥ 29 files / ≥ 317 passing.\n  - No coverage regression.\n\n### 2. Add Vitest coverage reporting\n\n- **Origin:** idea.md NG1 — coverage explicitly deferred from #295.\n- **Scope:** add `@vitest/coverage-v8` (or equivalent), wire `npm run test:scripts:coverage`, decide whether coverage is a verify-gate stage or an opt-in (recommend opt-in initially; promote later if useful).\n- **Acceptance:**\n  - Coverage command produces a text + lcov report.\n  - Documented in `scripts/README.md` and `docs/verify-gate.md` if promoted to a gate.\n  - `tools/automation-registry.yml` updated.\n  - No quality gate weakened.\n\n### 3. Close R-VITEST-001 — complete the NFR-VITEST-002 stability loop\n\n- **Origin:** reviewer finding on #313. Stability target: 10 consecutive `npm run test:scripts` runs with 0 flakes; only 5 were captured before review.\n- **Action:** run 5 more, append evidence to `specs/adopt-vitest/test-report.md` (or attach in this issue as evidence) before stage 10 release notes.\n\n### 4. (Optional) Document watch-mode contributor flow\n\n- `vitest --watch` works out of the box via the wrapper. If the team wants it surfaced to contributors, add a one-liner to `scripts/README.md` and `docs/verify-gate.md`. Skip if no demand.\n\n## Out of scope\n\n- Browser/DOM testing.\n- Replacing non-JS validators.\n- Re-opening the wrapper-vs-direct decision (D1 stays).\n\n## Risks / watchpoints\n\n- `expect` migration may surface assertion-semantic drift (e.g., `assert.deepStrictEqual` vs `toEqual` Symbol/prototype handling). Sample 2-3 risk files first (`tests/scripts/runner.test.ts` is the highest-risk file from the original migration).\n- Coverage instrumentation may slow `npm run verify`; benchmark before promoting to a gate.\n\n## References\n\n- Issue #295 — Adopt Vitest (parent).\n- PR #313 — Vitest adoption (merged).\n- `specs/adopt-vitest/` — full spec lifecycle for the parent migration.\n- `specs/adopt-vitest/review.md` — R-VITEST-001 finding.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/314/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/314/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25226298344,
      "node_id": "LE_lADOSNUxQM8AAAABBdPbGM8AAAAF35rD6A",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25226298344",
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
      "created_at": "2026-05-06T15:56:16Z",
      "label": {
        "name": "P3",
        "color": "fbca04"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/314",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/314/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/314/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/314/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/314",
        "id": 4392737560,
        "node_id": "I_kwDOSNUxQM8AAAABBdPbGA",
        "number": 314,
        "title": "chore(scripts): test-migration follow-ups (assert→expect, coverage, stability loop)",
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
            "id": 10815538356,
            "node_id": "LA_kwDOSNUxQM8AAAAChKgEtA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:scripts",
            "name": "area:scripts",
            "color": "5319e7",
            "default": false,
            "description": "Script tooling and verification"
          },
          {
            "id": 10845759385,
            "node_id": "LA_kwDOSNUxQM8AAAAChnUnmQ",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P3",
            "name": "P3",
            "color": "fbca04",
            "default": false,
            "description": "Medium / planned, can wait"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 0,
        "created_at": "2026-05-06T15:56:14Z",
        "updated_at": "2026-05-07T21:03:43Z",
        "closed_at": "2026-05-07T21:03:43Z",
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
        "body": "## Context\n\nFollow-ups from #295 / #313 (Adopt Vitest). The framework migration shipped with mechanical scope only — these items were explicitly deferred from that PR's scope (idea.md NG1 / NG3, CLAR-VITEST-002 resolution, reviewer R-VITEST-001) so the migration itself stayed atomic and reversible.\n\n## Scope\n\n### 1. Migrate `node:assert/strict` → Vitest `expect`\n\n- **Origin:** CLAR-VITEST-002 — resolved by *keeping* `assert` during the migration to minimize per-file diff and risk.\n- **Why follow up:** `expect` is Vitest's canonical assertion API; richer matchers, better failure output, idiomatic for contributors and template adopters.\n- **Files:** all 29 `tests/scripts/*.test.ts`.\n- **Acceptance:**\n  - No `from \\\"node:assert/strict\\\"` imports remain in `tests/scripts/`.\n  - `npm run test:scripts` still reports ≥ 29 files / ≥ 317 passing.\n  - No coverage regression.\n\n### 2. Add Vitest coverage reporting\n\n- **Origin:** idea.md NG1 — coverage explicitly deferred from #295.\n- **Scope:** add `@vitest/coverage-v8` (or equivalent), wire `npm run test:scripts:coverage`, decide whether coverage is a verify-gate stage or an opt-in (recommend opt-in initially; promote later if useful).\n- **Acceptance:**\n  - Coverage command produces a text + lcov report.\n  - Documented in `scripts/README.md` and `docs/verify-gate.md` if promoted to a gate.\n  - `tools/automation-registry.yml` updated.\n  - No quality gate weakened.\n\n### 3. Close R-VITEST-001 — complete the NFR-VITEST-002 stability loop\n\n- **Origin:** reviewer finding on #313. Stability target: 10 consecutive `npm run test:scripts` runs with 0 flakes; only 5 were captured before review.\n- **Action:** run 5 more, append evidence to `specs/adopt-vitest/test-report.md` (or attach in this issue as evidence) before stage 10 release notes.\n\n### 4. (Optional) Document watch-mode contributor flow\n\n- `vitest --watch` works out of the box via the wrapper. If the team wants it surfaced to contributors, add a one-liner to `scripts/README.md` and `docs/verify-gate.md`. Skip if no demand.\n\n## Out of scope\n\n- Browser/DOM testing.\n- Replacing non-JS validators.\n- Re-opening the wrapper-vs-direct decision (D1 stays).\n\n## Risks / watchpoints\n\n- `expect` migration may surface assertion-semantic drift (e.g., `assert.deepStrictEqual` vs `toEqual` Symbol/prototype handling). Sample 2-3 risk files first (`tests/scripts/runner.test.ts` is the highest-risk file from the original migration).\n- Coverage instrumentation may slow `npm run verify`; benchmark before promoting to a gate.\n\n## References\n\n- Issue #295 — Adopt Vitest (parent).\n- PR #313 — Vitest adoption (merged).\n- `specs/adopt-vitest/` — full spec lifecycle for the parent migration.\n- `specs/adopt-vitest/review.md` — R-VITEST-001 finding.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/314/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/314/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25226298177,
      "node_id": "LE_lADOSNUxQM8AAAABBdPbGM8AAAAF35rDQQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25226298177",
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
      "created_at": "2026-05-06T15:56:16Z",
      "label": {
        "name": "area:scripts",
        "color": "5319e7"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/314",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/314/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/314/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/314/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/314",
        "id": 4392737560,
        "node_id": "I_kwDOSNUxQM8AAAABBdPbGA",
        "number": 314,
        "title": "chore(scripts): test-migration follow-ups (assert→expect, coverage, stability loop)",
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
            "id": 10815538356,
            "node_id": "LA_kwDOSNUxQM8AAAAChKgEtA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:scripts",
            "name": "area:scripts",
            "color": "5319e7",
            "default": false,
            "description": "Script tooling and verification"
          },
          {
            "id": 10845759385,
            "node_id": "LA_kwDOSNUxQM8AAAAChnUnmQ",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P3",
            "name": "P3",
            "color": "fbca04",
            "default": false,
            "description": "Medium / planned, can wait"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 0,
        "created_at": "2026-05-06T15:56:14Z",
        "updated_at": "2026-05-07T21:03:43Z",
        "closed_at": "2026-05-07T21:03:43Z",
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
        "body": "## Context\n\nFollow-ups from #295 / #313 (Adopt Vitest). The framework migration shipped with mechanical scope only — these items were explicitly deferred from that PR's scope (idea.md NG1 / NG3, CLAR-VITEST-002 resolution, reviewer R-VITEST-001) so the migration itself stayed atomic and reversible.\n\n## Scope\n\n### 1. Migrate `node:assert/strict` → Vitest `expect`\n\n- **Origin:** CLAR-VITEST-002 — resolved by *keeping* `assert` during the migration to minimize per-file diff and risk.\n- **Why follow up:** `expect` is Vitest's canonical assertion API; richer matchers, better failure output, idiomatic for contributors and template adopters.\n- **Files:** all 29 `tests/scripts/*.test.ts`.\n- **Acceptance:**\n  - No `from \\\"node:assert/strict\\\"` imports remain in `tests/scripts/`.\n  - `npm run test:scripts` still reports ≥ 29 files / ≥ 317 passing.\n  - No coverage regression.\n\n### 2. Add Vitest coverage reporting\n\n- **Origin:** idea.md NG1 — coverage explicitly deferred from #295.\n- **Scope:** add `@vitest/coverage-v8` (or equivalent), wire `npm run test:scripts:coverage`, decide whether coverage is a verify-gate stage or an opt-in (recommend opt-in initially; promote later if useful).\n- **Acceptance:**\n  - Coverage command produces a text + lcov report.\n  - Documented in `scripts/README.md` and `docs/verify-gate.md` if promoted to a gate.\n  - `tools/automation-registry.yml` updated.\n  - No quality gate weakened.\n\n### 3. Close R-VITEST-001 — complete the NFR-VITEST-002 stability loop\n\n- **Origin:** reviewer finding on #313. Stability target: 10 consecutive `npm run test:scripts` runs with 0 flakes; only 5 were captured before review.\n- **Action:** run 5 more, append evidence to `specs/adopt-vitest/test-report.md` (or attach in this issue as evidence) before stage 10 release notes.\n\n### 4. (Optional) Document watch-mode contributor flow\n\n- `vitest --watch` works out of the box via the wrapper. If the team wants it surfaced to contributors, add a one-liner to `scripts/README.md` and `docs/verify-gate.md`. Skip if no demand.\n\n## Out of scope\n\n- Browser/DOM testing.\n- Replacing non-JS validators.\n- Re-opening the wrapper-vs-direct decision (D1 stays).\n\n## Risks / watchpoints\n\n- `expect` migration may surface assertion-semantic drift (e.g., `assert.deepStrictEqual` vs `toEqual` Symbol/prototype handling). Sample 2-3 risk files first (`tests/scripts/runner.test.ts` is the highest-risk file from the original migration).\n- Coverage instrumentation may slow `npm run verify`; benchmark before promoting to a gate.\n\n## References\n\n- Issue #295 — Adopt Vitest (parent).\n- PR #313 — Vitest adoption (merged).\n- `specs/adopt-vitest/` — full spec lifecycle for the parent migration.\n- `specs/adopt-vitest/review.md` — R-VITEST-001 finding.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/314/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/314/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25226298064,
      "node_id": "LE_lADOSNUxQM8AAAABBdPbGM8AAAAF35rC0A",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25226298064",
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
      "created_at": "2026-05-06T15:56:16Z",
      "label": {
        "name": "enhancement",
        "color": "a2eeef"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/314",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/314/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/314/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/314/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/314",
        "id": 4392737560,
        "node_id": "I_kwDOSNUxQM8AAAABBdPbGA",
        "number": 314,
        "title": "chore(scripts): test-migration follow-ups (assert→expect, coverage, stability loop)",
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
            "id": 10815538356,
            "node_id": "LA_kwDOSNUxQM8AAAAChKgEtA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:scripts",
            "name": "area:scripts",
            "color": "5319e7",
            "default": false,
            "description": "Script tooling and verification"
          },
          {
            "id": 10845759385,
            "node_id": "LA_kwDOSNUxQM8AAAAChnUnmQ",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P3",
            "name": "P3",
            "color": "fbca04",
            "default": false,
            "description": "Medium / planned, can wait"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 0,
        "created_at": "2026-05-06T15:56:14Z",
        "updated_at": "2026-05-07T21:03:43Z",
        "closed_at": "2026-05-07T21:03:43Z",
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
        "body": "## Context\n\nFollow-ups from #295 / #313 (Adopt Vitest). The framework migration shipped with mechanical scope only — these items were explicitly deferred from that PR's scope (idea.md NG1 / NG3, CLAR-VITEST-002 resolution, reviewer R-VITEST-001) so the migration itself stayed atomic and reversible.\n\n## Scope\n\n### 1. Migrate `node:assert/strict` → Vitest `expect`\n\n- **Origin:** CLAR-VITEST-002 — resolved by *keeping* `assert` during the migration to minimize per-file diff and risk.\n- **Why follow up:** `expect` is Vitest's canonical assertion API; richer matchers, better failure output, idiomatic for contributors and template adopters.\n- **Files:** all 29 `tests/scripts/*.test.ts`.\n- **Acceptance:**\n  - No `from \\\"node:assert/strict\\\"` imports remain in `tests/scripts/`.\n  - `npm run test:scripts` still reports ≥ 29 files / ≥ 317 passing.\n  - No coverage regression.\n\n### 2. Add Vitest coverage reporting\n\n- **Origin:** idea.md NG1 — coverage explicitly deferred from #295.\n- **Scope:** add `@vitest/coverage-v8` (or equivalent), wire `npm run test:scripts:coverage`, decide whether coverage is a verify-gate stage or an opt-in (recommend opt-in initially; promote later if useful).\n- **Acceptance:**\n  - Coverage command produces a text + lcov report.\n  - Documented in `scripts/README.md` and `docs/verify-gate.md` if promoted to a gate.\n  - `tools/automation-registry.yml` updated.\n  - No quality gate weakened.\n\n### 3. Close R-VITEST-001 — complete the NFR-VITEST-002 stability loop\n\n- **Origin:** reviewer finding on #313. Stability target: 10 consecutive `npm run test:scripts` runs with 0 flakes; only 5 were captured before review.\n- **Action:** run 5 more, append evidence to `specs/adopt-vitest/test-report.md` (or attach in this issue as evidence) before stage 10 release notes.\n\n### 4. (Optional) Document watch-mode contributor flow\n\n- `vitest --watch` works out of the box via the wrapper. If the team wants it surfaced to contributors, add a one-liner to `scripts/README.md` and `docs/verify-gate.md`. Skip if no demand.\n\n## Out of scope\n\n- Browser/DOM testing.\n- Replacing non-JS validators.\n- Re-opening the wrapper-vs-direct decision (D1 stays).\n\n## Risks / watchpoints\n\n- `expect` migration may surface assertion-semantic drift (e.g., `assert.deepStrictEqual` vs `toEqual` Symbol/prototype handling). Sample 2-3 risk files first (`tests/scripts/runner.test.ts` is the highest-risk file from the original migration).\n- Coverage instrumentation may slow `npm run verify`; benchmark before promoting to a gate.\n\n## References\n\n- Issue #295 — Adopt Vitest (parent).\n- PR #313 — Vitest adoption (merged).\n- `specs/adopt-vitest/` — full spec lifecycle for the parent migration.\n- `specs/adopt-vitest/review.md` — R-VITEST-001 finding.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/314/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/314/timeline",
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
