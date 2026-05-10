---
number: 195
kind: issue
type: issue
type_locked: false
title: "chore(P2): v0.6 scope-cut decision — protect v1.0 timeline"
aliases:
  - "chore(P2): v0.6 scope-cut decision — protect v1.0 timeline"
state: closed
state_reason: completed
url: https://github.com/Luis85/agentic-workflow/issues/195
author: Luis85
labels:
  - enhancement
  - roadmap
  - P2
  - roadmap:productization-v06
milestone: null
assignees: []
created_at: 2026-05-02T11:41:20Z
updated_at: 2026-05-05T18:49:58Z
closed_at: 2026-05-02T20:19:28Z
comments_count: 1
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
  - roadmap
  - P2
  - roadmap:productization-v06
  - kind/issue
  - type/issue
  - status/cancelled
---

# chore(P2): v0.6 scope-cut decision — protect v1.0 timeline

Source: https://github.com/Luis85/agentic-workflow/issues/195

## Body

**Severity:** P2 — protect v1.0 timeline.

## Problem

v0.6 (#91) carries 14 tasks across 7 parallel Wave-1 PRs (#175–#181), plus 2 Wave-2 PRs (PR-H public positioning, PR-I release readiness). PR #235 resolved the three blocking CLAR items, but each remaining Wave-1 PR still needs an explicit ship/slip/defer verdict before the scope-cut issue is complete.

Scope:

- T-V06-001/002 — steering profile (✅ done, PR #175)
- T-V06-003/004 — golden-path proof
- T-V06-005/006/007 — cross-tool adapter inventory + first adapters + drift checks
- T-V06-008/009 — opt-in hook packs
- T-V06-010 — agentic security review path
- T-V06-011 — adoption profiles
- T-V06-013 — ISO 9001:2026 watch
- T-V06-012/014 — public positioning + release readiness

Multiple tasks each individually expand the surface area pre-v1.0. v1.0 (#92) lists v0.6 as a hard prerequisite.

## Decisions already recorded

- `CLAR-V06-001`: v0.6 does **not** implement the full cross-tool adapter set. Ship a thin first-class set: Claude Code baseline, Codex, Copilot, and one editor-agent path through Cursor/Aider-style guidance. Defer fuller native adapters or generation.
- `CLAR-V06-002`: agentic security is a QA/reviewer extension, not a new optional track; see ADR-0026.
- `CLAR-V06-003`: start with maintainer-run golden-path evidence plus CI validation of artifacts/scripts. Defer fully automated CI execution of the interactive demo until the path is stable.

## Remaining decision needed

Resolved by #238 and reflected in #91:

- #176 PR-B golden-path proof — ships in v0.6 with the CLAR-V06-003 maintainer-run evidence constraint.
- #177 PR-C cross-tool adapters — ships in v0.6 as the thin first-class set from CLAR-V06-001; fuller native adapters/generation deferred beyond v0.6.
- #178 PR-D hook packs — slips to v0.7 as optional automation hardening.
- #179 PR-E agentic security review path — ships in v0.6 as a QA/reviewer extension only.
- #180 PR-F adoption profiles — ships in v0.6 as lightweight routing to existing surfaces.
- #181 PR-G ISO 9001:2026 watch — ships in v0.6 as a watch item and follow-up trigger only.

## Recommended scope-cut candidates (for human decision)

- Cross-tool adapters (PR-C / T-V06-005..007): narrow to the thin v0.6 set recorded above; fuller native adapters/generation can slip.
- Hook packs (PR-D / T-V06-008/009): opt-in mechanism; could ride v0.7 automation hardening.
- Agentic security path (PR-E / T-V06-010): in-scope only as QA/reviewer extension, not a new track.

## Acceptance

- [x] Decision recorded in `specs/version-0-6-plan/workflow-state.md` hand-off notes.
- [x] Each Wave-1 PR has explicit "ships in v0.6 / slips to v0.7 / deferred" verdict.
- [x] CLAR-V06-001..003 resolved.
- [x] v0.6 issue (#91) Wave 1 table reflects scope-cut decisions.

## Pointers

- Issue [#91](https://github.com/Luis85/agentic-workflow/issues/91) — v0.6 tracker
- PR #235 — clarification slate closure
- PR #238 — scope-cut verdict record
- [`specs/version-0-6-plan/`](https://github.com/Luis85/agentic-workflow/tree/main/specs/version-0-6-plan)
- Issue [#92](https://github.com/Luis85/agentic-workflow/issues/92) — v1.0 readiness

## Comments

### Comment 4364559709

- Author: Luis85
- Created: 2026-05-02T19:29:35Z
- Updated: 2026-05-02T19:29:35Z
- URL: https://github.com/Luis85/agentic-workflow/issues/195#issuecomment-4364559709

v0.6 scope-cut clarifications are recorded in draft PR #235: https://github.com/Luis85/agentic-workflow/pull/235

Recorded decisions:
- `CLAR-V06-001`: v0.6 ships a thin first-class adapter set: Claude Code baseline, Codex, Copilot, and one editor-agent path through Cursor/Aider-style guidance; fuller native adapters/generation are deferred.
- `CLAR-V06-003`: golden-path proof starts as maintainer-run evidence plus CI validation of artifacts/scripts; full CI execution of the interactive demo is deferred until stable.
- `CLAR-V06-002` remains resolved by ADR-0026 as a QA/reviewer extension, not a new track.

## Issue Events

```json
[
  {
    "id": 25189858076,
    "node_id": "LE_lADOSNUxQM8AAAABBGaSac8AAAAF3W67HA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25189858076",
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
    "created_at": "2026-05-05T18:49:58Z",
    "label": {
      "name": "roadmap:productization-v06",
      "color": "22d3ee"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/195",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/195/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/195/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/195/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/195",
      "id": 4368798313,
      "node_id": "I_kwDOSNUxQM8AAAABBGaSaQ",
      "number": 195,
      "title": "chore(P2): v0.6 scope-cut decision — protect v1.0 timeline",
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
          "id": 10832181916,
          "node_id": "LA_kwDOSNUxQM8AAAAChaX6nA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap",
          "name": "roadmap",
          "color": "5319e7",
          "default": false,
          "description": "Roadmap epic / version-tracking issue"
        },
        {
          "id": 10845759289,
          "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
          "name": "P2",
          "color": "d93f0b",
          "default": false,
          "description": "High / next-up, important but not blocking"
        },
        {
          "id": 10872206876,
          "node_id": "LA_kwDOSNUxQM8AAAACiAi2HA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:productization-v06",
          "name": "roadmap:productization-v06",
          "color": "22d3ee",
          "default": false,
          "description": "v0.6 productization — adoption, cross-tool, golden-path proof, security review"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 1,
      "created_at": "2026-05-02T11:41:20Z",
      "updated_at": "2026-05-05T18:49:58Z",
      "closed_at": "2026-05-02T20:19:28Z",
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
      "body": "**Severity:** P2 — protect v1.0 timeline.\n\n## Problem\n\nv0.6 (#91) carries 14 tasks across 7 parallel Wave-1 PRs (#175–#181), plus 2 Wave-2 PRs (PR-H public positioning, PR-I release readiness). PR #235 resolved the three blocking CLAR items, but each remaining Wave-1 PR still needs an explicit ship/slip/defer verdict before the scope-cut issue is complete.\n\nScope:\n\n- T-V06-001/002 — steering profile (✅ done, PR #175)\n- T-V06-003/004 — golden-path proof\n- T-V06-005/006/007 — cross-tool adapter inventory + first adapters + drift checks\n- T-V06-008/009 — opt-in hook packs\n- T-V06-010 — agentic security review path\n- T-V06-011 — adoption profiles\n- T-V06-013 — ISO 9001:2026 watch\n- T-V06-012/014 — public positioning + release readiness\n\nMultiple tasks each individually expand the surface area pre-v1.0. v1.0 (#92) lists v0.6 as a hard prerequisite.\n\n## Decisions already recorded\n\n- `CLAR-V06-001`: v0.6 does **not** implement the full cross-tool adapter set. Ship a thin first-class set: Claude Code baseline, Codex, Copilot, and one editor-agent path through Cursor/Aider-style guidance. Defer fuller native adapters or generation.\n- `CLAR-V06-002`: agentic security is a QA/reviewer extension, not a new optional track; see ADR-0026.\n- `CLAR-V06-003`: start with maintainer-run golden-path evidence plus CI validation of artifacts/scripts. Defer fully automated CI execution of the interactive demo until the path is stable.\n\n## Remaining decision needed\n\nResolved by #238 and reflected in #91:\n\n- #176 PR-B golden-path proof — ships in v0.6 with the CLAR-V06-003 maintainer-run evidence constraint.\n- #177 PR-C cross-tool adapters — ships in v0.6 as the thin first-class set from CLAR-V06-001; fuller native adapters/generation deferred beyond v0.6.\n- #178 PR-D hook packs — slips to v0.7 as optional automation hardening.\n- #179 PR-E agentic security review path — ships in v0.6 as a QA/reviewer extension only.\n- #180 PR-F adoption profiles — ships in v0.6 as lightweight routing to existing surfaces.\n- #181 PR-G ISO 9001:2026 watch — ships in v0.6 as a watch item and follow-up trigger only.\n\n## Recommended scope-cut candidates (for human decision)\n\n- Cross-tool adapters (PR-C / T-V06-005..007): narrow to the thin v0.6 set recorded above; fuller native adapters/generation can slip.\n- Hook packs (PR-D / T-V06-008/009): opt-in mechanism; could ride v0.7 automation hardening.\n- Agentic security path (PR-E / T-V06-010): in-scope only as QA/reviewer extension, not a new track.\n\n## Acceptance\n\n- [x] Decision recorded in `specs/version-0-6-plan/workflow-state.md` hand-off notes.\n- [x] Each Wave-1 PR has explicit \"ships in v0.6 / slips to v0.7 / deferred\" verdict.\n- [x] CLAR-V06-001..003 resolved.\n- [x] v0.6 issue (#91) Wave 1 table reflects scope-cut decisions.\n\n## Pointers\n\n- Issue [#91](https://github.com/Luis85/agentic-workflow/issues/91) — v0.6 tracker\n- PR #235 — clarification slate closure\n- PR #238 — scope-cut verdict record\n- [`specs/version-0-6-plan/`](https://github.com/Luis85/agentic-workflow/tree/main/specs/version-0-6-plan)\n- Issue [#92](https://github.com/Luis85/agentic-workflow/issues/92) — v1.0 readiness",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/195/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/195/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25098211128,
    "node_id": "CE_lADOSNUxQM8AAAABBGaSac8AAAAF1_hPOA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25098211128",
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
    "created_at": "2026-05-02T20:19:28Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/195",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/195/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/195/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/195/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/195",
      "id": 4368798313,
      "node_id": "I_kwDOSNUxQM8AAAABBGaSaQ",
      "number": 195,
      "title": "chore(P2): v0.6 scope-cut decision — protect v1.0 timeline",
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
          "id": 10832181916,
          "node_id": "LA_kwDOSNUxQM8AAAAChaX6nA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap",
          "name": "roadmap",
          "color": "5319e7",
          "default": false,
          "description": "Roadmap epic / version-tracking issue"
        },
        {
          "id": 10845759289,
          "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
          "name": "P2",
          "color": "d93f0b",
          "default": false,
          "description": "High / next-up, important but not blocking"
        },
        {
          "id": 10872206876,
          "node_id": "LA_kwDOSNUxQM8AAAACiAi2HA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:productization-v06",
          "name": "roadmap:productization-v06",
          "color": "22d3ee",
          "default": false,
          "description": "v0.6 productization — adoption, cross-tool, golden-path proof, security review"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 1,
      "created_at": "2026-05-02T11:41:20Z",
      "updated_at": "2026-05-05T18:49:58Z",
      "closed_at": "2026-05-02T20:19:28Z",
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
      "body": "**Severity:** P2 — protect v1.0 timeline.\n\n## Problem\n\nv0.6 (#91) carries 14 tasks across 7 parallel Wave-1 PRs (#175–#181), plus 2 Wave-2 PRs (PR-H public positioning, PR-I release readiness). PR #235 resolved the three blocking CLAR items, but each remaining Wave-1 PR still needs an explicit ship/slip/defer verdict before the scope-cut issue is complete.\n\nScope:\n\n- T-V06-001/002 — steering profile (✅ done, PR #175)\n- T-V06-003/004 — golden-path proof\n- T-V06-005/006/007 — cross-tool adapter inventory + first adapters + drift checks\n- T-V06-008/009 — opt-in hook packs\n- T-V06-010 — agentic security review path\n- T-V06-011 — adoption profiles\n- T-V06-013 — ISO 9001:2026 watch\n- T-V06-012/014 — public positioning + release readiness\n\nMultiple tasks each individually expand the surface area pre-v1.0. v1.0 (#92) lists v0.6 as a hard prerequisite.\n\n## Decisions already recorded\n\n- `CLAR-V06-001`: v0.6 does **not** implement the full cross-tool adapter set. Ship a thin first-class set: Claude Code baseline, Codex, Copilot, and one editor-agent path through Cursor/Aider-style guidance. Defer fuller native adapters or generation.\n- `CLAR-V06-002`: agentic security is a QA/reviewer extension, not a new optional track; see ADR-0026.\n- `CLAR-V06-003`: start with maintainer-run golden-path evidence plus CI validation of artifacts/scripts. Defer fully automated CI execution of the interactive demo until the path is stable.\n\n## Remaining decision needed\n\nResolved by #238 and reflected in #91:\n\n- #176 PR-B golden-path proof — ships in v0.6 with the CLAR-V06-003 maintainer-run evidence constraint.\n- #177 PR-C cross-tool adapters — ships in v0.6 as the thin first-class set from CLAR-V06-001; fuller native adapters/generation deferred beyond v0.6.\n- #178 PR-D hook packs — slips to v0.7 as optional automation hardening.\n- #179 PR-E agentic security review path — ships in v0.6 as a QA/reviewer extension only.\n- #180 PR-F adoption profiles — ships in v0.6 as lightweight routing to existing surfaces.\n- #181 PR-G ISO 9001:2026 watch — ships in v0.6 as a watch item and follow-up trigger only.\n\n## Recommended scope-cut candidates (for human decision)\n\n- Cross-tool adapters (PR-C / T-V06-005..007): narrow to the thin v0.6 set recorded above; fuller native adapters/generation can slip.\n- Hook packs (PR-D / T-V06-008/009): opt-in mechanism; could ride v0.7 automation hardening.\n- Agentic security path (PR-E / T-V06-010): in-scope only as QA/reviewer extension, not a new track.\n\n## Acceptance\n\n- [x] Decision recorded in `specs/version-0-6-plan/workflow-state.md` hand-off notes.\n- [x] Each Wave-1 PR has explicit \"ships in v0.6 / slips to v0.7 / deferred\" verdict.\n- [x] CLAR-V06-001..003 resolved.\n- [x] v0.6 issue (#91) Wave 1 table reflects scope-cut decisions.\n\n## Pointers\n\n- Issue [#91](https://github.com/Luis85/agentic-workflow/issues/91) — v0.6 tracker\n- PR #235 — clarification slate closure\n- PR #238 — scope-cut verdict record\n- [`specs/version-0-6-plan/`](https://github.com/Luis85/agentic-workflow/tree/main/specs/version-0-6-plan)\n- Issue [#92](https://github.com/Luis85/agentic-workflow/issues/92) — v1.0 readiness",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/195/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/195/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25098181127,
    "node_id": "REFE_lADOSNUxQM8AAAABBGaSac8AAAAF1_faBw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25098181127",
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
    "commit_id": "5c49611e34527ca06272afeb92270dfbad37c9fb",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/5c49611e34527ca06272afeb92270dfbad37c9fb",
    "created_at": "2026-05-02T20:16:56Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/195",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/195/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/195/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/195/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/195",
      "id": 4368798313,
      "node_id": "I_kwDOSNUxQM8AAAABBGaSaQ",
      "number": 195,
      "title": "chore(P2): v0.6 scope-cut decision — protect v1.0 timeline",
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
          "id": 10832181916,
          "node_id": "LA_kwDOSNUxQM8AAAAChaX6nA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap",
          "name": "roadmap",
          "color": "5319e7",
          "default": false,
          "description": "Roadmap epic / version-tracking issue"
        },
        {
          "id": 10845759289,
          "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
          "name": "P2",
          "color": "d93f0b",
          "default": false,
          "description": "High / next-up, important but not blocking"
        },
        {
          "id": 10872206876,
          "node_id": "LA_kwDOSNUxQM8AAAACiAi2HA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:productization-v06",
          "name": "roadmap:productization-v06",
          "color": "22d3ee",
          "default": false,
          "description": "v0.6 productization — adoption, cross-tool, golden-path proof, security review"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 1,
      "created_at": "2026-05-02T11:41:20Z",
      "updated_at": "2026-05-05T18:49:58Z",
      "closed_at": "2026-05-02T20:19:28Z",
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
      "body": "**Severity:** P2 — protect v1.0 timeline.\n\n## Problem\n\nv0.6 (#91) carries 14 tasks across 7 parallel Wave-1 PRs (#175–#181), plus 2 Wave-2 PRs (PR-H public positioning, PR-I release readiness). PR #235 resolved the three blocking CLAR items, but each remaining Wave-1 PR still needs an explicit ship/slip/defer verdict before the scope-cut issue is complete.\n\nScope:\n\n- T-V06-001/002 — steering profile (✅ done, PR #175)\n- T-V06-003/004 — golden-path proof\n- T-V06-005/006/007 — cross-tool adapter inventory + first adapters + drift checks\n- T-V06-008/009 — opt-in hook packs\n- T-V06-010 — agentic security review path\n- T-V06-011 — adoption profiles\n- T-V06-013 — ISO 9001:2026 watch\n- T-V06-012/014 — public positioning + release readiness\n\nMultiple tasks each individually expand the surface area pre-v1.0. v1.0 (#92) lists v0.6 as a hard prerequisite.\n\n## Decisions already recorded\n\n- `CLAR-V06-001`: v0.6 does **not** implement the full cross-tool adapter set. Ship a thin first-class set: Claude Code baseline, Codex, Copilot, and one editor-agent path through Cursor/Aider-style guidance. Defer fuller native adapters or generation.\n- `CLAR-V06-002`: agentic security is a QA/reviewer extension, not a new optional track; see ADR-0026.\n- `CLAR-V06-003`: start with maintainer-run golden-path evidence plus CI validation of artifacts/scripts. Defer fully automated CI execution of the interactive demo until the path is stable.\n\n## Remaining decision needed\n\nResolved by #238 and reflected in #91:\n\n- #176 PR-B golden-path proof — ships in v0.6 with the CLAR-V06-003 maintainer-run evidence constraint.\n- #177 PR-C cross-tool adapters — ships in v0.6 as the thin first-class set from CLAR-V06-001; fuller native adapters/generation deferred beyond v0.6.\n- #178 PR-D hook packs — slips to v0.7 as optional automation hardening.\n- #179 PR-E agentic security review path — ships in v0.6 as a QA/reviewer extension only.\n- #180 PR-F adoption profiles — ships in v0.6 as lightweight routing to existing surfaces.\n- #181 PR-G ISO 9001:2026 watch — ships in v0.6 as a watch item and follow-up trigger only.\n\n## Recommended scope-cut candidates (for human decision)\n\n- Cross-tool adapters (PR-C / T-V06-005..007): narrow to the thin v0.6 set recorded above; fuller native adapters/generation can slip.\n- Hook packs (PR-D / T-V06-008/009): opt-in mechanism; could ride v0.7 automation hardening.\n- Agentic security path (PR-E / T-V06-010): in-scope only as QA/reviewer extension, not a new track.\n\n## Acceptance\n\n- [x] Decision recorded in `specs/version-0-6-plan/workflow-state.md` hand-off notes.\n- [x] Each Wave-1 PR has explicit \"ships in v0.6 / slips to v0.7 / deferred\" verdict.\n- [x] CLAR-V06-001..003 resolved.\n- [x] v0.6 issue (#91) Wave 1 table reflects scope-cut decisions.\n\n## Pointers\n\n- Issue [#91](https://github.com/Luis85/agentic-workflow/issues/91) — v0.6 tracker\n- PR #235 — clarification slate closure\n- PR #238 — scope-cut verdict record\n- [`specs/version-0-6-plan/`](https://github.com/Luis85/agentic-workflow/tree/main/specs/version-0-6-plan)\n- Issue [#92](https://github.com/Luis85/agentic-workflow/issues/92) — v1.0 readiness",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/195/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/195/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25094320864,
    "node_id": "LE_lADOSNUxQM8AAAABBGaSac8AAAAF17zy4A",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25094320864",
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
    "created_at": "2026-05-02T13:41:36Z",
    "label": {
      "name": "P2",
      "color": "d93f0b"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/195",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/195/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/195/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/195/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/195",
      "id": 4368798313,
      "node_id": "I_kwDOSNUxQM8AAAABBGaSaQ",
      "number": 195,
      "title": "chore(P2): v0.6 scope-cut decision — protect v1.0 timeline",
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
          "id": 10832181916,
          "node_id": "LA_kwDOSNUxQM8AAAAChaX6nA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap",
          "name": "roadmap",
          "color": "5319e7",
          "default": false,
          "description": "Roadmap epic / version-tracking issue"
        },
        {
          "id": 10845759289,
          "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
          "name": "P2",
          "color": "d93f0b",
          "default": false,
          "description": "High / next-up, important but not blocking"
        },
        {
          "id": 10872206876,
          "node_id": "LA_kwDOSNUxQM8AAAACiAi2HA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:productization-v06",
          "name": "roadmap:productization-v06",
          "color": "22d3ee",
          "default": false,
          "description": "v0.6 productization — adoption, cross-tool, golden-path proof, security review"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 1,
      "created_at": "2026-05-02T11:41:20Z",
      "updated_at": "2026-05-05T18:49:58Z",
      "closed_at": "2026-05-02T20:19:28Z",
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
      "body": "**Severity:** P2 — protect v1.0 timeline.\n\n## Problem\n\nv0.6 (#91) carries 14 tasks across 7 parallel Wave-1 PRs (#175–#181), plus 2 Wave-2 PRs (PR-H public positioning, PR-I release readiness). PR #235 resolved the three blocking CLAR items, but each remaining Wave-1 PR still needs an explicit ship/slip/defer verdict before the scope-cut issue is complete.\n\nScope:\n\n- T-V06-001/002 — steering profile (✅ done, PR #175)\n- T-V06-003/004 — golden-path proof\n- T-V06-005/006/007 — cross-tool adapter inventory + first adapters + drift checks\n- T-V06-008/009 — opt-in hook packs\n- T-V06-010 — agentic security review path\n- T-V06-011 — adoption profiles\n- T-V06-013 — ISO 9001:2026 watch\n- T-V06-012/014 — public positioning + release readiness\n\nMultiple tasks each individually expand the surface area pre-v1.0. v1.0 (#92) lists v0.6 as a hard prerequisite.\n\n## Decisions already recorded\n\n- `CLAR-V06-001`: v0.6 does **not** implement the full cross-tool adapter set. Ship a thin first-class set: Claude Code baseline, Codex, Copilot, and one editor-agent path through Cursor/Aider-style guidance. Defer fuller native adapters or generation.\n- `CLAR-V06-002`: agentic security is a QA/reviewer extension, not a new optional track; see ADR-0026.\n- `CLAR-V06-003`: start with maintainer-run golden-path evidence plus CI validation of artifacts/scripts. Defer fully automated CI execution of the interactive demo until the path is stable.\n\n## Remaining decision needed\n\nResolved by #238 and reflected in #91:\n\n- #176 PR-B golden-path proof — ships in v0.6 with the CLAR-V06-003 maintainer-run evidence constraint.\n- #177 PR-C cross-tool adapters — ships in v0.6 as the thin first-class set from CLAR-V06-001; fuller native adapters/generation deferred beyond v0.6.\n- #178 PR-D hook packs — slips to v0.7 as optional automation hardening.\n- #179 PR-E agentic security review path — ships in v0.6 as a QA/reviewer extension only.\n- #180 PR-F adoption profiles — ships in v0.6 as lightweight routing to existing surfaces.\n- #181 PR-G ISO 9001:2026 watch — ships in v0.6 as a watch item and follow-up trigger only.\n\n## Recommended scope-cut candidates (for human decision)\n\n- Cross-tool adapters (PR-C / T-V06-005..007): narrow to the thin v0.6 set recorded above; fuller native adapters/generation can slip.\n- Hook packs (PR-D / T-V06-008/009): opt-in mechanism; could ride v0.7 automation hardening.\n- Agentic security path (PR-E / T-V06-010): in-scope only as QA/reviewer extension, not a new track.\n\n## Acceptance\n\n- [x] Decision recorded in `specs/version-0-6-plan/workflow-state.md` hand-off notes.\n- [x] Each Wave-1 PR has explicit \"ships in v0.6 / slips to v0.7 / deferred\" verdict.\n- [x] CLAR-V06-001..003 resolved.\n- [x] v0.6 issue (#91) Wave 1 table reflects scope-cut decisions.\n\n## Pointers\n\n- Issue [#91](https://github.com/Luis85/agentic-workflow/issues/91) — v0.6 tracker\n- PR #235 — clarification slate closure\n- PR #238 — scope-cut verdict record\n- [`specs/version-0-6-plan/`](https://github.com/Luis85/agentic-workflow/tree/main/specs/version-0-6-plan)\n- Issue [#92](https://github.com/Luis85/agentic-workflow/issues/92) — v1.0 readiness",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/195/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/195/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25093251029,
    "node_id": "LE_lADOSNUxQM8AAAABBGaSac8AAAAF16yf1Q",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25093251029",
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
    "created_at": "2026-05-02T11:41:22Z",
    "label": {
      "name": "roadmap",
      "color": "5319e7"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/195",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/195/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/195/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/195/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/195",
      "id": 4368798313,
      "node_id": "I_kwDOSNUxQM8AAAABBGaSaQ",
      "number": 195,
      "title": "chore(P2): v0.6 scope-cut decision — protect v1.0 timeline",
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
          "id": 10832181916,
          "node_id": "LA_kwDOSNUxQM8AAAAChaX6nA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap",
          "name": "roadmap",
          "color": "5319e7",
          "default": false,
          "description": "Roadmap epic / version-tracking issue"
        },
        {
          "id": 10845759289,
          "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
          "name": "P2",
          "color": "d93f0b",
          "default": false,
          "description": "High / next-up, important but not blocking"
        },
        {
          "id": 10872206876,
          "node_id": "LA_kwDOSNUxQM8AAAACiAi2HA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:productization-v06",
          "name": "roadmap:productization-v06",
          "color": "22d3ee",
          "default": false,
          "description": "v0.6 productization — adoption, cross-tool, golden-path proof, security review"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 1,
      "created_at": "2026-05-02T11:41:20Z",
      "updated_at": "2026-05-05T18:49:58Z",
      "closed_at": "2026-05-02T20:19:28Z",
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
      "body": "**Severity:** P2 — protect v1.0 timeline.\n\n## Problem\n\nv0.6 (#91) carries 14 tasks across 7 parallel Wave-1 PRs (#175–#181), plus 2 Wave-2 PRs (PR-H public positioning, PR-I release readiness). PR #235 resolved the three blocking CLAR items, but each remaining Wave-1 PR still needs an explicit ship/slip/defer verdict before the scope-cut issue is complete.\n\nScope:\n\n- T-V06-001/002 — steering profile (✅ done, PR #175)\n- T-V06-003/004 — golden-path proof\n- T-V06-005/006/007 — cross-tool adapter inventory + first adapters + drift checks\n- T-V06-008/009 — opt-in hook packs\n- T-V06-010 — agentic security review path\n- T-V06-011 — adoption profiles\n- T-V06-013 — ISO 9001:2026 watch\n- T-V06-012/014 — public positioning + release readiness\n\nMultiple tasks each individually expand the surface area pre-v1.0. v1.0 (#92) lists v0.6 as a hard prerequisite.\n\n## Decisions already recorded\n\n- `CLAR-V06-001`: v0.6 does **not** implement the full cross-tool adapter set. Ship a thin first-class set: Claude Code baseline, Codex, Copilot, and one editor-agent path through Cursor/Aider-style guidance. Defer fuller native adapters or generation.\n- `CLAR-V06-002`: agentic security is a QA/reviewer extension, not a new optional track; see ADR-0026.\n- `CLAR-V06-003`: start with maintainer-run golden-path evidence plus CI validation of artifacts/scripts. Defer fully automated CI execution of the interactive demo until the path is stable.\n\n## Remaining decision needed\n\nResolved by #238 and reflected in #91:\n\n- #176 PR-B golden-path proof — ships in v0.6 with the CLAR-V06-003 maintainer-run evidence constraint.\n- #177 PR-C cross-tool adapters — ships in v0.6 as the thin first-class set from CLAR-V06-001; fuller native adapters/generation deferred beyond v0.6.\n- #178 PR-D hook packs — slips to v0.7 as optional automation hardening.\n- #179 PR-E agentic security review path — ships in v0.6 as a QA/reviewer extension only.\n- #180 PR-F adoption profiles — ships in v0.6 as lightweight routing to existing surfaces.\n- #181 PR-G ISO 9001:2026 watch — ships in v0.6 as a watch item and follow-up trigger only.\n\n## Recommended scope-cut candidates (for human decision)\n\n- Cross-tool adapters (PR-C / T-V06-005..007): narrow to the thin v0.6 set recorded above; fuller native adapters/generation can slip.\n- Hook packs (PR-D / T-V06-008/009): opt-in mechanism; could ride v0.7 automation hardening.\n- Agentic security path (PR-E / T-V06-010): in-scope only as QA/reviewer extension, not a new track.\n\n## Acceptance\n\n- [x] Decision recorded in `specs/version-0-6-plan/workflow-state.md` hand-off notes.\n- [x] Each Wave-1 PR has explicit \"ships in v0.6 / slips to v0.7 / deferred\" verdict.\n- [x] CLAR-V06-001..003 resolved.\n- [x] v0.6 issue (#91) Wave 1 table reflects scope-cut decisions.\n\n## Pointers\n\n- Issue [#91](https://github.com/Luis85/agentic-workflow/issues/91) — v0.6 tracker\n- PR #235 — clarification slate closure\n- PR #238 — scope-cut verdict record\n- [`specs/version-0-6-plan/`](https://github.com/Luis85/agentic-workflow/tree/main/specs/version-0-6-plan)\n- Issue [#92](https://github.com/Luis85/agentic-workflow/issues/92) — v1.0 readiness",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/195/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/195/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25093251010,
    "node_id": "LE_lADOSNUxQM8AAAABBGaSac8AAAAF16yfwg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25093251010",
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
    "created_at": "2026-05-02T11:41:21Z",
    "label": {
      "name": "enhancement",
      "color": "a2eeef"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/195",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/195/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/195/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/195/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/195",
      "id": 4368798313,
      "node_id": "I_kwDOSNUxQM8AAAABBGaSaQ",
      "number": 195,
      "title": "chore(P2): v0.6 scope-cut decision — protect v1.0 timeline",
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
          "id": 10832181916,
          "node_id": "LA_kwDOSNUxQM8AAAAChaX6nA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap",
          "name": "roadmap",
          "color": "5319e7",
          "default": false,
          "description": "Roadmap epic / version-tracking issue"
        },
        {
          "id": 10845759289,
          "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
          "name": "P2",
          "color": "d93f0b",
          "default": false,
          "description": "High / next-up, important but not blocking"
        },
        {
          "id": 10872206876,
          "node_id": "LA_kwDOSNUxQM8AAAACiAi2HA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:productization-v06",
          "name": "roadmap:productization-v06",
          "color": "22d3ee",
          "default": false,
          "description": "v0.6 productization — adoption, cross-tool, golden-path proof, security review"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 1,
      "created_at": "2026-05-02T11:41:20Z",
      "updated_at": "2026-05-05T18:49:58Z",
      "closed_at": "2026-05-02T20:19:28Z",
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
      "body": "**Severity:** P2 — protect v1.0 timeline.\n\n## Problem\n\nv0.6 (#91) carries 14 tasks across 7 parallel Wave-1 PRs (#175–#181), plus 2 Wave-2 PRs (PR-H public positioning, PR-I release readiness). PR #235 resolved the three blocking CLAR items, but each remaining Wave-1 PR still needs an explicit ship/slip/defer verdict before the scope-cut issue is complete.\n\nScope:\n\n- T-V06-001/002 — steering profile (✅ done, PR #175)\n- T-V06-003/004 — golden-path proof\n- T-V06-005/006/007 — cross-tool adapter inventory + first adapters + drift checks\n- T-V06-008/009 — opt-in hook packs\n- T-V06-010 — agentic security review path\n- T-V06-011 — adoption profiles\n- T-V06-013 — ISO 9001:2026 watch\n- T-V06-012/014 — public positioning + release readiness\n\nMultiple tasks each individually expand the surface area pre-v1.0. v1.0 (#92) lists v0.6 as a hard prerequisite.\n\n## Decisions already recorded\n\n- `CLAR-V06-001`: v0.6 does **not** implement the full cross-tool adapter set. Ship a thin first-class set: Claude Code baseline, Codex, Copilot, and one editor-agent path through Cursor/Aider-style guidance. Defer fuller native adapters or generation.\n- `CLAR-V06-002`: agentic security is a QA/reviewer extension, not a new optional track; see ADR-0026.\n- `CLAR-V06-003`: start with maintainer-run golden-path evidence plus CI validation of artifacts/scripts. Defer fully automated CI execution of the interactive demo until the path is stable.\n\n## Remaining decision needed\n\nResolved by #238 and reflected in #91:\n\n- #176 PR-B golden-path proof — ships in v0.6 with the CLAR-V06-003 maintainer-run evidence constraint.\n- #177 PR-C cross-tool adapters — ships in v0.6 as the thin first-class set from CLAR-V06-001; fuller native adapters/generation deferred beyond v0.6.\n- #178 PR-D hook packs — slips to v0.7 as optional automation hardening.\n- #179 PR-E agentic security review path — ships in v0.6 as a QA/reviewer extension only.\n- #180 PR-F adoption profiles — ships in v0.6 as lightweight routing to existing surfaces.\n- #181 PR-G ISO 9001:2026 watch — ships in v0.6 as a watch item and follow-up trigger only.\n\n## Recommended scope-cut candidates (for human decision)\n\n- Cross-tool adapters (PR-C / T-V06-005..007): narrow to the thin v0.6 set recorded above; fuller native adapters/generation can slip.\n- Hook packs (PR-D / T-V06-008/009): opt-in mechanism; could ride v0.7 automation hardening.\n- Agentic security path (PR-E / T-V06-010): in-scope only as QA/reviewer extension, not a new track.\n\n## Acceptance\n\n- [x] Decision recorded in `specs/version-0-6-plan/workflow-state.md` hand-off notes.\n- [x] Each Wave-1 PR has explicit \"ships in v0.6 / slips to v0.7 / deferred\" verdict.\n- [x] CLAR-V06-001..003 resolved.\n- [x] v0.6 issue (#91) Wave 1 table reflects scope-cut decisions.\n\n## Pointers\n\n- Issue [#91](https://github.com/Luis85/agentic-workflow/issues/91) — v0.6 tracker\n- PR #235 — clarification slate closure\n- PR #238 — scope-cut verdict record\n- [`specs/version-0-6-plan/`](https://github.com/Luis85/agentic-workflow/tree/main/specs/version-0-6-plan)\n- Issue [#92](https://github.com/Luis85/agentic-workflow/issues/92) — v1.0 readiness",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/195/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/195/timeline",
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
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/195",
    "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
    "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/195/labels{/name}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/195/comments",
    "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/195/events",
    "html_url": "https://github.com/Luis85/agentic-workflow/issues/195",
    "id": 4368798313,
    "node_id": "I_kwDOSNUxQM8AAAABBGaSaQ",
    "number": 195,
    "title": "chore(P2): v0.6 scope-cut decision — protect v1.0 timeline",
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
        "id": 10832181916,
        "node_id": "LA_kwDOSNUxQM8AAAAChaX6nA",
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap",
        "name": "roadmap",
        "color": "5319e7",
        "default": false,
        "description": "Roadmap epic / version-tracking issue"
      },
      {
        "id": 10845759289,
        "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
        "name": "P2",
        "color": "d93f0b",
        "default": false,
        "description": "High / next-up, important but not blocking"
      },
      {
        "id": 10872206876,
        "node_id": "LA_kwDOSNUxQM8AAAACiAi2HA",
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:productization-v06",
        "name": "roadmap:productization-v06",
        "color": "22d3ee",
        "default": false,
        "description": "v0.6 productization — adoption, cross-tool, golden-path proof, security review"
      }
    ],
    "state": "closed",
    "locked": false,
    "assignees": [],
    "milestone": null,
    "comments": 1,
    "created_at": "2026-05-02T11:41:20Z",
    "updated_at": "2026-05-05T18:49:58Z",
    "closed_at": "2026-05-02T20:19:28Z",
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
    "body": "**Severity:** P2 — protect v1.0 timeline.\n\n## Problem\n\nv0.6 (#91) carries 14 tasks across 7 parallel Wave-1 PRs (#175–#181), plus 2 Wave-2 PRs (PR-H public positioning, PR-I release readiness). PR #235 resolved the three blocking CLAR items, but each remaining Wave-1 PR still needs an explicit ship/slip/defer verdict before the scope-cut issue is complete.\n\nScope:\n\n- T-V06-001/002 — steering profile (✅ done, PR #175)\n- T-V06-003/004 — golden-path proof\n- T-V06-005/006/007 — cross-tool adapter inventory + first adapters + drift checks\n- T-V06-008/009 — opt-in hook packs\n- T-V06-010 — agentic security review path\n- T-V06-011 — adoption profiles\n- T-V06-013 — ISO 9001:2026 watch\n- T-V06-012/014 — public positioning + release readiness\n\nMultiple tasks each individually expand the surface area pre-v1.0. v1.0 (#92) lists v0.6 as a hard prerequisite.\n\n## Decisions already recorded\n\n- `CLAR-V06-001`: v0.6 does **not** implement the full cross-tool adapter set. Ship a thin first-class set: Claude Code baseline, Codex, Copilot, and one editor-agent path through Cursor/Aider-style guidance. Defer fuller native adapters or generation.\n- `CLAR-V06-002`: agentic security is a QA/reviewer extension, not a new optional track; see ADR-0026.\n- `CLAR-V06-003`: start with maintainer-run golden-path evidence plus CI validation of artifacts/scripts. Defer fully automated CI execution of the interactive demo until the path is stable.\n\n## Remaining decision needed\n\nResolved by #238 and reflected in #91:\n\n- #176 PR-B golden-path proof — ships in v0.6 with the CLAR-V06-003 maintainer-run evidence constraint.\n- #177 PR-C cross-tool adapters — ships in v0.6 as the thin first-class set from CLAR-V06-001; fuller native adapters/generation deferred beyond v0.6.\n- #178 PR-D hook packs — slips to v0.7 as optional automation hardening.\n- #179 PR-E agentic security review path — ships in v0.6 as a QA/reviewer extension only.\n- #180 PR-F adoption profiles — ships in v0.6 as lightweight routing to existing surfaces.\n- #181 PR-G ISO 9001:2026 watch — ships in v0.6 as a watch item and follow-up trigger only.\n\n## Recommended scope-cut candidates (for human decision)\n\n- Cross-tool adapters (PR-C / T-V06-005..007): narrow to the thin v0.6 set recorded above; fuller native adapters/generation can slip.\n- Hook packs (PR-D / T-V06-008/009): opt-in mechanism; could ride v0.7 automation hardening.\n- Agentic security path (PR-E / T-V06-010): in-scope only as QA/reviewer extension, not a new track.\n\n## Acceptance\n\n- [x] Decision recorded in `specs/version-0-6-plan/workflow-state.md` hand-off notes.\n- [x] Each Wave-1 PR has explicit \"ships in v0.6 / slips to v0.7 / deferred\" verdict.\n- [x] CLAR-V06-001..003 resolved.\n- [x] v0.6 issue (#91) Wave 1 table reflects scope-cut decisions.\n\n## Pointers\n\n- Issue [#91](https://github.com/Luis85/agentic-workflow/issues/91) — v0.6 tracker\n- PR #235 — clarification slate closure\n- PR #238 — scope-cut verdict record\n- [`specs/version-0-6-plan/`](https://github.com/Luis85/agentic-workflow/tree/main/specs/version-0-6-plan)\n- Issue [#92](https://github.com/Luis85/agentic-workflow/issues/92) — v1.0 readiness",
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
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/195/reactions",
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
    "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/195/timeline",
    "performed_via_github_app": null,
    "state_reason": "completed",
    "pinned_comment": null
  },
  "comments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4364559709",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/195#issuecomment-4364559709",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/195",
      "id": 4364559709,
      "node_id": "IC_kwDOSNUxQM8AAAABBCXlXQ",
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
      "created_at": "2026-05-02T19:29:35Z",
      "updated_at": "2026-05-02T19:29:35Z",
      "body": "v0.6 scope-cut clarifications are recorded in draft PR #235: https://github.com/Luis85/agentic-workflow/pull/235\n\nRecorded decisions:\n- `CLAR-V06-001`: v0.6 ships a thin first-class adapter set: Claude Code baseline, Codex, Copilot, and one editor-agent path through Cursor/Aider-style guidance; fuller native adapters/generation are deferred.\n- `CLAR-V06-003`: golden-path proof starts as maintainer-run evidence plus CI validation of artifacts/scripts; full CI execution of the interactive demo is deferred until stable.\n- `CLAR-V06-002` remains resolved by ADR-0026 as a QA/reviewer extension, not a new track.",
      "author_association": "OWNER",
      "pin": null,
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4364559709/reactions",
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
      "performed_via_github_app": {
        "id": 1144995,
        "client_id": "Iv23liVemv8A9if9v0F2",
        "slug": "chatgpt-codex-connector",
        "node_id": "A_kwHOAOQ6Gs4AEXij",
        "owner": {
          "login": "openai",
          "id": 14957082,
          "node_id": "MDEyOk9yZ2FuaXphdGlvbjE0OTU3MDgy",
          "avatar_url": "https://avatars.githubusercontent.com/u/14957082?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/openai",
          "html_url": "https://github.com/openai",
          "followers_url": "https://api.github.com/users/openai/followers",
          "following_url": "https://api.github.com/users/openai/following{/other_user}",
          "gists_url": "https://api.github.com/users/openai/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/openai/starred{/owner}{/repo}",
          "subscriptions_url": "https://api.github.com/users/openai/subscriptions",
          "organizations_url": "https://api.github.com/users/openai/orgs",
          "repos_url": "https://api.github.com/users/openai/repos",
          "events_url": "https://api.github.com/users/openai/events{/privacy}",
          "received_events_url": "https://api.github.com/users/openai/received_events",
          "type": "Organization",
          "user_view_type": "public",
          "site_admin": false
        },
        "name": "ChatGPT Codex Connector",
        "description": "Bring ChatGPT and Codex to your GitHub repositories.",
        "external_url": "https://www.chatgpt.com",
        "html_url": "https://github.com/apps/chatgpt-codex-connector",
        "created_at": "2025-02-14T01:37:05Z",
        "updated_at": "2026-04-20T16:37:15Z",
        "permissions": {
          "actions": "write",
          "checks": "read",
          "contents": "write",
          "emails": "read",
          "issues": "write",
          "metadata": "read",
          "pull_requests": "write",
          "statuses": "read",
          "workflows": "write"
        },
        "events": [
          "check_run",
          "check_suite",
          "commit_comment",
          "issues",
          "issue_comment",
          "pull_request",
          "pull_request_review",
          "pull_request_review_comment",
          "pull_request_review_thread",
          "repository",
          "status",
          "sub_issues"
        ]
      }
    }
  ],
  "events": [
    {
      "id": 25189858076,
      "node_id": "LE_lADOSNUxQM8AAAABBGaSac8AAAAF3W67HA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25189858076",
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
      "created_at": "2026-05-05T18:49:58Z",
      "label": {
        "name": "roadmap:productization-v06",
        "color": "22d3ee"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/195",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/195/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/195/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/195/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/195",
        "id": 4368798313,
        "node_id": "I_kwDOSNUxQM8AAAABBGaSaQ",
        "number": 195,
        "title": "chore(P2): v0.6 scope-cut decision — protect v1.0 timeline",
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
            "id": 10832181916,
            "node_id": "LA_kwDOSNUxQM8AAAAChaX6nA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap",
            "name": "roadmap",
            "color": "5319e7",
            "default": false,
            "description": "Roadmap epic / version-tracking issue"
          },
          {
            "id": 10845759289,
            "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
            "name": "P2",
            "color": "d93f0b",
            "default": false,
            "description": "High / next-up, important but not blocking"
          },
          {
            "id": 10872206876,
            "node_id": "LA_kwDOSNUxQM8AAAACiAi2HA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:productization-v06",
            "name": "roadmap:productization-v06",
            "color": "22d3ee",
            "default": false,
            "description": "v0.6 productization — adoption, cross-tool, golden-path proof, security review"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 1,
        "created_at": "2026-05-02T11:41:20Z",
        "updated_at": "2026-05-05T18:49:58Z",
        "closed_at": "2026-05-02T20:19:28Z",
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
        "body": "**Severity:** P2 — protect v1.0 timeline.\n\n## Problem\n\nv0.6 (#91) carries 14 tasks across 7 parallel Wave-1 PRs (#175–#181), plus 2 Wave-2 PRs (PR-H public positioning, PR-I release readiness). PR #235 resolved the three blocking CLAR items, but each remaining Wave-1 PR still needs an explicit ship/slip/defer verdict before the scope-cut issue is complete.\n\nScope:\n\n- T-V06-001/002 — steering profile (✅ done, PR #175)\n- T-V06-003/004 — golden-path proof\n- T-V06-005/006/007 — cross-tool adapter inventory + first adapters + drift checks\n- T-V06-008/009 — opt-in hook packs\n- T-V06-010 — agentic security review path\n- T-V06-011 — adoption profiles\n- T-V06-013 — ISO 9001:2026 watch\n- T-V06-012/014 — public positioning + release readiness\n\nMultiple tasks each individually expand the surface area pre-v1.0. v1.0 (#92) lists v0.6 as a hard prerequisite.\n\n## Decisions already recorded\n\n- `CLAR-V06-001`: v0.6 does **not** implement the full cross-tool adapter set. Ship a thin first-class set: Claude Code baseline, Codex, Copilot, and one editor-agent path through Cursor/Aider-style guidance. Defer fuller native adapters or generation.\n- `CLAR-V06-002`: agentic security is a QA/reviewer extension, not a new optional track; see ADR-0026.\n- `CLAR-V06-003`: start with maintainer-run golden-path evidence plus CI validation of artifacts/scripts. Defer fully automated CI execution of the interactive demo until the path is stable.\n\n## Remaining decision needed\n\nResolved by #238 and reflected in #91:\n\n- #176 PR-B golden-path proof — ships in v0.6 with the CLAR-V06-003 maintainer-run evidence constraint.\n- #177 PR-C cross-tool adapters — ships in v0.6 as the thin first-class set from CLAR-V06-001; fuller native adapters/generation deferred beyond v0.6.\n- #178 PR-D hook packs — slips to v0.7 as optional automation hardening.\n- #179 PR-E agentic security review path — ships in v0.6 as a QA/reviewer extension only.\n- #180 PR-F adoption profiles — ships in v0.6 as lightweight routing to existing surfaces.\n- #181 PR-G ISO 9001:2026 watch — ships in v0.6 as a watch item and follow-up trigger only.\n\n## Recommended scope-cut candidates (for human decision)\n\n- Cross-tool adapters (PR-C / T-V06-005..007): narrow to the thin v0.6 set recorded above; fuller native adapters/generation can slip.\n- Hook packs (PR-D / T-V06-008/009): opt-in mechanism; could ride v0.7 automation hardening.\n- Agentic security path (PR-E / T-V06-010): in-scope only as QA/reviewer extension, not a new track.\n\n## Acceptance\n\n- [x] Decision recorded in `specs/version-0-6-plan/workflow-state.md` hand-off notes.\n- [x] Each Wave-1 PR has explicit \"ships in v0.6 / slips to v0.7 / deferred\" verdict.\n- [x] CLAR-V06-001..003 resolved.\n- [x] v0.6 issue (#91) Wave 1 table reflects scope-cut decisions.\n\n## Pointers\n\n- Issue [#91](https://github.com/Luis85/agentic-workflow/issues/91) — v0.6 tracker\n- PR #235 — clarification slate closure\n- PR #238 — scope-cut verdict record\n- [`specs/version-0-6-plan/`](https://github.com/Luis85/agentic-workflow/tree/main/specs/version-0-6-plan)\n- Issue [#92](https://github.com/Luis85/agentic-workflow/issues/92) — v1.0 readiness",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/195/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/195/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25098211128,
      "node_id": "CE_lADOSNUxQM8AAAABBGaSac8AAAAF1_hPOA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25098211128",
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
      "created_at": "2026-05-02T20:19:28Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/195",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/195/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/195/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/195/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/195",
        "id": 4368798313,
        "node_id": "I_kwDOSNUxQM8AAAABBGaSaQ",
        "number": 195,
        "title": "chore(P2): v0.6 scope-cut decision — protect v1.0 timeline",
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
            "id": 10832181916,
            "node_id": "LA_kwDOSNUxQM8AAAAChaX6nA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap",
            "name": "roadmap",
            "color": "5319e7",
            "default": false,
            "description": "Roadmap epic / version-tracking issue"
          },
          {
            "id": 10845759289,
            "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
            "name": "P2",
            "color": "d93f0b",
            "default": false,
            "description": "High / next-up, important but not blocking"
          },
          {
            "id": 10872206876,
            "node_id": "LA_kwDOSNUxQM8AAAACiAi2HA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:productization-v06",
            "name": "roadmap:productization-v06",
            "color": "22d3ee",
            "default": false,
            "description": "v0.6 productization — adoption, cross-tool, golden-path proof, security review"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 1,
        "created_at": "2026-05-02T11:41:20Z",
        "updated_at": "2026-05-05T18:49:58Z",
        "closed_at": "2026-05-02T20:19:28Z",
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
        "body": "**Severity:** P2 — protect v1.0 timeline.\n\n## Problem\n\nv0.6 (#91) carries 14 tasks across 7 parallel Wave-1 PRs (#175–#181), plus 2 Wave-2 PRs (PR-H public positioning, PR-I release readiness). PR #235 resolved the three blocking CLAR items, but each remaining Wave-1 PR still needs an explicit ship/slip/defer verdict before the scope-cut issue is complete.\n\nScope:\n\n- T-V06-001/002 — steering profile (✅ done, PR #175)\n- T-V06-003/004 — golden-path proof\n- T-V06-005/006/007 — cross-tool adapter inventory + first adapters + drift checks\n- T-V06-008/009 — opt-in hook packs\n- T-V06-010 — agentic security review path\n- T-V06-011 — adoption profiles\n- T-V06-013 — ISO 9001:2026 watch\n- T-V06-012/014 — public positioning + release readiness\n\nMultiple tasks each individually expand the surface area pre-v1.0. v1.0 (#92) lists v0.6 as a hard prerequisite.\n\n## Decisions already recorded\n\n- `CLAR-V06-001`: v0.6 does **not** implement the full cross-tool adapter set. Ship a thin first-class set: Claude Code baseline, Codex, Copilot, and one editor-agent path through Cursor/Aider-style guidance. Defer fuller native adapters or generation.\n- `CLAR-V06-002`: agentic security is a QA/reviewer extension, not a new optional track; see ADR-0026.\n- `CLAR-V06-003`: start with maintainer-run golden-path evidence plus CI validation of artifacts/scripts. Defer fully automated CI execution of the interactive demo until the path is stable.\n\n## Remaining decision needed\n\nResolved by #238 and reflected in #91:\n\n- #176 PR-B golden-path proof — ships in v0.6 with the CLAR-V06-003 maintainer-run evidence constraint.\n- #177 PR-C cross-tool adapters — ships in v0.6 as the thin first-class set from CLAR-V06-001; fuller native adapters/generation deferred beyond v0.6.\n- #178 PR-D hook packs — slips to v0.7 as optional automation hardening.\n- #179 PR-E agentic security review path — ships in v0.6 as a QA/reviewer extension only.\n- #180 PR-F adoption profiles — ships in v0.6 as lightweight routing to existing surfaces.\n- #181 PR-G ISO 9001:2026 watch — ships in v0.6 as a watch item and follow-up trigger only.\n\n## Recommended scope-cut candidates (for human decision)\n\n- Cross-tool adapters (PR-C / T-V06-005..007): narrow to the thin v0.6 set recorded above; fuller native adapters/generation can slip.\n- Hook packs (PR-D / T-V06-008/009): opt-in mechanism; could ride v0.7 automation hardening.\n- Agentic security path (PR-E / T-V06-010): in-scope only as QA/reviewer extension, not a new track.\n\n## Acceptance\n\n- [x] Decision recorded in `specs/version-0-6-plan/workflow-state.md` hand-off notes.\n- [x] Each Wave-1 PR has explicit \"ships in v0.6 / slips to v0.7 / deferred\" verdict.\n- [x] CLAR-V06-001..003 resolved.\n- [x] v0.6 issue (#91) Wave 1 table reflects scope-cut decisions.\n\n## Pointers\n\n- Issue [#91](https://github.com/Luis85/agentic-workflow/issues/91) — v0.6 tracker\n- PR #235 — clarification slate closure\n- PR #238 — scope-cut verdict record\n- [`specs/version-0-6-plan/`](https://github.com/Luis85/agentic-workflow/tree/main/specs/version-0-6-plan)\n- Issue [#92](https://github.com/Luis85/agentic-workflow/issues/92) — v1.0 readiness",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/195/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/195/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25098181127,
      "node_id": "REFE_lADOSNUxQM8AAAABBGaSac8AAAAF1_faBw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25098181127",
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
      "commit_id": "5c49611e34527ca06272afeb92270dfbad37c9fb",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/5c49611e34527ca06272afeb92270dfbad37c9fb",
      "created_at": "2026-05-02T20:16:56Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/195",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/195/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/195/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/195/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/195",
        "id": 4368798313,
        "node_id": "I_kwDOSNUxQM8AAAABBGaSaQ",
        "number": 195,
        "title": "chore(P2): v0.6 scope-cut decision — protect v1.0 timeline",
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
            "id": 10832181916,
            "node_id": "LA_kwDOSNUxQM8AAAAChaX6nA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap",
            "name": "roadmap",
            "color": "5319e7",
            "default": false,
            "description": "Roadmap epic / version-tracking issue"
          },
          {
            "id": 10845759289,
            "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
            "name": "P2",
            "color": "d93f0b",
            "default": false,
            "description": "High / next-up, important but not blocking"
          },
          {
            "id": 10872206876,
            "node_id": "LA_kwDOSNUxQM8AAAACiAi2HA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:productization-v06",
            "name": "roadmap:productization-v06",
            "color": "22d3ee",
            "default": false,
            "description": "v0.6 productization — adoption, cross-tool, golden-path proof, security review"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 1,
        "created_at": "2026-05-02T11:41:20Z",
        "updated_at": "2026-05-05T18:49:58Z",
        "closed_at": "2026-05-02T20:19:28Z",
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
        "body": "**Severity:** P2 — protect v1.0 timeline.\n\n## Problem\n\nv0.6 (#91) carries 14 tasks across 7 parallel Wave-1 PRs (#175–#181), plus 2 Wave-2 PRs (PR-H public positioning, PR-I release readiness). PR #235 resolved the three blocking CLAR items, but each remaining Wave-1 PR still needs an explicit ship/slip/defer verdict before the scope-cut issue is complete.\n\nScope:\n\n- T-V06-001/002 — steering profile (✅ done, PR #175)\n- T-V06-003/004 — golden-path proof\n- T-V06-005/006/007 — cross-tool adapter inventory + first adapters + drift checks\n- T-V06-008/009 — opt-in hook packs\n- T-V06-010 — agentic security review path\n- T-V06-011 — adoption profiles\n- T-V06-013 — ISO 9001:2026 watch\n- T-V06-012/014 — public positioning + release readiness\n\nMultiple tasks each individually expand the surface area pre-v1.0. v1.0 (#92) lists v0.6 as a hard prerequisite.\n\n## Decisions already recorded\n\n- `CLAR-V06-001`: v0.6 does **not** implement the full cross-tool adapter set. Ship a thin first-class set: Claude Code baseline, Codex, Copilot, and one editor-agent path through Cursor/Aider-style guidance. Defer fuller native adapters or generation.\n- `CLAR-V06-002`: agentic security is a QA/reviewer extension, not a new optional track; see ADR-0026.\n- `CLAR-V06-003`: start with maintainer-run golden-path evidence plus CI validation of artifacts/scripts. Defer fully automated CI execution of the interactive demo until the path is stable.\n\n## Remaining decision needed\n\nResolved by #238 and reflected in #91:\n\n- #176 PR-B golden-path proof — ships in v0.6 with the CLAR-V06-003 maintainer-run evidence constraint.\n- #177 PR-C cross-tool adapters — ships in v0.6 as the thin first-class set from CLAR-V06-001; fuller native adapters/generation deferred beyond v0.6.\n- #178 PR-D hook packs — slips to v0.7 as optional automation hardening.\n- #179 PR-E agentic security review path — ships in v0.6 as a QA/reviewer extension only.\n- #180 PR-F adoption profiles — ships in v0.6 as lightweight routing to existing surfaces.\n- #181 PR-G ISO 9001:2026 watch — ships in v0.6 as a watch item and follow-up trigger only.\n\n## Recommended scope-cut candidates (for human decision)\n\n- Cross-tool adapters (PR-C / T-V06-005..007): narrow to the thin v0.6 set recorded above; fuller native adapters/generation can slip.\n- Hook packs (PR-D / T-V06-008/009): opt-in mechanism; could ride v0.7 automation hardening.\n- Agentic security path (PR-E / T-V06-010): in-scope only as QA/reviewer extension, not a new track.\n\n## Acceptance\n\n- [x] Decision recorded in `specs/version-0-6-plan/workflow-state.md` hand-off notes.\n- [x] Each Wave-1 PR has explicit \"ships in v0.6 / slips to v0.7 / deferred\" verdict.\n- [x] CLAR-V06-001..003 resolved.\n- [x] v0.6 issue (#91) Wave 1 table reflects scope-cut decisions.\n\n## Pointers\n\n- Issue [#91](https://github.com/Luis85/agentic-workflow/issues/91) — v0.6 tracker\n- PR #235 — clarification slate closure\n- PR #238 — scope-cut verdict record\n- [`specs/version-0-6-plan/`](https://github.com/Luis85/agentic-workflow/tree/main/specs/version-0-6-plan)\n- Issue [#92](https://github.com/Luis85/agentic-workflow/issues/92) — v1.0 readiness",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/195/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/195/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25094320864,
      "node_id": "LE_lADOSNUxQM8AAAABBGaSac8AAAAF17zy4A",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25094320864",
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
      "created_at": "2026-05-02T13:41:36Z",
      "label": {
        "name": "P2",
        "color": "d93f0b"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/195",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/195/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/195/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/195/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/195",
        "id": 4368798313,
        "node_id": "I_kwDOSNUxQM8AAAABBGaSaQ",
        "number": 195,
        "title": "chore(P2): v0.6 scope-cut decision — protect v1.0 timeline",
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
            "id": 10832181916,
            "node_id": "LA_kwDOSNUxQM8AAAAChaX6nA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap",
            "name": "roadmap",
            "color": "5319e7",
            "default": false,
            "description": "Roadmap epic / version-tracking issue"
          },
          {
            "id": 10845759289,
            "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
            "name": "P2",
            "color": "d93f0b",
            "default": false,
            "description": "High / next-up, important but not blocking"
          },
          {
            "id": 10872206876,
            "node_id": "LA_kwDOSNUxQM8AAAACiAi2HA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:productization-v06",
            "name": "roadmap:productization-v06",
            "color": "22d3ee",
            "default": false,
            "description": "v0.6 productization — adoption, cross-tool, golden-path proof, security review"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 1,
        "created_at": "2026-05-02T11:41:20Z",
        "updated_at": "2026-05-05T18:49:58Z",
        "closed_at": "2026-05-02T20:19:28Z",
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
        "body": "**Severity:** P2 — protect v1.0 timeline.\n\n## Problem\n\nv0.6 (#91) carries 14 tasks across 7 parallel Wave-1 PRs (#175–#181), plus 2 Wave-2 PRs (PR-H public positioning, PR-I release readiness). PR #235 resolved the three blocking CLAR items, but each remaining Wave-1 PR still needs an explicit ship/slip/defer verdict before the scope-cut issue is complete.\n\nScope:\n\n- T-V06-001/002 — steering profile (✅ done, PR #175)\n- T-V06-003/004 — golden-path proof\n- T-V06-005/006/007 — cross-tool adapter inventory + first adapters + drift checks\n- T-V06-008/009 — opt-in hook packs\n- T-V06-010 — agentic security review path\n- T-V06-011 — adoption profiles\n- T-V06-013 — ISO 9001:2026 watch\n- T-V06-012/014 — public positioning + release readiness\n\nMultiple tasks each individually expand the surface area pre-v1.0. v1.0 (#92) lists v0.6 as a hard prerequisite.\n\n## Decisions already recorded\n\n- `CLAR-V06-001`: v0.6 does **not** implement the full cross-tool adapter set. Ship a thin first-class set: Claude Code baseline, Codex, Copilot, and one editor-agent path through Cursor/Aider-style guidance. Defer fuller native adapters or generation.\n- `CLAR-V06-002`: agentic security is a QA/reviewer extension, not a new optional track; see ADR-0026.\n- `CLAR-V06-003`: start with maintainer-run golden-path evidence plus CI validation of artifacts/scripts. Defer fully automated CI execution of the interactive demo until the path is stable.\n\n## Remaining decision needed\n\nResolved by #238 and reflected in #91:\n\n- #176 PR-B golden-path proof — ships in v0.6 with the CLAR-V06-003 maintainer-run evidence constraint.\n- #177 PR-C cross-tool adapters — ships in v0.6 as the thin first-class set from CLAR-V06-001; fuller native adapters/generation deferred beyond v0.6.\n- #178 PR-D hook packs — slips to v0.7 as optional automation hardening.\n- #179 PR-E agentic security review path — ships in v0.6 as a QA/reviewer extension only.\n- #180 PR-F adoption profiles — ships in v0.6 as lightweight routing to existing surfaces.\n- #181 PR-G ISO 9001:2026 watch — ships in v0.6 as a watch item and follow-up trigger only.\n\n## Recommended scope-cut candidates (for human decision)\n\n- Cross-tool adapters (PR-C / T-V06-005..007): narrow to the thin v0.6 set recorded above; fuller native adapters/generation can slip.\n- Hook packs (PR-D / T-V06-008/009): opt-in mechanism; could ride v0.7 automation hardening.\n- Agentic security path (PR-E / T-V06-010): in-scope only as QA/reviewer extension, not a new track.\n\n## Acceptance\n\n- [x] Decision recorded in `specs/version-0-6-plan/workflow-state.md` hand-off notes.\n- [x] Each Wave-1 PR has explicit \"ships in v0.6 / slips to v0.7 / deferred\" verdict.\n- [x] CLAR-V06-001..003 resolved.\n- [x] v0.6 issue (#91) Wave 1 table reflects scope-cut decisions.\n\n## Pointers\n\n- Issue [#91](https://github.com/Luis85/agentic-workflow/issues/91) — v0.6 tracker\n- PR #235 — clarification slate closure\n- PR #238 — scope-cut verdict record\n- [`specs/version-0-6-plan/`](https://github.com/Luis85/agentic-workflow/tree/main/specs/version-0-6-plan)\n- Issue [#92](https://github.com/Luis85/agentic-workflow/issues/92) — v1.0 readiness",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/195/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/195/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25093251029,
      "node_id": "LE_lADOSNUxQM8AAAABBGaSac8AAAAF16yf1Q",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25093251029",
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
      "created_at": "2026-05-02T11:41:22Z",
      "label": {
        "name": "roadmap",
        "color": "5319e7"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/195",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/195/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/195/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/195/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/195",
        "id": 4368798313,
        "node_id": "I_kwDOSNUxQM8AAAABBGaSaQ",
        "number": 195,
        "title": "chore(P2): v0.6 scope-cut decision — protect v1.0 timeline",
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
            "id": 10832181916,
            "node_id": "LA_kwDOSNUxQM8AAAAChaX6nA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap",
            "name": "roadmap",
            "color": "5319e7",
            "default": false,
            "description": "Roadmap epic / version-tracking issue"
          },
          {
            "id": 10845759289,
            "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
            "name": "P2",
            "color": "d93f0b",
            "default": false,
            "description": "High / next-up, important but not blocking"
          },
          {
            "id": 10872206876,
            "node_id": "LA_kwDOSNUxQM8AAAACiAi2HA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:productization-v06",
            "name": "roadmap:productization-v06",
            "color": "22d3ee",
            "default": false,
            "description": "v0.6 productization — adoption, cross-tool, golden-path proof, security review"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 1,
        "created_at": "2026-05-02T11:41:20Z",
        "updated_at": "2026-05-05T18:49:58Z",
        "closed_at": "2026-05-02T20:19:28Z",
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
        "body": "**Severity:** P2 — protect v1.0 timeline.\n\n## Problem\n\nv0.6 (#91) carries 14 tasks across 7 parallel Wave-1 PRs (#175–#181), plus 2 Wave-2 PRs (PR-H public positioning, PR-I release readiness). PR #235 resolved the three blocking CLAR items, but each remaining Wave-1 PR still needs an explicit ship/slip/defer verdict before the scope-cut issue is complete.\n\nScope:\n\n- T-V06-001/002 — steering profile (✅ done, PR #175)\n- T-V06-003/004 — golden-path proof\n- T-V06-005/006/007 — cross-tool adapter inventory + first adapters + drift checks\n- T-V06-008/009 — opt-in hook packs\n- T-V06-010 — agentic security review path\n- T-V06-011 — adoption profiles\n- T-V06-013 — ISO 9001:2026 watch\n- T-V06-012/014 — public positioning + release readiness\n\nMultiple tasks each individually expand the surface area pre-v1.0. v1.0 (#92) lists v0.6 as a hard prerequisite.\n\n## Decisions already recorded\n\n- `CLAR-V06-001`: v0.6 does **not** implement the full cross-tool adapter set. Ship a thin first-class set: Claude Code baseline, Codex, Copilot, and one editor-agent path through Cursor/Aider-style guidance. Defer fuller native adapters or generation.\n- `CLAR-V06-002`: agentic security is a QA/reviewer extension, not a new optional track; see ADR-0026.\n- `CLAR-V06-003`: start with maintainer-run golden-path evidence plus CI validation of artifacts/scripts. Defer fully automated CI execution of the interactive demo until the path is stable.\n\n## Remaining decision needed\n\nResolved by #238 and reflected in #91:\n\n- #176 PR-B golden-path proof — ships in v0.6 with the CLAR-V06-003 maintainer-run evidence constraint.\n- #177 PR-C cross-tool adapters — ships in v0.6 as the thin first-class set from CLAR-V06-001; fuller native adapters/generation deferred beyond v0.6.\n- #178 PR-D hook packs — slips to v0.7 as optional automation hardening.\n- #179 PR-E agentic security review path — ships in v0.6 as a QA/reviewer extension only.\n- #180 PR-F adoption profiles — ships in v0.6 as lightweight routing to existing surfaces.\n- #181 PR-G ISO 9001:2026 watch — ships in v0.6 as a watch item and follow-up trigger only.\n\n## Recommended scope-cut candidates (for human decision)\n\n- Cross-tool adapters (PR-C / T-V06-005..007): narrow to the thin v0.6 set recorded above; fuller native adapters/generation can slip.\n- Hook packs (PR-D / T-V06-008/009): opt-in mechanism; could ride v0.7 automation hardening.\n- Agentic security path (PR-E / T-V06-010): in-scope only as QA/reviewer extension, not a new track.\n\n## Acceptance\n\n- [x] Decision recorded in `specs/version-0-6-plan/workflow-state.md` hand-off notes.\n- [x] Each Wave-1 PR has explicit \"ships in v0.6 / slips to v0.7 / deferred\" verdict.\n- [x] CLAR-V06-001..003 resolved.\n- [x] v0.6 issue (#91) Wave 1 table reflects scope-cut decisions.\n\n## Pointers\n\n- Issue [#91](https://github.com/Luis85/agentic-workflow/issues/91) — v0.6 tracker\n- PR #235 — clarification slate closure\n- PR #238 — scope-cut verdict record\n- [`specs/version-0-6-plan/`](https://github.com/Luis85/agentic-workflow/tree/main/specs/version-0-6-plan)\n- Issue [#92](https://github.com/Luis85/agentic-workflow/issues/92) — v1.0 readiness",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/195/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/195/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25093251010,
      "node_id": "LE_lADOSNUxQM8AAAABBGaSac8AAAAF16yfwg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25093251010",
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
      "created_at": "2026-05-02T11:41:21Z",
      "label": {
        "name": "enhancement",
        "color": "a2eeef"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/195",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/195/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/195/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/195/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/195",
        "id": 4368798313,
        "node_id": "I_kwDOSNUxQM8AAAABBGaSaQ",
        "number": 195,
        "title": "chore(P2): v0.6 scope-cut decision — protect v1.0 timeline",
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
            "id": 10832181916,
            "node_id": "LA_kwDOSNUxQM8AAAAChaX6nA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap",
            "name": "roadmap",
            "color": "5319e7",
            "default": false,
            "description": "Roadmap epic / version-tracking issue"
          },
          {
            "id": 10845759289,
            "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
            "name": "P2",
            "color": "d93f0b",
            "default": false,
            "description": "High / next-up, important but not blocking"
          },
          {
            "id": 10872206876,
            "node_id": "LA_kwDOSNUxQM8AAAACiAi2HA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:productization-v06",
            "name": "roadmap:productization-v06",
            "color": "22d3ee",
            "default": false,
            "description": "v0.6 productization — adoption, cross-tool, golden-path proof, security review"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 1,
        "created_at": "2026-05-02T11:41:20Z",
        "updated_at": "2026-05-05T18:49:58Z",
        "closed_at": "2026-05-02T20:19:28Z",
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
        "body": "**Severity:** P2 — protect v1.0 timeline.\n\n## Problem\n\nv0.6 (#91) carries 14 tasks across 7 parallel Wave-1 PRs (#175–#181), plus 2 Wave-2 PRs (PR-H public positioning, PR-I release readiness). PR #235 resolved the three blocking CLAR items, but each remaining Wave-1 PR still needs an explicit ship/slip/defer verdict before the scope-cut issue is complete.\n\nScope:\n\n- T-V06-001/002 — steering profile (✅ done, PR #175)\n- T-V06-003/004 — golden-path proof\n- T-V06-005/006/007 — cross-tool adapter inventory + first adapters + drift checks\n- T-V06-008/009 — opt-in hook packs\n- T-V06-010 — agentic security review path\n- T-V06-011 — adoption profiles\n- T-V06-013 — ISO 9001:2026 watch\n- T-V06-012/014 — public positioning + release readiness\n\nMultiple tasks each individually expand the surface area pre-v1.0. v1.0 (#92) lists v0.6 as a hard prerequisite.\n\n## Decisions already recorded\n\n- `CLAR-V06-001`: v0.6 does **not** implement the full cross-tool adapter set. Ship a thin first-class set: Claude Code baseline, Codex, Copilot, and one editor-agent path through Cursor/Aider-style guidance. Defer fuller native adapters or generation.\n- `CLAR-V06-002`: agentic security is a QA/reviewer extension, not a new optional track; see ADR-0026.\n- `CLAR-V06-003`: start with maintainer-run golden-path evidence plus CI validation of artifacts/scripts. Defer fully automated CI execution of the interactive demo until the path is stable.\n\n## Remaining decision needed\n\nResolved by #238 and reflected in #91:\n\n- #176 PR-B golden-path proof — ships in v0.6 with the CLAR-V06-003 maintainer-run evidence constraint.\n- #177 PR-C cross-tool adapters — ships in v0.6 as the thin first-class set from CLAR-V06-001; fuller native adapters/generation deferred beyond v0.6.\n- #178 PR-D hook packs — slips to v0.7 as optional automation hardening.\n- #179 PR-E agentic security review path — ships in v0.6 as a QA/reviewer extension only.\n- #180 PR-F adoption profiles — ships in v0.6 as lightweight routing to existing surfaces.\n- #181 PR-G ISO 9001:2026 watch — ships in v0.6 as a watch item and follow-up trigger only.\n\n## Recommended scope-cut candidates (for human decision)\n\n- Cross-tool adapters (PR-C / T-V06-005..007): narrow to the thin v0.6 set recorded above; fuller native adapters/generation can slip.\n- Hook packs (PR-D / T-V06-008/009): opt-in mechanism; could ride v0.7 automation hardening.\n- Agentic security path (PR-E / T-V06-010): in-scope only as QA/reviewer extension, not a new track.\n\n## Acceptance\n\n- [x] Decision recorded in `specs/version-0-6-plan/workflow-state.md` hand-off notes.\n- [x] Each Wave-1 PR has explicit \"ships in v0.6 / slips to v0.7 / deferred\" verdict.\n- [x] CLAR-V06-001..003 resolved.\n- [x] v0.6 issue (#91) Wave 1 table reflects scope-cut decisions.\n\n## Pointers\n\n- Issue [#91](https://github.com/Luis85/agentic-workflow/issues/91) — v0.6 tracker\n- PR #235 — clarification slate closure\n- PR #238 — scope-cut verdict record\n- [`specs/version-0-6-plan/`](https://github.com/Luis85/agentic-workflow/tree/main/specs/version-0-6-plan)\n- Issue [#92](https://github.com/Luis85/agentic-workflow/issues/92) — v1.0 readiness",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/195/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/195/timeline",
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
