---
number: 6
kind: pull-request
type: pull-request
type_locked: false
title: Add Discovery Track — pre-stage ideation and design sprint
aliases:
  - Add Discovery Track — pre-stage ideation and design sprint
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/6
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-04-27T08:59:35Z
updated_at: 2026-04-27T20:48:21Z
closed_at: 2026-04-27T19:19:33Z
comments_count: 0
events_count: 6
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-04-27T19:19:33Z
merge_commit_sha: 8c412275e3e1fe06a8c7e03cdac05f69bb788b62
base_ref: main
head_ref: claude/add-ideation-brainstorming-fhn6m
review_count: 3
review_comments_count: 4
commit_count: 3
changed_files: 36
additions: 2017
deletions: 18
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

# Add Discovery Track — pre-stage ideation and design sprint

Source: https://github.com/Luis85/agentic-workflow/pull/6

## Body

## Summary

Adds an **opt-in Discovery Track** that runs *before* `/spec:idea` when a team arrives with a blank page rather than a brief. Modelled on the Google Design Sprint, the Double Diamond, MDA framework + Schell's Lenses (game design), Jobs-to-be-Done, and the Riskiest Assumption Test. Output is a `chosen-brief.md` that seeds Stage 1; sprint verdicts are `go` / `no-go` / `pivot`.

The vision per the request: every team has AI agents that either *consult* the human specialist or *take over* the role if no specialist is available.

## How it fits

```
[Discovery Track] -.brief.-> Idea → Research → … → Retro
   (opt-in)
```

- **Five phases** — Frame → Diverge → Converge → Prototype → Validate, plus a Handoff that writes `chosen-brief.md` (0..N per sprint).
- **Seven specialist agents** — `facilitator` orchestrates `product-strategist`, `user-researcher`, `game-designer`, `divergent-thinker`, `critic`, `prototyper`. Each shadows a recognisable human role.
- **Sink** — `discovery/<sprint-slug>/` parallel to `specs/`. The handoff is the only link between the trees.
- **Skip when a brief exists** — teams with a defined feature go straight to `/spec:start` + `/spec:idea`.

## Methodologies cited (with primary sources in `docs/discovery-track.md` and ADR-0005)

- Knapp et al. — *Sprint* (5-day Google Design Sprint)
- AJ&Smart — Design Sprint 2.0 (4-day variant), Lightning Decision Jam
- Design Council — Double Diamond
- Hunicke, LeBlanc, Zubek — MDA framework
- Schell — *The Art of Game Design: A Book of Lenses*
- Christensen / Ulwick — Jobs to be Done (switch interviews + ODI)
- Torres — Continuous Discovery / Opportunity Solution Tree
- Maurya — Lean Canvas
- Ellis — North Star Metric
- Higham — Riskiest Assumption Test
- Stanford d.school / IDEO — How Might We
- Bartle's player taxonomy + Self-Determination Theory (Ryan, Rigby, Przybylski)

## What's in the diff

| Path | What |
|---|---|
| `docs/adr/0005-add-discovery-track-before-stage-1.md` | The architectural decision (Article II, VI compliance) |
| `docs/discovery-track.md` | Full methodology + phase quality gates + method library |
| `templates/discovery-*-template.md` (×7) | Phase artifact templates |
| `.claude/agents/{facilitator,product-strategist,user-researcher,game-designer,divergent-thinker,critic,prototyper}.md` | The 7 new agents |
| `.claude/commands/discovery/{start,frame,diverge,converge,prototype,validate,handoff}.md` | The 7 new slash commands |
| `.claude/skills/discovery-sprint/SKILL.md` | Conversational entry, parallel to `orchestrate` |
| `docs/spec-kit.md`, `docs/sink.md`, `docs/workflow-overview.md` | Hook the new track into the existing kit |
| `AGENTS.md`, `CLAUDE.md`, `README.md` | Entry points updated |
| `.claude/agents/README.md`, `.claude/skills/README.md`, `.claude/commands/README.md` | Catalogs updated |
| `.claude/agents/orchestrator.md`, `.claude/skills/orchestrate/SKILL.md` | Detect blank-page case, recommend Discovery Track |
| `.claude/memory/MEMORY.md`, `docs/adr/README.md` | Index updates |

37 files changed, +2016 / -18.

## Test plan

- [ ] Sanity-read `docs/discovery-track.md` end-to-end; verify the 5 phases, owners, consulted specialists, and quality gates match `ADR-0005`.
- [ ] Verify each of the 7 agent prompts has narrow scope, narrow tools, and clear "do not" boundaries (per `.claude/agents/README.md` conventions).
- [ ] Verify each `/discovery:*` slash command spawns the `facilitator` and references the right template + phase.
- [ ] Verify `discovery-sprint` skill correctly defers to `/orchestrate` when the user already has a brief.
- [ ] Verify `orchestrate` skill detects the blank-page case and recommends `discovery-sprint`.
- [ ] Spot-check a dry-run of `/discovery:start q2-retention-discovery` against the new template.
- [ ] Confirm sink layout (`docs/sink.md`) lists `discovery/<sprint-slug>/` and the chosen-brief handoff path.

https://claude.ai/code/session_01De2Sy4TrerLptaQyfVU6zq

---
_Generated by [Claude Code](https://claude.ai/code/session_01De2Sy4TrerLptaQyfVU6zq)_

## Comments
_No comments._

## Issue Events

```json
[
  {
    "id": 24922583046,
    "node_id": "HRDE_lADOSNUxQM8AAAABAlpaOM8AAAAFzYBwBg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24922583046",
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
    "created_at": "2026-04-27T20:48:21Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/6",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/6/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/6/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/6/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/6",
      "id": 4334443064,
      "node_id": "PR_kwDOSNUxQM7V5Im1",
      "number": 6,
      "title": "Add Discovery Track — pre-stage ideation and design sprint",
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
      "created_at": "2026-04-27T08:59:35Z",
      "updated_at": "2026-04-27T20:48:21Z",
      "closed_at": "2026-04-27T19:19:33Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/6",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/6",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/6.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/6.patch",
        "merged_at": "2026-04-27T19:19:33Z"
      },
      "body": "## Summary\n\nAdds an **opt-in Discovery Track** that runs *before* `/spec:idea` when a team arrives with a blank page rather than a brief. Modelled on the Google Design Sprint, the Double Diamond, MDA framework + Schell's Lenses (game design), Jobs-to-be-Done, and the Riskiest Assumption Test. Output is a `chosen-brief.md` that seeds Stage 1; sprint verdicts are `go` / `no-go` / `pivot`.\n\nThe vision per the request: every team has AI agents that either *consult* the human specialist or *take over* the role if no specialist is available.\n\n## How it fits\n\n```\n[Discovery Track] -.brief.-> Idea → Research → … → Retro\n   (opt-in)\n```\n\n- **Five phases** — Frame → Diverge → Converge → Prototype → Validate, plus a Handoff that writes `chosen-brief.md` (0..N per sprint).\n- **Seven specialist agents** — `facilitator` orchestrates `product-strategist`, `user-researcher`, `game-designer`, `divergent-thinker`, `critic`, `prototyper`. Each shadows a recognisable human role.\n- **Sink** — `discovery/<sprint-slug>/` parallel to `specs/`. The handoff is the only link between the trees.\n- **Skip when a brief exists** — teams with a defined feature go straight to `/spec:start` + `/spec:idea`.\n\n## Methodologies cited (with primary sources in `docs/discovery-track.md` and ADR-0005)\n\n- Knapp et al. — *Sprint* (5-day Google Design Sprint)\n- AJ&Smart — Design Sprint 2.0 (4-day variant), Lightning Decision Jam\n- Design Council — Double Diamond\n- Hunicke, LeBlanc, Zubek — MDA framework\n- Schell — *The Art of Game Design: A Book of Lenses*\n- Christensen / Ulwick — Jobs to be Done (switch interviews + ODI)\n- Torres — Continuous Discovery / Opportunity Solution Tree\n- Maurya — Lean Canvas\n- Ellis — North Star Metric\n- Higham — Riskiest Assumption Test\n- Stanford d.school / IDEO — How Might We\n- Bartle's player taxonomy + Self-Determination Theory (Ryan, Rigby, Przybylski)\n\n## What's in the diff\n\n| Path | What |\n|---|---|\n| `docs/adr/0005-add-discovery-track-before-stage-1.md` | The architectural decision (Article II, VI compliance) |\n| `docs/discovery-track.md` | Full methodology + phase quality gates + method library |\n| `templates/discovery-*-template.md` (×7) | Phase artifact templates |\n| `.claude/agents/{facilitator,product-strategist,user-researcher,game-designer,divergent-thinker,critic,prototyper}.md` | The 7 new agents |\n| `.claude/commands/discovery/{start,frame,diverge,converge,prototype,validate,handoff}.md` | The 7 new slash commands |\n| `.claude/skills/discovery-sprint/SKILL.md` | Conversational entry, parallel to `orchestrate` |\n| `docs/spec-kit.md`, `docs/sink.md`, `docs/workflow-overview.md` | Hook the new track into the existing kit |\n| `AGENTS.md`, `CLAUDE.md`, `README.md` | Entry points updated |\n| `.claude/agents/README.md`, `.claude/skills/README.md`, `.claude/commands/README.md` | Catalogs updated |\n| `.claude/agents/orchestrator.md`, `.claude/skills/orchestrate/SKILL.md` | Detect blank-page case, recommend Discovery Track |\n| `.claude/memory/MEMORY.md`, `docs/adr/README.md` | Index updates |\n\n37 files changed, +2016 / -18.\n\n## Test plan\n\n- [ ] Sanity-read `docs/discovery-track.md` end-to-end; verify the 5 phases, owners, consulted specialists, and quality gates match `ADR-0005`.\n- [ ] Verify each of the 7 agent prompts has narrow scope, narrow tools, and clear \"do not\" boundaries (per `.claude/agents/README.md` conventions).\n- [ ] Verify each `/discovery:*` slash command spawns the `facilitator` and references the right template + phase.\n- [ ] Verify `discovery-sprint` skill correctly defers to `/orchestrate` when the user already has a brief.\n- [ ] Verify `orchestrate` skill detects the blank-page case and recommends `discovery-sprint`.\n- [ ] Spot-check a dry-run of `/discovery:start q2-retention-discovery` against the new template.\n- [ ] Confirm sink layout (`docs/sink.md`) lists `discovery/<sprint-slug>/` and the chosen-brief handoff path.\n\nhttps://claude.ai/code/session_01De2Sy4TrerLptaQyfVU6zq\n\n---\n_Generated by [Claude Code](https://claude.ai/code/session_01De2Sy4TrerLptaQyfVU6zq)_",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/6/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/6/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 24920224133,
    "node_id": "REFE_lADOSNUxQM8AAAABAlpaOM8AAAAFzVxxhQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24920224133",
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
    "commit_id": "382efcdbedca7bc52ff28d3695fe8a66241aae40",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/382efcdbedca7bc52ff28d3695fe8a66241aae40",
    "created_at": "2026-04-27T19:33:01Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/6",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/6/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/6/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/6/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/6",
      "id": 4334443064,
      "node_id": "PR_kwDOSNUxQM7V5Im1",
      "number": 6,
      "title": "Add Discovery Track — pre-stage ideation and design sprint",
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
      "created_at": "2026-04-27T08:59:35Z",
      "updated_at": "2026-04-27T20:48:21Z",
      "closed_at": "2026-04-27T19:19:33Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/6",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/6",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/6.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/6.patch",
        "merged_at": "2026-04-27T19:19:33Z"
      },
      "body": "## Summary\n\nAdds an **opt-in Discovery Track** that runs *before* `/spec:idea` when a team arrives with a blank page rather than a brief. Modelled on the Google Design Sprint, the Double Diamond, MDA framework + Schell's Lenses (game design), Jobs-to-be-Done, and the Riskiest Assumption Test. Output is a `chosen-brief.md` that seeds Stage 1; sprint verdicts are `go` / `no-go` / `pivot`.\n\nThe vision per the request: every team has AI agents that either *consult* the human specialist or *take over* the role if no specialist is available.\n\n## How it fits\n\n```\n[Discovery Track] -.brief.-> Idea → Research → … → Retro\n   (opt-in)\n```\n\n- **Five phases** — Frame → Diverge → Converge → Prototype → Validate, plus a Handoff that writes `chosen-brief.md` (0..N per sprint).\n- **Seven specialist agents** — `facilitator` orchestrates `product-strategist`, `user-researcher`, `game-designer`, `divergent-thinker`, `critic`, `prototyper`. Each shadows a recognisable human role.\n- **Sink** — `discovery/<sprint-slug>/` parallel to `specs/`. The handoff is the only link between the trees.\n- **Skip when a brief exists** — teams with a defined feature go straight to `/spec:start` + `/spec:idea`.\n\n## Methodologies cited (with primary sources in `docs/discovery-track.md` and ADR-0005)\n\n- Knapp et al. — *Sprint* (5-day Google Design Sprint)\n- AJ&Smart — Design Sprint 2.0 (4-day variant), Lightning Decision Jam\n- Design Council — Double Diamond\n- Hunicke, LeBlanc, Zubek — MDA framework\n- Schell — *The Art of Game Design: A Book of Lenses*\n- Christensen / Ulwick — Jobs to be Done (switch interviews + ODI)\n- Torres — Continuous Discovery / Opportunity Solution Tree\n- Maurya — Lean Canvas\n- Ellis — North Star Metric\n- Higham — Riskiest Assumption Test\n- Stanford d.school / IDEO — How Might We\n- Bartle's player taxonomy + Self-Determination Theory (Ryan, Rigby, Przybylski)\n\n## What's in the diff\n\n| Path | What |\n|---|---|\n| `docs/adr/0005-add-discovery-track-before-stage-1.md` | The architectural decision (Article II, VI compliance) |\n| `docs/discovery-track.md` | Full methodology + phase quality gates + method library |\n| `templates/discovery-*-template.md` (×7) | Phase artifact templates |\n| `.claude/agents/{facilitator,product-strategist,user-researcher,game-designer,divergent-thinker,critic,prototyper}.md` | The 7 new agents |\n| `.claude/commands/discovery/{start,frame,diverge,converge,prototype,validate,handoff}.md` | The 7 new slash commands |\n| `.claude/skills/discovery-sprint/SKILL.md` | Conversational entry, parallel to `orchestrate` |\n| `docs/spec-kit.md`, `docs/sink.md`, `docs/workflow-overview.md` | Hook the new track into the existing kit |\n| `AGENTS.md`, `CLAUDE.md`, `README.md` | Entry points updated |\n| `.claude/agents/README.md`, `.claude/skills/README.md`, `.claude/commands/README.md` | Catalogs updated |\n| `.claude/agents/orchestrator.md`, `.claude/skills/orchestrate/SKILL.md` | Detect blank-page case, recommend Discovery Track |\n| `.claude/memory/MEMORY.md`, `docs/adr/README.md` | Index updates |\n\n37 files changed, +2016 / -18.\n\n## Test plan\n\n- [ ] Sanity-read `docs/discovery-track.md` end-to-end; verify the 5 phases, owners, consulted specialists, and quality gates match `ADR-0005`.\n- [ ] Verify each of the 7 agent prompts has narrow scope, narrow tools, and clear \"do not\" boundaries (per `.claude/agents/README.md` conventions).\n- [ ] Verify each `/discovery:*` slash command spawns the `facilitator` and references the right template + phase.\n- [ ] Verify `discovery-sprint` skill correctly defers to `/orchestrate` when the user already has a brief.\n- [ ] Verify `orchestrate` skill detects the blank-page case and recommends `discovery-sprint`.\n- [ ] Spot-check a dry-run of `/discovery:start q2-retention-discovery` against the new template.\n- [ ] Confirm sink layout (`docs/sink.md`) lists `discovery/<sprint-slug>/` and the chosen-brief handoff path.\n\nhttps://claude.ai/code/session_01De2Sy4TrerLptaQyfVU6zq\n\n---\n_Generated by [Claude Code](https://claude.ai/code/session_01De2Sy4TrerLptaQyfVU6zq)_",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/6/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/6/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 24919843302,
    "node_id": "CE_lADOSNUxQM8AAAABAlpaOM8AAAAFzVah5g",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24919843302",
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
    "created_at": "2026-04-27T19:19:33Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/6",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/6/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/6/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/6/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/6",
      "id": 4334443064,
      "node_id": "PR_kwDOSNUxQM7V5Im1",
      "number": 6,
      "title": "Add Discovery Track — pre-stage ideation and design sprint",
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
      "created_at": "2026-04-27T08:59:35Z",
      "updated_at": "2026-04-27T20:48:21Z",
      "closed_at": "2026-04-27T19:19:33Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/6",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/6",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/6.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/6.patch",
        "merged_at": "2026-04-27T19:19:33Z"
      },
      "body": "## Summary\n\nAdds an **opt-in Discovery Track** that runs *before* `/spec:idea` when a team arrives with a blank page rather than a brief. Modelled on the Google Design Sprint, the Double Diamond, MDA framework + Schell's Lenses (game design), Jobs-to-be-Done, and the Riskiest Assumption Test. Output is a `chosen-brief.md` that seeds Stage 1; sprint verdicts are `go` / `no-go` / `pivot`.\n\nThe vision per the request: every team has AI agents that either *consult* the human specialist or *take over* the role if no specialist is available.\n\n## How it fits\n\n```\n[Discovery Track] -.brief.-> Idea → Research → … → Retro\n   (opt-in)\n```\n\n- **Five phases** — Frame → Diverge → Converge → Prototype → Validate, plus a Handoff that writes `chosen-brief.md` (0..N per sprint).\n- **Seven specialist agents** — `facilitator` orchestrates `product-strategist`, `user-researcher`, `game-designer`, `divergent-thinker`, `critic`, `prototyper`. Each shadows a recognisable human role.\n- **Sink** — `discovery/<sprint-slug>/` parallel to `specs/`. The handoff is the only link between the trees.\n- **Skip when a brief exists** — teams with a defined feature go straight to `/spec:start` + `/spec:idea`.\n\n## Methodologies cited (with primary sources in `docs/discovery-track.md` and ADR-0005)\n\n- Knapp et al. — *Sprint* (5-day Google Design Sprint)\n- AJ&Smart — Design Sprint 2.0 (4-day variant), Lightning Decision Jam\n- Design Council — Double Diamond\n- Hunicke, LeBlanc, Zubek — MDA framework\n- Schell — *The Art of Game Design: A Book of Lenses*\n- Christensen / Ulwick — Jobs to be Done (switch interviews + ODI)\n- Torres — Continuous Discovery / Opportunity Solution Tree\n- Maurya — Lean Canvas\n- Ellis — North Star Metric\n- Higham — Riskiest Assumption Test\n- Stanford d.school / IDEO — How Might We\n- Bartle's player taxonomy + Self-Determination Theory (Ryan, Rigby, Przybylski)\n\n## What's in the diff\n\n| Path | What |\n|---|---|\n| `docs/adr/0005-add-discovery-track-before-stage-1.md` | The architectural decision (Article II, VI compliance) |\n| `docs/discovery-track.md` | Full methodology + phase quality gates + method library |\n| `templates/discovery-*-template.md` (×7) | Phase artifact templates |\n| `.claude/agents/{facilitator,product-strategist,user-researcher,game-designer,divergent-thinker,critic,prototyper}.md` | The 7 new agents |\n| `.claude/commands/discovery/{start,frame,diverge,converge,prototype,validate,handoff}.md` | The 7 new slash commands |\n| `.claude/skills/discovery-sprint/SKILL.md` | Conversational entry, parallel to `orchestrate` |\n| `docs/spec-kit.md`, `docs/sink.md`, `docs/workflow-overview.md` | Hook the new track into the existing kit |\n| `AGENTS.md`, `CLAUDE.md`, `README.md` | Entry points updated |\n| `.claude/agents/README.md`, `.claude/skills/README.md`, `.claude/commands/README.md` | Catalogs updated |\n| `.claude/agents/orchestrator.md`, `.claude/skills/orchestrate/SKILL.md` | Detect blank-page case, recommend Discovery Track |\n| `.claude/memory/MEMORY.md`, `docs/adr/README.md` | Index updates |\n\n37 files changed, +2016 / -18.\n\n## Test plan\n\n- [ ] Sanity-read `docs/discovery-track.md` end-to-end; verify the 5 phases, owners, consulted specialists, and quality gates match `ADR-0005`.\n- [ ] Verify each of the 7 agent prompts has narrow scope, narrow tools, and clear \"do not\" boundaries (per `.claude/agents/README.md` conventions).\n- [ ] Verify each `/discovery:*` slash command spawns the `facilitator` and references the right template + phase.\n- [ ] Verify `discovery-sprint` skill correctly defers to `/orchestrate` when the user already has a brief.\n- [ ] Verify `orchestrate` skill detects the blank-page case and recommends `discovery-sprint`.\n- [ ] Spot-check a dry-run of `/discovery:start q2-retention-discovery` against the new template.\n- [ ] Confirm sink layout (`docs/sink.md`) lists `discovery/<sprint-slug>/` and the chosen-brief handoff path.\n\nhttps://claude.ai/code/session_01De2Sy4TrerLptaQyfVU6zq\n\n---\n_Generated by [Claude Code](https://claude.ai/code/session_01De2Sy4TrerLptaQyfVU6zq)_",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/6/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/6/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 24919843255,
    "node_id": "ME_lADOSNUxQM8AAAABAlpaOM8AAAAFzVahtw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24919843255",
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
    "commit_id": "8c412275e3e1fe06a8c7e03cdac05f69bb788b62",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/8c412275e3e1fe06a8c7e03cdac05f69bb788b62",
    "created_at": "2026-04-27T19:19:33Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/6",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/6/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/6/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/6/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/6",
      "id": 4334443064,
      "node_id": "PR_kwDOSNUxQM7V5Im1",
      "number": 6,
      "title": "Add Discovery Track — pre-stage ideation and design sprint",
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
      "created_at": "2026-04-27T08:59:35Z",
      "updated_at": "2026-04-27T20:48:21Z",
      "closed_at": "2026-04-27T19:19:33Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/6",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/6",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/6.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/6.patch",
        "merged_at": "2026-04-27T19:19:33Z"
      },
      "body": "## Summary\n\nAdds an **opt-in Discovery Track** that runs *before* `/spec:idea` when a team arrives with a blank page rather than a brief. Modelled on the Google Design Sprint, the Double Diamond, MDA framework + Schell's Lenses (game design), Jobs-to-be-Done, and the Riskiest Assumption Test. Output is a `chosen-brief.md` that seeds Stage 1; sprint verdicts are `go` / `no-go` / `pivot`.\n\nThe vision per the request: every team has AI agents that either *consult* the human specialist or *take over* the role if no specialist is available.\n\n## How it fits\n\n```\n[Discovery Track] -.brief.-> Idea → Research → … → Retro\n   (opt-in)\n```\n\n- **Five phases** — Frame → Diverge → Converge → Prototype → Validate, plus a Handoff that writes `chosen-brief.md` (0..N per sprint).\n- **Seven specialist agents** — `facilitator` orchestrates `product-strategist`, `user-researcher`, `game-designer`, `divergent-thinker`, `critic`, `prototyper`. Each shadows a recognisable human role.\n- **Sink** — `discovery/<sprint-slug>/` parallel to `specs/`. The handoff is the only link between the trees.\n- **Skip when a brief exists** — teams with a defined feature go straight to `/spec:start` + `/spec:idea`.\n\n## Methodologies cited (with primary sources in `docs/discovery-track.md` and ADR-0005)\n\n- Knapp et al. — *Sprint* (5-day Google Design Sprint)\n- AJ&Smart — Design Sprint 2.0 (4-day variant), Lightning Decision Jam\n- Design Council — Double Diamond\n- Hunicke, LeBlanc, Zubek — MDA framework\n- Schell — *The Art of Game Design: A Book of Lenses*\n- Christensen / Ulwick — Jobs to be Done (switch interviews + ODI)\n- Torres — Continuous Discovery / Opportunity Solution Tree\n- Maurya — Lean Canvas\n- Ellis — North Star Metric\n- Higham — Riskiest Assumption Test\n- Stanford d.school / IDEO — How Might We\n- Bartle's player taxonomy + Self-Determination Theory (Ryan, Rigby, Przybylski)\n\n## What's in the diff\n\n| Path | What |\n|---|---|\n| `docs/adr/0005-add-discovery-track-before-stage-1.md` | The architectural decision (Article II, VI compliance) |\n| `docs/discovery-track.md` | Full methodology + phase quality gates + method library |\n| `templates/discovery-*-template.md` (×7) | Phase artifact templates |\n| `.claude/agents/{facilitator,product-strategist,user-researcher,game-designer,divergent-thinker,critic,prototyper}.md` | The 7 new agents |\n| `.claude/commands/discovery/{start,frame,diverge,converge,prototype,validate,handoff}.md` | The 7 new slash commands |\n| `.claude/skills/discovery-sprint/SKILL.md` | Conversational entry, parallel to `orchestrate` |\n| `docs/spec-kit.md`, `docs/sink.md`, `docs/workflow-overview.md` | Hook the new track into the existing kit |\n| `AGENTS.md`, `CLAUDE.md`, `README.md` | Entry points updated |\n| `.claude/agents/README.md`, `.claude/skills/README.md`, `.claude/commands/README.md` | Catalogs updated |\n| `.claude/agents/orchestrator.md`, `.claude/skills/orchestrate/SKILL.md` | Detect blank-page case, recommend Discovery Track |\n| `.claude/memory/MEMORY.md`, `docs/adr/README.md` | Index updates |\n\n37 files changed, +2016 / -18.\n\n## Test plan\n\n- [ ] Sanity-read `docs/discovery-track.md` end-to-end; verify the 5 phases, owners, consulted specialists, and quality gates match `ADR-0005`.\n- [ ] Verify each of the 7 agent prompts has narrow scope, narrow tools, and clear \"do not\" boundaries (per `.claude/agents/README.md` conventions).\n- [ ] Verify each `/discovery:*` slash command spawns the `facilitator` and references the right template + phase.\n- [ ] Verify `discovery-sprint` skill correctly defers to `/orchestrate` when the user already has a brief.\n- [ ] Verify `orchestrate` skill detects the blank-page case and recommends `discovery-sprint`.\n- [ ] Spot-check a dry-run of `/discovery:start q2-retention-discovery` against the new template.\n- [ ] Confirm sink layout (`docs/sink.md`) lists `discovery/<sprint-slug>/` and the chosen-brief handoff path.\n\nhttps://claude.ai/code/session_01De2Sy4TrerLptaQyfVU6zq\n\n---\n_Generated by [Claude Code](https://claude.ai/code/session_01De2Sy4TrerLptaQyfVU6zq)_",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/6/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/6/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 24898277957,
    "node_id": "REFE_lADOSNUxQM8AAAABAlpaOM8AAAAFzA2SRQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24898277957",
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
    "commit_id": "70c9104bae2ccaf89ceabec85c1d001c6eaa8d6d",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/70c9104bae2ccaf89ceabec85c1d001c6eaa8d6d",
    "created_at": "2026-04-27T09:05:52Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/6",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/6/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/6/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/6/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/6",
      "id": 4334443064,
      "node_id": "PR_kwDOSNUxQM7V5Im1",
      "number": 6,
      "title": "Add Discovery Track — pre-stage ideation and design sprint",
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
      "created_at": "2026-04-27T08:59:35Z",
      "updated_at": "2026-04-27T20:48:21Z",
      "closed_at": "2026-04-27T19:19:33Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/6",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/6",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/6.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/6.patch",
        "merged_at": "2026-04-27T19:19:33Z"
      },
      "body": "## Summary\n\nAdds an **opt-in Discovery Track** that runs *before* `/spec:idea` when a team arrives with a blank page rather than a brief. Modelled on the Google Design Sprint, the Double Diamond, MDA framework + Schell's Lenses (game design), Jobs-to-be-Done, and the Riskiest Assumption Test. Output is a `chosen-brief.md` that seeds Stage 1; sprint verdicts are `go` / `no-go` / `pivot`.\n\nThe vision per the request: every team has AI agents that either *consult* the human specialist or *take over* the role if no specialist is available.\n\n## How it fits\n\n```\n[Discovery Track] -.brief.-> Idea → Research → … → Retro\n   (opt-in)\n```\n\n- **Five phases** — Frame → Diverge → Converge → Prototype → Validate, plus a Handoff that writes `chosen-brief.md` (0..N per sprint).\n- **Seven specialist agents** — `facilitator` orchestrates `product-strategist`, `user-researcher`, `game-designer`, `divergent-thinker`, `critic`, `prototyper`. Each shadows a recognisable human role.\n- **Sink** — `discovery/<sprint-slug>/` parallel to `specs/`. The handoff is the only link between the trees.\n- **Skip when a brief exists** — teams with a defined feature go straight to `/spec:start` + `/spec:idea`.\n\n## Methodologies cited (with primary sources in `docs/discovery-track.md` and ADR-0005)\n\n- Knapp et al. — *Sprint* (5-day Google Design Sprint)\n- AJ&Smart — Design Sprint 2.0 (4-day variant), Lightning Decision Jam\n- Design Council — Double Diamond\n- Hunicke, LeBlanc, Zubek — MDA framework\n- Schell — *The Art of Game Design: A Book of Lenses*\n- Christensen / Ulwick — Jobs to be Done (switch interviews + ODI)\n- Torres — Continuous Discovery / Opportunity Solution Tree\n- Maurya — Lean Canvas\n- Ellis — North Star Metric\n- Higham — Riskiest Assumption Test\n- Stanford d.school / IDEO — How Might We\n- Bartle's player taxonomy + Self-Determination Theory (Ryan, Rigby, Przybylski)\n\n## What's in the diff\n\n| Path | What |\n|---|---|\n| `docs/adr/0005-add-discovery-track-before-stage-1.md` | The architectural decision (Article II, VI compliance) |\n| `docs/discovery-track.md` | Full methodology + phase quality gates + method library |\n| `templates/discovery-*-template.md` (×7) | Phase artifact templates |\n| `.claude/agents/{facilitator,product-strategist,user-researcher,game-designer,divergent-thinker,critic,prototyper}.md` | The 7 new agents |\n| `.claude/commands/discovery/{start,frame,diverge,converge,prototype,validate,handoff}.md` | The 7 new slash commands |\n| `.claude/skills/discovery-sprint/SKILL.md` | Conversational entry, parallel to `orchestrate` |\n| `docs/spec-kit.md`, `docs/sink.md`, `docs/workflow-overview.md` | Hook the new track into the existing kit |\n| `AGENTS.md`, `CLAUDE.md`, `README.md` | Entry points updated |\n| `.claude/agents/README.md`, `.claude/skills/README.md`, `.claude/commands/README.md` | Catalogs updated |\n| `.claude/agents/orchestrator.md`, `.claude/skills/orchestrate/SKILL.md` | Detect blank-page case, recommend Discovery Track |\n| `.claude/memory/MEMORY.md`, `docs/adr/README.md` | Index updates |\n\n37 files changed, +2016 / -18.\n\n## Test plan\n\n- [ ] Sanity-read `docs/discovery-track.md` end-to-end; verify the 5 phases, owners, consulted specialists, and quality gates match `ADR-0005`.\n- [ ] Verify each of the 7 agent prompts has narrow scope, narrow tools, and clear \"do not\" boundaries (per `.claude/agents/README.md` conventions).\n- [ ] Verify each `/discovery:*` slash command spawns the `facilitator` and references the right template + phase.\n- [ ] Verify `discovery-sprint` skill correctly defers to `/orchestrate` when the user already has a brief.\n- [ ] Verify `orchestrate` skill detects the blank-page case and recommends `discovery-sprint`.\n- [ ] Spot-check a dry-run of `/discovery:start q2-retention-discovery` against the new template.\n- [ ] Confirm sink layout (`docs/sink.md`) lists `discovery/<sprint-slug>/` and the chosen-brief handoff path.\n\nhttps://claude.ai/code/session_01De2Sy4TrerLptaQyfVU6zq\n\n---\n_Generated by [Claude Code](https://claude.ai/code/session_01De2Sy4TrerLptaQyfVU6zq)_",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/6/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/6/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 24898268294,
    "node_id": "REFE_lADOSNUxQM8AAAABAlpaOM8AAAAFzA1shg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24898268294",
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
    "commit_id": "a092c79524d41f21bc66858343261855231579e0",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/a092c79524d41f21bc66858343261855231579e0",
    "created_at": "2026-04-27T09:05:37Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/6",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/6/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/6/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/6/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/6",
      "id": 4334443064,
      "node_id": "PR_kwDOSNUxQM7V5Im1",
      "number": 6,
      "title": "Add Discovery Track — pre-stage ideation and design sprint",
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
      "created_at": "2026-04-27T08:59:35Z",
      "updated_at": "2026-04-27T20:48:21Z",
      "closed_at": "2026-04-27T19:19:33Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/6",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/6",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/6.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/6.patch",
        "merged_at": "2026-04-27T19:19:33Z"
      },
      "body": "## Summary\n\nAdds an **opt-in Discovery Track** that runs *before* `/spec:idea` when a team arrives with a blank page rather than a brief. Modelled on the Google Design Sprint, the Double Diamond, MDA framework + Schell's Lenses (game design), Jobs-to-be-Done, and the Riskiest Assumption Test. Output is a `chosen-brief.md` that seeds Stage 1; sprint verdicts are `go` / `no-go` / `pivot`.\n\nThe vision per the request: every team has AI agents that either *consult* the human specialist or *take over* the role if no specialist is available.\n\n## How it fits\n\n```\n[Discovery Track] -.brief.-> Idea → Research → … → Retro\n   (opt-in)\n```\n\n- **Five phases** — Frame → Diverge → Converge → Prototype → Validate, plus a Handoff that writes `chosen-brief.md` (0..N per sprint).\n- **Seven specialist agents** — `facilitator` orchestrates `product-strategist`, `user-researcher`, `game-designer`, `divergent-thinker`, `critic`, `prototyper`. Each shadows a recognisable human role.\n- **Sink** — `discovery/<sprint-slug>/` parallel to `specs/`. The handoff is the only link between the trees.\n- **Skip when a brief exists** — teams with a defined feature go straight to `/spec:start` + `/spec:idea`.\n\n## Methodologies cited (with primary sources in `docs/discovery-track.md` and ADR-0005)\n\n- Knapp et al. — *Sprint* (5-day Google Design Sprint)\n- AJ&Smart — Design Sprint 2.0 (4-day variant), Lightning Decision Jam\n- Design Council — Double Diamond\n- Hunicke, LeBlanc, Zubek — MDA framework\n- Schell — *The Art of Game Design: A Book of Lenses*\n- Christensen / Ulwick — Jobs to be Done (switch interviews + ODI)\n- Torres — Continuous Discovery / Opportunity Solution Tree\n- Maurya — Lean Canvas\n- Ellis — North Star Metric\n- Higham — Riskiest Assumption Test\n- Stanford d.school / IDEO — How Might We\n- Bartle's player taxonomy + Self-Determination Theory (Ryan, Rigby, Przybylski)\n\n## What's in the diff\n\n| Path | What |\n|---|---|\n| `docs/adr/0005-add-discovery-track-before-stage-1.md` | The architectural decision (Article II, VI compliance) |\n| `docs/discovery-track.md` | Full methodology + phase quality gates + method library |\n| `templates/discovery-*-template.md` (×7) | Phase artifact templates |\n| `.claude/agents/{facilitator,product-strategist,user-researcher,game-designer,divergent-thinker,critic,prototyper}.md` | The 7 new agents |\n| `.claude/commands/discovery/{start,frame,diverge,converge,prototype,validate,handoff}.md` | The 7 new slash commands |\n| `.claude/skills/discovery-sprint/SKILL.md` | Conversational entry, parallel to `orchestrate` |\n| `docs/spec-kit.md`, `docs/sink.md`, `docs/workflow-overview.md` | Hook the new track into the existing kit |\n| `AGENTS.md`, `CLAUDE.md`, `README.md` | Entry points updated |\n| `.claude/agents/README.md`, `.claude/skills/README.md`, `.claude/commands/README.md` | Catalogs updated |\n| `.claude/agents/orchestrator.md`, `.claude/skills/orchestrate/SKILL.md` | Detect blank-page case, recommend Discovery Track |\n| `.claude/memory/MEMORY.md`, `docs/adr/README.md` | Index updates |\n\n37 files changed, +2016 / -18.\n\n## Test plan\n\n- [ ] Sanity-read `docs/discovery-track.md` end-to-end; verify the 5 phases, owners, consulted specialists, and quality gates match `ADR-0005`.\n- [ ] Verify each of the 7 agent prompts has narrow scope, narrow tools, and clear \"do not\" boundaries (per `.claude/agents/README.md` conventions).\n- [ ] Verify each `/discovery:*` slash command spawns the `facilitator` and references the right template + phase.\n- [ ] Verify `discovery-sprint` skill correctly defers to `/orchestrate` when the user already has a brief.\n- [ ] Verify `orchestrate` skill detects the blank-page case and recommends `discovery-sprint`.\n- [ ] Spot-check a dry-run of `/discovery:start q2-retention-discovery` against the new template.\n- [ ] Confirm sink layout (`docs/sink.md`) lists `discovery/<sprint-slug>/` and the chosen-brief handoff path.\n\nhttps://claude.ai/code/session_01De2Sy4TrerLptaQyfVU6zq\n\n---\n_Generated by [Claude Code](https://claude.ai/code/session_01De2Sy4TrerLptaQyfVU6zq)_",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/6/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/6/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  }
]
```

## Reviews

### Review 4179551579

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: 7f9da7f17f50b1abeb6613833a5c37bf5bd1fc3b
- Submitted: 2026-04-27T09:04:40Z
- URL: https://github.com/Luis85/agentic-workflow/pull/6#pullrequestreview-4179551579


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `7f9da7f17f`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4183503034

- Author: Luis85
- State: COMMENTED
- Commit: 70c9104bae2ccaf89ceabec85c1d001c6eaa8d6d
- Submitted: 2026-04-27T19:06:09Z
- URL: https://github.com/Luis85/agentic-workflow/pull/6#pullrequestreview-4183503034

_No body._

### Review 4183503268

- Author: Luis85
- State: COMMENTED
- Commit: 70c9104bae2ccaf89ceabec85c1d001c6eaa8d6d
- Submitted: 2026-04-27T19:06:12Z
- URL: https://github.com/Luis85/agentic-workflow/pull/6#pullrequestreview-4183503268

_No body._

## Review Comments

### Review Comment 3146090250

- Author: chatgpt-codex-connector[bot]
- Path: .claude/memory/MEMORY.md
- Line: 16
- Commit: 7f9da7f17f50b1abeb6613833a5c37bf5bd1fc3b
- Created: 2026-04-27T09:04:40Z
- Updated: 2026-04-27T09:04:40Z
- URL: https://github.com/Luis85/agentic-workflow/pull/6#discussion_r3146090250

```diff
@@ -13,6 +13,7 @@ See [`README.md`](./README.md) for what belongs here and how to update it.
 
 > How we work — conventions every contributor (human or agent) follows.
 
+- **Discovery before idea, when there's no brief** — when the team is starting from a blank page (not a stated brief), run the Discovery Track first (`/discovery:start` … `/discovery:handoff`) to produce `chosen-brief.md`, which then feeds `/spec:idea`. Skip the track when a brief already exists. See [`docs/discovery-track.md`](../../docs/discovery-track.md) and [ADR-0005](../../docs/adr/0005-add-discovery-track-before-stage-1.md).
```

**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Split memory updates into a memory-only PR**

This commit adds a `.claude/memory/` change alongside broad workflow changes, but `AGENTS.md` (Operating rules) and `MEMORY.md` itself require memory edits to ride in their own PR and not be bundled with other repo changes. Keeping this line here violates that project rule and weakens auditability of operational memory updates.

Useful? React with 👍 / 👎.

### Review Comment 3146090256

- Author: chatgpt-codex-connector[bot]
- Path: .claude/commands/discovery/handoff.md
- Line: 25
- Commit: a092c79524d41f21bc66858343261855231579e0
- Created: 2026-04-27T09:04:40Z
- Updated: 2026-04-27T09:04:40Z
- URL: https://github.com/Luis85/agentic-workflow/pull/6#discussion_r3146090256

```diff
@@ -0,0 +1,35 @@
+---
+description: Discovery Track — Handoff. Writes chosen-brief.md (one per surviving concept) and recommends /spec:start + /spec:idea. Only runs when validation verdict is "go".
+argument-hint: [sprint-slug]
+allowed-tools: [Agent, Read, Edit, Write]
+model: sonnet
+---
+
+# /discovery:handoff
+
+Run the **Handoff** phase of the Discovery Track. Read [`docs/discovery-track.md`](../../../docs/discovery-track.md) §3.6.
+
+1. Resolve the sprint slug from `$1` or `discovery-state.md`.
+2. Read `validation.md`'s frontmatter `verdict:` field.
+3. **If verdict is `no-go`** — there is nothing to hand off. Set `discovery-state.md` `status: no-go` (if not already), confirm the final hand-off note captures lessons, and report to the user that the sprint successfully killed the candidates. Do not create `chosen-brief.md`. Do not recommend `/spec:start`.
+4. **If verdict is `pivot`** — recommend either re-running `/discovery:frame` with new framing on the same sprint, or closing this sprint and starting a fresh one (`/discovery:start <new-slug>`). Do not create `chosen-brief.md`.
+5. **If verdict is `go`** — proceed:
+   1. **Spawn the `facilitator` subagent** (consulted: `product-strategist`).
+   2. For each concept whose hypothesis was *supported* in `validation.md`, produce one `chosen-brief.md` (or `chosen-brief-c-NNN.md` if multiple) from [`templates/discovery-chosen-brief-template.md`](../../../templates/discovery-chosen-brief-template.md).
+   3. Each brief carries forward: validation evidence, customer segment, JTBD, North Star served, remaining riskiest assumptions (becomes the analyst's research agenda), open questions, constraints, MDA framing, and a recommended feature slug + AREA.
+   4. Update `discovery-state.md`: `status: complete`, `chosen_briefs: [<feature-slug>, ...]`, append a final hand-off note.
+6. Recommend the next slash commands per surviving brief:
+
+   ```
+   /spec:start <recommended_feature_slug> [<AREA>]
+   /spec:idea
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Gate next-step recommendations to `go` verdict only**

Steps 3–4 explicitly say not to recommend `/spec:start` for `no-go` or `pivot`, but this step still unconditionally emits `/spec:start` and `/spec:idea`. If the command is followed linearly after a non-`go` verdict, users can be routed into Stage 1 without a surviving concept, bypassing the discovery gate.

Useful? React with 👍 / 👎.

### Review Comment 3149579029

- Author: Luis85
- Path: .claude/memory/MEMORY.md
- Line: 16
- Commit: 7f9da7f17f50b1abeb6613833a5c37bf5bd1fc3b
- Created: 2026-04-27T19:06:09Z
- Updated: 2026-04-27T19:06:09Z
- URL: https://github.com/Luis85/agentic-workflow/pull/6#discussion_r3149579029

```diff
@@ -13,6 +13,7 @@ See [`README.md`](./README.md) for what belongs here and how to update it.
 
 > How we work — conventions every contributor (human or agent) follows.
 
+- **Discovery before idea, when there's no brief** — when the team is starting from a blank page (not a stated brief), run the Discovery Track first (`/discovery:start` … `/discovery:handoff`) to produce `chosen-brief.md`, which then feeds `/spec:idea`. Skip the track when a brief already exists. See [`docs/discovery-track.md`](../../docs/discovery-track.md) and [ADR-0005](../../docs/adr/0005-add-discovery-track-before-stage-1.md).
```

Addressed in `a092c79` — the `.claude/memory/MEMORY.md` edit has been reverted to `origin/main`. The discovery-rule entry will land in a dedicated memory-only follow-up PR per `feedback_memory_edits.md`. This thread is now outdated.

---
_Generated by [Claude Code](https://claude.ai/code)_

### Review Comment 3149579283

- Author: Luis85
- Path: .claude/commands/discovery/handoff.md
- Line: 25
- Commit: a092c79524d41f21bc66858343261855231579e0
- Created: 2026-04-27T19:06:12Z
- Updated: 2026-04-27T19:06:12Z
- URL: https://github.com/Luis85/agentic-workflow/pull/6#discussion_r3149579283

```diff
@@ -0,0 +1,35 @@
+---
+description: Discovery Track — Handoff. Writes chosen-brief.md (one per surviving concept) and recommends /spec:start + /spec:idea. Only runs when validation verdict is "go".
+argument-hint: [sprint-slug]
+allowed-tools: [Agent, Read, Edit, Write]
+model: sonnet
+---
+
+# /discovery:handoff
+
+Run the **Handoff** phase of the Discovery Track. Read [`docs/discovery-track.md`](../../../docs/discovery-track.md) §3.6.
+
+1. Resolve the sprint slug from `$1` or `discovery-state.md`.
+2. Read `validation.md`'s frontmatter `verdict:` field.
+3. **If verdict is `no-go`** — there is nothing to hand off. Set `discovery-state.md` `status: no-go` (if not already), confirm the final hand-off note captures lessons, and report to the user that the sprint successfully killed the candidates. Do not create `chosen-brief.md`. Do not recommend `/spec:start`.
+4. **If verdict is `pivot`** — recommend either re-running `/discovery:frame` with new framing on the same sprint, or closing this sprint and starting a fresh one (`/discovery:start <new-slug>`). Do not create `chosen-brief.md`.
+5. **If verdict is `go`** — proceed:
+   1. **Spawn the `facilitator` subagent** (consulted: `product-strategist`).
+   2. For each concept whose hypothesis was *supported* in `validation.md`, produce one `chosen-brief.md` (or `chosen-brief-c-NNN.md` if multiple) from [`templates/discovery-chosen-brief-template.md`](../../../templates/discovery-chosen-brief-template.md).
+   3. Each brief carries forward: validation evidence, customer segment, JTBD, North Star served, remaining riskiest assumptions (becomes the analyst's research agenda), open questions, constraints, MDA framing, and a recommended feature slug + AREA.
+   4. Update `discovery-state.md`: `status: complete`, `chosen_briefs: [<feature-slug>, ...]`, append a final hand-off note.
+6. Recommend the next slash commands per surviving brief:
+
+   ```
+   /spec:start <recommended_feature_slug> [<AREA>]
+   /spec:idea
```

Addressed in `70c9104` — the `/spec:start` + `/spec:idea` recommendation block was moved inside step 5's "If verdict is `go`" branch as sub-step 5.5, with an explicit fall-through guard added so steps 3 (no-go) and 4 (pivot) terminate before any Stage 1 recommendation. This thread is now outdated.

---
_Generated by [Claude Code](https://claude.ai/code)_

## Raw API Payload

<details>
<summary>JSON snapshot</summary>

```json
{
  "type": "pull_request",
  "item": {
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/6",
    "id": 3588524469,
    "node_id": "PR_kwDOSNUxQM7V5Im1",
    "html_url": "https://github.com/Luis85/agentic-workflow/pull/6",
    "diff_url": "https://github.com/Luis85/agentic-workflow/pull/6.diff",
    "patch_url": "https://github.com/Luis85/agentic-workflow/pull/6.patch",
    "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/6",
    "number": 6,
    "state": "closed",
    "locked": false,
    "title": "Add Discovery Track — pre-stage ideation and design sprint",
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
    "body": "## Summary\n\nAdds an **opt-in Discovery Track** that runs *before* `/spec:idea` when a team arrives with a blank page rather than a brief. Modelled on the Google Design Sprint, the Double Diamond, MDA framework + Schell's Lenses (game design), Jobs-to-be-Done, and the Riskiest Assumption Test. Output is a `chosen-brief.md` that seeds Stage 1; sprint verdicts are `go` / `no-go` / `pivot`.\n\nThe vision per the request: every team has AI agents that either *consult* the human specialist or *take over* the role if no specialist is available.\n\n## How it fits\n\n```\n[Discovery Track] -.brief.-> Idea → Research → … → Retro\n   (opt-in)\n```\n\n- **Five phases** — Frame → Diverge → Converge → Prototype → Validate, plus a Handoff that writes `chosen-brief.md` (0..N per sprint).\n- **Seven specialist agents** — `facilitator` orchestrates `product-strategist`, `user-researcher`, `game-designer`, `divergent-thinker`, `critic`, `prototyper`. Each shadows a recognisable human role.\n- **Sink** — `discovery/<sprint-slug>/` parallel to `specs/`. The handoff is the only link between the trees.\n- **Skip when a brief exists** — teams with a defined feature go straight to `/spec:start` + `/spec:idea`.\n\n## Methodologies cited (with primary sources in `docs/discovery-track.md` and ADR-0005)\n\n- Knapp et al. — *Sprint* (5-day Google Design Sprint)\n- AJ&Smart — Design Sprint 2.0 (4-day variant), Lightning Decision Jam\n- Design Council — Double Diamond\n- Hunicke, LeBlanc, Zubek — MDA framework\n- Schell — *The Art of Game Design: A Book of Lenses*\n- Christensen / Ulwick — Jobs to be Done (switch interviews + ODI)\n- Torres — Continuous Discovery / Opportunity Solution Tree\n- Maurya — Lean Canvas\n- Ellis — North Star Metric\n- Higham — Riskiest Assumption Test\n- Stanford d.school / IDEO — How Might We\n- Bartle's player taxonomy + Self-Determination Theory (Ryan, Rigby, Przybylski)\n\n## What's in the diff\n\n| Path | What |\n|---|---|\n| `docs/adr/0005-add-discovery-track-before-stage-1.md` | The architectural decision (Article II, VI compliance) |\n| `docs/discovery-track.md` | Full methodology + phase quality gates + method library |\n| `templates/discovery-*-template.md` (×7) | Phase artifact templates |\n| `.claude/agents/{facilitator,product-strategist,user-researcher,game-designer,divergent-thinker,critic,prototyper}.md` | The 7 new agents |\n| `.claude/commands/discovery/{start,frame,diverge,converge,prototype,validate,handoff}.md` | The 7 new slash commands |\n| `.claude/skills/discovery-sprint/SKILL.md` | Conversational entry, parallel to `orchestrate` |\n| `docs/spec-kit.md`, `docs/sink.md`, `docs/workflow-overview.md` | Hook the new track into the existing kit |\n| `AGENTS.md`, `CLAUDE.md`, `README.md` | Entry points updated |\n| `.claude/agents/README.md`, `.claude/skills/README.md`, `.claude/commands/README.md` | Catalogs updated |\n| `.claude/agents/orchestrator.md`, `.claude/skills/orchestrate/SKILL.md` | Detect blank-page case, recommend Discovery Track |\n| `.claude/memory/MEMORY.md`, `docs/adr/README.md` | Index updates |\n\n37 files changed, +2016 / -18.\n\n## Test plan\n\n- [ ] Sanity-read `docs/discovery-track.md` end-to-end; verify the 5 phases, owners, consulted specialists, and quality gates match `ADR-0005`.\n- [ ] Verify each of the 7 agent prompts has narrow scope, narrow tools, and clear \"do not\" boundaries (per `.claude/agents/README.md` conventions).\n- [ ] Verify each `/discovery:*` slash command spawns the `facilitator` and references the right template + phase.\n- [ ] Verify `discovery-sprint` skill correctly defers to `/orchestrate` when the user already has a brief.\n- [ ] Verify `orchestrate` skill detects the blank-page case and recommends `discovery-sprint`.\n- [ ] Spot-check a dry-run of `/discovery:start q2-retention-discovery` against the new template.\n- [ ] Confirm sink layout (`docs/sink.md`) lists `discovery/<sprint-slug>/` and the chosen-brief handoff path.\n\nhttps://claude.ai/code/session_01De2Sy4TrerLptaQyfVU6zq\n\n---\n_Generated by [Claude Code](https://claude.ai/code/session_01De2Sy4TrerLptaQyfVU6zq)_",
    "created_at": "2026-04-27T08:59:35Z",
    "updated_at": "2026-04-27T20:48:21Z",
    "closed_at": "2026-04-27T19:19:33Z",
    "merged_at": "2026-04-27T19:19:33Z",
    "merge_commit_sha": "8c412275e3e1fe06a8c7e03cdac05f69bb788b62",
    "assignees": [],
    "requested_reviewers": [],
    "requested_teams": [],
    "labels": [],
    "milestone": null,
    "draft": false,
    "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/6/commits",
    "review_comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/6/comments",
    "review_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/6/comments",
    "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/70c9104bae2ccaf89ceabec85c1d001c6eaa8d6d",
    "head": {
      "label": "Luis85:claude/add-ideation-brainstorming-fhn6m",
      "ref": "claude/add-ideation-brainstorming-fhn6m",
      "sha": "70c9104bae2ccaf89ceabec85c1d001c6eaa8d6d",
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
      "sha": "061a479a949c590114e331e0bfb63411d9bf084c",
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
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/6"
      },
      "html": {
        "href": "https://github.com/Luis85/agentic-workflow/pull/6"
      },
      "issue": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/6"
      },
      "comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/6/comments"
      },
      "review_comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/6/comments"
      },
      "review_comment": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}"
      },
      "commits": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/6/commits"
      },
      "statuses": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/70c9104bae2ccaf89ceabec85c1d001c6eaa8d6d"
      }
    },
    "author_association": "OWNER",
    "auto_merge": null,
    "assignee": null,
    "active_lock_reason": null,
    "commits": 3,
    "changed_files": 36,
    "additions": 2017,
    "deletions": 18
  },
  "comments": [],
  "events": [
    {
      "id": 24922583046,
      "node_id": "HRDE_lADOSNUxQM8AAAABAlpaOM8AAAAFzYBwBg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24922583046",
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
      "created_at": "2026-04-27T20:48:21Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/6",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/6/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/6/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/6/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/6",
        "id": 4334443064,
        "node_id": "PR_kwDOSNUxQM7V5Im1",
        "number": 6,
        "title": "Add Discovery Track — pre-stage ideation and design sprint",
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
        "created_at": "2026-04-27T08:59:35Z",
        "updated_at": "2026-04-27T20:48:21Z",
        "closed_at": "2026-04-27T19:19:33Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/6",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/6",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/6.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/6.patch",
          "merged_at": "2026-04-27T19:19:33Z"
        },
        "body": "## Summary\n\nAdds an **opt-in Discovery Track** that runs *before* `/spec:idea` when a team arrives with a blank page rather than a brief. Modelled on the Google Design Sprint, the Double Diamond, MDA framework + Schell's Lenses (game design), Jobs-to-be-Done, and the Riskiest Assumption Test. Output is a `chosen-brief.md` that seeds Stage 1; sprint verdicts are `go` / `no-go` / `pivot`.\n\nThe vision per the request: every team has AI agents that either *consult* the human specialist or *take over* the role if no specialist is available.\n\n## How it fits\n\n```\n[Discovery Track] -.brief.-> Idea → Research → … → Retro\n   (opt-in)\n```\n\n- **Five phases** — Frame → Diverge → Converge → Prototype → Validate, plus a Handoff that writes `chosen-brief.md` (0..N per sprint).\n- **Seven specialist agents** — `facilitator` orchestrates `product-strategist`, `user-researcher`, `game-designer`, `divergent-thinker`, `critic`, `prototyper`. Each shadows a recognisable human role.\n- **Sink** — `discovery/<sprint-slug>/` parallel to `specs/`. The handoff is the only link between the trees.\n- **Skip when a brief exists** — teams with a defined feature go straight to `/spec:start` + `/spec:idea`.\n\n## Methodologies cited (with primary sources in `docs/discovery-track.md` and ADR-0005)\n\n- Knapp et al. — *Sprint* (5-day Google Design Sprint)\n- AJ&Smart — Design Sprint 2.0 (4-day variant), Lightning Decision Jam\n- Design Council — Double Diamond\n- Hunicke, LeBlanc, Zubek — MDA framework\n- Schell — *The Art of Game Design: A Book of Lenses*\n- Christensen / Ulwick — Jobs to be Done (switch interviews + ODI)\n- Torres — Continuous Discovery / Opportunity Solution Tree\n- Maurya — Lean Canvas\n- Ellis — North Star Metric\n- Higham — Riskiest Assumption Test\n- Stanford d.school / IDEO — How Might We\n- Bartle's player taxonomy + Self-Determination Theory (Ryan, Rigby, Przybylski)\n\n## What's in the diff\n\n| Path | What |\n|---|---|\n| `docs/adr/0005-add-discovery-track-before-stage-1.md` | The architectural decision (Article II, VI compliance) |\n| `docs/discovery-track.md` | Full methodology + phase quality gates + method library |\n| `templates/discovery-*-template.md` (×7) | Phase artifact templates |\n| `.claude/agents/{facilitator,product-strategist,user-researcher,game-designer,divergent-thinker,critic,prototyper}.md` | The 7 new agents |\n| `.claude/commands/discovery/{start,frame,diverge,converge,prototype,validate,handoff}.md` | The 7 new slash commands |\n| `.claude/skills/discovery-sprint/SKILL.md` | Conversational entry, parallel to `orchestrate` |\n| `docs/spec-kit.md`, `docs/sink.md`, `docs/workflow-overview.md` | Hook the new track into the existing kit |\n| `AGENTS.md`, `CLAUDE.md`, `README.md` | Entry points updated |\n| `.claude/agents/README.md`, `.claude/skills/README.md`, `.claude/commands/README.md` | Catalogs updated |\n| `.claude/agents/orchestrator.md`, `.claude/skills/orchestrate/SKILL.md` | Detect blank-page case, recommend Discovery Track |\n| `.claude/memory/MEMORY.md`, `docs/adr/README.md` | Index updates |\n\n37 files changed, +2016 / -18.\n\n## Test plan\n\n- [ ] Sanity-read `docs/discovery-track.md` end-to-end; verify the 5 phases, owners, consulted specialists, and quality gates match `ADR-0005`.\n- [ ] Verify each of the 7 agent prompts has narrow scope, narrow tools, and clear \"do not\" boundaries (per `.claude/agents/README.md` conventions).\n- [ ] Verify each `/discovery:*` slash command spawns the `facilitator` and references the right template + phase.\n- [ ] Verify `discovery-sprint` skill correctly defers to `/orchestrate` when the user already has a brief.\n- [ ] Verify `orchestrate` skill detects the blank-page case and recommends `discovery-sprint`.\n- [ ] Spot-check a dry-run of `/discovery:start q2-retention-discovery` against the new template.\n- [ ] Confirm sink layout (`docs/sink.md`) lists `discovery/<sprint-slug>/` and the chosen-brief handoff path.\n\nhttps://claude.ai/code/session_01De2Sy4TrerLptaQyfVU6zq\n\n---\n_Generated by [Claude Code](https://claude.ai/code/session_01De2Sy4TrerLptaQyfVU6zq)_",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/6/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/6/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 24920224133,
      "node_id": "REFE_lADOSNUxQM8AAAABAlpaOM8AAAAFzVxxhQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24920224133",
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
      "commit_id": "382efcdbedca7bc52ff28d3695fe8a66241aae40",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/382efcdbedca7bc52ff28d3695fe8a66241aae40",
      "created_at": "2026-04-27T19:33:01Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/6",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/6/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/6/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/6/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/6",
        "id": 4334443064,
        "node_id": "PR_kwDOSNUxQM7V5Im1",
        "number": 6,
        "title": "Add Discovery Track — pre-stage ideation and design sprint",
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
        "created_at": "2026-04-27T08:59:35Z",
        "updated_at": "2026-04-27T20:48:21Z",
        "closed_at": "2026-04-27T19:19:33Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/6",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/6",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/6.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/6.patch",
          "merged_at": "2026-04-27T19:19:33Z"
        },
        "body": "## Summary\n\nAdds an **opt-in Discovery Track** that runs *before* `/spec:idea` when a team arrives with a blank page rather than a brief. Modelled on the Google Design Sprint, the Double Diamond, MDA framework + Schell's Lenses (game design), Jobs-to-be-Done, and the Riskiest Assumption Test. Output is a `chosen-brief.md` that seeds Stage 1; sprint verdicts are `go` / `no-go` / `pivot`.\n\nThe vision per the request: every team has AI agents that either *consult* the human specialist or *take over* the role if no specialist is available.\n\n## How it fits\n\n```\n[Discovery Track] -.brief.-> Idea → Research → … → Retro\n   (opt-in)\n```\n\n- **Five phases** — Frame → Diverge → Converge → Prototype → Validate, plus a Handoff that writes `chosen-brief.md` (0..N per sprint).\n- **Seven specialist agents** — `facilitator` orchestrates `product-strategist`, `user-researcher`, `game-designer`, `divergent-thinker`, `critic`, `prototyper`. Each shadows a recognisable human role.\n- **Sink** — `discovery/<sprint-slug>/` parallel to `specs/`. The handoff is the only link between the trees.\n- **Skip when a brief exists** — teams with a defined feature go straight to `/spec:start` + `/spec:idea`.\n\n## Methodologies cited (with primary sources in `docs/discovery-track.md` and ADR-0005)\n\n- Knapp et al. — *Sprint* (5-day Google Design Sprint)\n- AJ&Smart — Design Sprint 2.0 (4-day variant), Lightning Decision Jam\n- Design Council — Double Diamond\n- Hunicke, LeBlanc, Zubek — MDA framework\n- Schell — *The Art of Game Design: A Book of Lenses*\n- Christensen / Ulwick — Jobs to be Done (switch interviews + ODI)\n- Torres — Continuous Discovery / Opportunity Solution Tree\n- Maurya — Lean Canvas\n- Ellis — North Star Metric\n- Higham — Riskiest Assumption Test\n- Stanford d.school / IDEO — How Might We\n- Bartle's player taxonomy + Self-Determination Theory (Ryan, Rigby, Przybylski)\n\n## What's in the diff\n\n| Path | What |\n|---|---|\n| `docs/adr/0005-add-discovery-track-before-stage-1.md` | The architectural decision (Article II, VI compliance) |\n| `docs/discovery-track.md` | Full methodology + phase quality gates + method library |\n| `templates/discovery-*-template.md` (×7) | Phase artifact templates |\n| `.claude/agents/{facilitator,product-strategist,user-researcher,game-designer,divergent-thinker,critic,prototyper}.md` | The 7 new agents |\n| `.claude/commands/discovery/{start,frame,diverge,converge,prototype,validate,handoff}.md` | The 7 new slash commands |\n| `.claude/skills/discovery-sprint/SKILL.md` | Conversational entry, parallel to `orchestrate` |\n| `docs/spec-kit.md`, `docs/sink.md`, `docs/workflow-overview.md` | Hook the new track into the existing kit |\n| `AGENTS.md`, `CLAUDE.md`, `README.md` | Entry points updated |\n| `.claude/agents/README.md`, `.claude/skills/README.md`, `.claude/commands/README.md` | Catalogs updated |\n| `.claude/agents/orchestrator.md`, `.claude/skills/orchestrate/SKILL.md` | Detect blank-page case, recommend Discovery Track |\n| `.claude/memory/MEMORY.md`, `docs/adr/README.md` | Index updates |\n\n37 files changed, +2016 / -18.\n\n## Test plan\n\n- [ ] Sanity-read `docs/discovery-track.md` end-to-end; verify the 5 phases, owners, consulted specialists, and quality gates match `ADR-0005`.\n- [ ] Verify each of the 7 agent prompts has narrow scope, narrow tools, and clear \"do not\" boundaries (per `.claude/agents/README.md` conventions).\n- [ ] Verify each `/discovery:*` slash command spawns the `facilitator` and references the right template + phase.\n- [ ] Verify `discovery-sprint` skill correctly defers to `/orchestrate` when the user already has a brief.\n- [ ] Verify `orchestrate` skill detects the blank-page case and recommends `discovery-sprint`.\n- [ ] Spot-check a dry-run of `/discovery:start q2-retention-discovery` against the new template.\n- [ ] Confirm sink layout (`docs/sink.md`) lists `discovery/<sprint-slug>/` and the chosen-brief handoff path.\n\nhttps://claude.ai/code/session_01De2Sy4TrerLptaQyfVU6zq\n\n---\n_Generated by [Claude Code](https://claude.ai/code/session_01De2Sy4TrerLptaQyfVU6zq)_",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/6/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/6/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 24919843302,
      "node_id": "CE_lADOSNUxQM8AAAABAlpaOM8AAAAFzVah5g",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24919843302",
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
      "created_at": "2026-04-27T19:19:33Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/6",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/6/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/6/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/6/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/6",
        "id": 4334443064,
        "node_id": "PR_kwDOSNUxQM7V5Im1",
        "number": 6,
        "title": "Add Discovery Track — pre-stage ideation and design sprint",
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
        "created_at": "2026-04-27T08:59:35Z",
        "updated_at": "2026-04-27T20:48:21Z",
        "closed_at": "2026-04-27T19:19:33Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/6",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/6",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/6.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/6.patch",
          "merged_at": "2026-04-27T19:19:33Z"
        },
        "body": "## Summary\n\nAdds an **opt-in Discovery Track** that runs *before* `/spec:idea` when a team arrives with a blank page rather than a brief. Modelled on the Google Design Sprint, the Double Diamond, MDA framework + Schell's Lenses (game design), Jobs-to-be-Done, and the Riskiest Assumption Test. Output is a `chosen-brief.md` that seeds Stage 1; sprint verdicts are `go` / `no-go` / `pivot`.\n\nThe vision per the request: every team has AI agents that either *consult* the human specialist or *take over* the role if no specialist is available.\n\n## How it fits\n\n```\n[Discovery Track] -.brief.-> Idea → Research → … → Retro\n   (opt-in)\n```\n\n- **Five phases** — Frame → Diverge → Converge → Prototype → Validate, plus a Handoff that writes `chosen-brief.md` (0..N per sprint).\n- **Seven specialist agents** — `facilitator` orchestrates `product-strategist`, `user-researcher`, `game-designer`, `divergent-thinker`, `critic`, `prototyper`. Each shadows a recognisable human role.\n- **Sink** — `discovery/<sprint-slug>/` parallel to `specs/`. The handoff is the only link between the trees.\n- **Skip when a brief exists** — teams with a defined feature go straight to `/spec:start` + `/spec:idea`.\n\n## Methodologies cited (with primary sources in `docs/discovery-track.md` and ADR-0005)\n\n- Knapp et al. — *Sprint* (5-day Google Design Sprint)\n- AJ&Smart — Design Sprint 2.0 (4-day variant), Lightning Decision Jam\n- Design Council — Double Diamond\n- Hunicke, LeBlanc, Zubek — MDA framework\n- Schell — *The Art of Game Design: A Book of Lenses*\n- Christensen / Ulwick — Jobs to be Done (switch interviews + ODI)\n- Torres — Continuous Discovery / Opportunity Solution Tree\n- Maurya — Lean Canvas\n- Ellis — North Star Metric\n- Higham — Riskiest Assumption Test\n- Stanford d.school / IDEO — How Might We\n- Bartle's player taxonomy + Self-Determination Theory (Ryan, Rigby, Przybylski)\n\n## What's in the diff\n\n| Path | What |\n|---|---|\n| `docs/adr/0005-add-discovery-track-before-stage-1.md` | The architectural decision (Article II, VI compliance) |\n| `docs/discovery-track.md` | Full methodology + phase quality gates + method library |\n| `templates/discovery-*-template.md` (×7) | Phase artifact templates |\n| `.claude/agents/{facilitator,product-strategist,user-researcher,game-designer,divergent-thinker,critic,prototyper}.md` | The 7 new agents |\n| `.claude/commands/discovery/{start,frame,diverge,converge,prototype,validate,handoff}.md` | The 7 new slash commands |\n| `.claude/skills/discovery-sprint/SKILL.md` | Conversational entry, parallel to `orchestrate` |\n| `docs/spec-kit.md`, `docs/sink.md`, `docs/workflow-overview.md` | Hook the new track into the existing kit |\n| `AGENTS.md`, `CLAUDE.md`, `README.md` | Entry points updated |\n| `.claude/agents/README.md`, `.claude/skills/README.md`, `.claude/commands/README.md` | Catalogs updated |\n| `.claude/agents/orchestrator.md`, `.claude/skills/orchestrate/SKILL.md` | Detect blank-page case, recommend Discovery Track |\n| `.claude/memory/MEMORY.md`, `docs/adr/README.md` | Index updates |\n\n37 files changed, +2016 / -18.\n\n## Test plan\n\n- [ ] Sanity-read `docs/discovery-track.md` end-to-end; verify the 5 phases, owners, consulted specialists, and quality gates match `ADR-0005`.\n- [ ] Verify each of the 7 agent prompts has narrow scope, narrow tools, and clear \"do not\" boundaries (per `.claude/agents/README.md` conventions).\n- [ ] Verify each `/discovery:*` slash command spawns the `facilitator` and references the right template + phase.\n- [ ] Verify `discovery-sprint` skill correctly defers to `/orchestrate` when the user already has a brief.\n- [ ] Verify `orchestrate` skill detects the blank-page case and recommends `discovery-sprint`.\n- [ ] Spot-check a dry-run of `/discovery:start q2-retention-discovery` against the new template.\n- [ ] Confirm sink layout (`docs/sink.md`) lists `discovery/<sprint-slug>/` and the chosen-brief handoff path.\n\nhttps://claude.ai/code/session_01De2Sy4TrerLptaQyfVU6zq\n\n---\n_Generated by [Claude Code](https://claude.ai/code/session_01De2Sy4TrerLptaQyfVU6zq)_",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/6/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/6/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 24919843255,
      "node_id": "ME_lADOSNUxQM8AAAABAlpaOM8AAAAFzVahtw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24919843255",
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
      "commit_id": "8c412275e3e1fe06a8c7e03cdac05f69bb788b62",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/8c412275e3e1fe06a8c7e03cdac05f69bb788b62",
      "created_at": "2026-04-27T19:19:33Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/6",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/6/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/6/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/6/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/6",
        "id": 4334443064,
        "node_id": "PR_kwDOSNUxQM7V5Im1",
        "number": 6,
        "title": "Add Discovery Track — pre-stage ideation and design sprint",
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
        "created_at": "2026-04-27T08:59:35Z",
        "updated_at": "2026-04-27T20:48:21Z",
        "closed_at": "2026-04-27T19:19:33Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/6",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/6",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/6.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/6.patch",
          "merged_at": "2026-04-27T19:19:33Z"
        },
        "body": "## Summary\n\nAdds an **opt-in Discovery Track** that runs *before* `/spec:idea` when a team arrives with a blank page rather than a brief. Modelled on the Google Design Sprint, the Double Diamond, MDA framework + Schell's Lenses (game design), Jobs-to-be-Done, and the Riskiest Assumption Test. Output is a `chosen-brief.md` that seeds Stage 1; sprint verdicts are `go` / `no-go` / `pivot`.\n\nThe vision per the request: every team has AI agents that either *consult* the human specialist or *take over* the role if no specialist is available.\n\n## How it fits\n\n```\n[Discovery Track] -.brief.-> Idea → Research → … → Retro\n   (opt-in)\n```\n\n- **Five phases** — Frame → Diverge → Converge → Prototype → Validate, plus a Handoff that writes `chosen-brief.md` (0..N per sprint).\n- **Seven specialist agents** — `facilitator` orchestrates `product-strategist`, `user-researcher`, `game-designer`, `divergent-thinker`, `critic`, `prototyper`. Each shadows a recognisable human role.\n- **Sink** — `discovery/<sprint-slug>/` parallel to `specs/`. The handoff is the only link between the trees.\n- **Skip when a brief exists** — teams with a defined feature go straight to `/spec:start` + `/spec:idea`.\n\n## Methodologies cited (with primary sources in `docs/discovery-track.md` and ADR-0005)\n\n- Knapp et al. — *Sprint* (5-day Google Design Sprint)\n- AJ&Smart — Design Sprint 2.0 (4-day variant), Lightning Decision Jam\n- Design Council — Double Diamond\n- Hunicke, LeBlanc, Zubek — MDA framework\n- Schell — *The Art of Game Design: A Book of Lenses*\n- Christensen / Ulwick — Jobs to be Done (switch interviews + ODI)\n- Torres — Continuous Discovery / Opportunity Solution Tree\n- Maurya — Lean Canvas\n- Ellis — North Star Metric\n- Higham — Riskiest Assumption Test\n- Stanford d.school / IDEO — How Might We\n- Bartle's player taxonomy + Self-Determination Theory (Ryan, Rigby, Przybylski)\n\n## What's in the diff\n\n| Path | What |\n|---|---|\n| `docs/adr/0005-add-discovery-track-before-stage-1.md` | The architectural decision (Article II, VI compliance) |\n| `docs/discovery-track.md` | Full methodology + phase quality gates + method library |\n| `templates/discovery-*-template.md` (×7) | Phase artifact templates |\n| `.claude/agents/{facilitator,product-strategist,user-researcher,game-designer,divergent-thinker,critic,prototyper}.md` | The 7 new agents |\n| `.claude/commands/discovery/{start,frame,diverge,converge,prototype,validate,handoff}.md` | The 7 new slash commands |\n| `.claude/skills/discovery-sprint/SKILL.md` | Conversational entry, parallel to `orchestrate` |\n| `docs/spec-kit.md`, `docs/sink.md`, `docs/workflow-overview.md` | Hook the new track into the existing kit |\n| `AGENTS.md`, `CLAUDE.md`, `README.md` | Entry points updated |\n| `.claude/agents/README.md`, `.claude/skills/README.md`, `.claude/commands/README.md` | Catalogs updated |\n| `.claude/agents/orchestrator.md`, `.claude/skills/orchestrate/SKILL.md` | Detect blank-page case, recommend Discovery Track |\n| `.claude/memory/MEMORY.md`, `docs/adr/README.md` | Index updates |\n\n37 files changed, +2016 / -18.\n\n## Test plan\n\n- [ ] Sanity-read `docs/discovery-track.md` end-to-end; verify the 5 phases, owners, consulted specialists, and quality gates match `ADR-0005`.\n- [ ] Verify each of the 7 agent prompts has narrow scope, narrow tools, and clear \"do not\" boundaries (per `.claude/agents/README.md` conventions).\n- [ ] Verify each `/discovery:*` slash command spawns the `facilitator` and references the right template + phase.\n- [ ] Verify `discovery-sprint` skill correctly defers to `/orchestrate` when the user already has a brief.\n- [ ] Verify `orchestrate` skill detects the blank-page case and recommends `discovery-sprint`.\n- [ ] Spot-check a dry-run of `/discovery:start q2-retention-discovery` against the new template.\n- [ ] Confirm sink layout (`docs/sink.md`) lists `discovery/<sprint-slug>/` and the chosen-brief handoff path.\n\nhttps://claude.ai/code/session_01De2Sy4TrerLptaQyfVU6zq\n\n---\n_Generated by [Claude Code](https://claude.ai/code/session_01De2Sy4TrerLptaQyfVU6zq)_",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/6/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/6/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 24898277957,
      "node_id": "REFE_lADOSNUxQM8AAAABAlpaOM8AAAAFzA2SRQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24898277957",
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
      "commit_id": "70c9104bae2ccaf89ceabec85c1d001c6eaa8d6d",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/70c9104bae2ccaf89ceabec85c1d001c6eaa8d6d",
      "created_at": "2026-04-27T09:05:52Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/6",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/6/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/6/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/6/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/6",
        "id": 4334443064,
        "node_id": "PR_kwDOSNUxQM7V5Im1",
        "number": 6,
        "title": "Add Discovery Track — pre-stage ideation and design sprint",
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
        "created_at": "2026-04-27T08:59:35Z",
        "updated_at": "2026-04-27T20:48:21Z",
        "closed_at": "2026-04-27T19:19:33Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/6",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/6",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/6.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/6.patch",
          "merged_at": "2026-04-27T19:19:33Z"
        },
        "body": "## Summary\n\nAdds an **opt-in Discovery Track** that runs *before* `/spec:idea` when a team arrives with a blank page rather than a brief. Modelled on the Google Design Sprint, the Double Diamond, MDA framework + Schell's Lenses (game design), Jobs-to-be-Done, and the Riskiest Assumption Test. Output is a `chosen-brief.md` that seeds Stage 1; sprint verdicts are `go` / `no-go` / `pivot`.\n\nThe vision per the request: every team has AI agents that either *consult* the human specialist or *take over* the role if no specialist is available.\n\n## How it fits\n\n```\n[Discovery Track] -.brief.-> Idea → Research → … → Retro\n   (opt-in)\n```\n\n- **Five phases** — Frame → Diverge → Converge → Prototype → Validate, plus a Handoff that writes `chosen-brief.md` (0..N per sprint).\n- **Seven specialist agents** — `facilitator` orchestrates `product-strategist`, `user-researcher`, `game-designer`, `divergent-thinker`, `critic`, `prototyper`. Each shadows a recognisable human role.\n- **Sink** — `discovery/<sprint-slug>/` parallel to `specs/`. The handoff is the only link between the trees.\n- **Skip when a brief exists** — teams with a defined feature go straight to `/spec:start` + `/spec:idea`.\n\n## Methodologies cited (with primary sources in `docs/discovery-track.md` and ADR-0005)\n\n- Knapp et al. — *Sprint* (5-day Google Design Sprint)\n- AJ&Smart — Design Sprint 2.0 (4-day variant), Lightning Decision Jam\n- Design Council — Double Diamond\n- Hunicke, LeBlanc, Zubek — MDA framework\n- Schell — *The Art of Game Design: A Book of Lenses*\n- Christensen / Ulwick — Jobs to be Done (switch interviews + ODI)\n- Torres — Continuous Discovery / Opportunity Solution Tree\n- Maurya — Lean Canvas\n- Ellis — North Star Metric\n- Higham — Riskiest Assumption Test\n- Stanford d.school / IDEO — How Might We\n- Bartle's player taxonomy + Self-Determination Theory (Ryan, Rigby, Przybylski)\n\n## What's in the diff\n\n| Path | What |\n|---|---|\n| `docs/adr/0005-add-discovery-track-before-stage-1.md` | The architectural decision (Article II, VI compliance) |\n| `docs/discovery-track.md` | Full methodology + phase quality gates + method library |\n| `templates/discovery-*-template.md` (×7) | Phase artifact templates |\n| `.claude/agents/{facilitator,product-strategist,user-researcher,game-designer,divergent-thinker,critic,prototyper}.md` | The 7 new agents |\n| `.claude/commands/discovery/{start,frame,diverge,converge,prototype,validate,handoff}.md` | The 7 new slash commands |\n| `.claude/skills/discovery-sprint/SKILL.md` | Conversational entry, parallel to `orchestrate` |\n| `docs/spec-kit.md`, `docs/sink.md`, `docs/workflow-overview.md` | Hook the new track into the existing kit |\n| `AGENTS.md`, `CLAUDE.md`, `README.md` | Entry points updated |\n| `.claude/agents/README.md`, `.claude/skills/README.md`, `.claude/commands/README.md` | Catalogs updated |\n| `.claude/agents/orchestrator.md`, `.claude/skills/orchestrate/SKILL.md` | Detect blank-page case, recommend Discovery Track |\n| `.claude/memory/MEMORY.md`, `docs/adr/README.md` | Index updates |\n\n37 files changed, +2016 / -18.\n\n## Test plan\n\n- [ ] Sanity-read `docs/discovery-track.md` end-to-end; verify the 5 phases, owners, consulted specialists, and quality gates match `ADR-0005`.\n- [ ] Verify each of the 7 agent prompts has narrow scope, narrow tools, and clear \"do not\" boundaries (per `.claude/agents/README.md` conventions).\n- [ ] Verify each `/discovery:*` slash command spawns the `facilitator` and references the right template + phase.\n- [ ] Verify `discovery-sprint` skill correctly defers to `/orchestrate` when the user already has a brief.\n- [ ] Verify `orchestrate` skill detects the blank-page case and recommends `discovery-sprint`.\n- [ ] Spot-check a dry-run of `/discovery:start q2-retention-discovery` against the new template.\n- [ ] Confirm sink layout (`docs/sink.md`) lists `discovery/<sprint-slug>/` and the chosen-brief handoff path.\n\nhttps://claude.ai/code/session_01De2Sy4TrerLptaQyfVU6zq\n\n---\n_Generated by [Claude Code](https://claude.ai/code/session_01De2Sy4TrerLptaQyfVU6zq)_",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/6/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/6/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 24898268294,
      "node_id": "REFE_lADOSNUxQM8AAAABAlpaOM8AAAAFzA1shg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24898268294",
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
      "commit_id": "a092c79524d41f21bc66858343261855231579e0",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/a092c79524d41f21bc66858343261855231579e0",
      "created_at": "2026-04-27T09:05:37Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/6",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/6/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/6/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/6/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/6",
        "id": 4334443064,
        "node_id": "PR_kwDOSNUxQM7V5Im1",
        "number": 6,
        "title": "Add Discovery Track — pre-stage ideation and design sprint",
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
        "created_at": "2026-04-27T08:59:35Z",
        "updated_at": "2026-04-27T20:48:21Z",
        "closed_at": "2026-04-27T19:19:33Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/6",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/6",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/6.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/6.patch",
          "merged_at": "2026-04-27T19:19:33Z"
        },
        "body": "## Summary\n\nAdds an **opt-in Discovery Track** that runs *before* `/spec:idea` when a team arrives with a blank page rather than a brief. Modelled on the Google Design Sprint, the Double Diamond, MDA framework + Schell's Lenses (game design), Jobs-to-be-Done, and the Riskiest Assumption Test. Output is a `chosen-brief.md` that seeds Stage 1; sprint verdicts are `go` / `no-go` / `pivot`.\n\nThe vision per the request: every team has AI agents that either *consult* the human specialist or *take over* the role if no specialist is available.\n\n## How it fits\n\n```\n[Discovery Track] -.brief.-> Idea → Research → … → Retro\n   (opt-in)\n```\n\n- **Five phases** — Frame → Diverge → Converge → Prototype → Validate, plus a Handoff that writes `chosen-brief.md` (0..N per sprint).\n- **Seven specialist agents** — `facilitator` orchestrates `product-strategist`, `user-researcher`, `game-designer`, `divergent-thinker`, `critic`, `prototyper`. Each shadows a recognisable human role.\n- **Sink** — `discovery/<sprint-slug>/` parallel to `specs/`. The handoff is the only link between the trees.\n- **Skip when a brief exists** — teams with a defined feature go straight to `/spec:start` + `/spec:idea`.\n\n## Methodologies cited (with primary sources in `docs/discovery-track.md` and ADR-0005)\n\n- Knapp et al. — *Sprint* (5-day Google Design Sprint)\n- AJ&Smart — Design Sprint 2.0 (4-day variant), Lightning Decision Jam\n- Design Council — Double Diamond\n- Hunicke, LeBlanc, Zubek — MDA framework\n- Schell — *The Art of Game Design: A Book of Lenses*\n- Christensen / Ulwick — Jobs to be Done (switch interviews + ODI)\n- Torres — Continuous Discovery / Opportunity Solution Tree\n- Maurya — Lean Canvas\n- Ellis — North Star Metric\n- Higham — Riskiest Assumption Test\n- Stanford d.school / IDEO — How Might We\n- Bartle's player taxonomy + Self-Determination Theory (Ryan, Rigby, Przybylski)\n\n## What's in the diff\n\n| Path | What |\n|---|---|\n| `docs/adr/0005-add-discovery-track-before-stage-1.md` | The architectural decision (Article II, VI compliance) |\n| `docs/discovery-track.md` | Full methodology + phase quality gates + method library |\n| `templates/discovery-*-template.md` (×7) | Phase artifact templates |\n| `.claude/agents/{facilitator,product-strategist,user-researcher,game-designer,divergent-thinker,critic,prototyper}.md` | The 7 new agents |\n| `.claude/commands/discovery/{start,frame,diverge,converge,prototype,validate,handoff}.md` | The 7 new slash commands |\n| `.claude/skills/discovery-sprint/SKILL.md` | Conversational entry, parallel to `orchestrate` |\n| `docs/spec-kit.md`, `docs/sink.md`, `docs/workflow-overview.md` | Hook the new track into the existing kit |\n| `AGENTS.md`, `CLAUDE.md`, `README.md` | Entry points updated |\n| `.claude/agents/README.md`, `.claude/skills/README.md`, `.claude/commands/README.md` | Catalogs updated |\n| `.claude/agents/orchestrator.md`, `.claude/skills/orchestrate/SKILL.md` | Detect blank-page case, recommend Discovery Track |\n| `.claude/memory/MEMORY.md`, `docs/adr/README.md` | Index updates |\n\n37 files changed, +2016 / -18.\n\n## Test plan\n\n- [ ] Sanity-read `docs/discovery-track.md` end-to-end; verify the 5 phases, owners, consulted specialists, and quality gates match `ADR-0005`.\n- [ ] Verify each of the 7 agent prompts has narrow scope, narrow tools, and clear \"do not\" boundaries (per `.claude/agents/README.md` conventions).\n- [ ] Verify each `/discovery:*` slash command spawns the `facilitator` and references the right template + phase.\n- [ ] Verify `discovery-sprint` skill correctly defers to `/orchestrate` when the user already has a brief.\n- [ ] Verify `orchestrate` skill detects the blank-page case and recommends `discovery-sprint`.\n- [ ] Spot-check a dry-run of `/discovery:start q2-retention-discovery` against the new template.\n- [ ] Confirm sink layout (`docs/sink.md`) lists `discovery/<sprint-slug>/` and the chosen-brief handoff path.\n\nhttps://claude.ai/code/session_01De2Sy4TrerLptaQyfVU6zq\n\n---\n_Generated by [Claude Code](https://claude.ai/code/session_01De2Sy4TrerLptaQyfVU6zq)_",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/6/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/6/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    }
  ],
  "reviews": [
    {
      "id": 4179551579,
      "node_id": "PRR_kwDOSNUxQM75HuVb",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `7f9da7f17f`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/6#pullrequestreview-4179551579",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/6",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/6#pullrequestreview-4179551579"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/6"
        }
      },
      "submitted_at": "2026-04-27T09:04:40Z",
      "commit_id": "7f9da7f17f50b1abeb6613833a5c37bf5bd1fc3b"
    },
    {
      "id": 4183503034,
      "node_id": "PRR_kwDOSNUxQM75WzC6",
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
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/6#pullrequestreview-4183503034",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/6",
      "author_association": "OWNER",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/6#pullrequestreview-4183503034"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/6"
        }
      },
      "submitted_at": "2026-04-27T19:06:09Z",
      "commit_id": "70c9104bae2ccaf89ceabec85c1d001c6eaa8d6d"
    },
    {
      "id": 4183503268,
      "node_id": "PRR_kwDOSNUxQM75WzGk",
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
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/6#pullrequestreview-4183503268",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/6",
      "author_association": "OWNER",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/6#pullrequestreview-4183503268"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/6"
        }
      },
      "submitted_at": "2026-04-27T19:06:12Z",
      "commit_id": "70c9104bae2ccaf89ceabec85c1d001c6eaa8d6d"
    }
  ],
  "reviewComments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3146090250",
      "pull_request_review_id": 4179551579,
      "id": 3146090250,
      "node_id": "PRRC_kwDOSNUxQM67hYcK",
      "diff_hunk": "@@ -13,6 +13,7 @@ See [`README.md`](./README.md) for what belongs here and how to update it.\n \n > How we work — conventions every contributor (human or agent) follows.\n \n+- **Discovery before idea, when there's no brief** — when the team is starting from a blank page (not a stated brief), run the Discovery Track first (`/discovery:start` … `/discovery:handoff`) to produce `chosen-brief.md`, which then feeds `/spec:idea`. Skip the track when a brief already exists. See [`docs/discovery-track.md`](../../docs/discovery-track.md) and [ADR-0005](../../docs/adr/0005-add-discovery-track-before-stage-1.md).",
      "path": ".claude/memory/MEMORY.md",
      "commit_id": "7f9da7f17f50b1abeb6613833a5c37bf5bd1fc3b",
      "original_commit_id": "7f9da7f17f50b1abeb6613833a5c37bf5bd1fc3b",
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
      "body": "**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Split memory updates into a memory-only PR**\n\nThis commit adds a `.claude/memory/` change alongside broad workflow changes, but `AGENTS.md` (Operating rules) and `MEMORY.md` itself require memory edits to ride in their own PR and not be bundled with other repo changes. Keeping this line here violates that project rule and weakens auditability of operational memory updates.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-04-27T09:04:40Z",
      "updated_at": "2026-04-27T09:04:40Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/6#discussion_r3146090250",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/6",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3146090250"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/6#discussion_r3146090250"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/6"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3146090250/reactions",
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
      "original_line": 16,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 4,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3146090256",
      "pull_request_review_id": 4179551579,
      "id": 3146090256,
      "node_id": "PRRC_kwDOSNUxQM67hYcQ",
      "diff_hunk": "@@ -0,0 +1,35 @@\n+---\n+description: Discovery Track — Handoff. Writes chosen-brief.md (one per surviving concept) and recommends /spec:start + /spec:idea. Only runs when validation verdict is \"go\".\n+argument-hint: [sprint-slug]\n+allowed-tools: [Agent, Read, Edit, Write]\n+model: sonnet\n+---\n+\n+# /discovery:handoff\n+\n+Run the **Handoff** phase of the Discovery Track. Read [`docs/discovery-track.md`](../../../docs/discovery-track.md) §3.6.\n+\n+1. Resolve the sprint slug from `$1` or `discovery-state.md`.\n+2. Read `validation.md`'s frontmatter `verdict:` field.\n+3. **If verdict is `no-go`** — there is nothing to hand off. Set `discovery-state.md` `status: no-go` (if not already), confirm the final hand-off note captures lessons, and report to the user that the sprint successfully killed the candidates. Do not create `chosen-brief.md`. Do not recommend `/spec:start`.\n+4. **If verdict is `pivot`** — recommend either re-running `/discovery:frame` with new framing on the same sprint, or closing this sprint and starting a fresh one (`/discovery:start <new-slug>`). Do not create `chosen-brief.md`.\n+5. **If verdict is `go`** — proceed:\n+   1. **Spawn the `facilitator` subagent** (consulted: `product-strategist`).\n+   2. For each concept whose hypothesis was *supported* in `validation.md`, produce one `chosen-brief.md` (or `chosen-brief-c-NNN.md` if multiple) from [`templates/discovery-chosen-brief-template.md`](../../../templates/discovery-chosen-brief-template.md).\n+   3. Each brief carries forward: validation evidence, customer segment, JTBD, North Star served, remaining riskiest assumptions (becomes the analyst's research agenda), open questions, constraints, MDA framing, and a recommended feature slug + AREA.\n+   4. Update `discovery-state.md`: `status: complete`, `chosen_briefs: [<feature-slug>, ...]`, append a final hand-off note.\n+6. Recommend the next slash commands per surviving brief:\n+\n+   ```\n+   /spec:start <recommended_feature_slug> [<AREA>]\n+   /spec:idea",
      "path": ".claude/commands/discovery/handoff.md",
      "commit_id": "a092c79524d41f21bc66858343261855231579e0",
      "original_commit_id": "7f9da7f17f50b1abeb6613833a5c37bf5bd1fc3b",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Gate next-step recommendations to `go` verdict only**\n\nSteps 3–4 explicitly say not to recommend `/spec:start` for `no-go` or `pivot`, but this step still unconditionally emits `/spec:start` and `/spec:idea`. If the command is followed linearly after a non-`go` verdict, users can be routed into Stage 1 without a surviving concept, bypassing the discovery gate.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-04-27T09:04:40Z",
      "updated_at": "2026-04-27T09:04:40Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/6#discussion_r3146090256",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/6",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3146090256"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/6#discussion_r3146090256"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/6"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3146090256/reactions",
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
      "original_start_line": 21,
      "start_side": "RIGHT",
      "line": null,
      "original_line": 25,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 25,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3149579029",
      "pull_request_review_id": 4183503034,
      "id": 3149579029,
      "node_id": "PRRC_kwDOSNUxQM67usMV",
      "diff_hunk": "@@ -13,6 +13,7 @@ See [`README.md`](./README.md) for what belongs here and how to update it.\n \n > How we work — conventions every contributor (human or agent) follows.\n \n+- **Discovery before idea, when there's no brief** — when the team is starting from a blank page (not a stated brief), run the Discovery Track first (`/discovery:start` … `/discovery:handoff`) to produce `chosen-brief.md`, which then feeds `/spec:idea`. Skip the track when a brief already exists. See [`docs/discovery-track.md`](../../docs/discovery-track.md) and [ADR-0005](../../docs/adr/0005-add-discovery-track-before-stage-1.md).",
      "path": ".claude/memory/MEMORY.md",
      "commit_id": "7f9da7f17f50b1abeb6613833a5c37bf5bd1fc3b",
      "original_commit_id": "7f9da7f17f50b1abeb6613833a5c37bf5bd1fc3b",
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
      "body": "Addressed in `a092c79` — the `.claude/memory/MEMORY.md` edit has been reverted to `origin/main`. The discovery-rule entry will land in a dedicated memory-only follow-up PR per `feedback_memory_edits.md`. This thread is now outdated.\n\n---\n_Generated by [Claude Code](https://claude.ai/code)_",
      "created_at": "2026-04-27T19:06:09Z",
      "updated_at": "2026-04-27T19:06:09Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/6#discussion_r3149579029",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/6",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3149579029"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/6#discussion_r3149579029"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/6"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3149579029/reactions",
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
      "original_line": 16,
      "side": "RIGHT",
      "in_reply_to_id": 3146090250,
      "author_association": "OWNER",
      "original_position": 4,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3149579283",
      "pull_request_review_id": 4183503268,
      "id": 3149579283,
      "node_id": "PRRC_kwDOSNUxQM67usQT",
      "diff_hunk": "@@ -0,0 +1,35 @@\n+---\n+description: Discovery Track — Handoff. Writes chosen-brief.md (one per surviving concept) and recommends /spec:start + /spec:idea. Only runs when validation verdict is \"go\".\n+argument-hint: [sprint-slug]\n+allowed-tools: [Agent, Read, Edit, Write]\n+model: sonnet\n+---\n+\n+# /discovery:handoff\n+\n+Run the **Handoff** phase of the Discovery Track. Read [`docs/discovery-track.md`](../../../docs/discovery-track.md) §3.6.\n+\n+1. Resolve the sprint slug from `$1` or `discovery-state.md`.\n+2. Read `validation.md`'s frontmatter `verdict:` field.\n+3. **If verdict is `no-go`** — there is nothing to hand off. Set `discovery-state.md` `status: no-go` (if not already), confirm the final hand-off note captures lessons, and report to the user that the sprint successfully killed the candidates. Do not create `chosen-brief.md`. Do not recommend `/spec:start`.\n+4. **If verdict is `pivot`** — recommend either re-running `/discovery:frame` with new framing on the same sprint, or closing this sprint and starting a fresh one (`/discovery:start <new-slug>`). Do not create `chosen-brief.md`.\n+5. **If verdict is `go`** — proceed:\n+   1. **Spawn the `facilitator` subagent** (consulted: `product-strategist`).\n+   2. For each concept whose hypothesis was *supported* in `validation.md`, produce one `chosen-brief.md` (or `chosen-brief-c-NNN.md` if multiple) from [`templates/discovery-chosen-brief-template.md`](../../../templates/discovery-chosen-brief-template.md).\n+   3. Each brief carries forward: validation evidence, customer segment, JTBD, North Star served, remaining riskiest assumptions (becomes the analyst's research agenda), open questions, constraints, MDA framing, and a recommended feature slug + AREA.\n+   4. Update `discovery-state.md`: `status: complete`, `chosen_briefs: [<feature-slug>, ...]`, append a final hand-off note.\n+6. Recommend the next slash commands per surviving brief:\n+\n+   ```\n+   /spec:start <recommended_feature_slug> [<AREA>]\n+   /spec:idea",
      "path": ".claude/commands/discovery/handoff.md",
      "commit_id": "a092c79524d41f21bc66858343261855231579e0",
      "original_commit_id": "7f9da7f17f50b1abeb6613833a5c37bf5bd1fc3b",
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
      "body": "Addressed in `70c9104` — the `/spec:start` + `/spec:idea` recommendation block was moved inside step 5's \"If verdict is `go`\" branch as sub-step 5.5, with an explicit fall-through guard added so steps 3 (no-go) and 4 (pivot) terminate before any Stage 1 recommendation. This thread is now outdated.\n\n---\n_Generated by [Claude Code](https://claude.ai/code)_",
      "created_at": "2026-04-27T19:06:12Z",
      "updated_at": "2026-04-27T19:06:12Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/6#discussion_r3149579283",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/6",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3149579283"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/6#discussion_r3149579283"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/6"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3149579283/reactions",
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
      "original_start_line": 21,
      "start_side": "RIGHT",
      "line": null,
      "original_line": 25,
      "side": "RIGHT",
      "in_reply_to_id": 3146090256,
      "author_association": "OWNER",
      "original_position": 25,
      "position": 1,
      "subject_type": "line"
    }
  ]
}
```

</details>
