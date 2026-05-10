---
number: 322
kind: issue
type: issue
type_locked: false
title: "fix(fix-script-docs): atomic staging or prominent doc note — git add docs/scripts/ not per-file"
aliases:
  - "fix(fix-script-docs): atomic staging or prominent doc note — git add docs/scripts/ not per-file"
state: closed
state_reason: completed
url: https://github.com/Luis85/agentic-workflow/issues/322
author: Luis85
labels:
  - enhancement
  - area:scripts
  - P3
milestone: null
assignees: []
created_at: 2026-05-06T18:35:02Z
updated_at: 2026-05-06T19:57:17Z
closed_at: 2026-05-06T19:57:17Z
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

# fix(fix-script-docs): atomic staging or prominent doc note — git add docs/scripts/ not per-file

Source: https://github.com/Luis85/agentic-workflow/issues/322

## Body

## Context

Surfaced as DEFECT-VITEST-001 during `adopt-vitest` (PR #313). `npm run fix:script-docs` regenerates per-script README pages AND the top-level `docs/scripts/README.md` index. Dev only staged the per-script page; the index drifted and `check:script-docs` failed at the verify gate.

## Goal

Eliminate the foot-gun. Either:
- Have `fix:script-docs` print an explicit "stage these N files" hint listing both the index and per-script pages, OR
- Add a prominent README/script-doc note instructing contributors to `git add docs/scripts/` (folder-level), OR
- Provide a companion `npm run stage:script-docs` helper.

## Acceptance

- Contributor running `fix:script-docs` cannot reasonably commit a partial regeneration without seeing the warning.
- `check:script-docs` failure mode references the staging guidance.
- Documented in `scripts/README.md`.

## Source

Specorator-improvement proposal A2 from `specs/adopt-vitest/retrospective.md`. Reviewer finding R-VITEST-004.

## References

- PR #313 — DEFECT-VITEST-001 origin.
- PR #315 — retrospective filing.
- `scripts/fix-script-docs.ts`
- `scripts/check-script-docs.ts`

## Comments
_No comments._

## Issue Events

```json
[
  {
    "id": 25234002051,
    "node_id": "CE_lADOSNUxQM8AAAABBeCA_M8AAAAF4BBQgw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25234002051",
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
    "created_at": "2026-05-06T19:57:17Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/322",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/322/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/322/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/322/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/322",
      "id": 4393566460,
      "node_id": "I_kwDOSNUxQM8AAAABBeCA_A",
      "number": 322,
      "title": "fix(fix-script-docs): atomic staging or prominent doc note — git add docs/scripts/ not per-file",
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
      "created_at": "2026-05-06T18:35:02Z",
      "updated_at": "2026-05-06T19:57:17Z",
      "closed_at": "2026-05-06T19:57:17Z",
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
      "body": "## Context\n\nSurfaced as DEFECT-VITEST-001 during `adopt-vitest` (PR #313). `npm run fix:script-docs` regenerates per-script README pages AND the top-level `docs/scripts/README.md` index. Dev only staged the per-script page; the index drifted and `check:script-docs` failed at the verify gate.\n\n## Goal\n\nEliminate the foot-gun. Either:\n- Have `fix:script-docs` print an explicit \"stage these N files\" hint listing both the index and per-script pages, OR\n- Add a prominent README/script-doc note instructing contributors to `git add docs/scripts/` (folder-level), OR\n- Provide a companion `npm run stage:script-docs` helper.\n\n## Acceptance\n\n- Contributor running `fix:script-docs` cannot reasonably commit a partial regeneration without seeing the warning.\n- `check:script-docs` failure mode references the staging guidance.\n- Documented in `scripts/README.md`.\n\n## Source\n\nSpecorator-improvement proposal A2 from `specs/adopt-vitest/retrospective.md`. Reviewer finding R-VITEST-004.\n\n## References\n\n- PR #313 — DEFECT-VITEST-001 origin.\n- PR #315 — retrospective filing.\n- `scripts/fix-script-docs.ts`\n- `scripts/check-script-docs.ts`",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/322/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/322/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25234001995,
    "node_id": "REFE_lADOSNUxQM8AAAABBeCA_M8AAAAF4BBQSw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25234001995",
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
    "commit_id": "a491cfbc7c49081f0a9970c1ec03a7c51cda1551",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/a491cfbc7c49081f0a9970c1ec03a7c51cda1551",
    "created_at": "2026-05-06T19:57:17Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/322",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/322/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/322/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/322/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/322",
      "id": 4393566460,
      "node_id": "I_kwDOSNUxQM8AAAABBeCA_A",
      "number": 322,
      "title": "fix(fix-script-docs): atomic staging or prominent doc note — git add docs/scripts/ not per-file",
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
      "created_at": "2026-05-06T18:35:02Z",
      "updated_at": "2026-05-06T19:57:17Z",
      "closed_at": "2026-05-06T19:57:17Z",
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
      "body": "## Context\n\nSurfaced as DEFECT-VITEST-001 during `adopt-vitest` (PR #313). `npm run fix:script-docs` regenerates per-script README pages AND the top-level `docs/scripts/README.md` index. Dev only staged the per-script page; the index drifted and `check:script-docs` failed at the verify gate.\n\n## Goal\n\nEliminate the foot-gun. Either:\n- Have `fix:script-docs` print an explicit \"stage these N files\" hint listing both the index and per-script pages, OR\n- Add a prominent README/script-doc note instructing contributors to `git add docs/scripts/` (folder-level), OR\n- Provide a companion `npm run stage:script-docs` helper.\n\n## Acceptance\n\n- Contributor running `fix:script-docs` cannot reasonably commit a partial regeneration without seeing the warning.\n- `check:script-docs` failure mode references the staging guidance.\n- Documented in `scripts/README.md`.\n\n## Source\n\nSpecorator-improvement proposal A2 from `specs/adopt-vitest/retrospective.md`. Reviewer finding R-VITEST-004.\n\n## References\n\n- PR #313 — DEFECT-VITEST-001 origin.\n- PR #315 — retrospective filing.\n- `scripts/fix-script-docs.ts`\n- `scripts/check-script-docs.ts`",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/322/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/322/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25231418834,
    "node_id": "LE_lADOSNUxQM8AAAABBeCA_M8AAAAF3-jl0g",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25231418834",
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
    "created_at": "2026-05-06T18:35:04Z",
    "label": {
      "name": "P3",
      "color": "fbca04"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/322",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/322/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/322/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/322/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/322",
      "id": 4393566460,
      "node_id": "I_kwDOSNUxQM8AAAABBeCA_A",
      "number": 322,
      "title": "fix(fix-script-docs): atomic staging or prominent doc note — git add docs/scripts/ not per-file",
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
      "created_at": "2026-05-06T18:35:02Z",
      "updated_at": "2026-05-06T19:57:17Z",
      "closed_at": "2026-05-06T19:57:17Z",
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
      "body": "## Context\n\nSurfaced as DEFECT-VITEST-001 during `adopt-vitest` (PR #313). `npm run fix:script-docs` regenerates per-script README pages AND the top-level `docs/scripts/README.md` index. Dev only staged the per-script page; the index drifted and `check:script-docs` failed at the verify gate.\n\n## Goal\n\nEliminate the foot-gun. Either:\n- Have `fix:script-docs` print an explicit \"stage these N files\" hint listing both the index and per-script pages, OR\n- Add a prominent README/script-doc note instructing contributors to `git add docs/scripts/` (folder-level), OR\n- Provide a companion `npm run stage:script-docs` helper.\n\n## Acceptance\n\n- Contributor running `fix:script-docs` cannot reasonably commit a partial regeneration without seeing the warning.\n- `check:script-docs` failure mode references the staging guidance.\n- Documented in `scripts/README.md`.\n\n## Source\n\nSpecorator-improvement proposal A2 from `specs/adopt-vitest/retrospective.md`. Reviewer finding R-VITEST-004.\n\n## References\n\n- PR #313 — DEFECT-VITEST-001 origin.\n- PR #315 — retrospective filing.\n- `scripts/fix-script-docs.ts`\n- `scripts/check-script-docs.ts`",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/322/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/322/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25231418742,
    "node_id": "LE_lADOSNUxQM8AAAABBeCA_M8AAAAF3-jldg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25231418742",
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
    "created_at": "2026-05-06T18:35:04Z",
    "label": {
      "name": "area:scripts",
      "color": "5319e7"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/322",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/322/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/322/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/322/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/322",
      "id": 4393566460,
      "node_id": "I_kwDOSNUxQM8AAAABBeCA_A",
      "number": 322,
      "title": "fix(fix-script-docs): atomic staging or prominent doc note — git add docs/scripts/ not per-file",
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
      "created_at": "2026-05-06T18:35:02Z",
      "updated_at": "2026-05-06T19:57:17Z",
      "closed_at": "2026-05-06T19:57:17Z",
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
      "body": "## Context\n\nSurfaced as DEFECT-VITEST-001 during `adopt-vitest` (PR #313). `npm run fix:script-docs` regenerates per-script README pages AND the top-level `docs/scripts/README.md` index. Dev only staged the per-script page; the index drifted and `check:script-docs` failed at the verify gate.\n\n## Goal\n\nEliminate the foot-gun. Either:\n- Have `fix:script-docs` print an explicit \"stage these N files\" hint listing both the index and per-script pages, OR\n- Add a prominent README/script-doc note instructing contributors to `git add docs/scripts/` (folder-level), OR\n- Provide a companion `npm run stage:script-docs` helper.\n\n## Acceptance\n\n- Contributor running `fix:script-docs` cannot reasonably commit a partial regeneration without seeing the warning.\n- `check:script-docs` failure mode references the staging guidance.\n- Documented in `scripts/README.md`.\n\n## Source\n\nSpecorator-improvement proposal A2 from `specs/adopt-vitest/retrospective.md`. Reviewer finding R-VITEST-004.\n\n## References\n\n- PR #313 — DEFECT-VITEST-001 origin.\n- PR #315 — retrospective filing.\n- `scripts/fix-script-docs.ts`\n- `scripts/check-script-docs.ts`",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/322/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/322/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25231418661,
    "node_id": "LE_lADOSNUxQM8AAAABBeCA_M8AAAAF3-jlJQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25231418661",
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
    "created_at": "2026-05-06T18:35:04Z",
    "label": {
      "name": "enhancement",
      "color": "a2eeef"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/322",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/322/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/322/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/322/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/322",
      "id": 4393566460,
      "node_id": "I_kwDOSNUxQM8AAAABBeCA_A",
      "number": 322,
      "title": "fix(fix-script-docs): atomic staging or prominent doc note — git add docs/scripts/ not per-file",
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
      "created_at": "2026-05-06T18:35:02Z",
      "updated_at": "2026-05-06T19:57:17Z",
      "closed_at": "2026-05-06T19:57:17Z",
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
      "body": "## Context\n\nSurfaced as DEFECT-VITEST-001 during `adopt-vitest` (PR #313). `npm run fix:script-docs` regenerates per-script README pages AND the top-level `docs/scripts/README.md` index. Dev only staged the per-script page; the index drifted and `check:script-docs` failed at the verify gate.\n\n## Goal\n\nEliminate the foot-gun. Either:\n- Have `fix:script-docs` print an explicit \"stage these N files\" hint listing both the index and per-script pages, OR\n- Add a prominent README/script-doc note instructing contributors to `git add docs/scripts/` (folder-level), OR\n- Provide a companion `npm run stage:script-docs` helper.\n\n## Acceptance\n\n- Contributor running `fix:script-docs` cannot reasonably commit a partial regeneration without seeing the warning.\n- `check:script-docs` failure mode references the staging guidance.\n- Documented in `scripts/README.md`.\n\n## Source\n\nSpecorator-improvement proposal A2 from `specs/adopt-vitest/retrospective.md`. Reviewer finding R-VITEST-004.\n\n## References\n\n- PR #313 — DEFECT-VITEST-001 origin.\n- PR #315 — retrospective filing.\n- `scripts/fix-script-docs.ts`\n- `scripts/check-script-docs.ts`",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/322/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/322/timeline",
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
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/322",
    "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
    "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/322/labels{/name}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/322/comments",
    "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/322/events",
    "html_url": "https://github.com/Luis85/agentic-workflow/issues/322",
    "id": 4393566460,
    "node_id": "I_kwDOSNUxQM8AAAABBeCA_A",
    "number": 322,
    "title": "fix(fix-script-docs): atomic staging or prominent doc note — git add docs/scripts/ not per-file",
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
    "created_at": "2026-05-06T18:35:02Z",
    "updated_at": "2026-05-06T19:57:17Z",
    "closed_at": "2026-05-06T19:57:17Z",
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
    "body": "## Context\n\nSurfaced as DEFECT-VITEST-001 during `adopt-vitest` (PR #313). `npm run fix:script-docs` regenerates per-script README pages AND the top-level `docs/scripts/README.md` index. Dev only staged the per-script page; the index drifted and `check:script-docs` failed at the verify gate.\n\n## Goal\n\nEliminate the foot-gun. Either:\n- Have `fix:script-docs` print an explicit \"stage these N files\" hint listing both the index and per-script pages, OR\n- Add a prominent README/script-doc note instructing contributors to `git add docs/scripts/` (folder-level), OR\n- Provide a companion `npm run stage:script-docs` helper.\n\n## Acceptance\n\n- Contributor running `fix:script-docs` cannot reasonably commit a partial regeneration without seeing the warning.\n- `check:script-docs` failure mode references the staging guidance.\n- Documented in `scripts/README.md`.\n\n## Source\n\nSpecorator-improvement proposal A2 from `specs/adopt-vitest/retrospective.md`. Reviewer finding R-VITEST-004.\n\n## References\n\n- PR #313 — DEFECT-VITEST-001 origin.\n- PR #315 — retrospective filing.\n- `scripts/fix-script-docs.ts`\n- `scripts/check-script-docs.ts`",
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
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/322/reactions",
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
    "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/322/timeline",
    "performed_via_github_app": null,
    "state_reason": "completed",
    "pinned_comment": null
  },
  "comments": [],
  "events": [
    {
      "id": 25234002051,
      "node_id": "CE_lADOSNUxQM8AAAABBeCA_M8AAAAF4BBQgw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25234002051",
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
      "created_at": "2026-05-06T19:57:17Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/322",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/322/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/322/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/322/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/322",
        "id": 4393566460,
        "node_id": "I_kwDOSNUxQM8AAAABBeCA_A",
        "number": 322,
        "title": "fix(fix-script-docs): atomic staging or prominent doc note — git add docs/scripts/ not per-file",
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
        "created_at": "2026-05-06T18:35:02Z",
        "updated_at": "2026-05-06T19:57:17Z",
        "closed_at": "2026-05-06T19:57:17Z",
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
        "body": "## Context\n\nSurfaced as DEFECT-VITEST-001 during `adopt-vitest` (PR #313). `npm run fix:script-docs` regenerates per-script README pages AND the top-level `docs/scripts/README.md` index. Dev only staged the per-script page; the index drifted and `check:script-docs` failed at the verify gate.\n\n## Goal\n\nEliminate the foot-gun. Either:\n- Have `fix:script-docs` print an explicit \"stage these N files\" hint listing both the index and per-script pages, OR\n- Add a prominent README/script-doc note instructing contributors to `git add docs/scripts/` (folder-level), OR\n- Provide a companion `npm run stage:script-docs` helper.\n\n## Acceptance\n\n- Contributor running `fix:script-docs` cannot reasonably commit a partial regeneration without seeing the warning.\n- `check:script-docs` failure mode references the staging guidance.\n- Documented in `scripts/README.md`.\n\n## Source\n\nSpecorator-improvement proposal A2 from `specs/adopt-vitest/retrospective.md`. Reviewer finding R-VITEST-004.\n\n## References\n\n- PR #313 — DEFECT-VITEST-001 origin.\n- PR #315 — retrospective filing.\n- `scripts/fix-script-docs.ts`\n- `scripts/check-script-docs.ts`",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/322/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/322/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25234001995,
      "node_id": "REFE_lADOSNUxQM8AAAABBeCA_M8AAAAF4BBQSw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25234001995",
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
      "commit_id": "a491cfbc7c49081f0a9970c1ec03a7c51cda1551",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/a491cfbc7c49081f0a9970c1ec03a7c51cda1551",
      "created_at": "2026-05-06T19:57:17Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/322",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/322/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/322/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/322/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/322",
        "id": 4393566460,
        "node_id": "I_kwDOSNUxQM8AAAABBeCA_A",
        "number": 322,
        "title": "fix(fix-script-docs): atomic staging or prominent doc note — git add docs/scripts/ not per-file",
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
        "created_at": "2026-05-06T18:35:02Z",
        "updated_at": "2026-05-06T19:57:17Z",
        "closed_at": "2026-05-06T19:57:17Z",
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
        "body": "## Context\n\nSurfaced as DEFECT-VITEST-001 during `adopt-vitest` (PR #313). `npm run fix:script-docs` regenerates per-script README pages AND the top-level `docs/scripts/README.md` index. Dev only staged the per-script page; the index drifted and `check:script-docs` failed at the verify gate.\n\n## Goal\n\nEliminate the foot-gun. Either:\n- Have `fix:script-docs` print an explicit \"stage these N files\" hint listing both the index and per-script pages, OR\n- Add a prominent README/script-doc note instructing contributors to `git add docs/scripts/` (folder-level), OR\n- Provide a companion `npm run stage:script-docs` helper.\n\n## Acceptance\n\n- Contributor running `fix:script-docs` cannot reasonably commit a partial regeneration without seeing the warning.\n- `check:script-docs` failure mode references the staging guidance.\n- Documented in `scripts/README.md`.\n\n## Source\n\nSpecorator-improvement proposal A2 from `specs/adopt-vitest/retrospective.md`. Reviewer finding R-VITEST-004.\n\n## References\n\n- PR #313 — DEFECT-VITEST-001 origin.\n- PR #315 — retrospective filing.\n- `scripts/fix-script-docs.ts`\n- `scripts/check-script-docs.ts`",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/322/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/322/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25231418834,
      "node_id": "LE_lADOSNUxQM8AAAABBeCA_M8AAAAF3-jl0g",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25231418834",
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
      "created_at": "2026-05-06T18:35:04Z",
      "label": {
        "name": "P3",
        "color": "fbca04"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/322",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/322/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/322/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/322/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/322",
        "id": 4393566460,
        "node_id": "I_kwDOSNUxQM8AAAABBeCA_A",
        "number": 322,
        "title": "fix(fix-script-docs): atomic staging or prominent doc note — git add docs/scripts/ not per-file",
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
        "created_at": "2026-05-06T18:35:02Z",
        "updated_at": "2026-05-06T19:57:17Z",
        "closed_at": "2026-05-06T19:57:17Z",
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
        "body": "## Context\n\nSurfaced as DEFECT-VITEST-001 during `adopt-vitest` (PR #313). `npm run fix:script-docs` regenerates per-script README pages AND the top-level `docs/scripts/README.md` index. Dev only staged the per-script page; the index drifted and `check:script-docs` failed at the verify gate.\n\n## Goal\n\nEliminate the foot-gun. Either:\n- Have `fix:script-docs` print an explicit \"stage these N files\" hint listing both the index and per-script pages, OR\n- Add a prominent README/script-doc note instructing contributors to `git add docs/scripts/` (folder-level), OR\n- Provide a companion `npm run stage:script-docs` helper.\n\n## Acceptance\n\n- Contributor running `fix:script-docs` cannot reasonably commit a partial regeneration without seeing the warning.\n- `check:script-docs` failure mode references the staging guidance.\n- Documented in `scripts/README.md`.\n\n## Source\n\nSpecorator-improvement proposal A2 from `specs/adopt-vitest/retrospective.md`. Reviewer finding R-VITEST-004.\n\n## References\n\n- PR #313 — DEFECT-VITEST-001 origin.\n- PR #315 — retrospective filing.\n- `scripts/fix-script-docs.ts`\n- `scripts/check-script-docs.ts`",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/322/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/322/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25231418742,
      "node_id": "LE_lADOSNUxQM8AAAABBeCA_M8AAAAF3-jldg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25231418742",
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
      "created_at": "2026-05-06T18:35:04Z",
      "label": {
        "name": "area:scripts",
        "color": "5319e7"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/322",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/322/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/322/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/322/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/322",
        "id": 4393566460,
        "node_id": "I_kwDOSNUxQM8AAAABBeCA_A",
        "number": 322,
        "title": "fix(fix-script-docs): atomic staging or prominent doc note — git add docs/scripts/ not per-file",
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
        "created_at": "2026-05-06T18:35:02Z",
        "updated_at": "2026-05-06T19:57:17Z",
        "closed_at": "2026-05-06T19:57:17Z",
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
        "body": "## Context\n\nSurfaced as DEFECT-VITEST-001 during `adopt-vitest` (PR #313). `npm run fix:script-docs` regenerates per-script README pages AND the top-level `docs/scripts/README.md` index. Dev only staged the per-script page; the index drifted and `check:script-docs` failed at the verify gate.\n\n## Goal\n\nEliminate the foot-gun. Either:\n- Have `fix:script-docs` print an explicit \"stage these N files\" hint listing both the index and per-script pages, OR\n- Add a prominent README/script-doc note instructing contributors to `git add docs/scripts/` (folder-level), OR\n- Provide a companion `npm run stage:script-docs` helper.\n\n## Acceptance\n\n- Contributor running `fix:script-docs` cannot reasonably commit a partial regeneration without seeing the warning.\n- `check:script-docs` failure mode references the staging guidance.\n- Documented in `scripts/README.md`.\n\n## Source\n\nSpecorator-improvement proposal A2 from `specs/adopt-vitest/retrospective.md`. Reviewer finding R-VITEST-004.\n\n## References\n\n- PR #313 — DEFECT-VITEST-001 origin.\n- PR #315 — retrospective filing.\n- `scripts/fix-script-docs.ts`\n- `scripts/check-script-docs.ts`",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/322/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/322/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25231418661,
      "node_id": "LE_lADOSNUxQM8AAAABBeCA_M8AAAAF3-jlJQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25231418661",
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
      "created_at": "2026-05-06T18:35:04Z",
      "label": {
        "name": "enhancement",
        "color": "a2eeef"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/322",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/322/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/322/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/322/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/322",
        "id": 4393566460,
        "node_id": "I_kwDOSNUxQM8AAAABBeCA_A",
        "number": 322,
        "title": "fix(fix-script-docs): atomic staging or prominent doc note — git add docs/scripts/ not per-file",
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
        "created_at": "2026-05-06T18:35:02Z",
        "updated_at": "2026-05-06T19:57:17Z",
        "closed_at": "2026-05-06T19:57:17Z",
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
        "body": "## Context\n\nSurfaced as DEFECT-VITEST-001 during `adopt-vitest` (PR #313). `npm run fix:script-docs` regenerates per-script README pages AND the top-level `docs/scripts/README.md` index. Dev only staged the per-script page; the index drifted and `check:script-docs` failed at the verify gate.\n\n## Goal\n\nEliminate the foot-gun. Either:\n- Have `fix:script-docs` print an explicit \"stage these N files\" hint listing both the index and per-script pages, OR\n- Add a prominent README/script-doc note instructing contributors to `git add docs/scripts/` (folder-level), OR\n- Provide a companion `npm run stage:script-docs` helper.\n\n## Acceptance\n\n- Contributor running `fix:script-docs` cannot reasonably commit a partial regeneration without seeing the warning.\n- `check:script-docs` failure mode references the staging guidance.\n- Documented in `scripts/README.md`.\n\n## Source\n\nSpecorator-improvement proposal A2 from `specs/adopt-vitest/retrospective.md`. Reviewer finding R-VITEST-004.\n\n## References\n\n- PR #313 — DEFECT-VITEST-001 origin.\n- PR #315 — retrospective filing.\n- `scripts/fix-script-docs.ts`\n- `scripts/check-script-docs.ts`",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/322/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/322/timeline",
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
