---
number: 321
kind: issue
type: issue
type_locked: false
title: "fix(traceability): warn on TEST-* IDs in Satisfies fields with named error"
aliases:
  - "fix(traceability): warn on TEST-* IDs in Satisfies fields with named error"
state: closed
state_reason: completed
url: https://github.com/Luis85/agentic-workflow/issues/321
author: Luis85
labels:
  - enhancement
  - area:scripts
  - P3
milestone: null
assignees: []
created_at: 2026-05-06T18:34:48Z
updated_at: 2026-05-06T19:56:09Z
closed_at: 2026-05-06T19:56:09Z
comments_count: 0
events_count: 5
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

# fix(traceability): warn on TEST-* IDs in Satisfies fields with named error

Source: https://github.com/Luis85/agentic-workflow/issues/321

## Body

## Context

Surfaced as DEFECT-VITEST-002 during the `adopt-vitest` lifecycle (PR #313, retro #315). The traceability validator (`scripts/check-traceability.ts`) only accepts `REQ-*`, `NFR-*`, `SPEC-*` in tasks.md `Satisfies` fields, but the failure mode at first encounter is a generic per-row error that doesn't tell the author *why* `TEST-VITEST-NNN` is rejected.

## Goal

Make the violation self-explanatory: when a `Satisfies` field contains a `TEST-*` (or other unaccepted prefix), emit a named error with remediation guidance ("TEST IDs are not allowed in `Satisfies`; reference them in prose or use the spec.md TEST table column convention").

## Acceptance

- `scripts/check-traceability.ts` emits a `BAD_SATISFIES_PREFIX` (or similar) error class with a fix-it message naming the offending prefix.
- `docs/traceability.md` documents the accepted prefixes for `Satisfies` and the rationale.
- Existing valid traceability still passes.

## Source

Specorator-improvement proposal A1 from `specs/adopt-vitest/retrospective.md`.

## References

- PR #313 — DEFECT-VITEST-002 origin.
- PR #315 — retrospective filing.
- `scripts/check-traceability.ts`
- `docs/traceability.md`

## Comments
_No comments._

## Issue Events

```json
[
  {
    "id": 25233965796,
    "node_id": "REFE_lADOSNUxQM8AAAABBeB8o88AAAAF4A_C5A",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25233965796",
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
    "commit_id": "308ee7151c6531fbca79dccc737718eb8fd1e4b9",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/308ee7151c6531fbca79dccc737718eb8fd1e4b9",
    "created_at": "2026-05-06T19:56:09Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/321",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/321/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/321/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/321/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/321",
      "id": 4393565347,
      "node_id": "I_kwDOSNUxQM8AAAABBeB8ow",
      "number": 321,
      "title": "fix(traceability): warn on TEST-* IDs in Satisfies fields with named error",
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
      "created_at": "2026-05-06T18:34:48Z",
      "updated_at": "2026-05-06T19:56:09Z",
      "closed_at": "2026-05-06T19:56:09Z",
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
      "body": "## Context\n\nSurfaced as DEFECT-VITEST-002 during the `adopt-vitest` lifecycle (PR #313, retro #315). The traceability validator (`scripts/check-traceability.ts`) only accepts `REQ-*`, `NFR-*`, `SPEC-*` in tasks.md `Satisfies` fields, but the failure mode at first encounter is a generic per-row error that doesn't tell the author *why* `TEST-VITEST-NNN` is rejected.\n\n## Goal\n\nMake the violation self-explanatory: when a `Satisfies` field contains a `TEST-*` (or other unaccepted prefix), emit a named error with remediation guidance (\"TEST IDs are not allowed in `Satisfies`; reference them in prose or use the spec.md TEST table column convention\").\n\n## Acceptance\n\n- `scripts/check-traceability.ts` emits a `BAD_SATISFIES_PREFIX` (or similar) error class with a fix-it message naming the offending prefix.\n- `docs/traceability.md` documents the accepted prefixes for `Satisfies` and the rationale.\n- Existing valid traceability still passes.\n\n## Source\n\nSpecorator-improvement proposal A1 from `specs/adopt-vitest/retrospective.md`.\n\n## References\n\n- PR #313 — DEFECT-VITEST-002 origin.\n- PR #315 — retrospective filing.\n- `scripts/check-traceability.ts`\n- `docs/traceability.md`",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/321/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/321/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25233965752,
    "node_id": "CE_lADOSNUxQM8AAAABBeB8o88AAAAF4A_CuA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25233965752",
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
    "created_at": "2026-05-06T19:56:09Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/321",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/321/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/321/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/321/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/321",
      "id": 4393565347,
      "node_id": "I_kwDOSNUxQM8AAAABBeB8ow",
      "number": 321,
      "title": "fix(traceability): warn on TEST-* IDs in Satisfies fields with named error",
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
      "created_at": "2026-05-06T18:34:48Z",
      "updated_at": "2026-05-06T19:56:09Z",
      "closed_at": "2026-05-06T19:56:09Z",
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
      "body": "## Context\n\nSurfaced as DEFECT-VITEST-002 during the `adopt-vitest` lifecycle (PR #313, retro #315). The traceability validator (`scripts/check-traceability.ts`) only accepts `REQ-*`, `NFR-*`, `SPEC-*` in tasks.md `Satisfies` fields, but the failure mode at first encounter is a generic per-row error that doesn't tell the author *why* `TEST-VITEST-NNN` is rejected.\n\n## Goal\n\nMake the violation self-explanatory: when a `Satisfies` field contains a `TEST-*` (or other unaccepted prefix), emit a named error with remediation guidance (\"TEST IDs are not allowed in `Satisfies`; reference them in prose or use the spec.md TEST table column convention\").\n\n## Acceptance\n\n- `scripts/check-traceability.ts` emits a `BAD_SATISFIES_PREFIX` (or similar) error class with a fix-it message naming the offending prefix.\n- `docs/traceability.md` documents the accepted prefixes for `Satisfies` and the rationale.\n- Existing valid traceability still passes.\n\n## Source\n\nSpecorator-improvement proposal A1 from `specs/adopt-vitest/retrospective.md`.\n\n## References\n\n- PR #313 — DEFECT-VITEST-002 origin.\n- PR #315 — retrospective filing.\n- `scripts/check-traceability.ts`\n- `docs/traceability.md`",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/321/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/321/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25231412181,
    "node_id": "LE_lADOSNUxQM8AAAABBeB8o88AAAAF3-jL1Q",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25231412181",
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
    "created_at": "2026-05-06T18:34:51Z",
    "label": {
      "name": "P3",
      "color": "fbca04"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/321",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/321/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/321/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/321/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/321",
      "id": 4393565347,
      "node_id": "I_kwDOSNUxQM8AAAABBeB8ow",
      "number": 321,
      "title": "fix(traceability): warn on TEST-* IDs in Satisfies fields with named error",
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
      "created_at": "2026-05-06T18:34:48Z",
      "updated_at": "2026-05-06T19:56:09Z",
      "closed_at": "2026-05-06T19:56:09Z",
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
      "body": "## Context\n\nSurfaced as DEFECT-VITEST-002 during the `adopt-vitest` lifecycle (PR #313, retro #315). The traceability validator (`scripts/check-traceability.ts`) only accepts `REQ-*`, `NFR-*`, `SPEC-*` in tasks.md `Satisfies` fields, but the failure mode at first encounter is a generic per-row error that doesn't tell the author *why* `TEST-VITEST-NNN` is rejected.\n\n## Goal\n\nMake the violation self-explanatory: when a `Satisfies` field contains a `TEST-*` (or other unaccepted prefix), emit a named error with remediation guidance (\"TEST IDs are not allowed in `Satisfies`; reference them in prose or use the spec.md TEST table column convention\").\n\n## Acceptance\n\n- `scripts/check-traceability.ts` emits a `BAD_SATISFIES_PREFIX` (or similar) error class with a fix-it message naming the offending prefix.\n- `docs/traceability.md` documents the accepted prefixes for `Satisfies` and the rationale.\n- Existing valid traceability still passes.\n\n## Source\n\nSpecorator-improvement proposal A1 from `specs/adopt-vitest/retrospective.md`.\n\n## References\n\n- PR #313 — DEFECT-VITEST-002 origin.\n- PR #315 — retrospective filing.\n- `scripts/check-traceability.ts`\n- `docs/traceability.md`",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/321/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/321/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25231412080,
    "node_id": "LE_lADOSNUxQM8AAAABBeB8o88AAAAF3-jLcA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25231412080",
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
    "created_at": "2026-05-06T18:34:50Z",
    "label": {
      "name": "area:scripts",
      "color": "5319e7"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/321",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/321/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/321/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/321/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/321",
      "id": 4393565347,
      "node_id": "I_kwDOSNUxQM8AAAABBeB8ow",
      "number": 321,
      "title": "fix(traceability): warn on TEST-* IDs in Satisfies fields with named error",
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
      "created_at": "2026-05-06T18:34:48Z",
      "updated_at": "2026-05-06T19:56:09Z",
      "closed_at": "2026-05-06T19:56:09Z",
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
      "body": "## Context\n\nSurfaced as DEFECT-VITEST-002 during the `adopt-vitest` lifecycle (PR #313, retro #315). The traceability validator (`scripts/check-traceability.ts`) only accepts `REQ-*`, `NFR-*`, `SPEC-*` in tasks.md `Satisfies` fields, but the failure mode at first encounter is a generic per-row error that doesn't tell the author *why* `TEST-VITEST-NNN` is rejected.\n\n## Goal\n\nMake the violation self-explanatory: when a `Satisfies` field contains a `TEST-*` (or other unaccepted prefix), emit a named error with remediation guidance (\"TEST IDs are not allowed in `Satisfies`; reference them in prose or use the spec.md TEST table column convention\").\n\n## Acceptance\n\n- `scripts/check-traceability.ts` emits a `BAD_SATISFIES_PREFIX` (or similar) error class with a fix-it message naming the offending prefix.\n- `docs/traceability.md` documents the accepted prefixes for `Satisfies` and the rationale.\n- Existing valid traceability still passes.\n\n## Source\n\nSpecorator-improvement proposal A1 from `specs/adopt-vitest/retrospective.md`.\n\n## References\n\n- PR #313 — DEFECT-VITEST-002 origin.\n- PR #315 — retrospective filing.\n- `scripts/check-traceability.ts`\n- `docs/traceability.md`",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/321/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/321/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25231411998,
    "node_id": "LE_lADOSNUxQM8AAAABBeB8o88AAAAF3-jLHg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25231411998",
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
    "created_at": "2026-05-06T18:34:50Z",
    "label": {
      "name": "enhancement",
      "color": "a2eeef"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/321",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/321/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/321/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/321/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/321",
      "id": 4393565347,
      "node_id": "I_kwDOSNUxQM8AAAABBeB8ow",
      "number": 321,
      "title": "fix(traceability): warn on TEST-* IDs in Satisfies fields with named error",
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
      "created_at": "2026-05-06T18:34:48Z",
      "updated_at": "2026-05-06T19:56:09Z",
      "closed_at": "2026-05-06T19:56:09Z",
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
      "body": "## Context\n\nSurfaced as DEFECT-VITEST-002 during the `adopt-vitest` lifecycle (PR #313, retro #315). The traceability validator (`scripts/check-traceability.ts`) only accepts `REQ-*`, `NFR-*`, `SPEC-*` in tasks.md `Satisfies` fields, but the failure mode at first encounter is a generic per-row error that doesn't tell the author *why* `TEST-VITEST-NNN` is rejected.\n\n## Goal\n\nMake the violation self-explanatory: when a `Satisfies` field contains a `TEST-*` (or other unaccepted prefix), emit a named error with remediation guidance (\"TEST IDs are not allowed in `Satisfies`; reference them in prose or use the spec.md TEST table column convention\").\n\n## Acceptance\n\n- `scripts/check-traceability.ts` emits a `BAD_SATISFIES_PREFIX` (or similar) error class with a fix-it message naming the offending prefix.\n- `docs/traceability.md` documents the accepted prefixes for `Satisfies` and the rationale.\n- Existing valid traceability still passes.\n\n## Source\n\nSpecorator-improvement proposal A1 from `specs/adopt-vitest/retrospective.md`.\n\n## References\n\n- PR #313 — DEFECT-VITEST-002 origin.\n- PR #315 — retrospective filing.\n- `scripts/check-traceability.ts`\n- `docs/traceability.md`",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/321/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/321/timeline",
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
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/321",
    "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
    "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/321/labels{/name}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/321/comments",
    "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/321/events",
    "html_url": "https://github.com/Luis85/agentic-workflow/issues/321",
    "id": 4393565347,
    "node_id": "I_kwDOSNUxQM8AAAABBeB8ow",
    "number": 321,
    "title": "fix(traceability): warn on TEST-* IDs in Satisfies fields with named error",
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
    "created_at": "2026-05-06T18:34:48Z",
    "updated_at": "2026-05-06T19:56:09Z",
    "closed_at": "2026-05-06T19:56:09Z",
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
    "body": "## Context\n\nSurfaced as DEFECT-VITEST-002 during the `adopt-vitest` lifecycle (PR #313, retro #315). The traceability validator (`scripts/check-traceability.ts`) only accepts `REQ-*`, `NFR-*`, `SPEC-*` in tasks.md `Satisfies` fields, but the failure mode at first encounter is a generic per-row error that doesn't tell the author *why* `TEST-VITEST-NNN` is rejected.\n\n## Goal\n\nMake the violation self-explanatory: when a `Satisfies` field contains a `TEST-*` (or other unaccepted prefix), emit a named error with remediation guidance (\"TEST IDs are not allowed in `Satisfies`; reference them in prose or use the spec.md TEST table column convention\").\n\n## Acceptance\n\n- `scripts/check-traceability.ts` emits a `BAD_SATISFIES_PREFIX` (or similar) error class with a fix-it message naming the offending prefix.\n- `docs/traceability.md` documents the accepted prefixes for `Satisfies` and the rationale.\n- Existing valid traceability still passes.\n\n## Source\n\nSpecorator-improvement proposal A1 from `specs/adopt-vitest/retrospective.md`.\n\n## References\n\n- PR #313 — DEFECT-VITEST-002 origin.\n- PR #315 — retrospective filing.\n- `scripts/check-traceability.ts`\n- `docs/traceability.md`",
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
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/321/reactions",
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
    "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/321/timeline",
    "performed_via_github_app": null,
    "state_reason": "completed",
    "pinned_comment": null
  },
  "comments": [],
  "events": [
    {
      "id": 25233965796,
      "node_id": "REFE_lADOSNUxQM8AAAABBeB8o88AAAAF4A_C5A",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25233965796",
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
      "commit_id": "308ee7151c6531fbca79dccc737718eb8fd1e4b9",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/308ee7151c6531fbca79dccc737718eb8fd1e4b9",
      "created_at": "2026-05-06T19:56:09Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/321",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/321/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/321/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/321/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/321",
        "id": 4393565347,
        "node_id": "I_kwDOSNUxQM8AAAABBeB8ow",
        "number": 321,
        "title": "fix(traceability): warn on TEST-* IDs in Satisfies fields with named error",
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
        "created_at": "2026-05-06T18:34:48Z",
        "updated_at": "2026-05-06T19:56:09Z",
        "closed_at": "2026-05-06T19:56:09Z",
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
        "body": "## Context\n\nSurfaced as DEFECT-VITEST-002 during the `adopt-vitest` lifecycle (PR #313, retro #315). The traceability validator (`scripts/check-traceability.ts`) only accepts `REQ-*`, `NFR-*`, `SPEC-*` in tasks.md `Satisfies` fields, but the failure mode at first encounter is a generic per-row error that doesn't tell the author *why* `TEST-VITEST-NNN` is rejected.\n\n## Goal\n\nMake the violation self-explanatory: when a `Satisfies` field contains a `TEST-*` (or other unaccepted prefix), emit a named error with remediation guidance (\"TEST IDs are not allowed in `Satisfies`; reference them in prose or use the spec.md TEST table column convention\").\n\n## Acceptance\n\n- `scripts/check-traceability.ts` emits a `BAD_SATISFIES_PREFIX` (or similar) error class with a fix-it message naming the offending prefix.\n- `docs/traceability.md` documents the accepted prefixes for `Satisfies` and the rationale.\n- Existing valid traceability still passes.\n\n## Source\n\nSpecorator-improvement proposal A1 from `specs/adopt-vitest/retrospective.md`.\n\n## References\n\n- PR #313 — DEFECT-VITEST-002 origin.\n- PR #315 — retrospective filing.\n- `scripts/check-traceability.ts`\n- `docs/traceability.md`",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/321/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/321/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25233965752,
      "node_id": "CE_lADOSNUxQM8AAAABBeB8o88AAAAF4A_CuA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25233965752",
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
      "created_at": "2026-05-06T19:56:09Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/321",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/321/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/321/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/321/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/321",
        "id": 4393565347,
        "node_id": "I_kwDOSNUxQM8AAAABBeB8ow",
        "number": 321,
        "title": "fix(traceability): warn on TEST-* IDs in Satisfies fields with named error",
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
        "created_at": "2026-05-06T18:34:48Z",
        "updated_at": "2026-05-06T19:56:09Z",
        "closed_at": "2026-05-06T19:56:09Z",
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
        "body": "## Context\n\nSurfaced as DEFECT-VITEST-002 during the `adopt-vitest` lifecycle (PR #313, retro #315). The traceability validator (`scripts/check-traceability.ts`) only accepts `REQ-*`, `NFR-*`, `SPEC-*` in tasks.md `Satisfies` fields, but the failure mode at first encounter is a generic per-row error that doesn't tell the author *why* `TEST-VITEST-NNN` is rejected.\n\n## Goal\n\nMake the violation self-explanatory: when a `Satisfies` field contains a `TEST-*` (or other unaccepted prefix), emit a named error with remediation guidance (\"TEST IDs are not allowed in `Satisfies`; reference them in prose or use the spec.md TEST table column convention\").\n\n## Acceptance\n\n- `scripts/check-traceability.ts` emits a `BAD_SATISFIES_PREFIX` (or similar) error class with a fix-it message naming the offending prefix.\n- `docs/traceability.md` documents the accepted prefixes for `Satisfies` and the rationale.\n- Existing valid traceability still passes.\n\n## Source\n\nSpecorator-improvement proposal A1 from `specs/adopt-vitest/retrospective.md`.\n\n## References\n\n- PR #313 — DEFECT-VITEST-002 origin.\n- PR #315 — retrospective filing.\n- `scripts/check-traceability.ts`\n- `docs/traceability.md`",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/321/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/321/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25231412181,
      "node_id": "LE_lADOSNUxQM8AAAABBeB8o88AAAAF3-jL1Q",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25231412181",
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
      "created_at": "2026-05-06T18:34:51Z",
      "label": {
        "name": "P3",
        "color": "fbca04"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/321",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/321/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/321/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/321/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/321",
        "id": 4393565347,
        "node_id": "I_kwDOSNUxQM8AAAABBeB8ow",
        "number": 321,
        "title": "fix(traceability): warn on TEST-* IDs in Satisfies fields with named error",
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
        "created_at": "2026-05-06T18:34:48Z",
        "updated_at": "2026-05-06T19:56:09Z",
        "closed_at": "2026-05-06T19:56:09Z",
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
        "body": "## Context\n\nSurfaced as DEFECT-VITEST-002 during the `adopt-vitest` lifecycle (PR #313, retro #315). The traceability validator (`scripts/check-traceability.ts`) only accepts `REQ-*`, `NFR-*`, `SPEC-*` in tasks.md `Satisfies` fields, but the failure mode at first encounter is a generic per-row error that doesn't tell the author *why* `TEST-VITEST-NNN` is rejected.\n\n## Goal\n\nMake the violation self-explanatory: when a `Satisfies` field contains a `TEST-*` (or other unaccepted prefix), emit a named error with remediation guidance (\"TEST IDs are not allowed in `Satisfies`; reference them in prose or use the spec.md TEST table column convention\").\n\n## Acceptance\n\n- `scripts/check-traceability.ts` emits a `BAD_SATISFIES_PREFIX` (or similar) error class with a fix-it message naming the offending prefix.\n- `docs/traceability.md` documents the accepted prefixes for `Satisfies` and the rationale.\n- Existing valid traceability still passes.\n\n## Source\n\nSpecorator-improvement proposal A1 from `specs/adopt-vitest/retrospective.md`.\n\n## References\n\n- PR #313 — DEFECT-VITEST-002 origin.\n- PR #315 — retrospective filing.\n- `scripts/check-traceability.ts`\n- `docs/traceability.md`",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/321/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/321/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25231412080,
      "node_id": "LE_lADOSNUxQM8AAAABBeB8o88AAAAF3-jLcA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25231412080",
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
      "created_at": "2026-05-06T18:34:50Z",
      "label": {
        "name": "area:scripts",
        "color": "5319e7"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/321",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/321/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/321/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/321/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/321",
        "id": 4393565347,
        "node_id": "I_kwDOSNUxQM8AAAABBeB8ow",
        "number": 321,
        "title": "fix(traceability): warn on TEST-* IDs in Satisfies fields with named error",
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
        "created_at": "2026-05-06T18:34:48Z",
        "updated_at": "2026-05-06T19:56:09Z",
        "closed_at": "2026-05-06T19:56:09Z",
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
        "body": "## Context\n\nSurfaced as DEFECT-VITEST-002 during the `adopt-vitest` lifecycle (PR #313, retro #315). The traceability validator (`scripts/check-traceability.ts`) only accepts `REQ-*`, `NFR-*`, `SPEC-*` in tasks.md `Satisfies` fields, but the failure mode at first encounter is a generic per-row error that doesn't tell the author *why* `TEST-VITEST-NNN` is rejected.\n\n## Goal\n\nMake the violation self-explanatory: when a `Satisfies` field contains a `TEST-*` (or other unaccepted prefix), emit a named error with remediation guidance (\"TEST IDs are not allowed in `Satisfies`; reference them in prose or use the spec.md TEST table column convention\").\n\n## Acceptance\n\n- `scripts/check-traceability.ts` emits a `BAD_SATISFIES_PREFIX` (or similar) error class with a fix-it message naming the offending prefix.\n- `docs/traceability.md` documents the accepted prefixes for `Satisfies` and the rationale.\n- Existing valid traceability still passes.\n\n## Source\n\nSpecorator-improvement proposal A1 from `specs/adopt-vitest/retrospective.md`.\n\n## References\n\n- PR #313 — DEFECT-VITEST-002 origin.\n- PR #315 — retrospective filing.\n- `scripts/check-traceability.ts`\n- `docs/traceability.md`",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/321/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/321/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25231411998,
      "node_id": "LE_lADOSNUxQM8AAAABBeB8o88AAAAF3-jLHg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25231411998",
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
      "created_at": "2026-05-06T18:34:50Z",
      "label": {
        "name": "enhancement",
        "color": "a2eeef"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/321",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/321/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/321/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/321/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/321",
        "id": 4393565347,
        "node_id": "I_kwDOSNUxQM8AAAABBeB8ow",
        "number": 321,
        "title": "fix(traceability): warn on TEST-* IDs in Satisfies fields with named error",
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
        "created_at": "2026-05-06T18:34:48Z",
        "updated_at": "2026-05-06T19:56:09Z",
        "closed_at": "2026-05-06T19:56:09Z",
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
        "body": "## Context\n\nSurfaced as DEFECT-VITEST-002 during the `adopt-vitest` lifecycle (PR #313, retro #315). The traceability validator (`scripts/check-traceability.ts`) only accepts `REQ-*`, `NFR-*`, `SPEC-*` in tasks.md `Satisfies` fields, but the failure mode at first encounter is a generic per-row error that doesn't tell the author *why* `TEST-VITEST-NNN` is rejected.\n\n## Goal\n\nMake the violation self-explanatory: when a `Satisfies` field contains a `TEST-*` (or other unaccepted prefix), emit a named error with remediation guidance (\"TEST IDs are not allowed in `Satisfies`; reference them in prose or use the spec.md TEST table column convention\").\n\n## Acceptance\n\n- `scripts/check-traceability.ts` emits a `BAD_SATISFIES_PREFIX` (or similar) error class with a fix-it message naming the offending prefix.\n- `docs/traceability.md` documents the accepted prefixes for `Satisfies` and the rationale.\n- Existing valid traceability still passes.\n\n## Source\n\nSpecorator-improvement proposal A1 from `specs/adopt-vitest/retrospective.md`.\n\n## References\n\n- PR #313 — DEFECT-VITEST-002 origin.\n- PR #315 — retrospective filing.\n- `scripts/check-traceability.ts`\n- `docs/traceability.md`",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/321/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/321/timeline",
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
