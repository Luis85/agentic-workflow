---
number: 180
kind: pull-request
type: pull-request
type_locked: false
title: "feat(v06): PR-F adoption profiles (T-V06-011)"
aliases:
  - "feat(v06): PR-F adoption profiles (T-V06-011)"
state: open
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/180
author: Luis85
labels:
  - roadmap:standalone-positioning
milestone: null
assignees: []
created_at: 2026-05-02T09:40:07Z
updated_at: 2026-05-05T21:15:39Z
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
merge_commit_sha: 733e11b542b1e358e064a9e9bb984ab1479fd5ca
base_ref: develop
head_ref: feat/v06-adoption-profiles
review_count: 0
review_comments_count: 0
commit_count: 6
changed_files: 1
additions: 87
deletions: 0
tags:
  - roadmap:standalone-positioning
  - kind/pull-request
  - type/pull-request
  - status/planned
---

# feat(v06): PR-F adoption profiles (T-V06-011)

Source: https://github.com/Luis85/agentic-workflow/pull/180

## Body

## Current branch context

- Base retargeted to `develop` on 2026-05-04 after Shape B became the repository default.
- Merged `origin/develop` into head branch `feat/v06-adoption-profiles` and pushed `8d3ac77` during this refresh.
- PR remains draft until its scope-specific CLAR and Definition of Done items are complete.

## Refs

- Tracking issue: #91
- Milestone: v0.6
- Tasks: **T-V06-011**
- Plan: [`specs/version-0-6-plan/pr-plan-f-adoption-profiles.md`](https://github.com/Luis85/agentic-workflow/blob/feat/v06-adoption-profiles/specs/version-0-6-plan/pr-plan-f-adoption-profiles.md)

## Scope

Map common users to the smallest useful Specorator surface. Profiles = short maps to existing surfaces, no duplicate manuals.

| Task | Owner role | Description |
|---|---|---|
| T-V06-011 | pm | Five persona profiles linking to existing docs |

## Spec references

- [requirements.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/requirements.md) — REQ-V06-009
- [design.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/design.md) — *Adoption profile model*
- [spec.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/spec.md) — SPEC-V06-006
- [tasks.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/tasks.md) — T-V06-011

## Requirements satisfied

- **REQ-V06-009** — Add adoption profiles (should)
- **NFR-V06-001** — First-run adoption legible without reading the whole repo
- **SPEC-V06-006** — Adoption profiles

## Test scenario

| ID | Scenario | Expected |
|---|---|---|
| TEST-V06-009 | Solo builder or enterprise evaluator chooses a profile | Profile routes to a minimal, concrete starting path |

## Profiles (per design.md)

| Profile | Minimal path |
|---|---|
| Solo builder | README, tutorial, `orchestrate`, local verify, one feature |
| Product team | Discovery, requirements, design, roadmap, review gates |
| Agency / client delivery | Sales, project manager track, lifecycle, QA review, release notes |
| Enterprise governance | Quality metrics, agentic security, hooks, ADRs, CI, release workflow |
| Brownfield migration | Project scaffolding, stock-taking, discovery, first tracer-bullet feature |

## Files of interest

- New `docs/adoption-profiles/README.md` (folder entry_point)
- New `docs/adoption-profiles/{solo-builder,product-team,agency-delivery,enterprise-governance,brownfield-migration}.md`
- `README.md` — add adoption-profiles link near *How to work here*
- `sites/index.html` — defer to PR-H

## Definition of Done

- [ ] All 5 profiles landed
- [ ] Each profile links to existing surfaces; no duplicated content
- [ ] Folder README includes `entry_point: true` frontmatter
- [ ] Root README links the index
- [ ] `npm run verify` green
- [ ] PR title matches `feat(v06): ...`

## CLAR resolution

None required.

## Coordination

- No file overlap with other Wave 1 PRs.
- T-V06-012 (positioning) links these profiles from public surfaces after merge.

## Workflow refs

- [AGENTS.md](https://github.com/Luis85/agentic-workflow/blob/develop/AGENTS.md)
- [docs/specorator.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/specorator.md)
- [docs/discovery-track.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/discovery-track.md)
- [docs/sales-cycle.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/sales-cycle.md)
- [docs/project-track.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/project-track.md)
- [docs/portfolio-track.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/portfolio-track.md)
- [docs/project-scaffolding-track.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/project-scaffolding-track.md)
- [docs/stock-taking-track.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/stock-taking-track.md)

## Comments
_No comments._

## Issue Events

```json
[
  {
    "id": 25189841457,
    "node_id": "LE_lADOSNUxQM8AAAABBGMvac8AAAAF3W56MQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25189841457",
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
    "created_at": "2026-05-05T18:49:27Z",
    "label": {
      "name": "roadmap:standalone-positioning",
      "color": "22d3ee"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/180",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/180/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/180/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/180/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/180",
      "id": 4368576361,
      "node_id": "PR_kwDOSNUxQM7Xn-Z0",
      "number": 180,
      "title": "feat(v06): PR-F adoption profiles (T-V06-011)",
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
          "id": 10872206730,
          "node_id": "LA_kwDOSNUxQM8AAAACiAi1ig",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:standalone-positioning",
          "name": "roadmap:standalone-positioning",
          "color": "22d3ee",
          "default": false,
          "description": "Position Specorator as Obsidian-independent — adoption profiles, persona docs, README"
        }
      ],
      "state": "open",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 0,
      "created_at": "2026-05-02T09:40:07Z",
      "updated_at": "2026-05-05T21:15:39Z",
      "closed_at": null,
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": true,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/180",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/180",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/180.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/180.patch",
        "merged_at": null
      },
      "body": "## Current branch context\n\n- Base retargeted to `develop` on 2026-05-04 after Shape B became the repository default.\n- Merged `origin/develop` into head branch `feat/v06-adoption-profiles` and pushed `8d3ac77` during this refresh.\n- PR remains draft until its scope-specific CLAR and Definition of Done items are complete.\n\n## Refs\n\n- Tracking issue: #91\n- Milestone: v0.6\n- Tasks: **T-V06-011**\n- Plan: [`specs/version-0-6-plan/pr-plan-f-adoption-profiles.md`](https://github.com/Luis85/agentic-workflow/blob/feat/v06-adoption-profiles/specs/version-0-6-plan/pr-plan-f-adoption-profiles.md)\n\n## Scope\n\nMap common users to the smallest useful Specorator surface. Profiles = short maps to existing surfaces, no duplicate manuals.\n\n| Task | Owner role | Description |\n|---|---|---|\n| T-V06-011 | pm | Five persona profiles linking to existing docs |\n\n## Spec references\n\n- [requirements.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/requirements.md) — REQ-V06-009\n- [design.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/design.md) — *Adoption profile model*\n- [spec.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/spec.md) — SPEC-V06-006\n- [tasks.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/tasks.md) — T-V06-011\n\n## Requirements satisfied\n\n- **REQ-V06-009** — Add adoption profiles (should)\n- **NFR-V06-001** — First-run adoption legible without reading the whole repo\n- **SPEC-V06-006** — Adoption profiles\n\n## Test scenario\n\n| ID | Scenario | Expected |\n|---|---|---|\n| TEST-V06-009 | Solo builder or enterprise evaluator chooses a profile | Profile routes to a minimal, concrete starting path |\n\n## Profiles (per design.md)\n\n| Profile | Minimal path |\n|---|---|\n| Solo builder | README, tutorial, `orchestrate`, local verify, one feature |\n| Product team | Discovery, requirements, design, roadmap, review gates |\n| Agency / client delivery | Sales, project manager track, lifecycle, QA review, release notes |\n| Enterprise governance | Quality metrics, agentic security, hooks, ADRs, CI, release workflow |\n| Brownfield migration | Project scaffolding, stock-taking, discovery, first tracer-bullet feature |\n\n## Files of interest\n\n- New `docs/adoption-profiles/README.md` (folder entry_point)\n- New `docs/adoption-profiles/{solo-builder,product-team,agency-delivery,enterprise-governance,brownfield-migration}.md`\n- `README.md` — add adoption-profiles link near *How to work here*\n- `sites/index.html` — defer to PR-H\n\n## Definition of Done\n\n- [ ] All 5 profiles landed\n- [ ] Each profile links to existing surfaces; no duplicated content\n- [ ] Folder README includes `entry_point: true` frontmatter\n- [ ] Root README links the index\n- [ ] `npm run verify` green\n- [ ] PR title matches `feat(v06): ...`\n\n## CLAR resolution\n\nNone required.\n\n## Coordination\n\n- No file overlap with other Wave 1 PRs.\n- T-V06-012 (positioning) links these profiles from public surfaces after merge.\n\n## Workflow refs\n\n- [AGENTS.md](https://github.com/Luis85/agentic-workflow/blob/develop/AGENTS.md)\n- [docs/specorator.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/specorator.md)\n- [docs/discovery-track.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/discovery-track.md)\n- [docs/sales-cycle.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/sales-cycle.md)\n- [docs/project-track.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/project-track.md)\n- [docs/portfolio-track.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/portfolio-track.md)\n- [docs/project-scaffolding-track.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/project-scaffolding-track.md)\n- [docs/stock-taking-track.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/stock-taking-track.md)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/180/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/180/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25113481883,
    "node_id": "BRCE_lADOSNUxQM8AAAABBGMvac8AAAAF2OFSmw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25113481883",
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
    "created_at": "2026-05-03T22:33:12Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/180",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/180/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/180/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/180/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/180",
      "id": 4368576361,
      "node_id": "PR_kwDOSNUxQM7Xn-Z0",
      "number": 180,
      "title": "feat(v06): PR-F adoption profiles (T-V06-011)",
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
          "id": 10872206730,
          "node_id": "LA_kwDOSNUxQM8AAAACiAi1ig",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:standalone-positioning",
          "name": "roadmap:standalone-positioning",
          "color": "22d3ee",
          "default": false,
          "description": "Position Specorator as Obsidian-independent — adoption profiles, persona docs, README"
        }
      ],
      "state": "open",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 0,
      "created_at": "2026-05-02T09:40:07Z",
      "updated_at": "2026-05-05T21:15:39Z",
      "closed_at": null,
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": true,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/180",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/180",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/180.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/180.patch",
        "merged_at": null
      },
      "body": "## Current branch context\n\n- Base retargeted to `develop` on 2026-05-04 after Shape B became the repository default.\n- Merged `origin/develop` into head branch `feat/v06-adoption-profiles` and pushed `8d3ac77` during this refresh.\n- PR remains draft until its scope-specific CLAR and Definition of Done items are complete.\n\n## Refs\n\n- Tracking issue: #91\n- Milestone: v0.6\n- Tasks: **T-V06-011**\n- Plan: [`specs/version-0-6-plan/pr-plan-f-adoption-profiles.md`](https://github.com/Luis85/agentic-workflow/blob/feat/v06-adoption-profiles/specs/version-0-6-plan/pr-plan-f-adoption-profiles.md)\n\n## Scope\n\nMap common users to the smallest useful Specorator surface. Profiles = short maps to existing surfaces, no duplicate manuals.\n\n| Task | Owner role | Description |\n|---|---|---|\n| T-V06-011 | pm | Five persona profiles linking to existing docs |\n\n## Spec references\n\n- [requirements.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/requirements.md) — REQ-V06-009\n- [design.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/design.md) — *Adoption profile model*\n- [spec.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/spec.md) — SPEC-V06-006\n- [tasks.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/tasks.md) — T-V06-011\n\n## Requirements satisfied\n\n- **REQ-V06-009** — Add adoption profiles (should)\n- **NFR-V06-001** — First-run adoption legible without reading the whole repo\n- **SPEC-V06-006** — Adoption profiles\n\n## Test scenario\n\n| ID | Scenario | Expected |\n|---|---|---|\n| TEST-V06-009 | Solo builder or enterprise evaluator chooses a profile | Profile routes to a minimal, concrete starting path |\n\n## Profiles (per design.md)\n\n| Profile | Minimal path |\n|---|---|\n| Solo builder | README, tutorial, `orchestrate`, local verify, one feature |\n| Product team | Discovery, requirements, design, roadmap, review gates |\n| Agency / client delivery | Sales, project manager track, lifecycle, QA review, release notes |\n| Enterprise governance | Quality metrics, agentic security, hooks, ADRs, CI, release workflow |\n| Brownfield migration | Project scaffolding, stock-taking, discovery, first tracer-bullet feature |\n\n## Files of interest\n\n- New `docs/adoption-profiles/README.md` (folder entry_point)\n- New `docs/adoption-profiles/{solo-builder,product-team,agency-delivery,enterprise-governance,brownfield-migration}.md`\n- `README.md` — add adoption-profiles link near *How to work here*\n- `sites/index.html` — defer to PR-H\n\n## Definition of Done\n\n- [ ] All 5 profiles landed\n- [ ] Each profile links to existing surfaces; no duplicated content\n- [ ] Folder README includes `entry_point: true` frontmatter\n- [ ] Root README links the index\n- [ ] `npm run verify` green\n- [ ] PR title matches `feat(v06): ...`\n\n## CLAR resolution\n\nNone required.\n\n## Coordination\n\n- No file overlap with other Wave 1 PRs.\n- T-V06-012 (positioning) links these profiles from public surfaces after merge.\n\n## Workflow refs\n\n- [AGENTS.md](https://github.com/Luis85/agentic-workflow/blob/develop/AGENTS.md)\n- [docs/specorator.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/specorator.md)\n- [docs/discovery-track.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/discovery-track.md)\n- [docs/sales-cycle.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/sales-cycle.md)\n- [docs/project-track.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/project-track.md)\n- [docs/portfolio-track.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/portfolio-track.md)\n- [docs/project-scaffolding-track.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/project-scaffolding-track.md)\n- [docs/stock-taking-track.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/stock-taking-track.md)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/180/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/180/timeline",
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
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/180",
    "id": 3617580660,
    "node_id": "PR_kwDOSNUxQM7Xn-Z0",
    "html_url": "https://github.com/Luis85/agentic-workflow/pull/180",
    "diff_url": "https://github.com/Luis85/agentic-workflow/pull/180.diff",
    "patch_url": "https://github.com/Luis85/agentic-workflow/pull/180.patch",
    "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/180",
    "number": 180,
    "state": "open",
    "locked": false,
    "title": "feat(v06): PR-F adoption profiles (T-V06-011)",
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
    "body": "## Current branch context\n\n- Base retargeted to `develop` on 2026-05-04 after Shape B became the repository default.\n- Merged `origin/develop` into head branch `feat/v06-adoption-profiles` and pushed `8d3ac77` during this refresh.\n- PR remains draft until its scope-specific CLAR and Definition of Done items are complete.\n\n## Refs\n\n- Tracking issue: #91\n- Milestone: v0.6\n- Tasks: **T-V06-011**\n- Plan: [`specs/version-0-6-plan/pr-plan-f-adoption-profiles.md`](https://github.com/Luis85/agentic-workflow/blob/feat/v06-adoption-profiles/specs/version-0-6-plan/pr-plan-f-adoption-profiles.md)\n\n## Scope\n\nMap common users to the smallest useful Specorator surface. Profiles = short maps to existing surfaces, no duplicate manuals.\n\n| Task | Owner role | Description |\n|---|---|---|\n| T-V06-011 | pm | Five persona profiles linking to existing docs |\n\n## Spec references\n\n- [requirements.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/requirements.md) — REQ-V06-009\n- [design.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/design.md) — *Adoption profile model*\n- [spec.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/spec.md) — SPEC-V06-006\n- [tasks.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/tasks.md) — T-V06-011\n\n## Requirements satisfied\n\n- **REQ-V06-009** — Add adoption profiles (should)\n- **NFR-V06-001** — First-run adoption legible without reading the whole repo\n- **SPEC-V06-006** — Adoption profiles\n\n## Test scenario\n\n| ID | Scenario | Expected |\n|---|---|---|\n| TEST-V06-009 | Solo builder or enterprise evaluator chooses a profile | Profile routes to a minimal, concrete starting path |\n\n## Profiles (per design.md)\n\n| Profile | Minimal path |\n|---|---|\n| Solo builder | README, tutorial, `orchestrate`, local verify, one feature |\n| Product team | Discovery, requirements, design, roadmap, review gates |\n| Agency / client delivery | Sales, project manager track, lifecycle, QA review, release notes |\n| Enterprise governance | Quality metrics, agentic security, hooks, ADRs, CI, release workflow |\n| Brownfield migration | Project scaffolding, stock-taking, discovery, first tracer-bullet feature |\n\n## Files of interest\n\n- New `docs/adoption-profiles/README.md` (folder entry_point)\n- New `docs/adoption-profiles/{solo-builder,product-team,agency-delivery,enterprise-governance,brownfield-migration}.md`\n- `README.md` — add adoption-profiles link near *How to work here*\n- `sites/index.html` — defer to PR-H\n\n## Definition of Done\n\n- [ ] All 5 profiles landed\n- [ ] Each profile links to existing surfaces; no duplicated content\n- [ ] Folder README includes `entry_point: true` frontmatter\n- [ ] Root README links the index\n- [ ] `npm run verify` green\n- [ ] PR title matches `feat(v06): ...`\n\n## CLAR resolution\n\nNone required.\n\n## Coordination\n\n- No file overlap with other Wave 1 PRs.\n- T-V06-012 (positioning) links these profiles from public surfaces after merge.\n\n## Workflow refs\n\n- [AGENTS.md](https://github.com/Luis85/agentic-workflow/blob/develop/AGENTS.md)\n- [docs/specorator.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/specorator.md)\n- [docs/discovery-track.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/discovery-track.md)\n- [docs/sales-cycle.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/sales-cycle.md)\n- [docs/project-track.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/project-track.md)\n- [docs/portfolio-track.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/portfolio-track.md)\n- [docs/project-scaffolding-track.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/project-scaffolding-track.md)\n- [docs/stock-taking-track.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/stock-taking-track.md)",
    "created_at": "2026-05-02T09:40:07Z",
    "updated_at": "2026-05-05T21:15:39Z",
    "closed_at": null,
    "merged_at": null,
    "merge_commit_sha": "733e11b542b1e358e064a9e9bb984ab1479fd5ca",
    "assignees": [],
    "requested_reviewers": [],
    "requested_teams": [],
    "labels": [
      {
        "id": 10872206730,
        "node_id": "LA_kwDOSNUxQM8AAAACiAi1ig",
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:standalone-positioning",
        "name": "roadmap:standalone-positioning",
        "color": "22d3ee",
        "default": false,
        "description": "Position Specorator as Obsidian-independent — adoption profiles, persona docs, README"
      }
    ],
    "milestone": null,
    "draft": true,
    "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/180/commits",
    "review_comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/180/comments",
    "review_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/180/comments",
    "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/9cd81b88f4f680b289b69edd6630791908908a56",
    "head": {
      "label": "Luis85:feat/v06-adoption-profiles",
      "ref": "feat/v06-adoption-profiles",
      "sha": "9cd81b88f4f680b289b69edd6630791908908a56",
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
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/180"
      },
      "html": {
        "href": "https://github.com/Luis85/agentic-workflow/pull/180"
      },
      "issue": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/180"
      },
      "comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/180/comments"
      },
      "review_comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/180/comments"
      },
      "review_comment": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}"
      },
      "commits": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/180/commits"
      },
      "statuses": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/9cd81b88f4f680b289b69edd6630791908908a56"
      }
    },
    "author_association": "OWNER",
    "auto_merge": null,
    "assignee": null,
    "active_lock_reason": null,
    "commits": 6,
    "changed_files": 1,
    "additions": 87,
    "deletions": 0
  },
  "comments": [],
  "events": [
    {
      "id": 25189841457,
      "node_id": "LE_lADOSNUxQM8AAAABBGMvac8AAAAF3W56MQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25189841457",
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
      "created_at": "2026-05-05T18:49:27Z",
      "label": {
        "name": "roadmap:standalone-positioning",
        "color": "22d3ee"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/180",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/180/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/180/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/180/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/180",
        "id": 4368576361,
        "node_id": "PR_kwDOSNUxQM7Xn-Z0",
        "number": 180,
        "title": "feat(v06): PR-F adoption profiles (T-V06-011)",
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
            "id": 10872206730,
            "node_id": "LA_kwDOSNUxQM8AAAACiAi1ig",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:standalone-positioning",
            "name": "roadmap:standalone-positioning",
            "color": "22d3ee",
            "default": false,
            "description": "Position Specorator as Obsidian-independent — adoption profiles, persona docs, README"
          }
        ],
        "state": "open",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 0,
        "created_at": "2026-05-02T09:40:07Z",
        "updated_at": "2026-05-05T21:15:39Z",
        "closed_at": null,
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": true,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/180",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/180",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/180.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/180.patch",
          "merged_at": null
        },
        "body": "## Current branch context\n\n- Base retargeted to `develop` on 2026-05-04 after Shape B became the repository default.\n- Merged `origin/develop` into head branch `feat/v06-adoption-profiles` and pushed `8d3ac77` during this refresh.\n- PR remains draft until its scope-specific CLAR and Definition of Done items are complete.\n\n## Refs\n\n- Tracking issue: #91\n- Milestone: v0.6\n- Tasks: **T-V06-011**\n- Plan: [`specs/version-0-6-plan/pr-plan-f-adoption-profiles.md`](https://github.com/Luis85/agentic-workflow/blob/feat/v06-adoption-profiles/specs/version-0-6-plan/pr-plan-f-adoption-profiles.md)\n\n## Scope\n\nMap common users to the smallest useful Specorator surface. Profiles = short maps to existing surfaces, no duplicate manuals.\n\n| Task | Owner role | Description |\n|---|---|---|\n| T-V06-011 | pm | Five persona profiles linking to existing docs |\n\n## Spec references\n\n- [requirements.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/requirements.md) — REQ-V06-009\n- [design.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/design.md) — *Adoption profile model*\n- [spec.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/spec.md) — SPEC-V06-006\n- [tasks.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/tasks.md) — T-V06-011\n\n## Requirements satisfied\n\n- **REQ-V06-009** — Add adoption profiles (should)\n- **NFR-V06-001** — First-run adoption legible without reading the whole repo\n- **SPEC-V06-006** — Adoption profiles\n\n## Test scenario\n\n| ID | Scenario | Expected |\n|---|---|---|\n| TEST-V06-009 | Solo builder or enterprise evaluator chooses a profile | Profile routes to a minimal, concrete starting path |\n\n## Profiles (per design.md)\n\n| Profile | Minimal path |\n|---|---|\n| Solo builder | README, tutorial, `orchestrate`, local verify, one feature |\n| Product team | Discovery, requirements, design, roadmap, review gates |\n| Agency / client delivery | Sales, project manager track, lifecycle, QA review, release notes |\n| Enterprise governance | Quality metrics, agentic security, hooks, ADRs, CI, release workflow |\n| Brownfield migration | Project scaffolding, stock-taking, discovery, first tracer-bullet feature |\n\n## Files of interest\n\n- New `docs/adoption-profiles/README.md` (folder entry_point)\n- New `docs/adoption-profiles/{solo-builder,product-team,agency-delivery,enterprise-governance,brownfield-migration}.md`\n- `README.md` — add adoption-profiles link near *How to work here*\n- `sites/index.html` — defer to PR-H\n\n## Definition of Done\n\n- [ ] All 5 profiles landed\n- [ ] Each profile links to existing surfaces; no duplicated content\n- [ ] Folder README includes `entry_point: true` frontmatter\n- [ ] Root README links the index\n- [ ] `npm run verify` green\n- [ ] PR title matches `feat(v06): ...`\n\n## CLAR resolution\n\nNone required.\n\n## Coordination\n\n- No file overlap with other Wave 1 PRs.\n- T-V06-012 (positioning) links these profiles from public surfaces after merge.\n\n## Workflow refs\n\n- [AGENTS.md](https://github.com/Luis85/agentic-workflow/blob/develop/AGENTS.md)\n- [docs/specorator.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/specorator.md)\n- [docs/discovery-track.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/discovery-track.md)\n- [docs/sales-cycle.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/sales-cycle.md)\n- [docs/project-track.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/project-track.md)\n- [docs/portfolio-track.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/portfolio-track.md)\n- [docs/project-scaffolding-track.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/project-scaffolding-track.md)\n- [docs/stock-taking-track.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/stock-taking-track.md)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/180/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/180/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25113481883,
      "node_id": "BRCE_lADOSNUxQM8AAAABBGMvac8AAAAF2OFSmw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25113481883",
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
      "created_at": "2026-05-03T22:33:12Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/180",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/180/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/180/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/180/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/180",
        "id": 4368576361,
        "node_id": "PR_kwDOSNUxQM7Xn-Z0",
        "number": 180,
        "title": "feat(v06): PR-F adoption profiles (T-V06-011)",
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
            "id": 10872206730,
            "node_id": "LA_kwDOSNUxQM8AAAACiAi1ig",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:standalone-positioning",
            "name": "roadmap:standalone-positioning",
            "color": "22d3ee",
            "default": false,
            "description": "Position Specorator as Obsidian-independent — adoption profiles, persona docs, README"
          }
        ],
        "state": "open",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 0,
        "created_at": "2026-05-02T09:40:07Z",
        "updated_at": "2026-05-05T21:15:39Z",
        "closed_at": null,
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": true,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/180",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/180",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/180.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/180.patch",
          "merged_at": null
        },
        "body": "## Current branch context\n\n- Base retargeted to `develop` on 2026-05-04 after Shape B became the repository default.\n- Merged `origin/develop` into head branch `feat/v06-adoption-profiles` and pushed `8d3ac77` during this refresh.\n- PR remains draft until its scope-specific CLAR and Definition of Done items are complete.\n\n## Refs\n\n- Tracking issue: #91\n- Milestone: v0.6\n- Tasks: **T-V06-011**\n- Plan: [`specs/version-0-6-plan/pr-plan-f-adoption-profiles.md`](https://github.com/Luis85/agentic-workflow/blob/feat/v06-adoption-profiles/specs/version-0-6-plan/pr-plan-f-adoption-profiles.md)\n\n## Scope\n\nMap common users to the smallest useful Specorator surface. Profiles = short maps to existing surfaces, no duplicate manuals.\n\n| Task | Owner role | Description |\n|---|---|---|\n| T-V06-011 | pm | Five persona profiles linking to existing docs |\n\n## Spec references\n\n- [requirements.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/requirements.md) — REQ-V06-009\n- [design.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/design.md) — *Adoption profile model*\n- [spec.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/spec.md) — SPEC-V06-006\n- [tasks.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/tasks.md) — T-V06-011\n\n## Requirements satisfied\n\n- **REQ-V06-009** — Add adoption profiles (should)\n- **NFR-V06-001** — First-run adoption legible without reading the whole repo\n- **SPEC-V06-006** — Adoption profiles\n\n## Test scenario\n\n| ID | Scenario | Expected |\n|---|---|---|\n| TEST-V06-009 | Solo builder or enterprise evaluator chooses a profile | Profile routes to a minimal, concrete starting path |\n\n## Profiles (per design.md)\n\n| Profile | Minimal path |\n|---|---|\n| Solo builder | README, tutorial, `orchestrate`, local verify, one feature |\n| Product team | Discovery, requirements, design, roadmap, review gates |\n| Agency / client delivery | Sales, project manager track, lifecycle, QA review, release notes |\n| Enterprise governance | Quality metrics, agentic security, hooks, ADRs, CI, release workflow |\n| Brownfield migration | Project scaffolding, stock-taking, discovery, first tracer-bullet feature |\n\n## Files of interest\n\n- New `docs/adoption-profiles/README.md` (folder entry_point)\n- New `docs/adoption-profiles/{solo-builder,product-team,agency-delivery,enterprise-governance,brownfield-migration}.md`\n- `README.md` — add adoption-profiles link near *How to work here*\n- `sites/index.html` — defer to PR-H\n\n## Definition of Done\n\n- [ ] All 5 profiles landed\n- [ ] Each profile links to existing surfaces; no duplicated content\n- [ ] Folder README includes `entry_point: true` frontmatter\n- [ ] Root README links the index\n- [ ] `npm run verify` green\n- [ ] PR title matches `feat(v06): ...`\n\n## CLAR resolution\n\nNone required.\n\n## Coordination\n\n- No file overlap with other Wave 1 PRs.\n- T-V06-012 (positioning) links these profiles from public surfaces after merge.\n\n## Workflow refs\n\n- [AGENTS.md](https://github.com/Luis85/agentic-workflow/blob/develop/AGENTS.md)\n- [docs/specorator.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/specorator.md)\n- [docs/discovery-track.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/discovery-track.md)\n- [docs/sales-cycle.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/sales-cycle.md)\n- [docs/project-track.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/project-track.md)\n- [docs/portfolio-track.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/portfolio-track.md)\n- [docs/project-scaffolding-track.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/project-scaffolding-track.md)\n- [docs/stock-taking-track.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/stock-taking-track.md)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/180/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/180/timeline",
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
