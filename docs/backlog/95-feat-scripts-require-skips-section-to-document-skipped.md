---
number: 95
kind: pull-request
type: pull-request
type_locked: false
title: "feat(scripts): require Skips section to document skipped artifacts (T-V03-003)"
aliases:
  - "feat(scripts): require Skips section to document skipped artifacts (T-V03-003)"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/95
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-01T09:03:17Z
updated_at: 2026-05-01T09:22:00Z
closed_at: 2026-05-01T09:21:58Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-01T09:21:58Z
merge_commit_sha: 1b260be68d9bb40a5ae837fc92974388cdedbb6b
base_ref: main
head_ref: feat/v03-skipped-stage-check
review_count: 0
review_comments_count: 0
commit_count: 1
changed_files: 3
additions: 70
deletions: 1
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

# feat(scripts): require Skips section to document skipped artifacts (T-V03-003)

Source: https://github.com/Luis85/agentic-workflow/pull/95

## Body

## Summary

- New deterministic check: when workflow-state frontmatter marks an artifact as `skipped`, the `## Skips` section body must mention the artifact filename. Catches silently-dropped stages.
- Resolves CLAR-V03-002 with the fail-vs-advisory split for v0.3 hardening.

## Why

First slice of **T-V03-003 — Harden artifact state validation**. Lands the smallest deterministic check now that the regression-test safety net (#93, #94) is in place. The skip-doc rule has near-zero false-positive risk in this repo (no existing skipped artifacts) so it ships as hard-fail.

## CLAR-V03-002 resolution

Default = hard-fail; advisory only when format variability creates real false-positive risk. Concrete split for the new T-V03-003 / T-V03-004 checks:

- **Hard-fail (v0.3 verify gate):**
  - skipped artifact must appear under `## Skips` section *(this PR)*
  - examples folders must have a `workflow-state.md` *(follow-up PR)*
  - every `TEST-*` references back to a `REQ-*` or `NFR-*` *(follow-up PR)*
- **Advisory (deferred to v0.4):**
  - every `REQ-*` / `NFR-*` has at least one covering `TEST-*` — test-plan formats are not yet locked, so a deterministic coverage check would block legitimate PRs. T-V03-009 will record this as a v0.4 promotion candidate.

All previously-shipped checks remain hard-fail and are now covered by the #93/#94 regression tests.

## Linked artifacts

- Plan: [`specs/version-0-3-plan/tasks.md`](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-3-plan/tasks.md) — T-V03-003 (first slice)
- State: [`specs/version-0-3-plan/workflow-state.md`](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-3-plan/workflow-state.md) — CLAR-V03-002 (resolved)
- Safety net: PR #93 (spec-state regression tests), PR #94 (traceability regression tests)

## Test plan

- [x] TDD: red bar (skip-doc test fails) → implement → green bar (100 tests pass, 2 new)
- [x] `npm run verify` → all 13 gates green; existing repo content has zero `skipped` artifacts so the new rule never fires today
- [x] Behaviour preservation: every other diagnostic unchanged

## Follow-ups

- T-V03-003 slice 2 — examples folders must have `workflow-state.md`
- T-V03-004 — every `TEST-*` references back to a `REQ-*` or `NFR-*`
- T-V03-009 — record advisory `REQ → TEST` coverage check as v0.4 promotion candidate

🤖 Generated with [Claude Code](https://claude.com/claude-code)

## Comments
_No comments._

## Issue Events

```json
[
  {
    "id": 25066522650,
    "node_id": "HRDE_lADOSNUxQM8AAAABBBg41s8AAAAF1hTIGg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25066522650",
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
    "created_at": "2026-05-01T09:22:00Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/95",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/95/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/95/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/95/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/95",
      "id": 4363663574,
      "node_id": "PR_kwDOSNUxQM7XYcUC",
      "number": 95,
      "title": "feat(scripts): require Skips section to document skipped artifacts (T-V03-003)",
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
      "created_at": "2026-05-01T09:03:17Z",
      "updated_at": "2026-05-01T09:22:00Z",
      "closed_at": "2026-05-01T09:21:58Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/95",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/95",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/95.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/95.patch",
        "merged_at": "2026-05-01T09:21:58Z"
      },
      "body": "## Summary\n\n- New deterministic check: when workflow-state frontmatter marks an artifact as `skipped`, the `## Skips` section body must mention the artifact filename. Catches silently-dropped stages.\n- Resolves CLAR-V03-002 with the fail-vs-advisory split for v0.3 hardening.\n\n## Why\n\nFirst slice of **T-V03-003 — Harden artifact state validation**. Lands the smallest deterministic check now that the regression-test safety net (#93, #94) is in place. The skip-doc rule has near-zero false-positive risk in this repo (no existing skipped artifacts) so it ships as hard-fail.\n\n## CLAR-V03-002 resolution\n\nDefault = hard-fail; advisory only when format variability creates real false-positive risk. Concrete split for the new T-V03-003 / T-V03-004 checks:\n\n- **Hard-fail (v0.3 verify gate):**\n  - skipped artifact must appear under `## Skips` section *(this PR)*\n  - examples folders must have a `workflow-state.md` *(follow-up PR)*\n  - every `TEST-*` references back to a `REQ-*` or `NFR-*` *(follow-up PR)*\n- **Advisory (deferred to v0.4):**\n  - every `REQ-*` / `NFR-*` has at least one covering `TEST-*` — test-plan formats are not yet locked, so a deterministic coverage check would block legitimate PRs. T-V03-009 will record this as a v0.4 promotion candidate.\n\nAll previously-shipped checks remain hard-fail and are now covered by the #93/#94 regression tests.\n\n## Linked artifacts\n\n- Plan: [`specs/version-0-3-plan/tasks.md`](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-3-plan/tasks.md) — T-V03-003 (first slice)\n- State: [`specs/version-0-3-plan/workflow-state.md`](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-3-plan/workflow-state.md) — CLAR-V03-002 (resolved)\n- Safety net: PR #93 (spec-state regression tests), PR #94 (traceability regression tests)\n\n## Test plan\n\n- [x] TDD: red bar (skip-doc test fails) → implement → green bar (100 tests pass, 2 new)\n- [x] `npm run verify` → all 13 gates green; existing repo content has zero `skipped` artifacts so the new rule never fires today\n- [x] Behaviour preservation: every other diagnostic unchanged\n\n## Follow-ups\n\n- T-V03-003 slice 2 — examples folders must have `workflow-state.md`\n- T-V03-004 — every `TEST-*` references back to a `REQ-*` or `NFR-*`\n- T-V03-009 — record advisory `REQ → TEST` coverage check as v0.4 promotion candidate\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/95/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/95/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25066522316,
    "node_id": "CE_lADOSNUxQM8AAAABBBg41s8AAAAF1hTGzA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25066522316",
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
    "created_at": "2026-05-01T09:21:58Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/95",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/95/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/95/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/95/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/95",
      "id": 4363663574,
      "node_id": "PR_kwDOSNUxQM7XYcUC",
      "number": 95,
      "title": "feat(scripts): require Skips section to document skipped artifacts (T-V03-003)",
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
      "created_at": "2026-05-01T09:03:17Z",
      "updated_at": "2026-05-01T09:22:00Z",
      "closed_at": "2026-05-01T09:21:58Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/95",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/95",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/95.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/95.patch",
        "merged_at": "2026-05-01T09:21:58Z"
      },
      "body": "## Summary\n\n- New deterministic check: when workflow-state frontmatter marks an artifact as `skipped`, the `## Skips` section body must mention the artifact filename. Catches silently-dropped stages.\n- Resolves CLAR-V03-002 with the fail-vs-advisory split for v0.3 hardening.\n\n## Why\n\nFirst slice of **T-V03-003 — Harden artifact state validation**. Lands the smallest deterministic check now that the regression-test safety net (#93, #94) is in place. The skip-doc rule has near-zero false-positive risk in this repo (no existing skipped artifacts) so it ships as hard-fail.\n\n## CLAR-V03-002 resolution\n\nDefault = hard-fail; advisory only when format variability creates real false-positive risk. Concrete split for the new T-V03-003 / T-V03-004 checks:\n\n- **Hard-fail (v0.3 verify gate):**\n  - skipped artifact must appear under `## Skips` section *(this PR)*\n  - examples folders must have a `workflow-state.md` *(follow-up PR)*\n  - every `TEST-*` references back to a `REQ-*` or `NFR-*` *(follow-up PR)*\n- **Advisory (deferred to v0.4):**\n  - every `REQ-*` / `NFR-*` has at least one covering `TEST-*` — test-plan formats are not yet locked, so a deterministic coverage check would block legitimate PRs. T-V03-009 will record this as a v0.4 promotion candidate.\n\nAll previously-shipped checks remain hard-fail and are now covered by the #93/#94 regression tests.\n\n## Linked artifacts\n\n- Plan: [`specs/version-0-3-plan/tasks.md`](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-3-plan/tasks.md) — T-V03-003 (first slice)\n- State: [`specs/version-0-3-plan/workflow-state.md`](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-3-plan/workflow-state.md) — CLAR-V03-002 (resolved)\n- Safety net: PR #93 (spec-state regression tests), PR #94 (traceability regression tests)\n\n## Test plan\n\n- [x] TDD: red bar (skip-doc test fails) → implement → green bar (100 tests pass, 2 new)\n- [x] `npm run verify` → all 13 gates green; existing repo content has zero `skipped` artifacts so the new rule never fires today\n- [x] Behaviour preservation: every other diagnostic unchanged\n\n## Follow-ups\n\n- T-V03-003 slice 2 — examples folders must have `workflow-state.md`\n- T-V03-004 — every `TEST-*` references back to a `REQ-*` or `NFR-*`\n- T-V03-009 — record advisory `REQ → TEST` coverage check as v0.4 promotion candidate\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/95/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/95/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25066522293,
    "node_id": "ME_lADOSNUxQM8AAAABBBg41s8AAAAF1hTGtQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25066522293",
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
    "commit_id": "1b260be68d9bb40a5ae837fc92974388cdedbb6b",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/1b260be68d9bb40a5ae837fc92974388cdedbb6b",
    "created_at": "2026-05-01T09:21:58Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/95",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/95/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/95/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/95/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/95",
      "id": 4363663574,
      "node_id": "PR_kwDOSNUxQM7XYcUC",
      "number": 95,
      "title": "feat(scripts): require Skips section to document skipped artifacts (T-V03-003)",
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
      "created_at": "2026-05-01T09:03:17Z",
      "updated_at": "2026-05-01T09:22:00Z",
      "closed_at": "2026-05-01T09:21:58Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/95",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/95",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/95.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/95.patch",
        "merged_at": "2026-05-01T09:21:58Z"
      },
      "body": "## Summary\n\n- New deterministic check: when workflow-state frontmatter marks an artifact as `skipped`, the `## Skips` section body must mention the artifact filename. Catches silently-dropped stages.\n- Resolves CLAR-V03-002 with the fail-vs-advisory split for v0.3 hardening.\n\n## Why\n\nFirst slice of **T-V03-003 — Harden artifact state validation**. Lands the smallest deterministic check now that the regression-test safety net (#93, #94) is in place. The skip-doc rule has near-zero false-positive risk in this repo (no existing skipped artifacts) so it ships as hard-fail.\n\n## CLAR-V03-002 resolution\n\nDefault = hard-fail; advisory only when format variability creates real false-positive risk. Concrete split for the new T-V03-003 / T-V03-004 checks:\n\n- **Hard-fail (v0.3 verify gate):**\n  - skipped artifact must appear under `## Skips` section *(this PR)*\n  - examples folders must have a `workflow-state.md` *(follow-up PR)*\n  - every `TEST-*` references back to a `REQ-*` or `NFR-*` *(follow-up PR)*\n- **Advisory (deferred to v0.4):**\n  - every `REQ-*` / `NFR-*` has at least one covering `TEST-*` — test-plan formats are not yet locked, so a deterministic coverage check would block legitimate PRs. T-V03-009 will record this as a v0.4 promotion candidate.\n\nAll previously-shipped checks remain hard-fail and are now covered by the #93/#94 regression tests.\n\n## Linked artifacts\n\n- Plan: [`specs/version-0-3-plan/tasks.md`](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-3-plan/tasks.md) — T-V03-003 (first slice)\n- State: [`specs/version-0-3-plan/workflow-state.md`](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-3-plan/workflow-state.md) — CLAR-V03-002 (resolved)\n- Safety net: PR #93 (spec-state regression tests), PR #94 (traceability regression tests)\n\n## Test plan\n\n- [x] TDD: red bar (skip-doc test fails) → implement → green bar (100 tests pass, 2 new)\n- [x] `npm run verify` → all 13 gates green; existing repo content has zero `skipped` artifacts so the new rule never fires today\n- [x] Behaviour preservation: every other diagnostic unchanged\n\n## Follow-ups\n\n- T-V03-003 slice 2 — examples folders must have `workflow-state.md`\n- T-V03-004 — every `TEST-*` references back to a `REQ-*` or `NFR-*`\n- T-V03-009 — record advisory `REQ → TEST` coverage check as v0.4 promotion candidate\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/95/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/95/timeline",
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
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/95",
    "id": 3613508866,
    "node_id": "PR_kwDOSNUxQM7XYcUC",
    "html_url": "https://github.com/Luis85/agentic-workflow/pull/95",
    "diff_url": "https://github.com/Luis85/agentic-workflow/pull/95.diff",
    "patch_url": "https://github.com/Luis85/agentic-workflow/pull/95.patch",
    "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/95",
    "number": 95,
    "state": "closed",
    "locked": false,
    "title": "feat(scripts): require Skips section to document skipped artifacts (T-V03-003)",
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
    "body": "## Summary\n\n- New deterministic check: when workflow-state frontmatter marks an artifact as `skipped`, the `## Skips` section body must mention the artifact filename. Catches silently-dropped stages.\n- Resolves CLAR-V03-002 with the fail-vs-advisory split for v0.3 hardening.\n\n## Why\n\nFirst slice of **T-V03-003 — Harden artifact state validation**. Lands the smallest deterministic check now that the regression-test safety net (#93, #94) is in place. The skip-doc rule has near-zero false-positive risk in this repo (no existing skipped artifacts) so it ships as hard-fail.\n\n## CLAR-V03-002 resolution\n\nDefault = hard-fail; advisory only when format variability creates real false-positive risk. Concrete split for the new T-V03-003 / T-V03-004 checks:\n\n- **Hard-fail (v0.3 verify gate):**\n  - skipped artifact must appear under `## Skips` section *(this PR)*\n  - examples folders must have a `workflow-state.md` *(follow-up PR)*\n  - every `TEST-*` references back to a `REQ-*` or `NFR-*` *(follow-up PR)*\n- **Advisory (deferred to v0.4):**\n  - every `REQ-*` / `NFR-*` has at least one covering `TEST-*` — test-plan formats are not yet locked, so a deterministic coverage check would block legitimate PRs. T-V03-009 will record this as a v0.4 promotion candidate.\n\nAll previously-shipped checks remain hard-fail and are now covered by the #93/#94 regression tests.\n\n## Linked artifacts\n\n- Plan: [`specs/version-0-3-plan/tasks.md`](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-3-plan/tasks.md) — T-V03-003 (first slice)\n- State: [`specs/version-0-3-plan/workflow-state.md`](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-3-plan/workflow-state.md) — CLAR-V03-002 (resolved)\n- Safety net: PR #93 (spec-state regression tests), PR #94 (traceability regression tests)\n\n## Test plan\n\n- [x] TDD: red bar (skip-doc test fails) → implement → green bar (100 tests pass, 2 new)\n- [x] `npm run verify` → all 13 gates green; existing repo content has zero `skipped` artifacts so the new rule never fires today\n- [x] Behaviour preservation: every other diagnostic unchanged\n\n## Follow-ups\n\n- T-V03-003 slice 2 — examples folders must have `workflow-state.md`\n- T-V03-004 — every `TEST-*` references back to a `REQ-*` or `NFR-*`\n- T-V03-009 — record advisory `REQ → TEST` coverage check as v0.4 promotion candidate\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
    "created_at": "2026-05-01T09:03:17Z",
    "updated_at": "2026-05-01T09:22:00Z",
    "closed_at": "2026-05-01T09:21:58Z",
    "merged_at": "2026-05-01T09:21:58Z",
    "merge_commit_sha": "1b260be68d9bb40a5ae837fc92974388cdedbb6b",
    "assignees": [],
    "requested_reviewers": [],
    "requested_teams": [],
    "labels": [],
    "milestone": null,
    "draft": false,
    "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/95/commits",
    "review_comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/95/comments",
    "review_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/95/comments",
    "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/3780fa247b2f996397bd95b60f574f4ad93fa1c8",
    "head": {
      "label": "Luis85:feat/v03-skipped-stage-check",
      "ref": "feat/v03-skipped-stage-check",
      "sha": "3780fa247b2f996397bd95b60f574f4ad93fa1c8",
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
      "sha": "7b595ebe7854cc857958b8013bc2356fee083109",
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
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/95"
      },
      "html": {
        "href": "https://github.com/Luis85/agentic-workflow/pull/95"
      },
      "issue": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/95"
      },
      "comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/95/comments"
      },
      "review_comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/95/comments"
      },
      "review_comment": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}"
      },
      "commits": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/95/commits"
      },
      "statuses": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/3780fa247b2f996397bd95b60f574f4ad93fa1c8"
      }
    },
    "author_association": "OWNER",
    "auto_merge": null,
    "assignee": null,
    "active_lock_reason": null,
    "commits": 1,
    "changed_files": 3,
    "additions": 70,
    "deletions": 1
  },
  "comments": [],
  "events": [
    {
      "id": 25066522650,
      "node_id": "HRDE_lADOSNUxQM8AAAABBBg41s8AAAAF1hTIGg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25066522650",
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
      "created_at": "2026-05-01T09:22:00Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/95",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/95/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/95/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/95/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/95",
        "id": 4363663574,
        "node_id": "PR_kwDOSNUxQM7XYcUC",
        "number": 95,
        "title": "feat(scripts): require Skips section to document skipped artifacts (T-V03-003)",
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
        "created_at": "2026-05-01T09:03:17Z",
        "updated_at": "2026-05-01T09:22:00Z",
        "closed_at": "2026-05-01T09:21:58Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/95",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/95",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/95.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/95.patch",
          "merged_at": "2026-05-01T09:21:58Z"
        },
        "body": "## Summary\n\n- New deterministic check: when workflow-state frontmatter marks an artifact as `skipped`, the `## Skips` section body must mention the artifact filename. Catches silently-dropped stages.\n- Resolves CLAR-V03-002 with the fail-vs-advisory split for v0.3 hardening.\n\n## Why\n\nFirst slice of **T-V03-003 — Harden artifact state validation**. Lands the smallest deterministic check now that the regression-test safety net (#93, #94) is in place. The skip-doc rule has near-zero false-positive risk in this repo (no existing skipped artifacts) so it ships as hard-fail.\n\n## CLAR-V03-002 resolution\n\nDefault = hard-fail; advisory only when format variability creates real false-positive risk. Concrete split for the new T-V03-003 / T-V03-004 checks:\n\n- **Hard-fail (v0.3 verify gate):**\n  - skipped artifact must appear under `## Skips` section *(this PR)*\n  - examples folders must have a `workflow-state.md` *(follow-up PR)*\n  - every `TEST-*` references back to a `REQ-*` or `NFR-*` *(follow-up PR)*\n- **Advisory (deferred to v0.4):**\n  - every `REQ-*` / `NFR-*` has at least one covering `TEST-*` — test-plan formats are not yet locked, so a deterministic coverage check would block legitimate PRs. T-V03-009 will record this as a v0.4 promotion candidate.\n\nAll previously-shipped checks remain hard-fail and are now covered by the #93/#94 regression tests.\n\n## Linked artifacts\n\n- Plan: [`specs/version-0-3-plan/tasks.md`](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-3-plan/tasks.md) — T-V03-003 (first slice)\n- State: [`specs/version-0-3-plan/workflow-state.md`](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-3-plan/workflow-state.md) — CLAR-V03-002 (resolved)\n- Safety net: PR #93 (spec-state regression tests), PR #94 (traceability regression tests)\n\n## Test plan\n\n- [x] TDD: red bar (skip-doc test fails) → implement → green bar (100 tests pass, 2 new)\n- [x] `npm run verify` → all 13 gates green; existing repo content has zero `skipped` artifacts so the new rule never fires today\n- [x] Behaviour preservation: every other diagnostic unchanged\n\n## Follow-ups\n\n- T-V03-003 slice 2 — examples folders must have `workflow-state.md`\n- T-V03-004 — every `TEST-*` references back to a `REQ-*` or `NFR-*`\n- T-V03-009 — record advisory `REQ → TEST` coverage check as v0.4 promotion candidate\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/95/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/95/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25066522316,
      "node_id": "CE_lADOSNUxQM8AAAABBBg41s8AAAAF1hTGzA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25066522316",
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
      "created_at": "2026-05-01T09:21:58Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/95",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/95/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/95/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/95/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/95",
        "id": 4363663574,
        "node_id": "PR_kwDOSNUxQM7XYcUC",
        "number": 95,
        "title": "feat(scripts): require Skips section to document skipped artifacts (T-V03-003)",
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
        "created_at": "2026-05-01T09:03:17Z",
        "updated_at": "2026-05-01T09:22:00Z",
        "closed_at": "2026-05-01T09:21:58Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/95",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/95",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/95.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/95.patch",
          "merged_at": "2026-05-01T09:21:58Z"
        },
        "body": "## Summary\n\n- New deterministic check: when workflow-state frontmatter marks an artifact as `skipped`, the `## Skips` section body must mention the artifact filename. Catches silently-dropped stages.\n- Resolves CLAR-V03-002 with the fail-vs-advisory split for v0.3 hardening.\n\n## Why\n\nFirst slice of **T-V03-003 — Harden artifact state validation**. Lands the smallest deterministic check now that the regression-test safety net (#93, #94) is in place. The skip-doc rule has near-zero false-positive risk in this repo (no existing skipped artifacts) so it ships as hard-fail.\n\n## CLAR-V03-002 resolution\n\nDefault = hard-fail; advisory only when format variability creates real false-positive risk. Concrete split for the new T-V03-003 / T-V03-004 checks:\n\n- **Hard-fail (v0.3 verify gate):**\n  - skipped artifact must appear under `## Skips` section *(this PR)*\n  - examples folders must have a `workflow-state.md` *(follow-up PR)*\n  - every `TEST-*` references back to a `REQ-*` or `NFR-*` *(follow-up PR)*\n- **Advisory (deferred to v0.4):**\n  - every `REQ-*` / `NFR-*` has at least one covering `TEST-*` — test-plan formats are not yet locked, so a deterministic coverage check would block legitimate PRs. T-V03-009 will record this as a v0.4 promotion candidate.\n\nAll previously-shipped checks remain hard-fail and are now covered by the #93/#94 regression tests.\n\n## Linked artifacts\n\n- Plan: [`specs/version-0-3-plan/tasks.md`](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-3-plan/tasks.md) — T-V03-003 (first slice)\n- State: [`specs/version-0-3-plan/workflow-state.md`](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-3-plan/workflow-state.md) — CLAR-V03-002 (resolved)\n- Safety net: PR #93 (spec-state regression tests), PR #94 (traceability regression tests)\n\n## Test plan\n\n- [x] TDD: red bar (skip-doc test fails) → implement → green bar (100 tests pass, 2 new)\n- [x] `npm run verify` → all 13 gates green; existing repo content has zero `skipped` artifacts so the new rule never fires today\n- [x] Behaviour preservation: every other diagnostic unchanged\n\n## Follow-ups\n\n- T-V03-003 slice 2 — examples folders must have `workflow-state.md`\n- T-V03-004 — every `TEST-*` references back to a `REQ-*` or `NFR-*`\n- T-V03-009 — record advisory `REQ → TEST` coverage check as v0.4 promotion candidate\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/95/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/95/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25066522293,
      "node_id": "ME_lADOSNUxQM8AAAABBBg41s8AAAAF1hTGtQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25066522293",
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
      "commit_id": "1b260be68d9bb40a5ae837fc92974388cdedbb6b",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/1b260be68d9bb40a5ae837fc92974388cdedbb6b",
      "created_at": "2026-05-01T09:21:58Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/95",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/95/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/95/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/95/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/95",
        "id": 4363663574,
        "node_id": "PR_kwDOSNUxQM7XYcUC",
        "number": 95,
        "title": "feat(scripts): require Skips section to document skipped artifacts (T-V03-003)",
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
        "created_at": "2026-05-01T09:03:17Z",
        "updated_at": "2026-05-01T09:22:00Z",
        "closed_at": "2026-05-01T09:21:58Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/95",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/95",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/95.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/95.patch",
          "merged_at": "2026-05-01T09:21:58Z"
        },
        "body": "## Summary\n\n- New deterministic check: when workflow-state frontmatter marks an artifact as `skipped`, the `## Skips` section body must mention the artifact filename. Catches silently-dropped stages.\n- Resolves CLAR-V03-002 with the fail-vs-advisory split for v0.3 hardening.\n\n## Why\n\nFirst slice of **T-V03-003 — Harden artifact state validation**. Lands the smallest deterministic check now that the regression-test safety net (#93, #94) is in place. The skip-doc rule has near-zero false-positive risk in this repo (no existing skipped artifacts) so it ships as hard-fail.\n\n## CLAR-V03-002 resolution\n\nDefault = hard-fail; advisory only when format variability creates real false-positive risk. Concrete split for the new T-V03-003 / T-V03-004 checks:\n\n- **Hard-fail (v0.3 verify gate):**\n  - skipped artifact must appear under `## Skips` section *(this PR)*\n  - examples folders must have a `workflow-state.md` *(follow-up PR)*\n  - every `TEST-*` references back to a `REQ-*` or `NFR-*` *(follow-up PR)*\n- **Advisory (deferred to v0.4):**\n  - every `REQ-*` / `NFR-*` has at least one covering `TEST-*` — test-plan formats are not yet locked, so a deterministic coverage check would block legitimate PRs. T-V03-009 will record this as a v0.4 promotion candidate.\n\nAll previously-shipped checks remain hard-fail and are now covered by the #93/#94 regression tests.\n\n## Linked artifacts\n\n- Plan: [`specs/version-0-3-plan/tasks.md`](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-3-plan/tasks.md) — T-V03-003 (first slice)\n- State: [`specs/version-0-3-plan/workflow-state.md`](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-3-plan/workflow-state.md) — CLAR-V03-002 (resolved)\n- Safety net: PR #93 (spec-state regression tests), PR #94 (traceability regression tests)\n\n## Test plan\n\n- [x] TDD: red bar (skip-doc test fails) → implement → green bar (100 tests pass, 2 new)\n- [x] `npm run verify` → all 13 gates green; existing repo content has zero `skipped` artifacts so the new rule never fires today\n- [x] Behaviour preservation: every other diagnostic unchanged\n\n## Follow-ups\n\n- T-V03-003 slice 2 — examples folders must have `workflow-state.md`\n- T-V03-004 — every `TEST-*` references back to a `REQ-*` or `NFR-*`\n- T-V03-009 — record advisory `REQ → TEST` coverage check as v0.4 promotion candidate\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/95/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/95/timeline",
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
