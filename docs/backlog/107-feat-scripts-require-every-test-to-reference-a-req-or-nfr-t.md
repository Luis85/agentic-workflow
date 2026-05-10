---
number: 107
kind: pull-request
type: pull-request
type_locked: false
title: "feat(scripts): require every TEST-* to reference a REQ or NFR (T-V03-003 slice 3)"
aliases:
  - "feat(scripts): require every TEST-* to reference a REQ or NFR (T-V03-003 slice 3)"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/107
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-01T09:39:13Z
updated_at: 2026-05-01T09:50:18Z
closed_at: 2026-05-01T09:50:16Z
comments_count: 0
events_count: 4
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-01T09:50:16Z
merge_commit_sha: fc386689988c505e50168684df3717412431e303
base_ref: main
head_ref: feat/v03-test-trace-coverage
review_count: 2
review_comments_count: 2
commit_count: 2
changed_files: 3
additions: 251
deletions: 14
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

# feat(scripts): require every TEST-* to reference a REQ or NFR (T-V03-003 slice 3)

Source: https://github.com/Luis85/agentic-workflow/pull/107

## Body

## Summary

- Adds the third v0.3 hard-fail check from CLAR-V03-002: every `TEST-*` defined in the registry — heading section or table row — must reference at least one `REQ-*`/`NFR-*` in its definition source.
- New `validateTestCoverage` helper in `scripts/lib/traceability.ts`. Heading sections contribute their body; table rows in spec.md / test-plan.md / test-report.md contribute the row line. A TEST is covered when either source contains a REQ/NFR ID.
- Fixes 14 pre-existing trace gaps in `examples/cli-todo/spec.md` where TEST rows referenced only SPEC/EC/ADR anchors. Each row now names the REQ/NFR it exercises so the worked example matches the discipline the new check enforces.
- Third and final hard-fail slice of T-V03-003 (slice 1 = #95 Skips section, slice 2 = #101 examples coverage).

## Trace

- Refs: `specs/version-0-3-plan/tasks.md` (T-V03-003), `specs/version-0-3-plan/workflow-state.md` (CLAR-V03-002)

## Test plan

- [x] `npx tsx --test tests/scripts/traceability.test.ts` (22 pass; 4 new TEST-coverage tests)
- [x] `npm run verify` green locally (initially flagged the 14 cli-todo gaps; now resolved)
- [x] Manual: temporarily removed REQ-CLI-001 from TEST-CLI-001's row → traceability check fails with `examples/cli-todo/spec.md TEST-CLI-001 has no covering REQ or NFR reference`; restored.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

## Comments
_No comments._

## Issue Events

```json
[
  {
    "id": 25067051582,
    "node_id": "HRDE_lADOSNUxQM8AAAABBBoskc8AAAAF1hzaPg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25067051582",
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
    "created_at": "2026-05-01T09:50:18Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/107",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/107/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/107/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/107/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/107",
      "id": 4363791505,
      "node_id": "PR_kwDOSNUxQM7XY2R8",
      "number": 107,
      "title": "feat(scripts): require every TEST-* to reference a REQ or NFR (T-V03-003 slice 3)",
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
      "created_at": "2026-05-01T09:39:13Z",
      "updated_at": "2026-05-01T09:50:18Z",
      "closed_at": "2026-05-01T09:50:16Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/107",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/107",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/107.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/107.patch",
        "merged_at": "2026-05-01T09:50:16Z"
      },
      "body": "## Summary\n\n- Adds the third v0.3 hard-fail check from CLAR-V03-002: every `TEST-*` defined in the registry — heading section or table row — must reference at least one `REQ-*`/`NFR-*` in its definition source.\n- New `validateTestCoverage` helper in `scripts/lib/traceability.ts`. Heading sections contribute their body; table rows in spec.md / test-plan.md / test-report.md contribute the row line. A TEST is covered when either source contains a REQ/NFR ID.\n- Fixes 14 pre-existing trace gaps in `examples/cli-todo/spec.md` where TEST rows referenced only SPEC/EC/ADR anchors. Each row now names the REQ/NFR it exercises so the worked example matches the discipline the new check enforces.\n- Third and final hard-fail slice of T-V03-003 (slice 1 = #95 Skips section, slice 2 = #101 examples coverage).\n\n## Trace\n\n- Refs: `specs/version-0-3-plan/tasks.md` (T-V03-003), `specs/version-0-3-plan/workflow-state.md` (CLAR-V03-002)\n\n## Test plan\n\n- [x] `npx tsx --test tests/scripts/traceability.test.ts` (22 pass; 4 new TEST-coverage tests)\n- [x] `npm run verify` green locally (initially flagged the 14 cli-todo gaps; now resolved)\n- [x] Manual: temporarily removed REQ-CLI-001 from TEST-CLI-001's row → traceability check fails with `examples/cli-todo/spec.md TEST-CLI-001 has no covering REQ or NFR reference`; restored.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/107/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/107/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25067051037,
    "node_id": "CE_lADOSNUxQM8AAAABBBoskc8AAAAF1hzYHQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25067051037",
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
    "created_at": "2026-05-01T09:50:16Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/107",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/107/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/107/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/107/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/107",
      "id": 4363791505,
      "node_id": "PR_kwDOSNUxQM7XY2R8",
      "number": 107,
      "title": "feat(scripts): require every TEST-* to reference a REQ or NFR (T-V03-003 slice 3)",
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
      "created_at": "2026-05-01T09:39:13Z",
      "updated_at": "2026-05-01T09:50:18Z",
      "closed_at": "2026-05-01T09:50:16Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/107",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/107",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/107.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/107.patch",
        "merged_at": "2026-05-01T09:50:16Z"
      },
      "body": "## Summary\n\n- Adds the third v0.3 hard-fail check from CLAR-V03-002: every `TEST-*` defined in the registry — heading section or table row — must reference at least one `REQ-*`/`NFR-*` in its definition source.\n- New `validateTestCoverage` helper in `scripts/lib/traceability.ts`. Heading sections contribute their body; table rows in spec.md / test-plan.md / test-report.md contribute the row line. A TEST is covered when either source contains a REQ/NFR ID.\n- Fixes 14 pre-existing trace gaps in `examples/cli-todo/spec.md` where TEST rows referenced only SPEC/EC/ADR anchors. Each row now names the REQ/NFR it exercises so the worked example matches the discipline the new check enforces.\n- Third and final hard-fail slice of T-V03-003 (slice 1 = #95 Skips section, slice 2 = #101 examples coverage).\n\n## Trace\n\n- Refs: `specs/version-0-3-plan/tasks.md` (T-V03-003), `specs/version-0-3-plan/workflow-state.md` (CLAR-V03-002)\n\n## Test plan\n\n- [x] `npx tsx --test tests/scripts/traceability.test.ts` (22 pass; 4 new TEST-coverage tests)\n- [x] `npm run verify` green locally (initially flagged the 14 cli-todo gaps; now resolved)\n- [x] Manual: temporarily removed REQ-CLI-001 from TEST-CLI-001's row → traceability check fails with `examples/cli-todo/spec.md TEST-CLI-001 has no covering REQ or NFR reference`; restored.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/107/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/107/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25067051019,
    "node_id": "ME_lADOSNUxQM8AAAABBBoskc8AAAAF1hzYCw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25067051019",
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
    "commit_id": "fc386689988c505e50168684df3717412431e303",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/fc386689988c505e50168684df3717412431e303",
    "created_at": "2026-05-01T09:50:16Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/107",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/107/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/107/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/107/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/107",
      "id": 4363791505,
      "node_id": "PR_kwDOSNUxQM7XY2R8",
      "number": 107,
      "title": "feat(scripts): require every TEST-* to reference a REQ or NFR (T-V03-003 slice 3)",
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
      "created_at": "2026-05-01T09:39:13Z",
      "updated_at": "2026-05-01T09:50:18Z",
      "closed_at": "2026-05-01T09:50:16Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/107",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/107",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/107.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/107.patch",
        "merged_at": "2026-05-01T09:50:16Z"
      },
      "body": "## Summary\n\n- Adds the third v0.3 hard-fail check from CLAR-V03-002: every `TEST-*` defined in the registry — heading section or table row — must reference at least one `REQ-*`/`NFR-*` in its definition source.\n- New `validateTestCoverage` helper in `scripts/lib/traceability.ts`. Heading sections contribute their body; table rows in spec.md / test-plan.md / test-report.md contribute the row line. A TEST is covered when either source contains a REQ/NFR ID.\n- Fixes 14 pre-existing trace gaps in `examples/cli-todo/spec.md` where TEST rows referenced only SPEC/EC/ADR anchors. Each row now names the REQ/NFR it exercises so the worked example matches the discipline the new check enforces.\n- Third and final hard-fail slice of T-V03-003 (slice 1 = #95 Skips section, slice 2 = #101 examples coverage).\n\n## Trace\n\n- Refs: `specs/version-0-3-plan/tasks.md` (T-V03-003), `specs/version-0-3-plan/workflow-state.md` (CLAR-V03-002)\n\n## Test plan\n\n- [x] `npx tsx --test tests/scripts/traceability.test.ts` (22 pass; 4 new TEST-coverage tests)\n- [x] `npm run verify` green locally (initially flagged the 14 cli-todo gaps; now resolved)\n- [x] Manual: temporarily removed REQ-CLI-001 from TEST-CLI-001's row → traceability check fails with `examples/cli-todo/spec.md TEST-CLI-001 has no covering REQ or NFR reference`; restored.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/107/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/107/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25067006701,
    "node_id": "REFE_lADOSNUxQM8AAAABBBoskc8AAAAF1hwq7Q",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25067006701",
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
    "commit_id": "877e56a8aa624b2a8476afe48cb6da03d9d29796",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/877e56a8aa624b2a8476afe48cb6da03d9d29796",
    "created_at": "2026-05-01T09:47:47Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/107",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/107/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/107/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/107/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/107",
      "id": 4363791505,
      "node_id": "PR_kwDOSNUxQM7XY2R8",
      "number": 107,
      "title": "feat(scripts): require every TEST-* to reference a REQ or NFR (T-V03-003 slice 3)",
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
      "created_at": "2026-05-01T09:39:13Z",
      "updated_at": "2026-05-01T09:50:18Z",
      "closed_at": "2026-05-01T09:50:16Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/107",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/107",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/107.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/107.patch",
        "merged_at": "2026-05-01T09:50:16Z"
      },
      "body": "## Summary\n\n- Adds the third v0.3 hard-fail check from CLAR-V03-002: every `TEST-*` defined in the registry — heading section or table row — must reference at least one `REQ-*`/`NFR-*` in its definition source.\n- New `validateTestCoverage` helper in `scripts/lib/traceability.ts`. Heading sections contribute their body; table rows in spec.md / test-plan.md / test-report.md contribute the row line. A TEST is covered when either source contains a REQ/NFR ID.\n- Fixes 14 pre-existing trace gaps in `examples/cli-todo/spec.md` where TEST rows referenced only SPEC/EC/ADR anchors. Each row now names the REQ/NFR it exercises so the worked example matches the discipline the new check enforces.\n- Third and final hard-fail slice of T-V03-003 (slice 1 = #95 Skips section, slice 2 = #101 examples coverage).\n\n## Trace\n\n- Refs: `specs/version-0-3-plan/tasks.md` (T-V03-003), `specs/version-0-3-plan/workflow-state.md` (CLAR-V03-002)\n\n## Test plan\n\n- [x] `npx tsx --test tests/scripts/traceability.test.ts` (22 pass; 4 new TEST-coverage tests)\n- [x] `npm run verify` green locally (initially flagged the 14 cli-todo gaps; now resolved)\n- [x] Manual: temporarily removed REQ-CLI-001 from TEST-CLI-001's row → traceability check fails with `examples/cli-todo/spec.md TEST-CLI-001 has no covering REQ or NFR reference`; restored.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/107/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/107/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  }
]
```

## Reviews

### Review 4210739340

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: aac38c2684ed6ba6ea66c7399ab73ed49fefee08
- Submitted: 2026-05-01T09:42:25Z
- URL: https://github.com/Luis85/agentic-workflow/pull/107#pullrequestreview-4210739340


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `aac38c2684`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4210753743

- Author: Luis85
- State: COMMENTED
- Commit: 877e56a8aa624b2a8476afe48cb6da03d9d29796
- Submitted: 2026-05-01T09:47:52Z
- URL: https://github.com/Luis85/agentic-workflow/pull/107#pullrequestreview-4210753743

_No body._

## Review Comments

### Review Comment 3172777428

- Author: chatgpt-codex-connector[bot]
- Path: scripts/lib/traceability.ts
- Line: 245
- Commit: aac38c2684ed6ba6ea66c7399ab73ed49fefee08
- Created: 2026-05-01T09:42:25Z
- Updated: 2026-05-01T09:42:26Z
- URL: https://github.com/Luis85/agentic-workflow/pull/107#discussion_r3172777428

```diff
@@ -222,6 +224,39 @@ function validateTraceFields(
   }
 }
 
+function validateTestCoverage(
+  records: ArtifactRecord[],
+  registry: Map<string, DefinitionRecord>,
+  errors: string[],
+): void {
+  const coveredTests = new Set<string>();
+  const testRowPattern = /^\|\s*(TEST-[A-Z][A-Z0-9]*-\d{3})\s*\|/gm;
+
+  for (const record of records) {
+    for (const section of splitItemSections(record)) {
+      if (section.kind !== "TEST") continue;
+      if (mentionsReqOrNfr(section.body)) coveredTests.add(section.id);
+    }
+
+    for (const line of record.text.split(/\r?\n/)) {
+      testRowPattern.lastIndex = 0;
+      const match = testRowPattern.exec(line);
+      if (!match) continue;
+      if (mentionsReqOrNfr(line)) coveredTests.add(match[1]);
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Restrict TEST table coverage to definition artifacts**

The new coverage pass treats any line in any workflow artifact that starts with `| TEST-... |` and contains a `REQ-`/`NFR-` as proof that the TEST is covered, even when that line is outside the TEST’s definition source. In `check-traceability`, `records` includes files like `traceability.md` and `review.md`, so an orphan TEST row in `spec.md` can be incorrectly accepted if another artifact happens to mention the same TEST with a requirement on one line. This creates false negatives for the hard-fail rule that coverage must come from the TEST definition itself.

Useful? React with 👍 / 👎.

### Review Comment 3172789698

- Author: Luis85
- Path: scripts/lib/traceability.ts
- Line: 245
- Commit: aac38c2684ed6ba6ea66c7399ab73ed49fefee08
- Created: 2026-05-01T09:47:52Z
- Updated: 2026-05-01T09:47:52Z
- URL: https://github.com/Luis85/agentic-workflow/pull/107#discussion_r3172789698

```diff
@@ -222,6 +224,39 @@ function validateTraceFields(
   }
 }
 
+function validateTestCoverage(
+  records: ArtifactRecord[],
+  registry: Map<string, DefinitionRecord>,
+  errors: string[],
+): void {
+  const coveredTests = new Set<string>();
+  const testRowPattern = /^\|\s*(TEST-[A-Z][A-Z0-9]*-\d{3})\s*\|/gm;
+
+  for (const record of records) {
+    for (const section of splitItemSections(record)) {
+      if (section.kind !== "TEST") continue;
+      if (mentionsReqOrNfr(section.body)) coveredTests.add(section.id);
+    }
+
+    for (const line of record.text.split(/\r?\n/)) {
+      testRowPattern.lastIndex = 0;
+      const match = testRowPattern.exec(line);
+      if (!match) continue;
+      if (mentionsReqOrNfr(line)) coveredTests.add(match[1]);
```

Fixed in 877e56a. validateTestCoverage now scopes its scan to the TEST's definition source: heading-defined TESTs read only their own section body; table-row-defined TESTs read only their own row in artifacts where TEST table definitions are accepted (spec.md / test-plan.md / test-report.md). Added a regression test where traceability.md carries a `| TEST-FEAT-001 | REQ-FEAT-001 |` row and spec.md has the orphan TEST — old code passed, new code correctly fails.

## Raw API Payload

<details>
<summary>JSON snapshot</summary>

```json
{
  "type": "pull_request",
  "item": {
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/107",
    "id": 3613615228,
    "node_id": "PR_kwDOSNUxQM7XY2R8",
    "html_url": "https://github.com/Luis85/agentic-workflow/pull/107",
    "diff_url": "https://github.com/Luis85/agentic-workflow/pull/107.diff",
    "patch_url": "https://github.com/Luis85/agentic-workflow/pull/107.patch",
    "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/107",
    "number": 107,
    "state": "closed",
    "locked": false,
    "title": "feat(scripts): require every TEST-* to reference a REQ or NFR (T-V03-003 slice 3)",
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
    "body": "## Summary\n\n- Adds the third v0.3 hard-fail check from CLAR-V03-002: every `TEST-*` defined in the registry — heading section or table row — must reference at least one `REQ-*`/`NFR-*` in its definition source.\n- New `validateTestCoverage` helper in `scripts/lib/traceability.ts`. Heading sections contribute their body; table rows in spec.md / test-plan.md / test-report.md contribute the row line. A TEST is covered when either source contains a REQ/NFR ID.\n- Fixes 14 pre-existing trace gaps in `examples/cli-todo/spec.md` where TEST rows referenced only SPEC/EC/ADR anchors. Each row now names the REQ/NFR it exercises so the worked example matches the discipline the new check enforces.\n- Third and final hard-fail slice of T-V03-003 (slice 1 = #95 Skips section, slice 2 = #101 examples coverage).\n\n## Trace\n\n- Refs: `specs/version-0-3-plan/tasks.md` (T-V03-003), `specs/version-0-3-plan/workflow-state.md` (CLAR-V03-002)\n\n## Test plan\n\n- [x] `npx tsx --test tests/scripts/traceability.test.ts` (22 pass; 4 new TEST-coverage tests)\n- [x] `npm run verify` green locally (initially flagged the 14 cli-todo gaps; now resolved)\n- [x] Manual: temporarily removed REQ-CLI-001 from TEST-CLI-001's row → traceability check fails with `examples/cli-todo/spec.md TEST-CLI-001 has no covering REQ or NFR reference`; restored.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
    "created_at": "2026-05-01T09:39:13Z",
    "updated_at": "2026-05-01T09:50:18Z",
    "closed_at": "2026-05-01T09:50:16Z",
    "merged_at": "2026-05-01T09:50:16Z",
    "merge_commit_sha": "fc386689988c505e50168684df3717412431e303",
    "assignees": [],
    "requested_reviewers": [],
    "requested_teams": [],
    "labels": [],
    "milestone": null,
    "draft": false,
    "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/107/commits",
    "review_comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/107/comments",
    "review_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/107/comments",
    "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/877e56a8aa624b2a8476afe48cb6da03d9d29796",
    "head": {
      "label": "Luis85:feat/v03-test-trace-coverage",
      "ref": "feat/v03-test-trace-coverage",
      "sha": "877e56a8aa624b2a8476afe48cb6da03d9d29796",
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
      "sha": "38a6f4644e60ef659e37a14bfdd2a7882bf66d70",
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
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/107"
      },
      "html": {
        "href": "https://github.com/Luis85/agentic-workflow/pull/107"
      },
      "issue": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/107"
      },
      "comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/107/comments"
      },
      "review_comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/107/comments"
      },
      "review_comment": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}"
      },
      "commits": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/107/commits"
      },
      "statuses": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/877e56a8aa624b2a8476afe48cb6da03d9d29796"
      }
    },
    "author_association": "OWNER",
    "auto_merge": null,
    "assignee": null,
    "active_lock_reason": null,
    "commits": 2,
    "changed_files": 3,
    "additions": 251,
    "deletions": 14
  },
  "comments": [],
  "events": [
    {
      "id": 25067051582,
      "node_id": "HRDE_lADOSNUxQM8AAAABBBoskc8AAAAF1hzaPg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25067051582",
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
      "created_at": "2026-05-01T09:50:18Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/107",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/107/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/107/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/107/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/107",
        "id": 4363791505,
        "node_id": "PR_kwDOSNUxQM7XY2R8",
        "number": 107,
        "title": "feat(scripts): require every TEST-* to reference a REQ or NFR (T-V03-003 slice 3)",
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
        "created_at": "2026-05-01T09:39:13Z",
        "updated_at": "2026-05-01T09:50:18Z",
        "closed_at": "2026-05-01T09:50:16Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/107",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/107",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/107.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/107.patch",
          "merged_at": "2026-05-01T09:50:16Z"
        },
        "body": "## Summary\n\n- Adds the third v0.3 hard-fail check from CLAR-V03-002: every `TEST-*` defined in the registry — heading section or table row — must reference at least one `REQ-*`/`NFR-*` in its definition source.\n- New `validateTestCoverage` helper in `scripts/lib/traceability.ts`. Heading sections contribute their body; table rows in spec.md / test-plan.md / test-report.md contribute the row line. A TEST is covered when either source contains a REQ/NFR ID.\n- Fixes 14 pre-existing trace gaps in `examples/cli-todo/spec.md` where TEST rows referenced only SPEC/EC/ADR anchors. Each row now names the REQ/NFR it exercises so the worked example matches the discipline the new check enforces.\n- Third and final hard-fail slice of T-V03-003 (slice 1 = #95 Skips section, slice 2 = #101 examples coverage).\n\n## Trace\n\n- Refs: `specs/version-0-3-plan/tasks.md` (T-V03-003), `specs/version-0-3-plan/workflow-state.md` (CLAR-V03-002)\n\n## Test plan\n\n- [x] `npx tsx --test tests/scripts/traceability.test.ts` (22 pass; 4 new TEST-coverage tests)\n- [x] `npm run verify` green locally (initially flagged the 14 cli-todo gaps; now resolved)\n- [x] Manual: temporarily removed REQ-CLI-001 from TEST-CLI-001's row → traceability check fails with `examples/cli-todo/spec.md TEST-CLI-001 has no covering REQ or NFR reference`; restored.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/107/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/107/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25067051037,
      "node_id": "CE_lADOSNUxQM8AAAABBBoskc8AAAAF1hzYHQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25067051037",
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
      "created_at": "2026-05-01T09:50:16Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/107",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/107/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/107/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/107/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/107",
        "id": 4363791505,
        "node_id": "PR_kwDOSNUxQM7XY2R8",
        "number": 107,
        "title": "feat(scripts): require every TEST-* to reference a REQ or NFR (T-V03-003 slice 3)",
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
        "created_at": "2026-05-01T09:39:13Z",
        "updated_at": "2026-05-01T09:50:18Z",
        "closed_at": "2026-05-01T09:50:16Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/107",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/107",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/107.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/107.patch",
          "merged_at": "2026-05-01T09:50:16Z"
        },
        "body": "## Summary\n\n- Adds the third v0.3 hard-fail check from CLAR-V03-002: every `TEST-*` defined in the registry — heading section or table row — must reference at least one `REQ-*`/`NFR-*` in its definition source.\n- New `validateTestCoverage` helper in `scripts/lib/traceability.ts`. Heading sections contribute their body; table rows in spec.md / test-plan.md / test-report.md contribute the row line. A TEST is covered when either source contains a REQ/NFR ID.\n- Fixes 14 pre-existing trace gaps in `examples/cli-todo/spec.md` where TEST rows referenced only SPEC/EC/ADR anchors. Each row now names the REQ/NFR it exercises so the worked example matches the discipline the new check enforces.\n- Third and final hard-fail slice of T-V03-003 (slice 1 = #95 Skips section, slice 2 = #101 examples coverage).\n\n## Trace\n\n- Refs: `specs/version-0-3-plan/tasks.md` (T-V03-003), `specs/version-0-3-plan/workflow-state.md` (CLAR-V03-002)\n\n## Test plan\n\n- [x] `npx tsx --test tests/scripts/traceability.test.ts` (22 pass; 4 new TEST-coverage tests)\n- [x] `npm run verify` green locally (initially flagged the 14 cli-todo gaps; now resolved)\n- [x] Manual: temporarily removed REQ-CLI-001 from TEST-CLI-001's row → traceability check fails with `examples/cli-todo/spec.md TEST-CLI-001 has no covering REQ or NFR reference`; restored.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/107/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/107/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25067051019,
      "node_id": "ME_lADOSNUxQM8AAAABBBoskc8AAAAF1hzYCw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25067051019",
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
      "commit_id": "fc386689988c505e50168684df3717412431e303",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/fc386689988c505e50168684df3717412431e303",
      "created_at": "2026-05-01T09:50:16Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/107",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/107/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/107/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/107/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/107",
        "id": 4363791505,
        "node_id": "PR_kwDOSNUxQM7XY2R8",
        "number": 107,
        "title": "feat(scripts): require every TEST-* to reference a REQ or NFR (T-V03-003 slice 3)",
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
        "created_at": "2026-05-01T09:39:13Z",
        "updated_at": "2026-05-01T09:50:18Z",
        "closed_at": "2026-05-01T09:50:16Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/107",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/107",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/107.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/107.patch",
          "merged_at": "2026-05-01T09:50:16Z"
        },
        "body": "## Summary\n\n- Adds the third v0.3 hard-fail check from CLAR-V03-002: every `TEST-*` defined in the registry — heading section or table row — must reference at least one `REQ-*`/`NFR-*` in its definition source.\n- New `validateTestCoverage` helper in `scripts/lib/traceability.ts`. Heading sections contribute their body; table rows in spec.md / test-plan.md / test-report.md contribute the row line. A TEST is covered when either source contains a REQ/NFR ID.\n- Fixes 14 pre-existing trace gaps in `examples/cli-todo/spec.md` where TEST rows referenced only SPEC/EC/ADR anchors. Each row now names the REQ/NFR it exercises so the worked example matches the discipline the new check enforces.\n- Third and final hard-fail slice of T-V03-003 (slice 1 = #95 Skips section, slice 2 = #101 examples coverage).\n\n## Trace\n\n- Refs: `specs/version-0-3-plan/tasks.md` (T-V03-003), `specs/version-0-3-plan/workflow-state.md` (CLAR-V03-002)\n\n## Test plan\n\n- [x] `npx tsx --test tests/scripts/traceability.test.ts` (22 pass; 4 new TEST-coverage tests)\n- [x] `npm run verify` green locally (initially flagged the 14 cli-todo gaps; now resolved)\n- [x] Manual: temporarily removed REQ-CLI-001 from TEST-CLI-001's row → traceability check fails with `examples/cli-todo/spec.md TEST-CLI-001 has no covering REQ or NFR reference`; restored.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/107/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/107/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25067006701,
      "node_id": "REFE_lADOSNUxQM8AAAABBBoskc8AAAAF1hwq7Q",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25067006701",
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
      "commit_id": "877e56a8aa624b2a8476afe48cb6da03d9d29796",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/877e56a8aa624b2a8476afe48cb6da03d9d29796",
      "created_at": "2026-05-01T09:47:47Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/107",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/107/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/107/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/107/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/107",
        "id": 4363791505,
        "node_id": "PR_kwDOSNUxQM7XY2R8",
        "number": 107,
        "title": "feat(scripts): require every TEST-* to reference a REQ or NFR (T-V03-003 slice 3)",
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
        "created_at": "2026-05-01T09:39:13Z",
        "updated_at": "2026-05-01T09:50:18Z",
        "closed_at": "2026-05-01T09:50:16Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/107",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/107",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/107.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/107.patch",
          "merged_at": "2026-05-01T09:50:16Z"
        },
        "body": "## Summary\n\n- Adds the third v0.3 hard-fail check from CLAR-V03-002: every `TEST-*` defined in the registry — heading section or table row — must reference at least one `REQ-*`/`NFR-*` in its definition source.\n- New `validateTestCoverage` helper in `scripts/lib/traceability.ts`. Heading sections contribute their body; table rows in spec.md / test-plan.md / test-report.md contribute the row line. A TEST is covered when either source contains a REQ/NFR ID.\n- Fixes 14 pre-existing trace gaps in `examples/cli-todo/spec.md` where TEST rows referenced only SPEC/EC/ADR anchors. Each row now names the REQ/NFR it exercises so the worked example matches the discipline the new check enforces.\n- Third and final hard-fail slice of T-V03-003 (slice 1 = #95 Skips section, slice 2 = #101 examples coverage).\n\n## Trace\n\n- Refs: `specs/version-0-3-plan/tasks.md` (T-V03-003), `specs/version-0-3-plan/workflow-state.md` (CLAR-V03-002)\n\n## Test plan\n\n- [x] `npx tsx --test tests/scripts/traceability.test.ts` (22 pass; 4 new TEST-coverage tests)\n- [x] `npm run verify` green locally (initially flagged the 14 cli-todo gaps; now resolved)\n- [x] Manual: temporarily removed REQ-CLI-001 from TEST-CLI-001's row → traceability check fails with `examples/cli-todo/spec.md TEST-CLI-001 has no covering REQ or NFR reference`; restored.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/107/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/107/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    }
  ],
  "reviews": [
    {
      "id": 4210739340,
      "node_id": "PRR_kwDOSNUxQM76-siM",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `aac38c2684`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/107#pullrequestreview-4210739340",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/107",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/107#pullrequestreview-4210739340"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/107"
        }
      },
      "submitted_at": "2026-05-01T09:42:25Z",
      "commit_id": "aac38c2684ed6ba6ea66c7399ab73ed49fefee08"
    },
    {
      "id": 4210753743,
      "node_id": "PRR_kwDOSNUxQM76-wDP",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?u=9599694aa1ec73a4621b906356073e3fd02d27e4&v=4",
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
      "body": "",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/107#pullrequestreview-4210753743",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/107",
      "author_association": "OWNER",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/107#pullrequestreview-4210753743"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/107"
        }
      },
      "submitted_at": "2026-05-01T09:47:52Z",
      "commit_id": "877e56a8aa624b2a8476afe48cb6da03d9d29796"
    }
  ],
  "reviewComments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3172777428",
      "pull_request_review_id": 4210739340,
      "id": 3172777428,
      "node_id": "PRRC_kwDOSNUxQM69HL3U",
      "diff_hunk": "@@ -222,6 +224,39 @@ function validateTraceFields(\n   }\n }\n \n+function validateTestCoverage(\n+  records: ArtifactRecord[],\n+  registry: Map<string, DefinitionRecord>,\n+  errors: string[],\n+): void {\n+  const coveredTests = new Set<string>();\n+  const testRowPattern = /^\\|\\s*(TEST-[A-Z][A-Z0-9]*-\\d{3})\\s*\\|/gm;\n+\n+  for (const record of records) {\n+    for (const section of splitItemSections(record)) {\n+      if (section.kind !== \"TEST\") continue;\n+      if (mentionsReqOrNfr(section.body)) coveredTests.add(section.id);\n+    }\n+\n+    for (const line of record.text.split(/\\r?\\n/)) {\n+      testRowPattern.lastIndex = 0;\n+      const match = testRowPattern.exec(line);\n+      if (!match) continue;\n+      if (mentionsReqOrNfr(line)) coveredTests.add(match[1]);",
      "path": "scripts/lib/traceability.ts",
      "commit_id": "aac38c2684ed6ba6ea66c7399ab73ed49fefee08",
      "original_commit_id": "aac38c2684ed6ba6ea66c7399ab73ed49fefee08",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Restrict TEST table coverage to definition artifacts**\n\nThe new coverage pass treats any line in any workflow artifact that starts with `| TEST-... |` and contains a `REQ-`/`NFR-` as proof that the TEST is covered, even when that line is outside the TEST’s definition source. In `check-traceability`, `records` includes files like `traceability.md` and `review.md`, so an orphan TEST row in `spec.md` can be incorrectly accepted if another artifact happens to mention the same TEST with a requirement on one line. This creates false negatives for the hard-fail rule that coverage must come from the TEST definition itself.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-01T09:42:25Z",
      "updated_at": "2026-05-01T09:42:26Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/107#discussion_r3172777428",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/107",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3172777428"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/107#discussion_r3172777428"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/107"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3172777428/reactions",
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
      "original_start_line": 241,
      "start_side": "RIGHT",
      "line": null,
      "original_line": 245,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 31,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3172789698",
      "pull_request_review_id": 4210753743,
      "id": 3172789698,
      "node_id": "PRRC_kwDOSNUxQM69HO3C",
      "diff_hunk": "@@ -222,6 +224,39 @@ function validateTraceFields(\n   }\n }\n \n+function validateTestCoverage(\n+  records: ArtifactRecord[],\n+  registry: Map<string, DefinitionRecord>,\n+  errors: string[],\n+): void {\n+  const coveredTests = new Set<string>();\n+  const testRowPattern = /^\\|\\s*(TEST-[A-Z][A-Z0-9]*-\\d{3})\\s*\\|/gm;\n+\n+  for (const record of records) {\n+    for (const section of splitItemSections(record)) {\n+      if (section.kind !== \"TEST\") continue;\n+      if (mentionsReqOrNfr(section.body)) coveredTests.add(section.id);\n+    }\n+\n+    for (const line of record.text.split(/\\r?\\n/)) {\n+      testRowPattern.lastIndex = 0;\n+      const match = testRowPattern.exec(line);\n+      if (!match) continue;\n+      if (mentionsReqOrNfr(line)) coveredTests.add(match[1]);",
      "path": "scripts/lib/traceability.ts",
      "commit_id": "aac38c2684ed6ba6ea66c7399ab73ed49fefee08",
      "original_commit_id": "aac38c2684ed6ba6ea66c7399ab73ed49fefee08",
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
      "body": "Fixed in 877e56a. validateTestCoverage now scopes its scan to the TEST's definition source: heading-defined TESTs read only their own section body; table-row-defined TESTs read only their own row in artifacts where TEST table definitions are accepted (spec.md / test-plan.md / test-report.md). Added a regression test where traceability.md carries a `| TEST-FEAT-001 | REQ-FEAT-001 |` row and spec.md has the orphan TEST — old code passed, new code correctly fails.",
      "created_at": "2026-05-01T09:47:52Z",
      "updated_at": "2026-05-01T09:47:52Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/107#discussion_r3172789698",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/107",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3172789698"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/107#discussion_r3172789698"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/107"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3172789698/reactions",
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
      "original_start_line": 241,
      "start_side": "RIGHT",
      "line": null,
      "original_line": 245,
      "side": "RIGHT",
      "in_reply_to_id": 3172777428,
      "author_association": "OWNER",
      "original_position": 31,
      "position": 1,
      "subject_type": "line"
    }
  ]
}
```

</details>
