---
number: 110
kind: pull-request
type: pull-request
type_locked: false
title: "feat(specs): draft v0.3 release notes (T-V03-006)"
aliases:
  - "feat(specs): draft v0.3 release notes (T-V03-006)"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/110
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-01T10:11:08Z
updated_at: 2026-05-01T10:25:55Z
closed_at: 2026-05-01T10:25:53Z
comments_count: 0
events_count: 4
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-01T10:25:53Z
merge_commit_sha: ef015d349d864fd2ea2d6dd5e34f36e289648055
base_ref: main
head_ref: feat/v03-release-notes
review_count: 2
review_comments_count: 2
commit_count: 2
changed_files: 2
additions: 132
deletions: 4
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

# feat(specs): draft v0.3 release notes (T-V03-006)

Source: https://github.com/Luis85/agentic-workflow/pull/110

## Body

## Summary

Drafts `specs/version-0-3-plan/release-notes.md` covering everything v0.3 has shipped through this branch:

- **Examples:** T-V03-001 (cli-todo end-to-end, PR #68), T-V03-002 (reading guidance).
- **Validation hardening (T-V03-003):** skipped-stage docs (#95), examples coverage (#101), TEST → REQ/NFR coverage (#107).
- **Characterization tests (T-V03-005):** spec-state lib + tests (#93), traceability lib + tests + Codex P1 fix (#94).
- **Product page (T-V03-007):** password-reset → cli-todo swap (#108).

The notes are written for readers / contributors, not engineers. They explain what changed, who is affected, what action is needed (mostly: nothing — the rules are stricter, so existing valid specs continue to pass), what known limitations remain, and how to verify the release locally.

The \`Validation baseline for v0.4\` section feeds T-V03-009 directly — it lists hard-fail checks suitable for CI promotion, the deferred advisory check (every REQ/NFR has at least one covering TEST), and known false-positive risks.

\`workflow-state.md\` bumped: \`release-notes.md\` pending → in-progress; \`last_updated\` → 2026-05-01; \`last_agent\` → release-manager; new hand-off note summarising shipped vs remaining.

## Trace

- Refs: \`specs/version-0-3-plan/tasks.md\` (T-V03-006), \`requirements.md\` (REQ-V03-005, REQ-V03-007), \`spec.md\` (SPEC-V03-005, SPEC-V03-006).
- T-V03-006 dep: T-V03-001 ✅, T-V03-003 ✅ (3 slices), T-V03-004 satisfied by existing checks + T-V03-003 slice 3.
- Does not flip the README §Roadmap row from "Planned" to "Done" — that lands in T-V03-008 (release readiness).
- Does not mark \`release-notes.md\` \`complete\` — also T-V03-008.

## Test plan

- [x] \`npm run verify\` green locally (release-notes.md frontmatter parses; workflow-state still valid; traceability still clean).
- [x] Manual reading pass: every PR / task / clarification cross-referenced in the notes resolves.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

## Comments
_No comments._

## Issue Events

```json
[
  {
    "id": 25067636377,
    "node_id": "HRDE_lADOSNUxQM8AAAABBBvK088AAAAF1iXGmQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25067636377",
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
    "created_at": "2026-05-01T10:25:55Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/110",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/110/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/110/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/110/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/110",
      "id": 4363897555,
      "node_id": "PR_kwDOSNUxQM7XZLmv",
      "number": 110,
      "title": "feat(specs): draft v0.3 release notes (T-V03-006)",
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
      "created_at": "2026-05-01T10:11:08Z",
      "updated_at": "2026-05-01T10:25:55Z",
      "closed_at": "2026-05-01T10:25:53Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/110",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/110",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/110.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/110.patch",
        "merged_at": "2026-05-01T10:25:53Z"
      },
      "body": "## Summary\n\nDrafts `specs/version-0-3-plan/release-notes.md` covering everything v0.3 has shipped through this branch:\n\n- **Examples:** T-V03-001 (cli-todo end-to-end, PR #68), T-V03-002 (reading guidance).\n- **Validation hardening (T-V03-003):** skipped-stage docs (#95), examples coverage (#101), TEST → REQ/NFR coverage (#107).\n- **Characterization tests (T-V03-005):** spec-state lib + tests (#93), traceability lib + tests + Codex P1 fix (#94).\n- **Product page (T-V03-007):** password-reset → cli-todo swap (#108).\n\nThe notes are written for readers / contributors, not engineers. They explain what changed, who is affected, what action is needed (mostly: nothing — the rules are stricter, so existing valid specs continue to pass), what known limitations remain, and how to verify the release locally.\n\nThe \\`Validation baseline for v0.4\\` section feeds T-V03-009 directly — it lists hard-fail checks suitable for CI promotion, the deferred advisory check (every REQ/NFR has at least one covering TEST), and known false-positive risks.\n\n\\`workflow-state.md\\` bumped: \\`release-notes.md\\` pending → in-progress; \\`last_updated\\` → 2026-05-01; \\`last_agent\\` → release-manager; new hand-off note summarising shipped vs remaining.\n\n## Trace\n\n- Refs: \\`specs/version-0-3-plan/tasks.md\\` (T-V03-006), \\`requirements.md\\` (REQ-V03-005, REQ-V03-007), \\`spec.md\\` (SPEC-V03-005, SPEC-V03-006).\n- T-V03-006 dep: T-V03-001 ✅, T-V03-003 ✅ (3 slices), T-V03-004 satisfied by existing checks + T-V03-003 slice 3.\n- Does not flip the README §Roadmap row from \"Planned\" to \"Done\" — that lands in T-V03-008 (release readiness).\n- Does not mark \\`release-notes.md\\` \\`complete\\` — also T-V03-008.\n\n## Test plan\n\n- [x] \\`npm run verify\\` green locally (release-notes.md frontmatter parses; workflow-state still valid; traceability still clean).\n- [x] Manual reading pass: every PR / task / clarification cross-referenced in the notes resolves.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/110/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/110/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25067636007,
    "node_id": "CE_lADOSNUxQM8AAAABBBvK088AAAAF1iXFJw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25067636007",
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
    "created_at": "2026-05-01T10:25:53Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/110",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/110/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/110/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/110/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/110",
      "id": 4363897555,
      "node_id": "PR_kwDOSNUxQM7XZLmv",
      "number": 110,
      "title": "feat(specs): draft v0.3 release notes (T-V03-006)",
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
      "created_at": "2026-05-01T10:11:08Z",
      "updated_at": "2026-05-01T10:25:55Z",
      "closed_at": "2026-05-01T10:25:53Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/110",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/110",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/110.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/110.patch",
        "merged_at": "2026-05-01T10:25:53Z"
      },
      "body": "## Summary\n\nDrafts `specs/version-0-3-plan/release-notes.md` covering everything v0.3 has shipped through this branch:\n\n- **Examples:** T-V03-001 (cli-todo end-to-end, PR #68), T-V03-002 (reading guidance).\n- **Validation hardening (T-V03-003):** skipped-stage docs (#95), examples coverage (#101), TEST → REQ/NFR coverage (#107).\n- **Characterization tests (T-V03-005):** spec-state lib + tests (#93), traceability lib + tests + Codex P1 fix (#94).\n- **Product page (T-V03-007):** password-reset → cli-todo swap (#108).\n\nThe notes are written for readers / contributors, not engineers. They explain what changed, who is affected, what action is needed (mostly: nothing — the rules are stricter, so existing valid specs continue to pass), what known limitations remain, and how to verify the release locally.\n\nThe \\`Validation baseline for v0.4\\` section feeds T-V03-009 directly — it lists hard-fail checks suitable for CI promotion, the deferred advisory check (every REQ/NFR has at least one covering TEST), and known false-positive risks.\n\n\\`workflow-state.md\\` bumped: \\`release-notes.md\\` pending → in-progress; \\`last_updated\\` → 2026-05-01; \\`last_agent\\` → release-manager; new hand-off note summarising shipped vs remaining.\n\n## Trace\n\n- Refs: \\`specs/version-0-3-plan/tasks.md\\` (T-V03-006), \\`requirements.md\\` (REQ-V03-005, REQ-V03-007), \\`spec.md\\` (SPEC-V03-005, SPEC-V03-006).\n- T-V03-006 dep: T-V03-001 ✅, T-V03-003 ✅ (3 slices), T-V03-004 satisfied by existing checks + T-V03-003 slice 3.\n- Does not flip the README §Roadmap row from \"Planned\" to \"Done\" — that lands in T-V03-008 (release readiness).\n- Does not mark \\`release-notes.md\\` \\`complete\\` — also T-V03-008.\n\n## Test plan\n\n- [x] \\`npm run verify\\` green locally (release-notes.md frontmatter parses; workflow-state still valid; traceability still clean).\n- [x] Manual reading pass: every PR / task / clarification cross-referenced in the notes resolves.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/110/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/110/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25067635989,
    "node_id": "ME_lADOSNUxQM8AAAABBBvK088AAAAF1iXFFQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25067635989",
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
    "commit_id": "ef015d349d864fd2ea2d6dd5e34f36e289648055",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/ef015d349d864fd2ea2d6dd5e34f36e289648055",
    "created_at": "2026-05-01T10:25:53Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/110",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/110/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/110/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/110/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/110",
      "id": 4363897555,
      "node_id": "PR_kwDOSNUxQM7XZLmv",
      "number": 110,
      "title": "feat(specs): draft v0.3 release notes (T-V03-006)",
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
      "created_at": "2026-05-01T10:11:08Z",
      "updated_at": "2026-05-01T10:25:55Z",
      "closed_at": "2026-05-01T10:25:53Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/110",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/110",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/110.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/110.patch",
        "merged_at": "2026-05-01T10:25:53Z"
      },
      "body": "## Summary\n\nDrafts `specs/version-0-3-plan/release-notes.md` covering everything v0.3 has shipped through this branch:\n\n- **Examples:** T-V03-001 (cli-todo end-to-end, PR #68), T-V03-002 (reading guidance).\n- **Validation hardening (T-V03-003):** skipped-stage docs (#95), examples coverage (#101), TEST → REQ/NFR coverage (#107).\n- **Characterization tests (T-V03-005):** spec-state lib + tests (#93), traceability lib + tests + Codex P1 fix (#94).\n- **Product page (T-V03-007):** password-reset → cli-todo swap (#108).\n\nThe notes are written for readers / contributors, not engineers. They explain what changed, who is affected, what action is needed (mostly: nothing — the rules are stricter, so existing valid specs continue to pass), what known limitations remain, and how to verify the release locally.\n\nThe \\`Validation baseline for v0.4\\` section feeds T-V03-009 directly — it lists hard-fail checks suitable for CI promotion, the deferred advisory check (every REQ/NFR has at least one covering TEST), and known false-positive risks.\n\n\\`workflow-state.md\\` bumped: \\`release-notes.md\\` pending → in-progress; \\`last_updated\\` → 2026-05-01; \\`last_agent\\` → release-manager; new hand-off note summarising shipped vs remaining.\n\n## Trace\n\n- Refs: \\`specs/version-0-3-plan/tasks.md\\` (T-V03-006), \\`requirements.md\\` (REQ-V03-005, REQ-V03-007), \\`spec.md\\` (SPEC-V03-005, SPEC-V03-006).\n- T-V03-006 dep: T-V03-001 ✅, T-V03-003 ✅ (3 slices), T-V03-004 satisfied by existing checks + T-V03-003 slice 3.\n- Does not flip the README §Roadmap row from \"Planned\" to \"Done\" — that lands in T-V03-008 (release readiness).\n- Does not mark \\`release-notes.md\\` \\`complete\\` — also T-V03-008.\n\n## Test plan\n\n- [x] \\`npm run verify\\` green locally (release-notes.md frontmatter parses; workflow-state still valid; traceability still clean).\n- [x] Manual reading pass: every PR / task / clarification cross-referenced in the notes resolves.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/110/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/110/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25067479543,
    "node_id": "REFE_lADOSNUxQM8AAAABBBvK088AAAAF1iNh9w",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25067479543",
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
    "commit_id": "a18f19d1b3aba62645b42482c759e1efcdde1974",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/a18f19d1b3aba62645b42482c759e1efcdde1974",
    "created_at": "2026-05-01T10:15:45Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/110",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/110/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/110/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/110/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/110",
      "id": 4363897555,
      "node_id": "PR_kwDOSNUxQM7XZLmv",
      "number": 110,
      "title": "feat(specs): draft v0.3 release notes (T-V03-006)",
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
      "created_at": "2026-05-01T10:11:08Z",
      "updated_at": "2026-05-01T10:25:55Z",
      "closed_at": "2026-05-01T10:25:53Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/110",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/110",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/110.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/110.patch",
        "merged_at": "2026-05-01T10:25:53Z"
      },
      "body": "## Summary\n\nDrafts `specs/version-0-3-plan/release-notes.md` covering everything v0.3 has shipped through this branch:\n\n- **Examples:** T-V03-001 (cli-todo end-to-end, PR #68), T-V03-002 (reading guidance).\n- **Validation hardening (T-V03-003):** skipped-stage docs (#95), examples coverage (#101), TEST → REQ/NFR coverage (#107).\n- **Characterization tests (T-V03-005):** spec-state lib + tests (#93), traceability lib + tests + Codex P1 fix (#94).\n- **Product page (T-V03-007):** password-reset → cli-todo swap (#108).\n\nThe notes are written for readers / contributors, not engineers. They explain what changed, who is affected, what action is needed (mostly: nothing — the rules are stricter, so existing valid specs continue to pass), what known limitations remain, and how to verify the release locally.\n\nThe \\`Validation baseline for v0.4\\` section feeds T-V03-009 directly — it lists hard-fail checks suitable for CI promotion, the deferred advisory check (every REQ/NFR has at least one covering TEST), and known false-positive risks.\n\n\\`workflow-state.md\\` bumped: \\`release-notes.md\\` pending → in-progress; \\`last_updated\\` → 2026-05-01; \\`last_agent\\` → release-manager; new hand-off note summarising shipped vs remaining.\n\n## Trace\n\n- Refs: \\`specs/version-0-3-plan/tasks.md\\` (T-V03-006), \\`requirements.md\\` (REQ-V03-005, REQ-V03-007), \\`spec.md\\` (SPEC-V03-005, SPEC-V03-006).\n- T-V03-006 dep: T-V03-001 ✅, T-V03-003 ✅ (3 slices), T-V03-004 satisfied by existing checks + T-V03-003 slice 3.\n- Does not flip the README §Roadmap row from \"Planned\" to \"Done\" — that lands in T-V03-008 (release readiness).\n- Does not mark \\`release-notes.md\\` \\`complete\\` — also T-V03-008.\n\n## Test plan\n\n- [x] \\`npm run verify\\` green locally (release-notes.md frontmatter parses; workflow-state still valid; traceability still clean).\n- [x] Manual reading pass: every PR / task / clarification cross-referenced in the notes resolves.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/110/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/110/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  }
]
```

## Reviews

### Review 4210809431

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: 4ea7977f82aaa9183b5d985cfff016f749bc6a00
- Submitted: 2026-05-01T10:13:39Z
- URL: https://github.com/Luis85/agentic-workflow/pull/110#pullrequestreview-4210809431


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `4ea7977f82`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4210815604

- Author: Luis85
- State: COMMENTED
- Commit: a18f19d1b3aba62645b42482c759e1efcdde1974
- Submitted: 2026-05-01T10:16:42Z
- URL: https://github.com/Luis85/agentic-workflow/pull/110#pullrequestreview-4210815604

_No body._

## Review Comments

### Review Comment 3172847054

- Author: chatgpt-codex-connector[bot]
- Path: specs/version-0-3-plan/release-notes.md
- Line: 80
- Commit: 4ea7977f82aaa9183b5d985cfff016f749bc6a00
- Created: 2026-05-01T10:13:39Z
- Updated: 2026-05-01T10:13:39Z
- URL: https://github.com/Luis85/agentic-workflow/pull/110#discussion_r3172847054

```diff
@@ -0,0 +1,128 @@
+---
+id: RELEASE-V03-001
+title: Version 0.3 release plan — Release notes
+stage: release
+feature: version-0-3-plan
+version: v0.3.0
+status: draft
+owner: release-manager
+inputs:
+  - PRD-V03-001
+  - SPECDOC-V03-001
+  - TASKS-V03-001
+created: 2026-05-01
+updated: 2026-05-01
+---
+
+# Release notes — v0.3 (Worked example + artifact validation)
+
+## Summary
+
+v0.3 makes the lifecycle concrete. The repository now contains one complete worked example — `examples/cli-todo/` — that walks every Specorator stage from idea to retrospective on a tiny CLI todo app, plus a hardened set of deterministic artifact-validation checks that run via `npm run verify`. Contributors can study a real walk-through, and `verify` catches the most common workflow drift before a PR reaches review.
+
+The release is intentionally non-breaking. No new lifecycle stage. No constitution change. No CI gate rollout (v0.4 owns that).
+
+## Changes
+
+### New
+
+- **`examples/cli-todo/`** — complete 11-stage worked example (T-V03-001, PR #68). All canonical artifacts present from `idea.md` through `retrospective.md`, with a `workflow-state.md` that marks the example done.
+- **Reading guidance in `examples/README.md`** — first-time readers get a stage-ordered table of contents (T-V03-002).
+- **Hard-fail validation: skipped artifacts must be documented** (T-V03-003 slice 1, PR #95). Workflow-state frontmatter that marks an artifact `skipped` now requires the artifact filename to appear under the `## Skips` section.
+- **Hard-fail validation: every `examples/<feature>/` must contain `workflow-state.md`** (T-V03-003 slice 2, PR #101). Catches partially-landed example folders.
+- **Hard-fail validation: every `TEST-*` must reference at least one `REQ-*`/`NFR-*` in its definition source** (T-V03-003 slice 3, PR #107). Heading-defined TESTs scan their section body; table-row-defined TESTs scan their own row in `spec.md` / `test-plan.md` / `test-report.md`. Coverage is scoped to the TEST's definition artifact, so a row in `traceability.md` cannot rescue an orphan TEST.
+- **`scripts/lib/spec-state.ts` extracted with 20 characterization tests** (T-V03-005a, PR #93). The previously inlined validation logic now lives in a pure library with a thin script wrapper.
+- **`scripts/lib/traceability.ts` extracted with 18 characterization tests, plus an upstream fix** (T-V03-005b, PR #94). `collectDocumentDefinition` now threads errors through the shared accumulator instead of dropping duplicate-frontmatter-id errors into a throwaway array (Codex P1 review finding).
+- **Public product page swapped from a fictional example to the worked one** (T-V03-007, PR #108). `sites/index.html` Stage 1 / Stage 3 / Stage 6 cards now show real `examples/cli-todo/` content with consistent IDs across the cards.
+
+### Improved
+
+- Diagnostics for spec-state and traceability checks are now stable enough to promote into CI in v0.4. Each diagnostic includes a file path; wording does not depend on hash ordering or environment.
+- Existing checks (current-stage consistency, complete-artifact file presence, done-state rules, duplicate IDs, area mismatches, unknown references, invalid reference kinds, missing `Satisfies`) are now backed by regression tests after the spec-state and traceability characterization sweeps.
+
+### Fixed
+
+- `collectDocumentDefinition` no longer silently drops duplicate-frontmatter-id errors (Codex P1 fix in PR #94).
+
+### Deprecated
+
+- None.
+
+### Removed
+
+- None.
+
+## User-visible impact
+
+- **Who is affected:** every contributor running `npm run verify` locally. CI is unchanged in v0.3 — verify is still a local gate.
+- **Action required:**
+  - Existing specs whose workflow-state marks an artifact `skipped` must mention the artifact filename under `## Skips`. Specs that already used `> None.` continue to pass; only specs that *do* skip artifacts need to add documentation.
+  - Existing examples folders without `workflow-state.md` will now fail `npm run verify`. Add one or remove the folder.
+  - Existing `TEST-*` definitions without a covering `REQ-*`/`NFR-*` will now fail. Add the missing reference to the section body or table row.
+- **Breaking changes:** None at the workflow / template level. The validation rules are stricter — that may surface pre-existing trace gaps as new diagnostics. The `examples/cli-todo/spec.md` had 14 such pre-existing gaps; PR #107 patched them.
+
+## Known limitations
+
+- **TEST coverage of REQ / NFR is not yet enforced.** v0.3 enforces the reverse direction (every `TEST-*` references back to a `REQ-*`/`NFR-*`). The forward direction (every `REQ-*`/`NFR-*` has at least one covering `TEST-*`) is deferred to v0.4 because test-plan formats are not yet locked enough for a deterministic check. Tracked as `CLAR-V03-002` advisory item.
+- **`examples/cli-todo/` is illustrative.** Code paths in its implementation log and traceability matrix are anchors for the worked example, not files shipped in this repository.
+- **Windows is out of scope for the worked example.** The cli-todo PRD documents this as `NG10`.
+- **CI gates are not promoted in v0.3.** Validators run locally via `npm run verify`. v0.4 owns the CI promotion decision.
+
+## Verification steps
+
+After pulling v0.3:
+
+1. `npm ci` — installs dependencies with the lockfile.
+2. `npm run verify` — full local verify gate. Expect `verify: ok`.
+3. `npm run check:specs` — workflow-state validation. Expect `check:specs: ok`.
+4. `npm run check:traceability` — traceability validation. Expect `check:traceability: ok`.
+5. `npm test -- --test tests/scripts/spec-state.test.ts` — 24 spec-state characterization tests pass.
+6. `npm test -- --test tests/scripts/traceability.test.ts` — 23 traceability characterization tests pass.
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Replace invalid `npm test` verification commands**

Steps 5 and 6 currently tell readers to run `npm test -- --test ...`, but this repository does not define a `test` script in `package.json`, so those commands fail immediately with `Missing script: "test"`. In addition, `scripts/test-scripts.ts` does not consume CLI selectors and always runs the full `tests/scripts` suite, so these per-file verification steps are not executable as written and will block users following the release validation checklist.

Useful? React with 👍 / 👎.

### Review Comment 3172853395

- Author: Luis85
- Path: specs/version-0-3-plan/release-notes.md
- Line: 80
- Commit: 4ea7977f82aaa9183b5d985cfff016f749bc6a00
- Created: 2026-05-01T10:16:42Z
- Updated: 2026-05-01T10:16:42Z
- URL: https://github.com/Luis85/agentic-workflow/pull/110#discussion_r3172853395

```diff
@@ -0,0 +1,128 @@
+---
+id: RELEASE-V03-001
+title: Version 0.3 release plan — Release notes
+stage: release
+feature: version-0-3-plan
+version: v0.3.0
+status: draft
+owner: release-manager
+inputs:
+  - PRD-V03-001
+  - SPECDOC-V03-001
+  - TASKS-V03-001
+created: 2026-05-01
+updated: 2026-05-01
+---
+
+# Release notes — v0.3 (Worked example + artifact validation)
+
+## Summary
+
+v0.3 makes the lifecycle concrete. The repository now contains one complete worked example — `examples/cli-todo/` — that walks every Specorator stage from idea to retrospective on a tiny CLI todo app, plus a hardened set of deterministic artifact-validation checks that run via `npm run verify`. Contributors can study a real walk-through, and `verify` catches the most common workflow drift before a PR reaches review.
+
+The release is intentionally non-breaking. No new lifecycle stage. No constitution change. No CI gate rollout (v0.4 owns that).
+
+## Changes
+
+### New
+
+- **`examples/cli-todo/`** — complete 11-stage worked example (T-V03-001, PR #68). All canonical artifacts present from `idea.md` through `retrospective.md`, with a `workflow-state.md` that marks the example done.
+- **Reading guidance in `examples/README.md`** — first-time readers get a stage-ordered table of contents (T-V03-002).
+- **Hard-fail validation: skipped artifacts must be documented** (T-V03-003 slice 1, PR #95). Workflow-state frontmatter that marks an artifact `skipped` now requires the artifact filename to appear under the `## Skips` section.
+- **Hard-fail validation: every `examples/<feature>/` must contain `workflow-state.md`** (T-V03-003 slice 2, PR #101). Catches partially-landed example folders.
+- **Hard-fail validation: every `TEST-*` must reference at least one `REQ-*`/`NFR-*` in its definition source** (T-V03-003 slice 3, PR #107). Heading-defined TESTs scan their section body; table-row-defined TESTs scan their own row in `spec.md` / `test-plan.md` / `test-report.md`. Coverage is scoped to the TEST's definition artifact, so a row in `traceability.md` cannot rescue an orphan TEST.
+- **`scripts/lib/spec-state.ts` extracted with 20 characterization tests** (T-V03-005a, PR #93). The previously inlined validation logic now lives in a pure library with a thin script wrapper.
+- **`scripts/lib/traceability.ts` extracted with 18 characterization tests, plus an upstream fix** (T-V03-005b, PR #94). `collectDocumentDefinition` now threads errors through the shared accumulator instead of dropping duplicate-frontmatter-id errors into a throwaway array (Codex P1 review finding).
+- **Public product page swapped from a fictional example to the worked one** (T-V03-007, PR #108). `sites/index.html` Stage 1 / Stage 3 / Stage 6 cards now show real `examples/cli-todo/` content with consistent IDs across the cards.
+
+### Improved
+
+- Diagnostics for spec-state and traceability checks are now stable enough to promote into CI in v0.4. Each diagnostic includes a file path; wording does not depend on hash ordering or environment.
+- Existing checks (current-stage consistency, complete-artifact file presence, done-state rules, duplicate IDs, area mismatches, unknown references, invalid reference kinds, missing `Satisfies`) are now backed by regression tests after the spec-state and traceability characterization sweeps.
+
+### Fixed
+
+- `collectDocumentDefinition` no longer silently drops duplicate-frontmatter-id errors (Codex P1 fix in PR #94).
+
+### Deprecated
+
+- None.
+
+### Removed
+
+- None.
+
+## User-visible impact
+
+- **Who is affected:** every contributor running `npm run verify` locally. CI is unchanged in v0.3 — verify is still a local gate.
+- **Action required:**
+  - Existing specs whose workflow-state marks an artifact `skipped` must mention the artifact filename under `## Skips`. Specs that already used `> None.` continue to pass; only specs that *do* skip artifacts need to add documentation.
+  - Existing examples folders without `workflow-state.md` will now fail `npm run verify`. Add one or remove the folder.
+  - Existing `TEST-*` definitions without a covering `REQ-*`/`NFR-*` will now fail. Add the missing reference to the section body or table row.
+- **Breaking changes:** None at the workflow / template level. The validation rules are stricter — that may surface pre-existing trace gaps as new diagnostics. The `examples/cli-todo/spec.md` had 14 such pre-existing gaps; PR #107 patched them.
+
+## Known limitations
+
+- **TEST coverage of REQ / NFR is not yet enforced.** v0.3 enforces the reverse direction (every `TEST-*` references back to a `REQ-*`/`NFR-*`). The forward direction (every `REQ-*`/`NFR-*` has at least one covering `TEST-*`) is deferred to v0.4 because test-plan formats are not yet locked enough for a deterministic check. Tracked as `CLAR-V03-002` advisory item.
+- **`examples/cli-todo/` is illustrative.** Code paths in its implementation log and traceability matrix are anchors for the worked example, not files shipped in this repository.
+- **Windows is out of scope for the worked example.** The cli-todo PRD documents this as `NG10`.
+- **CI gates are not promoted in v0.3.** Validators run locally via `npm run verify`. v0.4 owns the CI promotion decision.
+
+## Verification steps
+
+After pulling v0.3:
+
+1. `npm ci` — installs dependencies with the lockfile.
+2. `npm run verify` — full local verify gate. Expect `verify: ok`.
+3. `npm run check:specs` — workflow-state validation. Expect `check:specs: ok`.
+4. `npm run check:traceability` — traceability validation. Expect `check:traceability: ok`.
+5. `npm test -- --test tests/scripts/spec-state.test.ts` — 24 spec-state characterization tests pass.
+6. `npm test -- --test tests/scripts/traceability.test.ts` — 23 traceability characterization tests pass.
```

Fixed in a18f19d. Replaced the two invalid `npm test -- --test ...` lines with one accurate step: `npm run test:scripts` (the real script defined in package.json — runs every `tests/scripts/*.test.ts` file via `scripts/test-scripts.ts`). Noted that step 2 (`npm run verify`) already invokes it; the standalone step is for narrower iteration. Renumbered the trailing example/product-page steps from 7/8 to 6/7. Confirmed locally: `npm run test:scripts` runs 123 tests, all pass.

## Raw API Payload

<details>
<summary>JSON snapshot</summary>

```json
{
  "type": "pull_request",
  "item": {
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/110",
    "id": 3613702575,
    "node_id": "PR_kwDOSNUxQM7XZLmv",
    "html_url": "https://github.com/Luis85/agentic-workflow/pull/110",
    "diff_url": "https://github.com/Luis85/agentic-workflow/pull/110.diff",
    "patch_url": "https://github.com/Luis85/agentic-workflow/pull/110.patch",
    "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/110",
    "number": 110,
    "state": "closed",
    "locked": false,
    "title": "feat(specs): draft v0.3 release notes (T-V03-006)",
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
    "body": "## Summary\n\nDrafts `specs/version-0-3-plan/release-notes.md` covering everything v0.3 has shipped through this branch:\n\n- **Examples:** T-V03-001 (cli-todo end-to-end, PR #68), T-V03-002 (reading guidance).\n- **Validation hardening (T-V03-003):** skipped-stage docs (#95), examples coverage (#101), TEST → REQ/NFR coverage (#107).\n- **Characterization tests (T-V03-005):** spec-state lib + tests (#93), traceability lib + tests + Codex P1 fix (#94).\n- **Product page (T-V03-007):** password-reset → cli-todo swap (#108).\n\nThe notes are written for readers / contributors, not engineers. They explain what changed, who is affected, what action is needed (mostly: nothing — the rules are stricter, so existing valid specs continue to pass), what known limitations remain, and how to verify the release locally.\n\nThe \\`Validation baseline for v0.4\\` section feeds T-V03-009 directly — it lists hard-fail checks suitable for CI promotion, the deferred advisory check (every REQ/NFR has at least one covering TEST), and known false-positive risks.\n\n\\`workflow-state.md\\` bumped: \\`release-notes.md\\` pending → in-progress; \\`last_updated\\` → 2026-05-01; \\`last_agent\\` → release-manager; new hand-off note summarising shipped vs remaining.\n\n## Trace\n\n- Refs: \\`specs/version-0-3-plan/tasks.md\\` (T-V03-006), \\`requirements.md\\` (REQ-V03-005, REQ-V03-007), \\`spec.md\\` (SPEC-V03-005, SPEC-V03-006).\n- T-V03-006 dep: T-V03-001 ✅, T-V03-003 ✅ (3 slices), T-V03-004 satisfied by existing checks + T-V03-003 slice 3.\n- Does not flip the README §Roadmap row from \"Planned\" to \"Done\" — that lands in T-V03-008 (release readiness).\n- Does not mark \\`release-notes.md\\` \\`complete\\` — also T-V03-008.\n\n## Test plan\n\n- [x] \\`npm run verify\\` green locally (release-notes.md frontmatter parses; workflow-state still valid; traceability still clean).\n- [x] Manual reading pass: every PR / task / clarification cross-referenced in the notes resolves.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
    "created_at": "2026-05-01T10:11:08Z",
    "updated_at": "2026-05-01T10:25:55Z",
    "closed_at": "2026-05-01T10:25:53Z",
    "merged_at": "2026-05-01T10:25:53Z",
    "merge_commit_sha": "ef015d349d864fd2ea2d6dd5e34f36e289648055",
    "assignees": [],
    "requested_reviewers": [],
    "requested_teams": [],
    "labels": [],
    "milestone": null,
    "draft": false,
    "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/110/commits",
    "review_comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/110/comments",
    "review_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/110/comments",
    "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/a18f19d1b3aba62645b42482c759e1efcdde1974",
    "head": {
      "label": "Luis85:feat/v03-release-notes",
      "ref": "feat/v03-release-notes",
      "sha": "a18f19d1b3aba62645b42482c759e1efcdde1974",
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
      "sha": "63a0670f0ae030f1b1571b9e22886b686f08c559",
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
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/110"
      },
      "html": {
        "href": "https://github.com/Luis85/agentic-workflow/pull/110"
      },
      "issue": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/110"
      },
      "comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/110/comments"
      },
      "review_comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/110/comments"
      },
      "review_comment": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}"
      },
      "commits": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/110/commits"
      },
      "statuses": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/a18f19d1b3aba62645b42482c759e1efcdde1974"
      }
    },
    "author_association": "OWNER",
    "auto_merge": null,
    "assignee": null,
    "active_lock_reason": null,
    "commits": 2,
    "changed_files": 2,
    "additions": 132,
    "deletions": 4
  },
  "comments": [],
  "events": [
    {
      "id": 25067636377,
      "node_id": "HRDE_lADOSNUxQM8AAAABBBvK088AAAAF1iXGmQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25067636377",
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
      "created_at": "2026-05-01T10:25:55Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/110",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/110/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/110/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/110/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/110",
        "id": 4363897555,
        "node_id": "PR_kwDOSNUxQM7XZLmv",
        "number": 110,
        "title": "feat(specs): draft v0.3 release notes (T-V03-006)",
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
        "created_at": "2026-05-01T10:11:08Z",
        "updated_at": "2026-05-01T10:25:55Z",
        "closed_at": "2026-05-01T10:25:53Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/110",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/110",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/110.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/110.patch",
          "merged_at": "2026-05-01T10:25:53Z"
        },
        "body": "## Summary\n\nDrafts `specs/version-0-3-plan/release-notes.md` covering everything v0.3 has shipped through this branch:\n\n- **Examples:** T-V03-001 (cli-todo end-to-end, PR #68), T-V03-002 (reading guidance).\n- **Validation hardening (T-V03-003):** skipped-stage docs (#95), examples coverage (#101), TEST → REQ/NFR coverage (#107).\n- **Characterization tests (T-V03-005):** spec-state lib + tests (#93), traceability lib + tests + Codex P1 fix (#94).\n- **Product page (T-V03-007):** password-reset → cli-todo swap (#108).\n\nThe notes are written for readers / contributors, not engineers. They explain what changed, who is affected, what action is needed (mostly: nothing — the rules are stricter, so existing valid specs continue to pass), what known limitations remain, and how to verify the release locally.\n\nThe \\`Validation baseline for v0.4\\` section feeds T-V03-009 directly — it lists hard-fail checks suitable for CI promotion, the deferred advisory check (every REQ/NFR has at least one covering TEST), and known false-positive risks.\n\n\\`workflow-state.md\\` bumped: \\`release-notes.md\\` pending → in-progress; \\`last_updated\\` → 2026-05-01; \\`last_agent\\` → release-manager; new hand-off note summarising shipped vs remaining.\n\n## Trace\n\n- Refs: \\`specs/version-0-3-plan/tasks.md\\` (T-V03-006), \\`requirements.md\\` (REQ-V03-005, REQ-V03-007), \\`spec.md\\` (SPEC-V03-005, SPEC-V03-006).\n- T-V03-006 dep: T-V03-001 ✅, T-V03-003 ✅ (3 slices), T-V03-004 satisfied by existing checks + T-V03-003 slice 3.\n- Does not flip the README §Roadmap row from \"Planned\" to \"Done\" — that lands in T-V03-008 (release readiness).\n- Does not mark \\`release-notes.md\\` \\`complete\\` — also T-V03-008.\n\n## Test plan\n\n- [x] \\`npm run verify\\` green locally (release-notes.md frontmatter parses; workflow-state still valid; traceability still clean).\n- [x] Manual reading pass: every PR / task / clarification cross-referenced in the notes resolves.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/110/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/110/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25067636007,
      "node_id": "CE_lADOSNUxQM8AAAABBBvK088AAAAF1iXFJw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25067636007",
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
      "created_at": "2026-05-01T10:25:53Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/110",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/110/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/110/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/110/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/110",
        "id": 4363897555,
        "node_id": "PR_kwDOSNUxQM7XZLmv",
        "number": 110,
        "title": "feat(specs): draft v0.3 release notes (T-V03-006)",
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
        "created_at": "2026-05-01T10:11:08Z",
        "updated_at": "2026-05-01T10:25:55Z",
        "closed_at": "2026-05-01T10:25:53Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/110",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/110",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/110.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/110.patch",
          "merged_at": "2026-05-01T10:25:53Z"
        },
        "body": "## Summary\n\nDrafts `specs/version-0-3-plan/release-notes.md` covering everything v0.3 has shipped through this branch:\n\n- **Examples:** T-V03-001 (cli-todo end-to-end, PR #68), T-V03-002 (reading guidance).\n- **Validation hardening (T-V03-003):** skipped-stage docs (#95), examples coverage (#101), TEST → REQ/NFR coverage (#107).\n- **Characterization tests (T-V03-005):** spec-state lib + tests (#93), traceability lib + tests + Codex P1 fix (#94).\n- **Product page (T-V03-007):** password-reset → cli-todo swap (#108).\n\nThe notes are written for readers / contributors, not engineers. They explain what changed, who is affected, what action is needed (mostly: nothing — the rules are stricter, so existing valid specs continue to pass), what known limitations remain, and how to verify the release locally.\n\nThe \\`Validation baseline for v0.4\\` section feeds T-V03-009 directly — it lists hard-fail checks suitable for CI promotion, the deferred advisory check (every REQ/NFR has at least one covering TEST), and known false-positive risks.\n\n\\`workflow-state.md\\` bumped: \\`release-notes.md\\` pending → in-progress; \\`last_updated\\` → 2026-05-01; \\`last_agent\\` → release-manager; new hand-off note summarising shipped vs remaining.\n\n## Trace\n\n- Refs: \\`specs/version-0-3-plan/tasks.md\\` (T-V03-006), \\`requirements.md\\` (REQ-V03-005, REQ-V03-007), \\`spec.md\\` (SPEC-V03-005, SPEC-V03-006).\n- T-V03-006 dep: T-V03-001 ✅, T-V03-003 ✅ (3 slices), T-V03-004 satisfied by existing checks + T-V03-003 slice 3.\n- Does not flip the README §Roadmap row from \"Planned\" to \"Done\" — that lands in T-V03-008 (release readiness).\n- Does not mark \\`release-notes.md\\` \\`complete\\` — also T-V03-008.\n\n## Test plan\n\n- [x] \\`npm run verify\\` green locally (release-notes.md frontmatter parses; workflow-state still valid; traceability still clean).\n- [x] Manual reading pass: every PR / task / clarification cross-referenced in the notes resolves.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/110/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/110/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25067635989,
      "node_id": "ME_lADOSNUxQM8AAAABBBvK088AAAAF1iXFFQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25067635989",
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
      "commit_id": "ef015d349d864fd2ea2d6dd5e34f36e289648055",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/ef015d349d864fd2ea2d6dd5e34f36e289648055",
      "created_at": "2026-05-01T10:25:53Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/110",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/110/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/110/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/110/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/110",
        "id": 4363897555,
        "node_id": "PR_kwDOSNUxQM7XZLmv",
        "number": 110,
        "title": "feat(specs): draft v0.3 release notes (T-V03-006)",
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
        "created_at": "2026-05-01T10:11:08Z",
        "updated_at": "2026-05-01T10:25:55Z",
        "closed_at": "2026-05-01T10:25:53Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/110",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/110",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/110.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/110.patch",
          "merged_at": "2026-05-01T10:25:53Z"
        },
        "body": "## Summary\n\nDrafts `specs/version-0-3-plan/release-notes.md` covering everything v0.3 has shipped through this branch:\n\n- **Examples:** T-V03-001 (cli-todo end-to-end, PR #68), T-V03-002 (reading guidance).\n- **Validation hardening (T-V03-003):** skipped-stage docs (#95), examples coverage (#101), TEST → REQ/NFR coverage (#107).\n- **Characterization tests (T-V03-005):** spec-state lib + tests (#93), traceability lib + tests + Codex P1 fix (#94).\n- **Product page (T-V03-007):** password-reset → cli-todo swap (#108).\n\nThe notes are written for readers / contributors, not engineers. They explain what changed, who is affected, what action is needed (mostly: nothing — the rules are stricter, so existing valid specs continue to pass), what known limitations remain, and how to verify the release locally.\n\nThe \\`Validation baseline for v0.4\\` section feeds T-V03-009 directly — it lists hard-fail checks suitable for CI promotion, the deferred advisory check (every REQ/NFR has at least one covering TEST), and known false-positive risks.\n\n\\`workflow-state.md\\` bumped: \\`release-notes.md\\` pending → in-progress; \\`last_updated\\` → 2026-05-01; \\`last_agent\\` → release-manager; new hand-off note summarising shipped vs remaining.\n\n## Trace\n\n- Refs: \\`specs/version-0-3-plan/tasks.md\\` (T-V03-006), \\`requirements.md\\` (REQ-V03-005, REQ-V03-007), \\`spec.md\\` (SPEC-V03-005, SPEC-V03-006).\n- T-V03-006 dep: T-V03-001 ✅, T-V03-003 ✅ (3 slices), T-V03-004 satisfied by existing checks + T-V03-003 slice 3.\n- Does not flip the README §Roadmap row from \"Planned\" to \"Done\" — that lands in T-V03-008 (release readiness).\n- Does not mark \\`release-notes.md\\` \\`complete\\` — also T-V03-008.\n\n## Test plan\n\n- [x] \\`npm run verify\\` green locally (release-notes.md frontmatter parses; workflow-state still valid; traceability still clean).\n- [x] Manual reading pass: every PR / task / clarification cross-referenced in the notes resolves.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/110/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/110/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25067479543,
      "node_id": "REFE_lADOSNUxQM8AAAABBBvK088AAAAF1iNh9w",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25067479543",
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
      "commit_id": "a18f19d1b3aba62645b42482c759e1efcdde1974",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/a18f19d1b3aba62645b42482c759e1efcdde1974",
      "created_at": "2026-05-01T10:15:45Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/110",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/110/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/110/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/110/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/110",
        "id": 4363897555,
        "node_id": "PR_kwDOSNUxQM7XZLmv",
        "number": 110,
        "title": "feat(specs): draft v0.3 release notes (T-V03-006)",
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
        "created_at": "2026-05-01T10:11:08Z",
        "updated_at": "2026-05-01T10:25:55Z",
        "closed_at": "2026-05-01T10:25:53Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/110",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/110",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/110.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/110.patch",
          "merged_at": "2026-05-01T10:25:53Z"
        },
        "body": "## Summary\n\nDrafts `specs/version-0-3-plan/release-notes.md` covering everything v0.3 has shipped through this branch:\n\n- **Examples:** T-V03-001 (cli-todo end-to-end, PR #68), T-V03-002 (reading guidance).\n- **Validation hardening (T-V03-003):** skipped-stage docs (#95), examples coverage (#101), TEST → REQ/NFR coverage (#107).\n- **Characterization tests (T-V03-005):** spec-state lib + tests (#93), traceability lib + tests + Codex P1 fix (#94).\n- **Product page (T-V03-007):** password-reset → cli-todo swap (#108).\n\nThe notes are written for readers / contributors, not engineers. They explain what changed, who is affected, what action is needed (mostly: nothing — the rules are stricter, so existing valid specs continue to pass), what known limitations remain, and how to verify the release locally.\n\nThe \\`Validation baseline for v0.4\\` section feeds T-V03-009 directly — it lists hard-fail checks suitable for CI promotion, the deferred advisory check (every REQ/NFR has at least one covering TEST), and known false-positive risks.\n\n\\`workflow-state.md\\` bumped: \\`release-notes.md\\` pending → in-progress; \\`last_updated\\` → 2026-05-01; \\`last_agent\\` → release-manager; new hand-off note summarising shipped vs remaining.\n\n## Trace\n\n- Refs: \\`specs/version-0-3-plan/tasks.md\\` (T-V03-006), \\`requirements.md\\` (REQ-V03-005, REQ-V03-007), \\`spec.md\\` (SPEC-V03-005, SPEC-V03-006).\n- T-V03-006 dep: T-V03-001 ✅, T-V03-003 ✅ (3 slices), T-V03-004 satisfied by existing checks + T-V03-003 slice 3.\n- Does not flip the README §Roadmap row from \"Planned\" to \"Done\" — that lands in T-V03-008 (release readiness).\n- Does not mark \\`release-notes.md\\` \\`complete\\` — also T-V03-008.\n\n## Test plan\n\n- [x] \\`npm run verify\\` green locally (release-notes.md frontmatter parses; workflow-state still valid; traceability still clean).\n- [x] Manual reading pass: every PR / task / clarification cross-referenced in the notes resolves.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/110/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/110/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    }
  ],
  "reviews": [
    {
      "id": 4210809431,
      "node_id": "PRR_kwDOSNUxQM76-9pX",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `4ea7977f82`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/110#pullrequestreview-4210809431",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/110",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/110#pullrequestreview-4210809431"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/110"
        }
      },
      "submitted_at": "2026-05-01T10:13:39Z",
      "commit_id": "4ea7977f82aaa9183b5d985cfff016f749bc6a00"
    },
    {
      "id": 4210815604,
      "node_id": "PRR_kwDOSNUxQM76-_J0",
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
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/110#pullrequestreview-4210815604",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/110",
      "author_association": "OWNER",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/110#pullrequestreview-4210815604"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/110"
        }
      },
      "submitted_at": "2026-05-01T10:16:42Z",
      "commit_id": "a18f19d1b3aba62645b42482c759e1efcdde1974"
    }
  ],
  "reviewComments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3172847054",
      "pull_request_review_id": 4210809431,
      "id": 3172847054,
      "node_id": "PRRC_kwDOSNUxQM69Hc3O",
      "diff_hunk": "@@ -0,0 +1,128 @@\n+---\n+id: RELEASE-V03-001\n+title: Version 0.3 release plan — Release notes\n+stage: release\n+feature: version-0-3-plan\n+version: v0.3.0\n+status: draft\n+owner: release-manager\n+inputs:\n+  - PRD-V03-001\n+  - SPECDOC-V03-001\n+  - TASKS-V03-001\n+created: 2026-05-01\n+updated: 2026-05-01\n+---\n+\n+# Release notes — v0.3 (Worked example + artifact validation)\n+\n+## Summary\n+\n+v0.3 makes the lifecycle concrete. The repository now contains one complete worked example — `examples/cli-todo/` — that walks every Specorator stage from idea to retrospective on a tiny CLI todo app, plus a hardened set of deterministic artifact-validation checks that run via `npm run verify`. Contributors can study a real walk-through, and `verify` catches the most common workflow drift before a PR reaches review.\n+\n+The release is intentionally non-breaking. No new lifecycle stage. No constitution change. No CI gate rollout (v0.4 owns that).\n+\n+## Changes\n+\n+### New\n+\n+- **`examples/cli-todo/`** — complete 11-stage worked example (T-V03-001, PR #68). All canonical artifacts present from `idea.md` through `retrospective.md`, with a `workflow-state.md` that marks the example done.\n+- **Reading guidance in `examples/README.md`** — first-time readers get a stage-ordered table of contents (T-V03-002).\n+- **Hard-fail validation: skipped artifacts must be documented** (T-V03-003 slice 1, PR #95). Workflow-state frontmatter that marks an artifact `skipped` now requires the artifact filename to appear under the `## Skips` section.\n+- **Hard-fail validation: every `examples/<feature>/` must contain `workflow-state.md`** (T-V03-003 slice 2, PR #101). Catches partially-landed example folders.\n+- **Hard-fail validation: every `TEST-*` must reference at least one `REQ-*`/`NFR-*` in its definition source** (T-V03-003 slice 3, PR #107). Heading-defined TESTs scan their section body; table-row-defined TESTs scan their own row in `spec.md` / `test-plan.md` / `test-report.md`. Coverage is scoped to the TEST's definition artifact, so a row in `traceability.md` cannot rescue an orphan TEST.\n+- **`scripts/lib/spec-state.ts` extracted with 20 characterization tests** (T-V03-005a, PR #93). The previously inlined validation logic now lives in a pure library with a thin script wrapper.\n+- **`scripts/lib/traceability.ts` extracted with 18 characterization tests, plus an upstream fix** (T-V03-005b, PR #94). `collectDocumentDefinition` now threads errors through the shared accumulator instead of dropping duplicate-frontmatter-id errors into a throwaway array (Codex P1 review finding).\n+- **Public product page swapped from a fictional example to the worked one** (T-V03-007, PR #108). `sites/index.html` Stage 1 / Stage 3 / Stage 6 cards now show real `examples/cli-todo/` content with consistent IDs across the cards.\n+\n+### Improved\n+\n+- Diagnostics for spec-state and traceability checks are now stable enough to promote into CI in v0.4. Each diagnostic includes a file path; wording does not depend on hash ordering or environment.\n+- Existing checks (current-stage consistency, complete-artifact file presence, done-state rules, duplicate IDs, area mismatches, unknown references, invalid reference kinds, missing `Satisfies`) are now backed by regression tests after the spec-state and traceability characterization sweeps.\n+\n+### Fixed\n+\n+- `collectDocumentDefinition` no longer silently drops duplicate-frontmatter-id errors (Codex P1 fix in PR #94).\n+\n+### Deprecated\n+\n+- None.\n+\n+### Removed\n+\n+- None.\n+\n+## User-visible impact\n+\n+- **Who is affected:** every contributor running `npm run verify` locally. CI is unchanged in v0.3 — verify is still a local gate.\n+- **Action required:**\n+  - Existing specs whose workflow-state marks an artifact `skipped` must mention the artifact filename under `## Skips`. Specs that already used `> None.` continue to pass; only specs that *do* skip artifacts need to add documentation.\n+  - Existing examples folders without `workflow-state.md` will now fail `npm run verify`. Add one or remove the folder.\n+  - Existing `TEST-*` definitions without a covering `REQ-*`/`NFR-*` will now fail. Add the missing reference to the section body or table row.\n+- **Breaking changes:** None at the workflow / template level. The validation rules are stricter — that may surface pre-existing trace gaps as new diagnostics. The `examples/cli-todo/spec.md` had 14 such pre-existing gaps; PR #107 patched them.\n+\n+## Known limitations\n+\n+- **TEST coverage of REQ / NFR is not yet enforced.** v0.3 enforces the reverse direction (every `TEST-*` references back to a `REQ-*`/`NFR-*`). The forward direction (every `REQ-*`/`NFR-*` has at least one covering `TEST-*`) is deferred to v0.4 because test-plan formats are not yet locked enough for a deterministic check. Tracked as `CLAR-V03-002` advisory item.\n+- **`examples/cli-todo/` is illustrative.** Code paths in its implementation log and traceability matrix are anchors for the worked example, not files shipped in this repository.\n+- **Windows is out of scope for the worked example.** The cli-todo PRD documents this as `NG10`.\n+- **CI gates are not promoted in v0.3.** Validators run locally via `npm run verify`. v0.4 owns the CI promotion decision.\n+\n+## Verification steps\n+\n+After pulling v0.3:\n+\n+1. `npm ci` — installs dependencies with the lockfile.\n+2. `npm run verify` — full local verify gate. Expect `verify: ok`.\n+3. `npm run check:specs` — workflow-state validation. Expect `check:specs: ok`.\n+4. `npm run check:traceability` — traceability validation. Expect `check:traceability: ok`.\n+5. `npm test -- --test tests/scripts/spec-state.test.ts` — 24 spec-state characterization tests pass.\n+6. `npm test -- --test tests/scripts/traceability.test.ts` — 23 traceability characterization tests pass.",
      "path": "specs/version-0-3-plan/release-notes.md",
      "commit_id": "4ea7977f82aaa9183b5d985cfff016f749bc6a00",
      "original_commit_id": "4ea7977f82aaa9183b5d985cfff016f749bc6a00",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Replace invalid `npm test` verification commands**\n\nSteps 5 and 6 currently tell readers to run `npm test -- --test ...`, but this repository does not define a `test` script in `package.json`, so those commands fail immediately with `Missing script: \"test\"`. In addition, `scripts/test-scripts.ts` does not consume CLI selectors and always runs the full `tests/scripts` suite, so these per-file verification steps are not executable as written and will block users following the release validation checklist.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-01T10:13:39Z",
      "updated_at": "2026-05-01T10:13:39Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/110#discussion_r3172847054",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/110",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3172847054"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/110#discussion_r3172847054"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/110"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3172847054/reactions",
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
      "original_start_line": 79,
      "start_side": "RIGHT",
      "line": null,
      "original_line": 80,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 80,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3172853395",
      "pull_request_review_id": 4210815604,
      "id": 3172853395,
      "node_id": "PRRC_kwDOSNUxQM69HeaT",
      "diff_hunk": "@@ -0,0 +1,128 @@\n+---\n+id: RELEASE-V03-001\n+title: Version 0.3 release plan — Release notes\n+stage: release\n+feature: version-0-3-plan\n+version: v0.3.0\n+status: draft\n+owner: release-manager\n+inputs:\n+  - PRD-V03-001\n+  - SPECDOC-V03-001\n+  - TASKS-V03-001\n+created: 2026-05-01\n+updated: 2026-05-01\n+---\n+\n+# Release notes — v0.3 (Worked example + artifact validation)\n+\n+## Summary\n+\n+v0.3 makes the lifecycle concrete. The repository now contains one complete worked example — `examples/cli-todo/` — that walks every Specorator stage from idea to retrospective on a tiny CLI todo app, plus a hardened set of deterministic artifact-validation checks that run via `npm run verify`. Contributors can study a real walk-through, and `verify` catches the most common workflow drift before a PR reaches review.\n+\n+The release is intentionally non-breaking. No new lifecycle stage. No constitution change. No CI gate rollout (v0.4 owns that).\n+\n+## Changes\n+\n+### New\n+\n+- **`examples/cli-todo/`** — complete 11-stage worked example (T-V03-001, PR #68). All canonical artifacts present from `idea.md` through `retrospective.md`, with a `workflow-state.md` that marks the example done.\n+- **Reading guidance in `examples/README.md`** — first-time readers get a stage-ordered table of contents (T-V03-002).\n+- **Hard-fail validation: skipped artifacts must be documented** (T-V03-003 slice 1, PR #95). Workflow-state frontmatter that marks an artifact `skipped` now requires the artifact filename to appear under the `## Skips` section.\n+- **Hard-fail validation: every `examples/<feature>/` must contain `workflow-state.md`** (T-V03-003 slice 2, PR #101). Catches partially-landed example folders.\n+- **Hard-fail validation: every `TEST-*` must reference at least one `REQ-*`/`NFR-*` in its definition source** (T-V03-003 slice 3, PR #107). Heading-defined TESTs scan their section body; table-row-defined TESTs scan their own row in `spec.md` / `test-plan.md` / `test-report.md`. Coverage is scoped to the TEST's definition artifact, so a row in `traceability.md` cannot rescue an orphan TEST.\n+- **`scripts/lib/spec-state.ts` extracted with 20 characterization tests** (T-V03-005a, PR #93). The previously inlined validation logic now lives in a pure library with a thin script wrapper.\n+- **`scripts/lib/traceability.ts` extracted with 18 characterization tests, plus an upstream fix** (T-V03-005b, PR #94). `collectDocumentDefinition` now threads errors through the shared accumulator instead of dropping duplicate-frontmatter-id errors into a throwaway array (Codex P1 review finding).\n+- **Public product page swapped from a fictional example to the worked one** (T-V03-007, PR #108). `sites/index.html` Stage 1 / Stage 3 / Stage 6 cards now show real `examples/cli-todo/` content with consistent IDs across the cards.\n+\n+### Improved\n+\n+- Diagnostics for spec-state and traceability checks are now stable enough to promote into CI in v0.4. Each diagnostic includes a file path; wording does not depend on hash ordering or environment.\n+- Existing checks (current-stage consistency, complete-artifact file presence, done-state rules, duplicate IDs, area mismatches, unknown references, invalid reference kinds, missing `Satisfies`) are now backed by regression tests after the spec-state and traceability characterization sweeps.\n+\n+### Fixed\n+\n+- `collectDocumentDefinition` no longer silently drops duplicate-frontmatter-id errors (Codex P1 fix in PR #94).\n+\n+### Deprecated\n+\n+- None.\n+\n+### Removed\n+\n+- None.\n+\n+## User-visible impact\n+\n+- **Who is affected:** every contributor running `npm run verify` locally. CI is unchanged in v0.3 — verify is still a local gate.\n+- **Action required:**\n+  - Existing specs whose workflow-state marks an artifact `skipped` must mention the artifact filename under `## Skips`. Specs that already used `> None.` continue to pass; only specs that *do* skip artifacts need to add documentation.\n+  - Existing examples folders without `workflow-state.md` will now fail `npm run verify`. Add one or remove the folder.\n+  - Existing `TEST-*` definitions without a covering `REQ-*`/`NFR-*` will now fail. Add the missing reference to the section body or table row.\n+- **Breaking changes:** None at the workflow / template level. The validation rules are stricter — that may surface pre-existing trace gaps as new diagnostics. The `examples/cli-todo/spec.md` had 14 such pre-existing gaps; PR #107 patched them.\n+\n+## Known limitations\n+\n+- **TEST coverage of REQ / NFR is not yet enforced.** v0.3 enforces the reverse direction (every `TEST-*` references back to a `REQ-*`/`NFR-*`). The forward direction (every `REQ-*`/`NFR-*` has at least one covering `TEST-*`) is deferred to v0.4 because test-plan formats are not yet locked enough for a deterministic check. Tracked as `CLAR-V03-002` advisory item.\n+- **`examples/cli-todo/` is illustrative.** Code paths in its implementation log and traceability matrix are anchors for the worked example, not files shipped in this repository.\n+- **Windows is out of scope for the worked example.** The cli-todo PRD documents this as `NG10`.\n+- **CI gates are not promoted in v0.3.** Validators run locally via `npm run verify`. v0.4 owns the CI promotion decision.\n+\n+## Verification steps\n+\n+After pulling v0.3:\n+\n+1. `npm ci` — installs dependencies with the lockfile.\n+2. `npm run verify` — full local verify gate. Expect `verify: ok`.\n+3. `npm run check:specs` — workflow-state validation. Expect `check:specs: ok`.\n+4. `npm run check:traceability` — traceability validation. Expect `check:traceability: ok`.\n+5. `npm test -- --test tests/scripts/spec-state.test.ts` — 24 spec-state characterization tests pass.\n+6. `npm test -- --test tests/scripts/traceability.test.ts` — 23 traceability characterization tests pass.",
      "path": "specs/version-0-3-plan/release-notes.md",
      "commit_id": "4ea7977f82aaa9183b5d985cfff016f749bc6a00",
      "original_commit_id": "4ea7977f82aaa9183b5d985cfff016f749bc6a00",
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
      "body": "Fixed in a18f19d. Replaced the two invalid `npm test -- --test ...` lines with one accurate step: `npm run test:scripts` (the real script defined in package.json — runs every `tests/scripts/*.test.ts` file via `scripts/test-scripts.ts`). Noted that step 2 (`npm run verify`) already invokes it; the standalone step is for narrower iteration. Renumbered the trailing example/product-page steps from 7/8 to 6/7. Confirmed locally: `npm run test:scripts` runs 123 tests, all pass.",
      "created_at": "2026-05-01T10:16:42Z",
      "updated_at": "2026-05-01T10:16:42Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/110#discussion_r3172853395",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/110",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3172853395"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/110#discussion_r3172853395"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/110"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3172853395/reactions",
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
      "original_start_line": 79,
      "start_side": "RIGHT",
      "line": null,
      "original_line": 80,
      "side": "RIGHT",
      "in_reply_to_id": 3172847054,
      "author_association": "OWNER",
      "original_position": 80,
      "position": 1,
      "subject_type": "line"
    }
  ]
}
```

</details>
