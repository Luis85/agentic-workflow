---
number: 198
kind: issue
type: issue
type_locked: false
title: "chore(P3): File v0.3 + v0.4 retro carry-forward actions as GH issues"
aliases:
  - "chore(P3): File v0.3 + v0.4 retro carry-forward actions as GH issues"
state: closed
state_reason: completed
url: https://github.com/Luis85/agentic-workflow/issues/198
author: Luis85
labels:
  - documentation
  - enhancement
  - P3
milestone: null
assignees: []
created_at: 2026-05-02T11:42:08Z
updated_at: 2026-05-02T14:23:55Z
closed_at: 2026-05-02T14:23:55Z
comments_count: 1
events_count: 4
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
  - documentation
  - enhancement
  - P3
  - kind/issue
  - type/issue
  - status/cancelled
---

# chore(P3): File v0.3 + v0.4 retro carry-forward actions as GH issues

Source: https://github.com/Luis85/agentic-workflow/issues/198

## Body

**Severity:** P3 — carry-forward retro actions never filed as tracked issues.

## Symptom

`specs/version-0-3-plan/retrospective.md` and `specs/version-0-4-plan/retrospective.md` together carry **8+ unfiled actions** with owners and due dates. None of them appear as GitHub issues, so they keep getting "carried forward" each retro without being acted on.

## Items (from v0.3 + v0.4 retros)

- [ ] `chore(template): add §Notes-on-meta-features to workflow-state-template`
- [ ] `chore(template): warn on T-AREA-NNN heading at col 0 in implementation-log-template` (footgun for `validateIdAreas`)
- [ ] `feat(adr): doc-as-contract review protocol for reviewer agent` — v0.4 retro line 100, due 2026-06-01
- [ ] `chore(template): add worktree-prune item to release-notes-template pre-release checklist` — v0.4 retro
- [ ] `feat(workflow): add release-tag-pending sub-state to Stage 10` — v0.4 retro line 104, due 2026-07-01 (ADR)
- [ ] `docs: codify cross-version handoff doc convention` — v0.4 retro line 103
- [ ] `fix(scripts): warn when quality:metrics --feature is swallowed by npm CLI` — filed separately as #189

## Proposed action

Either file each of the above as its own small issue (so retro tables can link them) or treat this issue as the umbrella with sub-checkboxes.

## Acceptance

- [ ] Decide: umbrella issue (this) or split.
- [ ] Each retro action linked to a GH issue from its retro entry.
- [ ] v0.5 retro template includes "carry-forward actions" section that *only* accepts links to GH issues.

## Pointers

- [`specs/version-0-3-plan/retrospective.md`](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-3-plan/retrospective.md)
- [`specs/version-0-4-plan/retrospective.md`](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/retrospective.md)
- [`templates/retrospective-template.md`](https://github.com/Luis85/agentic-workflow/blob/main/templates/retrospective-template.md)
- Issue #189 — already-filed retro action

## Comments

### Comment 4364019280

- Author: Luis85
- Created: 2026-05-02T14:23:54Z
- Updated: 2026-05-02T14:23:54Z
- URL: https://github.com/Luis85/agentic-workflow/issues/198#issuecomment-4364019280

Closed by merged PR #218.

Acceptance review:
- Split decision taken: missing v0.3/v0.4 retro actions were filed as individual issue trackers (#211-#217), with existing trackers reused where present (#89, #189, #199).
- v0.3 and v0.4 retrospective action rows now link to GitHub issues, PRs, or existing roadmap trackers.
- `templates/retrospective-template.md` now requires carry-forward actions to link to a GitHub issue, PR, or roadmap item before a retro is complete.

Verification on PR #218: `npm run verify:changed`, `npm run verify`, CI green.

## Issue Events

```json
[
  {
    "id": 25094736984,
    "node_id": "CE_lADOSNUxQM8AAAABBGaZQc8AAAAF18NMWA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25094736984",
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
    "created_at": "2026-05-02T14:23:55Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/198",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/198/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/198/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/198/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/198",
      "id": 4368800065,
      "node_id": "I_kwDOSNUxQM8AAAABBGaZQQ",
      "number": 198,
      "title": "chore(P3): File v0.3 + v0.4 retro carry-forward actions as GH issues",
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
          "id": 10796282324,
          "node_id": "LA_kwDOSNUxQM8AAAACg4Ix1A",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/documentation",
          "name": "documentation",
          "color": "0075ca",
          "default": true,
          "description": "Improvements or additions to documentation"
        },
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
      "comments": 1,
      "created_at": "2026-05-02T11:42:08Z",
      "updated_at": "2026-05-02T14:23:55Z",
      "closed_at": "2026-05-02T14:23:55Z",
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
      "body": "**Severity:** P3 — carry-forward retro actions never filed as tracked issues.\n\n## Symptom\n\n`specs/version-0-3-plan/retrospective.md` and `specs/version-0-4-plan/retrospective.md` together carry **8+ unfiled actions** with owners and due dates. None of them appear as GitHub issues, so they keep getting \"carried forward\" each retro without being acted on.\n\n## Items (from v0.3 + v0.4 retros)\n\n- [ ] `chore(template): add §Notes-on-meta-features to workflow-state-template`\n- [ ] `chore(template): warn on T-AREA-NNN heading at col 0 in implementation-log-template` (footgun for `validateIdAreas`)\n- [ ] `feat(adr): doc-as-contract review protocol for reviewer agent` — v0.4 retro line 100, due 2026-06-01\n- [ ] `chore(template): add worktree-prune item to release-notes-template pre-release checklist` — v0.4 retro\n- [ ] `feat(workflow): add release-tag-pending sub-state to Stage 10` — v0.4 retro line 104, due 2026-07-01 (ADR)\n- [ ] `docs: codify cross-version handoff doc convention` — v0.4 retro line 103\n- [ ] `fix(scripts): warn when quality:metrics --feature is swallowed by npm CLI` — filed separately as #189\n\n## Proposed action\n\nEither file each of the above as its own small issue (so retro tables can link them) or treat this issue as the umbrella with sub-checkboxes.\n\n## Acceptance\n\n- [ ] Decide: umbrella issue (this) or split.\n- [ ] Each retro action linked to a GH issue from its retro entry.\n- [ ] v0.5 retro template includes \"carry-forward actions\" section that *only* accepts links to GH issues.\n\n## Pointers\n\n- [`specs/version-0-3-plan/retrospective.md`](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-3-plan/retrospective.md)\n- [`specs/version-0-4-plan/retrospective.md`](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/retrospective.md)\n- [`templates/retrospective-template.md`](https://github.com/Luis85/agentic-workflow/blob/main/templates/retrospective-template.md)\n- Issue #189 — already-filed retro action\n",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/198/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/198/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25094322441,
    "node_id": "LE_lADOSNUxQM8AAAABBGaZQc8AAAAF17z5CQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25094322441",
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
    "created_at": "2026-05-02T13:41:47Z",
    "label": {
      "name": "P3",
      "color": "fbca04"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/198",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/198/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/198/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/198/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/198",
      "id": 4368800065,
      "node_id": "I_kwDOSNUxQM8AAAABBGaZQQ",
      "number": 198,
      "title": "chore(P3): File v0.3 + v0.4 retro carry-forward actions as GH issues",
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
          "id": 10796282324,
          "node_id": "LA_kwDOSNUxQM8AAAACg4Ix1A",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/documentation",
          "name": "documentation",
          "color": "0075ca",
          "default": true,
          "description": "Improvements or additions to documentation"
        },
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
      "comments": 1,
      "created_at": "2026-05-02T11:42:08Z",
      "updated_at": "2026-05-02T14:23:55Z",
      "closed_at": "2026-05-02T14:23:55Z",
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
      "body": "**Severity:** P3 — carry-forward retro actions never filed as tracked issues.\n\n## Symptom\n\n`specs/version-0-3-plan/retrospective.md` and `specs/version-0-4-plan/retrospective.md` together carry **8+ unfiled actions** with owners and due dates. None of them appear as GitHub issues, so they keep getting \"carried forward\" each retro without being acted on.\n\n## Items (from v0.3 + v0.4 retros)\n\n- [ ] `chore(template): add §Notes-on-meta-features to workflow-state-template`\n- [ ] `chore(template): warn on T-AREA-NNN heading at col 0 in implementation-log-template` (footgun for `validateIdAreas`)\n- [ ] `feat(adr): doc-as-contract review protocol for reviewer agent` — v0.4 retro line 100, due 2026-06-01\n- [ ] `chore(template): add worktree-prune item to release-notes-template pre-release checklist` — v0.4 retro\n- [ ] `feat(workflow): add release-tag-pending sub-state to Stage 10` — v0.4 retro line 104, due 2026-07-01 (ADR)\n- [ ] `docs: codify cross-version handoff doc convention` — v0.4 retro line 103\n- [ ] `fix(scripts): warn when quality:metrics --feature is swallowed by npm CLI` — filed separately as #189\n\n## Proposed action\n\nEither file each of the above as its own small issue (so retro tables can link them) or treat this issue as the umbrella with sub-checkboxes.\n\n## Acceptance\n\n- [ ] Decide: umbrella issue (this) or split.\n- [ ] Each retro action linked to a GH issue from its retro entry.\n- [ ] v0.5 retro template includes \"carry-forward actions\" section that *only* accepts links to GH issues.\n\n## Pointers\n\n- [`specs/version-0-3-plan/retrospective.md`](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-3-plan/retrospective.md)\n- [`specs/version-0-4-plan/retrospective.md`](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/retrospective.md)\n- [`templates/retrospective-template.md`](https://github.com/Luis85/agentic-workflow/blob/main/templates/retrospective-template.md)\n- Issue #189 — already-filed retro action\n",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/198/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/198/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25093259053,
    "node_id": "LE_lADOSNUxQM8AAAABBGaZQc8AAAAF16y_LQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25093259053",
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
    "created_at": "2026-05-02T11:42:09Z",
    "label": {
      "name": "enhancement",
      "color": "a2eeef"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/198",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/198/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/198/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/198/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/198",
      "id": 4368800065,
      "node_id": "I_kwDOSNUxQM8AAAABBGaZQQ",
      "number": 198,
      "title": "chore(P3): File v0.3 + v0.4 retro carry-forward actions as GH issues",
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
          "id": 10796282324,
          "node_id": "LA_kwDOSNUxQM8AAAACg4Ix1A",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/documentation",
          "name": "documentation",
          "color": "0075ca",
          "default": true,
          "description": "Improvements or additions to documentation"
        },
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
      "comments": 1,
      "created_at": "2026-05-02T11:42:08Z",
      "updated_at": "2026-05-02T14:23:55Z",
      "closed_at": "2026-05-02T14:23:55Z",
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
      "body": "**Severity:** P3 — carry-forward retro actions never filed as tracked issues.\n\n## Symptom\n\n`specs/version-0-3-plan/retrospective.md` and `specs/version-0-4-plan/retrospective.md` together carry **8+ unfiled actions** with owners and due dates. None of them appear as GitHub issues, so they keep getting \"carried forward\" each retro without being acted on.\n\n## Items (from v0.3 + v0.4 retros)\n\n- [ ] `chore(template): add §Notes-on-meta-features to workflow-state-template`\n- [ ] `chore(template): warn on T-AREA-NNN heading at col 0 in implementation-log-template` (footgun for `validateIdAreas`)\n- [ ] `feat(adr): doc-as-contract review protocol for reviewer agent` — v0.4 retro line 100, due 2026-06-01\n- [ ] `chore(template): add worktree-prune item to release-notes-template pre-release checklist` — v0.4 retro\n- [ ] `feat(workflow): add release-tag-pending sub-state to Stage 10` — v0.4 retro line 104, due 2026-07-01 (ADR)\n- [ ] `docs: codify cross-version handoff doc convention` — v0.4 retro line 103\n- [ ] `fix(scripts): warn when quality:metrics --feature is swallowed by npm CLI` — filed separately as #189\n\n## Proposed action\n\nEither file each of the above as its own small issue (so retro tables can link them) or treat this issue as the umbrella with sub-checkboxes.\n\n## Acceptance\n\n- [ ] Decide: umbrella issue (this) or split.\n- [ ] Each retro action linked to a GH issue from its retro entry.\n- [ ] v0.5 retro template includes \"carry-forward actions\" section that *only* accepts links to GH issues.\n\n## Pointers\n\n- [`specs/version-0-3-plan/retrospective.md`](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-3-plan/retrospective.md)\n- [`specs/version-0-4-plan/retrospective.md`](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/retrospective.md)\n- [`templates/retrospective-template.md`](https://github.com/Luis85/agentic-workflow/blob/main/templates/retrospective-template.md)\n- Issue #189 — already-filed retro action\n",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/198/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/198/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25093259035,
    "node_id": "LE_lADOSNUxQM8AAAABBGaZQc8AAAAF16y_Gw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25093259035",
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
    "created_at": "2026-05-02T11:42:09Z",
    "label": {
      "name": "documentation",
      "color": "0075ca"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/198",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/198/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/198/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/198/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/198",
      "id": 4368800065,
      "node_id": "I_kwDOSNUxQM8AAAABBGaZQQ",
      "number": 198,
      "title": "chore(P3): File v0.3 + v0.4 retro carry-forward actions as GH issues",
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
          "id": 10796282324,
          "node_id": "LA_kwDOSNUxQM8AAAACg4Ix1A",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/documentation",
          "name": "documentation",
          "color": "0075ca",
          "default": true,
          "description": "Improvements or additions to documentation"
        },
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
      "comments": 1,
      "created_at": "2026-05-02T11:42:08Z",
      "updated_at": "2026-05-02T14:23:55Z",
      "closed_at": "2026-05-02T14:23:55Z",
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
      "body": "**Severity:** P3 — carry-forward retro actions never filed as tracked issues.\n\n## Symptom\n\n`specs/version-0-3-plan/retrospective.md` and `specs/version-0-4-plan/retrospective.md` together carry **8+ unfiled actions** with owners and due dates. None of them appear as GitHub issues, so they keep getting \"carried forward\" each retro without being acted on.\n\n## Items (from v0.3 + v0.4 retros)\n\n- [ ] `chore(template): add §Notes-on-meta-features to workflow-state-template`\n- [ ] `chore(template): warn on T-AREA-NNN heading at col 0 in implementation-log-template` (footgun for `validateIdAreas`)\n- [ ] `feat(adr): doc-as-contract review protocol for reviewer agent` — v0.4 retro line 100, due 2026-06-01\n- [ ] `chore(template): add worktree-prune item to release-notes-template pre-release checklist` — v0.4 retro\n- [ ] `feat(workflow): add release-tag-pending sub-state to Stage 10` — v0.4 retro line 104, due 2026-07-01 (ADR)\n- [ ] `docs: codify cross-version handoff doc convention` — v0.4 retro line 103\n- [ ] `fix(scripts): warn when quality:metrics --feature is swallowed by npm CLI` — filed separately as #189\n\n## Proposed action\n\nEither file each of the above as its own small issue (so retro tables can link them) or treat this issue as the umbrella with sub-checkboxes.\n\n## Acceptance\n\n- [ ] Decide: umbrella issue (this) or split.\n- [ ] Each retro action linked to a GH issue from its retro entry.\n- [ ] v0.5 retro template includes \"carry-forward actions\" section that *only* accepts links to GH issues.\n\n## Pointers\n\n- [`specs/version-0-3-plan/retrospective.md`](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-3-plan/retrospective.md)\n- [`specs/version-0-4-plan/retrospective.md`](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/retrospective.md)\n- [`templates/retrospective-template.md`](https://github.com/Luis85/agentic-workflow/blob/main/templates/retrospective-template.md)\n- Issue #189 — already-filed retro action\n",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/198/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/198/timeline",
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
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/198",
    "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
    "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/198/labels{/name}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/198/comments",
    "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/198/events",
    "html_url": "https://github.com/Luis85/agentic-workflow/issues/198",
    "id": 4368800065,
    "node_id": "I_kwDOSNUxQM8AAAABBGaZQQ",
    "number": 198,
    "title": "chore(P3): File v0.3 + v0.4 retro carry-forward actions as GH issues",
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
        "id": 10796282324,
        "node_id": "LA_kwDOSNUxQM8AAAACg4Ix1A",
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/documentation",
        "name": "documentation",
        "color": "0075ca",
        "default": true,
        "description": "Improvements or additions to documentation"
      },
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
    "comments": 1,
    "created_at": "2026-05-02T11:42:08Z",
    "updated_at": "2026-05-02T14:23:55Z",
    "closed_at": "2026-05-02T14:23:55Z",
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
    "body": "**Severity:** P3 — carry-forward retro actions never filed as tracked issues.\n\n## Symptom\n\n`specs/version-0-3-plan/retrospective.md` and `specs/version-0-4-plan/retrospective.md` together carry **8+ unfiled actions** with owners and due dates. None of them appear as GitHub issues, so they keep getting \"carried forward\" each retro without being acted on.\n\n## Items (from v0.3 + v0.4 retros)\n\n- [ ] `chore(template): add §Notes-on-meta-features to workflow-state-template`\n- [ ] `chore(template): warn on T-AREA-NNN heading at col 0 in implementation-log-template` (footgun for `validateIdAreas`)\n- [ ] `feat(adr): doc-as-contract review protocol for reviewer agent` — v0.4 retro line 100, due 2026-06-01\n- [ ] `chore(template): add worktree-prune item to release-notes-template pre-release checklist` — v0.4 retro\n- [ ] `feat(workflow): add release-tag-pending sub-state to Stage 10` — v0.4 retro line 104, due 2026-07-01 (ADR)\n- [ ] `docs: codify cross-version handoff doc convention` — v0.4 retro line 103\n- [ ] `fix(scripts): warn when quality:metrics --feature is swallowed by npm CLI` — filed separately as #189\n\n## Proposed action\n\nEither file each of the above as its own small issue (so retro tables can link them) or treat this issue as the umbrella with sub-checkboxes.\n\n## Acceptance\n\n- [ ] Decide: umbrella issue (this) or split.\n- [ ] Each retro action linked to a GH issue from its retro entry.\n- [ ] v0.5 retro template includes \"carry-forward actions\" section that *only* accepts links to GH issues.\n\n## Pointers\n\n- [`specs/version-0-3-plan/retrospective.md`](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-3-plan/retrospective.md)\n- [`specs/version-0-4-plan/retrospective.md`](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/retrospective.md)\n- [`templates/retrospective-template.md`](https://github.com/Luis85/agentic-workflow/blob/main/templates/retrospective-template.md)\n- Issue #189 — already-filed retro action\n",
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
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/198/reactions",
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
    "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/198/timeline",
    "performed_via_github_app": null,
    "state_reason": "completed",
    "pinned_comment": null
  },
  "comments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4364019280",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/198#issuecomment-4364019280",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/198",
      "id": 4364019280,
      "node_id": "IC_kwDOSNUxQM8AAAABBB2mUA",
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
      "created_at": "2026-05-02T14:23:54Z",
      "updated_at": "2026-05-02T14:23:54Z",
      "body": "Closed by merged PR #218.\n\nAcceptance review:\n- Split decision taken: missing v0.3/v0.4 retro actions were filed as individual issue trackers (#211-#217), with existing trackers reused where present (#89, #189, #199).\n- v0.3 and v0.4 retrospective action rows now link to GitHub issues, PRs, or existing roadmap trackers.\n- `templates/retrospective-template.md` now requires carry-forward actions to link to a GitHub issue, PR, or roadmap item before a retro is complete.\n\nVerification on PR #218: `npm run verify:changed`, `npm run verify`, CI green.",
      "author_association": "OWNER",
      "pin": null,
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4364019280/reactions",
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
      "performed_via_github_app": null
    }
  ],
  "events": [
    {
      "id": 25094736984,
      "node_id": "CE_lADOSNUxQM8AAAABBGaZQc8AAAAF18NMWA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25094736984",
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
      "created_at": "2026-05-02T14:23:55Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/198",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/198/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/198/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/198/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/198",
        "id": 4368800065,
        "node_id": "I_kwDOSNUxQM8AAAABBGaZQQ",
        "number": 198,
        "title": "chore(P3): File v0.3 + v0.4 retro carry-forward actions as GH issues",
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
            "id": 10796282324,
            "node_id": "LA_kwDOSNUxQM8AAAACg4Ix1A",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/documentation",
            "name": "documentation",
            "color": "0075ca",
            "default": true,
            "description": "Improvements or additions to documentation"
          },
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
        "comments": 1,
        "created_at": "2026-05-02T11:42:08Z",
        "updated_at": "2026-05-02T14:23:55Z",
        "closed_at": "2026-05-02T14:23:55Z",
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
        "body": "**Severity:** P3 — carry-forward retro actions never filed as tracked issues.\n\n## Symptom\n\n`specs/version-0-3-plan/retrospective.md` and `specs/version-0-4-plan/retrospective.md` together carry **8+ unfiled actions** with owners and due dates. None of them appear as GitHub issues, so they keep getting \"carried forward\" each retro without being acted on.\n\n## Items (from v0.3 + v0.4 retros)\n\n- [ ] `chore(template): add §Notes-on-meta-features to workflow-state-template`\n- [ ] `chore(template): warn on T-AREA-NNN heading at col 0 in implementation-log-template` (footgun for `validateIdAreas`)\n- [ ] `feat(adr): doc-as-contract review protocol for reviewer agent` — v0.4 retro line 100, due 2026-06-01\n- [ ] `chore(template): add worktree-prune item to release-notes-template pre-release checklist` — v0.4 retro\n- [ ] `feat(workflow): add release-tag-pending sub-state to Stage 10` — v0.4 retro line 104, due 2026-07-01 (ADR)\n- [ ] `docs: codify cross-version handoff doc convention` — v0.4 retro line 103\n- [ ] `fix(scripts): warn when quality:metrics --feature is swallowed by npm CLI` — filed separately as #189\n\n## Proposed action\n\nEither file each of the above as its own small issue (so retro tables can link them) or treat this issue as the umbrella with sub-checkboxes.\n\n## Acceptance\n\n- [ ] Decide: umbrella issue (this) or split.\n- [ ] Each retro action linked to a GH issue from its retro entry.\n- [ ] v0.5 retro template includes \"carry-forward actions\" section that *only* accepts links to GH issues.\n\n## Pointers\n\n- [`specs/version-0-3-plan/retrospective.md`](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-3-plan/retrospective.md)\n- [`specs/version-0-4-plan/retrospective.md`](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/retrospective.md)\n- [`templates/retrospective-template.md`](https://github.com/Luis85/agentic-workflow/blob/main/templates/retrospective-template.md)\n- Issue #189 — already-filed retro action\n",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/198/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/198/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25094322441,
      "node_id": "LE_lADOSNUxQM8AAAABBGaZQc8AAAAF17z5CQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25094322441",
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
      "created_at": "2026-05-02T13:41:47Z",
      "label": {
        "name": "P3",
        "color": "fbca04"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/198",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/198/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/198/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/198/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/198",
        "id": 4368800065,
        "node_id": "I_kwDOSNUxQM8AAAABBGaZQQ",
        "number": 198,
        "title": "chore(P3): File v0.3 + v0.4 retro carry-forward actions as GH issues",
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
            "id": 10796282324,
            "node_id": "LA_kwDOSNUxQM8AAAACg4Ix1A",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/documentation",
            "name": "documentation",
            "color": "0075ca",
            "default": true,
            "description": "Improvements or additions to documentation"
          },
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
        "comments": 1,
        "created_at": "2026-05-02T11:42:08Z",
        "updated_at": "2026-05-02T14:23:55Z",
        "closed_at": "2026-05-02T14:23:55Z",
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
        "body": "**Severity:** P3 — carry-forward retro actions never filed as tracked issues.\n\n## Symptom\n\n`specs/version-0-3-plan/retrospective.md` and `specs/version-0-4-plan/retrospective.md` together carry **8+ unfiled actions** with owners and due dates. None of them appear as GitHub issues, so they keep getting \"carried forward\" each retro without being acted on.\n\n## Items (from v0.3 + v0.4 retros)\n\n- [ ] `chore(template): add §Notes-on-meta-features to workflow-state-template`\n- [ ] `chore(template): warn on T-AREA-NNN heading at col 0 in implementation-log-template` (footgun for `validateIdAreas`)\n- [ ] `feat(adr): doc-as-contract review protocol for reviewer agent` — v0.4 retro line 100, due 2026-06-01\n- [ ] `chore(template): add worktree-prune item to release-notes-template pre-release checklist` — v0.4 retro\n- [ ] `feat(workflow): add release-tag-pending sub-state to Stage 10` — v0.4 retro line 104, due 2026-07-01 (ADR)\n- [ ] `docs: codify cross-version handoff doc convention` — v0.4 retro line 103\n- [ ] `fix(scripts): warn when quality:metrics --feature is swallowed by npm CLI` — filed separately as #189\n\n## Proposed action\n\nEither file each of the above as its own small issue (so retro tables can link them) or treat this issue as the umbrella with sub-checkboxes.\n\n## Acceptance\n\n- [ ] Decide: umbrella issue (this) or split.\n- [ ] Each retro action linked to a GH issue from its retro entry.\n- [ ] v0.5 retro template includes \"carry-forward actions\" section that *only* accepts links to GH issues.\n\n## Pointers\n\n- [`specs/version-0-3-plan/retrospective.md`](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-3-plan/retrospective.md)\n- [`specs/version-0-4-plan/retrospective.md`](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/retrospective.md)\n- [`templates/retrospective-template.md`](https://github.com/Luis85/agentic-workflow/blob/main/templates/retrospective-template.md)\n- Issue #189 — already-filed retro action\n",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/198/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/198/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25093259053,
      "node_id": "LE_lADOSNUxQM8AAAABBGaZQc8AAAAF16y_LQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25093259053",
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
      "created_at": "2026-05-02T11:42:09Z",
      "label": {
        "name": "enhancement",
        "color": "a2eeef"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/198",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/198/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/198/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/198/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/198",
        "id": 4368800065,
        "node_id": "I_kwDOSNUxQM8AAAABBGaZQQ",
        "number": 198,
        "title": "chore(P3): File v0.3 + v0.4 retro carry-forward actions as GH issues",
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
            "id": 10796282324,
            "node_id": "LA_kwDOSNUxQM8AAAACg4Ix1A",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/documentation",
            "name": "documentation",
            "color": "0075ca",
            "default": true,
            "description": "Improvements or additions to documentation"
          },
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
        "comments": 1,
        "created_at": "2026-05-02T11:42:08Z",
        "updated_at": "2026-05-02T14:23:55Z",
        "closed_at": "2026-05-02T14:23:55Z",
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
        "body": "**Severity:** P3 — carry-forward retro actions never filed as tracked issues.\n\n## Symptom\n\n`specs/version-0-3-plan/retrospective.md` and `specs/version-0-4-plan/retrospective.md` together carry **8+ unfiled actions** with owners and due dates. None of them appear as GitHub issues, so they keep getting \"carried forward\" each retro without being acted on.\n\n## Items (from v0.3 + v0.4 retros)\n\n- [ ] `chore(template): add §Notes-on-meta-features to workflow-state-template`\n- [ ] `chore(template): warn on T-AREA-NNN heading at col 0 in implementation-log-template` (footgun for `validateIdAreas`)\n- [ ] `feat(adr): doc-as-contract review protocol for reviewer agent` — v0.4 retro line 100, due 2026-06-01\n- [ ] `chore(template): add worktree-prune item to release-notes-template pre-release checklist` — v0.4 retro\n- [ ] `feat(workflow): add release-tag-pending sub-state to Stage 10` — v0.4 retro line 104, due 2026-07-01 (ADR)\n- [ ] `docs: codify cross-version handoff doc convention` — v0.4 retro line 103\n- [ ] `fix(scripts): warn when quality:metrics --feature is swallowed by npm CLI` — filed separately as #189\n\n## Proposed action\n\nEither file each of the above as its own small issue (so retro tables can link them) or treat this issue as the umbrella with sub-checkboxes.\n\n## Acceptance\n\n- [ ] Decide: umbrella issue (this) or split.\n- [ ] Each retro action linked to a GH issue from its retro entry.\n- [ ] v0.5 retro template includes \"carry-forward actions\" section that *only* accepts links to GH issues.\n\n## Pointers\n\n- [`specs/version-0-3-plan/retrospective.md`](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-3-plan/retrospective.md)\n- [`specs/version-0-4-plan/retrospective.md`](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/retrospective.md)\n- [`templates/retrospective-template.md`](https://github.com/Luis85/agentic-workflow/blob/main/templates/retrospective-template.md)\n- Issue #189 — already-filed retro action\n",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/198/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/198/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25093259035,
      "node_id": "LE_lADOSNUxQM8AAAABBGaZQc8AAAAF16y_Gw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25093259035",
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
      "created_at": "2026-05-02T11:42:09Z",
      "label": {
        "name": "documentation",
        "color": "0075ca"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/198",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/198/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/198/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/198/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/198",
        "id": 4368800065,
        "node_id": "I_kwDOSNUxQM8AAAABBGaZQQ",
        "number": 198,
        "title": "chore(P3): File v0.3 + v0.4 retro carry-forward actions as GH issues",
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
            "id": 10796282324,
            "node_id": "LA_kwDOSNUxQM8AAAACg4Ix1A",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/documentation",
            "name": "documentation",
            "color": "0075ca",
            "default": true,
            "description": "Improvements or additions to documentation"
          },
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
        "comments": 1,
        "created_at": "2026-05-02T11:42:08Z",
        "updated_at": "2026-05-02T14:23:55Z",
        "closed_at": "2026-05-02T14:23:55Z",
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
        "body": "**Severity:** P3 — carry-forward retro actions never filed as tracked issues.\n\n## Symptom\n\n`specs/version-0-3-plan/retrospective.md` and `specs/version-0-4-plan/retrospective.md` together carry **8+ unfiled actions** with owners and due dates. None of them appear as GitHub issues, so they keep getting \"carried forward\" each retro without being acted on.\n\n## Items (from v0.3 + v0.4 retros)\n\n- [ ] `chore(template): add §Notes-on-meta-features to workflow-state-template`\n- [ ] `chore(template): warn on T-AREA-NNN heading at col 0 in implementation-log-template` (footgun for `validateIdAreas`)\n- [ ] `feat(adr): doc-as-contract review protocol for reviewer agent` — v0.4 retro line 100, due 2026-06-01\n- [ ] `chore(template): add worktree-prune item to release-notes-template pre-release checklist` — v0.4 retro\n- [ ] `feat(workflow): add release-tag-pending sub-state to Stage 10` — v0.4 retro line 104, due 2026-07-01 (ADR)\n- [ ] `docs: codify cross-version handoff doc convention` — v0.4 retro line 103\n- [ ] `fix(scripts): warn when quality:metrics --feature is swallowed by npm CLI` — filed separately as #189\n\n## Proposed action\n\nEither file each of the above as its own small issue (so retro tables can link them) or treat this issue as the umbrella with sub-checkboxes.\n\n## Acceptance\n\n- [ ] Decide: umbrella issue (this) or split.\n- [ ] Each retro action linked to a GH issue from its retro entry.\n- [ ] v0.5 retro template includes \"carry-forward actions\" section that *only* accepts links to GH issues.\n\n## Pointers\n\n- [`specs/version-0-3-plan/retrospective.md`](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-3-plan/retrospective.md)\n- [`specs/version-0-4-plan/retrospective.md`](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/retrospective.md)\n- [`templates/retrospective-template.md`](https://github.com/Luis85/agentic-workflow/blob/main/templates/retrospective-template.md)\n- Issue #189 — already-filed retro action\n",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/198/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/198/timeline",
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
