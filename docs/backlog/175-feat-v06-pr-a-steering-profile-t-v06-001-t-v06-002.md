---
number: 175
kind: pull-request
type: pull-request
type_locked: false
title: "feat(v06): PR-A steering profile (T-V06-001 + T-V06-002)"
aliases:
  - "feat(v06): PR-A steering profile (T-V06-001 + T-V06-002)"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/175
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-02T09:34:06Z
updated_at: 2026-05-02T11:16:48Z
closed_at: 2026-05-02T11:16:46Z
comments_count: 0
events_count: 5
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-02T11:16:46Z
merge_commit_sha: d5c50716ad479d18d63632ce91f71e0e98fb292d
base_ref: main
head_ref: feat/v06-steering-profile
review_count: 2
review_comments_count: 2
commit_count: 5
changed_files: 12
additions: 492
deletions: 5
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

# feat(v06): PR-A steering profile (T-V06-001 + T-V06-002)

Source: https://github.com/Luis85/agentic-workflow/pull/175

## Body

## Refs

- Tracking issue: #91
- Milestone: v0.6
- Tasks: **T-V06-001**, **T-V06-002**
- Plan: [`specs/version-0-6-plan/pr-plan-a-steering-profile.md`](https://github.com/Luis85/agentic-workflow/blob/feat/v06-steering-profile/specs/version-0-6-plan/pr-plan-a-steering-profile.md)

## Scope

Distinguish Specorator's own product steering from blank downstream steering templates. Two sequential tasks in one PR (decision then fill).

| Task | Owner role | Description |
|---|---|---|
| T-V06-001 | architect | Decide steering profile location; ADR if ownership semantics change |
| T-V06-002 | pm | Fill Specorator product/UX/tech/quality/operations steering at chosen location |

## Spec references

- [idea.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-6-plan/idea.md)
- [research.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-6-plan/research.md)
- [requirements.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-6-plan/requirements.md) — REQ-V06-001
- [design.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-6-plan/design.md) — *Steering model*
- [spec.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-6-plan/spec.md) — SPEC-V06-001
- [tasks.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-6-plan/tasks.md) — T-V06-001, T-V06-002

## Requirements satisfied

- **REQ-V06-001** — Repository distinguishes Specorator's own product steering from blank downstream steering templates
- **NFR-V06-001** — First-run adoption legible without reading the whole repository
- **SPEC-V06-001** — Specorator steering profile

## Test scenario

| ID | Scenario | Expected |
|---|---|---|
| TEST-V06-001 | Contributor searches for Specorator's own product steering | Correct steering source explicit; adopter templates not erased |

## Decision

Selected option 2 from the design: keep `docs/steering/*.md` as adopter blanks and add `docs/specorator-product/` for Specorator's own steering. No ADR was required because existing template ownership was preserved.

## Files of interest

- `docs/steering/README.md`
- New `docs/specorator-product/README.md`
- New `docs/specorator-product/{product,ux,tech,quality,operations}.md`
- `AGENTS.md` — *Read these first*
- `CLAUDE.md` — primary context
- `specs/version-0-6-plan/implementation-log.md`

## Definition of Done

- [x] T-V06-001 location decision recorded (commit + ADR-0022 if required)
- [x] T-V06-002 Specorator steering filled at chosen location
- [x] Adopter template guidance preserved
- [x] `AGENTS.md` + `CLAUDE.md` point to correct steering source
- [x] Append entry to `specs/version-0-6-plan/implementation-log.md` per Stage 7
- [x] `npm run verify` green
- [x] PR title matches `feat(v06): ...` Conventional Commit pattern

## CLAR resolution

None required for this slice.

## Coordination

- May overlap PR-C (#177) and PR-E (#179) on `AGENTS.md` / `CLAUDE.md`. Per memory rule `feedback_parallel_pr_conflicts.md`: merge not rebase.
- T-V06-012 (positioning) reads steering decision after this merges.

## Verification

- `npm run check:frontmatter` — pass
- `npm run check:links` — pass
- `npm run check:specs` — pass
- `npm run verify:changed` — pass
- `npm ci` — pass, used to restore missing local `typedoc`
- `npm run verify` — pass

## Workflow refs

- [AGENTS.md](https://github.com/Luis85/agentic-workflow/blob/main/AGENTS.md)
- [docs/specorator.md](https://github.com/Luis85/agentic-workflow/blob/main/docs/specorator.md)
- [docs/branching.md](https://github.com/Luis85/agentic-workflow/blob/main/docs/branching.md)
- [docs/verify-gate.md](https://github.com/Luis85/agentic-workflow/blob/main/docs/verify-gate.md)
- [memory/constitution.md](https://github.com/Luis85/agentic-workflow/blob/main/memory/constitution.md)

## Comments
_No comments._

## Issue Events

```json
[
  {
    "id": 25093210618,
    "node_id": "REFE_lADOSNUxQM8AAAABBGMHDs8AAAAF16wB-g",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25093210618",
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
    "commit_id": "194eb11b2e581101d6327a56a72267312bd89da2",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/194eb11b2e581101d6327a56a72267312bd89da2",
    "created_at": "2026-05-02T11:36:43Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/175",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/175/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/175/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/175/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/175",
      "id": 4368566030,
      "node_id": "PR_kwDOSNUxQM7Xn8iL",
      "number": 175,
      "title": "feat(v06): PR-A steering profile (T-V06-001 + T-V06-002)",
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
      "created_at": "2026-05-02T09:34:06Z",
      "updated_at": "2026-05-02T11:16:48Z",
      "closed_at": "2026-05-02T11:16:46Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/175",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/175",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/175.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/175.patch",
        "merged_at": "2026-05-02T11:16:46Z"
      },
      "body": "## Refs\n\n- Tracking issue: #91\n- Milestone: v0.6\n- Tasks: **T-V06-001**, **T-V06-002**\n- Plan: [`specs/version-0-6-plan/pr-plan-a-steering-profile.md`](https://github.com/Luis85/agentic-workflow/blob/feat/v06-steering-profile/specs/version-0-6-plan/pr-plan-a-steering-profile.md)\n\n## Scope\n\nDistinguish Specorator's own product steering from blank downstream steering templates. Two sequential tasks in one PR (decision then fill).\n\n| Task | Owner role | Description |\n|---|---|---|\n| T-V06-001 | architect | Decide steering profile location; ADR if ownership semantics change |\n| T-V06-002 | pm | Fill Specorator product/UX/tech/quality/operations steering at chosen location |\n\n## Spec references\n\n- [idea.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-6-plan/idea.md)\n- [research.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-6-plan/research.md)\n- [requirements.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-6-plan/requirements.md) — REQ-V06-001\n- [design.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-6-plan/design.md) — *Steering model*\n- [spec.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-6-plan/spec.md) — SPEC-V06-001\n- [tasks.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-6-plan/tasks.md) — T-V06-001, T-V06-002\n\n## Requirements satisfied\n\n- **REQ-V06-001** — Repository distinguishes Specorator's own product steering from blank downstream steering templates\n- **NFR-V06-001** — First-run adoption legible without reading the whole repository\n- **SPEC-V06-001** — Specorator steering profile\n\n## Test scenario\n\n| ID | Scenario | Expected |\n|---|---|---|\n| TEST-V06-001 | Contributor searches for Specorator's own product steering | Correct steering source explicit; adopter templates not erased |\n\n## Decision\n\nSelected option 2 from the design: keep `docs/steering/*.md` as adopter blanks and add `docs/specorator-product/` for Specorator's own steering. No ADR was required because existing template ownership was preserved.\n\n## Files of interest\n\n- `docs/steering/README.md`\n- New `docs/specorator-product/README.md`\n- New `docs/specorator-product/{product,ux,tech,quality,operations}.md`\n- `AGENTS.md` — *Read these first*\n- `CLAUDE.md` — primary context\n- `specs/version-0-6-plan/implementation-log.md`\n\n## Definition of Done\n\n- [x] T-V06-001 location decision recorded (commit + ADR-0022 if required)\n- [x] T-V06-002 Specorator steering filled at chosen location\n- [x] Adopter template guidance preserved\n- [x] `AGENTS.md` + `CLAUDE.md` point to correct steering source\n- [x] Append entry to `specs/version-0-6-plan/implementation-log.md` per Stage 7\n- [x] `npm run verify` green\n- [x] PR title matches `feat(v06): ...` Conventional Commit pattern\n\n## CLAR resolution\n\nNone required for this slice.\n\n## Coordination\n\n- May overlap PR-C (#177) and PR-E (#179) on `AGENTS.md` / `CLAUDE.md`. Per memory rule `feedback_parallel_pr_conflicts.md`: merge not rebase.\n- T-V06-012 (positioning) reads steering decision after this merges.\n\n## Verification\n\n- `npm run check:frontmatter` — pass\n- `npm run check:links` — pass\n- `npm run check:specs` — pass\n- `npm run verify:changed` — pass\n- `npm ci` — pass, used to restore missing local `typedoc`\n- `npm run verify` — pass\n\n## Workflow refs\n\n- [AGENTS.md](https://github.com/Luis85/agentic-workflow/blob/main/AGENTS.md)\n- [docs/specorator.md](https://github.com/Luis85/agentic-workflow/blob/main/docs/specorator.md)\n- [docs/branching.md](https://github.com/Luis85/agentic-workflow/blob/main/docs/branching.md)\n- [docs/verify-gate.md](https://github.com/Luis85/agentic-workflow/blob/main/docs/verify-gate.md)\n- [memory/constitution.md](https://github.com/Luis85/agentic-workflow/blob/main/memory/constitution.md)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/175/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/175/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25093042976,
    "node_id": "HRDE_lADOSNUxQM8AAAABBGMHDs8AAAAF16lzIA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25093042976",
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
    "created_at": "2026-05-02T11:16:48Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/175",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/175/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/175/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/175/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/175",
      "id": 4368566030,
      "node_id": "PR_kwDOSNUxQM7Xn8iL",
      "number": 175,
      "title": "feat(v06): PR-A steering profile (T-V06-001 + T-V06-002)",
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
      "created_at": "2026-05-02T09:34:06Z",
      "updated_at": "2026-05-02T11:16:48Z",
      "closed_at": "2026-05-02T11:16:46Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/175",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/175",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/175.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/175.patch",
        "merged_at": "2026-05-02T11:16:46Z"
      },
      "body": "## Refs\n\n- Tracking issue: #91\n- Milestone: v0.6\n- Tasks: **T-V06-001**, **T-V06-002**\n- Plan: [`specs/version-0-6-plan/pr-plan-a-steering-profile.md`](https://github.com/Luis85/agentic-workflow/blob/feat/v06-steering-profile/specs/version-0-6-plan/pr-plan-a-steering-profile.md)\n\n## Scope\n\nDistinguish Specorator's own product steering from blank downstream steering templates. Two sequential tasks in one PR (decision then fill).\n\n| Task | Owner role | Description |\n|---|---|---|\n| T-V06-001 | architect | Decide steering profile location; ADR if ownership semantics change |\n| T-V06-002 | pm | Fill Specorator product/UX/tech/quality/operations steering at chosen location |\n\n## Spec references\n\n- [idea.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-6-plan/idea.md)\n- [research.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-6-plan/research.md)\n- [requirements.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-6-plan/requirements.md) — REQ-V06-001\n- [design.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-6-plan/design.md) — *Steering model*\n- [spec.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-6-plan/spec.md) — SPEC-V06-001\n- [tasks.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-6-plan/tasks.md) — T-V06-001, T-V06-002\n\n## Requirements satisfied\n\n- **REQ-V06-001** — Repository distinguishes Specorator's own product steering from blank downstream steering templates\n- **NFR-V06-001** — First-run adoption legible without reading the whole repository\n- **SPEC-V06-001** — Specorator steering profile\n\n## Test scenario\n\n| ID | Scenario | Expected |\n|---|---|---|\n| TEST-V06-001 | Contributor searches for Specorator's own product steering | Correct steering source explicit; adopter templates not erased |\n\n## Decision\n\nSelected option 2 from the design: keep `docs/steering/*.md` as adopter blanks and add `docs/specorator-product/` for Specorator's own steering. No ADR was required because existing template ownership was preserved.\n\n## Files of interest\n\n- `docs/steering/README.md`\n- New `docs/specorator-product/README.md`\n- New `docs/specorator-product/{product,ux,tech,quality,operations}.md`\n- `AGENTS.md` — *Read these first*\n- `CLAUDE.md` — primary context\n- `specs/version-0-6-plan/implementation-log.md`\n\n## Definition of Done\n\n- [x] T-V06-001 location decision recorded (commit + ADR-0022 if required)\n- [x] T-V06-002 Specorator steering filled at chosen location\n- [x] Adopter template guidance preserved\n- [x] `AGENTS.md` + `CLAUDE.md` point to correct steering source\n- [x] Append entry to `specs/version-0-6-plan/implementation-log.md` per Stage 7\n- [x] `npm run verify` green\n- [x] PR title matches `feat(v06): ...` Conventional Commit pattern\n\n## CLAR resolution\n\nNone required for this slice.\n\n## Coordination\n\n- May overlap PR-C (#177) and PR-E (#179) on `AGENTS.md` / `CLAUDE.md`. Per memory rule `feedback_parallel_pr_conflicts.md`: merge not rebase.\n- T-V06-012 (positioning) reads steering decision after this merges.\n\n## Verification\n\n- `npm run check:frontmatter` — pass\n- `npm run check:links` — pass\n- `npm run check:specs` — pass\n- `npm run verify:changed` — pass\n- `npm ci` — pass, used to restore missing local `typedoc`\n- `npm run verify` — pass\n\n## Workflow refs\n\n- [AGENTS.md](https://github.com/Luis85/agentic-workflow/blob/main/AGENTS.md)\n- [docs/specorator.md](https://github.com/Luis85/agentic-workflow/blob/main/docs/specorator.md)\n- [docs/branching.md](https://github.com/Luis85/agentic-workflow/blob/main/docs/branching.md)\n- [docs/verify-gate.md](https://github.com/Luis85/agentic-workflow/blob/main/docs/verify-gate.md)\n- [memory/constitution.md](https://github.com/Luis85/agentic-workflow/blob/main/memory/constitution.md)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/175/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/175/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25093042756,
    "node_id": "CE_lADOSNUxQM8AAAABBGMHDs8AAAAF16lyRA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25093042756",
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
    "created_at": "2026-05-02T11:16:46Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/175",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/175/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/175/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/175/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/175",
      "id": 4368566030,
      "node_id": "PR_kwDOSNUxQM7Xn8iL",
      "number": 175,
      "title": "feat(v06): PR-A steering profile (T-V06-001 + T-V06-002)",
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
      "created_at": "2026-05-02T09:34:06Z",
      "updated_at": "2026-05-02T11:16:48Z",
      "closed_at": "2026-05-02T11:16:46Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/175",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/175",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/175.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/175.patch",
        "merged_at": "2026-05-02T11:16:46Z"
      },
      "body": "## Refs\n\n- Tracking issue: #91\n- Milestone: v0.6\n- Tasks: **T-V06-001**, **T-V06-002**\n- Plan: [`specs/version-0-6-plan/pr-plan-a-steering-profile.md`](https://github.com/Luis85/agentic-workflow/blob/feat/v06-steering-profile/specs/version-0-6-plan/pr-plan-a-steering-profile.md)\n\n## Scope\n\nDistinguish Specorator's own product steering from blank downstream steering templates. Two sequential tasks in one PR (decision then fill).\n\n| Task | Owner role | Description |\n|---|---|---|\n| T-V06-001 | architect | Decide steering profile location; ADR if ownership semantics change |\n| T-V06-002 | pm | Fill Specorator product/UX/tech/quality/operations steering at chosen location |\n\n## Spec references\n\n- [idea.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-6-plan/idea.md)\n- [research.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-6-plan/research.md)\n- [requirements.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-6-plan/requirements.md) — REQ-V06-001\n- [design.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-6-plan/design.md) — *Steering model*\n- [spec.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-6-plan/spec.md) — SPEC-V06-001\n- [tasks.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-6-plan/tasks.md) — T-V06-001, T-V06-002\n\n## Requirements satisfied\n\n- **REQ-V06-001** — Repository distinguishes Specorator's own product steering from blank downstream steering templates\n- **NFR-V06-001** — First-run adoption legible without reading the whole repository\n- **SPEC-V06-001** — Specorator steering profile\n\n## Test scenario\n\n| ID | Scenario | Expected |\n|---|---|---|\n| TEST-V06-001 | Contributor searches for Specorator's own product steering | Correct steering source explicit; adopter templates not erased |\n\n## Decision\n\nSelected option 2 from the design: keep `docs/steering/*.md` as adopter blanks and add `docs/specorator-product/` for Specorator's own steering. No ADR was required because existing template ownership was preserved.\n\n## Files of interest\n\n- `docs/steering/README.md`\n- New `docs/specorator-product/README.md`\n- New `docs/specorator-product/{product,ux,tech,quality,operations}.md`\n- `AGENTS.md` — *Read these first*\n- `CLAUDE.md` — primary context\n- `specs/version-0-6-plan/implementation-log.md`\n\n## Definition of Done\n\n- [x] T-V06-001 location decision recorded (commit + ADR-0022 if required)\n- [x] T-V06-002 Specorator steering filled at chosen location\n- [x] Adopter template guidance preserved\n- [x] `AGENTS.md` + `CLAUDE.md` point to correct steering source\n- [x] Append entry to `specs/version-0-6-plan/implementation-log.md` per Stage 7\n- [x] `npm run verify` green\n- [x] PR title matches `feat(v06): ...` Conventional Commit pattern\n\n## CLAR resolution\n\nNone required for this slice.\n\n## Coordination\n\n- May overlap PR-C (#177) and PR-E (#179) on `AGENTS.md` / `CLAUDE.md`. Per memory rule `feedback_parallel_pr_conflicts.md`: merge not rebase.\n- T-V06-012 (positioning) reads steering decision after this merges.\n\n## Verification\n\n- `npm run check:frontmatter` — pass\n- `npm run check:links` — pass\n- `npm run check:specs` — pass\n- `npm run verify:changed` — pass\n- `npm ci` — pass, used to restore missing local `typedoc`\n- `npm run verify` — pass\n\n## Workflow refs\n\n- [AGENTS.md](https://github.com/Luis85/agentic-workflow/blob/main/AGENTS.md)\n- [docs/specorator.md](https://github.com/Luis85/agentic-workflow/blob/main/docs/specorator.md)\n- [docs/branching.md](https://github.com/Luis85/agentic-workflow/blob/main/docs/branching.md)\n- [docs/verify-gate.md](https://github.com/Luis85/agentic-workflow/blob/main/docs/verify-gate.md)\n- [memory/constitution.md](https://github.com/Luis85/agentic-workflow/blob/main/memory/constitution.md)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/175/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/175/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25093042746,
    "node_id": "ME_lADOSNUxQM8AAAABBGMHDs8AAAAF16lyOg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25093042746",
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
    "commit_id": "d5c50716ad479d18d63632ce91f71e0e98fb292d",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/d5c50716ad479d18d63632ce91f71e0e98fb292d",
    "created_at": "2026-05-02T11:16:46Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/175",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/175/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/175/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/175/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/175",
      "id": 4368566030,
      "node_id": "PR_kwDOSNUxQM7Xn8iL",
      "number": 175,
      "title": "feat(v06): PR-A steering profile (T-V06-001 + T-V06-002)",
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
      "created_at": "2026-05-02T09:34:06Z",
      "updated_at": "2026-05-02T11:16:48Z",
      "closed_at": "2026-05-02T11:16:46Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/175",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/175",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/175.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/175.patch",
        "merged_at": "2026-05-02T11:16:46Z"
      },
      "body": "## Refs\n\n- Tracking issue: #91\n- Milestone: v0.6\n- Tasks: **T-V06-001**, **T-V06-002**\n- Plan: [`specs/version-0-6-plan/pr-plan-a-steering-profile.md`](https://github.com/Luis85/agentic-workflow/blob/feat/v06-steering-profile/specs/version-0-6-plan/pr-plan-a-steering-profile.md)\n\n## Scope\n\nDistinguish Specorator's own product steering from blank downstream steering templates. Two sequential tasks in one PR (decision then fill).\n\n| Task | Owner role | Description |\n|---|---|---|\n| T-V06-001 | architect | Decide steering profile location; ADR if ownership semantics change |\n| T-V06-002 | pm | Fill Specorator product/UX/tech/quality/operations steering at chosen location |\n\n## Spec references\n\n- [idea.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-6-plan/idea.md)\n- [research.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-6-plan/research.md)\n- [requirements.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-6-plan/requirements.md) — REQ-V06-001\n- [design.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-6-plan/design.md) — *Steering model*\n- [spec.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-6-plan/spec.md) — SPEC-V06-001\n- [tasks.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-6-plan/tasks.md) — T-V06-001, T-V06-002\n\n## Requirements satisfied\n\n- **REQ-V06-001** — Repository distinguishes Specorator's own product steering from blank downstream steering templates\n- **NFR-V06-001** — First-run adoption legible without reading the whole repository\n- **SPEC-V06-001** — Specorator steering profile\n\n## Test scenario\n\n| ID | Scenario | Expected |\n|---|---|---|\n| TEST-V06-001 | Contributor searches for Specorator's own product steering | Correct steering source explicit; adopter templates not erased |\n\n## Decision\n\nSelected option 2 from the design: keep `docs/steering/*.md` as adopter blanks and add `docs/specorator-product/` for Specorator's own steering. No ADR was required because existing template ownership was preserved.\n\n## Files of interest\n\n- `docs/steering/README.md`\n- New `docs/specorator-product/README.md`\n- New `docs/specorator-product/{product,ux,tech,quality,operations}.md`\n- `AGENTS.md` — *Read these first*\n- `CLAUDE.md` — primary context\n- `specs/version-0-6-plan/implementation-log.md`\n\n## Definition of Done\n\n- [x] T-V06-001 location decision recorded (commit + ADR-0022 if required)\n- [x] T-V06-002 Specorator steering filled at chosen location\n- [x] Adopter template guidance preserved\n- [x] `AGENTS.md` + `CLAUDE.md` point to correct steering source\n- [x] Append entry to `specs/version-0-6-plan/implementation-log.md` per Stage 7\n- [x] `npm run verify` green\n- [x] PR title matches `feat(v06): ...` Conventional Commit pattern\n\n## CLAR resolution\n\nNone required for this slice.\n\n## Coordination\n\n- May overlap PR-C (#177) and PR-E (#179) on `AGENTS.md` / `CLAUDE.md`. Per memory rule `feedback_parallel_pr_conflicts.md`: merge not rebase.\n- T-V06-012 (positioning) reads steering decision after this merges.\n\n## Verification\n\n- `npm run check:frontmatter` — pass\n- `npm run check:links` — pass\n- `npm run check:specs` — pass\n- `npm run verify:changed` — pass\n- `npm ci` — pass, used to restore missing local `typedoc`\n- `npm run verify` — pass\n\n## Workflow refs\n\n- [AGENTS.md](https://github.com/Luis85/agentic-workflow/blob/main/AGENTS.md)\n- [docs/specorator.md](https://github.com/Luis85/agentic-workflow/blob/main/docs/specorator.md)\n- [docs/branching.md](https://github.com/Luis85/agentic-workflow/blob/main/docs/branching.md)\n- [docs/verify-gate.md](https://github.com/Luis85/agentic-workflow/blob/main/docs/verify-gate.md)\n- [memory/constitution.md](https://github.com/Luis85/agentic-workflow/blob/main/memory/constitution.md)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/175/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/175/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25092934172,
    "node_id": "RFRE_lADOSNUxQM8AAAABBGMHDs8AAAAF16fKHA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25092934172",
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
    "event": "ready_for_review",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-05-02T11:02:26Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/175",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/175/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/175/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/175/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/175",
      "id": 4368566030,
      "node_id": "PR_kwDOSNUxQM7Xn8iL",
      "number": 175,
      "title": "feat(v06): PR-A steering profile (T-V06-001 + T-V06-002)",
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
      "created_at": "2026-05-02T09:34:06Z",
      "updated_at": "2026-05-02T11:16:48Z",
      "closed_at": "2026-05-02T11:16:46Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/175",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/175",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/175.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/175.patch",
        "merged_at": "2026-05-02T11:16:46Z"
      },
      "body": "## Refs\n\n- Tracking issue: #91\n- Milestone: v0.6\n- Tasks: **T-V06-001**, **T-V06-002**\n- Plan: [`specs/version-0-6-plan/pr-plan-a-steering-profile.md`](https://github.com/Luis85/agentic-workflow/blob/feat/v06-steering-profile/specs/version-0-6-plan/pr-plan-a-steering-profile.md)\n\n## Scope\n\nDistinguish Specorator's own product steering from blank downstream steering templates. Two sequential tasks in one PR (decision then fill).\n\n| Task | Owner role | Description |\n|---|---|---|\n| T-V06-001 | architect | Decide steering profile location; ADR if ownership semantics change |\n| T-V06-002 | pm | Fill Specorator product/UX/tech/quality/operations steering at chosen location |\n\n## Spec references\n\n- [idea.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-6-plan/idea.md)\n- [research.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-6-plan/research.md)\n- [requirements.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-6-plan/requirements.md) — REQ-V06-001\n- [design.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-6-plan/design.md) — *Steering model*\n- [spec.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-6-plan/spec.md) — SPEC-V06-001\n- [tasks.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-6-plan/tasks.md) — T-V06-001, T-V06-002\n\n## Requirements satisfied\n\n- **REQ-V06-001** — Repository distinguishes Specorator's own product steering from blank downstream steering templates\n- **NFR-V06-001** — First-run adoption legible without reading the whole repository\n- **SPEC-V06-001** — Specorator steering profile\n\n## Test scenario\n\n| ID | Scenario | Expected |\n|---|---|---|\n| TEST-V06-001 | Contributor searches for Specorator's own product steering | Correct steering source explicit; adopter templates not erased |\n\n## Decision\n\nSelected option 2 from the design: keep `docs/steering/*.md` as adopter blanks and add `docs/specorator-product/` for Specorator's own steering. No ADR was required because existing template ownership was preserved.\n\n## Files of interest\n\n- `docs/steering/README.md`\n- New `docs/specorator-product/README.md`\n- New `docs/specorator-product/{product,ux,tech,quality,operations}.md`\n- `AGENTS.md` — *Read these first*\n- `CLAUDE.md` — primary context\n- `specs/version-0-6-plan/implementation-log.md`\n\n## Definition of Done\n\n- [x] T-V06-001 location decision recorded (commit + ADR-0022 if required)\n- [x] T-V06-002 Specorator steering filled at chosen location\n- [x] Adopter template guidance preserved\n- [x] `AGENTS.md` + `CLAUDE.md` point to correct steering source\n- [x] Append entry to `specs/version-0-6-plan/implementation-log.md` per Stage 7\n- [x] `npm run verify` green\n- [x] PR title matches `feat(v06): ...` Conventional Commit pattern\n\n## CLAR resolution\n\nNone required for this slice.\n\n## Coordination\n\n- May overlap PR-C (#177) and PR-E (#179) on `AGENTS.md` / `CLAUDE.md`. Per memory rule `feedback_parallel_pr_conflicts.md`: merge not rebase.\n- T-V06-012 (positioning) reads steering decision after this merges.\n\n## Verification\n\n- `npm run check:frontmatter` — pass\n- `npm run check:links` — pass\n- `npm run check:specs` — pass\n- `npm run verify:changed` — pass\n- `npm ci` — pass, used to restore missing local `typedoc`\n- `npm run verify` — pass\n\n## Workflow refs\n\n- [AGENTS.md](https://github.com/Luis85/agentic-workflow/blob/main/AGENTS.md)\n- [docs/specorator.md](https://github.com/Luis85/agentic-workflow/blob/main/docs/specorator.md)\n- [docs/branching.md](https://github.com/Luis85/agentic-workflow/blob/main/docs/branching.md)\n- [docs/verify-gate.md](https://github.com/Luis85/agentic-workflow/blob/main/docs/verify-gate.md)\n- [memory/constitution.md](https://github.com/Luis85/agentic-workflow/blob/main/memory/constitution.md)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/175/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/175/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  }
]
```

## Reviews

### Review 4214862710

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: bda2ec6868b42bb46993612097a46b4be1b9f8a8
- Submitted: 2026-05-02T11:05:03Z
- URL: https://github.com/Luis85/agentic-workflow/pull/175#pullrequestreview-4214862710


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `bda2ec6868`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4214864726

- Author: Luis85
- State: COMMENTED
- Commit: 70980118614e738daf0b492c75eec4f8200335f4
- Submitted: 2026-05-02T11:08:07Z
- URL: https://github.com/Luis85/agentic-workflow/pull/175#pullrequestreview-4214864726

_No body._

## Review Comments

### Review Comment 3176535948

- Author: chatgpt-codex-connector[bot]
- Path: specs/version-0-6-plan/implementation-log.md
- Line: 24
- Commit: bda2ec6868b42bb46993612097a46b4be1b9f8a8
- Created: 2026-05-02T11:05:03Z
- Updated: 2026-05-02T11:05:03Z
- URL: https://github.com/Luis85/agentic-workflow/pull/175#discussion_r3176535948

```diff
@@ -0,0 +1,54 @@
+---
+id: IMPL-LOG-V06-001
+title: Version 0.6 productization and trust plan - Implementation log
+stage: implementation
+feature: version-0-6-plan
+status: in-progress
+owner: dev
+inputs:
+  - SPECDOC-V06-001
+  - TASKS-V06-001
+created: 2026-05-02
+updated: 2026-05-02
+---
+
+# Implementation log - Version 0.6 productization and trust plan
+
+A running record of what was implemented, why a deviation was taken, and what was learned. Append-only during implementation; no rewriting history.
+
+## Entries
+
+### 2026-05-02 - T-V06-001 - Decide steering profile location
+
+- **Files changed:** `docs/specorator-product/README.md` (new); `docs/steering/README.md`; `AGENTS.md`; `CLAUDE.md`; `specs/version-0-6-plan/workflow-state.md`
+- **Commit:** *(staged in PR #175; commit SHA recorded after `npm run verify`)*
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Record actual commit SHAs in implementation log entries**

The implementation log leaves the `Commit` field as a placeholder (`staged in PR #175; commit SHA recorded after npm run verify`) instead of a concrete SHA, which breaks the traceability contract this repo relies on for auditing task-to-code evidence. Because this commit already exists, the SHA is known and should be recorded; otherwise future reviewers cannot reliably map T-V06-001/T-V06-002 log entries back to the exact implementation commit.

Useful? React with 👍 / 👎.

### Review Comment 3176538469

- Author: Luis85
- Path: specs/version-0-6-plan/implementation-log.md
- Line: 24
- Commit: bda2ec6868b42bb46993612097a46b4be1b9f8a8
- Created: 2026-05-02T11:08:07Z
- Updated: 2026-05-02T11:08:07Z
- URL: https://github.com/Luis85/agentic-workflow/pull/175#discussion_r3176538469

```diff
@@ -0,0 +1,54 @@
+---
+id: IMPL-LOG-V06-001
+title: Version 0.6 productization and trust plan - Implementation log
+stage: implementation
+feature: version-0-6-plan
+status: in-progress
+owner: dev
+inputs:
+  - SPECDOC-V06-001
+  - TASKS-V06-001
+created: 2026-05-02
+updated: 2026-05-02
+---
+
+# Implementation log - Version 0.6 productization and trust plan
+
+A running record of what was implemented, why a deviation was taken, and what was learned. Append-only during implementation; no rewriting history.
+
+## Entries
+
+### 2026-05-02 - T-V06-001 - Decide steering profile location
+
+- **Files changed:** `docs/specorator-product/README.md` (new); `docs/steering/README.md`; `AGENTS.md`; `CLAUDE.md`; `specs/version-0-6-plan/workflow-state.md`
+- **Commit:** *(staged in PR #175; commit SHA recorded after `npm run verify`)*
```

Addressed in `7098011`: both T-V06-001 and T-V06-002 implementation-log entries now record `PR #175 - bda2ec6` instead of the placeholder commit text.

Verification after the fix: `npm run verify:changed` passed locally. The final PR head also had remote Verify / spell check / PR title / gitleaks / GitGuardian checks green after push.

## Raw API Payload

<details>
<summary>JSON snapshot</summary>

```json
{
  "type": "pull_request",
  "item": {
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/175",
    "id": 3617573003,
    "node_id": "PR_kwDOSNUxQM7Xn8iL",
    "html_url": "https://github.com/Luis85/agentic-workflow/pull/175",
    "diff_url": "https://github.com/Luis85/agentic-workflow/pull/175.diff",
    "patch_url": "https://github.com/Luis85/agentic-workflow/pull/175.patch",
    "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/175",
    "number": 175,
    "state": "closed",
    "locked": false,
    "title": "feat(v06): PR-A steering profile (T-V06-001 + T-V06-002)",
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
    "body": "## Refs\n\n- Tracking issue: #91\n- Milestone: v0.6\n- Tasks: **T-V06-001**, **T-V06-002**\n- Plan: [`specs/version-0-6-plan/pr-plan-a-steering-profile.md`](https://github.com/Luis85/agentic-workflow/blob/feat/v06-steering-profile/specs/version-0-6-plan/pr-plan-a-steering-profile.md)\n\n## Scope\n\nDistinguish Specorator's own product steering from blank downstream steering templates. Two sequential tasks in one PR (decision then fill).\n\n| Task | Owner role | Description |\n|---|---|---|\n| T-V06-001 | architect | Decide steering profile location; ADR if ownership semantics change |\n| T-V06-002 | pm | Fill Specorator product/UX/tech/quality/operations steering at chosen location |\n\n## Spec references\n\n- [idea.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-6-plan/idea.md)\n- [research.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-6-plan/research.md)\n- [requirements.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-6-plan/requirements.md) — REQ-V06-001\n- [design.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-6-plan/design.md) — *Steering model*\n- [spec.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-6-plan/spec.md) — SPEC-V06-001\n- [tasks.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-6-plan/tasks.md) — T-V06-001, T-V06-002\n\n## Requirements satisfied\n\n- **REQ-V06-001** — Repository distinguishes Specorator's own product steering from blank downstream steering templates\n- **NFR-V06-001** — First-run adoption legible without reading the whole repository\n- **SPEC-V06-001** — Specorator steering profile\n\n## Test scenario\n\n| ID | Scenario | Expected |\n|---|---|---|\n| TEST-V06-001 | Contributor searches for Specorator's own product steering | Correct steering source explicit; adopter templates not erased |\n\n## Decision\n\nSelected option 2 from the design: keep `docs/steering/*.md` as adopter blanks and add `docs/specorator-product/` for Specorator's own steering. No ADR was required because existing template ownership was preserved.\n\n## Files of interest\n\n- `docs/steering/README.md`\n- New `docs/specorator-product/README.md`\n- New `docs/specorator-product/{product,ux,tech,quality,operations}.md`\n- `AGENTS.md` — *Read these first*\n- `CLAUDE.md` — primary context\n- `specs/version-0-6-plan/implementation-log.md`\n\n## Definition of Done\n\n- [x] T-V06-001 location decision recorded (commit + ADR-0022 if required)\n- [x] T-V06-002 Specorator steering filled at chosen location\n- [x] Adopter template guidance preserved\n- [x] `AGENTS.md` + `CLAUDE.md` point to correct steering source\n- [x] Append entry to `specs/version-0-6-plan/implementation-log.md` per Stage 7\n- [x] `npm run verify` green\n- [x] PR title matches `feat(v06): ...` Conventional Commit pattern\n\n## CLAR resolution\n\nNone required for this slice.\n\n## Coordination\n\n- May overlap PR-C (#177) and PR-E (#179) on `AGENTS.md` / `CLAUDE.md`. Per memory rule `feedback_parallel_pr_conflicts.md`: merge not rebase.\n- T-V06-012 (positioning) reads steering decision after this merges.\n\n## Verification\n\n- `npm run check:frontmatter` — pass\n- `npm run check:links` — pass\n- `npm run check:specs` — pass\n- `npm run verify:changed` — pass\n- `npm ci` — pass, used to restore missing local `typedoc`\n- `npm run verify` — pass\n\n## Workflow refs\n\n- [AGENTS.md](https://github.com/Luis85/agentic-workflow/blob/main/AGENTS.md)\n- [docs/specorator.md](https://github.com/Luis85/agentic-workflow/blob/main/docs/specorator.md)\n- [docs/branching.md](https://github.com/Luis85/agentic-workflow/blob/main/docs/branching.md)\n- [docs/verify-gate.md](https://github.com/Luis85/agentic-workflow/blob/main/docs/verify-gate.md)\n- [memory/constitution.md](https://github.com/Luis85/agentic-workflow/blob/main/memory/constitution.md)",
    "created_at": "2026-05-02T09:34:06Z",
    "updated_at": "2026-05-02T11:16:48Z",
    "closed_at": "2026-05-02T11:16:46Z",
    "merged_at": "2026-05-02T11:16:46Z",
    "merge_commit_sha": "d5c50716ad479d18d63632ce91f71e0e98fb292d",
    "assignees": [],
    "requested_reviewers": [],
    "requested_teams": [],
    "labels": [],
    "milestone": null,
    "draft": false,
    "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/175/commits",
    "review_comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/175/comments",
    "review_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/175/comments",
    "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/70980118614e738daf0b492c75eec4f8200335f4",
    "head": {
      "label": "Luis85:feat/v06-steering-profile",
      "ref": "feat/v06-steering-profile",
      "sha": "70980118614e738daf0b492c75eec4f8200335f4",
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
      "sha": "0b76fdcae25dfc04919023c2c10b3eebd8000732",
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
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/175"
      },
      "html": {
        "href": "https://github.com/Luis85/agentic-workflow/pull/175"
      },
      "issue": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/175"
      },
      "comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/175/comments"
      },
      "review_comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/175/comments"
      },
      "review_comment": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}"
      },
      "commits": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/175/commits"
      },
      "statuses": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/70980118614e738daf0b492c75eec4f8200335f4"
      }
    },
    "author_association": "OWNER",
    "auto_merge": null,
    "assignee": null,
    "active_lock_reason": null,
    "commits": 5,
    "changed_files": 12,
    "additions": 492,
    "deletions": 5
  },
  "comments": [],
  "events": [
    {
      "id": 25093210618,
      "node_id": "REFE_lADOSNUxQM8AAAABBGMHDs8AAAAF16wB-g",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25093210618",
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
      "commit_id": "194eb11b2e581101d6327a56a72267312bd89da2",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/194eb11b2e581101d6327a56a72267312bd89da2",
      "created_at": "2026-05-02T11:36:43Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/175",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/175/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/175/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/175/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/175",
        "id": 4368566030,
        "node_id": "PR_kwDOSNUxQM7Xn8iL",
        "number": 175,
        "title": "feat(v06): PR-A steering profile (T-V06-001 + T-V06-002)",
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
        "created_at": "2026-05-02T09:34:06Z",
        "updated_at": "2026-05-02T11:16:48Z",
        "closed_at": "2026-05-02T11:16:46Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/175",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/175",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/175.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/175.patch",
          "merged_at": "2026-05-02T11:16:46Z"
        },
        "body": "## Refs\n\n- Tracking issue: #91\n- Milestone: v0.6\n- Tasks: **T-V06-001**, **T-V06-002**\n- Plan: [`specs/version-0-6-plan/pr-plan-a-steering-profile.md`](https://github.com/Luis85/agentic-workflow/blob/feat/v06-steering-profile/specs/version-0-6-plan/pr-plan-a-steering-profile.md)\n\n## Scope\n\nDistinguish Specorator's own product steering from blank downstream steering templates. Two sequential tasks in one PR (decision then fill).\n\n| Task | Owner role | Description |\n|---|---|---|\n| T-V06-001 | architect | Decide steering profile location; ADR if ownership semantics change |\n| T-V06-002 | pm | Fill Specorator product/UX/tech/quality/operations steering at chosen location |\n\n## Spec references\n\n- [idea.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-6-plan/idea.md)\n- [research.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-6-plan/research.md)\n- [requirements.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-6-plan/requirements.md) — REQ-V06-001\n- [design.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-6-plan/design.md) — *Steering model*\n- [spec.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-6-plan/spec.md) — SPEC-V06-001\n- [tasks.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-6-plan/tasks.md) — T-V06-001, T-V06-002\n\n## Requirements satisfied\n\n- **REQ-V06-001** — Repository distinguishes Specorator's own product steering from blank downstream steering templates\n- **NFR-V06-001** — First-run adoption legible without reading the whole repository\n- **SPEC-V06-001** — Specorator steering profile\n\n## Test scenario\n\n| ID | Scenario | Expected |\n|---|---|---|\n| TEST-V06-001 | Contributor searches for Specorator's own product steering | Correct steering source explicit; adopter templates not erased |\n\n## Decision\n\nSelected option 2 from the design: keep `docs/steering/*.md` as adopter blanks and add `docs/specorator-product/` for Specorator's own steering. No ADR was required because existing template ownership was preserved.\n\n## Files of interest\n\n- `docs/steering/README.md`\n- New `docs/specorator-product/README.md`\n- New `docs/specorator-product/{product,ux,tech,quality,operations}.md`\n- `AGENTS.md` — *Read these first*\n- `CLAUDE.md` — primary context\n- `specs/version-0-6-plan/implementation-log.md`\n\n## Definition of Done\n\n- [x] T-V06-001 location decision recorded (commit + ADR-0022 if required)\n- [x] T-V06-002 Specorator steering filled at chosen location\n- [x] Adopter template guidance preserved\n- [x] `AGENTS.md` + `CLAUDE.md` point to correct steering source\n- [x] Append entry to `specs/version-0-6-plan/implementation-log.md` per Stage 7\n- [x] `npm run verify` green\n- [x] PR title matches `feat(v06): ...` Conventional Commit pattern\n\n## CLAR resolution\n\nNone required for this slice.\n\n## Coordination\n\n- May overlap PR-C (#177) and PR-E (#179) on `AGENTS.md` / `CLAUDE.md`. Per memory rule `feedback_parallel_pr_conflicts.md`: merge not rebase.\n- T-V06-012 (positioning) reads steering decision after this merges.\n\n## Verification\n\n- `npm run check:frontmatter` — pass\n- `npm run check:links` — pass\n- `npm run check:specs` — pass\n- `npm run verify:changed` — pass\n- `npm ci` — pass, used to restore missing local `typedoc`\n- `npm run verify` — pass\n\n## Workflow refs\n\n- [AGENTS.md](https://github.com/Luis85/agentic-workflow/blob/main/AGENTS.md)\n- [docs/specorator.md](https://github.com/Luis85/agentic-workflow/blob/main/docs/specorator.md)\n- [docs/branching.md](https://github.com/Luis85/agentic-workflow/blob/main/docs/branching.md)\n- [docs/verify-gate.md](https://github.com/Luis85/agentic-workflow/blob/main/docs/verify-gate.md)\n- [memory/constitution.md](https://github.com/Luis85/agentic-workflow/blob/main/memory/constitution.md)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/175/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/175/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25093042976,
      "node_id": "HRDE_lADOSNUxQM8AAAABBGMHDs8AAAAF16lzIA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25093042976",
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
      "created_at": "2026-05-02T11:16:48Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/175",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/175/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/175/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/175/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/175",
        "id": 4368566030,
        "node_id": "PR_kwDOSNUxQM7Xn8iL",
        "number": 175,
        "title": "feat(v06): PR-A steering profile (T-V06-001 + T-V06-002)",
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
        "created_at": "2026-05-02T09:34:06Z",
        "updated_at": "2026-05-02T11:16:48Z",
        "closed_at": "2026-05-02T11:16:46Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/175",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/175",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/175.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/175.patch",
          "merged_at": "2026-05-02T11:16:46Z"
        },
        "body": "## Refs\n\n- Tracking issue: #91\n- Milestone: v0.6\n- Tasks: **T-V06-001**, **T-V06-002**\n- Plan: [`specs/version-0-6-plan/pr-plan-a-steering-profile.md`](https://github.com/Luis85/agentic-workflow/blob/feat/v06-steering-profile/specs/version-0-6-plan/pr-plan-a-steering-profile.md)\n\n## Scope\n\nDistinguish Specorator's own product steering from blank downstream steering templates. Two sequential tasks in one PR (decision then fill).\n\n| Task | Owner role | Description |\n|---|---|---|\n| T-V06-001 | architect | Decide steering profile location; ADR if ownership semantics change |\n| T-V06-002 | pm | Fill Specorator product/UX/tech/quality/operations steering at chosen location |\n\n## Spec references\n\n- [idea.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-6-plan/idea.md)\n- [research.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-6-plan/research.md)\n- [requirements.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-6-plan/requirements.md) — REQ-V06-001\n- [design.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-6-plan/design.md) — *Steering model*\n- [spec.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-6-plan/spec.md) — SPEC-V06-001\n- [tasks.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-6-plan/tasks.md) — T-V06-001, T-V06-002\n\n## Requirements satisfied\n\n- **REQ-V06-001** — Repository distinguishes Specorator's own product steering from blank downstream steering templates\n- **NFR-V06-001** — First-run adoption legible without reading the whole repository\n- **SPEC-V06-001** — Specorator steering profile\n\n## Test scenario\n\n| ID | Scenario | Expected |\n|---|---|---|\n| TEST-V06-001 | Contributor searches for Specorator's own product steering | Correct steering source explicit; adopter templates not erased |\n\n## Decision\n\nSelected option 2 from the design: keep `docs/steering/*.md` as adopter blanks and add `docs/specorator-product/` for Specorator's own steering. No ADR was required because existing template ownership was preserved.\n\n## Files of interest\n\n- `docs/steering/README.md`\n- New `docs/specorator-product/README.md`\n- New `docs/specorator-product/{product,ux,tech,quality,operations}.md`\n- `AGENTS.md` — *Read these first*\n- `CLAUDE.md` — primary context\n- `specs/version-0-6-plan/implementation-log.md`\n\n## Definition of Done\n\n- [x] T-V06-001 location decision recorded (commit + ADR-0022 if required)\n- [x] T-V06-002 Specorator steering filled at chosen location\n- [x] Adopter template guidance preserved\n- [x] `AGENTS.md` + `CLAUDE.md` point to correct steering source\n- [x] Append entry to `specs/version-0-6-plan/implementation-log.md` per Stage 7\n- [x] `npm run verify` green\n- [x] PR title matches `feat(v06): ...` Conventional Commit pattern\n\n## CLAR resolution\n\nNone required for this slice.\n\n## Coordination\n\n- May overlap PR-C (#177) and PR-E (#179) on `AGENTS.md` / `CLAUDE.md`. Per memory rule `feedback_parallel_pr_conflicts.md`: merge not rebase.\n- T-V06-012 (positioning) reads steering decision after this merges.\n\n## Verification\n\n- `npm run check:frontmatter` — pass\n- `npm run check:links` — pass\n- `npm run check:specs` — pass\n- `npm run verify:changed` — pass\n- `npm ci` — pass, used to restore missing local `typedoc`\n- `npm run verify` — pass\n\n## Workflow refs\n\n- [AGENTS.md](https://github.com/Luis85/agentic-workflow/blob/main/AGENTS.md)\n- [docs/specorator.md](https://github.com/Luis85/agentic-workflow/blob/main/docs/specorator.md)\n- [docs/branching.md](https://github.com/Luis85/agentic-workflow/blob/main/docs/branching.md)\n- [docs/verify-gate.md](https://github.com/Luis85/agentic-workflow/blob/main/docs/verify-gate.md)\n- [memory/constitution.md](https://github.com/Luis85/agentic-workflow/blob/main/memory/constitution.md)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/175/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/175/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25093042756,
      "node_id": "CE_lADOSNUxQM8AAAABBGMHDs8AAAAF16lyRA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25093042756",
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
      "created_at": "2026-05-02T11:16:46Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/175",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/175/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/175/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/175/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/175",
        "id": 4368566030,
        "node_id": "PR_kwDOSNUxQM7Xn8iL",
        "number": 175,
        "title": "feat(v06): PR-A steering profile (T-V06-001 + T-V06-002)",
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
        "created_at": "2026-05-02T09:34:06Z",
        "updated_at": "2026-05-02T11:16:48Z",
        "closed_at": "2026-05-02T11:16:46Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/175",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/175",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/175.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/175.patch",
          "merged_at": "2026-05-02T11:16:46Z"
        },
        "body": "## Refs\n\n- Tracking issue: #91\n- Milestone: v0.6\n- Tasks: **T-V06-001**, **T-V06-002**\n- Plan: [`specs/version-0-6-plan/pr-plan-a-steering-profile.md`](https://github.com/Luis85/agentic-workflow/blob/feat/v06-steering-profile/specs/version-0-6-plan/pr-plan-a-steering-profile.md)\n\n## Scope\n\nDistinguish Specorator's own product steering from blank downstream steering templates. Two sequential tasks in one PR (decision then fill).\n\n| Task | Owner role | Description |\n|---|---|---|\n| T-V06-001 | architect | Decide steering profile location; ADR if ownership semantics change |\n| T-V06-002 | pm | Fill Specorator product/UX/tech/quality/operations steering at chosen location |\n\n## Spec references\n\n- [idea.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-6-plan/idea.md)\n- [research.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-6-plan/research.md)\n- [requirements.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-6-plan/requirements.md) — REQ-V06-001\n- [design.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-6-plan/design.md) — *Steering model*\n- [spec.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-6-plan/spec.md) — SPEC-V06-001\n- [tasks.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-6-plan/tasks.md) — T-V06-001, T-V06-002\n\n## Requirements satisfied\n\n- **REQ-V06-001** — Repository distinguishes Specorator's own product steering from blank downstream steering templates\n- **NFR-V06-001** — First-run adoption legible without reading the whole repository\n- **SPEC-V06-001** — Specorator steering profile\n\n## Test scenario\n\n| ID | Scenario | Expected |\n|---|---|---|\n| TEST-V06-001 | Contributor searches for Specorator's own product steering | Correct steering source explicit; adopter templates not erased |\n\n## Decision\n\nSelected option 2 from the design: keep `docs/steering/*.md` as adopter blanks and add `docs/specorator-product/` for Specorator's own steering. No ADR was required because existing template ownership was preserved.\n\n## Files of interest\n\n- `docs/steering/README.md`\n- New `docs/specorator-product/README.md`\n- New `docs/specorator-product/{product,ux,tech,quality,operations}.md`\n- `AGENTS.md` — *Read these first*\n- `CLAUDE.md` — primary context\n- `specs/version-0-6-plan/implementation-log.md`\n\n## Definition of Done\n\n- [x] T-V06-001 location decision recorded (commit + ADR-0022 if required)\n- [x] T-V06-002 Specorator steering filled at chosen location\n- [x] Adopter template guidance preserved\n- [x] `AGENTS.md` + `CLAUDE.md` point to correct steering source\n- [x] Append entry to `specs/version-0-6-plan/implementation-log.md` per Stage 7\n- [x] `npm run verify` green\n- [x] PR title matches `feat(v06): ...` Conventional Commit pattern\n\n## CLAR resolution\n\nNone required for this slice.\n\n## Coordination\n\n- May overlap PR-C (#177) and PR-E (#179) on `AGENTS.md` / `CLAUDE.md`. Per memory rule `feedback_parallel_pr_conflicts.md`: merge not rebase.\n- T-V06-012 (positioning) reads steering decision after this merges.\n\n## Verification\n\n- `npm run check:frontmatter` — pass\n- `npm run check:links` — pass\n- `npm run check:specs` — pass\n- `npm run verify:changed` — pass\n- `npm ci` — pass, used to restore missing local `typedoc`\n- `npm run verify` — pass\n\n## Workflow refs\n\n- [AGENTS.md](https://github.com/Luis85/agentic-workflow/blob/main/AGENTS.md)\n- [docs/specorator.md](https://github.com/Luis85/agentic-workflow/blob/main/docs/specorator.md)\n- [docs/branching.md](https://github.com/Luis85/agentic-workflow/blob/main/docs/branching.md)\n- [docs/verify-gate.md](https://github.com/Luis85/agentic-workflow/blob/main/docs/verify-gate.md)\n- [memory/constitution.md](https://github.com/Luis85/agentic-workflow/blob/main/memory/constitution.md)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/175/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/175/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25093042746,
      "node_id": "ME_lADOSNUxQM8AAAABBGMHDs8AAAAF16lyOg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25093042746",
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
      "commit_id": "d5c50716ad479d18d63632ce91f71e0e98fb292d",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/d5c50716ad479d18d63632ce91f71e0e98fb292d",
      "created_at": "2026-05-02T11:16:46Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/175",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/175/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/175/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/175/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/175",
        "id": 4368566030,
        "node_id": "PR_kwDOSNUxQM7Xn8iL",
        "number": 175,
        "title": "feat(v06): PR-A steering profile (T-V06-001 + T-V06-002)",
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
        "created_at": "2026-05-02T09:34:06Z",
        "updated_at": "2026-05-02T11:16:48Z",
        "closed_at": "2026-05-02T11:16:46Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/175",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/175",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/175.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/175.patch",
          "merged_at": "2026-05-02T11:16:46Z"
        },
        "body": "## Refs\n\n- Tracking issue: #91\n- Milestone: v0.6\n- Tasks: **T-V06-001**, **T-V06-002**\n- Plan: [`specs/version-0-6-plan/pr-plan-a-steering-profile.md`](https://github.com/Luis85/agentic-workflow/blob/feat/v06-steering-profile/specs/version-0-6-plan/pr-plan-a-steering-profile.md)\n\n## Scope\n\nDistinguish Specorator's own product steering from blank downstream steering templates. Two sequential tasks in one PR (decision then fill).\n\n| Task | Owner role | Description |\n|---|---|---|\n| T-V06-001 | architect | Decide steering profile location; ADR if ownership semantics change |\n| T-V06-002 | pm | Fill Specorator product/UX/tech/quality/operations steering at chosen location |\n\n## Spec references\n\n- [idea.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-6-plan/idea.md)\n- [research.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-6-plan/research.md)\n- [requirements.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-6-plan/requirements.md) — REQ-V06-001\n- [design.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-6-plan/design.md) — *Steering model*\n- [spec.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-6-plan/spec.md) — SPEC-V06-001\n- [tasks.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-6-plan/tasks.md) — T-V06-001, T-V06-002\n\n## Requirements satisfied\n\n- **REQ-V06-001** — Repository distinguishes Specorator's own product steering from blank downstream steering templates\n- **NFR-V06-001** — First-run adoption legible without reading the whole repository\n- **SPEC-V06-001** — Specorator steering profile\n\n## Test scenario\n\n| ID | Scenario | Expected |\n|---|---|---|\n| TEST-V06-001 | Contributor searches for Specorator's own product steering | Correct steering source explicit; adopter templates not erased |\n\n## Decision\n\nSelected option 2 from the design: keep `docs/steering/*.md` as adopter blanks and add `docs/specorator-product/` for Specorator's own steering. No ADR was required because existing template ownership was preserved.\n\n## Files of interest\n\n- `docs/steering/README.md`\n- New `docs/specorator-product/README.md`\n- New `docs/specorator-product/{product,ux,tech,quality,operations}.md`\n- `AGENTS.md` — *Read these first*\n- `CLAUDE.md` — primary context\n- `specs/version-0-6-plan/implementation-log.md`\n\n## Definition of Done\n\n- [x] T-V06-001 location decision recorded (commit + ADR-0022 if required)\n- [x] T-V06-002 Specorator steering filled at chosen location\n- [x] Adopter template guidance preserved\n- [x] `AGENTS.md` + `CLAUDE.md` point to correct steering source\n- [x] Append entry to `specs/version-0-6-plan/implementation-log.md` per Stage 7\n- [x] `npm run verify` green\n- [x] PR title matches `feat(v06): ...` Conventional Commit pattern\n\n## CLAR resolution\n\nNone required for this slice.\n\n## Coordination\n\n- May overlap PR-C (#177) and PR-E (#179) on `AGENTS.md` / `CLAUDE.md`. Per memory rule `feedback_parallel_pr_conflicts.md`: merge not rebase.\n- T-V06-012 (positioning) reads steering decision after this merges.\n\n## Verification\n\n- `npm run check:frontmatter` — pass\n- `npm run check:links` — pass\n- `npm run check:specs` — pass\n- `npm run verify:changed` — pass\n- `npm ci` — pass, used to restore missing local `typedoc`\n- `npm run verify` — pass\n\n## Workflow refs\n\n- [AGENTS.md](https://github.com/Luis85/agentic-workflow/blob/main/AGENTS.md)\n- [docs/specorator.md](https://github.com/Luis85/agentic-workflow/blob/main/docs/specorator.md)\n- [docs/branching.md](https://github.com/Luis85/agentic-workflow/blob/main/docs/branching.md)\n- [docs/verify-gate.md](https://github.com/Luis85/agentic-workflow/blob/main/docs/verify-gate.md)\n- [memory/constitution.md](https://github.com/Luis85/agentic-workflow/blob/main/memory/constitution.md)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/175/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/175/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25092934172,
      "node_id": "RFRE_lADOSNUxQM8AAAABBGMHDs8AAAAF16fKHA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25092934172",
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
      "event": "ready_for_review",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-05-02T11:02:26Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/175",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/175/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/175/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/175/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/175",
        "id": 4368566030,
        "node_id": "PR_kwDOSNUxQM7Xn8iL",
        "number": 175,
        "title": "feat(v06): PR-A steering profile (T-V06-001 + T-V06-002)",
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
        "created_at": "2026-05-02T09:34:06Z",
        "updated_at": "2026-05-02T11:16:48Z",
        "closed_at": "2026-05-02T11:16:46Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/175",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/175",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/175.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/175.patch",
          "merged_at": "2026-05-02T11:16:46Z"
        },
        "body": "## Refs\n\n- Tracking issue: #91\n- Milestone: v0.6\n- Tasks: **T-V06-001**, **T-V06-002**\n- Plan: [`specs/version-0-6-plan/pr-plan-a-steering-profile.md`](https://github.com/Luis85/agentic-workflow/blob/feat/v06-steering-profile/specs/version-0-6-plan/pr-plan-a-steering-profile.md)\n\n## Scope\n\nDistinguish Specorator's own product steering from blank downstream steering templates. Two sequential tasks in one PR (decision then fill).\n\n| Task | Owner role | Description |\n|---|---|---|\n| T-V06-001 | architect | Decide steering profile location; ADR if ownership semantics change |\n| T-V06-002 | pm | Fill Specorator product/UX/tech/quality/operations steering at chosen location |\n\n## Spec references\n\n- [idea.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-6-plan/idea.md)\n- [research.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-6-plan/research.md)\n- [requirements.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-6-plan/requirements.md) — REQ-V06-001\n- [design.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-6-plan/design.md) — *Steering model*\n- [spec.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-6-plan/spec.md) — SPEC-V06-001\n- [tasks.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-6-plan/tasks.md) — T-V06-001, T-V06-002\n\n## Requirements satisfied\n\n- **REQ-V06-001** — Repository distinguishes Specorator's own product steering from blank downstream steering templates\n- **NFR-V06-001** — First-run adoption legible without reading the whole repository\n- **SPEC-V06-001** — Specorator steering profile\n\n## Test scenario\n\n| ID | Scenario | Expected |\n|---|---|---|\n| TEST-V06-001 | Contributor searches for Specorator's own product steering | Correct steering source explicit; adopter templates not erased |\n\n## Decision\n\nSelected option 2 from the design: keep `docs/steering/*.md` as adopter blanks and add `docs/specorator-product/` for Specorator's own steering. No ADR was required because existing template ownership was preserved.\n\n## Files of interest\n\n- `docs/steering/README.md`\n- New `docs/specorator-product/README.md`\n- New `docs/specorator-product/{product,ux,tech,quality,operations}.md`\n- `AGENTS.md` — *Read these first*\n- `CLAUDE.md` — primary context\n- `specs/version-0-6-plan/implementation-log.md`\n\n## Definition of Done\n\n- [x] T-V06-001 location decision recorded (commit + ADR-0022 if required)\n- [x] T-V06-002 Specorator steering filled at chosen location\n- [x] Adopter template guidance preserved\n- [x] `AGENTS.md` + `CLAUDE.md` point to correct steering source\n- [x] Append entry to `specs/version-0-6-plan/implementation-log.md` per Stage 7\n- [x] `npm run verify` green\n- [x] PR title matches `feat(v06): ...` Conventional Commit pattern\n\n## CLAR resolution\n\nNone required for this slice.\n\n## Coordination\n\n- May overlap PR-C (#177) and PR-E (#179) on `AGENTS.md` / `CLAUDE.md`. Per memory rule `feedback_parallel_pr_conflicts.md`: merge not rebase.\n- T-V06-012 (positioning) reads steering decision after this merges.\n\n## Verification\n\n- `npm run check:frontmatter` — pass\n- `npm run check:links` — pass\n- `npm run check:specs` — pass\n- `npm run verify:changed` — pass\n- `npm ci` — pass, used to restore missing local `typedoc`\n- `npm run verify` — pass\n\n## Workflow refs\n\n- [AGENTS.md](https://github.com/Luis85/agentic-workflow/blob/main/AGENTS.md)\n- [docs/specorator.md](https://github.com/Luis85/agentic-workflow/blob/main/docs/specorator.md)\n- [docs/branching.md](https://github.com/Luis85/agentic-workflow/blob/main/docs/branching.md)\n- [docs/verify-gate.md](https://github.com/Luis85/agentic-workflow/blob/main/docs/verify-gate.md)\n- [memory/constitution.md](https://github.com/Luis85/agentic-workflow/blob/main/memory/constitution.md)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/175/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/175/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    }
  ],
  "reviews": [
    {
      "id": 4214862710,
      "node_id": "PRR_kwDOSNUxQM77ObN2",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `bda2ec6868`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/175#pullrequestreview-4214862710",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/175",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/175#pullrequestreview-4214862710"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/175"
        }
      },
      "submitted_at": "2026-05-02T11:05:03Z",
      "commit_id": "bda2ec6868b42bb46993612097a46b4be1b9f8a8"
    },
    {
      "id": 4214864726,
      "node_id": "PRR_kwDOSNUxQM77ObtW",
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
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/175#pullrequestreview-4214864726",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/175",
      "author_association": "OWNER",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/175#pullrequestreview-4214864726"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/175"
        }
      },
      "submitted_at": "2026-05-02T11:08:07Z",
      "commit_id": "70980118614e738daf0b492c75eec4f8200335f4"
    }
  ],
  "reviewComments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3176535948",
      "pull_request_review_id": 4214862710,
      "id": 3176535948,
      "node_id": "PRRC_kwDOSNUxQM69VheM",
      "diff_hunk": "@@ -0,0 +1,54 @@\n+---\n+id: IMPL-LOG-V06-001\n+title: Version 0.6 productization and trust plan - Implementation log\n+stage: implementation\n+feature: version-0-6-plan\n+status: in-progress\n+owner: dev\n+inputs:\n+  - SPECDOC-V06-001\n+  - TASKS-V06-001\n+created: 2026-05-02\n+updated: 2026-05-02\n+---\n+\n+# Implementation log - Version 0.6 productization and trust plan\n+\n+A running record of what was implemented, why a deviation was taken, and what was learned. Append-only during implementation; no rewriting history.\n+\n+## Entries\n+\n+### 2026-05-02 - T-V06-001 - Decide steering profile location\n+\n+- **Files changed:** `docs/specorator-product/README.md` (new); `docs/steering/README.md`; `AGENTS.md`; `CLAUDE.md`; `specs/version-0-6-plan/workflow-state.md`\n+- **Commit:** *(staged in PR #175; commit SHA recorded after `npm run verify`)*",
      "path": "specs/version-0-6-plan/implementation-log.md",
      "commit_id": "bda2ec6868b42bb46993612097a46b4be1b9f8a8",
      "original_commit_id": "bda2ec6868b42bb46993612097a46b4be1b9f8a8",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Record actual commit SHAs in implementation log entries**\n\nThe implementation log leaves the `Commit` field as a placeholder (`staged in PR #175; commit SHA recorded after npm run verify`) instead of a concrete SHA, which breaks the traceability contract this repo relies on for auditing task-to-code evidence. Because this commit already exists, the SHA is known and should be recorded; otherwise future reviewers cannot reliably map T-V06-001/T-V06-002 log entries back to the exact implementation commit.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-02T11:05:03Z",
      "updated_at": "2026-05-02T11:05:03Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/175#discussion_r3176535948",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/175",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3176535948"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/175#discussion_r3176535948"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/175"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3176535948/reactions",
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
      "original_start_line": null,
      "start_side": null,
      "line": 24,
      "original_line": 24,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 24,
      "position": 24,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3176538469",
      "pull_request_review_id": 4214864726,
      "id": 3176538469,
      "node_id": "PRRC_kwDOSNUxQM69ViFl",
      "diff_hunk": "@@ -0,0 +1,54 @@\n+---\n+id: IMPL-LOG-V06-001\n+title: Version 0.6 productization and trust plan - Implementation log\n+stage: implementation\n+feature: version-0-6-plan\n+status: in-progress\n+owner: dev\n+inputs:\n+  - SPECDOC-V06-001\n+  - TASKS-V06-001\n+created: 2026-05-02\n+updated: 2026-05-02\n+---\n+\n+# Implementation log - Version 0.6 productization and trust plan\n+\n+A running record of what was implemented, why a deviation was taken, and what was learned. Append-only during implementation; no rewriting history.\n+\n+## Entries\n+\n+### 2026-05-02 - T-V06-001 - Decide steering profile location\n+\n+- **Files changed:** `docs/specorator-product/README.md` (new); `docs/steering/README.md`; `AGENTS.md`; `CLAUDE.md`; `specs/version-0-6-plan/workflow-state.md`\n+- **Commit:** *(staged in PR #175; commit SHA recorded after `npm run verify`)*",
      "path": "specs/version-0-6-plan/implementation-log.md",
      "commit_id": "bda2ec6868b42bb46993612097a46b4be1b9f8a8",
      "original_commit_id": "bda2ec6868b42bb46993612097a46b4be1b9f8a8",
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
      "body": "Addressed in `7098011`: both T-V06-001 and T-V06-002 implementation-log entries now record `PR #175 - bda2ec6` instead of the placeholder commit text.\n\nVerification after the fix: `npm run verify:changed` passed locally. The final PR head also had remote Verify / spell check / PR title / gitleaks / GitGuardian checks green after push.",
      "created_at": "2026-05-02T11:08:07Z",
      "updated_at": "2026-05-02T11:08:07Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/175#discussion_r3176538469",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/175",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3176538469"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/175#discussion_r3176538469"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/175"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3176538469/reactions",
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
      "original_start_line": null,
      "start_side": null,
      "line": 24,
      "original_line": 24,
      "side": "RIGHT",
      "in_reply_to_id": 3176535948,
      "author_association": "OWNER",
      "original_position": 24,
      "position": 24,
      "subject_type": "line"
    }
  ]
}
```

</details>
