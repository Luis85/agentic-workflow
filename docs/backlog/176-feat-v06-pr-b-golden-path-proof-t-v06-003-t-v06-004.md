---
number: 176
kind: pull-request
type: pull-request
type_locked: false
title: "feat(v06): PR-B golden-path proof (T-V06-003 + T-V06-004)"
aliases:
  - "feat(v06): PR-B golden-path proof (T-V06-003 + T-V06-004)"
state: open
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/176
author: Luis85
labels:
  - roadmap:golden-path-proof
milestone: null
assignees: []
created_at: 2026-05-02T09:35:25Z
updated_at: 2026-05-05T21:15:40Z
closed_at: null
comments_count: 0
events_count: 2
locked: false
feature_slug: null
stage: null
roadmap_status: planned
draft: true
merged: false
merged_at: null
merge_commit_sha: 2d1294b4fcaa956b543de12c97ce6e31520e9037
base_ref: develop
head_ref: feat/v06-golden-path
review_count: 0
review_comments_count: 0
commit_count: 6
changed_files: 1
additions: 103
deletions: 0
tags:
  - roadmap:golden-path-proof
  - kind/pull-request
  - type/pull-request
  - status/planned
---

# feat(v06): PR-B golden-path proof (T-V06-003 + T-V06-004)

Source: https://github.com/Luis85/agentic-workflow/pull/176

## Body

## Current branch context

- Base retargeted to `develop` on 2026-05-04 after Shape B became the repository default.
- Merged `origin/develop` into head branch `feat/v06-golden-path` and pushed `e726c5e` during this refresh.
- PR remains draft until its scope-specific CLAR and Definition of Done items are complete.

## Refs

- Tracking issue: #91
- Milestone: v0.6
- Tasks: **T-V06-003**, **T-V06-004**
- Plan: [`specs/version-0-6-plan/pr-plan-b-golden-path.md`](https://github.com/Luis85/agentic-workflow/blob/feat/v06-golden-path/specs/version-0-6-plan/pr-plan-b-golden-path.md)

## Scope

Replace desk-only tutorial caveat with verified golden-path demo (contract + executed evidence).

| Task | Owner role | Description |
|---|---|---|
| T-V06-003 | analyst | Define demo subject, expected artifacts, evidence note format, validation scope, success criteria |
| T-V06-004 | qa | Run or deterministically validate the demo; record date/commit/commands/caveats; remove desk caveat |

## ⚠ CLAR resolution required (BLOCKING)

**CLAR-V06-003** — Confirm whether the golden-path demo is fully automated in CI or documented as a maintainer-run release evidence check first. **Resolve in #91 before T-V06-003 begins.**

## Spec references

- [requirements.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/requirements.md) — REQ-V06-002
- [design.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/design.md) — *Golden-path model*
- [spec.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/spec.md) — SPEC-V06-002
- [tasks.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/tasks.md) — T-V06-003, T-V06-004

## Requirements satisfied

- **REQ-V06-002** — Provide live golden-path demo (must)
- **NFR-V06-005** — Public claims backed by repository evidence
- **SPEC-V06-002** — Golden-path proof package

## Test scenario

| ID | Scenario | Expected |
|---|---|---|
| TEST-V06-002 | First-time user follows golden-path docs | Docs point to verified artifacts + evidence from live or deterministic run |

## Layers (per design.md)

| Layer | Output |
|---|---|
| Tutorial | Human walkthrough updated after live execution |
| Example artifacts | Complete `examples/<slug>/` with accepted outputs |
| Deterministic check | Validates state, traceability, links, frontmatter |
| Evidence note | Date, commit, commands, caveats |

## Files of interest

- New `docs/golden-path-contract.md`
- New `examples/<demo-slug>/` (full lifecycle artifacts + `EVIDENCE.md`)
- `scripts/check-*.ts` — new or extended deterministic check
- `tools/automation-registry.yml` — register new check
- Tutorial doc(s) referenced from README

## Definition of Done

- [ ] CLAR-V06-003 resolved on #91
- [ ] T-V06-003 contract doc landed
- [ ] T-V06-004 example folder + `EVIDENCE.md` landed
- [ ] Deterministic check passes against the example
- [ ] Tutorial caveat removed
- [ ] `npm run verify` green
- [ ] PR title matches `feat(v06): ...` (PR-title CI)

## Coordination

- No file overlap with other Wave 1 PRs.
- T-V06-012 (positioning) cites evidence after merge.
- T-V06-014 (release readiness) re-runs the deterministic check.

## Workflow refs

- [AGENTS.md](https://github.com/Luis85/agentic-workflow/blob/develop/AGENTS.md)
- [docs/specorator.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/specorator.md)
- [docs/quality-framework.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/quality-framework.md)
- [docs/verify-gate.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/verify-gate.md)
- [docs/traceability.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/traceability.md)

## Comments
_No comments._

## Issue Events

```json
[
  {
    "id": 25189837449,
    "node_id": "LE_lADOSNUxQM8AAAABBGMP5c8AAAAF3W5qiQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25189837449",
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
    "created_at": "2026-05-05T18:49:20Z",
    "label": {
      "name": "roadmap:golden-path-proof",
      "color": "22d3ee"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/176",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/176/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/176/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/176/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/176",
      "id": 4368568293,
      "node_id": "PR_kwDOSNUxQM7Xn89w",
      "number": 176,
      "title": "feat(v06): PR-B golden-path proof (T-V06-003 + T-V06-004)",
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
          "id": 10872207213,
          "node_id": "LA_kwDOSNUxQM8AAAACiAi3bQ",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:golden-path-proof",
          "name": "roadmap:golden-path-proof",
          "color": "22d3ee",
          "default": false,
          "description": "Verified golden-path demo — example artifacts, deterministic check, dated evidence"
        }
      ],
      "state": "open",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 0,
      "created_at": "2026-05-02T09:35:25Z",
      "updated_at": "2026-05-05T21:15:40Z",
      "closed_at": null,
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": true,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/176",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/176",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/176.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/176.patch",
        "merged_at": null
      },
      "body": "## Current branch context\n\n- Base retargeted to `develop` on 2026-05-04 after Shape B became the repository default.\n- Merged `origin/develop` into head branch `feat/v06-golden-path` and pushed `e726c5e` during this refresh.\n- PR remains draft until its scope-specific CLAR and Definition of Done items are complete.\n\n## Refs\n\n- Tracking issue: #91\n- Milestone: v0.6\n- Tasks: **T-V06-003**, **T-V06-004**\n- Plan: [`specs/version-0-6-plan/pr-plan-b-golden-path.md`](https://github.com/Luis85/agentic-workflow/blob/feat/v06-golden-path/specs/version-0-6-plan/pr-plan-b-golden-path.md)\n\n## Scope\n\nReplace desk-only tutorial caveat with verified golden-path demo (contract + executed evidence).\n\n| Task | Owner role | Description |\n|---|---|---|\n| T-V06-003 | analyst | Define demo subject, expected artifacts, evidence note format, validation scope, success criteria |\n| T-V06-004 | qa | Run or deterministically validate the demo; record date/commit/commands/caveats; remove desk caveat |\n\n## ⚠ CLAR resolution required (BLOCKING)\n\n**CLAR-V06-003** — Confirm whether the golden-path demo is fully automated in CI or documented as a maintainer-run release evidence check first. **Resolve in #91 before T-V06-003 begins.**\n\n## Spec references\n\n- [requirements.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/requirements.md) — REQ-V06-002\n- [design.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/design.md) — *Golden-path model*\n- [spec.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/spec.md) — SPEC-V06-002\n- [tasks.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/tasks.md) — T-V06-003, T-V06-004\n\n## Requirements satisfied\n\n- **REQ-V06-002** — Provide live golden-path demo (must)\n- **NFR-V06-005** — Public claims backed by repository evidence\n- **SPEC-V06-002** — Golden-path proof package\n\n## Test scenario\n\n| ID | Scenario | Expected |\n|---|---|---|\n| TEST-V06-002 | First-time user follows golden-path docs | Docs point to verified artifacts + evidence from live or deterministic run |\n\n## Layers (per design.md)\n\n| Layer | Output |\n|---|---|\n| Tutorial | Human walkthrough updated after live execution |\n| Example artifacts | Complete `examples/<slug>/` with accepted outputs |\n| Deterministic check | Validates state, traceability, links, frontmatter |\n| Evidence note | Date, commit, commands, caveats |\n\n## Files of interest\n\n- New `docs/golden-path-contract.md`\n- New `examples/<demo-slug>/` (full lifecycle artifacts + `EVIDENCE.md`)\n- `scripts/check-*.ts` — new or extended deterministic check\n- `tools/automation-registry.yml` — register new check\n- Tutorial doc(s) referenced from README\n\n## Definition of Done\n\n- [ ] CLAR-V06-003 resolved on #91\n- [ ] T-V06-003 contract doc landed\n- [ ] T-V06-004 example folder + `EVIDENCE.md` landed\n- [ ] Deterministic check passes against the example\n- [ ] Tutorial caveat removed\n- [ ] `npm run verify` green\n- [ ] PR title matches `feat(v06): ...` (PR-title CI)\n\n## Coordination\n\n- No file overlap with other Wave 1 PRs.\n- T-V06-012 (positioning) cites evidence after merge.\n- T-V06-014 (release readiness) re-runs the deterministic check.\n\n## Workflow refs\n\n- [AGENTS.md](https://github.com/Luis85/agentic-workflow/blob/develop/AGENTS.md)\n- [docs/specorator.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/specorator.md)\n- [docs/quality-framework.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/quality-framework.md)\n- [docs/verify-gate.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/verify-gate.md)\n- [docs/traceability.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/traceability.md)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/176/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/176/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25113483017,
    "node_id": "BRCE_lADOSNUxQM8AAAABBGMP5c8AAAAF2OFXCQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25113483017",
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
    "event": "base_ref_changed",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-05-03T22:33:18Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/176",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/176/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/176/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/176/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/176",
      "id": 4368568293,
      "node_id": "PR_kwDOSNUxQM7Xn89w",
      "number": 176,
      "title": "feat(v06): PR-B golden-path proof (T-V06-003 + T-V06-004)",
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
          "id": 10872207213,
          "node_id": "LA_kwDOSNUxQM8AAAACiAi3bQ",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:golden-path-proof",
          "name": "roadmap:golden-path-proof",
          "color": "22d3ee",
          "default": false,
          "description": "Verified golden-path demo — example artifacts, deterministic check, dated evidence"
        }
      ],
      "state": "open",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 0,
      "created_at": "2026-05-02T09:35:25Z",
      "updated_at": "2026-05-05T21:15:40Z",
      "closed_at": null,
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": true,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/176",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/176",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/176.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/176.patch",
        "merged_at": null
      },
      "body": "## Current branch context\n\n- Base retargeted to `develop` on 2026-05-04 after Shape B became the repository default.\n- Merged `origin/develop` into head branch `feat/v06-golden-path` and pushed `e726c5e` during this refresh.\n- PR remains draft until its scope-specific CLAR and Definition of Done items are complete.\n\n## Refs\n\n- Tracking issue: #91\n- Milestone: v0.6\n- Tasks: **T-V06-003**, **T-V06-004**\n- Plan: [`specs/version-0-6-plan/pr-plan-b-golden-path.md`](https://github.com/Luis85/agentic-workflow/blob/feat/v06-golden-path/specs/version-0-6-plan/pr-plan-b-golden-path.md)\n\n## Scope\n\nReplace desk-only tutorial caveat with verified golden-path demo (contract + executed evidence).\n\n| Task | Owner role | Description |\n|---|---|---|\n| T-V06-003 | analyst | Define demo subject, expected artifacts, evidence note format, validation scope, success criteria |\n| T-V06-004 | qa | Run or deterministically validate the demo; record date/commit/commands/caveats; remove desk caveat |\n\n## ⚠ CLAR resolution required (BLOCKING)\n\n**CLAR-V06-003** — Confirm whether the golden-path demo is fully automated in CI or documented as a maintainer-run release evidence check first. **Resolve in #91 before T-V06-003 begins.**\n\n## Spec references\n\n- [requirements.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/requirements.md) — REQ-V06-002\n- [design.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/design.md) — *Golden-path model*\n- [spec.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/spec.md) — SPEC-V06-002\n- [tasks.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/tasks.md) — T-V06-003, T-V06-004\n\n## Requirements satisfied\n\n- **REQ-V06-002** — Provide live golden-path demo (must)\n- **NFR-V06-005** — Public claims backed by repository evidence\n- **SPEC-V06-002** — Golden-path proof package\n\n## Test scenario\n\n| ID | Scenario | Expected |\n|---|---|---|\n| TEST-V06-002 | First-time user follows golden-path docs | Docs point to verified artifacts + evidence from live or deterministic run |\n\n## Layers (per design.md)\n\n| Layer | Output |\n|---|---|\n| Tutorial | Human walkthrough updated after live execution |\n| Example artifacts | Complete `examples/<slug>/` with accepted outputs |\n| Deterministic check | Validates state, traceability, links, frontmatter |\n| Evidence note | Date, commit, commands, caveats |\n\n## Files of interest\n\n- New `docs/golden-path-contract.md`\n- New `examples/<demo-slug>/` (full lifecycle artifacts + `EVIDENCE.md`)\n- `scripts/check-*.ts` — new or extended deterministic check\n- `tools/automation-registry.yml` — register new check\n- Tutorial doc(s) referenced from README\n\n## Definition of Done\n\n- [ ] CLAR-V06-003 resolved on #91\n- [ ] T-V06-003 contract doc landed\n- [ ] T-V06-004 example folder + `EVIDENCE.md` landed\n- [ ] Deterministic check passes against the example\n- [ ] Tutorial caveat removed\n- [ ] `npm run verify` green\n- [ ] PR title matches `feat(v06): ...` (PR-title CI)\n\n## Coordination\n\n- No file overlap with other Wave 1 PRs.\n- T-V06-012 (positioning) cites evidence after merge.\n- T-V06-014 (release readiness) re-runs the deterministic check.\n\n## Workflow refs\n\n- [AGENTS.md](https://github.com/Luis85/agentic-workflow/blob/develop/AGENTS.md)\n- [docs/specorator.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/specorator.md)\n- [docs/quality-framework.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/quality-framework.md)\n- [docs/verify-gate.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/verify-gate.md)\n- [docs/traceability.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/traceability.md)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/176/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/176/timeline",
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
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/176",
    "id": 3617574768,
    "node_id": "PR_kwDOSNUxQM7Xn89w",
    "html_url": "https://github.com/Luis85/agentic-workflow/pull/176",
    "diff_url": "https://github.com/Luis85/agentic-workflow/pull/176.diff",
    "patch_url": "https://github.com/Luis85/agentic-workflow/pull/176.patch",
    "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/176",
    "number": 176,
    "state": "open",
    "locked": false,
    "title": "feat(v06): PR-B golden-path proof (T-V06-003 + T-V06-004)",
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
    "body": "## Current branch context\n\n- Base retargeted to `develop` on 2026-05-04 after Shape B became the repository default.\n- Merged `origin/develop` into head branch `feat/v06-golden-path` and pushed `e726c5e` during this refresh.\n- PR remains draft until its scope-specific CLAR and Definition of Done items are complete.\n\n## Refs\n\n- Tracking issue: #91\n- Milestone: v0.6\n- Tasks: **T-V06-003**, **T-V06-004**\n- Plan: [`specs/version-0-6-plan/pr-plan-b-golden-path.md`](https://github.com/Luis85/agentic-workflow/blob/feat/v06-golden-path/specs/version-0-6-plan/pr-plan-b-golden-path.md)\n\n## Scope\n\nReplace desk-only tutorial caveat with verified golden-path demo (contract + executed evidence).\n\n| Task | Owner role | Description |\n|---|---|---|\n| T-V06-003 | analyst | Define demo subject, expected artifacts, evidence note format, validation scope, success criteria |\n| T-V06-004 | qa | Run or deterministically validate the demo; record date/commit/commands/caveats; remove desk caveat |\n\n## ⚠ CLAR resolution required (BLOCKING)\n\n**CLAR-V06-003** — Confirm whether the golden-path demo is fully automated in CI or documented as a maintainer-run release evidence check first. **Resolve in #91 before T-V06-003 begins.**\n\n## Spec references\n\n- [requirements.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/requirements.md) — REQ-V06-002\n- [design.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/design.md) — *Golden-path model*\n- [spec.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/spec.md) — SPEC-V06-002\n- [tasks.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/tasks.md) — T-V06-003, T-V06-004\n\n## Requirements satisfied\n\n- **REQ-V06-002** — Provide live golden-path demo (must)\n- **NFR-V06-005** — Public claims backed by repository evidence\n- **SPEC-V06-002** — Golden-path proof package\n\n## Test scenario\n\n| ID | Scenario | Expected |\n|---|---|---|\n| TEST-V06-002 | First-time user follows golden-path docs | Docs point to verified artifacts + evidence from live or deterministic run |\n\n## Layers (per design.md)\n\n| Layer | Output |\n|---|---|\n| Tutorial | Human walkthrough updated after live execution |\n| Example artifacts | Complete `examples/<slug>/` with accepted outputs |\n| Deterministic check | Validates state, traceability, links, frontmatter |\n| Evidence note | Date, commit, commands, caveats |\n\n## Files of interest\n\n- New `docs/golden-path-contract.md`\n- New `examples/<demo-slug>/` (full lifecycle artifacts + `EVIDENCE.md`)\n- `scripts/check-*.ts` — new or extended deterministic check\n- `tools/automation-registry.yml` — register new check\n- Tutorial doc(s) referenced from README\n\n## Definition of Done\n\n- [ ] CLAR-V06-003 resolved on #91\n- [ ] T-V06-003 contract doc landed\n- [ ] T-V06-004 example folder + `EVIDENCE.md` landed\n- [ ] Deterministic check passes against the example\n- [ ] Tutorial caveat removed\n- [ ] `npm run verify` green\n- [ ] PR title matches `feat(v06): ...` (PR-title CI)\n\n## Coordination\n\n- No file overlap with other Wave 1 PRs.\n- T-V06-012 (positioning) cites evidence after merge.\n- T-V06-014 (release readiness) re-runs the deterministic check.\n\n## Workflow refs\n\n- [AGENTS.md](https://github.com/Luis85/agentic-workflow/blob/develop/AGENTS.md)\n- [docs/specorator.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/specorator.md)\n- [docs/quality-framework.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/quality-framework.md)\n- [docs/verify-gate.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/verify-gate.md)\n- [docs/traceability.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/traceability.md)",
    "created_at": "2026-05-02T09:35:25Z",
    "updated_at": "2026-05-05T21:15:40Z",
    "closed_at": null,
    "merged_at": null,
    "merge_commit_sha": "2d1294b4fcaa956b543de12c97ce6e31520e9037",
    "assignees": [],
    "requested_reviewers": [],
    "requested_teams": [],
    "labels": [
      {
        "id": 10872207213,
        "node_id": "LA_kwDOSNUxQM8AAAACiAi3bQ",
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:golden-path-proof",
        "name": "roadmap:golden-path-proof",
        "color": "22d3ee",
        "default": false,
        "description": "Verified golden-path demo — example artifacts, deterministic check, dated evidence"
      }
    ],
    "milestone": null,
    "draft": true,
    "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/176/commits",
    "review_comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/176/comments",
    "review_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/176/comments",
    "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/92a62c63040596ec18c273a66471404fdb0e08a6",
    "head": {
      "label": "Luis85:feat/v06-golden-path",
      "ref": "feat/v06-golden-path",
      "sha": "92a62c63040596ec18c273a66471404fdb0e08a6",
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
      "label": "Luis85:develop",
      "ref": "develop",
      "sha": "41c2c5637a780180b8d4d6640f1b3f5b16c7d92c",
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
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/176"
      },
      "html": {
        "href": "https://github.com/Luis85/agentic-workflow/pull/176"
      },
      "issue": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/176"
      },
      "comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/176/comments"
      },
      "review_comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/176/comments"
      },
      "review_comment": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}"
      },
      "commits": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/176/commits"
      },
      "statuses": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/92a62c63040596ec18c273a66471404fdb0e08a6"
      }
    },
    "author_association": "OWNER",
    "auto_merge": null,
    "assignee": null,
    "active_lock_reason": null,
    "commits": 6,
    "changed_files": 1,
    "additions": 103,
    "deletions": 0
  },
  "comments": [],
  "events": [
    {
      "id": 25189837449,
      "node_id": "LE_lADOSNUxQM8AAAABBGMP5c8AAAAF3W5qiQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25189837449",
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
      "created_at": "2026-05-05T18:49:20Z",
      "label": {
        "name": "roadmap:golden-path-proof",
        "color": "22d3ee"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/176",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/176/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/176/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/176/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/176",
        "id": 4368568293,
        "node_id": "PR_kwDOSNUxQM7Xn89w",
        "number": 176,
        "title": "feat(v06): PR-B golden-path proof (T-V06-003 + T-V06-004)",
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
            "id": 10872207213,
            "node_id": "LA_kwDOSNUxQM8AAAACiAi3bQ",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:golden-path-proof",
            "name": "roadmap:golden-path-proof",
            "color": "22d3ee",
            "default": false,
            "description": "Verified golden-path demo — example artifacts, deterministic check, dated evidence"
          }
        ],
        "state": "open",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 0,
        "created_at": "2026-05-02T09:35:25Z",
        "updated_at": "2026-05-05T21:15:40Z",
        "closed_at": null,
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": true,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/176",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/176",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/176.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/176.patch",
          "merged_at": null
        },
        "body": "## Current branch context\n\n- Base retargeted to `develop` on 2026-05-04 after Shape B became the repository default.\n- Merged `origin/develop` into head branch `feat/v06-golden-path` and pushed `e726c5e` during this refresh.\n- PR remains draft until its scope-specific CLAR and Definition of Done items are complete.\n\n## Refs\n\n- Tracking issue: #91\n- Milestone: v0.6\n- Tasks: **T-V06-003**, **T-V06-004**\n- Plan: [`specs/version-0-6-plan/pr-plan-b-golden-path.md`](https://github.com/Luis85/agentic-workflow/blob/feat/v06-golden-path/specs/version-0-6-plan/pr-plan-b-golden-path.md)\n\n## Scope\n\nReplace desk-only tutorial caveat with verified golden-path demo (contract + executed evidence).\n\n| Task | Owner role | Description |\n|---|---|---|\n| T-V06-003 | analyst | Define demo subject, expected artifacts, evidence note format, validation scope, success criteria |\n| T-V06-004 | qa | Run or deterministically validate the demo; record date/commit/commands/caveats; remove desk caveat |\n\n## ⚠ CLAR resolution required (BLOCKING)\n\n**CLAR-V06-003** — Confirm whether the golden-path demo is fully automated in CI or documented as a maintainer-run release evidence check first. **Resolve in #91 before T-V06-003 begins.**\n\n## Spec references\n\n- [requirements.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/requirements.md) — REQ-V06-002\n- [design.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/design.md) — *Golden-path model*\n- [spec.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/spec.md) — SPEC-V06-002\n- [tasks.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/tasks.md) — T-V06-003, T-V06-004\n\n## Requirements satisfied\n\n- **REQ-V06-002** — Provide live golden-path demo (must)\n- **NFR-V06-005** — Public claims backed by repository evidence\n- **SPEC-V06-002** — Golden-path proof package\n\n## Test scenario\n\n| ID | Scenario | Expected |\n|---|---|---|\n| TEST-V06-002 | First-time user follows golden-path docs | Docs point to verified artifacts + evidence from live or deterministic run |\n\n## Layers (per design.md)\n\n| Layer | Output |\n|---|---|\n| Tutorial | Human walkthrough updated after live execution |\n| Example artifacts | Complete `examples/<slug>/` with accepted outputs |\n| Deterministic check | Validates state, traceability, links, frontmatter |\n| Evidence note | Date, commit, commands, caveats |\n\n## Files of interest\n\n- New `docs/golden-path-contract.md`\n- New `examples/<demo-slug>/` (full lifecycle artifacts + `EVIDENCE.md`)\n- `scripts/check-*.ts` — new or extended deterministic check\n- `tools/automation-registry.yml` — register new check\n- Tutorial doc(s) referenced from README\n\n## Definition of Done\n\n- [ ] CLAR-V06-003 resolved on #91\n- [ ] T-V06-003 contract doc landed\n- [ ] T-V06-004 example folder + `EVIDENCE.md` landed\n- [ ] Deterministic check passes against the example\n- [ ] Tutorial caveat removed\n- [ ] `npm run verify` green\n- [ ] PR title matches `feat(v06): ...` (PR-title CI)\n\n## Coordination\n\n- No file overlap with other Wave 1 PRs.\n- T-V06-012 (positioning) cites evidence after merge.\n- T-V06-014 (release readiness) re-runs the deterministic check.\n\n## Workflow refs\n\n- [AGENTS.md](https://github.com/Luis85/agentic-workflow/blob/develop/AGENTS.md)\n- [docs/specorator.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/specorator.md)\n- [docs/quality-framework.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/quality-framework.md)\n- [docs/verify-gate.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/verify-gate.md)\n- [docs/traceability.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/traceability.md)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/176/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/176/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25113483017,
      "node_id": "BRCE_lADOSNUxQM8AAAABBGMP5c8AAAAF2OFXCQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25113483017",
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
      "event": "base_ref_changed",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-05-03T22:33:18Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/176",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/176/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/176/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/176/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/176",
        "id": 4368568293,
        "node_id": "PR_kwDOSNUxQM7Xn89w",
        "number": 176,
        "title": "feat(v06): PR-B golden-path proof (T-V06-003 + T-V06-004)",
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
            "id": 10872207213,
            "node_id": "LA_kwDOSNUxQM8AAAACiAi3bQ",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:golden-path-proof",
            "name": "roadmap:golden-path-proof",
            "color": "22d3ee",
            "default": false,
            "description": "Verified golden-path demo — example artifacts, deterministic check, dated evidence"
          }
        ],
        "state": "open",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 0,
        "created_at": "2026-05-02T09:35:25Z",
        "updated_at": "2026-05-05T21:15:40Z",
        "closed_at": null,
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": true,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/176",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/176",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/176.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/176.patch",
          "merged_at": null
        },
        "body": "## Current branch context\n\n- Base retargeted to `develop` on 2026-05-04 after Shape B became the repository default.\n- Merged `origin/develop` into head branch `feat/v06-golden-path` and pushed `e726c5e` during this refresh.\n- PR remains draft until its scope-specific CLAR and Definition of Done items are complete.\n\n## Refs\n\n- Tracking issue: #91\n- Milestone: v0.6\n- Tasks: **T-V06-003**, **T-V06-004**\n- Plan: [`specs/version-0-6-plan/pr-plan-b-golden-path.md`](https://github.com/Luis85/agentic-workflow/blob/feat/v06-golden-path/specs/version-0-6-plan/pr-plan-b-golden-path.md)\n\n## Scope\n\nReplace desk-only tutorial caveat with verified golden-path demo (contract + executed evidence).\n\n| Task | Owner role | Description |\n|---|---|---|\n| T-V06-003 | analyst | Define demo subject, expected artifacts, evidence note format, validation scope, success criteria |\n| T-V06-004 | qa | Run or deterministically validate the demo; record date/commit/commands/caveats; remove desk caveat |\n\n## ⚠ CLAR resolution required (BLOCKING)\n\n**CLAR-V06-003** — Confirm whether the golden-path demo is fully automated in CI or documented as a maintainer-run release evidence check first. **Resolve in #91 before T-V06-003 begins.**\n\n## Spec references\n\n- [requirements.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/requirements.md) — REQ-V06-002\n- [design.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/design.md) — *Golden-path model*\n- [spec.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/spec.md) — SPEC-V06-002\n- [tasks.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/tasks.md) — T-V06-003, T-V06-004\n\n## Requirements satisfied\n\n- **REQ-V06-002** — Provide live golden-path demo (must)\n- **NFR-V06-005** — Public claims backed by repository evidence\n- **SPEC-V06-002** — Golden-path proof package\n\n## Test scenario\n\n| ID | Scenario | Expected |\n|---|---|---|\n| TEST-V06-002 | First-time user follows golden-path docs | Docs point to verified artifacts + evidence from live or deterministic run |\n\n## Layers (per design.md)\n\n| Layer | Output |\n|---|---|\n| Tutorial | Human walkthrough updated after live execution |\n| Example artifacts | Complete `examples/<slug>/` with accepted outputs |\n| Deterministic check | Validates state, traceability, links, frontmatter |\n| Evidence note | Date, commit, commands, caveats |\n\n## Files of interest\n\n- New `docs/golden-path-contract.md`\n- New `examples/<demo-slug>/` (full lifecycle artifacts + `EVIDENCE.md`)\n- `scripts/check-*.ts` — new or extended deterministic check\n- `tools/automation-registry.yml` — register new check\n- Tutorial doc(s) referenced from README\n\n## Definition of Done\n\n- [ ] CLAR-V06-003 resolved on #91\n- [ ] T-V06-003 contract doc landed\n- [ ] T-V06-004 example folder + `EVIDENCE.md` landed\n- [ ] Deterministic check passes against the example\n- [ ] Tutorial caveat removed\n- [ ] `npm run verify` green\n- [ ] PR title matches `feat(v06): ...` (PR-title CI)\n\n## Coordination\n\n- No file overlap with other Wave 1 PRs.\n- T-V06-012 (positioning) cites evidence after merge.\n- T-V06-014 (release readiness) re-runs the deterministic check.\n\n## Workflow refs\n\n- [AGENTS.md](https://github.com/Luis85/agentic-workflow/blob/develop/AGENTS.md)\n- [docs/specorator.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/specorator.md)\n- [docs/quality-framework.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/quality-framework.md)\n- [docs/verify-gate.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/verify-gate.md)\n- [docs/traceability.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/traceability.md)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/176/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/176/timeline",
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
