---
number: 93
kind: pull-request
type: pull-request
type_locked: false
title: "test(scripts): add spec-state validator regression tests (T-V03-005a)"
aliases:
  - "test(scripts): add spec-state validator regression tests (T-V03-005a)"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/93
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-04-30T19:47:44Z
updated_at: 2026-04-30T20:28:59Z
closed_at: 2026-04-30T20:28:57Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-04-30T20:28:57Z
merge_commit_sha: d4603b649df3b41c647acdd6249b2bf304acb84a
base_ref: main
head_ref: feat/v03-validator-tests
review_count: 0
review_comments_count: 0
commit_count: 1
changed_files: 10
additions: 588
deletions: 204
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

# test(scripts): add spec-state validator regression tests (T-V03-005a)

Source: https://github.com/Luis85/agentic-workflow/pull/93

## Body

## Summary

- Extract pure validation logic from `scripts/check-spec-state.ts` into a new `scripts/lib/spec-state.ts` so it can be unit-tested without spawning the script. The script becomes a thin wrapper that injects `fs.existsSync` via an `artifactExists` callback.
- Add `tests/scripts/spec-state.test.ts` with 20 characterization tests covering every failure mode of the spec-state validator.
- Behaviour-preserving: same diagnostic strings, same exit code paths, verify gate stays green.

## Why

First slice of v0.3 issue **T-V03-005 — Validator regression tests**. Before hardening the validator (T-V03-003) we need a red-bar safety net so changes to the rules can be made under TDD instead of by hope. Mirrors the `scripts/lib/obsidian-assets.ts` + `tests/scripts/obsidian-assets.test.ts` pattern that already shipped in v0.2.

This PR is **T-V03-005a only** (spec-state). T-V03-005b (traceability) follows in a separate PR per the *branch per concern* memory rule.

## Coverage

The new tests assert one diagnostic per scenario:
- clean fixture passes
- missing frontmatter / required key / non-uppercase area
- unsupported `current_stage` / `status` / non-ISO `last_updated`
- `feature` vs folder-name mismatch
- artifact map: missing canonical entry, unknown name, unsupported status, complete-but-file-missing, retrospective skipped
- `status: active` without an open current-stage artifact
- `status: blocked` without a blocked artifact
- `status: done` with a non-complete artifact
- Stage progress table missing / row missing / drift between table and frontmatter
- missing required section
- `parseStageProgressTable` cell extraction

## Linked artifacts

- Plan: [`specs/version-0-3-plan/tasks.md`](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-3-plan/tasks.md) — T-V03-005a
- Existing pattern: [`scripts/lib/obsidian-assets.ts`](https://github.com/Luis85/agentic-workflow/blob/main/scripts/lib/obsidian-assets.ts), [`tests/scripts/obsidian-assets.test.ts`](https://github.com/Luis85/agentic-workflow/blob/main/tests/scripts/obsidian-assets.test.ts)

## Test plan

- [x] `npm run test:scripts` → 80 pass (60 existing + 20 new)
- [x] `npm run verify` → all 13 gates green
- [x] `scripts/check-spec-state.ts` still emits identical diagnostics on existing repo content
- [x] No production behaviour change — wrapper script delegates to lib

## Follow-ups

- T-V03-005b — same treatment for `scripts/check-traceability.ts` (next PR on its own branch)
- T-V03-003 — harden artifact-state validation (TDD on top of this safety net)
- T-V03-004 — harden traceability validation (after 005b)

🤖 Generated with [Claude Code](https://claude.com/claude-code)

## Comments
_No comments._

## Issue Events

```json
[
  {
    "id": 25051732800,
    "node_id": "HRDE_lADOSNUxQM8AAAABA-0EBc8AAAAF1TMbQA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25051732800",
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
    "created_at": "2026-04-30T20:28:59Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/93",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/93/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/93/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/93/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/93",
      "id": 4360832005,
      "node_id": "PR_kwDOSNUxQM7XPa0B",
      "number": 93,
      "title": "test(scripts): add spec-state validator regression tests (T-V03-005a)",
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
      "created_at": "2026-04-30T19:47:44Z",
      "updated_at": "2026-04-30T20:28:59Z",
      "closed_at": "2026-04-30T20:28:57Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/93",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/93",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/93.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/93.patch",
        "merged_at": "2026-04-30T20:28:57Z"
      },
      "body": "## Summary\n\n- Extract pure validation logic from `scripts/check-spec-state.ts` into a new `scripts/lib/spec-state.ts` so it can be unit-tested without spawning the script. The script becomes a thin wrapper that injects `fs.existsSync` via an `artifactExists` callback.\n- Add `tests/scripts/spec-state.test.ts` with 20 characterization tests covering every failure mode of the spec-state validator.\n- Behaviour-preserving: same diagnostic strings, same exit code paths, verify gate stays green.\n\n## Why\n\nFirst slice of v0.3 issue **T-V03-005 — Validator regression tests**. Before hardening the validator (T-V03-003) we need a red-bar safety net so changes to the rules can be made under TDD instead of by hope. Mirrors the `scripts/lib/obsidian-assets.ts` + `tests/scripts/obsidian-assets.test.ts` pattern that already shipped in v0.2.\n\nThis PR is **T-V03-005a only** (spec-state). T-V03-005b (traceability) follows in a separate PR per the *branch per concern* memory rule.\n\n## Coverage\n\nThe new tests assert one diagnostic per scenario:\n- clean fixture passes\n- missing frontmatter / required key / non-uppercase area\n- unsupported `current_stage` / `status` / non-ISO `last_updated`\n- `feature` vs folder-name mismatch\n- artifact map: missing canonical entry, unknown name, unsupported status, complete-but-file-missing, retrospective skipped\n- `status: active` without an open current-stage artifact\n- `status: blocked` without a blocked artifact\n- `status: done` with a non-complete artifact\n- Stage progress table missing / row missing / drift between table and frontmatter\n- missing required section\n- `parseStageProgressTable` cell extraction\n\n## Linked artifacts\n\n- Plan: [`specs/version-0-3-plan/tasks.md`](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-3-plan/tasks.md) — T-V03-005a\n- Existing pattern: [`scripts/lib/obsidian-assets.ts`](https://github.com/Luis85/agentic-workflow/blob/main/scripts/lib/obsidian-assets.ts), [`tests/scripts/obsidian-assets.test.ts`](https://github.com/Luis85/agentic-workflow/blob/main/tests/scripts/obsidian-assets.test.ts)\n\n## Test plan\n\n- [x] `npm run test:scripts` → 80 pass (60 existing + 20 new)\n- [x] `npm run verify` → all 13 gates green\n- [x] `scripts/check-spec-state.ts` still emits identical diagnostics on existing repo content\n- [x] No production behaviour change — wrapper script delegates to lib\n\n## Follow-ups\n\n- T-V03-005b — same treatment for `scripts/check-traceability.ts` (next PR on its own branch)\n- T-V03-003 — harden artifact-state validation (TDD on top of this safety net)\n- T-V03-004 — harden traceability validation (after 005b)\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/93/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/93/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25051731964,
    "node_id": "CE_lADOSNUxQM8AAAABA-0EBc8AAAAF1TMX_A",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25051731964",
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
    "created_at": "2026-04-30T20:28:57Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/93",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/93/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/93/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/93/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/93",
      "id": 4360832005,
      "node_id": "PR_kwDOSNUxQM7XPa0B",
      "number": 93,
      "title": "test(scripts): add spec-state validator regression tests (T-V03-005a)",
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
      "created_at": "2026-04-30T19:47:44Z",
      "updated_at": "2026-04-30T20:28:59Z",
      "closed_at": "2026-04-30T20:28:57Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/93",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/93",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/93.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/93.patch",
        "merged_at": "2026-04-30T20:28:57Z"
      },
      "body": "## Summary\n\n- Extract pure validation logic from `scripts/check-spec-state.ts` into a new `scripts/lib/spec-state.ts` so it can be unit-tested without spawning the script. The script becomes a thin wrapper that injects `fs.existsSync` via an `artifactExists` callback.\n- Add `tests/scripts/spec-state.test.ts` with 20 characterization tests covering every failure mode of the spec-state validator.\n- Behaviour-preserving: same diagnostic strings, same exit code paths, verify gate stays green.\n\n## Why\n\nFirst slice of v0.3 issue **T-V03-005 — Validator regression tests**. Before hardening the validator (T-V03-003) we need a red-bar safety net so changes to the rules can be made under TDD instead of by hope. Mirrors the `scripts/lib/obsidian-assets.ts` + `tests/scripts/obsidian-assets.test.ts` pattern that already shipped in v0.2.\n\nThis PR is **T-V03-005a only** (spec-state). T-V03-005b (traceability) follows in a separate PR per the *branch per concern* memory rule.\n\n## Coverage\n\nThe new tests assert one diagnostic per scenario:\n- clean fixture passes\n- missing frontmatter / required key / non-uppercase area\n- unsupported `current_stage` / `status` / non-ISO `last_updated`\n- `feature` vs folder-name mismatch\n- artifact map: missing canonical entry, unknown name, unsupported status, complete-but-file-missing, retrospective skipped\n- `status: active` without an open current-stage artifact\n- `status: blocked` without a blocked artifact\n- `status: done` with a non-complete artifact\n- Stage progress table missing / row missing / drift between table and frontmatter\n- missing required section\n- `parseStageProgressTable` cell extraction\n\n## Linked artifacts\n\n- Plan: [`specs/version-0-3-plan/tasks.md`](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-3-plan/tasks.md) — T-V03-005a\n- Existing pattern: [`scripts/lib/obsidian-assets.ts`](https://github.com/Luis85/agentic-workflow/blob/main/scripts/lib/obsidian-assets.ts), [`tests/scripts/obsidian-assets.test.ts`](https://github.com/Luis85/agentic-workflow/blob/main/tests/scripts/obsidian-assets.test.ts)\n\n## Test plan\n\n- [x] `npm run test:scripts` → 80 pass (60 existing + 20 new)\n- [x] `npm run verify` → all 13 gates green\n- [x] `scripts/check-spec-state.ts` still emits identical diagnostics on existing repo content\n- [x] No production behaviour change — wrapper script delegates to lib\n\n## Follow-ups\n\n- T-V03-005b — same treatment for `scripts/check-traceability.ts` (next PR on its own branch)\n- T-V03-003 — harden artifact-state validation (TDD on top of this safety net)\n- T-V03-004 — harden traceability validation (after 005b)\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/93/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/93/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25051731921,
    "node_id": "ME_lADOSNUxQM8AAAABA-0EBc8AAAAF1TMX0Q",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25051731921",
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
    "commit_id": "d4603b649df3b41c647acdd6249b2bf304acb84a",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/d4603b649df3b41c647acdd6249b2bf304acb84a",
    "created_at": "2026-04-30T20:28:57Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/93",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/93/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/93/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/93/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/93",
      "id": 4360832005,
      "node_id": "PR_kwDOSNUxQM7XPa0B",
      "number": 93,
      "title": "test(scripts): add spec-state validator regression tests (T-V03-005a)",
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
      "created_at": "2026-04-30T19:47:44Z",
      "updated_at": "2026-04-30T20:28:59Z",
      "closed_at": "2026-04-30T20:28:57Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/93",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/93",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/93.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/93.patch",
        "merged_at": "2026-04-30T20:28:57Z"
      },
      "body": "## Summary\n\n- Extract pure validation logic from `scripts/check-spec-state.ts` into a new `scripts/lib/spec-state.ts` so it can be unit-tested without spawning the script. The script becomes a thin wrapper that injects `fs.existsSync` via an `artifactExists` callback.\n- Add `tests/scripts/spec-state.test.ts` with 20 characterization tests covering every failure mode of the spec-state validator.\n- Behaviour-preserving: same diagnostic strings, same exit code paths, verify gate stays green.\n\n## Why\n\nFirst slice of v0.3 issue **T-V03-005 — Validator regression tests**. Before hardening the validator (T-V03-003) we need a red-bar safety net so changes to the rules can be made under TDD instead of by hope. Mirrors the `scripts/lib/obsidian-assets.ts` + `tests/scripts/obsidian-assets.test.ts` pattern that already shipped in v0.2.\n\nThis PR is **T-V03-005a only** (spec-state). T-V03-005b (traceability) follows in a separate PR per the *branch per concern* memory rule.\n\n## Coverage\n\nThe new tests assert one diagnostic per scenario:\n- clean fixture passes\n- missing frontmatter / required key / non-uppercase area\n- unsupported `current_stage` / `status` / non-ISO `last_updated`\n- `feature` vs folder-name mismatch\n- artifact map: missing canonical entry, unknown name, unsupported status, complete-but-file-missing, retrospective skipped\n- `status: active` without an open current-stage artifact\n- `status: blocked` without a blocked artifact\n- `status: done` with a non-complete artifact\n- Stage progress table missing / row missing / drift between table and frontmatter\n- missing required section\n- `parseStageProgressTable` cell extraction\n\n## Linked artifacts\n\n- Plan: [`specs/version-0-3-plan/tasks.md`](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-3-plan/tasks.md) — T-V03-005a\n- Existing pattern: [`scripts/lib/obsidian-assets.ts`](https://github.com/Luis85/agentic-workflow/blob/main/scripts/lib/obsidian-assets.ts), [`tests/scripts/obsidian-assets.test.ts`](https://github.com/Luis85/agentic-workflow/blob/main/tests/scripts/obsidian-assets.test.ts)\n\n## Test plan\n\n- [x] `npm run test:scripts` → 80 pass (60 existing + 20 new)\n- [x] `npm run verify` → all 13 gates green\n- [x] `scripts/check-spec-state.ts` still emits identical diagnostics on existing repo content\n- [x] No production behaviour change — wrapper script delegates to lib\n\n## Follow-ups\n\n- T-V03-005b — same treatment for `scripts/check-traceability.ts` (next PR on its own branch)\n- T-V03-003 — harden artifact-state validation (TDD on top of this safety net)\n- T-V03-004 — harden traceability validation (after 005b)\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/93/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/93/timeline",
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
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/93",
    "id": 3611143425,
    "node_id": "PR_kwDOSNUxQM7XPa0B",
    "html_url": "https://github.com/Luis85/agentic-workflow/pull/93",
    "diff_url": "https://github.com/Luis85/agentic-workflow/pull/93.diff",
    "patch_url": "https://github.com/Luis85/agentic-workflow/pull/93.patch",
    "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/93",
    "number": 93,
    "state": "closed",
    "locked": false,
    "title": "test(scripts): add spec-state validator regression tests (T-V03-005a)",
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
    "body": "## Summary\n\n- Extract pure validation logic from `scripts/check-spec-state.ts` into a new `scripts/lib/spec-state.ts` so it can be unit-tested without spawning the script. The script becomes a thin wrapper that injects `fs.existsSync` via an `artifactExists` callback.\n- Add `tests/scripts/spec-state.test.ts` with 20 characterization tests covering every failure mode of the spec-state validator.\n- Behaviour-preserving: same diagnostic strings, same exit code paths, verify gate stays green.\n\n## Why\n\nFirst slice of v0.3 issue **T-V03-005 — Validator regression tests**. Before hardening the validator (T-V03-003) we need a red-bar safety net so changes to the rules can be made under TDD instead of by hope. Mirrors the `scripts/lib/obsidian-assets.ts` + `tests/scripts/obsidian-assets.test.ts` pattern that already shipped in v0.2.\n\nThis PR is **T-V03-005a only** (spec-state). T-V03-005b (traceability) follows in a separate PR per the *branch per concern* memory rule.\n\n## Coverage\n\nThe new tests assert one diagnostic per scenario:\n- clean fixture passes\n- missing frontmatter / required key / non-uppercase area\n- unsupported `current_stage` / `status` / non-ISO `last_updated`\n- `feature` vs folder-name mismatch\n- artifact map: missing canonical entry, unknown name, unsupported status, complete-but-file-missing, retrospective skipped\n- `status: active` without an open current-stage artifact\n- `status: blocked` without a blocked artifact\n- `status: done` with a non-complete artifact\n- Stage progress table missing / row missing / drift between table and frontmatter\n- missing required section\n- `parseStageProgressTable` cell extraction\n\n## Linked artifacts\n\n- Plan: [`specs/version-0-3-plan/tasks.md`](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-3-plan/tasks.md) — T-V03-005a\n- Existing pattern: [`scripts/lib/obsidian-assets.ts`](https://github.com/Luis85/agentic-workflow/blob/main/scripts/lib/obsidian-assets.ts), [`tests/scripts/obsidian-assets.test.ts`](https://github.com/Luis85/agentic-workflow/blob/main/tests/scripts/obsidian-assets.test.ts)\n\n## Test plan\n\n- [x] `npm run test:scripts` → 80 pass (60 existing + 20 new)\n- [x] `npm run verify` → all 13 gates green\n- [x] `scripts/check-spec-state.ts` still emits identical diagnostics on existing repo content\n- [x] No production behaviour change — wrapper script delegates to lib\n\n## Follow-ups\n\n- T-V03-005b — same treatment for `scripts/check-traceability.ts` (next PR on its own branch)\n- T-V03-003 — harden artifact-state validation (TDD on top of this safety net)\n- T-V03-004 — harden traceability validation (after 005b)\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
    "created_at": "2026-04-30T19:47:44Z",
    "updated_at": "2026-04-30T20:28:59Z",
    "closed_at": "2026-04-30T20:28:57Z",
    "merged_at": "2026-04-30T20:28:57Z",
    "merge_commit_sha": "d4603b649df3b41c647acdd6249b2bf304acb84a",
    "assignees": [],
    "requested_reviewers": [],
    "requested_teams": [],
    "labels": [],
    "milestone": null,
    "draft": false,
    "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/93/commits",
    "review_comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/93/comments",
    "review_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/93/comments",
    "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/59dd40bcd9f89ce82ed07472eaf29430bb64e7bf",
    "head": {
      "label": "Luis85:feat/v03-validator-tests",
      "ref": "feat/v03-validator-tests",
      "sha": "59dd40bcd9f89ce82ed07472eaf29430bb64e7bf",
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
      "sha": "447c6d4a03d3d4e415cadf40efcf8c3fa9a45af6",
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
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/93"
      },
      "html": {
        "href": "https://github.com/Luis85/agentic-workflow/pull/93"
      },
      "issue": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/93"
      },
      "comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/93/comments"
      },
      "review_comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/93/comments"
      },
      "review_comment": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}"
      },
      "commits": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/93/commits"
      },
      "statuses": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/59dd40bcd9f89ce82ed07472eaf29430bb64e7bf"
      }
    },
    "author_association": "OWNER",
    "auto_merge": null,
    "assignee": null,
    "active_lock_reason": null,
    "commits": 1,
    "changed_files": 10,
    "additions": 588,
    "deletions": 204
  },
  "comments": [],
  "events": [
    {
      "id": 25051732800,
      "node_id": "HRDE_lADOSNUxQM8AAAABA-0EBc8AAAAF1TMbQA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25051732800",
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
      "created_at": "2026-04-30T20:28:59Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/93",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/93/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/93/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/93/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/93",
        "id": 4360832005,
        "node_id": "PR_kwDOSNUxQM7XPa0B",
        "number": 93,
        "title": "test(scripts): add spec-state validator regression tests (T-V03-005a)",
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
        "created_at": "2026-04-30T19:47:44Z",
        "updated_at": "2026-04-30T20:28:59Z",
        "closed_at": "2026-04-30T20:28:57Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/93",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/93",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/93.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/93.patch",
          "merged_at": "2026-04-30T20:28:57Z"
        },
        "body": "## Summary\n\n- Extract pure validation logic from `scripts/check-spec-state.ts` into a new `scripts/lib/spec-state.ts` so it can be unit-tested without spawning the script. The script becomes a thin wrapper that injects `fs.existsSync` via an `artifactExists` callback.\n- Add `tests/scripts/spec-state.test.ts` with 20 characterization tests covering every failure mode of the spec-state validator.\n- Behaviour-preserving: same diagnostic strings, same exit code paths, verify gate stays green.\n\n## Why\n\nFirst slice of v0.3 issue **T-V03-005 — Validator regression tests**. Before hardening the validator (T-V03-003) we need a red-bar safety net so changes to the rules can be made under TDD instead of by hope. Mirrors the `scripts/lib/obsidian-assets.ts` + `tests/scripts/obsidian-assets.test.ts` pattern that already shipped in v0.2.\n\nThis PR is **T-V03-005a only** (spec-state). T-V03-005b (traceability) follows in a separate PR per the *branch per concern* memory rule.\n\n## Coverage\n\nThe new tests assert one diagnostic per scenario:\n- clean fixture passes\n- missing frontmatter / required key / non-uppercase area\n- unsupported `current_stage` / `status` / non-ISO `last_updated`\n- `feature` vs folder-name mismatch\n- artifact map: missing canonical entry, unknown name, unsupported status, complete-but-file-missing, retrospective skipped\n- `status: active` without an open current-stage artifact\n- `status: blocked` without a blocked artifact\n- `status: done` with a non-complete artifact\n- Stage progress table missing / row missing / drift between table and frontmatter\n- missing required section\n- `parseStageProgressTable` cell extraction\n\n## Linked artifacts\n\n- Plan: [`specs/version-0-3-plan/tasks.md`](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-3-plan/tasks.md) — T-V03-005a\n- Existing pattern: [`scripts/lib/obsidian-assets.ts`](https://github.com/Luis85/agentic-workflow/blob/main/scripts/lib/obsidian-assets.ts), [`tests/scripts/obsidian-assets.test.ts`](https://github.com/Luis85/agentic-workflow/blob/main/tests/scripts/obsidian-assets.test.ts)\n\n## Test plan\n\n- [x] `npm run test:scripts` → 80 pass (60 existing + 20 new)\n- [x] `npm run verify` → all 13 gates green\n- [x] `scripts/check-spec-state.ts` still emits identical diagnostics on existing repo content\n- [x] No production behaviour change — wrapper script delegates to lib\n\n## Follow-ups\n\n- T-V03-005b — same treatment for `scripts/check-traceability.ts` (next PR on its own branch)\n- T-V03-003 — harden artifact-state validation (TDD on top of this safety net)\n- T-V03-004 — harden traceability validation (after 005b)\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/93/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/93/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25051731964,
      "node_id": "CE_lADOSNUxQM8AAAABA-0EBc8AAAAF1TMX_A",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25051731964",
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
      "created_at": "2026-04-30T20:28:57Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/93",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/93/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/93/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/93/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/93",
        "id": 4360832005,
        "node_id": "PR_kwDOSNUxQM7XPa0B",
        "number": 93,
        "title": "test(scripts): add spec-state validator regression tests (T-V03-005a)",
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
        "created_at": "2026-04-30T19:47:44Z",
        "updated_at": "2026-04-30T20:28:59Z",
        "closed_at": "2026-04-30T20:28:57Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/93",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/93",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/93.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/93.patch",
          "merged_at": "2026-04-30T20:28:57Z"
        },
        "body": "## Summary\n\n- Extract pure validation logic from `scripts/check-spec-state.ts` into a new `scripts/lib/spec-state.ts` so it can be unit-tested without spawning the script. The script becomes a thin wrapper that injects `fs.existsSync` via an `artifactExists` callback.\n- Add `tests/scripts/spec-state.test.ts` with 20 characterization tests covering every failure mode of the spec-state validator.\n- Behaviour-preserving: same diagnostic strings, same exit code paths, verify gate stays green.\n\n## Why\n\nFirst slice of v0.3 issue **T-V03-005 — Validator regression tests**. Before hardening the validator (T-V03-003) we need a red-bar safety net so changes to the rules can be made under TDD instead of by hope. Mirrors the `scripts/lib/obsidian-assets.ts` + `tests/scripts/obsidian-assets.test.ts` pattern that already shipped in v0.2.\n\nThis PR is **T-V03-005a only** (spec-state). T-V03-005b (traceability) follows in a separate PR per the *branch per concern* memory rule.\n\n## Coverage\n\nThe new tests assert one diagnostic per scenario:\n- clean fixture passes\n- missing frontmatter / required key / non-uppercase area\n- unsupported `current_stage` / `status` / non-ISO `last_updated`\n- `feature` vs folder-name mismatch\n- artifact map: missing canonical entry, unknown name, unsupported status, complete-but-file-missing, retrospective skipped\n- `status: active` without an open current-stage artifact\n- `status: blocked` without a blocked artifact\n- `status: done` with a non-complete artifact\n- Stage progress table missing / row missing / drift between table and frontmatter\n- missing required section\n- `parseStageProgressTable` cell extraction\n\n## Linked artifacts\n\n- Plan: [`specs/version-0-3-plan/tasks.md`](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-3-plan/tasks.md) — T-V03-005a\n- Existing pattern: [`scripts/lib/obsidian-assets.ts`](https://github.com/Luis85/agentic-workflow/blob/main/scripts/lib/obsidian-assets.ts), [`tests/scripts/obsidian-assets.test.ts`](https://github.com/Luis85/agentic-workflow/blob/main/tests/scripts/obsidian-assets.test.ts)\n\n## Test plan\n\n- [x] `npm run test:scripts` → 80 pass (60 existing + 20 new)\n- [x] `npm run verify` → all 13 gates green\n- [x] `scripts/check-spec-state.ts` still emits identical diagnostics on existing repo content\n- [x] No production behaviour change — wrapper script delegates to lib\n\n## Follow-ups\n\n- T-V03-005b — same treatment for `scripts/check-traceability.ts` (next PR on its own branch)\n- T-V03-003 — harden artifact-state validation (TDD on top of this safety net)\n- T-V03-004 — harden traceability validation (after 005b)\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/93/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/93/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25051731921,
      "node_id": "ME_lADOSNUxQM8AAAABA-0EBc8AAAAF1TMX0Q",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25051731921",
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
      "commit_id": "d4603b649df3b41c647acdd6249b2bf304acb84a",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/d4603b649df3b41c647acdd6249b2bf304acb84a",
      "created_at": "2026-04-30T20:28:57Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/93",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/93/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/93/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/93/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/93",
        "id": 4360832005,
        "node_id": "PR_kwDOSNUxQM7XPa0B",
        "number": 93,
        "title": "test(scripts): add spec-state validator regression tests (T-V03-005a)",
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
        "created_at": "2026-04-30T19:47:44Z",
        "updated_at": "2026-04-30T20:28:59Z",
        "closed_at": "2026-04-30T20:28:57Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/93",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/93",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/93.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/93.patch",
          "merged_at": "2026-04-30T20:28:57Z"
        },
        "body": "## Summary\n\n- Extract pure validation logic from `scripts/check-spec-state.ts` into a new `scripts/lib/spec-state.ts` so it can be unit-tested without spawning the script. The script becomes a thin wrapper that injects `fs.existsSync` via an `artifactExists` callback.\n- Add `tests/scripts/spec-state.test.ts` with 20 characterization tests covering every failure mode of the spec-state validator.\n- Behaviour-preserving: same diagnostic strings, same exit code paths, verify gate stays green.\n\n## Why\n\nFirst slice of v0.3 issue **T-V03-005 — Validator regression tests**. Before hardening the validator (T-V03-003) we need a red-bar safety net so changes to the rules can be made under TDD instead of by hope. Mirrors the `scripts/lib/obsidian-assets.ts` + `tests/scripts/obsidian-assets.test.ts` pattern that already shipped in v0.2.\n\nThis PR is **T-V03-005a only** (spec-state). T-V03-005b (traceability) follows in a separate PR per the *branch per concern* memory rule.\n\n## Coverage\n\nThe new tests assert one diagnostic per scenario:\n- clean fixture passes\n- missing frontmatter / required key / non-uppercase area\n- unsupported `current_stage` / `status` / non-ISO `last_updated`\n- `feature` vs folder-name mismatch\n- artifact map: missing canonical entry, unknown name, unsupported status, complete-but-file-missing, retrospective skipped\n- `status: active` without an open current-stage artifact\n- `status: blocked` without a blocked artifact\n- `status: done` with a non-complete artifact\n- Stage progress table missing / row missing / drift between table and frontmatter\n- missing required section\n- `parseStageProgressTable` cell extraction\n\n## Linked artifacts\n\n- Plan: [`specs/version-0-3-plan/tasks.md`](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-3-plan/tasks.md) — T-V03-005a\n- Existing pattern: [`scripts/lib/obsidian-assets.ts`](https://github.com/Luis85/agentic-workflow/blob/main/scripts/lib/obsidian-assets.ts), [`tests/scripts/obsidian-assets.test.ts`](https://github.com/Luis85/agentic-workflow/blob/main/tests/scripts/obsidian-assets.test.ts)\n\n## Test plan\n\n- [x] `npm run test:scripts` → 80 pass (60 existing + 20 new)\n- [x] `npm run verify` → all 13 gates green\n- [x] `scripts/check-spec-state.ts` still emits identical diagnostics on existing repo content\n- [x] No production behaviour change — wrapper script delegates to lib\n\n## Follow-ups\n\n- T-V03-005b — same treatment for `scripts/check-traceability.ts` (next PR on its own branch)\n- T-V03-003 — harden artifact-state validation (TDD on top of this safety net)\n- T-V03-004 — harden traceability validation (after 005b)\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/93/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/93/timeline",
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
