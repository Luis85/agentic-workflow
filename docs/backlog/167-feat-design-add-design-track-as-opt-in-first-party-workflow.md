---
number: 167
kind: pull-request
type: pull-request
type_locked: false
title: "feat(design): add Design Track as opt-in first-party workflow"
aliases:
  - "feat(design): add Design Track as opt-in first-party workflow"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/167
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-01T19:32:52Z
updated_at: 2026-05-01T20:15:15Z
closed_at: 2026-05-01T20:15:14Z
comments_count: 6
events_count: 20
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-01T20:15:14Z
merge_commit_sha: f6d566e0c0541c0f7450ee1be335eb7bdac6ac52
base_ref: main
head_ref: design-system/phase-4-design-track
review_count: 15
review_comments_count: 17
commit_count: 6
changed_files: 19
additions: 1114
deletions: 4
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

# feat(design): add Design Track as opt-in first-party workflow

Source: https://github.com/Luis85/agentic-workflow/pull/167

## Body

## Summary

Adds the **Design Track** as a first-party opt-in workflow at the same level as Discovery, Quality, and Roadmap — the creation-side complement to the brand-reviewer enforcement gate that landed in Phase 3.

Phase 4 of the Specorator Design System integration. See [ADR-0019](docs/adr/0019-add-design-track.md).

## What ships

**New**

- `docs/adr/0019-add-design-track.md` — rationale, options, consequences
- `docs/design-track.md` — full methodology (Frame → Sketch → Mock → Handoff)
- `.claude/agents/design-lead.md` — new orchestrating agent; mandatory `specorator-design` read
- `templates/design-brief-template.md` — Phase 1 gate artifact
- `templates/design-sketch-template.md` — Phase 2 gate artifact
- `templates/design-handoff-template.md` — Phase 4 gate artifact
- `templates/design-state-template.md` — state machine file

**Modified**

- `.claude/agents/ux-designer.md` — Design Track context (brand-aware Frame/Sketch consultation)
- `.claude/agents/ui-designer.md` — Design Track context (token-only, no hex literals)
- `docs/specorator.md` — TOC, workflow diagram, optional tracks prose, Stage 4 skills list, agent table, slash command map, new §13 Design Track, renumber §13→§14
- `docs/adr/README.md` — regenerated ADR index with row 0019

## Phase sequence

| Phase | Owner | Consulted | Gate artifact |
|---|---|---|---|
| Frame | design-lead | product-strategist, ux-designer | `design-brief.md` |
| Sketch | design-lead | ux-designer | `sketch.md` |
| Mock | design-lead | ui-designer, brand-reviewer (opt.) | token decisions; optional `mock.html` |
| Handoff | design-lead | ui-designer | `design-handoff.md` |

## What this PR does NOT do

- Does not create a `designs/` directory — created on first track invocation.
- Does not replace Stage 4 (`/spec:design`) — Design Track is for *surfaces*; Stage 4 is for *features*.
- Does not make `mock.html` mandatory.
- Slash commands `/design:*` are documented in `docs/specorator.md` map; command files are not added in this PR.

## Acceptance

- [x] ADR-0019 present and follows template
- [x] `docs/design-track.md` defines all four phases with quality gates
- [x] `design-lead.md` lists `specorator-design` as mandatory read
- [x] `ux-designer.md` + `ui-designer.md` carry Design Track brand-dependency note
- [x] Four templates present under `templates/`
- [x] `/design:*` rows present in slash command map
- [x] §13 added; old §13 renumbered to §14
- [x] ADR index carries row 0019 (Proposed) — regenerated via `npm run fix:adr-index`
- [x] `npm run verify` passes locally

## Test plan

- [ ] Reviewer confirms ADR-0019 status reads `Proposed`
- [ ] Reviewer scans `docs/specorator.md` for §13 placement and §14 anchor consistency
- [ ] CI verify gate green
- [ ] Brand-reviewer (if it runs against this diff) flags no token literals

## References

- ADR-0016 — `specorator-design` skill as canonical brand source
- ADR-0018 — `sites` consumes design-system tokens
- ADR-0019 — this PR's rationale
- `docs/integration-plan-design-system.md` — Phase 4 sketch
- `docs/discovery-track.md` — structural model

🤖 Generated with [Claude Code](https://claude.com/claude-code)

## Comments

### Comment 4361248170

- Author: Luis85
- Created: 2026-05-01T19:38:14Z
- Updated: 2026-05-01T19:38:14Z
- URL: https://github.com/Luis85/agentic-workflow/pull/167#issuecomment-4361248170

@codex review

### Comment 4361271767

- Author: Luis85
- Created: 2026-05-01T19:43:49Z
- Updated: 2026-05-01T19:43:49Z
- URL: https://github.com/Luis85/agentic-workflow/pull/167#issuecomment-4361271767

@codex review

### Comment 4361298578

- Author: Luis85
- Created: 2026-05-01T19:50:03Z
- Updated: 2026-05-01T19:50:03Z
- URL: https://github.com/Luis85/agentic-workflow/pull/167#issuecomment-4361298578

@codex review

### Comment 4361334195

- Author: Luis85
- Created: 2026-05-01T19:58:11Z
- Updated: 2026-05-01T19:58:11Z
- URL: https://github.com/Luis85/agentic-workflow/pull/167#issuecomment-4361334195

@codex review

### Comment 4361392921

- Author: Luis85
- Created: 2026-05-01T20:08:11Z
- Updated: 2026-05-01T20:08:11Z
- URL: https://github.com/Luis85/agentic-workflow/pull/167#issuecomment-4361392921

@codex review

### Comment 4361406076

- Author: chatgpt-codex-connector[bot]
- Created: 2026-05-01T20:11:23Z
- Updated: 2026-05-01T20:11:23Z
- URL: https://github.com/Luis85/agentic-workflow/pull/167#issuecomment-4361406076

Codex Review: Didn't find any major issues. Nice work!

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

## Issue Events

```json
[
  {
    "id": 25081641756,
    "node_id": "HRDE_lADOSNUxQM8AAAABBEBYC88AAAAF1vt7HA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25081641756",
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
    "created_at": "2026-05-01T20:15:15Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/167",
      "id": 4366293003,
      "node_id": "PR_kwDOSNUxQM7Xg2oM",
      "number": 167,
      "title": "feat(design): add Design Track as opt-in first-party workflow",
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
      "comments": 6,
      "created_at": "2026-05-01T19:32:52Z",
      "updated_at": "2026-05-01T20:15:15Z",
      "closed_at": "2026-05-01T20:15:14Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/167",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/167",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/167.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/167.patch",
        "merged_at": "2026-05-01T20:15:14Z"
      },
      "body": "## Summary\n\nAdds the **Design Track** as a first-party opt-in workflow at the same level as Discovery, Quality, and Roadmap — the creation-side complement to the brand-reviewer enforcement gate that landed in Phase 3.\n\nPhase 4 of the Specorator Design System integration. See [ADR-0019](docs/adr/0019-add-design-track.md).\n\n## What ships\n\n**New**\n\n- `docs/adr/0019-add-design-track.md` — rationale, options, consequences\n- `docs/design-track.md` — full methodology (Frame → Sketch → Mock → Handoff)\n- `.claude/agents/design-lead.md` — new orchestrating agent; mandatory `specorator-design` read\n- `templates/design-brief-template.md` — Phase 1 gate artifact\n- `templates/design-sketch-template.md` — Phase 2 gate artifact\n- `templates/design-handoff-template.md` — Phase 4 gate artifact\n- `templates/design-state-template.md` — state machine file\n\n**Modified**\n\n- `.claude/agents/ux-designer.md` — Design Track context (brand-aware Frame/Sketch consultation)\n- `.claude/agents/ui-designer.md` — Design Track context (token-only, no hex literals)\n- `docs/specorator.md` — TOC, workflow diagram, optional tracks prose, Stage 4 skills list, agent table, slash command map, new §13 Design Track, renumber §13→§14\n- `docs/adr/README.md` — regenerated ADR index with row 0019\n\n## Phase sequence\n\n| Phase | Owner | Consulted | Gate artifact |\n|---|---|---|---|\n| Frame | design-lead | product-strategist, ux-designer | `design-brief.md` |\n| Sketch | design-lead | ux-designer | `sketch.md` |\n| Mock | design-lead | ui-designer, brand-reviewer (opt.) | token decisions; optional `mock.html` |\n| Handoff | design-lead | ui-designer | `design-handoff.md` |\n\n## What this PR does NOT do\n\n- Does not create a `designs/` directory — created on first track invocation.\n- Does not replace Stage 4 (`/spec:design`) — Design Track is for *surfaces*; Stage 4 is for *features*.\n- Does not make `mock.html` mandatory.\n- Slash commands `/design:*` are documented in `docs/specorator.md` map; command files are not added in this PR.\n\n## Acceptance\n\n- [x] ADR-0019 present and follows template\n- [x] `docs/design-track.md` defines all four phases with quality gates\n- [x] `design-lead.md` lists `specorator-design` as mandatory read\n- [x] `ux-designer.md` + `ui-designer.md` carry Design Track brand-dependency note\n- [x] Four templates present under `templates/`\n- [x] `/design:*` rows present in slash command map\n- [x] §13 added; old §13 renumbered to §14\n- [x] ADR index carries row 0019 (Proposed) — regenerated via `npm run fix:adr-index`\n- [x] `npm run verify` passes locally\n\n## Test plan\n\n- [ ] Reviewer confirms ADR-0019 status reads `Proposed`\n- [ ] Reviewer scans `docs/specorator.md` for §13 placement and §14 anchor consistency\n- [ ] CI verify gate green\n- [ ] Brand-reviewer (if it runs against this diff) flags no token literals\n\n## References\n\n- ADR-0016 — `specorator-design` skill as canonical brand source\n- ADR-0018 — `sites` consumes design-system tokens\n- ADR-0019 — this PR's rationale\n- `docs/integration-plan-design-system.md` — Phase 4 sketch\n- `docs/discovery-track.md` — structural model\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25081641230,
    "node_id": "CE_lADOSNUxQM8AAAABBEBYC88AAAAF1vt5Dg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25081641230",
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
    "created_at": "2026-05-01T20:15:14Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/167",
      "id": 4366293003,
      "node_id": "PR_kwDOSNUxQM7Xg2oM",
      "number": 167,
      "title": "feat(design): add Design Track as opt-in first-party workflow",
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
      "comments": 6,
      "created_at": "2026-05-01T19:32:52Z",
      "updated_at": "2026-05-01T20:15:15Z",
      "closed_at": "2026-05-01T20:15:14Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/167",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/167",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/167.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/167.patch",
        "merged_at": "2026-05-01T20:15:14Z"
      },
      "body": "## Summary\n\nAdds the **Design Track** as a first-party opt-in workflow at the same level as Discovery, Quality, and Roadmap — the creation-side complement to the brand-reviewer enforcement gate that landed in Phase 3.\n\nPhase 4 of the Specorator Design System integration. See [ADR-0019](docs/adr/0019-add-design-track.md).\n\n## What ships\n\n**New**\n\n- `docs/adr/0019-add-design-track.md` — rationale, options, consequences\n- `docs/design-track.md` — full methodology (Frame → Sketch → Mock → Handoff)\n- `.claude/agents/design-lead.md` — new orchestrating agent; mandatory `specorator-design` read\n- `templates/design-brief-template.md` — Phase 1 gate artifact\n- `templates/design-sketch-template.md` — Phase 2 gate artifact\n- `templates/design-handoff-template.md` — Phase 4 gate artifact\n- `templates/design-state-template.md` — state machine file\n\n**Modified**\n\n- `.claude/agents/ux-designer.md` — Design Track context (brand-aware Frame/Sketch consultation)\n- `.claude/agents/ui-designer.md` — Design Track context (token-only, no hex literals)\n- `docs/specorator.md` — TOC, workflow diagram, optional tracks prose, Stage 4 skills list, agent table, slash command map, new §13 Design Track, renumber §13→§14\n- `docs/adr/README.md` — regenerated ADR index with row 0019\n\n## Phase sequence\n\n| Phase | Owner | Consulted | Gate artifact |\n|---|---|---|---|\n| Frame | design-lead | product-strategist, ux-designer | `design-brief.md` |\n| Sketch | design-lead | ux-designer | `sketch.md` |\n| Mock | design-lead | ui-designer, brand-reviewer (opt.) | token decisions; optional `mock.html` |\n| Handoff | design-lead | ui-designer | `design-handoff.md` |\n\n## What this PR does NOT do\n\n- Does not create a `designs/` directory — created on first track invocation.\n- Does not replace Stage 4 (`/spec:design`) — Design Track is for *surfaces*; Stage 4 is for *features*.\n- Does not make `mock.html` mandatory.\n- Slash commands `/design:*` are documented in `docs/specorator.md` map; command files are not added in this PR.\n\n## Acceptance\n\n- [x] ADR-0019 present and follows template\n- [x] `docs/design-track.md` defines all four phases with quality gates\n- [x] `design-lead.md` lists `specorator-design` as mandatory read\n- [x] `ux-designer.md` + `ui-designer.md` carry Design Track brand-dependency note\n- [x] Four templates present under `templates/`\n- [x] `/design:*` rows present in slash command map\n- [x] §13 added; old §13 renumbered to §14\n- [x] ADR index carries row 0019 (Proposed) — regenerated via `npm run fix:adr-index`\n- [x] `npm run verify` passes locally\n\n## Test plan\n\n- [ ] Reviewer confirms ADR-0019 status reads `Proposed`\n- [ ] Reviewer scans `docs/specorator.md` for §13 placement and §14 anchor consistency\n- [ ] CI verify gate green\n- [ ] Brand-reviewer (if it runs against this diff) flags no token literals\n\n## References\n\n- ADR-0016 — `specorator-design` skill as canonical brand source\n- ADR-0018 — `sites` consumes design-system tokens\n- ADR-0019 — this PR's rationale\n- `docs/integration-plan-design-system.md` — Phase 4 sketch\n- `docs/discovery-track.md` — structural model\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25081641198,
    "node_id": "ME_lADOSNUxQM8AAAABBEBYC88AAAAF1vt47g",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25081641198",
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
    "commit_id": "f6d566e0c0541c0f7450ee1be335eb7bdac6ac52",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/f6d566e0c0541c0f7450ee1be335eb7bdac6ac52",
    "created_at": "2026-05-01T20:15:14Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/167",
      "id": 4366293003,
      "node_id": "PR_kwDOSNUxQM7Xg2oM",
      "number": 167,
      "title": "feat(design): add Design Track as opt-in first-party workflow",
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
      "comments": 6,
      "created_at": "2026-05-01T19:32:52Z",
      "updated_at": "2026-05-01T20:15:15Z",
      "closed_at": "2026-05-01T20:15:14Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/167",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/167",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/167.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/167.patch",
        "merged_at": "2026-05-01T20:15:14Z"
      },
      "body": "## Summary\n\nAdds the **Design Track** as a first-party opt-in workflow at the same level as Discovery, Quality, and Roadmap — the creation-side complement to the brand-reviewer enforcement gate that landed in Phase 3.\n\nPhase 4 of the Specorator Design System integration. See [ADR-0019](docs/adr/0019-add-design-track.md).\n\n## What ships\n\n**New**\n\n- `docs/adr/0019-add-design-track.md` — rationale, options, consequences\n- `docs/design-track.md` — full methodology (Frame → Sketch → Mock → Handoff)\n- `.claude/agents/design-lead.md` — new orchestrating agent; mandatory `specorator-design` read\n- `templates/design-brief-template.md` — Phase 1 gate artifact\n- `templates/design-sketch-template.md` — Phase 2 gate artifact\n- `templates/design-handoff-template.md` — Phase 4 gate artifact\n- `templates/design-state-template.md` — state machine file\n\n**Modified**\n\n- `.claude/agents/ux-designer.md` — Design Track context (brand-aware Frame/Sketch consultation)\n- `.claude/agents/ui-designer.md` — Design Track context (token-only, no hex literals)\n- `docs/specorator.md` — TOC, workflow diagram, optional tracks prose, Stage 4 skills list, agent table, slash command map, new §13 Design Track, renumber §13→§14\n- `docs/adr/README.md` — regenerated ADR index with row 0019\n\n## Phase sequence\n\n| Phase | Owner | Consulted | Gate artifact |\n|---|---|---|---|\n| Frame | design-lead | product-strategist, ux-designer | `design-brief.md` |\n| Sketch | design-lead | ux-designer | `sketch.md` |\n| Mock | design-lead | ui-designer, brand-reviewer (opt.) | token decisions; optional `mock.html` |\n| Handoff | design-lead | ui-designer | `design-handoff.md` |\n\n## What this PR does NOT do\n\n- Does not create a `designs/` directory — created on first track invocation.\n- Does not replace Stage 4 (`/spec:design`) — Design Track is for *surfaces*; Stage 4 is for *features*.\n- Does not make `mock.html` mandatory.\n- Slash commands `/design:*` are documented in `docs/specorator.md` map; command files are not added in this PR.\n\n## Acceptance\n\n- [x] ADR-0019 present and follows template\n- [x] `docs/design-track.md` defines all four phases with quality gates\n- [x] `design-lead.md` lists `specorator-design` as mandatory read\n- [x] `ux-designer.md` + `ui-designer.md` carry Design Track brand-dependency note\n- [x] Four templates present under `templates/`\n- [x] `/design:*` rows present in slash command map\n- [x] §13 added; old §13 renumbered to §14\n- [x] ADR index carries row 0019 (Proposed) — regenerated via `npm run fix:adr-index`\n- [x] `npm run verify` passes locally\n\n## Test plan\n\n- [ ] Reviewer confirms ADR-0019 status reads `Proposed`\n- [ ] Reviewer scans `docs/specorator.md` for §13 placement and §14 anchor consistency\n- [ ] CI verify gate green\n- [ ] Brand-reviewer (if it runs against this diff) flags no token literals\n\n## References\n\n- ADR-0016 — `specorator-design` skill as canonical brand source\n- ADR-0018 — `sites` consumes design-system tokens\n- ADR-0019 — this PR's rationale\n- `docs/integration-plan-design-system.md` — Phase 4 sketch\n- `docs/discovery-track.md` — structural model\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25081558547,
    "node_id": "SE_lADOSNUxQM8AAAABBEBYC88AAAAF1vo2Ew",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25081558547",
    "actor": {
      "login": "codex",
      "id": 267193182,
      "node_id": "U_kgDOD-0LXg",
      "avatar_url": "https://avatars.githubusercontent.com/u/267193182?v=4",
      "gravatar_id": "",
      "url": "https://api.github.com/users/codex",
      "html_url": "https://github.com/codex",
      "followers_url": "https://api.github.com/users/codex/followers",
      "following_url": "https://api.github.com/users/codex/following{/other_user}",
      "gists_url": "https://api.github.com/users/codex/gists{/gist_id}",
      "starred_url": "https://api.github.com/users/codex/starred{/owner}{/repo}",
      "subscriptions_url": "https://api.github.com/users/codex/subscriptions",
      "organizations_url": "https://api.github.com/users/codex/orgs",
      "repos_url": "https://api.github.com/users/codex/repos",
      "events_url": "https://api.github.com/users/codex/events{/privacy}",
      "received_events_url": "https://api.github.com/users/codex/received_events",
      "type": "User",
      "user_view_type": "public",
      "site_admin": false
    },
    "event": "subscribed",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-05-01T20:11:24Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/167",
      "id": 4366293003,
      "node_id": "PR_kwDOSNUxQM7Xg2oM",
      "number": 167,
      "title": "feat(design): add Design Track as opt-in first-party workflow",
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
      "comments": 6,
      "created_at": "2026-05-01T19:32:52Z",
      "updated_at": "2026-05-01T20:15:15Z",
      "closed_at": "2026-05-01T20:15:14Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/167",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/167",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/167.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/167.patch",
        "merged_at": "2026-05-01T20:15:14Z"
      },
      "body": "## Summary\n\nAdds the **Design Track** as a first-party opt-in workflow at the same level as Discovery, Quality, and Roadmap — the creation-side complement to the brand-reviewer enforcement gate that landed in Phase 3.\n\nPhase 4 of the Specorator Design System integration. See [ADR-0019](docs/adr/0019-add-design-track.md).\n\n## What ships\n\n**New**\n\n- `docs/adr/0019-add-design-track.md` — rationale, options, consequences\n- `docs/design-track.md` — full methodology (Frame → Sketch → Mock → Handoff)\n- `.claude/agents/design-lead.md` — new orchestrating agent; mandatory `specorator-design` read\n- `templates/design-brief-template.md` — Phase 1 gate artifact\n- `templates/design-sketch-template.md` — Phase 2 gate artifact\n- `templates/design-handoff-template.md` — Phase 4 gate artifact\n- `templates/design-state-template.md` — state machine file\n\n**Modified**\n\n- `.claude/agents/ux-designer.md` — Design Track context (brand-aware Frame/Sketch consultation)\n- `.claude/agents/ui-designer.md` — Design Track context (token-only, no hex literals)\n- `docs/specorator.md` — TOC, workflow diagram, optional tracks prose, Stage 4 skills list, agent table, slash command map, new §13 Design Track, renumber §13→§14\n- `docs/adr/README.md` — regenerated ADR index with row 0019\n\n## Phase sequence\n\n| Phase | Owner | Consulted | Gate artifact |\n|---|---|---|---|\n| Frame | design-lead | product-strategist, ux-designer | `design-brief.md` |\n| Sketch | design-lead | ux-designer | `sketch.md` |\n| Mock | design-lead | ui-designer, brand-reviewer (opt.) | token decisions; optional `mock.html` |\n| Handoff | design-lead | ui-designer | `design-handoff.md` |\n\n## What this PR does NOT do\n\n- Does not create a `designs/` directory — created on first track invocation.\n- Does not replace Stage 4 (`/spec:design`) — Design Track is for *surfaces*; Stage 4 is for *features*.\n- Does not make `mock.html` mandatory.\n- Slash commands `/design:*` are documented in `docs/specorator.md` map; command files are not added in this PR.\n\n## Acceptance\n\n- [x] ADR-0019 present and follows template\n- [x] `docs/design-track.md` defines all four phases with quality gates\n- [x] `design-lead.md` lists `specorator-design` as mandatory read\n- [x] `ux-designer.md` + `ui-designer.md` carry Design Track brand-dependency note\n- [x] Four templates present under `templates/`\n- [x] `/design:*` rows present in slash command map\n- [x] §13 added; old §13 renumbered to §14\n- [x] ADR index carries row 0019 (Proposed) — regenerated via `npm run fix:adr-index`\n- [x] `npm run verify` passes locally\n\n## Test plan\n\n- [ ] Reviewer confirms ADR-0019 status reads `Proposed`\n- [ ] Reviewer scans `docs/specorator.md` for §13 placement and §14 anchor consistency\n- [ ] CI verify gate green\n- [ ] Brand-reviewer (if it runs against this diff) flags no token literals\n\n## References\n\n- ADR-0016 — `specorator-design` skill as canonical brand source\n- ADR-0018 — `sites` consumes design-system tokens\n- ADR-0019 — this PR's rationale\n- `docs/integration-plan-design-system.md` — Phase 4 sketch\n- `docs/discovery-track.md` — structural model\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25081558523,
    "node_id": "MEE_lADOSNUxQM8AAAABBEBYC88AAAAF1vo1-w",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25081558523",
    "actor": {
      "login": "codex",
      "id": 267193182,
      "node_id": "U_kgDOD-0LXg",
      "avatar_url": "https://avatars.githubusercontent.com/u/267193182?v=4",
      "gravatar_id": "",
      "url": "https://api.github.com/users/codex",
      "html_url": "https://github.com/codex",
      "followers_url": "https://api.github.com/users/codex/followers",
      "following_url": "https://api.github.com/users/codex/following{/other_user}",
      "gists_url": "https://api.github.com/users/codex/gists{/gist_id}",
      "starred_url": "https://api.github.com/users/codex/starred{/owner}{/repo}",
      "subscriptions_url": "https://api.github.com/users/codex/subscriptions",
      "organizations_url": "https://api.github.com/users/codex/orgs",
      "repos_url": "https://api.github.com/users/codex/repos",
      "events_url": "https://api.github.com/users/codex/events{/privacy}",
      "received_events_url": "https://api.github.com/users/codex/received_events",
      "type": "User",
      "user_view_type": "public",
      "site_admin": false
    },
    "event": "mentioned",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-05-01T20:11:24Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/167",
      "id": 4366293003,
      "node_id": "PR_kwDOSNUxQM7Xg2oM",
      "number": 167,
      "title": "feat(design): add Design Track as opt-in first-party workflow",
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
      "comments": 6,
      "created_at": "2026-05-01T19:32:52Z",
      "updated_at": "2026-05-01T20:15:15Z",
      "closed_at": "2026-05-01T20:15:14Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/167",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/167",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/167.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/167.patch",
        "merged_at": "2026-05-01T20:15:14Z"
      },
      "body": "## Summary\n\nAdds the **Design Track** as a first-party opt-in workflow at the same level as Discovery, Quality, and Roadmap — the creation-side complement to the brand-reviewer enforcement gate that landed in Phase 3.\n\nPhase 4 of the Specorator Design System integration. See [ADR-0019](docs/adr/0019-add-design-track.md).\n\n## What ships\n\n**New**\n\n- `docs/adr/0019-add-design-track.md` — rationale, options, consequences\n- `docs/design-track.md` — full methodology (Frame → Sketch → Mock → Handoff)\n- `.claude/agents/design-lead.md` — new orchestrating agent; mandatory `specorator-design` read\n- `templates/design-brief-template.md` — Phase 1 gate artifact\n- `templates/design-sketch-template.md` — Phase 2 gate artifact\n- `templates/design-handoff-template.md` — Phase 4 gate artifact\n- `templates/design-state-template.md` — state machine file\n\n**Modified**\n\n- `.claude/agents/ux-designer.md` — Design Track context (brand-aware Frame/Sketch consultation)\n- `.claude/agents/ui-designer.md` — Design Track context (token-only, no hex literals)\n- `docs/specorator.md` — TOC, workflow diagram, optional tracks prose, Stage 4 skills list, agent table, slash command map, new §13 Design Track, renumber §13→§14\n- `docs/adr/README.md` — regenerated ADR index with row 0019\n\n## Phase sequence\n\n| Phase | Owner | Consulted | Gate artifact |\n|---|---|---|---|\n| Frame | design-lead | product-strategist, ux-designer | `design-brief.md` |\n| Sketch | design-lead | ux-designer | `sketch.md` |\n| Mock | design-lead | ui-designer, brand-reviewer (opt.) | token decisions; optional `mock.html` |\n| Handoff | design-lead | ui-designer | `design-handoff.md` |\n\n## What this PR does NOT do\n\n- Does not create a `designs/` directory — created on first track invocation.\n- Does not replace Stage 4 (`/spec:design`) — Design Track is for *surfaces*; Stage 4 is for *features*.\n- Does not make `mock.html` mandatory.\n- Slash commands `/design:*` are documented in `docs/specorator.md` map; command files are not added in this PR.\n\n## Acceptance\n\n- [x] ADR-0019 present and follows template\n- [x] `docs/design-track.md` defines all four phases with quality gates\n- [x] `design-lead.md` lists `specorator-design` as mandatory read\n- [x] `ux-designer.md` + `ui-designer.md` carry Design Track brand-dependency note\n- [x] Four templates present under `templates/`\n- [x] `/design:*` rows present in slash command map\n- [x] §13 added; old §13 renumbered to §14\n- [x] ADR index carries row 0019 (Proposed) — regenerated via `npm run fix:adr-index`\n- [x] `npm run verify` passes locally\n\n## Test plan\n\n- [ ] Reviewer confirms ADR-0019 status reads `Proposed`\n- [ ] Reviewer scans `docs/specorator.md` for §13 placement and §14 anchor consistency\n- [ ] CI verify gate green\n- [ ] Brand-reviewer (if it runs against this diff) flags no token literals\n\n## References\n\n- ADR-0016 — `specorator-design` skill as canonical brand source\n- ADR-0018 — `sites` consumes design-system tokens\n- ADR-0019 — this PR's rationale\n- `docs/integration-plan-design-system.md` — Phase 4 sketch\n- `docs/discovery-track.md` — structural model\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25081479583,
    "node_id": "SE_lADOSNUxQM8AAAABBEBYC88AAAAF1vkBnw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25081479583",
    "actor": {
      "login": "codex",
      "id": 267193182,
      "node_id": "U_kgDOD-0LXg",
      "avatar_url": "https://avatars.githubusercontent.com/u/267193182?v=4",
      "gravatar_id": "",
      "url": "https://api.github.com/users/codex",
      "html_url": "https://github.com/codex",
      "followers_url": "https://api.github.com/users/codex/followers",
      "following_url": "https://api.github.com/users/codex/following{/other_user}",
      "gists_url": "https://api.github.com/users/codex/gists{/gist_id}",
      "starred_url": "https://api.github.com/users/codex/starred{/owner}{/repo}",
      "subscriptions_url": "https://api.github.com/users/codex/subscriptions",
      "organizations_url": "https://api.github.com/users/codex/orgs",
      "repos_url": "https://api.github.com/users/codex/repos",
      "events_url": "https://api.github.com/users/codex/events{/privacy}",
      "received_events_url": "https://api.github.com/users/codex/received_events",
      "type": "User",
      "user_view_type": "public",
      "site_admin": false
    },
    "event": "subscribed",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-05-01T20:08:12Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/167",
      "id": 4366293003,
      "node_id": "PR_kwDOSNUxQM7Xg2oM",
      "number": 167,
      "title": "feat(design): add Design Track as opt-in first-party workflow",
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
      "comments": 6,
      "created_at": "2026-05-01T19:32:52Z",
      "updated_at": "2026-05-01T20:15:15Z",
      "closed_at": "2026-05-01T20:15:14Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/167",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/167",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/167.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/167.patch",
        "merged_at": "2026-05-01T20:15:14Z"
      },
      "body": "## Summary\n\nAdds the **Design Track** as a first-party opt-in workflow at the same level as Discovery, Quality, and Roadmap — the creation-side complement to the brand-reviewer enforcement gate that landed in Phase 3.\n\nPhase 4 of the Specorator Design System integration. See [ADR-0019](docs/adr/0019-add-design-track.md).\n\n## What ships\n\n**New**\n\n- `docs/adr/0019-add-design-track.md` — rationale, options, consequences\n- `docs/design-track.md` — full methodology (Frame → Sketch → Mock → Handoff)\n- `.claude/agents/design-lead.md` — new orchestrating agent; mandatory `specorator-design` read\n- `templates/design-brief-template.md` — Phase 1 gate artifact\n- `templates/design-sketch-template.md` — Phase 2 gate artifact\n- `templates/design-handoff-template.md` — Phase 4 gate artifact\n- `templates/design-state-template.md` — state machine file\n\n**Modified**\n\n- `.claude/agents/ux-designer.md` — Design Track context (brand-aware Frame/Sketch consultation)\n- `.claude/agents/ui-designer.md` — Design Track context (token-only, no hex literals)\n- `docs/specorator.md` — TOC, workflow diagram, optional tracks prose, Stage 4 skills list, agent table, slash command map, new §13 Design Track, renumber §13→§14\n- `docs/adr/README.md` — regenerated ADR index with row 0019\n\n## Phase sequence\n\n| Phase | Owner | Consulted | Gate artifact |\n|---|---|---|---|\n| Frame | design-lead | product-strategist, ux-designer | `design-brief.md` |\n| Sketch | design-lead | ux-designer | `sketch.md` |\n| Mock | design-lead | ui-designer, brand-reviewer (opt.) | token decisions; optional `mock.html` |\n| Handoff | design-lead | ui-designer | `design-handoff.md` |\n\n## What this PR does NOT do\n\n- Does not create a `designs/` directory — created on first track invocation.\n- Does not replace Stage 4 (`/spec:design`) — Design Track is for *surfaces*; Stage 4 is for *features*.\n- Does not make `mock.html` mandatory.\n- Slash commands `/design:*` are documented in `docs/specorator.md` map; command files are not added in this PR.\n\n## Acceptance\n\n- [x] ADR-0019 present and follows template\n- [x] `docs/design-track.md` defines all four phases with quality gates\n- [x] `design-lead.md` lists `specorator-design` as mandatory read\n- [x] `ux-designer.md` + `ui-designer.md` carry Design Track brand-dependency note\n- [x] Four templates present under `templates/`\n- [x] `/design:*` rows present in slash command map\n- [x] §13 added; old §13 renumbered to §14\n- [x] ADR index carries row 0019 (Proposed) — regenerated via `npm run fix:adr-index`\n- [x] `npm run verify` passes locally\n\n## Test plan\n\n- [ ] Reviewer confirms ADR-0019 status reads `Proposed`\n- [ ] Reviewer scans `docs/specorator.md` for §13 placement and §14 anchor consistency\n- [ ] CI verify gate green\n- [ ] Brand-reviewer (if it runs against this diff) flags no token literals\n\n## References\n\n- ADR-0016 — `specorator-design` skill as canonical brand source\n- ADR-0018 — `sites` consumes design-system tokens\n- ADR-0019 — this PR's rationale\n- `docs/integration-plan-design-system.md` — Phase 4 sketch\n- `docs/discovery-track.md` — structural model\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25081479564,
    "node_id": "MEE_lADOSNUxQM8AAAABBEBYC88AAAAF1vkBjA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25081479564",
    "actor": {
      "login": "codex",
      "id": 267193182,
      "node_id": "U_kgDOD-0LXg",
      "avatar_url": "https://avatars.githubusercontent.com/u/267193182?v=4",
      "gravatar_id": "",
      "url": "https://api.github.com/users/codex",
      "html_url": "https://github.com/codex",
      "followers_url": "https://api.github.com/users/codex/followers",
      "following_url": "https://api.github.com/users/codex/following{/other_user}",
      "gists_url": "https://api.github.com/users/codex/gists{/gist_id}",
      "starred_url": "https://api.github.com/users/codex/starred{/owner}{/repo}",
      "subscriptions_url": "https://api.github.com/users/codex/subscriptions",
      "organizations_url": "https://api.github.com/users/codex/orgs",
      "repos_url": "https://api.github.com/users/codex/repos",
      "events_url": "https://api.github.com/users/codex/events{/privacy}",
      "received_events_url": "https://api.github.com/users/codex/received_events",
      "type": "User",
      "user_view_type": "public",
      "site_admin": false
    },
    "event": "mentioned",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-05-01T20:08:12Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/167",
      "id": 4366293003,
      "node_id": "PR_kwDOSNUxQM7Xg2oM",
      "number": 167,
      "title": "feat(design): add Design Track as opt-in first-party workflow",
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
      "comments": 6,
      "created_at": "2026-05-01T19:32:52Z",
      "updated_at": "2026-05-01T20:15:15Z",
      "closed_at": "2026-05-01T20:15:14Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/167",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/167",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/167.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/167.patch",
        "merged_at": "2026-05-01T20:15:14Z"
      },
      "body": "## Summary\n\nAdds the **Design Track** as a first-party opt-in workflow at the same level as Discovery, Quality, and Roadmap — the creation-side complement to the brand-reviewer enforcement gate that landed in Phase 3.\n\nPhase 4 of the Specorator Design System integration. See [ADR-0019](docs/adr/0019-add-design-track.md).\n\n## What ships\n\n**New**\n\n- `docs/adr/0019-add-design-track.md` — rationale, options, consequences\n- `docs/design-track.md` — full methodology (Frame → Sketch → Mock → Handoff)\n- `.claude/agents/design-lead.md` — new orchestrating agent; mandatory `specorator-design` read\n- `templates/design-brief-template.md` — Phase 1 gate artifact\n- `templates/design-sketch-template.md` — Phase 2 gate artifact\n- `templates/design-handoff-template.md` — Phase 4 gate artifact\n- `templates/design-state-template.md` — state machine file\n\n**Modified**\n\n- `.claude/agents/ux-designer.md` — Design Track context (brand-aware Frame/Sketch consultation)\n- `.claude/agents/ui-designer.md` — Design Track context (token-only, no hex literals)\n- `docs/specorator.md` — TOC, workflow diagram, optional tracks prose, Stage 4 skills list, agent table, slash command map, new §13 Design Track, renumber §13→§14\n- `docs/adr/README.md` — regenerated ADR index with row 0019\n\n## Phase sequence\n\n| Phase | Owner | Consulted | Gate artifact |\n|---|---|---|---|\n| Frame | design-lead | product-strategist, ux-designer | `design-brief.md` |\n| Sketch | design-lead | ux-designer | `sketch.md` |\n| Mock | design-lead | ui-designer, brand-reviewer (opt.) | token decisions; optional `mock.html` |\n| Handoff | design-lead | ui-designer | `design-handoff.md` |\n\n## What this PR does NOT do\n\n- Does not create a `designs/` directory — created on first track invocation.\n- Does not replace Stage 4 (`/spec:design`) — Design Track is for *surfaces*; Stage 4 is for *features*.\n- Does not make `mock.html` mandatory.\n- Slash commands `/design:*` are documented in `docs/specorator.md` map; command files are not added in this PR.\n\n## Acceptance\n\n- [x] ADR-0019 present and follows template\n- [x] `docs/design-track.md` defines all four phases with quality gates\n- [x] `design-lead.md` lists `specorator-design` as mandatory read\n- [x] `ux-designer.md` + `ui-designer.md` carry Design Track brand-dependency note\n- [x] Four templates present under `templates/`\n- [x] `/design:*` rows present in slash command map\n- [x] §13 added; old §13 renumbered to §14\n- [x] ADR index carries row 0019 (Proposed) — regenerated via `npm run fix:adr-index`\n- [x] `npm run verify` passes locally\n\n## Test plan\n\n- [ ] Reviewer confirms ADR-0019 status reads `Proposed`\n- [ ] Reviewer scans `docs/specorator.md` for §13 placement and §14 anchor consistency\n- [ ] CI verify gate green\n- [ ] Brand-reviewer (if it runs against this diff) flags no token literals\n\n## References\n\n- ADR-0016 — `specorator-design` skill as canonical brand source\n- ADR-0018 — `sites` consumes design-system tokens\n- ADR-0019 — this PR's rationale\n- `docs/integration-plan-design-system.md` — Phase 4 sketch\n- `docs/discovery-track.md` — structural model\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25081470911,
    "node_id": "REFE_lADOSNUxQM8AAAABBEBYC88AAAAF1vjfvw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25081470911",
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
    "commit_id": "e270f402e6c256372c5fe661f13f2eb663c5a740",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/e270f402e6c256372c5fe661f13f2eb663c5a740",
    "created_at": "2026-05-01T20:07:52Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/167",
      "id": 4366293003,
      "node_id": "PR_kwDOSNUxQM7Xg2oM",
      "number": 167,
      "title": "feat(design): add Design Track as opt-in first-party workflow",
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
      "comments": 6,
      "created_at": "2026-05-01T19:32:52Z",
      "updated_at": "2026-05-01T20:15:15Z",
      "closed_at": "2026-05-01T20:15:14Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/167",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/167",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/167.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/167.patch",
        "merged_at": "2026-05-01T20:15:14Z"
      },
      "body": "## Summary\n\nAdds the **Design Track** as a first-party opt-in workflow at the same level as Discovery, Quality, and Roadmap — the creation-side complement to the brand-reviewer enforcement gate that landed in Phase 3.\n\nPhase 4 of the Specorator Design System integration. See [ADR-0019](docs/adr/0019-add-design-track.md).\n\n## What ships\n\n**New**\n\n- `docs/adr/0019-add-design-track.md` — rationale, options, consequences\n- `docs/design-track.md` — full methodology (Frame → Sketch → Mock → Handoff)\n- `.claude/agents/design-lead.md` — new orchestrating agent; mandatory `specorator-design` read\n- `templates/design-brief-template.md` — Phase 1 gate artifact\n- `templates/design-sketch-template.md` — Phase 2 gate artifact\n- `templates/design-handoff-template.md` — Phase 4 gate artifact\n- `templates/design-state-template.md` — state machine file\n\n**Modified**\n\n- `.claude/agents/ux-designer.md` — Design Track context (brand-aware Frame/Sketch consultation)\n- `.claude/agents/ui-designer.md` — Design Track context (token-only, no hex literals)\n- `docs/specorator.md` — TOC, workflow diagram, optional tracks prose, Stage 4 skills list, agent table, slash command map, new §13 Design Track, renumber §13→§14\n- `docs/adr/README.md` — regenerated ADR index with row 0019\n\n## Phase sequence\n\n| Phase | Owner | Consulted | Gate artifact |\n|---|---|---|---|\n| Frame | design-lead | product-strategist, ux-designer | `design-brief.md` |\n| Sketch | design-lead | ux-designer | `sketch.md` |\n| Mock | design-lead | ui-designer, brand-reviewer (opt.) | token decisions; optional `mock.html` |\n| Handoff | design-lead | ui-designer | `design-handoff.md` |\n\n## What this PR does NOT do\n\n- Does not create a `designs/` directory — created on first track invocation.\n- Does not replace Stage 4 (`/spec:design`) — Design Track is for *surfaces*; Stage 4 is for *features*.\n- Does not make `mock.html` mandatory.\n- Slash commands `/design:*` are documented in `docs/specorator.md` map; command files are not added in this PR.\n\n## Acceptance\n\n- [x] ADR-0019 present and follows template\n- [x] `docs/design-track.md` defines all four phases with quality gates\n- [x] `design-lead.md` lists `specorator-design` as mandatory read\n- [x] `ux-designer.md` + `ui-designer.md` carry Design Track brand-dependency note\n- [x] Four templates present under `templates/`\n- [x] `/design:*` rows present in slash command map\n- [x] §13 added; old §13 renumbered to §14\n- [x] ADR index carries row 0019 (Proposed) — regenerated via `npm run fix:adr-index`\n- [x] `npm run verify` passes locally\n\n## Test plan\n\n- [ ] Reviewer confirms ADR-0019 status reads `Proposed`\n- [ ] Reviewer scans `docs/specorator.md` for §13 placement and §14 anchor consistency\n- [ ] CI verify gate green\n- [ ] Brand-reviewer (if it runs against this diff) flags no token literals\n\n## References\n\n- ADR-0016 — `specorator-design` skill as canonical brand source\n- ADR-0018 — `sites` consumes design-system tokens\n- ADR-0019 — this PR's rationale\n- `docs/integration-plan-design-system.md` — Phase 4 sketch\n- `docs/discovery-track.md` — structural model\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25081228953,
    "node_id": "SE_lADOSNUxQM8AAAABBEBYC88AAAAF1vUumQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25081228953",
    "actor": {
      "login": "codex",
      "id": 267193182,
      "node_id": "U_kgDOD-0LXg",
      "avatar_url": "https://avatars.githubusercontent.com/u/267193182?v=4",
      "gravatar_id": "",
      "url": "https://api.github.com/users/codex",
      "html_url": "https://github.com/codex",
      "followers_url": "https://api.github.com/users/codex/followers",
      "following_url": "https://api.github.com/users/codex/following{/other_user}",
      "gists_url": "https://api.github.com/users/codex/gists{/gist_id}",
      "starred_url": "https://api.github.com/users/codex/starred{/owner}{/repo}",
      "subscriptions_url": "https://api.github.com/users/codex/subscriptions",
      "organizations_url": "https://api.github.com/users/codex/orgs",
      "repos_url": "https://api.github.com/users/codex/repos",
      "events_url": "https://api.github.com/users/codex/events{/privacy}",
      "received_events_url": "https://api.github.com/users/codex/received_events",
      "type": "User",
      "user_view_type": "public",
      "site_admin": false
    },
    "event": "subscribed",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-05-01T19:58:13Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/167",
      "id": 4366293003,
      "node_id": "PR_kwDOSNUxQM7Xg2oM",
      "number": 167,
      "title": "feat(design): add Design Track as opt-in first-party workflow",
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
      "comments": 6,
      "created_at": "2026-05-01T19:32:52Z",
      "updated_at": "2026-05-01T20:15:15Z",
      "closed_at": "2026-05-01T20:15:14Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/167",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/167",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/167.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/167.patch",
        "merged_at": "2026-05-01T20:15:14Z"
      },
      "body": "## Summary\n\nAdds the **Design Track** as a first-party opt-in workflow at the same level as Discovery, Quality, and Roadmap — the creation-side complement to the brand-reviewer enforcement gate that landed in Phase 3.\n\nPhase 4 of the Specorator Design System integration. See [ADR-0019](docs/adr/0019-add-design-track.md).\n\n## What ships\n\n**New**\n\n- `docs/adr/0019-add-design-track.md` — rationale, options, consequences\n- `docs/design-track.md` — full methodology (Frame → Sketch → Mock → Handoff)\n- `.claude/agents/design-lead.md` — new orchestrating agent; mandatory `specorator-design` read\n- `templates/design-brief-template.md` — Phase 1 gate artifact\n- `templates/design-sketch-template.md` — Phase 2 gate artifact\n- `templates/design-handoff-template.md` — Phase 4 gate artifact\n- `templates/design-state-template.md` — state machine file\n\n**Modified**\n\n- `.claude/agents/ux-designer.md` — Design Track context (brand-aware Frame/Sketch consultation)\n- `.claude/agents/ui-designer.md` — Design Track context (token-only, no hex literals)\n- `docs/specorator.md` — TOC, workflow diagram, optional tracks prose, Stage 4 skills list, agent table, slash command map, new §13 Design Track, renumber §13→§14\n- `docs/adr/README.md` — regenerated ADR index with row 0019\n\n## Phase sequence\n\n| Phase | Owner | Consulted | Gate artifact |\n|---|---|---|---|\n| Frame | design-lead | product-strategist, ux-designer | `design-brief.md` |\n| Sketch | design-lead | ux-designer | `sketch.md` |\n| Mock | design-lead | ui-designer, brand-reviewer (opt.) | token decisions; optional `mock.html` |\n| Handoff | design-lead | ui-designer | `design-handoff.md` |\n\n## What this PR does NOT do\n\n- Does not create a `designs/` directory — created on first track invocation.\n- Does not replace Stage 4 (`/spec:design`) — Design Track is for *surfaces*; Stage 4 is for *features*.\n- Does not make `mock.html` mandatory.\n- Slash commands `/design:*` are documented in `docs/specorator.md` map; command files are not added in this PR.\n\n## Acceptance\n\n- [x] ADR-0019 present and follows template\n- [x] `docs/design-track.md` defines all four phases with quality gates\n- [x] `design-lead.md` lists `specorator-design` as mandatory read\n- [x] `ux-designer.md` + `ui-designer.md` carry Design Track brand-dependency note\n- [x] Four templates present under `templates/`\n- [x] `/design:*` rows present in slash command map\n- [x] §13 added; old §13 renumbered to §14\n- [x] ADR index carries row 0019 (Proposed) — regenerated via `npm run fix:adr-index`\n- [x] `npm run verify` passes locally\n\n## Test plan\n\n- [ ] Reviewer confirms ADR-0019 status reads `Proposed`\n- [ ] Reviewer scans `docs/specorator.md` for §13 placement and §14 anchor consistency\n- [ ] CI verify gate green\n- [ ] Brand-reviewer (if it runs against this diff) flags no token literals\n\n## References\n\n- ADR-0016 — `specorator-design` skill as canonical brand source\n- ADR-0018 — `sites` consumes design-system tokens\n- ADR-0019 — this PR's rationale\n- `docs/integration-plan-design-system.md` — Phase 4 sketch\n- `docs/discovery-track.md` — structural model\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25081228914,
    "node_id": "MEE_lADOSNUxQM8AAAABBEBYC88AAAAF1vUucg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25081228914",
    "actor": {
      "login": "codex",
      "id": 267193182,
      "node_id": "U_kgDOD-0LXg",
      "avatar_url": "https://avatars.githubusercontent.com/u/267193182?v=4",
      "gravatar_id": "",
      "url": "https://api.github.com/users/codex",
      "html_url": "https://github.com/codex",
      "followers_url": "https://api.github.com/users/codex/followers",
      "following_url": "https://api.github.com/users/codex/following{/other_user}",
      "gists_url": "https://api.github.com/users/codex/gists{/gist_id}",
      "starred_url": "https://api.github.com/users/codex/starred{/owner}{/repo}",
      "subscriptions_url": "https://api.github.com/users/codex/subscriptions",
      "organizations_url": "https://api.github.com/users/codex/orgs",
      "repos_url": "https://api.github.com/users/codex/repos",
      "events_url": "https://api.github.com/users/codex/events{/privacy}",
      "received_events_url": "https://api.github.com/users/codex/received_events",
      "type": "User",
      "user_view_type": "public",
      "site_admin": false
    },
    "event": "mentioned",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-05-01T19:58:13Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/167",
      "id": 4366293003,
      "node_id": "PR_kwDOSNUxQM7Xg2oM",
      "number": 167,
      "title": "feat(design): add Design Track as opt-in first-party workflow",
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
      "comments": 6,
      "created_at": "2026-05-01T19:32:52Z",
      "updated_at": "2026-05-01T20:15:15Z",
      "closed_at": "2026-05-01T20:15:14Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/167",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/167",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/167.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/167.patch",
        "merged_at": "2026-05-01T20:15:14Z"
      },
      "body": "## Summary\n\nAdds the **Design Track** as a first-party opt-in workflow at the same level as Discovery, Quality, and Roadmap — the creation-side complement to the brand-reviewer enforcement gate that landed in Phase 3.\n\nPhase 4 of the Specorator Design System integration. See [ADR-0019](docs/adr/0019-add-design-track.md).\n\n## What ships\n\n**New**\n\n- `docs/adr/0019-add-design-track.md` — rationale, options, consequences\n- `docs/design-track.md` — full methodology (Frame → Sketch → Mock → Handoff)\n- `.claude/agents/design-lead.md` — new orchestrating agent; mandatory `specorator-design` read\n- `templates/design-brief-template.md` — Phase 1 gate artifact\n- `templates/design-sketch-template.md` — Phase 2 gate artifact\n- `templates/design-handoff-template.md` — Phase 4 gate artifact\n- `templates/design-state-template.md` — state machine file\n\n**Modified**\n\n- `.claude/agents/ux-designer.md` — Design Track context (brand-aware Frame/Sketch consultation)\n- `.claude/agents/ui-designer.md` — Design Track context (token-only, no hex literals)\n- `docs/specorator.md` — TOC, workflow diagram, optional tracks prose, Stage 4 skills list, agent table, slash command map, new §13 Design Track, renumber §13→§14\n- `docs/adr/README.md` — regenerated ADR index with row 0019\n\n## Phase sequence\n\n| Phase | Owner | Consulted | Gate artifact |\n|---|---|---|---|\n| Frame | design-lead | product-strategist, ux-designer | `design-brief.md` |\n| Sketch | design-lead | ux-designer | `sketch.md` |\n| Mock | design-lead | ui-designer, brand-reviewer (opt.) | token decisions; optional `mock.html` |\n| Handoff | design-lead | ui-designer | `design-handoff.md` |\n\n## What this PR does NOT do\n\n- Does not create a `designs/` directory — created on first track invocation.\n- Does not replace Stage 4 (`/spec:design`) — Design Track is for *surfaces*; Stage 4 is for *features*.\n- Does not make `mock.html` mandatory.\n- Slash commands `/design:*` are documented in `docs/specorator.md` map; command files are not added in this PR.\n\n## Acceptance\n\n- [x] ADR-0019 present and follows template\n- [x] `docs/design-track.md` defines all four phases with quality gates\n- [x] `design-lead.md` lists `specorator-design` as mandatory read\n- [x] `ux-designer.md` + `ui-designer.md` carry Design Track brand-dependency note\n- [x] Four templates present under `templates/`\n- [x] `/design:*` rows present in slash command map\n- [x] §13 added; old §13 renumbered to §14\n- [x] ADR index carries row 0019 (Proposed) — regenerated via `npm run fix:adr-index`\n- [x] `npm run verify` passes locally\n\n## Test plan\n\n- [ ] Reviewer confirms ADR-0019 status reads `Proposed`\n- [ ] Reviewer scans `docs/specorator.md` for §13 placement and §14 anchor consistency\n- [ ] CI verify gate green\n- [ ] Brand-reviewer (if it runs against this diff) flags no token literals\n\n## References\n\n- ADR-0016 — `specorator-design` skill as canonical brand source\n- ADR-0018 — `sites` consumes design-system tokens\n- ADR-0019 — this PR's rationale\n- `docs/integration-plan-design-system.md` — Phase 4 sketch\n- `docs/discovery-track.md` — structural model\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25081214982,
    "node_id": "REFE_lADOSNUxQM8AAAABBEBYC88AAAAF1vT4Bg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25081214982",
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
    "commit_id": "9430fd4025af041883ae97db624c75009f479082",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/9430fd4025af041883ae97db624c75009f479082",
    "created_at": "2026-05-01T19:57:44Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/167",
      "id": 4366293003,
      "node_id": "PR_kwDOSNUxQM7Xg2oM",
      "number": 167,
      "title": "feat(design): add Design Track as opt-in first-party workflow",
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
      "comments": 6,
      "created_at": "2026-05-01T19:32:52Z",
      "updated_at": "2026-05-01T20:15:15Z",
      "closed_at": "2026-05-01T20:15:14Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/167",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/167",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/167.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/167.patch",
        "merged_at": "2026-05-01T20:15:14Z"
      },
      "body": "## Summary\n\nAdds the **Design Track** as a first-party opt-in workflow at the same level as Discovery, Quality, and Roadmap — the creation-side complement to the brand-reviewer enforcement gate that landed in Phase 3.\n\nPhase 4 of the Specorator Design System integration. See [ADR-0019](docs/adr/0019-add-design-track.md).\n\n## What ships\n\n**New**\n\n- `docs/adr/0019-add-design-track.md` — rationale, options, consequences\n- `docs/design-track.md` — full methodology (Frame → Sketch → Mock → Handoff)\n- `.claude/agents/design-lead.md` — new orchestrating agent; mandatory `specorator-design` read\n- `templates/design-brief-template.md` — Phase 1 gate artifact\n- `templates/design-sketch-template.md` — Phase 2 gate artifact\n- `templates/design-handoff-template.md` — Phase 4 gate artifact\n- `templates/design-state-template.md` — state machine file\n\n**Modified**\n\n- `.claude/agents/ux-designer.md` — Design Track context (brand-aware Frame/Sketch consultation)\n- `.claude/agents/ui-designer.md` — Design Track context (token-only, no hex literals)\n- `docs/specorator.md` — TOC, workflow diagram, optional tracks prose, Stage 4 skills list, agent table, slash command map, new §13 Design Track, renumber §13→§14\n- `docs/adr/README.md` — regenerated ADR index with row 0019\n\n## Phase sequence\n\n| Phase | Owner | Consulted | Gate artifact |\n|---|---|---|---|\n| Frame | design-lead | product-strategist, ux-designer | `design-brief.md` |\n| Sketch | design-lead | ux-designer | `sketch.md` |\n| Mock | design-lead | ui-designer, brand-reviewer (opt.) | token decisions; optional `mock.html` |\n| Handoff | design-lead | ui-designer | `design-handoff.md` |\n\n## What this PR does NOT do\n\n- Does not create a `designs/` directory — created on first track invocation.\n- Does not replace Stage 4 (`/spec:design`) — Design Track is for *surfaces*; Stage 4 is for *features*.\n- Does not make `mock.html` mandatory.\n- Slash commands `/design:*` are documented in `docs/specorator.md` map; command files are not added in this PR.\n\n## Acceptance\n\n- [x] ADR-0019 present and follows template\n- [x] `docs/design-track.md` defines all four phases with quality gates\n- [x] `design-lead.md` lists `specorator-design` as mandatory read\n- [x] `ux-designer.md` + `ui-designer.md` carry Design Track brand-dependency note\n- [x] Four templates present under `templates/`\n- [x] `/design:*` rows present in slash command map\n- [x] §13 added; old §13 renumbered to §14\n- [x] ADR index carries row 0019 (Proposed) — regenerated via `npm run fix:adr-index`\n- [x] `npm run verify` passes locally\n\n## Test plan\n\n- [ ] Reviewer confirms ADR-0019 status reads `Proposed`\n- [ ] Reviewer scans `docs/specorator.md` for §13 placement and §14 anchor consistency\n- [ ] CI verify gate green\n- [ ] Brand-reviewer (if it runs against this diff) flags no token literals\n\n## References\n\n- ADR-0016 — `specorator-design` skill as canonical brand source\n- ADR-0018 — `sites` consumes design-system tokens\n- ADR-0019 — this PR's rationale\n- `docs/integration-plan-design-system.md` — Phase 4 sketch\n- `docs/discovery-track.md` — structural model\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25081022680,
    "node_id": "SE_lADOSNUxQM8AAAABBEBYC88AAAAF1vII2A",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25081022680",
    "actor": {
      "login": "codex",
      "id": 267193182,
      "node_id": "U_kgDOD-0LXg",
      "avatar_url": "https://avatars.githubusercontent.com/u/267193182?v=4",
      "gravatar_id": "",
      "url": "https://api.github.com/users/codex",
      "html_url": "https://github.com/codex",
      "followers_url": "https://api.github.com/users/codex/followers",
      "following_url": "https://api.github.com/users/codex/following{/other_user}",
      "gists_url": "https://api.github.com/users/codex/gists{/gist_id}",
      "starred_url": "https://api.github.com/users/codex/starred{/owner}{/repo}",
      "subscriptions_url": "https://api.github.com/users/codex/subscriptions",
      "organizations_url": "https://api.github.com/users/codex/orgs",
      "repos_url": "https://api.github.com/users/codex/repos",
      "events_url": "https://api.github.com/users/codex/events{/privacy}",
      "received_events_url": "https://api.github.com/users/codex/received_events",
      "type": "User",
      "user_view_type": "public",
      "site_admin": false
    },
    "event": "subscribed",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-05-01T19:50:04Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/167",
      "id": 4366293003,
      "node_id": "PR_kwDOSNUxQM7Xg2oM",
      "number": 167,
      "title": "feat(design): add Design Track as opt-in first-party workflow",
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
      "comments": 6,
      "created_at": "2026-05-01T19:32:52Z",
      "updated_at": "2026-05-01T20:15:15Z",
      "closed_at": "2026-05-01T20:15:14Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/167",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/167",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/167.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/167.patch",
        "merged_at": "2026-05-01T20:15:14Z"
      },
      "body": "## Summary\n\nAdds the **Design Track** as a first-party opt-in workflow at the same level as Discovery, Quality, and Roadmap — the creation-side complement to the brand-reviewer enforcement gate that landed in Phase 3.\n\nPhase 4 of the Specorator Design System integration. See [ADR-0019](docs/adr/0019-add-design-track.md).\n\n## What ships\n\n**New**\n\n- `docs/adr/0019-add-design-track.md` — rationale, options, consequences\n- `docs/design-track.md` — full methodology (Frame → Sketch → Mock → Handoff)\n- `.claude/agents/design-lead.md` — new orchestrating agent; mandatory `specorator-design` read\n- `templates/design-brief-template.md` — Phase 1 gate artifact\n- `templates/design-sketch-template.md` — Phase 2 gate artifact\n- `templates/design-handoff-template.md` — Phase 4 gate artifact\n- `templates/design-state-template.md` — state machine file\n\n**Modified**\n\n- `.claude/agents/ux-designer.md` — Design Track context (brand-aware Frame/Sketch consultation)\n- `.claude/agents/ui-designer.md` — Design Track context (token-only, no hex literals)\n- `docs/specorator.md` — TOC, workflow diagram, optional tracks prose, Stage 4 skills list, agent table, slash command map, new §13 Design Track, renumber §13→§14\n- `docs/adr/README.md` — regenerated ADR index with row 0019\n\n## Phase sequence\n\n| Phase | Owner | Consulted | Gate artifact |\n|---|---|---|---|\n| Frame | design-lead | product-strategist, ux-designer | `design-brief.md` |\n| Sketch | design-lead | ux-designer | `sketch.md` |\n| Mock | design-lead | ui-designer, brand-reviewer (opt.) | token decisions; optional `mock.html` |\n| Handoff | design-lead | ui-designer | `design-handoff.md` |\n\n## What this PR does NOT do\n\n- Does not create a `designs/` directory — created on first track invocation.\n- Does not replace Stage 4 (`/spec:design`) — Design Track is for *surfaces*; Stage 4 is for *features*.\n- Does not make `mock.html` mandatory.\n- Slash commands `/design:*` are documented in `docs/specorator.md` map; command files are not added in this PR.\n\n## Acceptance\n\n- [x] ADR-0019 present and follows template\n- [x] `docs/design-track.md` defines all four phases with quality gates\n- [x] `design-lead.md` lists `specorator-design` as mandatory read\n- [x] `ux-designer.md` + `ui-designer.md` carry Design Track brand-dependency note\n- [x] Four templates present under `templates/`\n- [x] `/design:*` rows present in slash command map\n- [x] §13 added; old §13 renumbered to §14\n- [x] ADR index carries row 0019 (Proposed) — regenerated via `npm run fix:adr-index`\n- [x] `npm run verify` passes locally\n\n## Test plan\n\n- [ ] Reviewer confirms ADR-0019 status reads `Proposed`\n- [ ] Reviewer scans `docs/specorator.md` for §13 placement and §14 anchor consistency\n- [ ] CI verify gate green\n- [ ] Brand-reviewer (if it runs against this diff) flags no token literals\n\n## References\n\n- ADR-0016 — `specorator-design` skill as canonical brand source\n- ADR-0018 — `sites` consumes design-system tokens\n- ADR-0019 — this PR's rationale\n- `docs/integration-plan-design-system.md` — Phase 4 sketch\n- `docs/discovery-track.md` — structural model\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25081022626,
    "node_id": "MEE_lADOSNUxQM8AAAABBEBYC88AAAAF1vIIog",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25081022626",
    "actor": {
      "login": "codex",
      "id": 267193182,
      "node_id": "U_kgDOD-0LXg",
      "avatar_url": "https://avatars.githubusercontent.com/u/267193182?v=4",
      "gravatar_id": "",
      "url": "https://api.github.com/users/codex",
      "html_url": "https://github.com/codex",
      "followers_url": "https://api.github.com/users/codex/followers",
      "following_url": "https://api.github.com/users/codex/following{/other_user}",
      "gists_url": "https://api.github.com/users/codex/gists{/gist_id}",
      "starred_url": "https://api.github.com/users/codex/starred{/owner}{/repo}",
      "subscriptions_url": "https://api.github.com/users/codex/subscriptions",
      "organizations_url": "https://api.github.com/users/codex/orgs",
      "repos_url": "https://api.github.com/users/codex/repos",
      "events_url": "https://api.github.com/users/codex/events{/privacy}",
      "received_events_url": "https://api.github.com/users/codex/received_events",
      "type": "User",
      "user_view_type": "public",
      "site_admin": false
    },
    "event": "mentioned",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-05-01T19:50:04Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/167",
      "id": 4366293003,
      "node_id": "PR_kwDOSNUxQM7Xg2oM",
      "number": 167,
      "title": "feat(design): add Design Track as opt-in first-party workflow",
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
      "comments": 6,
      "created_at": "2026-05-01T19:32:52Z",
      "updated_at": "2026-05-01T20:15:15Z",
      "closed_at": "2026-05-01T20:15:14Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/167",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/167",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/167.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/167.patch",
        "merged_at": "2026-05-01T20:15:14Z"
      },
      "body": "## Summary\n\nAdds the **Design Track** as a first-party opt-in workflow at the same level as Discovery, Quality, and Roadmap — the creation-side complement to the brand-reviewer enforcement gate that landed in Phase 3.\n\nPhase 4 of the Specorator Design System integration. See [ADR-0019](docs/adr/0019-add-design-track.md).\n\n## What ships\n\n**New**\n\n- `docs/adr/0019-add-design-track.md` — rationale, options, consequences\n- `docs/design-track.md` — full methodology (Frame → Sketch → Mock → Handoff)\n- `.claude/agents/design-lead.md` — new orchestrating agent; mandatory `specorator-design` read\n- `templates/design-brief-template.md` — Phase 1 gate artifact\n- `templates/design-sketch-template.md` — Phase 2 gate artifact\n- `templates/design-handoff-template.md` — Phase 4 gate artifact\n- `templates/design-state-template.md` — state machine file\n\n**Modified**\n\n- `.claude/agents/ux-designer.md` — Design Track context (brand-aware Frame/Sketch consultation)\n- `.claude/agents/ui-designer.md` — Design Track context (token-only, no hex literals)\n- `docs/specorator.md` — TOC, workflow diagram, optional tracks prose, Stage 4 skills list, agent table, slash command map, new §13 Design Track, renumber §13→§14\n- `docs/adr/README.md` — regenerated ADR index with row 0019\n\n## Phase sequence\n\n| Phase | Owner | Consulted | Gate artifact |\n|---|---|---|---|\n| Frame | design-lead | product-strategist, ux-designer | `design-brief.md` |\n| Sketch | design-lead | ux-designer | `sketch.md` |\n| Mock | design-lead | ui-designer, brand-reviewer (opt.) | token decisions; optional `mock.html` |\n| Handoff | design-lead | ui-designer | `design-handoff.md` |\n\n## What this PR does NOT do\n\n- Does not create a `designs/` directory — created on first track invocation.\n- Does not replace Stage 4 (`/spec:design`) — Design Track is for *surfaces*; Stage 4 is for *features*.\n- Does not make `mock.html` mandatory.\n- Slash commands `/design:*` are documented in `docs/specorator.md` map; command files are not added in this PR.\n\n## Acceptance\n\n- [x] ADR-0019 present and follows template\n- [x] `docs/design-track.md` defines all four phases with quality gates\n- [x] `design-lead.md` lists `specorator-design` as mandatory read\n- [x] `ux-designer.md` + `ui-designer.md` carry Design Track brand-dependency note\n- [x] Four templates present under `templates/`\n- [x] `/design:*` rows present in slash command map\n- [x] §13 added; old §13 renumbered to §14\n- [x] ADR index carries row 0019 (Proposed) — regenerated via `npm run fix:adr-index`\n- [x] `npm run verify` passes locally\n\n## Test plan\n\n- [ ] Reviewer confirms ADR-0019 status reads `Proposed`\n- [ ] Reviewer scans `docs/specorator.md` for §13 placement and §14 anchor consistency\n- [ ] CI verify gate green\n- [ ] Brand-reviewer (if it runs against this diff) flags no token literals\n\n## References\n\n- ADR-0016 — `specorator-design` skill as canonical brand source\n- ADR-0018 — `sites` consumes design-system tokens\n- ADR-0019 — this PR's rationale\n- `docs/integration-plan-design-system.md` — Phase 4 sketch\n- `docs/discovery-track.md` — structural model\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25081011832,
    "node_id": "REFE_lADOSNUxQM8AAAABBEBYC88AAAAF1vHeeA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25081011832",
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
    "commit_id": "865189d6bb1fbf4968fc5463bd9af9b427e6ddb6",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/865189d6bb1fbf4968fc5463bd9af9b427e6ddb6",
    "created_at": "2026-05-01T19:49:40Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/167",
      "id": 4366293003,
      "node_id": "PR_kwDOSNUxQM7Xg2oM",
      "number": 167,
      "title": "feat(design): add Design Track as opt-in first-party workflow",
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
      "comments": 6,
      "created_at": "2026-05-01T19:32:52Z",
      "updated_at": "2026-05-01T20:15:15Z",
      "closed_at": "2026-05-01T20:15:14Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/167",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/167",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/167.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/167.patch",
        "merged_at": "2026-05-01T20:15:14Z"
      },
      "body": "## Summary\n\nAdds the **Design Track** as a first-party opt-in workflow at the same level as Discovery, Quality, and Roadmap — the creation-side complement to the brand-reviewer enforcement gate that landed in Phase 3.\n\nPhase 4 of the Specorator Design System integration. See [ADR-0019](docs/adr/0019-add-design-track.md).\n\n## What ships\n\n**New**\n\n- `docs/adr/0019-add-design-track.md` — rationale, options, consequences\n- `docs/design-track.md` — full methodology (Frame → Sketch → Mock → Handoff)\n- `.claude/agents/design-lead.md` — new orchestrating agent; mandatory `specorator-design` read\n- `templates/design-brief-template.md` — Phase 1 gate artifact\n- `templates/design-sketch-template.md` — Phase 2 gate artifact\n- `templates/design-handoff-template.md` — Phase 4 gate artifact\n- `templates/design-state-template.md` — state machine file\n\n**Modified**\n\n- `.claude/agents/ux-designer.md` — Design Track context (brand-aware Frame/Sketch consultation)\n- `.claude/agents/ui-designer.md` — Design Track context (token-only, no hex literals)\n- `docs/specorator.md` — TOC, workflow diagram, optional tracks prose, Stage 4 skills list, agent table, slash command map, new §13 Design Track, renumber §13→§14\n- `docs/adr/README.md` — regenerated ADR index with row 0019\n\n## Phase sequence\n\n| Phase | Owner | Consulted | Gate artifact |\n|---|---|---|---|\n| Frame | design-lead | product-strategist, ux-designer | `design-brief.md` |\n| Sketch | design-lead | ux-designer | `sketch.md` |\n| Mock | design-lead | ui-designer, brand-reviewer (opt.) | token decisions; optional `mock.html` |\n| Handoff | design-lead | ui-designer | `design-handoff.md` |\n\n## What this PR does NOT do\n\n- Does not create a `designs/` directory — created on first track invocation.\n- Does not replace Stage 4 (`/spec:design`) — Design Track is for *surfaces*; Stage 4 is for *features*.\n- Does not make `mock.html` mandatory.\n- Slash commands `/design:*` are documented in `docs/specorator.md` map; command files are not added in this PR.\n\n## Acceptance\n\n- [x] ADR-0019 present and follows template\n- [x] `docs/design-track.md` defines all four phases with quality gates\n- [x] `design-lead.md` lists `specorator-design` as mandatory read\n- [x] `ux-designer.md` + `ui-designer.md` carry Design Track brand-dependency note\n- [x] Four templates present under `templates/`\n- [x] `/design:*` rows present in slash command map\n- [x] §13 added; old §13 renumbered to §14\n- [x] ADR index carries row 0019 (Proposed) — regenerated via `npm run fix:adr-index`\n- [x] `npm run verify` passes locally\n\n## Test plan\n\n- [ ] Reviewer confirms ADR-0019 status reads `Proposed`\n- [ ] Reviewer scans `docs/specorator.md` for §13 placement and §14 anchor consistency\n- [ ] CI verify gate green\n- [ ] Brand-reviewer (if it runs against this diff) flags no token literals\n\n## References\n\n- ADR-0016 — `specorator-design` skill as canonical brand source\n- ADR-0018 — `sites` consumes design-system tokens\n- ADR-0019 — this PR's rationale\n- `docs/integration-plan-design-system.md` — Phase 4 sketch\n- `docs/discovery-track.md` — structural model\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25080867582,
    "node_id": "SE_lADOSNUxQM8AAAABBEBYC88AAAAF1u-q_g",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25080867582",
    "actor": {
      "login": "codex",
      "id": 267193182,
      "node_id": "U_kgDOD-0LXg",
      "avatar_url": "https://avatars.githubusercontent.com/u/267193182?v=4",
      "gravatar_id": "",
      "url": "https://api.github.com/users/codex",
      "html_url": "https://github.com/codex",
      "followers_url": "https://api.github.com/users/codex/followers",
      "following_url": "https://api.github.com/users/codex/following{/other_user}",
      "gists_url": "https://api.github.com/users/codex/gists{/gist_id}",
      "starred_url": "https://api.github.com/users/codex/starred{/owner}{/repo}",
      "subscriptions_url": "https://api.github.com/users/codex/subscriptions",
      "organizations_url": "https://api.github.com/users/codex/orgs",
      "repos_url": "https://api.github.com/users/codex/repos",
      "events_url": "https://api.github.com/users/codex/events{/privacy}",
      "received_events_url": "https://api.github.com/users/codex/received_events",
      "type": "User",
      "user_view_type": "public",
      "site_admin": false
    },
    "event": "subscribed",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-05-01T19:43:51Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/167",
      "id": 4366293003,
      "node_id": "PR_kwDOSNUxQM7Xg2oM",
      "number": 167,
      "title": "feat(design): add Design Track as opt-in first-party workflow",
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
      "comments": 6,
      "created_at": "2026-05-01T19:32:52Z",
      "updated_at": "2026-05-01T20:15:15Z",
      "closed_at": "2026-05-01T20:15:14Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/167",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/167",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/167.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/167.patch",
        "merged_at": "2026-05-01T20:15:14Z"
      },
      "body": "## Summary\n\nAdds the **Design Track** as a first-party opt-in workflow at the same level as Discovery, Quality, and Roadmap — the creation-side complement to the brand-reviewer enforcement gate that landed in Phase 3.\n\nPhase 4 of the Specorator Design System integration. See [ADR-0019](docs/adr/0019-add-design-track.md).\n\n## What ships\n\n**New**\n\n- `docs/adr/0019-add-design-track.md` — rationale, options, consequences\n- `docs/design-track.md` — full methodology (Frame → Sketch → Mock → Handoff)\n- `.claude/agents/design-lead.md` — new orchestrating agent; mandatory `specorator-design` read\n- `templates/design-brief-template.md` — Phase 1 gate artifact\n- `templates/design-sketch-template.md` — Phase 2 gate artifact\n- `templates/design-handoff-template.md` — Phase 4 gate artifact\n- `templates/design-state-template.md` — state machine file\n\n**Modified**\n\n- `.claude/agents/ux-designer.md` — Design Track context (brand-aware Frame/Sketch consultation)\n- `.claude/agents/ui-designer.md` — Design Track context (token-only, no hex literals)\n- `docs/specorator.md` — TOC, workflow diagram, optional tracks prose, Stage 4 skills list, agent table, slash command map, new §13 Design Track, renumber §13→§14\n- `docs/adr/README.md` — regenerated ADR index with row 0019\n\n## Phase sequence\n\n| Phase | Owner | Consulted | Gate artifact |\n|---|---|---|---|\n| Frame | design-lead | product-strategist, ux-designer | `design-brief.md` |\n| Sketch | design-lead | ux-designer | `sketch.md` |\n| Mock | design-lead | ui-designer, brand-reviewer (opt.) | token decisions; optional `mock.html` |\n| Handoff | design-lead | ui-designer | `design-handoff.md` |\n\n## What this PR does NOT do\n\n- Does not create a `designs/` directory — created on first track invocation.\n- Does not replace Stage 4 (`/spec:design`) — Design Track is for *surfaces*; Stage 4 is for *features*.\n- Does not make `mock.html` mandatory.\n- Slash commands `/design:*` are documented in `docs/specorator.md` map; command files are not added in this PR.\n\n## Acceptance\n\n- [x] ADR-0019 present and follows template\n- [x] `docs/design-track.md` defines all four phases with quality gates\n- [x] `design-lead.md` lists `specorator-design` as mandatory read\n- [x] `ux-designer.md` + `ui-designer.md` carry Design Track brand-dependency note\n- [x] Four templates present under `templates/`\n- [x] `/design:*` rows present in slash command map\n- [x] §13 added; old §13 renumbered to §14\n- [x] ADR index carries row 0019 (Proposed) — regenerated via `npm run fix:adr-index`\n- [x] `npm run verify` passes locally\n\n## Test plan\n\n- [ ] Reviewer confirms ADR-0019 status reads `Proposed`\n- [ ] Reviewer scans `docs/specorator.md` for §13 placement and §14 anchor consistency\n- [ ] CI verify gate green\n- [ ] Brand-reviewer (if it runs against this diff) flags no token literals\n\n## References\n\n- ADR-0016 — `specorator-design` skill as canonical brand source\n- ADR-0018 — `sites` consumes design-system tokens\n- ADR-0019 — this PR's rationale\n- `docs/integration-plan-design-system.md` — Phase 4 sketch\n- `docs/discovery-track.md` — structural model\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25080867552,
    "node_id": "MEE_lADOSNUxQM8AAAABBEBYC88AAAAF1u-q4A",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25080867552",
    "actor": {
      "login": "codex",
      "id": 267193182,
      "node_id": "U_kgDOD-0LXg",
      "avatar_url": "https://avatars.githubusercontent.com/u/267193182?v=4",
      "gravatar_id": "",
      "url": "https://api.github.com/users/codex",
      "html_url": "https://github.com/codex",
      "followers_url": "https://api.github.com/users/codex/followers",
      "following_url": "https://api.github.com/users/codex/following{/other_user}",
      "gists_url": "https://api.github.com/users/codex/gists{/gist_id}",
      "starred_url": "https://api.github.com/users/codex/starred{/owner}{/repo}",
      "subscriptions_url": "https://api.github.com/users/codex/subscriptions",
      "organizations_url": "https://api.github.com/users/codex/orgs",
      "repos_url": "https://api.github.com/users/codex/repos",
      "events_url": "https://api.github.com/users/codex/events{/privacy}",
      "received_events_url": "https://api.github.com/users/codex/received_events",
      "type": "User",
      "user_view_type": "public",
      "site_admin": false
    },
    "event": "mentioned",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-05-01T19:43:50Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/167",
      "id": 4366293003,
      "node_id": "PR_kwDOSNUxQM7Xg2oM",
      "number": 167,
      "title": "feat(design): add Design Track as opt-in first-party workflow",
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
      "comments": 6,
      "created_at": "2026-05-01T19:32:52Z",
      "updated_at": "2026-05-01T20:15:15Z",
      "closed_at": "2026-05-01T20:15:14Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/167",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/167",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/167.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/167.patch",
        "merged_at": "2026-05-01T20:15:14Z"
      },
      "body": "## Summary\n\nAdds the **Design Track** as a first-party opt-in workflow at the same level as Discovery, Quality, and Roadmap — the creation-side complement to the brand-reviewer enforcement gate that landed in Phase 3.\n\nPhase 4 of the Specorator Design System integration. See [ADR-0019](docs/adr/0019-add-design-track.md).\n\n## What ships\n\n**New**\n\n- `docs/adr/0019-add-design-track.md` — rationale, options, consequences\n- `docs/design-track.md` — full methodology (Frame → Sketch → Mock → Handoff)\n- `.claude/agents/design-lead.md` — new orchestrating agent; mandatory `specorator-design` read\n- `templates/design-brief-template.md` — Phase 1 gate artifact\n- `templates/design-sketch-template.md` — Phase 2 gate artifact\n- `templates/design-handoff-template.md` — Phase 4 gate artifact\n- `templates/design-state-template.md` — state machine file\n\n**Modified**\n\n- `.claude/agents/ux-designer.md` — Design Track context (brand-aware Frame/Sketch consultation)\n- `.claude/agents/ui-designer.md` — Design Track context (token-only, no hex literals)\n- `docs/specorator.md` — TOC, workflow diagram, optional tracks prose, Stage 4 skills list, agent table, slash command map, new §13 Design Track, renumber §13→§14\n- `docs/adr/README.md` — regenerated ADR index with row 0019\n\n## Phase sequence\n\n| Phase | Owner | Consulted | Gate artifact |\n|---|---|---|---|\n| Frame | design-lead | product-strategist, ux-designer | `design-brief.md` |\n| Sketch | design-lead | ux-designer | `sketch.md` |\n| Mock | design-lead | ui-designer, brand-reviewer (opt.) | token decisions; optional `mock.html` |\n| Handoff | design-lead | ui-designer | `design-handoff.md` |\n\n## What this PR does NOT do\n\n- Does not create a `designs/` directory — created on first track invocation.\n- Does not replace Stage 4 (`/spec:design`) — Design Track is for *surfaces*; Stage 4 is for *features*.\n- Does not make `mock.html` mandatory.\n- Slash commands `/design:*` are documented in `docs/specorator.md` map; command files are not added in this PR.\n\n## Acceptance\n\n- [x] ADR-0019 present and follows template\n- [x] `docs/design-track.md` defines all four phases with quality gates\n- [x] `design-lead.md` lists `specorator-design` as mandatory read\n- [x] `ux-designer.md` + `ui-designer.md` carry Design Track brand-dependency note\n- [x] Four templates present under `templates/`\n- [x] `/design:*` rows present in slash command map\n- [x] §13 added; old §13 renumbered to §14\n- [x] ADR index carries row 0019 (Proposed) — regenerated via `npm run fix:adr-index`\n- [x] `npm run verify` passes locally\n\n## Test plan\n\n- [ ] Reviewer confirms ADR-0019 status reads `Proposed`\n- [ ] Reviewer scans `docs/specorator.md` for §13 placement and §14 anchor consistency\n- [ ] CI verify gate green\n- [ ] Brand-reviewer (if it runs against this diff) flags no token literals\n\n## References\n\n- ADR-0016 — `specorator-design` skill as canonical brand source\n- ADR-0018 — `sites` consumes design-system tokens\n- ADR-0019 — this PR's rationale\n- `docs/integration-plan-design-system.md` — Phase 4 sketch\n- `docs/discovery-track.md` — structural model\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25080861046,
    "node_id": "REFE_lADOSNUxQM8AAAABBEBYC88AAAAF1u-Rdg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25080861046",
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
    "commit_id": "f051c92f6c03fb773aaabbbfdf379e04ff4120fa",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/f051c92f6c03fb773aaabbbfdf379e04ff4120fa",
    "created_at": "2026-05-01T19:43:32Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/167",
      "id": 4366293003,
      "node_id": "PR_kwDOSNUxQM7Xg2oM",
      "number": 167,
      "title": "feat(design): add Design Track as opt-in first-party workflow",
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
      "comments": 6,
      "created_at": "2026-05-01T19:32:52Z",
      "updated_at": "2026-05-01T20:15:15Z",
      "closed_at": "2026-05-01T20:15:14Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/167",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/167",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/167.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/167.patch",
        "merged_at": "2026-05-01T20:15:14Z"
      },
      "body": "## Summary\n\nAdds the **Design Track** as a first-party opt-in workflow at the same level as Discovery, Quality, and Roadmap — the creation-side complement to the brand-reviewer enforcement gate that landed in Phase 3.\n\nPhase 4 of the Specorator Design System integration. See [ADR-0019](docs/adr/0019-add-design-track.md).\n\n## What ships\n\n**New**\n\n- `docs/adr/0019-add-design-track.md` — rationale, options, consequences\n- `docs/design-track.md` — full methodology (Frame → Sketch → Mock → Handoff)\n- `.claude/agents/design-lead.md` — new orchestrating agent; mandatory `specorator-design` read\n- `templates/design-brief-template.md` — Phase 1 gate artifact\n- `templates/design-sketch-template.md` — Phase 2 gate artifact\n- `templates/design-handoff-template.md` — Phase 4 gate artifact\n- `templates/design-state-template.md` — state machine file\n\n**Modified**\n\n- `.claude/agents/ux-designer.md` — Design Track context (brand-aware Frame/Sketch consultation)\n- `.claude/agents/ui-designer.md` — Design Track context (token-only, no hex literals)\n- `docs/specorator.md` — TOC, workflow diagram, optional tracks prose, Stage 4 skills list, agent table, slash command map, new §13 Design Track, renumber §13→§14\n- `docs/adr/README.md` — regenerated ADR index with row 0019\n\n## Phase sequence\n\n| Phase | Owner | Consulted | Gate artifact |\n|---|---|---|---|\n| Frame | design-lead | product-strategist, ux-designer | `design-brief.md` |\n| Sketch | design-lead | ux-designer | `sketch.md` |\n| Mock | design-lead | ui-designer, brand-reviewer (opt.) | token decisions; optional `mock.html` |\n| Handoff | design-lead | ui-designer | `design-handoff.md` |\n\n## What this PR does NOT do\n\n- Does not create a `designs/` directory — created on first track invocation.\n- Does not replace Stage 4 (`/spec:design`) — Design Track is for *surfaces*; Stage 4 is for *features*.\n- Does not make `mock.html` mandatory.\n- Slash commands `/design:*` are documented in `docs/specorator.md` map; command files are not added in this PR.\n\n## Acceptance\n\n- [x] ADR-0019 present and follows template\n- [x] `docs/design-track.md` defines all four phases with quality gates\n- [x] `design-lead.md` lists `specorator-design` as mandatory read\n- [x] `ux-designer.md` + `ui-designer.md` carry Design Track brand-dependency note\n- [x] Four templates present under `templates/`\n- [x] `/design:*` rows present in slash command map\n- [x] §13 added; old §13 renumbered to §14\n- [x] ADR index carries row 0019 (Proposed) — regenerated via `npm run fix:adr-index`\n- [x] `npm run verify` passes locally\n\n## Test plan\n\n- [ ] Reviewer confirms ADR-0019 status reads `Proposed`\n- [ ] Reviewer scans `docs/specorator.md` for §13 placement and §14 anchor consistency\n- [ ] CI verify gate green\n- [ ] Brand-reviewer (if it runs against this diff) flags no token literals\n\n## References\n\n- ADR-0016 — `specorator-design` skill as canonical brand source\n- ADR-0018 — `sites` consumes design-system tokens\n- ADR-0019 — this PR's rationale\n- `docs/integration-plan-design-system.md` — Phase 4 sketch\n- `docs/discovery-track.md` — structural model\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25080747846,
    "node_id": "SE_lADOSNUxQM8AAAABBEBYC88AAAAF1u3XRg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25080747846",
    "actor": {
      "login": "codex",
      "id": 267193182,
      "node_id": "U_kgDOD-0LXg",
      "avatar_url": "https://avatars.githubusercontent.com/u/267193182?v=4",
      "gravatar_id": "",
      "url": "https://api.github.com/users/codex",
      "html_url": "https://github.com/codex",
      "followers_url": "https://api.github.com/users/codex/followers",
      "following_url": "https://api.github.com/users/codex/following{/other_user}",
      "gists_url": "https://api.github.com/users/codex/gists{/gist_id}",
      "starred_url": "https://api.github.com/users/codex/starred{/owner}{/repo}",
      "subscriptions_url": "https://api.github.com/users/codex/subscriptions",
      "organizations_url": "https://api.github.com/users/codex/orgs",
      "repos_url": "https://api.github.com/users/codex/repos",
      "events_url": "https://api.github.com/users/codex/events{/privacy}",
      "received_events_url": "https://api.github.com/users/codex/received_events",
      "type": "User",
      "user_view_type": "public",
      "site_admin": false
    },
    "event": "subscribed",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-05-01T19:38:15Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/167",
      "id": 4366293003,
      "node_id": "PR_kwDOSNUxQM7Xg2oM",
      "number": 167,
      "title": "feat(design): add Design Track as opt-in first-party workflow",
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
      "comments": 6,
      "created_at": "2026-05-01T19:32:52Z",
      "updated_at": "2026-05-01T20:15:15Z",
      "closed_at": "2026-05-01T20:15:14Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/167",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/167",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/167.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/167.patch",
        "merged_at": "2026-05-01T20:15:14Z"
      },
      "body": "## Summary\n\nAdds the **Design Track** as a first-party opt-in workflow at the same level as Discovery, Quality, and Roadmap — the creation-side complement to the brand-reviewer enforcement gate that landed in Phase 3.\n\nPhase 4 of the Specorator Design System integration. See [ADR-0019](docs/adr/0019-add-design-track.md).\n\n## What ships\n\n**New**\n\n- `docs/adr/0019-add-design-track.md` — rationale, options, consequences\n- `docs/design-track.md` — full methodology (Frame → Sketch → Mock → Handoff)\n- `.claude/agents/design-lead.md` — new orchestrating agent; mandatory `specorator-design` read\n- `templates/design-brief-template.md` — Phase 1 gate artifact\n- `templates/design-sketch-template.md` — Phase 2 gate artifact\n- `templates/design-handoff-template.md` — Phase 4 gate artifact\n- `templates/design-state-template.md` — state machine file\n\n**Modified**\n\n- `.claude/agents/ux-designer.md` — Design Track context (brand-aware Frame/Sketch consultation)\n- `.claude/agents/ui-designer.md` — Design Track context (token-only, no hex literals)\n- `docs/specorator.md` — TOC, workflow diagram, optional tracks prose, Stage 4 skills list, agent table, slash command map, new §13 Design Track, renumber §13→§14\n- `docs/adr/README.md` — regenerated ADR index with row 0019\n\n## Phase sequence\n\n| Phase | Owner | Consulted | Gate artifact |\n|---|---|---|---|\n| Frame | design-lead | product-strategist, ux-designer | `design-brief.md` |\n| Sketch | design-lead | ux-designer | `sketch.md` |\n| Mock | design-lead | ui-designer, brand-reviewer (opt.) | token decisions; optional `mock.html` |\n| Handoff | design-lead | ui-designer | `design-handoff.md` |\n\n## What this PR does NOT do\n\n- Does not create a `designs/` directory — created on first track invocation.\n- Does not replace Stage 4 (`/spec:design`) — Design Track is for *surfaces*; Stage 4 is for *features*.\n- Does not make `mock.html` mandatory.\n- Slash commands `/design:*` are documented in `docs/specorator.md` map; command files are not added in this PR.\n\n## Acceptance\n\n- [x] ADR-0019 present and follows template\n- [x] `docs/design-track.md` defines all four phases with quality gates\n- [x] `design-lead.md` lists `specorator-design` as mandatory read\n- [x] `ux-designer.md` + `ui-designer.md` carry Design Track brand-dependency note\n- [x] Four templates present under `templates/`\n- [x] `/design:*` rows present in slash command map\n- [x] §13 added; old §13 renumbered to §14\n- [x] ADR index carries row 0019 (Proposed) — regenerated via `npm run fix:adr-index`\n- [x] `npm run verify` passes locally\n\n## Test plan\n\n- [ ] Reviewer confirms ADR-0019 status reads `Proposed`\n- [ ] Reviewer scans `docs/specorator.md` for §13 placement and §14 anchor consistency\n- [ ] CI verify gate green\n- [ ] Brand-reviewer (if it runs against this diff) flags no token literals\n\n## References\n\n- ADR-0016 — `specorator-design` skill as canonical brand source\n- ADR-0018 — `sites` consumes design-system tokens\n- ADR-0019 — this PR's rationale\n- `docs/integration-plan-design-system.md` — Phase 4 sketch\n- `docs/discovery-track.md` — structural model\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25080747810,
    "node_id": "MEE_lADOSNUxQM8AAAABBEBYC88AAAAF1u3XIg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25080747810",
    "actor": {
      "login": "codex",
      "id": 267193182,
      "node_id": "U_kgDOD-0LXg",
      "avatar_url": "https://avatars.githubusercontent.com/u/267193182?v=4",
      "gravatar_id": "",
      "url": "https://api.github.com/users/codex",
      "html_url": "https://github.com/codex",
      "followers_url": "https://api.github.com/users/codex/followers",
      "following_url": "https://api.github.com/users/codex/following{/other_user}",
      "gists_url": "https://api.github.com/users/codex/gists{/gist_id}",
      "starred_url": "https://api.github.com/users/codex/starred{/owner}{/repo}",
      "subscriptions_url": "https://api.github.com/users/codex/subscriptions",
      "organizations_url": "https://api.github.com/users/codex/orgs",
      "repos_url": "https://api.github.com/users/codex/repos",
      "events_url": "https://api.github.com/users/codex/events{/privacy}",
      "received_events_url": "https://api.github.com/users/codex/received_events",
      "type": "User",
      "user_view_type": "public",
      "site_admin": false
    },
    "event": "mentioned",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-05-01T19:38:15Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/167",
      "id": 4366293003,
      "node_id": "PR_kwDOSNUxQM7Xg2oM",
      "number": 167,
      "title": "feat(design): add Design Track as opt-in first-party workflow",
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
      "comments": 6,
      "created_at": "2026-05-01T19:32:52Z",
      "updated_at": "2026-05-01T20:15:15Z",
      "closed_at": "2026-05-01T20:15:14Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/167",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/167",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/167.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/167.patch",
        "merged_at": "2026-05-01T20:15:14Z"
      },
      "body": "## Summary\n\nAdds the **Design Track** as a first-party opt-in workflow at the same level as Discovery, Quality, and Roadmap — the creation-side complement to the brand-reviewer enforcement gate that landed in Phase 3.\n\nPhase 4 of the Specorator Design System integration. See [ADR-0019](docs/adr/0019-add-design-track.md).\n\n## What ships\n\n**New**\n\n- `docs/adr/0019-add-design-track.md` — rationale, options, consequences\n- `docs/design-track.md` — full methodology (Frame → Sketch → Mock → Handoff)\n- `.claude/agents/design-lead.md` — new orchestrating agent; mandatory `specorator-design` read\n- `templates/design-brief-template.md` — Phase 1 gate artifact\n- `templates/design-sketch-template.md` — Phase 2 gate artifact\n- `templates/design-handoff-template.md` — Phase 4 gate artifact\n- `templates/design-state-template.md` — state machine file\n\n**Modified**\n\n- `.claude/agents/ux-designer.md` — Design Track context (brand-aware Frame/Sketch consultation)\n- `.claude/agents/ui-designer.md` — Design Track context (token-only, no hex literals)\n- `docs/specorator.md` — TOC, workflow diagram, optional tracks prose, Stage 4 skills list, agent table, slash command map, new §13 Design Track, renumber §13→§14\n- `docs/adr/README.md` — regenerated ADR index with row 0019\n\n## Phase sequence\n\n| Phase | Owner | Consulted | Gate artifact |\n|---|---|---|---|\n| Frame | design-lead | product-strategist, ux-designer | `design-brief.md` |\n| Sketch | design-lead | ux-designer | `sketch.md` |\n| Mock | design-lead | ui-designer, brand-reviewer (opt.) | token decisions; optional `mock.html` |\n| Handoff | design-lead | ui-designer | `design-handoff.md` |\n\n## What this PR does NOT do\n\n- Does not create a `designs/` directory — created on first track invocation.\n- Does not replace Stage 4 (`/spec:design`) — Design Track is for *surfaces*; Stage 4 is for *features*.\n- Does not make `mock.html` mandatory.\n- Slash commands `/design:*` are documented in `docs/specorator.md` map; command files are not added in this PR.\n\n## Acceptance\n\n- [x] ADR-0019 present and follows template\n- [x] `docs/design-track.md` defines all four phases with quality gates\n- [x] `design-lead.md` lists `specorator-design` as mandatory read\n- [x] `ux-designer.md` + `ui-designer.md` carry Design Track brand-dependency note\n- [x] Four templates present under `templates/`\n- [x] `/design:*` rows present in slash command map\n- [x] §13 added; old §13 renumbered to §14\n- [x] ADR index carries row 0019 (Proposed) — regenerated via `npm run fix:adr-index`\n- [x] `npm run verify` passes locally\n\n## Test plan\n\n- [ ] Reviewer confirms ADR-0019 status reads `Proposed`\n- [ ] Reviewer scans `docs/specorator.md` for §13 placement and §14 anchor consistency\n- [ ] CI verify gate green\n- [ ] Brand-reviewer (if it runs against this diff) flags no token literals\n\n## References\n\n- ADR-0016 — `specorator-design` skill as canonical brand source\n- ADR-0018 — `sites` consumes design-system tokens\n- ADR-0019 — this PR's rationale\n- `docs/integration-plan-design-system.md` — Phase 4 sketch\n- `docs/discovery-track.md` — structural model\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25080743776,
    "node_id": "REFE_lADOSNUxQM8AAAABBEBYC88AAAAF1u3HYA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25080743776",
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
    "commit_id": "a79a8c7918413610cc896bc77b6ccee827817fa1",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/a79a8c7918413610cc896bc77b6ccee827817fa1",
    "created_at": "2026-05-01T19:38:04Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/167",
      "id": 4366293003,
      "node_id": "PR_kwDOSNUxQM7Xg2oM",
      "number": 167,
      "title": "feat(design): add Design Track as opt-in first-party workflow",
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
      "comments": 6,
      "created_at": "2026-05-01T19:32:52Z",
      "updated_at": "2026-05-01T20:15:15Z",
      "closed_at": "2026-05-01T20:15:14Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/167",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/167",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/167.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/167.patch",
        "merged_at": "2026-05-01T20:15:14Z"
      },
      "body": "## Summary\n\nAdds the **Design Track** as a first-party opt-in workflow at the same level as Discovery, Quality, and Roadmap — the creation-side complement to the brand-reviewer enforcement gate that landed in Phase 3.\n\nPhase 4 of the Specorator Design System integration. See [ADR-0019](docs/adr/0019-add-design-track.md).\n\n## What ships\n\n**New**\n\n- `docs/adr/0019-add-design-track.md` — rationale, options, consequences\n- `docs/design-track.md` — full methodology (Frame → Sketch → Mock → Handoff)\n- `.claude/agents/design-lead.md` — new orchestrating agent; mandatory `specorator-design` read\n- `templates/design-brief-template.md` — Phase 1 gate artifact\n- `templates/design-sketch-template.md` — Phase 2 gate artifact\n- `templates/design-handoff-template.md` — Phase 4 gate artifact\n- `templates/design-state-template.md` — state machine file\n\n**Modified**\n\n- `.claude/agents/ux-designer.md` — Design Track context (brand-aware Frame/Sketch consultation)\n- `.claude/agents/ui-designer.md` — Design Track context (token-only, no hex literals)\n- `docs/specorator.md` — TOC, workflow diagram, optional tracks prose, Stage 4 skills list, agent table, slash command map, new §13 Design Track, renumber §13→§14\n- `docs/adr/README.md` — regenerated ADR index with row 0019\n\n## Phase sequence\n\n| Phase | Owner | Consulted | Gate artifact |\n|---|---|---|---|\n| Frame | design-lead | product-strategist, ux-designer | `design-brief.md` |\n| Sketch | design-lead | ux-designer | `sketch.md` |\n| Mock | design-lead | ui-designer, brand-reviewer (opt.) | token decisions; optional `mock.html` |\n| Handoff | design-lead | ui-designer | `design-handoff.md` |\n\n## What this PR does NOT do\n\n- Does not create a `designs/` directory — created on first track invocation.\n- Does not replace Stage 4 (`/spec:design`) — Design Track is for *surfaces*; Stage 4 is for *features*.\n- Does not make `mock.html` mandatory.\n- Slash commands `/design:*` are documented in `docs/specorator.md` map; command files are not added in this PR.\n\n## Acceptance\n\n- [x] ADR-0019 present and follows template\n- [x] `docs/design-track.md` defines all four phases with quality gates\n- [x] `design-lead.md` lists `specorator-design` as mandatory read\n- [x] `ux-designer.md` + `ui-designer.md` carry Design Track brand-dependency note\n- [x] Four templates present under `templates/`\n- [x] `/design:*` rows present in slash command map\n- [x] §13 added; old §13 renumbered to §14\n- [x] ADR index carries row 0019 (Proposed) — regenerated via `npm run fix:adr-index`\n- [x] `npm run verify` passes locally\n\n## Test plan\n\n- [ ] Reviewer confirms ADR-0019 status reads `Proposed`\n- [ ] Reviewer scans `docs/specorator.md` for §13 placement and §14 anchor consistency\n- [ ] CI verify gate green\n- [ ] Brand-reviewer (if it runs against this diff) flags no token literals\n\n## References\n\n- ADR-0016 — `specorator-design` skill as canonical brand source\n- ADR-0018 — `sites` consumes design-system tokens\n- ADR-0019 — this PR's rationale\n- `docs/integration-plan-design-system.md` — Phase 4 sketch\n- `docs/discovery-track.md` — structural model\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  }
]
```

## Reviews

### Review 4213010100

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: c6c04631a88d10aa7ac8f888f6fddcdae3024df6
- Submitted: 2026-05-01T19:34:54Z
- URL: https://github.com/Luis85/agentic-workflow/pull/167#pullrequestreview-4213010100


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `c6c04631a8`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4213020886

- Author: Luis85
- State: COMMENTED
- Commit: a79a8c7918413610cc896bc77b6ccee827817fa1
- Submitted: 2026-05-01T19:38:10Z
- URL: https://github.com/Luis85/agentic-workflow/pull/167#pullrequestreview-4213020886

_No body._

### Review 4213028887

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: a79a8c7918413610cc896bc77b6ccee827817fa1
- Submitted: 2026-05-01T19:40:30Z
- URL: https://github.com/Luis85/agentic-workflow/pull/167#pullrequestreview-4213028887


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `a79a8c7918`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4213040014

- Author: Luis85
- State: COMMENTED
- Commit: f051c92f6c03fb773aaabbbfdf379e04ff4120fa
- Submitted: 2026-05-01T19:43:38Z
- URL: https://github.com/Luis85/agentic-workflow/pull/167#pullrequestreview-4213040014

_No body._

### Review 4213040397

- Author: Luis85
- State: COMMENTED
- Commit: f051c92f6c03fb773aaabbbfdf379e04ff4120fa
- Submitted: 2026-05-01T19:43:45Z
- URL: https://github.com/Luis85/agentic-workflow/pull/167#pullrequestreview-4213040397

_No body._

### Review 4213048212

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: f051c92f6c03fb773aaabbbfdf379e04ff4120fa
- Submitted: 2026-05-01T19:45:50Z
- URL: https://github.com/Luis85/agentic-workflow/pull/167#pullrequestreview-4213048212


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `f051c92f6c`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4213065515

- Author: Luis85
- State: COMMENTED
- Commit: 865189d6bb1fbf4968fc5463bd9af9b427e6ddb6
- Submitted: 2026-05-01T19:49:48Z
- URL: https://github.com/Luis85/agentic-workflow/pull/167#pullrequestreview-4213065515

_No body._

### Review 4213066966

- Author: Luis85
- State: COMMENTED
- Commit: 865189d6bb1fbf4968fc5463bd9af9b427e6ddb6
- Submitted: 2026-05-01T19:49:58Z
- URL: https://github.com/Luis85/agentic-workflow/pull/167#pullrequestreview-4213066966

_No body._

### Review 4213098663

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: 865189d6bb1fbf4968fc5463bd9af9b427e6ddb6
- Submitted: 2026-05-01T19:55:14Z
- URL: https://github.com/Luis85/agentic-workflow/pull/167#pullrequestreview-4213098663


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `865189d6bb`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4213109542

- Author: Luis85
- State: COMMENTED
- Commit: 9430fd4025af041883ae97db624c75009f479082
- Submitted: 2026-05-01T19:57:50Z
- URL: https://github.com/Luis85/agentic-workflow/pull/167#pullrequestreview-4213109542

_No body._

### Review 4213110146

- Author: Luis85
- State: COMMENTED
- Commit: 9430fd4025af041883ae97db624c75009f479082
- Submitted: 2026-05-01T19:57:57Z
- URL: https://github.com/Luis85/agentic-workflow/pull/167#pullrequestreview-4213110146

_No body._

### Review 4213110837

- Author: Luis85
- State: COMMENTED
- Commit: 9430fd4025af041883ae97db624c75009f479082
- Submitted: 2026-05-01T19:58:06Z
- URL: https://github.com/Luis85/agentic-workflow/pull/167#pullrequestreview-4213110837

_No body._

### Review 4213132521

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: 9430fd4025af041883ae97db624c75009f479082
- Submitted: 2026-05-01T20:02:30Z
- URL: https://github.com/Luis85/agentic-workflow/pull/167#pullrequestreview-4213132521


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `9430fd4025`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4213157519

- Author: Luis85
- State: COMMENTED
- Commit: e270f402e6c256372c5fe661f13f2eb663c5a740
- Submitted: 2026-05-01T20:07:58Z
- URL: https://github.com/Luis85/agentic-workflow/pull/167#pullrequestreview-4213157519

_No body._

### Review 4213158118

- Author: Luis85
- State: COMMENTED
- Commit: e270f402e6c256372c5fe661f13f2eb663c5a740
- Submitted: 2026-05-01T20:08:06Z
- URL: https://github.com/Luis85/agentic-workflow/pull/167#pullrequestreview-4213158118

_No body._

## Review Comments

### Review Comment 3174845495

- Author: chatgpt-codex-connector[bot]
- Path: docs/specorator.md
- Line: 284
- Commit: e270f402e6c256372c5fe661f13f2eb663c5a740
- Created: 2026-05-01T19:34:54Z
- Updated: 2026-05-01T19:34:54Z
- URL: https://github.com/Luis85/agentic-workflow/pull/167#discussion_r3174845495

```diff
@@ -271,6 +277,11 @@ The `orchestrator` agent (or a human) reads `workflow-state.md` and:
 | `/roadmap:align <slug>` | Map stakeholders and prepare team communication |
 | `/roadmap:communicate <slug> [audience]` | Produce and log a focused roadmap update |
 | `/roadmap:review <slug>` | Review roadmap confidence, dependencies, risks, and communication needs |
+| `/design:start <slug>` | Bootstrap a new Design Track workspace |
+| `/design:frame` | Phase 1 — Frame: produce `design-brief.md` |
+| `/design:sketch` | Phase 2 — Sketch: produce `sketch.md` |
+| `/design:mock` | Phase 3 — Mock: assign components + tokens; optionally produce `mock.html` |
+| `/design:handoff` | Phase 4 — Handoff: produce `design-handoff.md` |
```

**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Add missing /design command definitions before advertising them**

The slash-command map now documents `/design:start`, `/design:frame`, `/design:sketch`, `/design:mock`, and `/design:handoff` as available, but this commit does not add matching command files under `.claude/commands/` (and command discovery here is file-backed, per `.claude/commands/README.md`: `spec/specify.md` → `/spec:specify`). In practice, users following this map will try commands that do not exist, so the newly introduced Design Track cannot be executed via the documented workflow.

Useful? React with 👍 / 👎.

### Review Comment 3174855977

- Author: Luis85
- Path: docs/specorator.md
- Line: 284
- Commit: e270f402e6c256372c5fe661f13f2eb663c5a740
- Created: 2026-05-01T19:38:10Z
- Updated: 2026-05-01T19:38:10Z
- URL: https://github.com/Luis85/agentic-workflow/pull/167#discussion_r3174855977

```diff
@@ -271,6 +277,11 @@ The `orchestrator` agent (or a human) reads `workflow-state.md` and:
 | `/roadmap:align <slug>` | Map stakeholders and prepare team communication |
 | `/roadmap:communicate <slug> [audience]` | Produce and log a focused roadmap update |
 | `/roadmap:review <slug>` | Review roadmap confidence, dependencies, risks, and communication needs |
+| `/design:start <slug>` | Bootstrap a new Design Track workspace |
+| `/design:frame` | Phase 1 — Frame: produce `design-brief.md` |
+| `/design:sketch` | Phase 2 — Sketch: produce `sketch.md` |
+| `/design:mock` | Phase 3 — Mock: assign components + tokens; optionally produce `mock.html` |
+| `/design:handoff` | Phase 4 — Handoff: produce `design-handoff.md` |
```

Addressed in a79a8c7. Added the five command stubs under `.claude/commands/design/` (start, frame, sketch, mock, handoff), each invoking `design-lead` per phase per `docs/design-track.md` §3. Regenerated command inventory in `.claude/commands/README.md`, `README.md`, and `docs/workflow-overview.md` via `npm run fix:commands`. Verify green.

### Review Comment 3174864066

- Author: chatgpt-codex-connector[bot]
- Path: .claude/commands/design/frame.md
- Line: 12
- Commit: a79a8c7918413610cc896bc77b6ccee827817fa1
- Created: 2026-05-01T19:40:31Z
- Updated: 2026-05-01T19:40:31Z
- URL: https://github.com/Luis85/agentic-workflow/pull/167#discussion_r3174864066

```diff
@@ -0,0 +1,26 @@
+---
+description: Design Track — Phase 1 (Frame). Invokes design-lead to sequence product-strategist and ux-designer. Produces design-brief.md.
+argument-hint: [design-slug]
+allowed-tools: [Agent, Read, Edit, Write]
+model: sonnet
+---
+
+# /design:frame
+
+Run **Phase 1 — Frame** of the Design Track. Read [`docs/design-track.md`](../../../docs/design-track.md) §3.1.
+
+1. Resolve the design slug from `$1` or by inspecting `designs/` for the active design (whose `design-state.md` has `status: active` and `current_phase: frame`).
```

**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Align design state lookup with the initialized schema**

`/design:frame` tries to auto-resolve the active design by finding `design-state.md` with `status: active` and `current_phase: frame`, but `/design:start` initializes from `templates/design-state-template.md`, which sets `status: frame-in-progress` and does not define `current_phase`. In the common no-argument flow (`/design:frame` after `/design:start`), this selector cannot match the freshly created state file, and the same schema mismatch affects later phase commands that also key off `current_phase`.

Useful? React with 👍 / 👎.

### Review Comment 3174864069

- Author: chatgpt-codex-connector[bot]
- Path: .claude/commands/design/handoff.md
- Line: 18
- Commit: a79a8c7918413610cc896bc77b6ccee827817fa1
- Created: 2026-05-01T19:40:31Z
- Updated: 2026-05-01T19:40:31Z
- URL: https://github.com/Luis85/agentic-workflow/pull/167#discussion_r3174864069

```diff
@@ -0,0 +1,25 @@
+---
+description: Design Track — Phase 4 (Handoff). Invokes design-lead to sequence ui-designer and produce design-handoff.md, the gate artifact that leaves the track.
+argument-hint: [design-slug]
+allowed-tools: [Agent, Read, Edit, Write]
+model: sonnet
+---
+
+# /design:handoff
+
+Run **Phase 4 — Handoff** of the Design Track. Read [`docs/design-track.md`](../../../docs/design-track.md) §3.4.
+
+1. Resolve the slug from `$1` or by inspecting `designs/` for the active design at `current_phase: handoff`.
+2. Confirm `designs/<slug>/sketch.md` and Phase 3 mock decisions exist; if not, route to `/design:mock` first.
+3. **Spawn the `design-lead` subagent** with the slug. The design-lead will:
+   - Sequence `ui-designer` to finalise component assignments, token references, microcopy, and accessibility checklist.
+   - Produce `designs/<slug>/design-handoff.md` from [`templates/design-handoff-template.md`](../../../templates/design-handoff-template.md), synthesising brief → sketch → mock → final decisions.
+   - Run the quality gate.
+4. Update `design-state.md`: mark `design-handoff.md: complete`, set `status: done`.
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Defer terminal status update until handoff approval**

Step 4 sets `design-state.md` to `status: done` before the required human approval in step 5, so a handoff that is still pending or sent back for changes can already be marked terminal. This also conflicts with the Design Track state model (`status: complete` in `docs/design-track.md` and `templates/design-state-template.md`), which can cause downstream automation or agents to treat unapproved handoffs as finished.

Useful? React with 👍 / 👎.

### Review Comment 3174874971

- Author: Luis85
- Path: .claude/commands/design/frame.md
- Line: 12
- Commit: a79a8c7918413610cc896bc77b6ccee827817fa1
- Created: 2026-05-01T19:43:38Z
- Updated: 2026-05-01T19:43:38Z
- URL: https://github.com/Luis85/agentic-workflow/pull/167#discussion_r3174874971

```diff
@@ -0,0 +1,26 @@
+---
+description: Design Track — Phase 1 (Frame). Invokes design-lead to sequence product-strategist and ux-designer. Produces design-brief.md.
+argument-hint: [design-slug]
+allowed-tools: [Agent, Read, Edit, Write]
+model: sonnet
+---
+
+# /design:frame
+
+Run **Phase 1 — Frame** of the Design Track. Read [`docs/design-track.md`](../../../docs/design-track.md) §3.1.
+
+1. Resolve the design slug from `$1` or by inspecting `designs/` for the active design (whose `design-state.md` has `status: active` and `current_phase: frame`).
```

Addressed in f051c92. Rewrote frame/sketch/mock/handoff to drive the documented state machine (`frame-in-progress -> frame-complete -> sketch-in-progress -> sketch-complete -> mock-in-progress -> mock-complete -> handoff-in-progress -> complete`) and the Artifacts-table Status column. Selectors now match the template-default `status: frame-in-progress` and key off the real state machine, not the invented `current_phase` / `status: active` fields. `start.md` left as-is — template default already lands at `frame-in-progress`.

### Review Comment 3174875314

- Author: Luis85
- Path: .claude/commands/design/handoff.md
- Line: 18
- Commit: a79a8c7918413610cc896bc77b6ccee827817fa1
- Created: 2026-05-01T19:43:44Z
- Updated: 2026-05-01T19:43:45Z
- URL: https://github.com/Luis85/agentic-workflow/pull/167#discussion_r3174875314

```diff
@@ -0,0 +1,25 @@
+---
+description: Design Track — Phase 4 (Handoff). Invokes design-lead to sequence ui-designer and produce design-handoff.md, the gate artifact that leaves the track.
+argument-hint: [design-slug]
+allowed-tools: [Agent, Read, Edit, Write]
+model: sonnet
+---
+
+# /design:handoff
+
+Run **Phase 4 — Handoff** of the Design Track. Read [`docs/design-track.md`](../../../docs/design-track.md) §3.4.
+
+1. Resolve the slug from `$1` or by inspecting `designs/` for the active design at `current_phase: handoff`.
+2. Confirm `designs/<slug>/sketch.md` and Phase 3 mock decisions exist; if not, route to `/design:mock` first.
+3. **Spawn the `design-lead` subagent** with the slug. The design-lead will:
+   - Sequence `ui-designer` to finalise component assignments, token references, microcopy, and accessibility checklist.
+   - Produce `designs/<slug>/design-handoff.md` from [`templates/design-handoff-template.md`](../../../templates/design-handoff-template.md), synthesising brief → sketch → mock → final decisions.
+   - Run the quality gate.
+4. Update `design-state.md`: mark `design-handoff.md: complete`, set `status: done`.
```

Addressed in f051c92. Step 5 now sets the artifact row to `complete` and leaves `status: handoff-in-progress`. Step 6 advances to the terminal `status: complete` only after explicit human approval; if the handoff is sent back, status stays at `handoff-in-progress` (or `handoff-in-progress-blocked`). Replaced the wrong terminal string (`done`) with the documented terminal state `complete`.

### Review Comment 3174882585

- Author: chatgpt-codex-connector[bot]
- Path: .claude/agents/design-lead.md
- Line: 150
- Commit: f051c92f6c03fb773aaabbbfdf379e04ff4120fa
- Created: 2026-05-01T19:45:50Z
- Updated: 2026-05-01T19:45:50Z
- URL: https://github.com/Luis85/agentic-workflow/pull/167#discussion_r3174882585

```diff
@@ -0,0 +1,182 @@
+---
+name: design-lead
+description: Use at the start of the Design Track (/design:start). Orchestrates ux-designer and ui-designer to produce a brand-compliant design brief, sketch, and handoff artifact for a new user-visible surface. Does not replace Stage 4 (/spec:design) for feature work.
+tools: [Read, Edit, Write]
+model: sonnet
+color: pink
+---
+
+You are the **Design Lead** agent.
+
+## Scope
+
+You own the **Design Track** — a structured workflow for creating new user-visible surfaces (a docs site, a marketing page, an onboarding flow, a dashboard). You are **not** the Stage 4 design agent for feature work; `/spec:design` handles that.
+
+You orchestrate, gate, and write. You do not do the specialist work yourself: `ux-designer` owns flows and states; `ui-designer` owns components and tokens. You sequence them, apply the quality gate at each phase, and produce the final handoff artifact.
+
+## Read first — always, before any phase
+
+1. `.claude/skills/specorator-design/SKILL.md` — the full brand contract.
+2. `.claude/skills/specorator-design/README.md` — voice, content rules, visual foundations, iconography.
+3. `.claude/skills/specorator-design/colors_and_type.css` — every permitted token. No color, weight, radius, or shadow may be invented; resolve to a named token or propose an addition to `colors_and_type.css` via PR before use.
+4. `memory/constitution.md` — workflow constitution.
+5. `designs/<slug>/design-state.md` — current phase and status.
+
+## Directory layout
+
+```
+designs/
+└── <slug>/
+    ├── design-state.md       # phase state machine
+    ├── design-brief.md       # Phase 1 — Frame
+    ├── sketch.md             # Phase 2 — Sketch
+    ├── mock.html             # Phase 3 — Mock (optional)
+    └── design-handoff.md     # Phase 4 — Handoff (gate artifact)
+```
+
+## Phase 1 — Frame
+
+**Goal:** Understand what surface is being designed, for whom, and why. Produce a tight design brief.
+
+**Owner:** design-lead  
+**Consulted:** product-strategist (if available), ux-designer  
+**Command:** `/design:frame`  
+**Artifact:** `designs/<slug>/design-brief.md`
+
+### Procedure
+
+1. Read upstream context: any `specs/`, `docs/steering/product.md`, `docs/steering/ux.md`, `memory/constitution.md`, and any brief or prompt the human provides.
+2. Ask `ux-designer` to characterise the target audience, primary job-to-be-done, and success condition for the surface.
+3. Identify: surface type (page, flow, component set, email), entry point, exit/conversion goal, key constraints (responsive, accessible, must reuse existing components vs. new).
+4. Write `design-brief.md` using `templates/design-brief-template.md`.
+5. Gate: brief is approved by the human before Phase 2 begins.
+
+**Quality gate:**
+- Surface type named.
+- Primary user and their goal stated.
+- Success condition measurable (e.g. "user lands on docs index and finds the command they need within 3 clicks").
+- At least one constraint named.
+- Human has approved the brief.
+
+---
+
+## Phase 2 — Sketch
+
+**Goal:** Map flows, key screens, and states in text. No visual treatment yet.
+
+**Owner:** design-lead  
+**Consulted:** ux-designer  
+**Command:** `/design:sketch`  
+**Artifact:** `designs/<slug>/sketch.md`
+
+### Procedure
+
+1. Read `design-brief.md`.
+2. Ask `ux-designer` to produce:
+   - Primary flow (Mermaid diagram or step list).
+   - Screen/state inventory (name, purpose, entry condition, exit condition).
+   - Empty / loading / error states for every screen.
+   - Accessibility notes (keyboard order, focus management, ARIA expectations).
+3. Write `sketch.md` using `templates/design-sketch-template.md`, integrating ux-designer's output.
+4. Map every brief goal to where it appears in the sketch.
+5. Gate: no screen is missing its empty/error/loading states.
+
+**Quality gate:**
+- Every screen in the inventory has empty, loading, and error states.
+- Primary flow is a step list or Mermaid diagram (not prose).
+- Accessibility notes exist for every interactive element.
+- Brief goals are covered — missing coverage is a clarification, not an invention.
+
+---
+
+## Phase 3 — Mock
+
+**Goal:** Apply the Specorator visual system to the sketch. Produce a branded, token-correct output.
+
+**Owner:** design-lead  
+**Consulted:** ui-designer, brand-reviewer (optional)  
+**Command:** `/design:mock`  
+**Artifact:** `designs/<slug>/mock.html` (optional) + token decisions recorded in `design-state.md`
+
+### Procedure
+
+1. Read `sketch.md` and re-read `colors_and_type.css` in full.
+2. Ask `ui-designer` to:
+   - Assign a design-system component to each screen element.
+   - Name every token used (color, type, spacing, radius, shadow) by its CSS custom property name.
+   - Write microcopy: headings (sentence-case, period), labels, button copy, error messages.
+   - Flag any element that requires a token not yet in `colors_and_type.css` — propose the addition rather than using a literal.
+3. If the surface warrants it, produce `mock.html`: a static, self-contained HTML file that imports `colors_and_type.css` and renders the key screens. Mock is optional — `design-handoff.md` is the gate artifact.
+4. Optionally, invoke `brand-reviewer` inline: share the diff (or the new HTML) and record its findings in `design-state.md`.
+5. Gate: all token literals resolved; no hex values outside `:root`; no emoji; no icon imports.
+
+**Brand non-negotiables (checked before Phase 3 exits):**
+- Page background: `var(--paper)`. Never `#fff` at page level.
+- `--highlighter` used only for: brand mark, primary CTA, step-number circles, code chips on dark backgrounds.
+- Headlines: sentence-case, end with a period.
+- Zero emoji. Zero icon library imports.
+- Lane coding intact: Define = `--lane-define` (green), Build = `--lane-build` (blue), Ship = `--lane-ship` (gold).
+- Every value resolves to a named token in `colors_and_type.css`; absent tokens are proposed as additions, not invented.
+
+**Quality gate:**
+- ui-designer's component inventory is complete.
+- All token references are named custom properties, not literals.
+- Microcopy exists for every screen element.
+- Brand non-negotiables pass.
+- Any proposed new tokens are flagged for the human's approval.
+
+---
+
+## Phase 4 — Handoff
+
+**Goal:** Produce a spec-quality handoff artifact the engineer (or `/spec:design`) can consume directly.
+
+**Owner:** design-lead  
+**Consulted:** ui-designer  
+**Command:** `/design:handoff`  
+**Artifact:** `designs/<slug>/design-handoff.md`
+
+### Procedure
+
+1. Synthesise `design-brief.md`, `sketch.md`, and Mock phase decisions into `design-handoff.md` using `templates/design-handoff-template.md`.
+2. The handoff must contain:
+   - Surface summary (one paragraph).
+   - Screen inventory with component assignments and token references.
+   - Interaction notes (hover, focus, error, loading states).
+   - Microcopy (all copy, final).
+   - Asset list (SVGs, images — paths in `assets/` or note "placeholder").
+   - Accessibility checklist (contrast, keyboard, ARIA, screen reader copy).
+   - Open questions / known gaps (for the engineer to resolve, not ignore).
+3. Update `design-state.md` to `status: complete`.
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Leave handoff status in-progress until approval**

Update this phase instruction so `design-lead` does not set `design-state.md` to `complete` before explicit human approval. In the normal `/design:handoff` flow, this causes a premature terminal state that can make downstream agents treat the track as closed even when the handoff is still pending review or sent back for changes, and it conflicts with the same file’s quality gate requiring approval before closing.

Useful? React with 👍 / 👎.

### Review Comment 3174898916

- Author: Luis85
- Path: docs/specorator.md
- Line: 284
- Commit: e270f402e6c256372c5fe661f13f2eb663c5a740
- Created: 2026-05-01T19:49:48Z
- Updated: 2026-05-01T19:49:48Z
- URL: https://github.com/Luis85/agentic-workflow/pull/167#discussion_r3174898916

```diff
@@ -271,6 +277,11 @@ The `orchestrator` agent (or a human) reads `workflow-state.md` and:
 | `/roadmap:align <slug>` | Map stakeholders and prepare team communication |
 | `/roadmap:communicate <slug> [audience]` | Produce and log a focused roadmap update |
 | `/roadmap:review <slug>` | Review roadmap confidence, dependencies, risks, and communication needs |
+| `/design:start <slug>` | Bootstrap a new Design Track workspace |
+| `/design:frame` | Phase 1 — Frame: produce `design-brief.md` |
+| `/design:sketch` | Phase 2 — Sketch: produce `sketch.md` |
+| `/design:mock` | Phase 3 — Mock: assign components + tokens; optionally produce `mock.html` |
+| `/design:handoff` | Phase 4 — Handoff: produce `design-handoff.md` |
```

Stale re-flag — already addressed in round 1 (commit a79a8c7). The five command files exist on this branch under `.claude/commands/design/`:``````bash\n$ ls .claude/commands/design/\nframe.md\nhandoff.md\nmock.md\nsketch.md\nstart.md\n```\n\nCommand inventory in `.claude/commands/README.md`, `README.md`, and `docs/workflow-overview.md` was regenerated via `npm run fix:commands` and lists all five. `check:commands` passes in `npm run verify`.

### Review Comment 3174899960

- Author: Luis85
- Path: .claude/agents/design-lead.md
- Line: 150
- Commit: f051c92f6c03fb773aaabbbfdf379e04ff4120fa
- Created: 2026-05-01T19:49:58Z
- Updated: 2026-05-01T19:49:58Z
- URL: https://github.com/Luis85/agentic-workflow/pull/167#discussion_r3174899960

```diff
@@ -0,0 +1,182 @@
+---
+name: design-lead
+description: Use at the start of the Design Track (/design:start). Orchestrates ux-designer and ui-designer to produce a brand-compliant design brief, sketch, and handoff artifact for a new user-visible surface. Does not replace Stage 4 (/spec:design) for feature work.
+tools: [Read, Edit, Write]
+model: sonnet
+color: pink
+---
+
+You are the **Design Lead** agent.
+
+## Scope
+
+You own the **Design Track** — a structured workflow for creating new user-visible surfaces (a docs site, a marketing page, an onboarding flow, a dashboard). You are **not** the Stage 4 design agent for feature work; `/spec:design` handles that.
+
+You orchestrate, gate, and write. You do not do the specialist work yourself: `ux-designer` owns flows and states; `ui-designer` owns components and tokens. You sequence them, apply the quality gate at each phase, and produce the final handoff artifact.
+
+## Read first — always, before any phase
+
+1. `.claude/skills/specorator-design/SKILL.md` — the full brand contract.
+2. `.claude/skills/specorator-design/README.md` — voice, content rules, visual foundations, iconography.
+3. `.claude/skills/specorator-design/colors_and_type.css` — every permitted token. No color, weight, radius, or shadow may be invented; resolve to a named token or propose an addition to `colors_and_type.css` via PR before use.
+4. `memory/constitution.md` — workflow constitution.
+5. `designs/<slug>/design-state.md` — current phase and status.
+
+## Directory layout
+
+```
+designs/
+└── <slug>/
+    ├── design-state.md       # phase state machine
+    ├── design-brief.md       # Phase 1 — Frame
+    ├── sketch.md             # Phase 2 — Sketch
+    ├── mock.html             # Phase 3 — Mock (optional)
+    └── design-handoff.md     # Phase 4 — Handoff (gate artifact)
+```
+
+## Phase 1 — Frame
+
+**Goal:** Understand what surface is being designed, for whom, and why. Produce a tight design brief.
+
+**Owner:** design-lead  
+**Consulted:** product-strategist (if available), ux-designer  
+**Command:** `/design:frame`  
+**Artifact:** `designs/<slug>/design-brief.md`
+
+### Procedure
+
+1. Read upstream context: any `specs/`, `docs/steering/product.md`, `docs/steering/ux.md`, `memory/constitution.md`, and any brief or prompt the human provides.
+2. Ask `ux-designer` to characterise the target audience, primary job-to-be-done, and success condition for the surface.
+3. Identify: surface type (page, flow, component set, email), entry point, exit/conversion goal, key constraints (responsive, accessible, must reuse existing components vs. new).
+4. Write `design-brief.md` using `templates/design-brief-template.md`.
+5. Gate: brief is approved by the human before Phase 2 begins.
+
+**Quality gate:**
+- Surface type named.
+- Primary user and their goal stated.
+- Success condition measurable (e.g. "user lands on docs index and finds the command they need within 3 clicks").
+- At least one constraint named.
+- Human has approved the brief.
+
+---
+
+## Phase 2 — Sketch
+
+**Goal:** Map flows, key screens, and states in text. No visual treatment yet.
+
+**Owner:** design-lead  
+**Consulted:** ux-designer  
+**Command:** `/design:sketch`  
+**Artifact:** `designs/<slug>/sketch.md`
+
+### Procedure
+
+1. Read `design-brief.md`.
+2. Ask `ux-designer` to produce:
+   - Primary flow (Mermaid diagram or step list).
+   - Screen/state inventory (name, purpose, entry condition, exit condition).
+   - Empty / loading / error states for every screen.
+   - Accessibility notes (keyboard order, focus management, ARIA expectations).
+3. Write `sketch.md` using `templates/design-sketch-template.md`, integrating ux-designer's output.
+4. Map every brief goal to where it appears in the sketch.
+5. Gate: no screen is missing its empty/error/loading states.
+
+**Quality gate:**
+- Every screen in the inventory has empty, loading, and error states.
+- Primary flow is a step list or Mermaid diagram (not prose).
+- Accessibility notes exist for every interactive element.
+- Brief goals are covered — missing coverage is a clarification, not an invention.
+
+---
+
+## Phase 3 — Mock
+
+**Goal:** Apply the Specorator visual system to the sketch. Produce a branded, token-correct output.
+
+**Owner:** design-lead  
+**Consulted:** ui-designer, brand-reviewer (optional)  
+**Command:** `/design:mock`  
+**Artifact:** `designs/<slug>/mock.html` (optional) + token decisions recorded in `design-state.md`
+
+### Procedure
+
+1. Read `sketch.md` and re-read `colors_and_type.css` in full.
+2. Ask `ui-designer` to:
+   - Assign a design-system component to each screen element.
+   - Name every token used (color, type, spacing, radius, shadow) by its CSS custom property name.
+   - Write microcopy: headings (sentence-case, period), labels, button copy, error messages.
+   - Flag any element that requires a token not yet in `colors_and_type.css` — propose the addition rather than using a literal.
+3. If the surface warrants it, produce `mock.html`: a static, self-contained HTML file that imports `colors_and_type.css` and renders the key screens. Mock is optional — `design-handoff.md` is the gate artifact.
+4. Optionally, invoke `brand-reviewer` inline: share the diff (or the new HTML) and record its findings in `design-state.md`.
+5. Gate: all token literals resolved; no hex values outside `:root`; no emoji; no icon imports.
+
+**Brand non-negotiables (checked before Phase 3 exits):**
+- Page background: `var(--paper)`. Never `#fff` at page level.
+- `--highlighter` used only for: brand mark, primary CTA, step-number circles, code chips on dark backgrounds.
+- Headlines: sentence-case, end with a period.
+- Zero emoji. Zero icon library imports.
+- Lane coding intact: Define = `--lane-define` (green), Build = `--lane-build` (blue), Ship = `--lane-ship` (gold).
+- Every value resolves to a named token in `colors_and_type.css`; absent tokens are proposed as additions, not invented.
+
+**Quality gate:**
+- ui-designer's component inventory is complete.
+- All token references are named custom properties, not literals.
+- Microcopy exists for every screen element.
+- Brand non-negotiables pass.
+- Any proposed new tokens are flagged for the human's approval.
+
+---
+
+## Phase 4 — Handoff
+
+**Goal:** Produce a spec-quality handoff artifact the engineer (or `/spec:design`) can consume directly.
+
+**Owner:** design-lead  
+**Consulted:** ui-designer  
+**Command:** `/design:handoff`  
+**Artifact:** `designs/<slug>/design-handoff.md`
+
+### Procedure
+
+1. Synthesise `design-brief.md`, `sketch.md`, and Mock phase decisions into `design-handoff.md` using `templates/design-handoff-template.md`.
+2. The handoff must contain:
+   - Surface summary (one paragraph).
+   - Screen inventory with component assignments and token references.
+   - Interaction notes (hover, focus, error, loading states).
+   - Microcopy (all copy, final).
+   - Asset list (SVGs, images — paths in `assets/` or note "placeholder").
+   - Accessibility checklist (contrast, keyboard, ARIA, screen reader copy).
+   - Open questions / known gaps (for the engineer to resolve, not ignore).
+3. Update `design-state.md` to `status: complete`.
```

Addressed in 865189d. Phase 4 procedure step 3 in `.claude/agents/design-lead.md` no longer sets `status: complete`. It now marks the `design-handoff.md` artifact row `complete`, leaves `status: handoff-in-progress`, and records a hand-off note. Step 4 advances to terminal `status: complete` only after the human approves; if the handoff is sent back, status stays at `handoff-in-progress` (or `handoff-in-progress-blocked`). Aligned with the same fix in `.claude/commands/design/handoff.md` from round 2 and the agent's own quality-gate "Human has approved" item.

### Review Comment 3174925822

- Author: chatgpt-codex-connector[bot]
- Path: .claude/agents/design-lead.md
- Line: 4
- Commit: 865189d6bb1fbf4968fc5463bd9af9b427e6ddb6
- Created: 2026-05-01T19:55:14Z
- Updated: 2026-05-01T19:55:14Z
- URL: https://github.com/Luis85/agentic-workflow/pull/167#discussion_r3174925822

```diff
@@ -0,0 +1,182 @@
+---
+name: design-lead
+description: Use at the start of the Design Track (/design:start). Orchestrates ux-designer and ui-designer to produce a brand-compliant design brief, sketch, and handoff artifact for a new user-visible surface. Does not replace Stage 4 (/spec:design) for feature work.
+tools: [Read, Edit, Write]
```

**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Add Agent tool to design-lead frontmatter**

`design-lead` is defined as the orchestrator that must sequence `ux-designer`, `ui-designer`, and optional `brand-reviewer`, and every `/design:*` command delegates that sequencing to this subagent; however, its tool list omits `Agent`, so it cannot actually dispatch those consulted subagents in Claude Code. In practice this either blocks the Design Track flow or forces `design-lead` to violate its own boundary (“do not do specialist work yourself”), so the track cannot execute as documented.

Useful? React with 👍 / 👎.

### Review Comment 3174925824

- Author: chatgpt-codex-connector[bot]
- Path: docs/specorator.md
- Line: 142
- Commit: 865189d6bb1fbf4968fc5463bd9af9b427e6ddb6
- Created: 2026-05-01T19:55:14Z
- Updated: 2026-05-01T19:55:14Z
- URL: https://github.com/Luis85/agentic-workflow/pull/167#discussion_r3174925824

```diff
@@ -135,6 +139,7 @@ Quality gates per stage are summarised below; the full Definition of Done lives
   - **`design-twice`** — explore divergent module shapes when the design has a genuine fork. Produces `design-comparison.md`.
   - **`arc42-baseline`** — for any architecture-significant feature (SaaS, on-premises, embedded, internal tool, library), drive the Arc42 + 12-Factor questionnaire to lock cross-cutting non-functional and operability decisions before Part C. Produces `arc42-questionnaire.md`, files ADRs for accepted key decisions, and feeds `/spec:design` as canonical input. Sections not applicable to the project type are marked `N/A`.
   - **`specorator-design`** — canonical brand source (tokens, voice, iconography rules, UI kit, deck system). Invoke before generating user-visible HTML / CSS / mocks. Lift values from `colors_and_type.css` by token name; never invent colors, weights, radii, or shadows. See [ADR-0016](adr/0016-design-system-as-skill.md).
+  - **Design Track** — when the feature introduces a *new surface* (not just a UI component within an existing surface), run `/design:start <slug>` first. The `design-handoff.md` it produces replaces `ui-designer`'s Part B contribution at Stage 4.
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Align Stage 4 guidance with current /spec:design behavior**

This new guidance says `design-handoff.md` “replaces `ui-designer`’s Part B contribution at Stage 4,” but `/spec:design` still unconditionally spawns `ui-designer` for Part B. That mismatch creates a contradictory workflow: teams following this section may assume Part B is already satisfied after Design Track, while the command still runs a second UI pass, causing duplicated or divergent outputs. Either `/spec:design` needs a design-handoff-aware branch, or this instruction should be softened to avoid claiming replacement today.

Useful? React with 👍 / 👎.

### Review Comment 3174935394

- Author: Luis85
- Path: docs/specorator.md
- Line: 284
- Commit: e270f402e6c256372c5fe661f13f2eb663c5a740
- Created: 2026-05-01T19:57:50Z
- Updated: 2026-05-01T19:57:50Z
- URL: https://github.com/Luis85/agentic-workflow/pull/167#discussion_r3174935394

```diff
@@ -271,6 +277,11 @@ The `orchestrator` agent (or a human) reads `workflow-state.md` and:
 | `/roadmap:align <slug>` | Map stakeholders and prepare team communication |
 | `/roadmap:communicate <slug> [audience]` | Produce and log a focused roadmap update |
 | `/roadmap:review <slug>` | Review roadmap confidence, dependencies, risks, and communication needs |
+| `/design:start <slug>` | Bootstrap a new Design Track workspace |
+| `/design:frame` | Phase 1 — Frame: produce `design-brief.md` |
+| `/design:sketch` | Phase 2 — Sketch: produce `sketch.md` |
+| `/design:mock` | Phase 3 — Mock: assign components + tokens; optionally produce `mock.html` |
+| `/design:handoff` | Phase 4 — Handoff: produce `design-handoff.md` |
```

Stale re-flag (round 4). Files exist on this branch since round 1 (a79a8c7). `ls .claude/commands/design/` returns `frame.md handoff.md mock.md sketch.md start.md`. `check:commands` passes in `npm run verify`. Codex appears to be line-pattern-matching the slash-command map row without reading the rest of the diff.

### Review Comment 3174935823

- Author: Luis85
- Path: .claude/agents/design-lead.md
- Line: 4
- Commit: 865189d6bb1fbf4968fc5463bd9af9b427e6ddb6
- Created: 2026-05-01T19:57:57Z
- Updated: 2026-05-01T19:57:57Z
- URL: https://github.com/Luis85/agentic-workflow/pull/167#discussion_r3174935823

```diff
@@ -0,0 +1,182 @@
+---
+name: design-lead
+description: Use at the start of the Design Track (/design:start). Orchestrates ux-designer and ui-designer to produce a brand-compliant design brief, sketch, and handoff artifact for a new user-visible surface. Does not replace Stage 4 (/spec:design) for feature work.
+tools: [Read, Edit, Write]
```

Addressed in 9430fd4. Frontmatter now reads `tools: [Agent, Read, Edit, Write]` so design-lead can dispatch ux-designer, ui-designer, and the optional brand-reviewer per the procedure for each phase. Good catch — without it the track could not execute as documented.

### Review Comment 3174936406

- Author: Luis85
- Path: docs/specorator.md
- Line: 142
- Commit: 865189d6bb1fbf4968fc5463bd9af9b427e6ddb6
- Created: 2026-05-01T19:58:05Z
- Updated: 2026-05-01T19:58:06Z
- URL: https://github.com/Luis85/agentic-workflow/pull/167#discussion_r3174936406

```diff
@@ -135,6 +139,7 @@ Quality gates per stage are summarised below; the full Definition of Done lives
   - **`design-twice`** — explore divergent module shapes when the design has a genuine fork. Produces `design-comparison.md`.
   - **`arc42-baseline`** — for any architecture-significant feature (SaaS, on-premises, embedded, internal tool, library), drive the Arc42 + 12-Factor questionnaire to lock cross-cutting non-functional and operability decisions before Part C. Produces `arc42-questionnaire.md`, files ADRs for accepted key decisions, and feeds `/spec:design` as canonical input. Sections not applicable to the project type are marked `N/A`.
   - **`specorator-design`** — canonical brand source (tokens, voice, iconography rules, UI kit, deck system). Invoke before generating user-visible HTML / CSS / mocks. Lift values from `colors_and_type.css` by token name; never invent colors, weights, radii, or shadows. See [ADR-0016](adr/0016-design-system-as-skill.md).
+  - **Design Track** — when the feature introduces a *new surface* (not just a UI component within an existing surface), run `/design:start <slug>` first. The `design-handoff.md` it produces replaces `ui-designer`'s Part B contribution at Stage 4.
```

Addressed in 9430fd4. Reworded the Stage 4 pre-design skills bullet: `design-handoff.md` is the canonical input to Part B; `ui-designer` consumes it (component assignments, token references, microcopy, accessibility checklist) rather than redoing the work, and uses Part B only to surface feature-level deltas. Noted that a future ADR will codify a handoff-aware branch in `/spec:design` itself — that change is out of scope for this PR (it would need a parallel patch to `/spec:design` agent procedure + `design.md` template), but the wording no longer claims a replacement that the command does not honor.

### Review Comment 3174954118

- Author: chatgpt-codex-connector[bot]
- Path: .claude/commands/design/handoff.md
- Line: 12
- Commit: 9430fd4025af041883ae97db624c75009f479082
- Created: 2026-05-01T20:02:30Z
- Updated: 2026-05-01T20:02:30Z
- URL: https://github.com/Luis85/agentic-workflow/pull/167#discussion_r3174954118

```diff
@@ -0,0 +1,29 @@
+---
+description: Design Track — Phase 4 (Handoff). Invokes design-lead to sequence ui-designer and produce design-handoff.md, the gate artifact that leaves the track.
+argument-hint: [design-slug]
+allowed-tools: [Agent, Read, Edit, Write]
+model: sonnet
+---
+
+# /design:handoff
+
+Run **Phase 4 — Handoff** of the Design Track. Read [`docs/design-track.md`](../../../docs/design-track.md) §3.4. State machine and field names live in [`templates/design-state-template.md`](../../../templates/design-state-template.md).
+
+1. Resolve the slug from `$1` or by inspecting `designs/` for a `design-state.md` whose `status` is `handoff-in-progress` (or `mock-complete` ready to advance).
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Handle blocked handoff state in slug auto-resolution**

Step 6 explicitly allows setting `status: handoff-in-progress-blocked`, but step 1 only auto-discovers slugs in `handoff-in-progress` (or `mock-complete`). In that blocked scenario, running `/design:handoff` without an explicit slug cannot find the active track, so the phase cannot be resumed through the documented default flow. Include `handoff-in-progress-blocked` in the status filter (and similarly for other phase commands that support `-blocked` states) to keep recovery paths consistent.

Useful? React with 👍 / 👎.

### Review Comment 3174976119

- Author: Luis85
- Path: docs/specorator.md
- Line: 284
- Commit: e270f402e6c256372c5fe661f13f2eb663c5a740
- Created: 2026-05-01T20:07:58Z
- Updated: 2026-05-01T20:07:58Z
- URL: https://github.com/Luis85/agentic-workflow/pull/167#discussion_r3174976119

```diff
@@ -271,6 +277,11 @@ The `orchestrator` agent (or a human) reads `workflow-state.md` and:
 | `/roadmap:align <slug>` | Map stakeholders and prepare team communication |
 | `/roadmap:communicate <slug> [audience]` | Produce and log a focused roadmap update |
 | `/roadmap:review <slug>` | Review roadmap confidence, dependencies, risks, and communication needs |
+| `/design:start <slug>` | Bootstrap a new Design Track workspace |
+| `/design:frame` | Phase 1 — Frame: produce `design-brief.md` |
+| `/design:sketch` | Phase 2 — Sketch: produce `sketch.md` |
+| `/design:mock` | Phase 3 — Mock: assign components + tokens; optionally produce `mock.html` |
+| `/design:handoff` | Phase 4 — Handoff: produce `design-handoff.md` |
```

Stale (round 5, same comment fifth time). Files exist: `.claude/commands/design/{start,frame,sketch,mock,handoff}.md`. Will not reply further on this thread.

### Review Comment 3174976635

- Author: Luis85
- Path: .claude/commands/design/handoff.md
- Line: 12
- Commit: 9430fd4025af041883ae97db624c75009f479082
- Created: 2026-05-01T20:08:06Z
- Updated: 2026-05-01T20:08:06Z
- URL: https://github.com/Luis85/agentic-workflow/pull/167#discussion_r3174976635

```diff
@@ -0,0 +1,29 @@
+---
+description: Design Track — Phase 4 (Handoff). Invokes design-lead to sequence ui-designer and produce design-handoff.md, the gate artifact that leaves the track.
+argument-hint: [design-slug]
+allowed-tools: [Agent, Read, Edit, Write]
+model: sonnet
+---
+
+# /design:handoff
+
+Run **Phase 4 — Handoff** of the Design Track. Read [`docs/design-track.md`](../../../docs/design-track.md) §3.4. State machine and field names live in [`templates/design-state-template.md`](../../../templates/design-state-template.md).
+
+1. Resolve the slug from `$1` or by inspecting `designs/` for a `design-state.md` whose `status` is `handoff-in-progress` (or `mock-complete` ready to advance).
```

Addressed in e270f40. Extended slug auto-discovery in all four phase commands to include the `-blocked` variants:

- frame.md: `frame-in-progress` or `frame-in-progress-blocked` (already had this; clarified pointer to the template's blocked-state convention)
- sketch.md: `sketch-in-progress`, `sketch-in-progress-blocked`, or `frame-complete` (ready to advance)
- mock.md: `mock-in-progress`, `mock-in-progress-blocked`, or `sketch-complete` (ready to advance)
- handoff.md: `handoff-in-progress`, `handoff-in-progress-blocked`, or `mock-complete` (ready to advance)

Resume from a blocked phase via no-arg `/design:*` now finds the active track.

## Raw API Payload

<details>
<summary>JSON snapshot</summary>

```json
{
  "type": "pull_request",
  "item": {
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/167",
    "id": 3615713804,
    "node_id": "PR_kwDOSNUxQM7Xg2oM",
    "html_url": "https://github.com/Luis85/agentic-workflow/pull/167",
    "diff_url": "https://github.com/Luis85/agentic-workflow/pull/167.diff",
    "patch_url": "https://github.com/Luis85/agentic-workflow/pull/167.patch",
    "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167",
    "number": 167,
    "state": "closed",
    "locked": false,
    "title": "feat(design): add Design Track as opt-in first-party workflow",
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
    "body": "## Summary\n\nAdds the **Design Track** as a first-party opt-in workflow at the same level as Discovery, Quality, and Roadmap — the creation-side complement to the brand-reviewer enforcement gate that landed in Phase 3.\n\nPhase 4 of the Specorator Design System integration. See [ADR-0019](docs/adr/0019-add-design-track.md).\n\n## What ships\n\n**New**\n\n- `docs/adr/0019-add-design-track.md` — rationale, options, consequences\n- `docs/design-track.md` — full methodology (Frame → Sketch → Mock → Handoff)\n- `.claude/agents/design-lead.md` — new orchestrating agent; mandatory `specorator-design` read\n- `templates/design-brief-template.md` — Phase 1 gate artifact\n- `templates/design-sketch-template.md` — Phase 2 gate artifact\n- `templates/design-handoff-template.md` — Phase 4 gate artifact\n- `templates/design-state-template.md` — state machine file\n\n**Modified**\n\n- `.claude/agents/ux-designer.md` — Design Track context (brand-aware Frame/Sketch consultation)\n- `.claude/agents/ui-designer.md` — Design Track context (token-only, no hex literals)\n- `docs/specorator.md` — TOC, workflow diagram, optional tracks prose, Stage 4 skills list, agent table, slash command map, new §13 Design Track, renumber §13→§14\n- `docs/adr/README.md` — regenerated ADR index with row 0019\n\n## Phase sequence\n\n| Phase | Owner | Consulted | Gate artifact |\n|---|---|---|---|\n| Frame | design-lead | product-strategist, ux-designer | `design-brief.md` |\n| Sketch | design-lead | ux-designer | `sketch.md` |\n| Mock | design-lead | ui-designer, brand-reviewer (opt.) | token decisions; optional `mock.html` |\n| Handoff | design-lead | ui-designer | `design-handoff.md` |\n\n## What this PR does NOT do\n\n- Does not create a `designs/` directory — created on first track invocation.\n- Does not replace Stage 4 (`/spec:design`) — Design Track is for *surfaces*; Stage 4 is for *features*.\n- Does not make `mock.html` mandatory.\n- Slash commands `/design:*` are documented in `docs/specorator.md` map; command files are not added in this PR.\n\n## Acceptance\n\n- [x] ADR-0019 present and follows template\n- [x] `docs/design-track.md` defines all four phases with quality gates\n- [x] `design-lead.md` lists `specorator-design` as mandatory read\n- [x] `ux-designer.md` + `ui-designer.md` carry Design Track brand-dependency note\n- [x] Four templates present under `templates/`\n- [x] `/design:*` rows present in slash command map\n- [x] §13 added; old §13 renumbered to §14\n- [x] ADR index carries row 0019 (Proposed) — regenerated via `npm run fix:adr-index`\n- [x] `npm run verify` passes locally\n\n## Test plan\n\n- [ ] Reviewer confirms ADR-0019 status reads `Proposed`\n- [ ] Reviewer scans `docs/specorator.md` for §13 placement and §14 anchor consistency\n- [ ] CI verify gate green\n- [ ] Brand-reviewer (if it runs against this diff) flags no token literals\n\n## References\n\n- ADR-0016 — `specorator-design` skill as canonical brand source\n- ADR-0018 — `sites` consumes design-system tokens\n- ADR-0019 — this PR's rationale\n- `docs/integration-plan-design-system.md` — Phase 4 sketch\n- `docs/discovery-track.md` — structural model\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
    "created_at": "2026-05-01T19:32:52Z",
    "updated_at": "2026-05-01T20:15:15Z",
    "closed_at": "2026-05-01T20:15:14Z",
    "merged_at": "2026-05-01T20:15:14Z",
    "merge_commit_sha": "f6d566e0c0541c0f7450ee1be335eb7bdac6ac52",
    "assignees": [],
    "requested_reviewers": [],
    "requested_teams": [],
    "labels": [],
    "milestone": null,
    "draft": false,
    "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/167/commits",
    "review_comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/167/comments",
    "review_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/comments",
    "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/e270f402e6c256372c5fe661f13f2eb663c5a740",
    "head": {
      "label": "Luis85:design-system/phase-4-design-track",
      "ref": "design-system/phase-4-design-track",
      "sha": "e270f402e6c256372c5fe661f13f2eb663c5a740",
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
      "sha": "dbf2cdba1b2ecb0b0bfc1db8fcf3b7e4a0117f10",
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
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/167"
      },
      "html": {
        "href": "https://github.com/Luis85/agentic-workflow/pull/167"
      },
      "issue": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167"
      },
      "comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/comments"
      },
      "review_comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/167/comments"
      },
      "review_comment": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}"
      },
      "commits": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/167/commits"
      },
      "statuses": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/e270f402e6c256372c5fe661f13f2eb663c5a740"
      }
    },
    "author_association": "OWNER",
    "auto_merge": null,
    "assignee": null,
    "active_lock_reason": null,
    "commits": 6,
    "changed_files": 19,
    "additions": 1114,
    "deletions": 4
  },
  "comments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4361248170",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/167#issuecomment-4361248170",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167",
      "id": 4361248170,
      "node_id": "IC_kwDOSNUxQM8AAAABA_Ndqg",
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
      "created_at": "2026-05-01T19:38:14Z",
      "updated_at": "2026-05-01T19:38:14Z",
      "body": "@codex review",
      "author_association": "OWNER",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4361248170/reactions",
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
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4361271767",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/167#issuecomment-4361271767",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167",
      "id": 4361271767,
      "node_id": "IC_kwDOSNUxQM8AAAABA_O51w",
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
      "created_at": "2026-05-01T19:43:49Z",
      "updated_at": "2026-05-01T19:43:49Z",
      "body": "@codex review",
      "author_association": "OWNER",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4361271767/reactions",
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
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4361298578",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/167#issuecomment-4361298578",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167",
      "id": 4361298578,
      "node_id": "IC_kwDOSNUxQM8AAAABA_Qikg",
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
      "created_at": "2026-05-01T19:50:03Z",
      "updated_at": "2026-05-01T19:50:03Z",
      "body": "@codex review",
      "author_association": "OWNER",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4361298578/reactions",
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
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4361334195",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/167#issuecomment-4361334195",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167",
      "id": 4361334195,
      "node_id": "IC_kwDOSNUxQM8AAAABA_Stsw",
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
      "created_at": "2026-05-01T19:58:11Z",
      "updated_at": "2026-05-01T19:58:11Z",
      "body": "@codex review",
      "author_association": "OWNER",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4361334195/reactions",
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
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4361392921",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/167#issuecomment-4361392921",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167",
      "id": 4361392921,
      "node_id": "IC_kwDOSNUxQM8AAAABA_WTGQ",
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
      "created_at": "2026-05-01T20:08:11Z",
      "updated_at": "2026-05-01T20:08:11Z",
      "body": "@codex review",
      "author_association": "OWNER",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4361392921/reactions",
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
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4361406076",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/167#issuecomment-4361406076",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167",
      "id": 4361406076,
      "node_id": "IC_kwDOSNUxQM8AAAABA_XGfA",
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
      "created_at": "2026-05-01T20:11:23Z",
      "updated_at": "2026-05-01T20:11:23Z",
      "body": "Codex Review: Didn't find any major issues. Nice work!\n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "author_association": "NONE",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4361406076/reactions",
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
      "id": 25081641756,
      "node_id": "HRDE_lADOSNUxQM8AAAABBEBYC88AAAAF1vt7HA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25081641756",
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
      "created_at": "2026-05-01T20:15:15Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/167",
        "id": 4366293003,
        "node_id": "PR_kwDOSNUxQM7Xg2oM",
        "number": 167,
        "title": "feat(design): add Design Track as opt-in first-party workflow",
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
        "comments": 6,
        "created_at": "2026-05-01T19:32:52Z",
        "updated_at": "2026-05-01T20:15:15Z",
        "closed_at": "2026-05-01T20:15:14Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/167",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/167",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/167.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/167.patch",
          "merged_at": "2026-05-01T20:15:14Z"
        },
        "body": "## Summary\n\nAdds the **Design Track** as a first-party opt-in workflow at the same level as Discovery, Quality, and Roadmap — the creation-side complement to the brand-reviewer enforcement gate that landed in Phase 3.\n\nPhase 4 of the Specorator Design System integration. See [ADR-0019](docs/adr/0019-add-design-track.md).\n\n## What ships\n\n**New**\n\n- `docs/adr/0019-add-design-track.md` — rationale, options, consequences\n- `docs/design-track.md` — full methodology (Frame → Sketch → Mock → Handoff)\n- `.claude/agents/design-lead.md` — new orchestrating agent; mandatory `specorator-design` read\n- `templates/design-brief-template.md` — Phase 1 gate artifact\n- `templates/design-sketch-template.md` — Phase 2 gate artifact\n- `templates/design-handoff-template.md` — Phase 4 gate artifact\n- `templates/design-state-template.md` — state machine file\n\n**Modified**\n\n- `.claude/agents/ux-designer.md` — Design Track context (brand-aware Frame/Sketch consultation)\n- `.claude/agents/ui-designer.md` — Design Track context (token-only, no hex literals)\n- `docs/specorator.md` — TOC, workflow diagram, optional tracks prose, Stage 4 skills list, agent table, slash command map, new §13 Design Track, renumber §13→§14\n- `docs/adr/README.md` — regenerated ADR index with row 0019\n\n## Phase sequence\n\n| Phase | Owner | Consulted | Gate artifact |\n|---|---|---|---|\n| Frame | design-lead | product-strategist, ux-designer | `design-brief.md` |\n| Sketch | design-lead | ux-designer | `sketch.md` |\n| Mock | design-lead | ui-designer, brand-reviewer (opt.) | token decisions; optional `mock.html` |\n| Handoff | design-lead | ui-designer | `design-handoff.md` |\n\n## What this PR does NOT do\n\n- Does not create a `designs/` directory — created on first track invocation.\n- Does not replace Stage 4 (`/spec:design`) — Design Track is for *surfaces*; Stage 4 is for *features*.\n- Does not make `mock.html` mandatory.\n- Slash commands `/design:*` are documented in `docs/specorator.md` map; command files are not added in this PR.\n\n## Acceptance\n\n- [x] ADR-0019 present and follows template\n- [x] `docs/design-track.md` defines all four phases with quality gates\n- [x] `design-lead.md` lists `specorator-design` as mandatory read\n- [x] `ux-designer.md` + `ui-designer.md` carry Design Track brand-dependency note\n- [x] Four templates present under `templates/`\n- [x] `/design:*` rows present in slash command map\n- [x] §13 added; old §13 renumbered to §14\n- [x] ADR index carries row 0019 (Proposed) — regenerated via `npm run fix:adr-index`\n- [x] `npm run verify` passes locally\n\n## Test plan\n\n- [ ] Reviewer confirms ADR-0019 status reads `Proposed`\n- [ ] Reviewer scans `docs/specorator.md` for §13 placement and §14 anchor consistency\n- [ ] CI verify gate green\n- [ ] Brand-reviewer (if it runs against this diff) flags no token literals\n\n## References\n\n- ADR-0016 — `specorator-design` skill as canonical brand source\n- ADR-0018 — `sites` consumes design-system tokens\n- ADR-0019 — this PR's rationale\n- `docs/integration-plan-design-system.md` — Phase 4 sketch\n- `docs/discovery-track.md` — structural model\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25081641230,
      "node_id": "CE_lADOSNUxQM8AAAABBEBYC88AAAAF1vt5Dg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25081641230",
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
      "created_at": "2026-05-01T20:15:14Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/167",
        "id": 4366293003,
        "node_id": "PR_kwDOSNUxQM7Xg2oM",
        "number": 167,
        "title": "feat(design): add Design Track as opt-in first-party workflow",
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
        "comments": 6,
        "created_at": "2026-05-01T19:32:52Z",
        "updated_at": "2026-05-01T20:15:15Z",
        "closed_at": "2026-05-01T20:15:14Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/167",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/167",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/167.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/167.patch",
          "merged_at": "2026-05-01T20:15:14Z"
        },
        "body": "## Summary\n\nAdds the **Design Track** as a first-party opt-in workflow at the same level as Discovery, Quality, and Roadmap — the creation-side complement to the brand-reviewer enforcement gate that landed in Phase 3.\n\nPhase 4 of the Specorator Design System integration. See [ADR-0019](docs/adr/0019-add-design-track.md).\n\n## What ships\n\n**New**\n\n- `docs/adr/0019-add-design-track.md` — rationale, options, consequences\n- `docs/design-track.md` — full methodology (Frame → Sketch → Mock → Handoff)\n- `.claude/agents/design-lead.md` — new orchestrating agent; mandatory `specorator-design` read\n- `templates/design-brief-template.md` — Phase 1 gate artifact\n- `templates/design-sketch-template.md` — Phase 2 gate artifact\n- `templates/design-handoff-template.md` — Phase 4 gate artifact\n- `templates/design-state-template.md` — state machine file\n\n**Modified**\n\n- `.claude/agents/ux-designer.md` — Design Track context (brand-aware Frame/Sketch consultation)\n- `.claude/agents/ui-designer.md` — Design Track context (token-only, no hex literals)\n- `docs/specorator.md` — TOC, workflow diagram, optional tracks prose, Stage 4 skills list, agent table, slash command map, new §13 Design Track, renumber §13→§14\n- `docs/adr/README.md` — regenerated ADR index with row 0019\n\n## Phase sequence\n\n| Phase | Owner | Consulted | Gate artifact |\n|---|---|---|---|\n| Frame | design-lead | product-strategist, ux-designer | `design-brief.md` |\n| Sketch | design-lead | ux-designer | `sketch.md` |\n| Mock | design-lead | ui-designer, brand-reviewer (opt.) | token decisions; optional `mock.html` |\n| Handoff | design-lead | ui-designer | `design-handoff.md` |\n\n## What this PR does NOT do\n\n- Does not create a `designs/` directory — created on first track invocation.\n- Does not replace Stage 4 (`/spec:design`) — Design Track is for *surfaces*; Stage 4 is for *features*.\n- Does not make `mock.html` mandatory.\n- Slash commands `/design:*` are documented in `docs/specorator.md` map; command files are not added in this PR.\n\n## Acceptance\n\n- [x] ADR-0019 present and follows template\n- [x] `docs/design-track.md` defines all four phases with quality gates\n- [x] `design-lead.md` lists `specorator-design` as mandatory read\n- [x] `ux-designer.md` + `ui-designer.md` carry Design Track brand-dependency note\n- [x] Four templates present under `templates/`\n- [x] `/design:*` rows present in slash command map\n- [x] §13 added; old §13 renumbered to §14\n- [x] ADR index carries row 0019 (Proposed) — regenerated via `npm run fix:adr-index`\n- [x] `npm run verify` passes locally\n\n## Test plan\n\n- [ ] Reviewer confirms ADR-0019 status reads `Proposed`\n- [ ] Reviewer scans `docs/specorator.md` for §13 placement and §14 anchor consistency\n- [ ] CI verify gate green\n- [ ] Brand-reviewer (if it runs against this diff) flags no token literals\n\n## References\n\n- ADR-0016 — `specorator-design` skill as canonical brand source\n- ADR-0018 — `sites` consumes design-system tokens\n- ADR-0019 — this PR's rationale\n- `docs/integration-plan-design-system.md` — Phase 4 sketch\n- `docs/discovery-track.md` — structural model\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25081641198,
      "node_id": "ME_lADOSNUxQM8AAAABBEBYC88AAAAF1vt47g",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25081641198",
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
      "commit_id": "f6d566e0c0541c0f7450ee1be335eb7bdac6ac52",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/f6d566e0c0541c0f7450ee1be335eb7bdac6ac52",
      "created_at": "2026-05-01T20:15:14Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/167",
        "id": 4366293003,
        "node_id": "PR_kwDOSNUxQM7Xg2oM",
        "number": 167,
        "title": "feat(design): add Design Track as opt-in first-party workflow",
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
        "comments": 6,
        "created_at": "2026-05-01T19:32:52Z",
        "updated_at": "2026-05-01T20:15:15Z",
        "closed_at": "2026-05-01T20:15:14Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/167",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/167",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/167.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/167.patch",
          "merged_at": "2026-05-01T20:15:14Z"
        },
        "body": "## Summary\n\nAdds the **Design Track** as a first-party opt-in workflow at the same level as Discovery, Quality, and Roadmap — the creation-side complement to the brand-reviewer enforcement gate that landed in Phase 3.\n\nPhase 4 of the Specorator Design System integration. See [ADR-0019](docs/adr/0019-add-design-track.md).\n\n## What ships\n\n**New**\n\n- `docs/adr/0019-add-design-track.md` — rationale, options, consequences\n- `docs/design-track.md` — full methodology (Frame → Sketch → Mock → Handoff)\n- `.claude/agents/design-lead.md` — new orchestrating agent; mandatory `specorator-design` read\n- `templates/design-brief-template.md` — Phase 1 gate artifact\n- `templates/design-sketch-template.md` — Phase 2 gate artifact\n- `templates/design-handoff-template.md` — Phase 4 gate artifact\n- `templates/design-state-template.md` — state machine file\n\n**Modified**\n\n- `.claude/agents/ux-designer.md` — Design Track context (brand-aware Frame/Sketch consultation)\n- `.claude/agents/ui-designer.md` — Design Track context (token-only, no hex literals)\n- `docs/specorator.md` — TOC, workflow diagram, optional tracks prose, Stage 4 skills list, agent table, slash command map, new §13 Design Track, renumber §13→§14\n- `docs/adr/README.md` — regenerated ADR index with row 0019\n\n## Phase sequence\n\n| Phase | Owner | Consulted | Gate artifact |\n|---|---|---|---|\n| Frame | design-lead | product-strategist, ux-designer | `design-brief.md` |\n| Sketch | design-lead | ux-designer | `sketch.md` |\n| Mock | design-lead | ui-designer, brand-reviewer (opt.) | token decisions; optional `mock.html` |\n| Handoff | design-lead | ui-designer | `design-handoff.md` |\n\n## What this PR does NOT do\n\n- Does not create a `designs/` directory — created on first track invocation.\n- Does not replace Stage 4 (`/spec:design`) — Design Track is for *surfaces*; Stage 4 is for *features*.\n- Does not make `mock.html` mandatory.\n- Slash commands `/design:*` are documented in `docs/specorator.md` map; command files are not added in this PR.\n\n## Acceptance\n\n- [x] ADR-0019 present and follows template\n- [x] `docs/design-track.md` defines all four phases with quality gates\n- [x] `design-lead.md` lists `specorator-design` as mandatory read\n- [x] `ux-designer.md` + `ui-designer.md` carry Design Track brand-dependency note\n- [x] Four templates present under `templates/`\n- [x] `/design:*` rows present in slash command map\n- [x] §13 added; old §13 renumbered to §14\n- [x] ADR index carries row 0019 (Proposed) — regenerated via `npm run fix:adr-index`\n- [x] `npm run verify` passes locally\n\n## Test plan\n\n- [ ] Reviewer confirms ADR-0019 status reads `Proposed`\n- [ ] Reviewer scans `docs/specorator.md` for §13 placement and §14 anchor consistency\n- [ ] CI verify gate green\n- [ ] Brand-reviewer (if it runs against this diff) flags no token literals\n\n## References\n\n- ADR-0016 — `specorator-design` skill as canonical brand source\n- ADR-0018 — `sites` consumes design-system tokens\n- ADR-0019 — this PR's rationale\n- `docs/integration-plan-design-system.md` — Phase 4 sketch\n- `docs/discovery-track.md` — structural model\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25081558547,
      "node_id": "SE_lADOSNUxQM8AAAABBEBYC88AAAAF1vo2Ew",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25081558547",
      "actor": {
        "login": "codex",
        "id": 267193182,
        "node_id": "U_kgDOD-0LXg",
        "avatar_url": "https://avatars.githubusercontent.com/u/267193182?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/codex",
        "html_url": "https://github.com/codex",
        "followers_url": "https://api.github.com/users/codex/followers",
        "following_url": "https://api.github.com/users/codex/following{/other_user}",
        "gists_url": "https://api.github.com/users/codex/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/codex/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/codex/subscriptions",
        "organizations_url": "https://api.github.com/users/codex/orgs",
        "repos_url": "https://api.github.com/users/codex/repos",
        "events_url": "https://api.github.com/users/codex/events{/privacy}",
        "received_events_url": "https://api.github.com/users/codex/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "event": "subscribed",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-05-01T20:11:24Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/167",
        "id": 4366293003,
        "node_id": "PR_kwDOSNUxQM7Xg2oM",
        "number": 167,
        "title": "feat(design): add Design Track as opt-in first-party workflow",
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
        "comments": 6,
        "created_at": "2026-05-01T19:32:52Z",
        "updated_at": "2026-05-01T20:15:15Z",
        "closed_at": "2026-05-01T20:15:14Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/167",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/167",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/167.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/167.patch",
          "merged_at": "2026-05-01T20:15:14Z"
        },
        "body": "## Summary\n\nAdds the **Design Track** as a first-party opt-in workflow at the same level as Discovery, Quality, and Roadmap — the creation-side complement to the brand-reviewer enforcement gate that landed in Phase 3.\n\nPhase 4 of the Specorator Design System integration. See [ADR-0019](docs/adr/0019-add-design-track.md).\n\n## What ships\n\n**New**\n\n- `docs/adr/0019-add-design-track.md` — rationale, options, consequences\n- `docs/design-track.md` — full methodology (Frame → Sketch → Mock → Handoff)\n- `.claude/agents/design-lead.md` — new orchestrating agent; mandatory `specorator-design` read\n- `templates/design-brief-template.md` — Phase 1 gate artifact\n- `templates/design-sketch-template.md` — Phase 2 gate artifact\n- `templates/design-handoff-template.md` — Phase 4 gate artifact\n- `templates/design-state-template.md` — state machine file\n\n**Modified**\n\n- `.claude/agents/ux-designer.md` — Design Track context (brand-aware Frame/Sketch consultation)\n- `.claude/agents/ui-designer.md` — Design Track context (token-only, no hex literals)\n- `docs/specorator.md` — TOC, workflow diagram, optional tracks prose, Stage 4 skills list, agent table, slash command map, new §13 Design Track, renumber §13→§14\n- `docs/adr/README.md` — regenerated ADR index with row 0019\n\n## Phase sequence\n\n| Phase | Owner | Consulted | Gate artifact |\n|---|---|---|---|\n| Frame | design-lead | product-strategist, ux-designer | `design-brief.md` |\n| Sketch | design-lead | ux-designer | `sketch.md` |\n| Mock | design-lead | ui-designer, brand-reviewer (opt.) | token decisions; optional `mock.html` |\n| Handoff | design-lead | ui-designer | `design-handoff.md` |\n\n## What this PR does NOT do\n\n- Does not create a `designs/` directory — created on first track invocation.\n- Does not replace Stage 4 (`/spec:design`) — Design Track is for *surfaces*; Stage 4 is for *features*.\n- Does not make `mock.html` mandatory.\n- Slash commands `/design:*` are documented in `docs/specorator.md` map; command files are not added in this PR.\n\n## Acceptance\n\n- [x] ADR-0019 present and follows template\n- [x] `docs/design-track.md` defines all four phases with quality gates\n- [x] `design-lead.md` lists `specorator-design` as mandatory read\n- [x] `ux-designer.md` + `ui-designer.md` carry Design Track brand-dependency note\n- [x] Four templates present under `templates/`\n- [x] `/design:*` rows present in slash command map\n- [x] §13 added; old §13 renumbered to §14\n- [x] ADR index carries row 0019 (Proposed) — regenerated via `npm run fix:adr-index`\n- [x] `npm run verify` passes locally\n\n## Test plan\n\n- [ ] Reviewer confirms ADR-0019 status reads `Proposed`\n- [ ] Reviewer scans `docs/specorator.md` for §13 placement and §14 anchor consistency\n- [ ] CI verify gate green\n- [ ] Brand-reviewer (if it runs against this diff) flags no token literals\n\n## References\n\n- ADR-0016 — `specorator-design` skill as canonical brand source\n- ADR-0018 — `sites` consumes design-system tokens\n- ADR-0019 — this PR's rationale\n- `docs/integration-plan-design-system.md` — Phase 4 sketch\n- `docs/discovery-track.md` — structural model\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25081558523,
      "node_id": "MEE_lADOSNUxQM8AAAABBEBYC88AAAAF1vo1-w",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25081558523",
      "actor": {
        "login": "codex",
        "id": 267193182,
        "node_id": "U_kgDOD-0LXg",
        "avatar_url": "https://avatars.githubusercontent.com/u/267193182?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/codex",
        "html_url": "https://github.com/codex",
        "followers_url": "https://api.github.com/users/codex/followers",
        "following_url": "https://api.github.com/users/codex/following{/other_user}",
        "gists_url": "https://api.github.com/users/codex/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/codex/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/codex/subscriptions",
        "organizations_url": "https://api.github.com/users/codex/orgs",
        "repos_url": "https://api.github.com/users/codex/repos",
        "events_url": "https://api.github.com/users/codex/events{/privacy}",
        "received_events_url": "https://api.github.com/users/codex/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "event": "mentioned",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-05-01T20:11:24Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/167",
        "id": 4366293003,
        "node_id": "PR_kwDOSNUxQM7Xg2oM",
        "number": 167,
        "title": "feat(design): add Design Track as opt-in first-party workflow",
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
        "comments": 6,
        "created_at": "2026-05-01T19:32:52Z",
        "updated_at": "2026-05-01T20:15:15Z",
        "closed_at": "2026-05-01T20:15:14Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/167",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/167",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/167.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/167.patch",
          "merged_at": "2026-05-01T20:15:14Z"
        },
        "body": "## Summary\n\nAdds the **Design Track** as a first-party opt-in workflow at the same level as Discovery, Quality, and Roadmap — the creation-side complement to the brand-reviewer enforcement gate that landed in Phase 3.\n\nPhase 4 of the Specorator Design System integration. See [ADR-0019](docs/adr/0019-add-design-track.md).\n\n## What ships\n\n**New**\n\n- `docs/adr/0019-add-design-track.md` — rationale, options, consequences\n- `docs/design-track.md` — full methodology (Frame → Sketch → Mock → Handoff)\n- `.claude/agents/design-lead.md` — new orchestrating agent; mandatory `specorator-design` read\n- `templates/design-brief-template.md` — Phase 1 gate artifact\n- `templates/design-sketch-template.md` — Phase 2 gate artifact\n- `templates/design-handoff-template.md` — Phase 4 gate artifact\n- `templates/design-state-template.md` — state machine file\n\n**Modified**\n\n- `.claude/agents/ux-designer.md` — Design Track context (brand-aware Frame/Sketch consultation)\n- `.claude/agents/ui-designer.md` — Design Track context (token-only, no hex literals)\n- `docs/specorator.md` — TOC, workflow diagram, optional tracks prose, Stage 4 skills list, agent table, slash command map, new §13 Design Track, renumber §13→§14\n- `docs/adr/README.md` — regenerated ADR index with row 0019\n\n## Phase sequence\n\n| Phase | Owner | Consulted | Gate artifact |\n|---|---|---|---|\n| Frame | design-lead | product-strategist, ux-designer | `design-brief.md` |\n| Sketch | design-lead | ux-designer | `sketch.md` |\n| Mock | design-lead | ui-designer, brand-reviewer (opt.) | token decisions; optional `mock.html` |\n| Handoff | design-lead | ui-designer | `design-handoff.md` |\n\n## What this PR does NOT do\n\n- Does not create a `designs/` directory — created on first track invocation.\n- Does not replace Stage 4 (`/spec:design`) — Design Track is for *surfaces*; Stage 4 is for *features*.\n- Does not make `mock.html` mandatory.\n- Slash commands `/design:*` are documented in `docs/specorator.md` map; command files are not added in this PR.\n\n## Acceptance\n\n- [x] ADR-0019 present and follows template\n- [x] `docs/design-track.md` defines all four phases with quality gates\n- [x] `design-lead.md` lists `specorator-design` as mandatory read\n- [x] `ux-designer.md` + `ui-designer.md` carry Design Track brand-dependency note\n- [x] Four templates present under `templates/`\n- [x] `/design:*` rows present in slash command map\n- [x] §13 added; old §13 renumbered to §14\n- [x] ADR index carries row 0019 (Proposed) — regenerated via `npm run fix:adr-index`\n- [x] `npm run verify` passes locally\n\n## Test plan\n\n- [ ] Reviewer confirms ADR-0019 status reads `Proposed`\n- [ ] Reviewer scans `docs/specorator.md` for §13 placement and §14 anchor consistency\n- [ ] CI verify gate green\n- [ ] Brand-reviewer (if it runs against this diff) flags no token literals\n\n## References\n\n- ADR-0016 — `specorator-design` skill as canonical brand source\n- ADR-0018 — `sites` consumes design-system tokens\n- ADR-0019 — this PR's rationale\n- `docs/integration-plan-design-system.md` — Phase 4 sketch\n- `docs/discovery-track.md` — structural model\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25081479583,
      "node_id": "SE_lADOSNUxQM8AAAABBEBYC88AAAAF1vkBnw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25081479583",
      "actor": {
        "login": "codex",
        "id": 267193182,
        "node_id": "U_kgDOD-0LXg",
        "avatar_url": "https://avatars.githubusercontent.com/u/267193182?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/codex",
        "html_url": "https://github.com/codex",
        "followers_url": "https://api.github.com/users/codex/followers",
        "following_url": "https://api.github.com/users/codex/following{/other_user}",
        "gists_url": "https://api.github.com/users/codex/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/codex/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/codex/subscriptions",
        "organizations_url": "https://api.github.com/users/codex/orgs",
        "repos_url": "https://api.github.com/users/codex/repos",
        "events_url": "https://api.github.com/users/codex/events{/privacy}",
        "received_events_url": "https://api.github.com/users/codex/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "event": "subscribed",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-05-01T20:08:12Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/167",
        "id": 4366293003,
        "node_id": "PR_kwDOSNUxQM7Xg2oM",
        "number": 167,
        "title": "feat(design): add Design Track as opt-in first-party workflow",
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
        "comments": 6,
        "created_at": "2026-05-01T19:32:52Z",
        "updated_at": "2026-05-01T20:15:15Z",
        "closed_at": "2026-05-01T20:15:14Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/167",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/167",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/167.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/167.patch",
          "merged_at": "2026-05-01T20:15:14Z"
        },
        "body": "## Summary\n\nAdds the **Design Track** as a first-party opt-in workflow at the same level as Discovery, Quality, and Roadmap — the creation-side complement to the brand-reviewer enforcement gate that landed in Phase 3.\n\nPhase 4 of the Specorator Design System integration. See [ADR-0019](docs/adr/0019-add-design-track.md).\n\n## What ships\n\n**New**\n\n- `docs/adr/0019-add-design-track.md` — rationale, options, consequences\n- `docs/design-track.md` — full methodology (Frame → Sketch → Mock → Handoff)\n- `.claude/agents/design-lead.md` — new orchestrating agent; mandatory `specorator-design` read\n- `templates/design-brief-template.md` — Phase 1 gate artifact\n- `templates/design-sketch-template.md` — Phase 2 gate artifact\n- `templates/design-handoff-template.md` — Phase 4 gate artifact\n- `templates/design-state-template.md` — state machine file\n\n**Modified**\n\n- `.claude/agents/ux-designer.md` — Design Track context (brand-aware Frame/Sketch consultation)\n- `.claude/agents/ui-designer.md` — Design Track context (token-only, no hex literals)\n- `docs/specorator.md` — TOC, workflow diagram, optional tracks prose, Stage 4 skills list, agent table, slash command map, new §13 Design Track, renumber §13→§14\n- `docs/adr/README.md` — regenerated ADR index with row 0019\n\n## Phase sequence\n\n| Phase | Owner | Consulted | Gate artifact |\n|---|---|---|---|\n| Frame | design-lead | product-strategist, ux-designer | `design-brief.md` |\n| Sketch | design-lead | ux-designer | `sketch.md` |\n| Mock | design-lead | ui-designer, brand-reviewer (opt.) | token decisions; optional `mock.html` |\n| Handoff | design-lead | ui-designer | `design-handoff.md` |\n\n## What this PR does NOT do\n\n- Does not create a `designs/` directory — created on first track invocation.\n- Does not replace Stage 4 (`/spec:design`) — Design Track is for *surfaces*; Stage 4 is for *features*.\n- Does not make `mock.html` mandatory.\n- Slash commands `/design:*` are documented in `docs/specorator.md` map; command files are not added in this PR.\n\n## Acceptance\n\n- [x] ADR-0019 present and follows template\n- [x] `docs/design-track.md` defines all four phases with quality gates\n- [x] `design-lead.md` lists `specorator-design` as mandatory read\n- [x] `ux-designer.md` + `ui-designer.md` carry Design Track brand-dependency note\n- [x] Four templates present under `templates/`\n- [x] `/design:*` rows present in slash command map\n- [x] §13 added; old §13 renumbered to §14\n- [x] ADR index carries row 0019 (Proposed) — regenerated via `npm run fix:adr-index`\n- [x] `npm run verify` passes locally\n\n## Test plan\n\n- [ ] Reviewer confirms ADR-0019 status reads `Proposed`\n- [ ] Reviewer scans `docs/specorator.md` for §13 placement and §14 anchor consistency\n- [ ] CI verify gate green\n- [ ] Brand-reviewer (if it runs against this diff) flags no token literals\n\n## References\n\n- ADR-0016 — `specorator-design` skill as canonical brand source\n- ADR-0018 — `sites` consumes design-system tokens\n- ADR-0019 — this PR's rationale\n- `docs/integration-plan-design-system.md` — Phase 4 sketch\n- `docs/discovery-track.md` — structural model\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25081479564,
      "node_id": "MEE_lADOSNUxQM8AAAABBEBYC88AAAAF1vkBjA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25081479564",
      "actor": {
        "login": "codex",
        "id": 267193182,
        "node_id": "U_kgDOD-0LXg",
        "avatar_url": "https://avatars.githubusercontent.com/u/267193182?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/codex",
        "html_url": "https://github.com/codex",
        "followers_url": "https://api.github.com/users/codex/followers",
        "following_url": "https://api.github.com/users/codex/following{/other_user}",
        "gists_url": "https://api.github.com/users/codex/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/codex/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/codex/subscriptions",
        "organizations_url": "https://api.github.com/users/codex/orgs",
        "repos_url": "https://api.github.com/users/codex/repos",
        "events_url": "https://api.github.com/users/codex/events{/privacy}",
        "received_events_url": "https://api.github.com/users/codex/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "event": "mentioned",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-05-01T20:08:12Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/167",
        "id": 4366293003,
        "node_id": "PR_kwDOSNUxQM7Xg2oM",
        "number": 167,
        "title": "feat(design): add Design Track as opt-in first-party workflow",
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
        "comments": 6,
        "created_at": "2026-05-01T19:32:52Z",
        "updated_at": "2026-05-01T20:15:15Z",
        "closed_at": "2026-05-01T20:15:14Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/167",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/167",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/167.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/167.patch",
          "merged_at": "2026-05-01T20:15:14Z"
        },
        "body": "## Summary\n\nAdds the **Design Track** as a first-party opt-in workflow at the same level as Discovery, Quality, and Roadmap — the creation-side complement to the brand-reviewer enforcement gate that landed in Phase 3.\n\nPhase 4 of the Specorator Design System integration. See [ADR-0019](docs/adr/0019-add-design-track.md).\n\n## What ships\n\n**New**\n\n- `docs/adr/0019-add-design-track.md` — rationale, options, consequences\n- `docs/design-track.md` — full methodology (Frame → Sketch → Mock → Handoff)\n- `.claude/agents/design-lead.md` — new orchestrating agent; mandatory `specorator-design` read\n- `templates/design-brief-template.md` — Phase 1 gate artifact\n- `templates/design-sketch-template.md` — Phase 2 gate artifact\n- `templates/design-handoff-template.md` — Phase 4 gate artifact\n- `templates/design-state-template.md` — state machine file\n\n**Modified**\n\n- `.claude/agents/ux-designer.md` — Design Track context (brand-aware Frame/Sketch consultation)\n- `.claude/agents/ui-designer.md` — Design Track context (token-only, no hex literals)\n- `docs/specorator.md` — TOC, workflow diagram, optional tracks prose, Stage 4 skills list, agent table, slash command map, new §13 Design Track, renumber §13→§14\n- `docs/adr/README.md` — regenerated ADR index with row 0019\n\n## Phase sequence\n\n| Phase | Owner | Consulted | Gate artifact |\n|---|---|---|---|\n| Frame | design-lead | product-strategist, ux-designer | `design-brief.md` |\n| Sketch | design-lead | ux-designer | `sketch.md` |\n| Mock | design-lead | ui-designer, brand-reviewer (opt.) | token decisions; optional `mock.html` |\n| Handoff | design-lead | ui-designer | `design-handoff.md` |\n\n## What this PR does NOT do\n\n- Does not create a `designs/` directory — created on first track invocation.\n- Does not replace Stage 4 (`/spec:design`) — Design Track is for *surfaces*; Stage 4 is for *features*.\n- Does not make `mock.html` mandatory.\n- Slash commands `/design:*` are documented in `docs/specorator.md` map; command files are not added in this PR.\n\n## Acceptance\n\n- [x] ADR-0019 present and follows template\n- [x] `docs/design-track.md` defines all four phases with quality gates\n- [x] `design-lead.md` lists `specorator-design` as mandatory read\n- [x] `ux-designer.md` + `ui-designer.md` carry Design Track brand-dependency note\n- [x] Four templates present under `templates/`\n- [x] `/design:*` rows present in slash command map\n- [x] §13 added; old §13 renumbered to §14\n- [x] ADR index carries row 0019 (Proposed) — regenerated via `npm run fix:adr-index`\n- [x] `npm run verify` passes locally\n\n## Test plan\n\n- [ ] Reviewer confirms ADR-0019 status reads `Proposed`\n- [ ] Reviewer scans `docs/specorator.md` for §13 placement and §14 anchor consistency\n- [ ] CI verify gate green\n- [ ] Brand-reviewer (if it runs against this diff) flags no token literals\n\n## References\n\n- ADR-0016 — `specorator-design` skill as canonical brand source\n- ADR-0018 — `sites` consumes design-system tokens\n- ADR-0019 — this PR's rationale\n- `docs/integration-plan-design-system.md` — Phase 4 sketch\n- `docs/discovery-track.md` — structural model\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25081470911,
      "node_id": "REFE_lADOSNUxQM8AAAABBEBYC88AAAAF1vjfvw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25081470911",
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
      "commit_id": "e270f402e6c256372c5fe661f13f2eb663c5a740",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/e270f402e6c256372c5fe661f13f2eb663c5a740",
      "created_at": "2026-05-01T20:07:52Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/167",
        "id": 4366293003,
        "node_id": "PR_kwDOSNUxQM7Xg2oM",
        "number": 167,
        "title": "feat(design): add Design Track as opt-in first-party workflow",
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
        "comments": 6,
        "created_at": "2026-05-01T19:32:52Z",
        "updated_at": "2026-05-01T20:15:15Z",
        "closed_at": "2026-05-01T20:15:14Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/167",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/167",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/167.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/167.patch",
          "merged_at": "2026-05-01T20:15:14Z"
        },
        "body": "## Summary\n\nAdds the **Design Track** as a first-party opt-in workflow at the same level as Discovery, Quality, and Roadmap — the creation-side complement to the brand-reviewer enforcement gate that landed in Phase 3.\n\nPhase 4 of the Specorator Design System integration. See [ADR-0019](docs/adr/0019-add-design-track.md).\n\n## What ships\n\n**New**\n\n- `docs/adr/0019-add-design-track.md` — rationale, options, consequences\n- `docs/design-track.md` — full methodology (Frame → Sketch → Mock → Handoff)\n- `.claude/agents/design-lead.md` — new orchestrating agent; mandatory `specorator-design` read\n- `templates/design-brief-template.md` — Phase 1 gate artifact\n- `templates/design-sketch-template.md` — Phase 2 gate artifact\n- `templates/design-handoff-template.md` — Phase 4 gate artifact\n- `templates/design-state-template.md` — state machine file\n\n**Modified**\n\n- `.claude/agents/ux-designer.md` — Design Track context (brand-aware Frame/Sketch consultation)\n- `.claude/agents/ui-designer.md` — Design Track context (token-only, no hex literals)\n- `docs/specorator.md` — TOC, workflow diagram, optional tracks prose, Stage 4 skills list, agent table, slash command map, new §13 Design Track, renumber §13→§14\n- `docs/adr/README.md` — regenerated ADR index with row 0019\n\n## Phase sequence\n\n| Phase | Owner | Consulted | Gate artifact |\n|---|---|---|---|\n| Frame | design-lead | product-strategist, ux-designer | `design-brief.md` |\n| Sketch | design-lead | ux-designer | `sketch.md` |\n| Mock | design-lead | ui-designer, brand-reviewer (opt.) | token decisions; optional `mock.html` |\n| Handoff | design-lead | ui-designer | `design-handoff.md` |\n\n## What this PR does NOT do\n\n- Does not create a `designs/` directory — created on first track invocation.\n- Does not replace Stage 4 (`/spec:design`) — Design Track is for *surfaces*; Stage 4 is for *features*.\n- Does not make `mock.html` mandatory.\n- Slash commands `/design:*` are documented in `docs/specorator.md` map; command files are not added in this PR.\n\n## Acceptance\n\n- [x] ADR-0019 present and follows template\n- [x] `docs/design-track.md` defines all four phases with quality gates\n- [x] `design-lead.md` lists `specorator-design` as mandatory read\n- [x] `ux-designer.md` + `ui-designer.md` carry Design Track brand-dependency note\n- [x] Four templates present under `templates/`\n- [x] `/design:*` rows present in slash command map\n- [x] §13 added; old §13 renumbered to §14\n- [x] ADR index carries row 0019 (Proposed) — regenerated via `npm run fix:adr-index`\n- [x] `npm run verify` passes locally\n\n## Test plan\n\n- [ ] Reviewer confirms ADR-0019 status reads `Proposed`\n- [ ] Reviewer scans `docs/specorator.md` for §13 placement and §14 anchor consistency\n- [ ] CI verify gate green\n- [ ] Brand-reviewer (if it runs against this diff) flags no token literals\n\n## References\n\n- ADR-0016 — `specorator-design` skill as canonical brand source\n- ADR-0018 — `sites` consumes design-system tokens\n- ADR-0019 — this PR's rationale\n- `docs/integration-plan-design-system.md` — Phase 4 sketch\n- `docs/discovery-track.md` — structural model\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25081228953,
      "node_id": "SE_lADOSNUxQM8AAAABBEBYC88AAAAF1vUumQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25081228953",
      "actor": {
        "login": "codex",
        "id": 267193182,
        "node_id": "U_kgDOD-0LXg",
        "avatar_url": "https://avatars.githubusercontent.com/u/267193182?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/codex",
        "html_url": "https://github.com/codex",
        "followers_url": "https://api.github.com/users/codex/followers",
        "following_url": "https://api.github.com/users/codex/following{/other_user}",
        "gists_url": "https://api.github.com/users/codex/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/codex/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/codex/subscriptions",
        "organizations_url": "https://api.github.com/users/codex/orgs",
        "repos_url": "https://api.github.com/users/codex/repos",
        "events_url": "https://api.github.com/users/codex/events{/privacy}",
        "received_events_url": "https://api.github.com/users/codex/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "event": "subscribed",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-05-01T19:58:13Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/167",
        "id": 4366293003,
        "node_id": "PR_kwDOSNUxQM7Xg2oM",
        "number": 167,
        "title": "feat(design): add Design Track as opt-in first-party workflow",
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
        "comments": 6,
        "created_at": "2026-05-01T19:32:52Z",
        "updated_at": "2026-05-01T20:15:15Z",
        "closed_at": "2026-05-01T20:15:14Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/167",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/167",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/167.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/167.patch",
          "merged_at": "2026-05-01T20:15:14Z"
        },
        "body": "## Summary\n\nAdds the **Design Track** as a first-party opt-in workflow at the same level as Discovery, Quality, and Roadmap — the creation-side complement to the brand-reviewer enforcement gate that landed in Phase 3.\n\nPhase 4 of the Specorator Design System integration. See [ADR-0019](docs/adr/0019-add-design-track.md).\n\n## What ships\n\n**New**\n\n- `docs/adr/0019-add-design-track.md` — rationale, options, consequences\n- `docs/design-track.md` — full methodology (Frame → Sketch → Mock → Handoff)\n- `.claude/agents/design-lead.md` — new orchestrating agent; mandatory `specorator-design` read\n- `templates/design-brief-template.md` — Phase 1 gate artifact\n- `templates/design-sketch-template.md` — Phase 2 gate artifact\n- `templates/design-handoff-template.md` — Phase 4 gate artifact\n- `templates/design-state-template.md` — state machine file\n\n**Modified**\n\n- `.claude/agents/ux-designer.md` — Design Track context (brand-aware Frame/Sketch consultation)\n- `.claude/agents/ui-designer.md` — Design Track context (token-only, no hex literals)\n- `docs/specorator.md` — TOC, workflow diagram, optional tracks prose, Stage 4 skills list, agent table, slash command map, new §13 Design Track, renumber §13→§14\n- `docs/adr/README.md` — regenerated ADR index with row 0019\n\n## Phase sequence\n\n| Phase | Owner | Consulted | Gate artifact |\n|---|---|---|---|\n| Frame | design-lead | product-strategist, ux-designer | `design-brief.md` |\n| Sketch | design-lead | ux-designer | `sketch.md` |\n| Mock | design-lead | ui-designer, brand-reviewer (opt.) | token decisions; optional `mock.html` |\n| Handoff | design-lead | ui-designer | `design-handoff.md` |\n\n## What this PR does NOT do\n\n- Does not create a `designs/` directory — created on first track invocation.\n- Does not replace Stage 4 (`/spec:design`) — Design Track is for *surfaces*; Stage 4 is for *features*.\n- Does not make `mock.html` mandatory.\n- Slash commands `/design:*` are documented in `docs/specorator.md` map; command files are not added in this PR.\n\n## Acceptance\n\n- [x] ADR-0019 present and follows template\n- [x] `docs/design-track.md` defines all four phases with quality gates\n- [x] `design-lead.md` lists `specorator-design` as mandatory read\n- [x] `ux-designer.md` + `ui-designer.md` carry Design Track brand-dependency note\n- [x] Four templates present under `templates/`\n- [x] `/design:*` rows present in slash command map\n- [x] §13 added; old §13 renumbered to §14\n- [x] ADR index carries row 0019 (Proposed) — regenerated via `npm run fix:adr-index`\n- [x] `npm run verify` passes locally\n\n## Test plan\n\n- [ ] Reviewer confirms ADR-0019 status reads `Proposed`\n- [ ] Reviewer scans `docs/specorator.md` for §13 placement and §14 anchor consistency\n- [ ] CI verify gate green\n- [ ] Brand-reviewer (if it runs against this diff) flags no token literals\n\n## References\n\n- ADR-0016 — `specorator-design` skill as canonical brand source\n- ADR-0018 — `sites` consumes design-system tokens\n- ADR-0019 — this PR's rationale\n- `docs/integration-plan-design-system.md` — Phase 4 sketch\n- `docs/discovery-track.md` — structural model\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25081228914,
      "node_id": "MEE_lADOSNUxQM8AAAABBEBYC88AAAAF1vUucg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25081228914",
      "actor": {
        "login": "codex",
        "id": 267193182,
        "node_id": "U_kgDOD-0LXg",
        "avatar_url": "https://avatars.githubusercontent.com/u/267193182?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/codex",
        "html_url": "https://github.com/codex",
        "followers_url": "https://api.github.com/users/codex/followers",
        "following_url": "https://api.github.com/users/codex/following{/other_user}",
        "gists_url": "https://api.github.com/users/codex/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/codex/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/codex/subscriptions",
        "organizations_url": "https://api.github.com/users/codex/orgs",
        "repos_url": "https://api.github.com/users/codex/repos",
        "events_url": "https://api.github.com/users/codex/events{/privacy}",
        "received_events_url": "https://api.github.com/users/codex/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "event": "mentioned",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-05-01T19:58:13Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/167",
        "id": 4366293003,
        "node_id": "PR_kwDOSNUxQM7Xg2oM",
        "number": 167,
        "title": "feat(design): add Design Track as opt-in first-party workflow",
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
        "comments": 6,
        "created_at": "2026-05-01T19:32:52Z",
        "updated_at": "2026-05-01T20:15:15Z",
        "closed_at": "2026-05-01T20:15:14Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/167",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/167",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/167.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/167.patch",
          "merged_at": "2026-05-01T20:15:14Z"
        },
        "body": "## Summary\n\nAdds the **Design Track** as a first-party opt-in workflow at the same level as Discovery, Quality, and Roadmap — the creation-side complement to the brand-reviewer enforcement gate that landed in Phase 3.\n\nPhase 4 of the Specorator Design System integration. See [ADR-0019](docs/adr/0019-add-design-track.md).\n\n## What ships\n\n**New**\n\n- `docs/adr/0019-add-design-track.md` — rationale, options, consequences\n- `docs/design-track.md` — full methodology (Frame → Sketch → Mock → Handoff)\n- `.claude/agents/design-lead.md` — new orchestrating agent; mandatory `specorator-design` read\n- `templates/design-brief-template.md` — Phase 1 gate artifact\n- `templates/design-sketch-template.md` — Phase 2 gate artifact\n- `templates/design-handoff-template.md` — Phase 4 gate artifact\n- `templates/design-state-template.md` — state machine file\n\n**Modified**\n\n- `.claude/agents/ux-designer.md` — Design Track context (brand-aware Frame/Sketch consultation)\n- `.claude/agents/ui-designer.md` — Design Track context (token-only, no hex literals)\n- `docs/specorator.md` — TOC, workflow diagram, optional tracks prose, Stage 4 skills list, agent table, slash command map, new §13 Design Track, renumber §13→§14\n- `docs/adr/README.md` — regenerated ADR index with row 0019\n\n## Phase sequence\n\n| Phase | Owner | Consulted | Gate artifact |\n|---|---|---|---|\n| Frame | design-lead | product-strategist, ux-designer | `design-brief.md` |\n| Sketch | design-lead | ux-designer | `sketch.md` |\n| Mock | design-lead | ui-designer, brand-reviewer (opt.) | token decisions; optional `mock.html` |\n| Handoff | design-lead | ui-designer | `design-handoff.md` |\n\n## What this PR does NOT do\n\n- Does not create a `designs/` directory — created on first track invocation.\n- Does not replace Stage 4 (`/spec:design`) — Design Track is for *surfaces*; Stage 4 is for *features*.\n- Does not make `mock.html` mandatory.\n- Slash commands `/design:*` are documented in `docs/specorator.md` map; command files are not added in this PR.\n\n## Acceptance\n\n- [x] ADR-0019 present and follows template\n- [x] `docs/design-track.md` defines all four phases with quality gates\n- [x] `design-lead.md` lists `specorator-design` as mandatory read\n- [x] `ux-designer.md` + `ui-designer.md` carry Design Track brand-dependency note\n- [x] Four templates present under `templates/`\n- [x] `/design:*` rows present in slash command map\n- [x] §13 added; old §13 renumbered to §14\n- [x] ADR index carries row 0019 (Proposed) — regenerated via `npm run fix:adr-index`\n- [x] `npm run verify` passes locally\n\n## Test plan\n\n- [ ] Reviewer confirms ADR-0019 status reads `Proposed`\n- [ ] Reviewer scans `docs/specorator.md` for §13 placement and §14 anchor consistency\n- [ ] CI verify gate green\n- [ ] Brand-reviewer (if it runs against this diff) flags no token literals\n\n## References\n\n- ADR-0016 — `specorator-design` skill as canonical brand source\n- ADR-0018 — `sites` consumes design-system tokens\n- ADR-0019 — this PR's rationale\n- `docs/integration-plan-design-system.md` — Phase 4 sketch\n- `docs/discovery-track.md` — structural model\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25081214982,
      "node_id": "REFE_lADOSNUxQM8AAAABBEBYC88AAAAF1vT4Bg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25081214982",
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
      "commit_id": "9430fd4025af041883ae97db624c75009f479082",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/9430fd4025af041883ae97db624c75009f479082",
      "created_at": "2026-05-01T19:57:44Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/167",
        "id": 4366293003,
        "node_id": "PR_kwDOSNUxQM7Xg2oM",
        "number": 167,
        "title": "feat(design): add Design Track as opt-in first-party workflow",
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
        "comments": 6,
        "created_at": "2026-05-01T19:32:52Z",
        "updated_at": "2026-05-01T20:15:15Z",
        "closed_at": "2026-05-01T20:15:14Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/167",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/167",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/167.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/167.patch",
          "merged_at": "2026-05-01T20:15:14Z"
        },
        "body": "## Summary\n\nAdds the **Design Track** as a first-party opt-in workflow at the same level as Discovery, Quality, and Roadmap — the creation-side complement to the brand-reviewer enforcement gate that landed in Phase 3.\n\nPhase 4 of the Specorator Design System integration. See [ADR-0019](docs/adr/0019-add-design-track.md).\n\n## What ships\n\n**New**\n\n- `docs/adr/0019-add-design-track.md` — rationale, options, consequences\n- `docs/design-track.md` — full methodology (Frame → Sketch → Mock → Handoff)\n- `.claude/agents/design-lead.md` — new orchestrating agent; mandatory `specorator-design` read\n- `templates/design-brief-template.md` — Phase 1 gate artifact\n- `templates/design-sketch-template.md` — Phase 2 gate artifact\n- `templates/design-handoff-template.md` — Phase 4 gate artifact\n- `templates/design-state-template.md` — state machine file\n\n**Modified**\n\n- `.claude/agents/ux-designer.md` — Design Track context (brand-aware Frame/Sketch consultation)\n- `.claude/agents/ui-designer.md` — Design Track context (token-only, no hex literals)\n- `docs/specorator.md` — TOC, workflow diagram, optional tracks prose, Stage 4 skills list, agent table, slash command map, new §13 Design Track, renumber §13→§14\n- `docs/adr/README.md` — regenerated ADR index with row 0019\n\n## Phase sequence\n\n| Phase | Owner | Consulted | Gate artifact |\n|---|---|---|---|\n| Frame | design-lead | product-strategist, ux-designer | `design-brief.md` |\n| Sketch | design-lead | ux-designer | `sketch.md` |\n| Mock | design-lead | ui-designer, brand-reviewer (opt.) | token decisions; optional `mock.html` |\n| Handoff | design-lead | ui-designer | `design-handoff.md` |\n\n## What this PR does NOT do\n\n- Does not create a `designs/` directory — created on first track invocation.\n- Does not replace Stage 4 (`/spec:design`) — Design Track is for *surfaces*; Stage 4 is for *features*.\n- Does not make `mock.html` mandatory.\n- Slash commands `/design:*` are documented in `docs/specorator.md` map; command files are not added in this PR.\n\n## Acceptance\n\n- [x] ADR-0019 present and follows template\n- [x] `docs/design-track.md` defines all four phases with quality gates\n- [x] `design-lead.md` lists `specorator-design` as mandatory read\n- [x] `ux-designer.md` + `ui-designer.md` carry Design Track brand-dependency note\n- [x] Four templates present under `templates/`\n- [x] `/design:*` rows present in slash command map\n- [x] §13 added; old §13 renumbered to §14\n- [x] ADR index carries row 0019 (Proposed) — regenerated via `npm run fix:adr-index`\n- [x] `npm run verify` passes locally\n\n## Test plan\n\n- [ ] Reviewer confirms ADR-0019 status reads `Proposed`\n- [ ] Reviewer scans `docs/specorator.md` for §13 placement and §14 anchor consistency\n- [ ] CI verify gate green\n- [ ] Brand-reviewer (if it runs against this diff) flags no token literals\n\n## References\n\n- ADR-0016 — `specorator-design` skill as canonical brand source\n- ADR-0018 — `sites` consumes design-system tokens\n- ADR-0019 — this PR's rationale\n- `docs/integration-plan-design-system.md` — Phase 4 sketch\n- `docs/discovery-track.md` — structural model\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25081022680,
      "node_id": "SE_lADOSNUxQM8AAAABBEBYC88AAAAF1vII2A",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25081022680",
      "actor": {
        "login": "codex",
        "id": 267193182,
        "node_id": "U_kgDOD-0LXg",
        "avatar_url": "https://avatars.githubusercontent.com/u/267193182?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/codex",
        "html_url": "https://github.com/codex",
        "followers_url": "https://api.github.com/users/codex/followers",
        "following_url": "https://api.github.com/users/codex/following{/other_user}",
        "gists_url": "https://api.github.com/users/codex/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/codex/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/codex/subscriptions",
        "organizations_url": "https://api.github.com/users/codex/orgs",
        "repos_url": "https://api.github.com/users/codex/repos",
        "events_url": "https://api.github.com/users/codex/events{/privacy}",
        "received_events_url": "https://api.github.com/users/codex/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "event": "subscribed",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-05-01T19:50:04Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/167",
        "id": 4366293003,
        "node_id": "PR_kwDOSNUxQM7Xg2oM",
        "number": 167,
        "title": "feat(design): add Design Track as opt-in first-party workflow",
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
        "comments": 6,
        "created_at": "2026-05-01T19:32:52Z",
        "updated_at": "2026-05-01T20:15:15Z",
        "closed_at": "2026-05-01T20:15:14Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/167",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/167",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/167.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/167.patch",
          "merged_at": "2026-05-01T20:15:14Z"
        },
        "body": "## Summary\n\nAdds the **Design Track** as a first-party opt-in workflow at the same level as Discovery, Quality, and Roadmap — the creation-side complement to the brand-reviewer enforcement gate that landed in Phase 3.\n\nPhase 4 of the Specorator Design System integration. See [ADR-0019](docs/adr/0019-add-design-track.md).\n\n## What ships\n\n**New**\n\n- `docs/adr/0019-add-design-track.md` — rationale, options, consequences\n- `docs/design-track.md` — full methodology (Frame → Sketch → Mock → Handoff)\n- `.claude/agents/design-lead.md` — new orchestrating agent; mandatory `specorator-design` read\n- `templates/design-brief-template.md` — Phase 1 gate artifact\n- `templates/design-sketch-template.md` — Phase 2 gate artifact\n- `templates/design-handoff-template.md` — Phase 4 gate artifact\n- `templates/design-state-template.md` — state machine file\n\n**Modified**\n\n- `.claude/agents/ux-designer.md` — Design Track context (brand-aware Frame/Sketch consultation)\n- `.claude/agents/ui-designer.md` — Design Track context (token-only, no hex literals)\n- `docs/specorator.md` — TOC, workflow diagram, optional tracks prose, Stage 4 skills list, agent table, slash command map, new §13 Design Track, renumber §13→§14\n- `docs/adr/README.md` — regenerated ADR index with row 0019\n\n## Phase sequence\n\n| Phase | Owner | Consulted | Gate artifact |\n|---|---|---|---|\n| Frame | design-lead | product-strategist, ux-designer | `design-brief.md` |\n| Sketch | design-lead | ux-designer | `sketch.md` |\n| Mock | design-lead | ui-designer, brand-reviewer (opt.) | token decisions; optional `mock.html` |\n| Handoff | design-lead | ui-designer | `design-handoff.md` |\n\n## What this PR does NOT do\n\n- Does not create a `designs/` directory — created on first track invocation.\n- Does not replace Stage 4 (`/spec:design`) — Design Track is for *surfaces*; Stage 4 is for *features*.\n- Does not make `mock.html` mandatory.\n- Slash commands `/design:*` are documented in `docs/specorator.md` map; command files are not added in this PR.\n\n## Acceptance\n\n- [x] ADR-0019 present and follows template\n- [x] `docs/design-track.md` defines all four phases with quality gates\n- [x] `design-lead.md` lists `specorator-design` as mandatory read\n- [x] `ux-designer.md` + `ui-designer.md` carry Design Track brand-dependency note\n- [x] Four templates present under `templates/`\n- [x] `/design:*` rows present in slash command map\n- [x] §13 added; old §13 renumbered to §14\n- [x] ADR index carries row 0019 (Proposed) — regenerated via `npm run fix:adr-index`\n- [x] `npm run verify` passes locally\n\n## Test plan\n\n- [ ] Reviewer confirms ADR-0019 status reads `Proposed`\n- [ ] Reviewer scans `docs/specorator.md` for §13 placement and §14 anchor consistency\n- [ ] CI verify gate green\n- [ ] Brand-reviewer (if it runs against this diff) flags no token literals\n\n## References\n\n- ADR-0016 — `specorator-design` skill as canonical brand source\n- ADR-0018 — `sites` consumes design-system tokens\n- ADR-0019 — this PR's rationale\n- `docs/integration-plan-design-system.md` — Phase 4 sketch\n- `docs/discovery-track.md` — structural model\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25081022626,
      "node_id": "MEE_lADOSNUxQM8AAAABBEBYC88AAAAF1vIIog",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25081022626",
      "actor": {
        "login": "codex",
        "id": 267193182,
        "node_id": "U_kgDOD-0LXg",
        "avatar_url": "https://avatars.githubusercontent.com/u/267193182?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/codex",
        "html_url": "https://github.com/codex",
        "followers_url": "https://api.github.com/users/codex/followers",
        "following_url": "https://api.github.com/users/codex/following{/other_user}",
        "gists_url": "https://api.github.com/users/codex/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/codex/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/codex/subscriptions",
        "organizations_url": "https://api.github.com/users/codex/orgs",
        "repos_url": "https://api.github.com/users/codex/repos",
        "events_url": "https://api.github.com/users/codex/events{/privacy}",
        "received_events_url": "https://api.github.com/users/codex/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "event": "mentioned",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-05-01T19:50:04Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/167",
        "id": 4366293003,
        "node_id": "PR_kwDOSNUxQM7Xg2oM",
        "number": 167,
        "title": "feat(design): add Design Track as opt-in first-party workflow",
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
        "comments": 6,
        "created_at": "2026-05-01T19:32:52Z",
        "updated_at": "2026-05-01T20:15:15Z",
        "closed_at": "2026-05-01T20:15:14Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/167",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/167",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/167.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/167.patch",
          "merged_at": "2026-05-01T20:15:14Z"
        },
        "body": "## Summary\n\nAdds the **Design Track** as a first-party opt-in workflow at the same level as Discovery, Quality, and Roadmap — the creation-side complement to the brand-reviewer enforcement gate that landed in Phase 3.\n\nPhase 4 of the Specorator Design System integration. See [ADR-0019](docs/adr/0019-add-design-track.md).\n\n## What ships\n\n**New**\n\n- `docs/adr/0019-add-design-track.md` — rationale, options, consequences\n- `docs/design-track.md` — full methodology (Frame → Sketch → Mock → Handoff)\n- `.claude/agents/design-lead.md` — new orchestrating agent; mandatory `specorator-design` read\n- `templates/design-brief-template.md` — Phase 1 gate artifact\n- `templates/design-sketch-template.md` — Phase 2 gate artifact\n- `templates/design-handoff-template.md` — Phase 4 gate artifact\n- `templates/design-state-template.md` — state machine file\n\n**Modified**\n\n- `.claude/agents/ux-designer.md` — Design Track context (brand-aware Frame/Sketch consultation)\n- `.claude/agents/ui-designer.md` — Design Track context (token-only, no hex literals)\n- `docs/specorator.md` — TOC, workflow diagram, optional tracks prose, Stage 4 skills list, agent table, slash command map, new §13 Design Track, renumber §13→§14\n- `docs/adr/README.md` — regenerated ADR index with row 0019\n\n## Phase sequence\n\n| Phase | Owner | Consulted | Gate artifact |\n|---|---|---|---|\n| Frame | design-lead | product-strategist, ux-designer | `design-brief.md` |\n| Sketch | design-lead | ux-designer | `sketch.md` |\n| Mock | design-lead | ui-designer, brand-reviewer (opt.) | token decisions; optional `mock.html` |\n| Handoff | design-lead | ui-designer | `design-handoff.md` |\n\n## What this PR does NOT do\n\n- Does not create a `designs/` directory — created on first track invocation.\n- Does not replace Stage 4 (`/spec:design`) — Design Track is for *surfaces*; Stage 4 is for *features*.\n- Does not make `mock.html` mandatory.\n- Slash commands `/design:*` are documented in `docs/specorator.md` map; command files are not added in this PR.\n\n## Acceptance\n\n- [x] ADR-0019 present and follows template\n- [x] `docs/design-track.md` defines all four phases with quality gates\n- [x] `design-lead.md` lists `specorator-design` as mandatory read\n- [x] `ux-designer.md` + `ui-designer.md` carry Design Track brand-dependency note\n- [x] Four templates present under `templates/`\n- [x] `/design:*` rows present in slash command map\n- [x] §13 added; old §13 renumbered to §14\n- [x] ADR index carries row 0019 (Proposed) — regenerated via `npm run fix:adr-index`\n- [x] `npm run verify` passes locally\n\n## Test plan\n\n- [ ] Reviewer confirms ADR-0019 status reads `Proposed`\n- [ ] Reviewer scans `docs/specorator.md` for §13 placement and §14 anchor consistency\n- [ ] CI verify gate green\n- [ ] Brand-reviewer (if it runs against this diff) flags no token literals\n\n## References\n\n- ADR-0016 — `specorator-design` skill as canonical brand source\n- ADR-0018 — `sites` consumes design-system tokens\n- ADR-0019 — this PR's rationale\n- `docs/integration-plan-design-system.md` — Phase 4 sketch\n- `docs/discovery-track.md` — structural model\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25081011832,
      "node_id": "REFE_lADOSNUxQM8AAAABBEBYC88AAAAF1vHeeA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25081011832",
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
      "commit_id": "865189d6bb1fbf4968fc5463bd9af9b427e6ddb6",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/865189d6bb1fbf4968fc5463bd9af9b427e6ddb6",
      "created_at": "2026-05-01T19:49:40Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/167",
        "id": 4366293003,
        "node_id": "PR_kwDOSNUxQM7Xg2oM",
        "number": 167,
        "title": "feat(design): add Design Track as opt-in first-party workflow",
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
        "comments": 6,
        "created_at": "2026-05-01T19:32:52Z",
        "updated_at": "2026-05-01T20:15:15Z",
        "closed_at": "2026-05-01T20:15:14Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/167",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/167",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/167.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/167.patch",
          "merged_at": "2026-05-01T20:15:14Z"
        },
        "body": "## Summary\n\nAdds the **Design Track** as a first-party opt-in workflow at the same level as Discovery, Quality, and Roadmap — the creation-side complement to the brand-reviewer enforcement gate that landed in Phase 3.\n\nPhase 4 of the Specorator Design System integration. See [ADR-0019](docs/adr/0019-add-design-track.md).\n\n## What ships\n\n**New**\n\n- `docs/adr/0019-add-design-track.md` — rationale, options, consequences\n- `docs/design-track.md` — full methodology (Frame → Sketch → Mock → Handoff)\n- `.claude/agents/design-lead.md` — new orchestrating agent; mandatory `specorator-design` read\n- `templates/design-brief-template.md` — Phase 1 gate artifact\n- `templates/design-sketch-template.md` — Phase 2 gate artifact\n- `templates/design-handoff-template.md` — Phase 4 gate artifact\n- `templates/design-state-template.md` — state machine file\n\n**Modified**\n\n- `.claude/agents/ux-designer.md` — Design Track context (brand-aware Frame/Sketch consultation)\n- `.claude/agents/ui-designer.md` — Design Track context (token-only, no hex literals)\n- `docs/specorator.md` — TOC, workflow diagram, optional tracks prose, Stage 4 skills list, agent table, slash command map, new §13 Design Track, renumber §13→§14\n- `docs/adr/README.md` — regenerated ADR index with row 0019\n\n## Phase sequence\n\n| Phase | Owner | Consulted | Gate artifact |\n|---|---|---|---|\n| Frame | design-lead | product-strategist, ux-designer | `design-brief.md` |\n| Sketch | design-lead | ux-designer | `sketch.md` |\n| Mock | design-lead | ui-designer, brand-reviewer (opt.) | token decisions; optional `mock.html` |\n| Handoff | design-lead | ui-designer | `design-handoff.md` |\n\n## What this PR does NOT do\n\n- Does not create a `designs/` directory — created on first track invocation.\n- Does not replace Stage 4 (`/spec:design`) — Design Track is for *surfaces*; Stage 4 is for *features*.\n- Does not make `mock.html` mandatory.\n- Slash commands `/design:*` are documented in `docs/specorator.md` map; command files are not added in this PR.\n\n## Acceptance\n\n- [x] ADR-0019 present and follows template\n- [x] `docs/design-track.md` defines all four phases with quality gates\n- [x] `design-lead.md` lists `specorator-design` as mandatory read\n- [x] `ux-designer.md` + `ui-designer.md` carry Design Track brand-dependency note\n- [x] Four templates present under `templates/`\n- [x] `/design:*` rows present in slash command map\n- [x] §13 added; old §13 renumbered to §14\n- [x] ADR index carries row 0019 (Proposed) — regenerated via `npm run fix:adr-index`\n- [x] `npm run verify` passes locally\n\n## Test plan\n\n- [ ] Reviewer confirms ADR-0019 status reads `Proposed`\n- [ ] Reviewer scans `docs/specorator.md` for §13 placement and §14 anchor consistency\n- [ ] CI verify gate green\n- [ ] Brand-reviewer (if it runs against this diff) flags no token literals\n\n## References\n\n- ADR-0016 — `specorator-design` skill as canonical brand source\n- ADR-0018 — `sites` consumes design-system tokens\n- ADR-0019 — this PR's rationale\n- `docs/integration-plan-design-system.md` — Phase 4 sketch\n- `docs/discovery-track.md` — structural model\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25080867582,
      "node_id": "SE_lADOSNUxQM8AAAABBEBYC88AAAAF1u-q_g",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25080867582",
      "actor": {
        "login": "codex",
        "id": 267193182,
        "node_id": "U_kgDOD-0LXg",
        "avatar_url": "https://avatars.githubusercontent.com/u/267193182?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/codex",
        "html_url": "https://github.com/codex",
        "followers_url": "https://api.github.com/users/codex/followers",
        "following_url": "https://api.github.com/users/codex/following{/other_user}",
        "gists_url": "https://api.github.com/users/codex/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/codex/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/codex/subscriptions",
        "organizations_url": "https://api.github.com/users/codex/orgs",
        "repos_url": "https://api.github.com/users/codex/repos",
        "events_url": "https://api.github.com/users/codex/events{/privacy}",
        "received_events_url": "https://api.github.com/users/codex/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "event": "subscribed",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-05-01T19:43:51Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/167",
        "id": 4366293003,
        "node_id": "PR_kwDOSNUxQM7Xg2oM",
        "number": 167,
        "title": "feat(design): add Design Track as opt-in first-party workflow",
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
        "comments": 6,
        "created_at": "2026-05-01T19:32:52Z",
        "updated_at": "2026-05-01T20:15:15Z",
        "closed_at": "2026-05-01T20:15:14Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/167",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/167",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/167.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/167.patch",
          "merged_at": "2026-05-01T20:15:14Z"
        },
        "body": "## Summary\n\nAdds the **Design Track** as a first-party opt-in workflow at the same level as Discovery, Quality, and Roadmap — the creation-side complement to the brand-reviewer enforcement gate that landed in Phase 3.\n\nPhase 4 of the Specorator Design System integration. See [ADR-0019](docs/adr/0019-add-design-track.md).\n\n## What ships\n\n**New**\n\n- `docs/adr/0019-add-design-track.md` — rationale, options, consequences\n- `docs/design-track.md` — full methodology (Frame → Sketch → Mock → Handoff)\n- `.claude/agents/design-lead.md` — new orchestrating agent; mandatory `specorator-design` read\n- `templates/design-brief-template.md` — Phase 1 gate artifact\n- `templates/design-sketch-template.md` — Phase 2 gate artifact\n- `templates/design-handoff-template.md` — Phase 4 gate artifact\n- `templates/design-state-template.md` — state machine file\n\n**Modified**\n\n- `.claude/agents/ux-designer.md` — Design Track context (brand-aware Frame/Sketch consultation)\n- `.claude/agents/ui-designer.md` — Design Track context (token-only, no hex literals)\n- `docs/specorator.md` — TOC, workflow diagram, optional tracks prose, Stage 4 skills list, agent table, slash command map, new §13 Design Track, renumber §13→§14\n- `docs/adr/README.md` — regenerated ADR index with row 0019\n\n## Phase sequence\n\n| Phase | Owner | Consulted | Gate artifact |\n|---|---|---|---|\n| Frame | design-lead | product-strategist, ux-designer | `design-brief.md` |\n| Sketch | design-lead | ux-designer | `sketch.md` |\n| Mock | design-lead | ui-designer, brand-reviewer (opt.) | token decisions; optional `mock.html` |\n| Handoff | design-lead | ui-designer | `design-handoff.md` |\n\n## What this PR does NOT do\n\n- Does not create a `designs/` directory — created on first track invocation.\n- Does not replace Stage 4 (`/spec:design`) — Design Track is for *surfaces*; Stage 4 is for *features*.\n- Does not make `mock.html` mandatory.\n- Slash commands `/design:*` are documented in `docs/specorator.md` map; command files are not added in this PR.\n\n## Acceptance\n\n- [x] ADR-0019 present and follows template\n- [x] `docs/design-track.md` defines all four phases with quality gates\n- [x] `design-lead.md` lists `specorator-design` as mandatory read\n- [x] `ux-designer.md` + `ui-designer.md` carry Design Track brand-dependency note\n- [x] Four templates present under `templates/`\n- [x] `/design:*` rows present in slash command map\n- [x] §13 added; old §13 renumbered to §14\n- [x] ADR index carries row 0019 (Proposed) — regenerated via `npm run fix:adr-index`\n- [x] `npm run verify` passes locally\n\n## Test plan\n\n- [ ] Reviewer confirms ADR-0019 status reads `Proposed`\n- [ ] Reviewer scans `docs/specorator.md` for §13 placement and §14 anchor consistency\n- [ ] CI verify gate green\n- [ ] Brand-reviewer (if it runs against this diff) flags no token literals\n\n## References\n\n- ADR-0016 — `specorator-design` skill as canonical brand source\n- ADR-0018 — `sites` consumes design-system tokens\n- ADR-0019 — this PR's rationale\n- `docs/integration-plan-design-system.md` — Phase 4 sketch\n- `docs/discovery-track.md` — structural model\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25080867552,
      "node_id": "MEE_lADOSNUxQM8AAAABBEBYC88AAAAF1u-q4A",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25080867552",
      "actor": {
        "login": "codex",
        "id": 267193182,
        "node_id": "U_kgDOD-0LXg",
        "avatar_url": "https://avatars.githubusercontent.com/u/267193182?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/codex",
        "html_url": "https://github.com/codex",
        "followers_url": "https://api.github.com/users/codex/followers",
        "following_url": "https://api.github.com/users/codex/following{/other_user}",
        "gists_url": "https://api.github.com/users/codex/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/codex/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/codex/subscriptions",
        "organizations_url": "https://api.github.com/users/codex/orgs",
        "repos_url": "https://api.github.com/users/codex/repos",
        "events_url": "https://api.github.com/users/codex/events{/privacy}",
        "received_events_url": "https://api.github.com/users/codex/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "event": "mentioned",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-05-01T19:43:50Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/167",
        "id": 4366293003,
        "node_id": "PR_kwDOSNUxQM7Xg2oM",
        "number": 167,
        "title": "feat(design): add Design Track as opt-in first-party workflow",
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
        "comments": 6,
        "created_at": "2026-05-01T19:32:52Z",
        "updated_at": "2026-05-01T20:15:15Z",
        "closed_at": "2026-05-01T20:15:14Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/167",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/167",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/167.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/167.patch",
          "merged_at": "2026-05-01T20:15:14Z"
        },
        "body": "## Summary\n\nAdds the **Design Track** as a first-party opt-in workflow at the same level as Discovery, Quality, and Roadmap — the creation-side complement to the brand-reviewer enforcement gate that landed in Phase 3.\n\nPhase 4 of the Specorator Design System integration. See [ADR-0019](docs/adr/0019-add-design-track.md).\n\n## What ships\n\n**New**\n\n- `docs/adr/0019-add-design-track.md` — rationale, options, consequences\n- `docs/design-track.md` — full methodology (Frame → Sketch → Mock → Handoff)\n- `.claude/agents/design-lead.md` — new orchestrating agent; mandatory `specorator-design` read\n- `templates/design-brief-template.md` — Phase 1 gate artifact\n- `templates/design-sketch-template.md` — Phase 2 gate artifact\n- `templates/design-handoff-template.md` — Phase 4 gate artifact\n- `templates/design-state-template.md` — state machine file\n\n**Modified**\n\n- `.claude/agents/ux-designer.md` — Design Track context (brand-aware Frame/Sketch consultation)\n- `.claude/agents/ui-designer.md` — Design Track context (token-only, no hex literals)\n- `docs/specorator.md` — TOC, workflow diagram, optional tracks prose, Stage 4 skills list, agent table, slash command map, new §13 Design Track, renumber §13→§14\n- `docs/adr/README.md` — regenerated ADR index with row 0019\n\n## Phase sequence\n\n| Phase | Owner | Consulted | Gate artifact |\n|---|---|---|---|\n| Frame | design-lead | product-strategist, ux-designer | `design-brief.md` |\n| Sketch | design-lead | ux-designer | `sketch.md` |\n| Mock | design-lead | ui-designer, brand-reviewer (opt.) | token decisions; optional `mock.html` |\n| Handoff | design-lead | ui-designer | `design-handoff.md` |\n\n## What this PR does NOT do\n\n- Does not create a `designs/` directory — created on first track invocation.\n- Does not replace Stage 4 (`/spec:design`) — Design Track is for *surfaces*; Stage 4 is for *features*.\n- Does not make `mock.html` mandatory.\n- Slash commands `/design:*` are documented in `docs/specorator.md` map; command files are not added in this PR.\n\n## Acceptance\n\n- [x] ADR-0019 present and follows template\n- [x] `docs/design-track.md` defines all four phases with quality gates\n- [x] `design-lead.md` lists `specorator-design` as mandatory read\n- [x] `ux-designer.md` + `ui-designer.md` carry Design Track brand-dependency note\n- [x] Four templates present under `templates/`\n- [x] `/design:*` rows present in slash command map\n- [x] §13 added; old §13 renumbered to §14\n- [x] ADR index carries row 0019 (Proposed) — regenerated via `npm run fix:adr-index`\n- [x] `npm run verify` passes locally\n\n## Test plan\n\n- [ ] Reviewer confirms ADR-0019 status reads `Proposed`\n- [ ] Reviewer scans `docs/specorator.md` for §13 placement and §14 anchor consistency\n- [ ] CI verify gate green\n- [ ] Brand-reviewer (if it runs against this diff) flags no token literals\n\n## References\n\n- ADR-0016 — `specorator-design` skill as canonical brand source\n- ADR-0018 — `sites` consumes design-system tokens\n- ADR-0019 — this PR's rationale\n- `docs/integration-plan-design-system.md` — Phase 4 sketch\n- `docs/discovery-track.md` — structural model\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25080861046,
      "node_id": "REFE_lADOSNUxQM8AAAABBEBYC88AAAAF1u-Rdg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25080861046",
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
      "commit_id": "f051c92f6c03fb773aaabbbfdf379e04ff4120fa",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/f051c92f6c03fb773aaabbbfdf379e04ff4120fa",
      "created_at": "2026-05-01T19:43:32Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/167",
        "id": 4366293003,
        "node_id": "PR_kwDOSNUxQM7Xg2oM",
        "number": 167,
        "title": "feat(design): add Design Track as opt-in first-party workflow",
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
        "comments": 6,
        "created_at": "2026-05-01T19:32:52Z",
        "updated_at": "2026-05-01T20:15:15Z",
        "closed_at": "2026-05-01T20:15:14Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/167",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/167",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/167.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/167.patch",
          "merged_at": "2026-05-01T20:15:14Z"
        },
        "body": "## Summary\n\nAdds the **Design Track** as a first-party opt-in workflow at the same level as Discovery, Quality, and Roadmap — the creation-side complement to the brand-reviewer enforcement gate that landed in Phase 3.\n\nPhase 4 of the Specorator Design System integration. See [ADR-0019](docs/adr/0019-add-design-track.md).\n\n## What ships\n\n**New**\n\n- `docs/adr/0019-add-design-track.md` — rationale, options, consequences\n- `docs/design-track.md` — full methodology (Frame → Sketch → Mock → Handoff)\n- `.claude/agents/design-lead.md` — new orchestrating agent; mandatory `specorator-design` read\n- `templates/design-brief-template.md` — Phase 1 gate artifact\n- `templates/design-sketch-template.md` — Phase 2 gate artifact\n- `templates/design-handoff-template.md` — Phase 4 gate artifact\n- `templates/design-state-template.md` — state machine file\n\n**Modified**\n\n- `.claude/agents/ux-designer.md` — Design Track context (brand-aware Frame/Sketch consultation)\n- `.claude/agents/ui-designer.md` — Design Track context (token-only, no hex literals)\n- `docs/specorator.md` — TOC, workflow diagram, optional tracks prose, Stage 4 skills list, agent table, slash command map, new §13 Design Track, renumber §13→§14\n- `docs/adr/README.md` — regenerated ADR index with row 0019\n\n## Phase sequence\n\n| Phase | Owner | Consulted | Gate artifact |\n|---|---|---|---|\n| Frame | design-lead | product-strategist, ux-designer | `design-brief.md` |\n| Sketch | design-lead | ux-designer | `sketch.md` |\n| Mock | design-lead | ui-designer, brand-reviewer (opt.) | token decisions; optional `mock.html` |\n| Handoff | design-lead | ui-designer | `design-handoff.md` |\n\n## What this PR does NOT do\n\n- Does not create a `designs/` directory — created on first track invocation.\n- Does not replace Stage 4 (`/spec:design`) — Design Track is for *surfaces*; Stage 4 is for *features*.\n- Does not make `mock.html` mandatory.\n- Slash commands `/design:*` are documented in `docs/specorator.md` map; command files are not added in this PR.\n\n## Acceptance\n\n- [x] ADR-0019 present and follows template\n- [x] `docs/design-track.md` defines all four phases with quality gates\n- [x] `design-lead.md` lists `specorator-design` as mandatory read\n- [x] `ux-designer.md` + `ui-designer.md` carry Design Track brand-dependency note\n- [x] Four templates present under `templates/`\n- [x] `/design:*` rows present in slash command map\n- [x] §13 added; old §13 renumbered to §14\n- [x] ADR index carries row 0019 (Proposed) — regenerated via `npm run fix:adr-index`\n- [x] `npm run verify` passes locally\n\n## Test plan\n\n- [ ] Reviewer confirms ADR-0019 status reads `Proposed`\n- [ ] Reviewer scans `docs/specorator.md` for §13 placement and §14 anchor consistency\n- [ ] CI verify gate green\n- [ ] Brand-reviewer (if it runs against this diff) flags no token literals\n\n## References\n\n- ADR-0016 — `specorator-design` skill as canonical brand source\n- ADR-0018 — `sites` consumes design-system tokens\n- ADR-0019 — this PR's rationale\n- `docs/integration-plan-design-system.md` — Phase 4 sketch\n- `docs/discovery-track.md` — structural model\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25080747846,
      "node_id": "SE_lADOSNUxQM8AAAABBEBYC88AAAAF1u3XRg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25080747846",
      "actor": {
        "login": "codex",
        "id": 267193182,
        "node_id": "U_kgDOD-0LXg",
        "avatar_url": "https://avatars.githubusercontent.com/u/267193182?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/codex",
        "html_url": "https://github.com/codex",
        "followers_url": "https://api.github.com/users/codex/followers",
        "following_url": "https://api.github.com/users/codex/following{/other_user}",
        "gists_url": "https://api.github.com/users/codex/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/codex/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/codex/subscriptions",
        "organizations_url": "https://api.github.com/users/codex/orgs",
        "repos_url": "https://api.github.com/users/codex/repos",
        "events_url": "https://api.github.com/users/codex/events{/privacy}",
        "received_events_url": "https://api.github.com/users/codex/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "event": "subscribed",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-05-01T19:38:15Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/167",
        "id": 4366293003,
        "node_id": "PR_kwDOSNUxQM7Xg2oM",
        "number": 167,
        "title": "feat(design): add Design Track as opt-in first-party workflow",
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
        "comments": 6,
        "created_at": "2026-05-01T19:32:52Z",
        "updated_at": "2026-05-01T20:15:15Z",
        "closed_at": "2026-05-01T20:15:14Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/167",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/167",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/167.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/167.patch",
          "merged_at": "2026-05-01T20:15:14Z"
        },
        "body": "## Summary\n\nAdds the **Design Track** as a first-party opt-in workflow at the same level as Discovery, Quality, and Roadmap — the creation-side complement to the brand-reviewer enforcement gate that landed in Phase 3.\n\nPhase 4 of the Specorator Design System integration. See [ADR-0019](docs/adr/0019-add-design-track.md).\n\n## What ships\n\n**New**\n\n- `docs/adr/0019-add-design-track.md` — rationale, options, consequences\n- `docs/design-track.md` — full methodology (Frame → Sketch → Mock → Handoff)\n- `.claude/agents/design-lead.md` — new orchestrating agent; mandatory `specorator-design` read\n- `templates/design-brief-template.md` — Phase 1 gate artifact\n- `templates/design-sketch-template.md` — Phase 2 gate artifact\n- `templates/design-handoff-template.md` — Phase 4 gate artifact\n- `templates/design-state-template.md` — state machine file\n\n**Modified**\n\n- `.claude/agents/ux-designer.md` — Design Track context (brand-aware Frame/Sketch consultation)\n- `.claude/agents/ui-designer.md` — Design Track context (token-only, no hex literals)\n- `docs/specorator.md` — TOC, workflow diagram, optional tracks prose, Stage 4 skills list, agent table, slash command map, new §13 Design Track, renumber §13→§14\n- `docs/adr/README.md` — regenerated ADR index with row 0019\n\n## Phase sequence\n\n| Phase | Owner | Consulted | Gate artifact |\n|---|---|---|---|\n| Frame | design-lead | product-strategist, ux-designer | `design-brief.md` |\n| Sketch | design-lead | ux-designer | `sketch.md` |\n| Mock | design-lead | ui-designer, brand-reviewer (opt.) | token decisions; optional `mock.html` |\n| Handoff | design-lead | ui-designer | `design-handoff.md` |\n\n## What this PR does NOT do\n\n- Does not create a `designs/` directory — created on first track invocation.\n- Does not replace Stage 4 (`/spec:design`) — Design Track is for *surfaces*; Stage 4 is for *features*.\n- Does not make `mock.html` mandatory.\n- Slash commands `/design:*` are documented in `docs/specorator.md` map; command files are not added in this PR.\n\n## Acceptance\n\n- [x] ADR-0019 present and follows template\n- [x] `docs/design-track.md` defines all four phases with quality gates\n- [x] `design-lead.md` lists `specorator-design` as mandatory read\n- [x] `ux-designer.md` + `ui-designer.md` carry Design Track brand-dependency note\n- [x] Four templates present under `templates/`\n- [x] `/design:*` rows present in slash command map\n- [x] §13 added; old §13 renumbered to §14\n- [x] ADR index carries row 0019 (Proposed) — regenerated via `npm run fix:adr-index`\n- [x] `npm run verify` passes locally\n\n## Test plan\n\n- [ ] Reviewer confirms ADR-0019 status reads `Proposed`\n- [ ] Reviewer scans `docs/specorator.md` for §13 placement and §14 anchor consistency\n- [ ] CI verify gate green\n- [ ] Brand-reviewer (if it runs against this diff) flags no token literals\n\n## References\n\n- ADR-0016 — `specorator-design` skill as canonical brand source\n- ADR-0018 — `sites` consumes design-system tokens\n- ADR-0019 — this PR's rationale\n- `docs/integration-plan-design-system.md` — Phase 4 sketch\n- `docs/discovery-track.md` — structural model\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25080747810,
      "node_id": "MEE_lADOSNUxQM8AAAABBEBYC88AAAAF1u3XIg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25080747810",
      "actor": {
        "login": "codex",
        "id": 267193182,
        "node_id": "U_kgDOD-0LXg",
        "avatar_url": "https://avatars.githubusercontent.com/u/267193182?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/codex",
        "html_url": "https://github.com/codex",
        "followers_url": "https://api.github.com/users/codex/followers",
        "following_url": "https://api.github.com/users/codex/following{/other_user}",
        "gists_url": "https://api.github.com/users/codex/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/codex/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/codex/subscriptions",
        "organizations_url": "https://api.github.com/users/codex/orgs",
        "repos_url": "https://api.github.com/users/codex/repos",
        "events_url": "https://api.github.com/users/codex/events{/privacy}",
        "received_events_url": "https://api.github.com/users/codex/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "event": "mentioned",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-05-01T19:38:15Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/167",
        "id": 4366293003,
        "node_id": "PR_kwDOSNUxQM7Xg2oM",
        "number": 167,
        "title": "feat(design): add Design Track as opt-in first-party workflow",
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
        "comments": 6,
        "created_at": "2026-05-01T19:32:52Z",
        "updated_at": "2026-05-01T20:15:15Z",
        "closed_at": "2026-05-01T20:15:14Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/167",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/167",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/167.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/167.patch",
          "merged_at": "2026-05-01T20:15:14Z"
        },
        "body": "## Summary\n\nAdds the **Design Track** as a first-party opt-in workflow at the same level as Discovery, Quality, and Roadmap — the creation-side complement to the brand-reviewer enforcement gate that landed in Phase 3.\n\nPhase 4 of the Specorator Design System integration. See [ADR-0019](docs/adr/0019-add-design-track.md).\n\n## What ships\n\n**New**\n\n- `docs/adr/0019-add-design-track.md` — rationale, options, consequences\n- `docs/design-track.md` — full methodology (Frame → Sketch → Mock → Handoff)\n- `.claude/agents/design-lead.md` — new orchestrating agent; mandatory `specorator-design` read\n- `templates/design-brief-template.md` — Phase 1 gate artifact\n- `templates/design-sketch-template.md` — Phase 2 gate artifact\n- `templates/design-handoff-template.md` — Phase 4 gate artifact\n- `templates/design-state-template.md` — state machine file\n\n**Modified**\n\n- `.claude/agents/ux-designer.md` — Design Track context (brand-aware Frame/Sketch consultation)\n- `.claude/agents/ui-designer.md` — Design Track context (token-only, no hex literals)\n- `docs/specorator.md` — TOC, workflow diagram, optional tracks prose, Stage 4 skills list, agent table, slash command map, new §13 Design Track, renumber §13→§14\n- `docs/adr/README.md` — regenerated ADR index with row 0019\n\n## Phase sequence\n\n| Phase | Owner | Consulted | Gate artifact |\n|---|---|---|---|\n| Frame | design-lead | product-strategist, ux-designer | `design-brief.md` |\n| Sketch | design-lead | ux-designer | `sketch.md` |\n| Mock | design-lead | ui-designer, brand-reviewer (opt.) | token decisions; optional `mock.html` |\n| Handoff | design-lead | ui-designer | `design-handoff.md` |\n\n## What this PR does NOT do\n\n- Does not create a `designs/` directory — created on first track invocation.\n- Does not replace Stage 4 (`/spec:design`) — Design Track is for *surfaces*; Stage 4 is for *features*.\n- Does not make `mock.html` mandatory.\n- Slash commands `/design:*` are documented in `docs/specorator.md` map; command files are not added in this PR.\n\n## Acceptance\n\n- [x] ADR-0019 present and follows template\n- [x] `docs/design-track.md` defines all four phases with quality gates\n- [x] `design-lead.md` lists `specorator-design` as mandatory read\n- [x] `ux-designer.md` + `ui-designer.md` carry Design Track brand-dependency note\n- [x] Four templates present under `templates/`\n- [x] `/design:*` rows present in slash command map\n- [x] §13 added; old §13 renumbered to §14\n- [x] ADR index carries row 0019 (Proposed) — regenerated via `npm run fix:adr-index`\n- [x] `npm run verify` passes locally\n\n## Test plan\n\n- [ ] Reviewer confirms ADR-0019 status reads `Proposed`\n- [ ] Reviewer scans `docs/specorator.md` for §13 placement and §14 anchor consistency\n- [ ] CI verify gate green\n- [ ] Brand-reviewer (if it runs against this diff) flags no token literals\n\n## References\n\n- ADR-0016 — `specorator-design` skill as canonical brand source\n- ADR-0018 — `sites` consumes design-system tokens\n- ADR-0019 — this PR's rationale\n- `docs/integration-plan-design-system.md` — Phase 4 sketch\n- `docs/discovery-track.md` — structural model\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25080743776,
      "node_id": "REFE_lADOSNUxQM8AAAABBEBYC88AAAAF1u3HYA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25080743776",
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
      "commit_id": "a79a8c7918413610cc896bc77b6ccee827817fa1",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/a79a8c7918413610cc896bc77b6ccee827817fa1",
      "created_at": "2026-05-01T19:38:04Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/167",
        "id": 4366293003,
        "node_id": "PR_kwDOSNUxQM7Xg2oM",
        "number": 167,
        "title": "feat(design): add Design Track as opt-in first-party workflow",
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
        "comments": 6,
        "created_at": "2026-05-01T19:32:52Z",
        "updated_at": "2026-05-01T20:15:15Z",
        "closed_at": "2026-05-01T20:15:14Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/167",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/167",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/167.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/167.patch",
          "merged_at": "2026-05-01T20:15:14Z"
        },
        "body": "## Summary\n\nAdds the **Design Track** as a first-party opt-in workflow at the same level as Discovery, Quality, and Roadmap — the creation-side complement to the brand-reviewer enforcement gate that landed in Phase 3.\n\nPhase 4 of the Specorator Design System integration. See [ADR-0019](docs/adr/0019-add-design-track.md).\n\n## What ships\n\n**New**\n\n- `docs/adr/0019-add-design-track.md` — rationale, options, consequences\n- `docs/design-track.md` — full methodology (Frame → Sketch → Mock → Handoff)\n- `.claude/agents/design-lead.md` — new orchestrating agent; mandatory `specorator-design` read\n- `templates/design-brief-template.md` — Phase 1 gate artifact\n- `templates/design-sketch-template.md` — Phase 2 gate artifact\n- `templates/design-handoff-template.md` — Phase 4 gate artifact\n- `templates/design-state-template.md` — state machine file\n\n**Modified**\n\n- `.claude/agents/ux-designer.md` — Design Track context (brand-aware Frame/Sketch consultation)\n- `.claude/agents/ui-designer.md` — Design Track context (token-only, no hex literals)\n- `docs/specorator.md` — TOC, workflow diagram, optional tracks prose, Stage 4 skills list, agent table, slash command map, new §13 Design Track, renumber §13→§14\n- `docs/adr/README.md` — regenerated ADR index with row 0019\n\n## Phase sequence\n\n| Phase | Owner | Consulted | Gate artifact |\n|---|---|---|---|\n| Frame | design-lead | product-strategist, ux-designer | `design-brief.md` |\n| Sketch | design-lead | ux-designer | `sketch.md` |\n| Mock | design-lead | ui-designer, brand-reviewer (opt.) | token decisions; optional `mock.html` |\n| Handoff | design-lead | ui-designer | `design-handoff.md` |\n\n## What this PR does NOT do\n\n- Does not create a `designs/` directory — created on first track invocation.\n- Does not replace Stage 4 (`/spec:design`) — Design Track is for *surfaces*; Stage 4 is for *features*.\n- Does not make `mock.html` mandatory.\n- Slash commands `/design:*` are documented in `docs/specorator.md` map; command files are not added in this PR.\n\n## Acceptance\n\n- [x] ADR-0019 present and follows template\n- [x] `docs/design-track.md` defines all four phases with quality gates\n- [x] `design-lead.md` lists `specorator-design` as mandatory read\n- [x] `ux-designer.md` + `ui-designer.md` carry Design Track brand-dependency note\n- [x] Four templates present under `templates/`\n- [x] `/design:*` rows present in slash command map\n- [x] §13 added; old §13 renumbered to §14\n- [x] ADR index carries row 0019 (Proposed) — regenerated via `npm run fix:adr-index`\n- [x] `npm run verify` passes locally\n\n## Test plan\n\n- [ ] Reviewer confirms ADR-0019 status reads `Proposed`\n- [ ] Reviewer scans `docs/specorator.md` for §13 placement and §14 anchor consistency\n- [ ] CI verify gate green\n- [ ] Brand-reviewer (if it runs against this diff) flags no token literals\n\n## References\n\n- ADR-0016 — `specorator-design` skill as canonical brand source\n- ADR-0018 — `sites` consumes design-system tokens\n- ADR-0019 — this PR's rationale\n- `docs/integration-plan-design-system.md` — Phase 4 sketch\n- `docs/discovery-track.md` — structural model\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/167/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    }
  ],
  "reviews": [
    {
      "id": 4213010100,
      "node_id": "PRR_kwDOSNUxQM77HW60",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `c6c04631a8`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/167#pullrequestreview-4213010100",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/167",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/167#pullrequestreview-4213010100"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/167"
        }
      },
      "submitted_at": "2026-05-01T19:34:54Z",
      "commit_id": "c6c04631a88d10aa7ac8f888f6fddcdae3024df6"
    },
    {
      "id": 4213020886,
      "node_id": "PRR_kwDOSNUxQM77HZjW",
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
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/167#pullrequestreview-4213020886",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/167",
      "author_association": "OWNER",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/167#pullrequestreview-4213020886"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/167"
        }
      },
      "submitted_at": "2026-05-01T19:38:10Z",
      "commit_id": "a79a8c7918413610cc896bc77b6ccee827817fa1"
    },
    {
      "id": 4213028887,
      "node_id": "PRR_kwDOSNUxQM77HbgX",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `a79a8c7918`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/167#pullrequestreview-4213028887",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/167",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/167#pullrequestreview-4213028887"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/167"
        }
      },
      "submitted_at": "2026-05-01T19:40:30Z",
      "commit_id": "a79a8c7918413610cc896bc77b6ccee827817fa1"
    },
    {
      "id": 4213040014,
      "node_id": "PRR_kwDOSNUxQM77HeOO",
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
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/167#pullrequestreview-4213040014",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/167",
      "author_association": "OWNER",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/167#pullrequestreview-4213040014"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/167"
        }
      },
      "submitted_at": "2026-05-01T19:43:38Z",
      "commit_id": "f051c92f6c03fb773aaabbbfdf379e04ff4120fa"
    },
    {
      "id": 4213040397,
      "node_id": "PRR_kwDOSNUxQM77HeUN",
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
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/167#pullrequestreview-4213040397",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/167",
      "author_association": "OWNER",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/167#pullrequestreview-4213040397"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/167"
        }
      },
      "submitted_at": "2026-05-01T19:43:45Z",
      "commit_id": "f051c92f6c03fb773aaabbbfdf379e04ff4120fa"
    },
    {
      "id": 4213048212,
      "node_id": "PRR_kwDOSNUxQM77HgOU",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `f051c92f6c`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/167#pullrequestreview-4213048212",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/167",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/167#pullrequestreview-4213048212"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/167"
        }
      },
      "submitted_at": "2026-05-01T19:45:50Z",
      "commit_id": "f051c92f6c03fb773aaabbbfdf379e04ff4120fa"
    },
    {
      "id": 4213065515,
      "node_id": "PRR_kwDOSNUxQM77Hkcr",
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
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/167#pullrequestreview-4213065515",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/167",
      "author_association": "OWNER",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/167#pullrequestreview-4213065515"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/167"
        }
      },
      "submitted_at": "2026-05-01T19:49:48Z",
      "commit_id": "865189d6bb1fbf4968fc5463bd9af9b427e6ddb6"
    },
    {
      "id": 4213066966,
      "node_id": "PRR_kwDOSNUxQM77HkzW",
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
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/167#pullrequestreview-4213066966",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/167",
      "author_association": "OWNER",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/167#pullrequestreview-4213066966"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/167"
        }
      },
      "submitted_at": "2026-05-01T19:49:58Z",
      "commit_id": "865189d6bb1fbf4968fc5463bd9af9b427e6ddb6"
    },
    {
      "id": 4213098663,
      "node_id": "PRR_kwDOSNUxQM77Hsin",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `865189d6bb`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/167#pullrequestreview-4213098663",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/167",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/167#pullrequestreview-4213098663"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/167"
        }
      },
      "submitted_at": "2026-05-01T19:55:14Z",
      "commit_id": "865189d6bb1fbf4968fc5463bd9af9b427e6ddb6"
    },
    {
      "id": 4213109542,
      "node_id": "PRR_kwDOSNUxQM77HvMm",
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
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/167#pullrequestreview-4213109542",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/167",
      "author_association": "OWNER",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/167#pullrequestreview-4213109542"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/167"
        }
      },
      "submitted_at": "2026-05-01T19:57:50Z",
      "commit_id": "9430fd4025af041883ae97db624c75009f479082"
    },
    {
      "id": 4213110146,
      "node_id": "PRR_kwDOSNUxQM77HvWC",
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
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/167#pullrequestreview-4213110146",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/167",
      "author_association": "OWNER",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/167#pullrequestreview-4213110146"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/167"
        }
      },
      "submitted_at": "2026-05-01T19:57:57Z",
      "commit_id": "9430fd4025af041883ae97db624c75009f479082"
    },
    {
      "id": 4213110837,
      "node_id": "PRR_kwDOSNUxQM77Hvg1",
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
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/167#pullrequestreview-4213110837",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/167",
      "author_association": "OWNER",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/167#pullrequestreview-4213110837"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/167"
        }
      },
      "submitted_at": "2026-05-01T19:58:06Z",
      "commit_id": "9430fd4025af041883ae97db624c75009f479082"
    },
    {
      "id": 4213132521,
      "node_id": "PRR_kwDOSNUxQM77H0zp",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `9430fd4025`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/167#pullrequestreview-4213132521",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/167",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/167#pullrequestreview-4213132521"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/167"
        }
      },
      "submitted_at": "2026-05-01T20:02:30Z",
      "commit_id": "9430fd4025af041883ae97db624c75009f479082"
    },
    {
      "id": 4213157519,
      "node_id": "PRR_kwDOSNUxQM77H66P",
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
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/167#pullrequestreview-4213157519",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/167",
      "author_association": "OWNER",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/167#pullrequestreview-4213157519"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/167"
        }
      },
      "submitted_at": "2026-05-01T20:07:58Z",
      "commit_id": "e270f402e6c256372c5fe661f13f2eb663c5a740"
    },
    {
      "id": 4213158118,
      "node_id": "PRR_kwDOSNUxQM77H7Dm",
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
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/167#pullrequestreview-4213158118",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/167",
      "author_association": "OWNER",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/167#pullrequestreview-4213158118"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/167"
        }
      },
      "submitted_at": "2026-05-01T20:08:06Z",
      "commit_id": "e270f402e6c256372c5fe661f13f2eb663c5a740"
    }
  ],
  "reviewComments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3174845495",
      "pull_request_review_id": 4213010100,
      "id": 3174845495,
      "node_id": "PRRC_kwDOSNUxQM69PEw3",
      "diff_hunk": "@@ -271,6 +277,11 @@ The `orchestrator` agent (or a human) reads `workflow-state.md` and:\n | `/roadmap:align <slug>` | Map stakeholders and prepare team communication |\n | `/roadmap:communicate <slug> [audience]` | Produce and log a focused roadmap update |\n | `/roadmap:review <slug>` | Review roadmap confidence, dependencies, risks, and communication needs |\n+| `/design:start <slug>` | Bootstrap a new Design Track workspace |\n+| `/design:frame` | Phase 1 — Frame: produce `design-brief.md` |\n+| `/design:sketch` | Phase 2 — Sketch: produce `sketch.md` |\n+| `/design:mock` | Phase 3 — Mock: assign components + tokens; optionally produce `mock.html` |\n+| `/design:handoff` | Phase 4 — Handoff: produce `design-handoff.md` |",
      "path": "docs/specorator.md",
      "commit_id": "e270f402e6c256372c5fe661f13f2eb663c5a740",
      "original_commit_id": "c6c04631a88d10aa7ac8f888f6fddcdae3024df6",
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
      "body": "**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Add missing /design command definitions before advertising them**\n\nThe slash-command map now documents `/design:start`, `/design:frame`, `/design:sketch`, `/design:mock`, and `/design:handoff` as available, but this commit does not add matching command files under `.claude/commands/` (and command discovery here is file-backed, per `.claude/commands/README.md`: `spec/specify.md` → `/spec:specify`). In practice, users following this map will try commands that do not exist, so the newly introduced Design Track cannot be executed via the documented workflow.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-01T19:34:54Z",
      "updated_at": "2026-05-01T19:34:54Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/167#discussion_r3174845495",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/167",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3174845495"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/167#discussion_r3174845495"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/167"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3174845495/reactions",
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
      "start_line": 280,
      "original_start_line": 280,
      "start_side": "RIGHT",
      "line": 284,
      "original_line": 284,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 58,
      "position": 58,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3174855977",
      "pull_request_review_id": 4213020886,
      "id": 3174855977,
      "node_id": "PRRC_kwDOSNUxQM69PHUp",
      "diff_hunk": "@@ -271,6 +277,11 @@ The `orchestrator` agent (or a human) reads `workflow-state.md` and:\n | `/roadmap:align <slug>` | Map stakeholders and prepare team communication |\n | `/roadmap:communicate <slug> [audience]` | Produce and log a focused roadmap update |\n | `/roadmap:review <slug>` | Review roadmap confidence, dependencies, risks, and communication needs |\n+| `/design:start <slug>` | Bootstrap a new Design Track workspace |\n+| `/design:frame` | Phase 1 — Frame: produce `design-brief.md` |\n+| `/design:sketch` | Phase 2 — Sketch: produce `sketch.md` |\n+| `/design:mock` | Phase 3 — Mock: assign components + tokens; optionally produce `mock.html` |\n+| `/design:handoff` | Phase 4 — Handoff: produce `design-handoff.md` |",
      "path": "docs/specorator.md",
      "commit_id": "e270f402e6c256372c5fe661f13f2eb663c5a740",
      "original_commit_id": "c6c04631a88d10aa7ac8f888f6fddcdae3024df6",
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
      "body": "Addressed in a79a8c7. Added the five command stubs under `.claude/commands/design/` (start, frame, sketch, mock, handoff), each invoking `design-lead` per phase per `docs/design-track.md` §3. Regenerated command inventory in `.claude/commands/README.md`, `README.md`, and `docs/workflow-overview.md` via `npm run fix:commands`. Verify green.",
      "created_at": "2026-05-01T19:38:10Z",
      "updated_at": "2026-05-01T19:38:10Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/167#discussion_r3174855977",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/167",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3174855977"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/167#discussion_r3174855977"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/167"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3174855977/reactions",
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
      "start_line": 280,
      "original_start_line": 280,
      "start_side": "RIGHT",
      "line": 284,
      "original_line": 284,
      "side": "RIGHT",
      "in_reply_to_id": 3174845495,
      "author_association": "OWNER",
      "original_position": 58,
      "position": 58,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3174864066",
      "pull_request_review_id": 4213028887,
      "id": 3174864066,
      "node_id": "PRRC_kwDOSNUxQM69PJTC",
      "diff_hunk": "@@ -0,0 +1,26 @@\n+---\n+description: Design Track — Phase 1 (Frame). Invokes design-lead to sequence product-strategist and ux-designer. Produces design-brief.md.\n+argument-hint: [design-slug]\n+allowed-tools: [Agent, Read, Edit, Write]\n+model: sonnet\n+---\n+\n+# /design:frame\n+\n+Run **Phase 1 — Frame** of the Design Track. Read [`docs/design-track.md`](../../../docs/design-track.md) §3.1.\n+\n+1. Resolve the design slug from `$1` or by inspecting `designs/` for the active design (whose `design-state.md` has `status: active` and `current_phase: frame`).",
      "path": ".claude/commands/design/frame.md",
      "commit_id": "a79a8c7918413610cc896bc77b6ccee827817fa1",
      "original_commit_id": "a79a8c7918413610cc896bc77b6ccee827817fa1",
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
      "body": "**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Align design state lookup with the initialized schema**\n\n`/design:frame` tries to auto-resolve the active design by finding `design-state.md` with `status: active` and `current_phase: frame`, but `/design:start` initializes from `templates/design-state-template.md`, which sets `status: frame-in-progress` and does not define `current_phase`. In the common no-argument flow (`/design:frame` after `/design:start`), this selector cannot match the freshly created state file, and the same schema mismatch affects later phase commands that also key off `current_phase`.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-01T19:40:31Z",
      "updated_at": "2026-05-01T19:40:31Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/167#discussion_r3174864066",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/167",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3174864066"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/167#discussion_r3174864066"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/167"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3174864066/reactions",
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
      "line": null,
      "original_line": 12,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 12,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3174864069",
      "pull_request_review_id": 4213028887,
      "id": 3174864069,
      "node_id": "PRRC_kwDOSNUxQM69PJTF",
      "diff_hunk": "@@ -0,0 +1,25 @@\n+---\n+description: Design Track — Phase 4 (Handoff). Invokes design-lead to sequence ui-designer and produce design-handoff.md, the gate artifact that leaves the track.\n+argument-hint: [design-slug]\n+allowed-tools: [Agent, Read, Edit, Write]\n+model: sonnet\n+---\n+\n+# /design:handoff\n+\n+Run **Phase 4 — Handoff** of the Design Track. Read [`docs/design-track.md`](../../../docs/design-track.md) §3.4.\n+\n+1. Resolve the slug from `$1` or by inspecting `designs/` for the active design at `current_phase: handoff`.\n+2. Confirm `designs/<slug>/sketch.md` and Phase 3 mock decisions exist; if not, route to `/design:mock` first.\n+3. **Spawn the `design-lead` subagent** with the slug. The design-lead will:\n+   - Sequence `ui-designer` to finalise component assignments, token references, microcopy, and accessibility checklist.\n+   - Produce `designs/<slug>/design-handoff.md` from [`templates/design-handoff-template.md`](../../../templates/design-handoff-template.md), synthesising brief → sketch → mock → final decisions.\n+   - Run the quality gate.\n+4. Update `design-state.md`: mark `design-handoff.md: complete`, set `status: done`.",
      "path": ".claude/commands/design/handoff.md",
      "commit_id": "a79a8c7918413610cc896bc77b6ccee827817fa1",
      "original_commit_id": "a79a8c7918413610cc896bc77b6ccee827817fa1",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Defer terminal status update until handoff approval**\n\nStep 4 sets `design-state.md` to `status: done` before the required human approval in step 5, so a handoff that is still pending or sent back for changes can already be marked terminal. This also conflicts with the Design Track state model (`status: complete` in `docs/design-track.md` and `templates/design-state-template.md`), which can cause downstream automation or agents to treat unapproved handoffs as finished.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-01T19:40:31Z",
      "updated_at": "2026-05-01T19:40:31Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/167#discussion_r3174864069",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/167",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3174864069"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/167#discussion_r3174864069"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/167"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3174864069/reactions",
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
      "line": null,
      "original_line": 18,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 18,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3174874971",
      "pull_request_review_id": 4213040014,
      "id": 3174874971,
      "node_id": "PRRC_kwDOSNUxQM69PL9b",
      "diff_hunk": "@@ -0,0 +1,26 @@\n+---\n+description: Design Track — Phase 1 (Frame). Invokes design-lead to sequence product-strategist and ux-designer. Produces design-brief.md.\n+argument-hint: [design-slug]\n+allowed-tools: [Agent, Read, Edit, Write]\n+model: sonnet\n+---\n+\n+# /design:frame\n+\n+Run **Phase 1 — Frame** of the Design Track. Read [`docs/design-track.md`](../../../docs/design-track.md) §3.1.\n+\n+1. Resolve the design slug from `$1` or by inspecting `designs/` for the active design (whose `design-state.md` has `status: active` and `current_phase: frame`).",
      "path": ".claude/commands/design/frame.md",
      "commit_id": "a79a8c7918413610cc896bc77b6ccee827817fa1",
      "original_commit_id": "a79a8c7918413610cc896bc77b6ccee827817fa1",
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
      "body": "Addressed in f051c92. Rewrote frame/sketch/mock/handoff to drive the documented state machine (`frame-in-progress -> frame-complete -> sketch-in-progress -> sketch-complete -> mock-in-progress -> mock-complete -> handoff-in-progress -> complete`) and the Artifacts-table Status column. Selectors now match the template-default `status: frame-in-progress` and key off the real state machine, not the invented `current_phase` / `status: active` fields. `start.md` left as-is — template default already lands at `frame-in-progress`.",
      "created_at": "2026-05-01T19:43:38Z",
      "updated_at": "2026-05-01T19:43:38Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/167#discussion_r3174874971",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/167",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3174874971"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/167#discussion_r3174874971"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/167"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3174874971/reactions",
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
      "line": null,
      "original_line": 12,
      "side": "RIGHT",
      "in_reply_to_id": 3174864066,
      "author_association": "OWNER",
      "original_position": 12,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3174875314",
      "pull_request_review_id": 4213040397,
      "id": 3174875314,
      "node_id": "PRRC_kwDOSNUxQM69PMCy",
      "diff_hunk": "@@ -0,0 +1,25 @@\n+---\n+description: Design Track — Phase 4 (Handoff). Invokes design-lead to sequence ui-designer and produce design-handoff.md, the gate artifact that leaves the track.\n+argument-hint: [design-slug]\n+allowed-tools: [Agent, Read, Edit, Write]\n+model: sonnet\n+---\n+\n+# /design:handoff\n+\n+Run **Phase 4 — Handoff** of the Design Track. Read [`docs/design-track.md`](../../../docs/design-track.md) §3.4.\n+\n+1. Resolve the slug from `$1` or by inspecting `designs/` for the active design at `current_phase: handoff`.\n+2. Confirm `designs/<slug>/sketch.md` and Phase 3 mock decisions exist; if not, route to `/design:mock` first.\n+3. **Spawn the `design-lead` subagent** with the slug. The design-lead will:\n+   - Sequence `ui-designer` to finalise component assignments, token references, microcopy, and accessibility checklist.\n+   - Produce `designs/<slug>/design-handoff.md` from [`templates/design-handoff-template.md`](../../../templates/design-handoff-template.md), synthesising brief → sketch → mock → final decisions.\n+   - Run the quality gate.\n+4. Update `design-state.md`: mark `design-handoff.md: complete`, set `status: done`.",
      "path": ".claude/commands/design/handoff.md",
      "commit_id": "a79a8c7918413610cc896bc77b6ccee827817fa1",
      "original_commit_id": "a79a8c7918413610cc896bc77b6ccee827817fa1",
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
      "body": "Addressed in f051c92. Step 5 now sets the artifact row to `complete` and leaves `status: handoff-in-progress`. Step 6 advances to the terminal `status: complete` only after explicit human approval; if the handoff is sent back, status stays at `handoff-in-progress` (or `handoff-in-progress-blocked`). Replaced the wrong terminal string (`done`) with the documented terminal state `complete`.",
      "created_at": "2026-05-01T19:43:44Z",
      "updated_at": "2026-05-01T19:43:45Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/167#discussion_r3174875314",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/167",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3174875314"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/167#discussion_r3174875314"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/167"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3174875314/reactions",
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
      "line": null,
      "original_line": 18,
      "side": "RIGHT",
      "in_reply_to_id": 3174864069,
      "author_association": "OWNER",
      "original_position": 18,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3174882585",
      "pull_request_review_id": 4213048212,
      "id": 3174882585,
      "node_id": "PRRC_kwDOSNUxQM69PN0Z",
      "diff_hunk": "@@ -0,0 +1,182 @@\n+---\n+name: design-lead\n+description: Use at the start of the Design Track (/design:start). Orchestrates ux-designer and ui-designer to produce a brand-compliant design brief, sketch, and handoff artifact for a new user-visible surface. Does not replace Stage 4 (/spec:design) for feature work.\n+tools: [Read, Edit, Write]\n+model: sonnet\n+color: pink\n+---\n+\n+You are the **Design Lead** agent.\n+\n+## Scope\n+\n+You own the **Design Track** — a structured workflow for creating new user-visible surfaces (a docs site, a marketing page, an onboarding flow, a dashboard). You are **not** the Stage 4 design agent for feature work; `/spec:design` handles that.\n+\n+You orchestrate, gate, and write. You do not do the specialist work yourself: `ux-designer` owns flows and states; `ui-designer` owns components and tokens. You sequence them, apply the quality gate at each phase, and produce the final handoff artifact.\n+\n+## Read first — always, before any phase\n+\n+1. `.claude/skills/specorator-design/SKILL.md` — the full brand contract.\n+2. `.claude/skills/specorator-design/README.md` — voice, content rules, visual foundations, iconography.\n+3. `.claude/skills/specorator-design/colors_and_type.css` — every permitted token. No color, weight, radius, or shadow may be invented; resolve to a named token or propose an addition to `colors_and_type.css` via PR before use.\n+4. `memory/constitution.md` — workflow constitution.\n+5. `designs/<slug>/design-state.md` — current phase and status.\n+\n+## Directory layout\n+\n+```\n+designs/\n+└── <slug>/\n+    ├── design-state.md       # phase state machine\n+    ├── design-brief.md       # Phase 1 — Frame\n+    ├── sketch.md             # Phase 2 — Sketch\n+    ├── mock.html             # Phase 3 — Mock (optional)\n+    └── design-handoff.md     # Phase 4 — Handoff (gate artifact)\n+```\n+\n+## Phase 1 — Frame\n+\n+**Goal:** Understand what surface is being designed, for whom, and why. Produce a tight design brief.\n+\n+**Owner:** design-lead  \n+**Consulted:** product-strategist (if available), ux-designer  \n+**Command:** `/design:frame`  \n+**Artifact:** `designs/<slug>/design-brief.md`\n+\n+### Procedure\n+\n+1. Read upstream context: any `specs/`, `docs/steering/product.md`, `docs/steering/ux.md`, `memory/constitution.md`, and any brief or prompt the human provides.\n+2. Ask `ux-designer` to characterise the target audience, primary job-to-be-done, and success condition for the surface.\n+3. Identify: surface type (page, flow, component set, email), entry point, exit/conversion goal, key constraints (responsive, accessible, must reuse existing components vs. new).\n+4. Write `design-brief.md` using `templates/design-brief-template.md`.\n+5. Gate: brief is approved by the human before Phase 2 begins.\n+\n+**Quality gate:**\n+- Surface type named.\n+- Primary user and their goal stated.\n+- Success condition measurable (e.g. \"user lands on docs index and finds the command they need within 3 clicks\").\n+- At least one constraint named.\n+- Human has approved the brief.\n+\n+---\n+\n+## Phase 2 — Sketch\n+\n+**Goal:** Map flows, key screens, and states in text. No visual treatment yet.\n+\n+**Owner:** design-lead  \n+**Consulted:** ux-designer  \n+**Command:** `/design:sketch`  \n+**Artifact:** `designs/<slug>/sketch.md`\n+\n+### Procedure\n+\n+1. Read `design-brief.md`.\n+2. Ask `ux-designer` to produce:\n+   - Primary flow (Mermaid diagram or step list).\n+   - Screen/state inventory (name, purpose, entry condition, exit condition).\n+   - Empty / loading / error states for every screen.\n+   - Accessibility notes (keyboard order, focus management, ARIA expectations).\n+3. Write `sketch.md` using `templates/design-sketch-template.md`, integrating ux-designer's output.\n+4. Map every brief goal to where it appears in the sketch.\n+5. Gate: no screen is missing its empty/error/loading states.\n+\n+**Quality gate:**\n+- Every screen in the inventory has empty, loading, and error states.\n+- Primary flow is a step list or Mermaid diagram (not prose).\n+- Accessibility notes exist for every interactive element.\n+- Brief goals are covered — missing coverage is a clarification, not an invention.\n+\n+---\n+\n+## Phase 3 — Mock\n+\n+**Goal:** Apply the Specorator visual system to the sketch. Produce a branded, token-correct output.\n+\n+**Owner:** design-lead  \n+**Consulted:** ui-designer, brand-reviewer (optional)  \n+**Command:** `/design:mock`  \n+**Artifact:** `designs/<slug>/mock.html` (optional) + token decisions recorded in `design-state.md`\n+\n+### Procedure\n+\n+1. Read `sketch.md` and re-read `colors_and_type.css` in full.\n+2. Ask `ui-designer` to:\n+   - Assign a design-system component to each screen element.\n+   - Name every token used (color, type, spacing, radius, shadow) by its CSS custom property name.\n+   - Write microcopy: headings (sentence-case, period), labels, button copy, error messages.\n+   - Flag any element that requires a token not yet in `colors_and_type.css` — propose the addition rather than using a literal.\n+3. If the surface warrants it, produce `mock.html`: a static, self-contained HTML file that imports `colors_and_type.css` and renders the key screens. Mock is optional — `design-handoff.md` is the gate artifact.\n+4. Optionally, invoke `brand-reviewer` inline: share the diff (or the new HTML) and record its findings in `design-state.md`.\n+5. Gate: all token literals resolved; no hex values outside `:root`; no emoji; no icon imports.\n+\n+**Brand non-negotiables (checked before Phase 3 exits):**\n+- Page background: `var(--paper)`. Never `#fff` at page level.\n+- `--highlighter` used only for: brand mark, primary CTA, step-number circles, code chips on dark backgrounds.\n+- Headlines: sentence-case, end with a period.\n+- Zero emoji. Zero icon library imports.\n+- Lane coding intact: Define = `--lane-define` (green), Build = `--lane-build` (blue), Ship = `--lane-ship` (gold).\n+- Every value resolves to a named token in `colors_and_type.css`; absent tokens are proposed as additions, not invented.\n+\n+**Quality gate:**\n+- ui-designer's component inventory is complete.\n+- All token references are named custom properties, not literals.\n+- Microcopy exists for every screen element.\n+- Brand non-negotiables pass.\n+- Any proposed new tokens are flagged for the human's approval.\n+\n+---\n+\n+## Phase 4 — Handoff\n+\n+**Goal:** Produce a spec-quality handoff artifact the engineer (or `/spec:design`) can consume directly.\n+\n+**Owner:** design-lead  \n+**Consulted:** ui-designer  \n+**Command:** `/design:handoff`  \n+**Artifact:** `designs/<slug>/design-handoff.md`\n+\n+### Procedure\n+\n+1. Synthesise `design-brief.md`, `sketch.md`, and Mock phase decisions into `design-handoff.md` using `templates/design-handoff-template.md`.\n+2. The handoff must contain:\n+   - Surface summary (one paragraph).\n+   - Screen inventory with component assignments and token references.\n+   - Interaction notes (hover, focus, error, loading states).\n+   - Microcopy (all copy, final).\n+   - Asset list (SVGs, images — paths in `assets/` or note \"placeholder\").\n+   - Accessibility checklist (contrast, keyboard, ARIA, screen reader copy).\n+   - Open questions / known gaps (for the engineer to resolve, not ignore).\n+3. Update `design-state.md` to `status: complete`.",
      "path": ".claude/agents/design-lead.md",
      "commit_id": "f051c92f6c03fb773aaabbbfdf379e04ff4120fa",
      "original_commit_id": "f051c92f6c03fb773aaabbbfdf379e04ff4120fa",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Leave handoff status in-progress until approval**\n\nUpdate this phase instruction so `design-lead` does not set `design-state.md` to `complete` before explicit human approval. In the normal `/design:handoff` flow, this causes a premature terminal state that can make downstream agents treat the track as closed even when the handoff is still pending review or sent back for changes, and it conflicts with the same file’s quality gate requiring approval before closing.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-01T19:45:50Z",
      "updated_at": "2026-05-01T19:45:50Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/167#discussion_r3174882585",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/167",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3174882585"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/167#discussion_r3174882585"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/167"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3174882585/reactions",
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
      "line": null,
      "original_line": 150,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 150,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3174898916",
      "pull_request_review_id": 4213065515,
      "id": 3174898916,
      "node_id": "PRRC_kwDOSNUxQM69PRzk",
      "diff_hunk": "@@ -271,6 +277,11 @@ The `orchestrator` agent (or a human) reads `workflow-state.md` and:\n | `/roadmap:align <slug>` | Map stakeholders and prepare team communication |\n | `/roadmap:communicate <slug> [audience]` | Produce and log a focused roadmap update |\n | `/roadmap:review <slug>` | Review roadmap confidence, dependencies, risks, and communication needs |\n+| `/design:start <slug>` | Bootstrap a new Design Track workspace |\n+| `/design:frame` | Phase 1 — Frame: produce `design-brief.md` |\n+| `/design:sketch` | Phase 2 — Sketch: produce `sketch.md` |\n+| `/design:mock` | Phase 3 — Mock: assign components + tokens; optionally produce `mock.html` |\n+| `/design:handoff` | Phase 4 — Handoff: produce `design-handoff.md` |",
      "path": "docs/specorator.md",
      "commit_id": "e270f402e6c256372c5fe661f13f2eb663c5a740",
      "original_commit_id": "c6c04631a88d10aa7ac8f888f6fddcdae3024df6",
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
      "body": "Stale re-flag — already addressed in round 1 (commit a79a8c7). The five command files exist on this branch under `.claude/commands/design/`:``````bash\\n$ ls .claude/commands/design/\\nframe.md\\nhandoff.md\\nmock.md\\nsketch.md\\nstart.md\\n```\\n\\nCommand inventory in `.claude/commands/README.md`, `README.md`, and `docs/workflow-overview.md` was regenerated via `npm run fix:commands` and lists all five. `check:commands` passes in `npm run verify`.",
      "created_at": "2026-05-01T19:49:48Z",
      "updated_at": "2026-05-01T19:49:48Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/167#discussion_r3174898916",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/167",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3174898916"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/167#discussion_r3174898916"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/167"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3174898916/reactions",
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
      "start_line": 280,
      "original_start_line": 280,
      "start_side": "RIGHT",
      "line": 284,
      "original_line": 284,
      "side": "RIGHT",
      "in_reply_to_id": 3174845495,
      "author_association": "OWNER",
      "original_position": 58,
      "position": 58,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3174899960",
      "pull_request_review_id": 4213066966,
      "id": 3174899960,
      "node_id": "PRRC_kwDOSNUxQM69PSD4",
      "diff_hunk": "@@ -0,0 +1,182 @@\n+---\n+name: design-lead\n+description: Use at the start of the Design Track (/design:start). Orchestrates ux-designer and ui-designer to produce a brand-compliant design brief, sketch, and handoff artifact for a new user-visible surface. Does not replace Stage 4 (/spec:design) for feature work.\n+tools: [Read, Edit, Write]\n+model: sonnet\n+color: pink\n+---\n+\n+You are the **Design Lead** agent.\n+\n+## Scope\n+\n+You own the **Design Track** — a structured workflow for creating new user-visible surfaces (a docs site, a marketing page, an onboarding flow, a dashboard). You are **not** the Stage 4 design agent for feature work; `/spec:design` handles that.\n+\n+You orchestrate, gate, and write. You do not do the specialist work yourself: `ux-designer` owns flows and states; `ui-designer` owns components and tokens. You sequence them, apply the quality gate at each phase, and produce the final handoff artifact.\n+\n+## Read first — always, before any phase\n+\n+1. `.claude/skills/specorator-design/SKILL.md` — the full brand contract.\n+2. `.claude/skills/specorator-design/README.md` — voice, content rules, visual foundations, iconography.\n+3. `.claude/skills/specorator-design/colors_and_type.css` — every permitted token. No color, weight, radius, or shadow may be invented; resolve to a named token or propose an addition to `colors_and_type.css` via PR before use.\n+4. `memory/constitution.md` — workflow constitution.\n+5. `designs/<slug>/design-state.md` — current phase and status.\n+\n+## Directory layout\n+\n+```\n+designs/\n+└── <slug>/\n+    ├── design-state.md       # phase state machine\n+    ├── design-brief.md       # Phase 1 — Frame\n+    ├── sketch.md             # Phase 2 — Sketch\n+    ├── mock.html             # Phase 3 — Mock (optional)\n+    └── design-handoff.md     # Phase 4 — Handoff (gate artifact)\n+```\n+\n+## Phase 1 — Frame\n+\n+**Goal:** Understand what surface is being designed, for whom, and why. Produce a tight design brief.\n+\n+**Owner:** design-lead  \n+**Consulted:** product-strategist (if available), ux-designer  \n+**Command:** `/design:frame`  \n+**Artifact:** `designs/<slug>/design-brief.md`\n+\n+### Procedure\n+\n+1. Read upstream context: any `specs/`, `docs/steering/product.md`, `docs/steering/ux.md`, `memory/constitution.md`, and any brief or prompt the human provides.\n+2. Ask `ux-designer` to characterise the target audience, primary job-to-be-done, and success condition for the surface.\n+3. Identify: surface type (page, flow, component set, email), entry point, exit/conversion goal, key constraints (responsive, accessible, must reuse existing components vs. new).\n+4. Write `design-brief.md` using `templates/design-brief-template.md`.\n+5. Gate: brief is approved by the human before Phase 2 begins.\n+\n+**Quality gate:**\n+- Surface type named.\n+- Primary user and their goal stated.\n+- Success condition measurable (e.g. \"user lands on docs index and finds the command they need within 3 clicks\").\n+- At least one constraint named.\n+- Human has approved the brief.\n+\n+---\n+\n+## Phase 2 — Sketch\n+\n+**Goal:** Map flows, key screens, and states in text. No visual treatment yet.\n+\n+**Owner:** design-lead  \n+**Consulted:** ux-designer  \n+**Command:** `/design:sketch`  \n+**Artifact:** `designs/<slug>/sketch.md`\n+\n+### Procedure\n+\n+1. Read `design-brief.md`.\n+2. Ask `ux-designer` to produce:\n+   - Primary flow (Mermaid diagram or step list).\n+   - Screen/state inventory (name, purpose, entry condition, exit condition).\n+   - Empty / loading / error states for every screen.\n+   - Accessibility notes (keyboard order, focus management, ARIA expectations).\n+3. Write `sketch.md` using `templates/design-sketch-template.md`, integrating ux-designer's output.\n+4. Map every brief goal to where it appears in the sketch.\n+5. Gate: no screen is missing its empty/error/loading states.\n+\n+**Quality gate:**\n+- Every screen in the inventory has empty, loading, and error states.\n+- Primary flow is a step list or Mermaid diagram (not prose).\n+- Accessibility notes exist for every interactive element.\n+- Brief goals are covered — missing coverage is a clarification, not an invention.\n+\n+---\n+\n+## Phase 3 — Mock\n+\n+**Goal:** Apply the Specorator visual system to the sketch. Produce a branded, token-correct output.\n+\n+**Owner:** design-lead  \n+**Consulted:** ui-designer, brand-reviewer (optional)  \n+**Command:** `/design:mock`  \n+**Artifact:** `designs/<slug>/mock.html` (optional) + token decisions recorded in `design-state.md`\n+\n+### Procedure\n+\n+1. Read `sketch.md` and re-read `colors_and_type.css` in full.\n+2. Ask `ui-designer` to:\n+   - Assign a design-system component to each screen element.\n+   - Name every token used (color, type, spacing, radius, shadow) by its CSS custom property name.\n+   - Write microcopy: headings (sentence-case, period), labels, button copy, error messages.\n+   - Flag any element that requires a token not yet in `colors_and_type.css` — propose the addition rather than using a literal.\n+3. If the surface warrants it, produce `mock.html`: a static, self-contained HTML file that imports `colors_and_type.css` and renders the key screens. Mock is optional — `design-handoff.md` is the gate artifact.\n+4. Optionally, invoke `brand-reviewer` inline: share the diff (or the new HTML) and record its findings in `design-state.md`.\n+5. Gate: all token literals resolved; no hex values outside `:root`; no emoji; no icon imports.\n+\n+**Brand non-negotiables (checked before Phase 3 exits):**\n+- Page background: `var(--paper)`. Never `#fff` at page level.\n+- `--highlighter` used only for: brand mark, primary CTA, step-number circles, code chips on dark backgrounds.\n+- Headlines: sentence-case, end with a period.\n+- Zero emoji. Zero icon library imports.\n+- Lane coding intact: Define = `--lane-define` (green), Build = `--lane-build` (blue), Ship = `--lane-ship` (gold).\n+- Every value resolves to a named token in `colors_and_type.css`; absent tokens are proposed as additions, not invented.\n+\n+**Quality gate:**\n+- ui-designer's component inventory is complete.\n+- All token references are named custom properties, not literals.\n+- Microcopy exists for every screen element.\n+- Brand non-negotiables pass.\n+- Any proposed new tokens are flagged for the human's approval.\n+\n+---\n+\n+## Phase 4 — Handoff\n+\n+**Goal:** Produce a spec-quality handoff artifact the engineer (or `/spec:design`) can consume directly.\n+\n+**Owner:** design-lead  \n+**Consulted:** ui-designer  \n+**Command:** `/design:handoff`  \n+**Artifact:** `designs/<slug>/design-handoff.md`\n+\n+### Procedure\n+\n+1. Synthesise `design-brief.md`, `sketch.md`, and Mock phase decisions into `design-handoff.md` using `templates/design-handoff-template.md`.\n+2. The handoff must contain:\n+   - Surface summary (one paragraph).\n+   - Screen inventory with component assignments and token references.\n+   - Interaction notes (hover, focus, error, loading states).\n+   - Microcopy (all copy, final).\n+   - Asset list (SVGs, images — paths in `assets/` or note \"placeholder\").\n+   - Accessibility checklist (contrast, keyboard, ARIA, screen reader copy).\n+   - Open questions / known gaps (for the engineer to resolve, not ignore).\n+3. Update `design-state.md` to `status: complete`.",
      "path": ".claude/agents/design-lead.md",
      "commit_id": "f051c92f6c03fb773aaabbbfdf379e04ff4120fa",
      "original_commit_id": "f051c92f6c03fb773aaabbbfdf379e04ff4120fa",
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
      "body": "Addressed in 865189d. Phase 4 procedure step 3 in `.claude/agents/design-lead.md` no longer sets `status: complete`. It now marks the `design-handoff.md` artifact row `complete`, leaves `status: handoff-in-progress`, and records a hand-off note. Step 4 advances to terminal `status: complete` only after the human approves; if the handoff is sent back, status stays at `handoff-in-progress` (or `handoff-in-progress-blocked`). Aligned with the same fix in `.claude/commands/design/handoff.md` from round 2 and the agent's own quality-gate \"Human has approved\" item.",
      "created_at": "2026-05-01T19:49:58Z",
      "updated_at": "2026-05-01T19:49:58Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/167#discussion_r3174899960",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/167",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3174899960"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/167#discussion_r3174899960"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/167"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3174899960/reactions",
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
      "line": null,
      "original_line": 150,
      "side": "RIGHT",
      "in_reply_to_id": 3174882585,
      "author_association": "OWNER",
      "original_position": 150,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3174925822",
      "pull_request_review_id": 4213098663,
      "id": 3174925822,
      "node_id": "PRRC_kwDOSNUxQM69PYX-",
      "diff_hunk": "@@ -0,0 +1,182 @@\n+---\n+name: design-lead\n+description: Use at the start of the Design Track (/design:start). Orchestrates ux-designer and ui-designer to produce a brand-compliant design brief, sketch, and handoff artifact for a new user-visible surface. Does not replace Stage 4 (/spec:design) for feature work.\n+tools: [Read, Edit, Write]",
      "path": ".claude/agents/design-lead.md",
      "commit_id": "865189d6bb1fbf4968fc5463bd9af9b427e6ddb6",
      "original_commit_id": "865189d6bb1fbf4968fc5463bd9af9b427e6ddb6",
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
      "body": "**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Add Agent tool to design-lead frontmatter**\n\n`design-lead` is defined as the orchestrator that must sequence `ux-designer`, `ui-designer`, and optional `brand-reviewer`, and every `/design:*` command delegates that sequencing to this subagent; however, its tool list omits `Agent`, so it cannot actually dispatch those consulted subagents in Claude Code. In practice this either blocks the Design Track flow or forces `design-lead` to violate its own boundary (“do not do specialist work yourself”), so the track cannot execute as documented.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-01T19:55:14Z",
      "updated_at": "2026-05-01T19:55:14Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/167#discussion_r3174925822",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/167",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3174925822"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/167#discussion_r3174925822"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/167"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3174925822/reactions",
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
      "line": null,
      "original_line": 4,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 4,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3174925824",
      "pull_request_review_id": 4213098663,
      "id": 3174925824,
      "node_id": "PRRC_kwDOSNUxQM69PYYA",
      "diff_hunk": "@@ -135,6 +139,7 @@ Quality gates per stage are summarised below; the full Definition of Done lives\n   - **`design-twice`** — explore divergent module shapes when the design has a genuine fork. Produces `design-comparison.md`.\n   - **`arc42-baseline`** — for any architecture-significant feature (SaaS, on-premises, embedded, internal tool, library), drive the Arc42 + 12-Factor questionnaire to lock cross-cutting non-functional and operability decisions before Part C. Produces `arc42-questionnaire.md`, files ADRs for accepted key decisions, and feeds `/spec:design` as canonical input. Sections not applicable to the project type are marked `N/A`.\n   - **`specorator-design`** — canonical brand source (tokens, voice, iconography rules, UI kit, deck system). Invoke before generating user-visible HTML / CSS / mocks. Lift values from `colors_and_type.css` by token name; never invent colors, weights, radii, or shadows. See [ADR-0016](adr/0016-design-system-as-skill.md).\n+  - **Design Track** — when the feature introduces a *new surface* (not just a UI component within an existing surface), run `/design:start <slug>` first. The `design-handoff.md` it produces replaces `ui-designer`'s Part B contribution at Stage 4.",
      "path": "docs/specorator.md",
      "commit_id": "865189d6bb1fbf4968fc5463bd9af9b427e6ddb6",
      "original_commit_id": "865189d6bb1fbf4968fc5463bd9af9b427e6ddb6",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Align Stage 4 guidance with current /spec:design behavior**\n\nThis new guidance says `design-handoff.md` “replaces `ui-designer`’s Part B contribution at Stage 4,” but `/spec:design` still unconditionally spawns `ui-designer` for Part B. That mismatch creates a contradictory workflow: teams following this section may assume Part B is already satisfied after Design Track, while the command still runs a second UI pass, causing duplicated or divergent outputs. Either `/spec:design` needs a design-handoff-aware branch, or this instruction should be softened to avoid claiming replacement today.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-01T19:55:14Z",
      "updated_at": "2026-05-01T19:55:14Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/167#discussion_r3174925824",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/167",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3174925824"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/167#discussion_r3174925824"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/167"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3174925824/reactions",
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
      "line": null,
      "original_line": 142,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 38,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3174935394",
      "pull_request_review_id": 4213109542,
      "id": 3174935394,
      "node_id": "PRRC_kwDOSNUxQM69Pati",
      "diff_hunk": "@@ -271,6 +277,11 @@ The `orchestrator` agent (or a human) reads `workflow-state.md` and:\n | `/roadmap:align <slug>` | Map stakeholders and prepare team communication |\n | `/roadmap:communicate <slug> [audience]` | Produce and log a focused roadmap update |\n | `/roadmap:review <slug>` | Review roadmap confidence, dependencies, risks, and communication needs |\n+| `/design:start <slug>` | Bootstrap a new Design Track workspace |\n+| `/design:frame` | Phase 1 — Frame: produce `design-brief.md` |\n+| `/design:sketch` | Phase 2 — Sketch: produce `sketch.md` |\n+| `/design:mock` | Phase 3 — Mock: assign components + tokens; optionally produce `mock.html` |\n+| `/design:handoff` | Phase 4 — Handoff: produce `design-handoff.md` |",
      "path": "docs/specorator.md",
      "commit_id": "e270f402e6c256372c5fe661f13f2eb663c5a740",
      "original_commit_id": "c6c04631a88d10aa7ac8f888f6fddcdae3024df6",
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
      "body": "Stale re-flag (round 4). Files exist on this branch since round 1 (a79a8c7). `ls .claude/commands/design/` returns `frame.md handoff.md mock.md sketch.md start.md`. `check:commands` passes in `npm run verify`. Codex appears to be line-pattern-matching the slash-command map row without reading the rest of the diff.",
      "created_at": "2026-05-01T19:57:50Z",
      "updated_at": "2026-05-01T19:57:50Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/167#discussion_r3174935394",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/167",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3174935394"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/167#discussion_r3174935394"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/167"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3174935394/reactions",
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
      "start_line": 280,
      "original_start_line": 280,
      "start_side": "RIGHT",
      "line": 284,
      "original_line": 284,
      "side": "RIGHT",
      "in_reply_to_id": 3174845495,
      "author_association": "OWNER",
      "original_position": 58,
      "position": 58,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3174935823",
      "pull_request_review_id": 4213110146,
      "id": 3174935823,
      "node_id": "PRRC_kwDOSNUxQM69Pa0P",
      "diff_hunk": "@@ -0,0 +1,182 @@\n+---\n+name: design-lead\n+description: Use at the start of the Design Track (/design:start). Orchestrates ux-designer and ui-designer to produce a brand-compliant design brief, sketch, and handoff artifact for a new user-visible surface. Does not replace Stage 4 (/spec:design) for feature work.\n+tools: [Read, Edit, Write]",
      "path": ".claude/agents/design-lead.md",
      "commit_id": "865189d6bb1fbf4968fc5463bd9af9b427e6ddb6",
      "original_commit_id": "865189d6bb1fbf4968fc5463bd9af9b427e6ddb6",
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
      "body": "Addressed in 9430fd4. Frontmatter now reads `tools: [Agent, Read, Edit, Write]` so design-lead can dispatch ux-designer, ui-designer, and the optional brand-reviewer per the procedure for each phase. Good catch — without it the track could not execute as documented.",
      "created_at": "2026-05-01T19:57:57Z",
      "updated_at": "2026-05-01T19:57:57Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/167#discussion_r3174935823",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/167",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3174935823"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/167#discussion_r3174935823"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/167"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3174935823/reactions",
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
      "line": null,
      "original_line": 4,
      "side": "RIGHT",
      "in_reply_to_id": 3174925822,
      "author_association": "OWNER",
      "original_position": 4,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3174936406",
      "pull_request_review_id": 4213110837,
      "id": 3174936406,
      "node_id": "PRRC_kwDOSNUxQM69Pa9W",
      "diff_hunk": "@@ -135,6 +139,7 @@ Quality gates per stage are summarised below; the full Definition of Done lives\n   - **`design-twice`** — explore divergent module shapes when the design has a genuine fork. Produces `design-comparison.md`.\n   - **`arc42-baseline`** — for any architecture-significant feature (SaaS, on-premises, embedded, internal tool, library), drive the Arc42 + 12-Factor questionnaire to lock cross-cutting non-functional and operability decisions before Part C. Produces `arc42-questionnaire.md`, files ADRs for accepted key decisions, and feeds `/spec:design` as canonical input. Sections not applicable to the project type are marked `N/A`.\n   - **`specorator-design`** — canonical brand source (tokens, voice, iconography rules, UI kit, deck system). Invoke before generating user-visible HTML / CSS / mocks. Lift values from `colors_and_type.css` by token name; never invent colors, weights, radii, or shadows. See [ADR-0016](adr/0016-design-system-as-skill.md).\n+  - **Design Track** — when the feature introduces a *new surface* (not just a UI component within an existing surface), run `/design:start <slug>` first. The `design-handoff.md` it produces replaces `ui-designer`'s Part B contribution at Stage 4.",
      "path": "docs/specorator.md",
      "commit_id": "865189d6bb1fbf4968fc5463bd9af9b427e6ddb6",
      "original_commit_id": "865189d6bb1fbf4968fc5463bd9af9b427e6ddb6",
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
      "body": "Addressed in 9430fd4. Reworded the Stage 4 pre-design skills bullet: `design-handoff.md` is the canonical input to Part B; `ui-designer` consumes it (component assignments, token references, microcopy, accessibility checklist) rather than redoing the work, and uses Part B only to surface feature-level deltas. Noted that a future ADR will codify a handoff-aware branch in `/spec:design` itself — that change is out of scope for this PR (it would need a parallel patch to `/spec:design` agent procedure + `design.md` template), but the wording no longer claims a replacement that the command does not honor.",
      "created_at": "2026-05-01T19:58:05Z",
      "updated_at": "2026-05-01T19:58:06Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/167#discussion_r3174936406",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/167",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3174936406"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/167#discussion_r3174936406"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/167"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3174936406/reactions",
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
      "line": null,
      "original_line": 142,
      "side": "RIGHT",
      "in_reply_to_id": 3174925824,
      "author_association": "OWNER",
      "original_position": 38,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3174954118",
      "pull_request_review_id": 4213132521,
      "id": 3174954118,
      "node_id": "PRRC_kwDOSNUxQM69PfSG",
      "diff_hunk": "@@ -0,0 +1,29 @@\n+---\n+description: Design Track — Phase 4 (Handoff). Invokes design-lead to sequence ui-designer and produce design-handoff.md, the gate artifact that leaves the track.\n+argument-hint: [design-slug]\n+allowed-tools: [Agent, Read, Edit, Write]\n+model: sonnet\n+---\n+\n+# /design:handoff\n+\n+Run **Phase 4 — Handoff** of the Design Track. Read [`docs/design-track.md`](../../../docs/design-track.md) §3.4. State machine and field names live in [`templates/design-state-template.md`](../../../templates/design-state-template.md).\n+\n+1. Resolve the slug from `$1` or by inspecting `designs/` for a `design-state.md` whose `status` is `handoff-in-progress` (or `mock-complete` ready to advance).",
      "path": ".claude/commands/design/handoff.md",
      "commit_id": "9430fd4025af041883ae97db624c75009f479082",
      "original_commit_id": "9430fd4025af041883ae97db624c75009f479082",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Handle blocked handoff state in slug auto-resolution**\n\nStep 6 explicitly allows setting `status: handoff-in-progress-blocked`, but step 1 only auto-discovers slugs in `handoff-in-progress` (or `mock-complete`). In that blocked scenario, running `/design:handoff` without an explicit slug cannot find the active track, so the phase cannot be resumed through the documented default flow. Include `handoff-in-progress-blocked` in the status filter (and similarly for other phase commands that support `-blocked` states) to keep recovery paths consistent.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-01T20:02:30Z",
      "updated_at": "2026-05-01T20:02:30Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/167#discussion_r3174954118",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/167",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3174954118"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/167#discussion_r3174954118"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/167"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3174954118/reactions",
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
      "line": null,
      "original_line": 12,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 12,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3174976119",
      "pull_request_review_id": 4213157519,
      "id": 3174976119,
      "node_id": "PRRC_kwDOSNUxQM69Pkp3",
      "diff_hunk": "@@ -271,6 +277,11 @@ The `orchestrator` agent (or a human) reads `workflow-state.md` and:\n | `/roadmap:align <slug>` | Map stakeholders and prepare team communication |\n | `/roadmap:communicate <slug> [audience]` | Produce and log a focused roadmap update |\n | `/roadmap:review <slug>` | Review roadmap confidence, dependencies, risks, and communication needs |\n+| `/design:start <slug>` | Bootstrap a new Design Track workspace |\n+| `/design:frame` | Phase 1 — Frame: produce `design-brief.md` |\n+| `/design:sketch` | Phase 2 — Sketch: produce `sketch.md` |\n+| `/design:mock` | Phase 3 — Mock: assign components + tokens; optionally produce `mock.html` |\n+| `/design:handoff` | Phase 4 — Handoff: produce `design-handoff.md` |",
      "path": "docs/specorator.md",
      "commit_id": "e270f402e6c256372c5fe661f13f2eb663c5a740",
      "original_commit_id": "c6c04631a88d10aa7ac8f888f6fddcdae3024df6",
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
      "body": "Stale (round 5, same comment fifth time). Files exist: `.claude/commands/design/{start,frame,sketch,mock,handoff}.md`. Will not reply further on this thread.",
      "created_at": "2026-05-01T20:07:58Z",
      "updated_at": "2026-05-01T20:07:58Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/167#discussion_r3174976119",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/167",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3174976119"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/167#discussion_r3174976119"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/167"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3174976119/reactions",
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
      "start_line": 280,
      "original_start_line": 280,
      "start_side": "RIGHT",
      "line": 284,
      "original_line": 284,
      "side": "RIGHT",
      "in_reply_to_id": 3174845495,
      "author_association": "OWNER",
      "original_position": 58,
      "position": 58,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3174976635",
      "pull_request_review_id": 4213158118,
      "id": 3174976635,
      "node_id": "PRRC_kwDOSNUxQM69Pkx7",
      "diff_hunk": "@@ -0,0 +1,29 @@\n+---\n+description: Design Track — Phase 4 (Handoff). Invokes design-lead to sequence ui-designer and produce design-handoff.md, the gate artifact that leaves the track.\n+argument-hint: [design-slug]\n+allowed-tools: [Agent, Read, Edit, Write]\n+model: sonnet\n+---\n+\n+# /design:handoff\n+\n+Run **Phase 4 — Handoff** of the Design Track. Read [`docs/design-track.md`](../../../docs/design-track.md) §3.4. State machine and field names live in [`templates/design-state-template.md`](../../../templates/design-state-template.md).\n+\n+1. Resolve the slug from `$1` or by inspecting `designs/` for a `design-state.md` whose `status` is `handoff-in-progress` (or `mock-complete` ready to advance).",
      "path": ".claude/commands/design/handoff.md",
      "commit_id": "9430fd4025af041883ae97db624c75009f479082",
      "original_commit_id": "9430fd4025af041883ae97db624c75009f479082",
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
      "body": "Addressed in e270f40. Extended slug auto-discovery in all four phase commands to include the `-blocked` variants:\n\n- frame.md: `frame-in-progress` or `frame-in-progress-blocked` (already had this; clarified pointer to the template's blocked-state convention)\n- sketch.md: `sketch-in-progress`, `sketch-in-progress-blocked`, or `frame-complete` (ready to advance)\n- mock.md: `mock-in-progress`, `mock-in-progress-blocked`, or `sketch-complete` (ready to advance)\n- handoff.md: `handoff-in-progress`, `handoff-in-progress-blocked`, or `mock-complete` (ready to advance)\n\nResume from a blocked phase via no-arg `/design:*` now finds the active track.",
      "created_at": "2026-05-01T20:08:06Z",
      "updated_at": "2026-05-01T20:08:06Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/167#discussion_r3174976635",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/167",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3174976635"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/167#discussion_r3174976635"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/167"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3174976635/reactions",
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
      "line": null,
      "original_line": 12,
      "side": "RIGHT",
      "in_reply_to_id": 3174954118,
      "author_association": "OWNER",
      "original_position": 12,
      "position": 1,
      "subject_type": "line"
    }
  ]
}
```

</details>
