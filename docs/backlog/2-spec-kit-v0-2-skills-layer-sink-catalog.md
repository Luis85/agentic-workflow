---
number: 2
kind: pull-request
type: pull-request
type_locked: false
title: Spec Kit v0.2 — Skills layer + sink catalog
aliases:
  - Spec Kit v0.2 — Skills layer + sink catalog
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/2
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-04-26T22:54:33Z
updated_at: 2026-04-27T20:48:24Z
closed_at: 2026-04-27T00:14:14Z
comments_count: 0
events_count: 11
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-04-27T00:14:14Z
merge_commit_sha: 09ec8e23592f1c774f6a7613f2d7b0a634e14a55
base_ref: main
head_ref: claude/orchestrator-workflow-subagents-pAZox
review_count: 11
review_comments_count: 30
commit_count: 1
changed_files: 21
additions: 1067
deletions: 39
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

# Spec Kit v0.2 — Skills layer + sink catalog

Source: https://github.com/Luis85/agentic-workflow/pull/2

## Body

## Summary

Adds a mattpocock-style **skills layer** on top of the v0.1 Spec Kit foundation (PR #1), plus a single doc cataloging the full markdown sink. All net-new — no edits to the v0.1 surface beyond `README.md` (adds Skills row + bumps version) and `CLAUDE.md` (surfaces `orchestrate` as the recommended entry).

> **PR base = `claude/spec-kit-foundation-h0Faq`** so the diff stays focused (14 files). Re-target to `main` after PR #1 merges.

## What's added

### `.claude/skills/orchestrate/` — the conductor

Natural-language entry to the existing 11-stage workflow. Triggers on phrases like "let's start a feature", "drive this end-to-end", "what's next?", or `/orchestrate <goal>`.

- Reads `specs/<slug>/workflow-state.md` to detect resume vs. fresh start.
- Batches **one** `AskUserQuestion` to capture slug, area code, depth (Standard/Lean/Spike), and opt-in gates.
- Dispatches the existing `/spec:*` slash commands per stage — never duplicates their work.
- Gates between stages with a single `AskUserQuestion`: continue / pause / re-run with feedback / skip next.
- Crash-safe resume protocol against `workflow-state.md`.

References split into `PHASES.md` (per-stage dispatch context) and `RESUME.md` (resume protocol) per Pocock's progressive-disclosure pattern.

### Practice skills (used by stage agents, mattpocock-style)

| Skill | Purpose | Used by |
|---|---|---|
| `grill/` | One-question-at-a-time interview primitive | `/spec:clarify`, analyst, pm, architect |
| `design-twice/` | Parallel divergent design via `Task` tool (Ousterhout) | stage 4 |
| `tracer-bullet/` | Vertical-slice planning, refuses horizontal slices | planner, stage 6 |
| `tdd-cycle/` | Strict red → green → refactor with anti-pattern guards | dev, stage 7 |
| `record-decision/` | When/how to file an ADR; wraps `/adr:new` | architect + any agent on flag |

### Cross-cutting sink skills (lazy)

| Skill | Output |
|---|---|
| `domain-context/` | `docs/CONTEXT.md` (or `CONTEXT-MAP.md` + `contexts/<name>.md` for multi-context projects) |
| `ubiquitous-language/` | `docs/UBIQUITOUS_LANGUAGE.md` — single canonical glossary |

Both follow Pocock's lazy-creation discipline: file appears on first need, never pre-scaffolded.

### `docs/sink.md` — single source of truth for markdown outputs

Catalogs **every** markdown artifact: workflow-scoped (`specs/<slug>/*.md`), cross-cutting (`docs/adr/`, `docs/CONTEXT.md`, `docs/UBIQUITOUS_LANGUAGE.md`), governance (`memory/constitution.md`, `docs/steering/*`), and tooling (`.claude/{agents,commands,skills}/`). Documents ownership, eager vs. lazy, immutability rules, naming conventions, and the read order for any subagent starting a stage.

### `.claude/skills/README.md`

Catalog of all skills with trigger phrases and authoring guide for new skills.

## Design choices

- **Skills complement, don't replace.** Commands stay the explicit entry; subagents stay the scoped specialists; skills add (a) a conversational orchestrator, (b) reusable practice bundles, (c) lazy cross-cutting sinks. Zero duplication of existing spec-kit logic.
- **`AskUserQuestion` only in the main thread.** Subagents cannot ask the user (per Anthropic docs) — the orchestrator does all gating and clarification up front and between stages. This shape is enforced by `SKILL.md`'s constraints section.
- **Sink already existed; the doc didn't.** v0.1 already defined `specs/<slug>/`, `docs/adr/`, `docs/steering/`, `templates/`. v0.2 adds the lazy `CONTEXT.md` / `UBIQUITOUS_LANGUAGE.md` files (Pocock pattern) and one doc that catalogs the whole sink in one place.
- **Progressive disclosure.** Each `SKILL.md` ≤200 lines; deeper material lives in sibling `REFERENCE.md` files. Description format follows Pocock's "capability sentence + Use when… sentence" rule.

## Sources

Built on research into:

- [mattpocock/skills](https://github.com/mattpocock/skills) — `grill-me`, `to-prd`, `to-issues`, `domain-model`, `design-an-interface`, `improve-codebase-architecture`, `tdd`
- [obra/superpowers](https://github.com/obra/superpowers) — orchestrator + worker patterns, dispatching-parallel-agents
- [Anthropic — Building effective agents](https://www.anthropic.com/engineering/building-effective-agents) — prompt chaining + orchestrator-workers
- [Claude Code skills docs](https://code.claude.com/docs/en/skills) and [subagents docs](https://code.claude.com/docs/en/sub-agents)

## Test plan

- [ ] Read `.claude/skills/README.md` — does the catalog match what's in the folder?
- [ ] Read `.claude/skills/orchestrate/SKILL.md` — does the procedure read as a single, complete loop?
- [ ] Read `docs/sink.md` — does every artifact path actually exist (or have a clear lazy-creation owner)?
- [ ] Open one practice skill (e.g. `tdd-cycle/SKILL.md`) — does it stand on its own as guidance for an agent that's never seen it?
- [ ] Confirm `CLAUDE.md` still surfaces both entry modes (orchestrate skill + manual `/spec:*`).
- [ ] In a real session, try saying "let's start a feature" and confirm the orchestrate skill auto-triggers.

https://claude.ai/code/session_01PTc1UHovmBA1Psbd3719KD

---
_Generated by [Claude Code](https://claude.ai/code/session_01PTc1UHovmBA1Psbd3719KD)_

## Comments
_No comments._

## Issue Events

```json
[
  {
    "id": 25093269030,
    "node_id": "REFE_lADOSNUxQM8AAAABAjhT2M8AAAAF16zmJg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25093269030",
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
    "commit_id": "49eed00ab456fb364073757b62ddaa4c60378d52",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/49eed00ab456fb364073757b62ddaa4c60378d52",
    "created_at": "2026-05-02T11:43:05Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/2",
      "id": 4332213208,
      "node_id": "PR_kwDOSNUxQM7Vx-o5",
      "number": 2,
      "title": "Spec Kit v0.2 — Skills layer + sink catalog",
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
      "created_at": "2026-04-26T22:54:33Z",
      "updated_at": "2026-04-27T20:48:24Z",
      "closed_at": "2026-04-27T00:14:14Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/2",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/2",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/2.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/2.patch",
        "merged_at": "2026-04-27T00:14:14Z"
      },
      "body": "## Summary\n\nAdds a mattpocock-style **skills layer** on top of the v0.1 Spec Kit foundation (PR #1), plus a single doc cataloging the full markdown sink. All net-new — no edits to the v0.1 surface beyond `README.md` (adds Skills row + bumps version) and `CLAUDE.md` (surfaces `orchestrate` as the recommended entry).\n\n> **PR base = `claude/spec-kit-foundation-h0Faq`** so the diff stays focused (14 files). Re-target to `main` after PR #1 merges.\n\n## What's added\n\n### `.claude/skills/orchestrate/` — the conductor\n\nNatural-language entry to the existing 11-stage workflow. Triggers on phrases like \"let's start a feature\", \"drive this end-to-end\", \"what's next?\", or `/orchestrate <goal>`.\n\n- Reads `specs/<slug>/workflow-state.md` to detect resume vs. fresh start.\n- Batches **one** `AskUserQuestion` to capture slug, area code, depth (Standard/Lean/Spike), and opt-in gates.\n- Dispatches the existing `/spec:*` slash commands per stage — never duplicates their work.\n- Gates between stages with a single `AskUserQuestion`: continue / pause / re-run with feedback / skip next.\n- Crash-safe resume protocol against `workflow-state.md`.\n\nReferences split into `PHASES.md` (per-stage dispatch context) and `RESUME.md` (resume protocol) per Pocock's progressive-disclosure pattern.\n\n### Practice skills (used by stage agents, mattpocock-style)\n\n| Skill | Purpose | Used by |\n|---|---|---|\n| `grill/` | One-question-at-a-time interview primitive | `/spec:clarify`, analyst, pm, architect |\n| `design-twice/` | Parallel divergent design via `Task` tool (Ousterhout) | stage 4 |\n| `tracer-bullet/` | Vertical-slice planning, refuses horizontal slices | planner, stage 6 |\n| `tdd-cycle/` | Strict red → green → refactor with anti-pattern guards | dev, stage 7 |\n| `record-decision/` | When/how to file an ADR; wraps `/adr:new` | architect + any agent on flag |\n\n### Cross-cutting sink skills (lazy)\n\n| Skill | Output |\n|---|---|\n| `domain-context/` | `docs/CONTEXT.md` (or `CONTEXT-MAP.md` + `contexts/<name>.md` for multi-context projects) |\n| `ubiquitous-language/` | `docs/UBIQUITOUS_LANGUAGE.md` — single canonical glossary |\n\nBoth follow Pocock's lazy-creation discipline: file appears on first need, never pre-scaffolded.\n\n### `docs/sink.md` — single source of truth for markdown outputs\n\nCatalogs **every** markdown artifact: workflow-scoped (`specs/<slug>/*.md`), cross-cutting (`docs/adr/`, `docs/CONTEXT.md`, `docs/UBIQUITOUS_LANGUAGE.md`), governance (`memory/constitution.md`, `docs/steering/*`), and tooling (`.claude/{agents,commands,skills}/`). Documents ownership, eager vs. lazy, immutability rules, naming conventions, and the read order for any subagent starting a stage.\n\n### `.claude/skills/README.md`\n\nCatalog of all skills with trigger phrases and authoring guide for new skills.\n\n## Design choices\n\n- **Skills complement, don't replace.** Commands stay the explicit entry; subagents stay the scoped specialists; skills add (a) a conversational orchestrator, (b) reusable practice bundles, (c) lazy cross-cutting sinks. Zero duplication of existing spec-kit logic.\n- **`AskUserQuestion` only in the main thread.** Subagents cannot ask the user (per Anthropic docs) — the orchestrator does all gating and clarification up front and between stages. This shape is enforced by `SKILL.md`'s constraints section.\n- **Sink already existed; the doc didn't.** v0.1 already defined `specs/<slug>/`, `docs/adr/`, `docs/steering/`, `templates/`. v0.2 adds the lazy `CONTEXT.md` / `UBIQUITOUS_LANGUAGE.md` files (Pocock pattern) and one doc that catalogs the whole sink in one place.\n- **Progressive disclosure.** Each `SKILL.md` ≤200 lines; deeper material lives in sibling `REFERENCE.md` files. Description format follows Pocock's \"capability sentence + Use when… sentence\" rule.\n\n## Sources\n\nBuilt on research into:\n\n- [mattpocock/skills](https://github.com/mattpocock/skills) — `grill-me`, `to-prd`, `to-issues`, `domain-model`, `design-an-interface`, `improve-codebase-architecture`, `tdd`\n- [obra/superpowers](https://github.com/obra/superpowers) — orchestrator + worker patterns, dispatching-parallel-agents\n- [Anthropic — Building effective agents](https://www.anthropic.com/engineering/building-effective-agents) — prompt chaining + orchestrator-workers\n- [Claude Code skills docs](https://code.claude.com/docs/en/skills) and [subagents docs](https://code.claude.com/docs/en/sub-agents)\n\n## Test plan\n\n- [ ] Read `.claude/skills/README.md` — does the catalog match what's in the folder?\n- [ ] Read `.claude/skills/orchestrate/SKILL.md` — does the procedure read as a single, complete loop?\n- [ ] Read `docs/sink.md` — does every artifact path actually exist (or have a clear lazy-creation owner)?\n- [ ] Open one practice skill (e.g. `tdd-cycle/SKILL.md`) — does it stand on its own as guidance for an agent that's never seen it?\n- [ ] Confirm `CLAUDE.md` still surfaces both entry modes (orchestrate skill + manual `/spec:*`).\n- [ ] In a real session, try saying \"let's start a feature\" and confirm the orchestrate skill auto-triggers.\n\nhttps://claude.ai/code/session_01PTc1UHovmBA1Psbd3719KD\n\n---\n_Generated by [Claude Code](https://claude.ai/code/session_01PTc1UHovmBA1Psbd3719KD)_",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25085724969,
    "node_id": "REFE_lADOSNUxQM8AAAABAjhT2M8AAAAF1znJKQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25085724969",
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
    "commit_id": "6c7ae34188451fd1e79f8576903d0f84a5c2664e",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/6c7ae34188451fd1e79f8576903d0f84a5c2664e",
    "created_at": "2026-05-01T23:55:57Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/2",
      "id": 4332213208,
      "node_id": "PR_kwDOSNUxQM7Vx-o5",
      "number": 2,
      "title": "Spec Kit v0.2 — Skills layer + sink catalog",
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
      "created_at": "2026-04-26T22:54:33Z",
      "updated_at": "2026-04-27T20:48:24Z",
      "closed_at": "2026-04-27T00:14:14Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/2",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/2",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/2.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/2.patch",
        "merged_at": "2026-04-27T00:14:14Z"
      },
      "body": "## Summary\n\nAdds a mattpocock-style **skills layer** on top of the v0.1 Spec Kit foundation (PR #1), plus a single doc cataloging the full markdown sink. All net-new — no edits to the v0.1 surface beyond `README.md` (adds Skills row + bumps version) and `CLAUDE.md` (surfaces `orchestrate` as the recommended entry).\n\n> **PR base = `claude/spec-kit-foundation-h0Faq`** so the diff stays focused (14 files). Re-target to `main` after PR #1 merges.\n\n## What's added\n\n### `.claude/skills/orchestrate/` — the conductor\n\nNatural-language entry to the existing 11-stage workflow. Triggers on phrases like \"let's start a feature\", \"drive this end-to-end\", \"what's next?\", or `/orchestrate <goal>`.\n\n- Reads `specs/<slug>/workflow-state.md` to detect resume vs. fresh start.\n- Batches **one** `AskUserQuestion` to capture slug, area code, depth (Standard/Lean/Spike), and opt-in gates.\n- Dispatches the existing `/spec:*` slash commands per stage — never duplicates their work.\n- Gates between stages with a single `AskUserQuestion`: continue / pause / re-run with feedback / skip next.\n- Crash-safe resume protocol against `workflow-state.md`.\n\nReferences split into `PHASES.md` (per-stage dispatch context) and `RESUME.md` (resume protocol) per Pocock's progressive-disclosure pattern.\n\n### Practice skills (used by stage agents, mattpocock-style)\n\n| Skill | Purpose | Used by |\n|---|---|---|\n| `grill/` | One-question-at-a-time interview primitive | `/spec:clarify`, analyst, pm, architect |\n| `design-twice/` | Parallel divergent design via `Task` tool (Ousterhout) | stage 4 |\n| `tracer-bullet/` | Vertical-slice planning, refuses horizontal slices | planner, stage 6 |\n| `tdd-cycle/` | Strict red → green → refactor with anti-pattern guards | dev, stage 7 |\n| `record-decision/` | When/how to file an ADR; wraps `/adr:new` | architect + any agent on flag |\n\n### Cross-cutting sink skills (lazy)\n\n| Skill | Output |\n|---|---|\n| `domain-context/` | `docs/CONTEXT.md` (or `CONTEXT-MAP.md` + `contexts/<name>.md` for multi-context projects) |\n| `ubiquitous-language/` | `docs/UBIQUITOUS_LANGUAGE.md` — single canonical glossary |\n\nBoth follow Pocock's lazy-creation discipline: file appears on first need, never pre-scaffolded.\n\n### `docs/sink.md` — single source of truth for markdown outputs\n\nCatalogs **every** markdown artifact: workflow-scoped (`specs/<slug>/*.md`), cross-cutting (`docs/adr/`, `docs/CONTEXT.md`, `docs/UBIQUITOUS_LANGUAGE.md`), governance (`memory/constitution.md`, `docs/steering/*`), and tooling (`.claude/{agents,commands,skills}/`). Documents ownership, eager vs. lazy, immutability rules, naming conventions, and the read order for any subagent starting a stage.\n\n### `.claude/skills/README.md`\n\nCatalog of all skills with trigger phrases and authoring guide for new skills.\n\n## Design choices\n\n- **Skills complement, don't replace.** Commands stay the explicit entry; subagents stay the scoped specialists; skills add (a) a conversational orchestrator, (b) reusable practice bundles, (c) lazy cross-cutting sinks. Zero duplication of existing spec-kit logic.\n- **`AskUserQuestion` only in the main thread.** Subagents cannot ask the user (per Anthropic docs) — the orchestrator does all gating and clarification up front and between stages. This shape is enforced by `SKILL.md`'s constraints section.\n- **Sink already existed; the doc didn't.** v0.1 already defined `specs/<slug>/`, `docs/adr/`, `docs/steering/`, `templates/`. v0.2 adds the lazy `CONTEXT.md` / `UBIQUITOUS_LANGUAGE.md` files (Pocock pattern) and one doc that catalogs the whole sink in one place.\n- **Progressive disclosure.** Each `SKILL.md` ≤200 lines; deeper material lives in sibling `REFERENCE.md` files. Description format follows Pocock's \"capability sentence + Use when… sentence\" rule.\n\n## Sources\n\nBuilt on research into:\n\n- [mattpocock/skills](https://github.com/mattpocock/skills) — `grill-me`, `to-prd`, `to-issues`, `domain-model`, `design-an-interface`, `improve-codebase-architecture`, `tdd`\n- [obra/superpowers](https://github.com/obra/superpowers) — orchestrator + worker patterns, dispatching-parallel-agents\n- [Anthropic — Building effective agents](https://www.anthropic.com/engineering/building-effective-agents) — prompt chaining + orchestrator-workers\n- [Claude Code skills docs](https://code.claude.com/docs/en/skills) and [subagents docs](https://code.claude.com/docs/en/sub-agents)\n\n## Test plan\n\n- [ ] Read `.claude/skills/README.md` — does the catalog match what's in the folder?\n- [ ] Read `.claude/skills/orchestrate/SKILL.md` — does the procedure read as a single, complete loop?\n- [ ] Read `docs/sink.md` — does every artifact path actually exist (or have a clear lazy-creation owner)?\n- [ ] Open one practice skill (e.g. `tdd-cycle/SKILL.md`) — does it stand on its own as guidance for an agent that's never seen it?\n- [ ] Confirm `CLAUDE.md` still surfaces both entry modes (orchestrate skill + manual `/spec:*`).\n- [ ] In a real session, try saying \"let's start a feature\" and confirm the orchestrate skill auto-triggers.\n\nhttps://claude.ai/code/session_01PTc1UHovmBA1Psbd3719KD\n\n---\n_Generated by [Claude Code](https://claude.ai/code/session_01PTc1UHovmBA1Psbd3719KD)_",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25073980780,
    "node_id": "REFE_lADOSNUxQM8AAAABAjhT2M8AAAAF1oaVbA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25073980780",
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
    "commit_id": "9b098ae517ec0bc6cee73da2aec7e251e276e644",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/9b098ae517ec0bc6cee73da2aec7e251e276e644",
    "created_at": "2026-05-01T15:22:20Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/2",
      "id": 4332213208,
      "node_id": "PR_kwDOSNUxQM7Vx-o5",
      "number": 2,
      "title": "Spec Kit v0.2 — Skills layer + sink catalog",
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
      "created_at": "2026-04-26T22:54:33Z",
      "updated_at": "2026-04-27T20:48:24Z",
      "closed_at": "2026-04-27T00:14:14Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/2",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/2",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/2.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/2.patch",
        "merged_at": "2026-04-27T00:14:14Z"
      },
      "body": "## Summary\n\nAdds a mattpocock-style **skills layer** on top of the v0.1 Spec Kit foundation (PR #1), plus a single doc cataloging the full markdown sink. All net-new — no edits to the v0.1 surface beyond `README.md` (adds Skills row + bumps version) and `CLAUDE.md` (surfaces `orchestrate` as the recommended entry).\n\n> **PR base = `claude/spec-kit-foundation-h0Faq`** so the diff stays focused (14 files). Re-target to `main` after PR #1 merges.\n\n## What's added\n\n### `.claude/skills/orchestrate/` — the conductor\n\nNatural-language entry to the existing 11-stage workflow. Triggers on phrases like \"let's start a feature\", \"drive this end-to-end\", \"what's next?\", or `/orchestrate <goal>`.\n\n- Reads `specs/<slug>/workflow-state.md` to detect resume vs. fresh start.\n- Batches **one** `AskUserQuestion` to capture slug, area code, depth (Standard/Lean/Spike), and opt-in gates.\n- Dispatches the existing `/spec:*` slash commands per stage — never duplicates their work.\n- Gates between stages with a single `AskUserQuestion`: continue / pause / re-run with feedback / skip next.\n- Crash-safe resume protocol against `workflow-state.md`.\n\nReferences split into `PHASES.md` (per-stage dispatch context) and `RESUME.md` (resume protocol) per Pocock's progressive-disclosure pattern.\n\n### Practice skills (used by stage agents, mattpocock-style)\n\n| Skill | Purpose | Used by |\n|---|---|---|\n| `grill/` | One-question-at-a-time interview primitive | `/spec:clarify`, analyst, pm, architect |\n| `design-twice/` | Parallel divergent design via `Task` tool (Ousterhout) | stage 4 |\n| `tracer-bullet/` | Vertical-slice planning, refuses horizontal slices | planner, stage 6 |\n| `tdd-cycle/` | Strict red → green → refactor with anti-pattern guards | dev, stage 7 |\n| `record-decision/` | When/how to file an ADR; wraps `/adr:new` | architect + any agent on flag |\n\n### Cross-cutting sink skills (lazy)\n\n| Skill | Output |\n|---|---|\n| `domain-context/` | `docs/CONTEXT.md` (or `CONTEXT-MAP.md` + `contexts/<name>.md` for multi-context projects) |\n| `ubiquitous-language/` | `docs/UBIQUITOUS_LANGUAGE.md` — single canonical glossary |\n\nBoth follow Pocock's lazy-creation discipline: file appears on first need, never pre-scaffolded.\n\n### `docs/sink.md` — single source of truth for markdown outputs\n\nCatalogs **every** markdown artifact: workflow-scoped (`specs/<slug>/*.md`), cross-cutting (`docs/adr/`, `docs/CONTEXT.md`, `docs/UBIQUITOUS_LANGUAGE.md`), governance (`memory/constitution.md`, `docs/steering/*`), and tooling (`.claude/{agents,commands,skills}/`). Documents ownership, eager vs. lazy, immutability rules, naming conventions, and the read order for any subagent starting a stage.\n\n### `.claude/skills/README.md`\n\nCatalog of all skills with trigger phrases and authoring guide for new skills.\n\n## Design choices\n\n- **Skills complement, don't replace.** Commands stay the explicit entry; subagents stay the scoped specialists; skills add (a) a conversational orchestrator, (b) reusable practice bundles, (c) lazy cross-cutting sinks. Zero duplication of existing spec-kit logic.\n- **`AskUserQuestion` only in the main thread.** Subagents cannot ask the user (per Anthropic docs) — the orchestrator does all gating and clarification up front and between stages. This shape is enforced by `SKILL.md`'s constraints section.\n- **Sink already existed; the doc didn't.** v0.1 already defined `specs/<slug>/`, `docs/adr/`, `docs/steering/`, `templates/`. v0.2 adds the lazy `CONTEXT.md` / `UBIQUITOUS_LANGUAGE.md` files (Pocock pattern) and one doc that catalogs the whole sink in one place.\n- **Progressive disclosure.** Each `SKILL.md` ≤200 lines; deeper material lives in sibling `REFERENCE.md` files. Description format follows Pocock's \"capability sentence + Use when… sentence\" rule.\n\n## Sources\n\nBuilt on research into:\n\n- [mattpocock/skills](https://github.com/mattpocock/skills) — `grill-me`, `to-prd`, `to-issues`, `domain-model`, `design-an-interface`, `improve-codebase-architecture`, `tdd`\n- [obra/superpowers](https://github.com/obra/superpowers) — orchestrator + worker patterns, dispatching-parallel-agents\n- [Anthropic — Building effective agents](https://www.anthropic.com/engineering/building-effective-agents) — prompt chaining + orchestrator-workers\n- [Claude Code skills docs](https://code.claude.com/docs/en/skills) and [subagents docs](https://code.claude.com/docs/en/sub-agents)\n\n## Test plan\n\n- [ ] Read `.claude/skills/README.md` — does the catalog match what's in the folder?\n- [ ] Read `.claude/skills/orchestrate/SKILL.md` — does the procedure read as a single, complete loop?\n- [ ] Read `docs/sink.md` — does every artifact path actually exist (or have a clear lazy-creation owner)?\n- [ ] Open one practice skill (e.g. `tdd-cycle/SKILL.md`) — does it stand on its own as guidance for an agent that's never seen it?\n- [ ] Confirm `CLAUDE.md` still surfaces both entry modes (orchestrate skill + manual `/spec:*`).\n- [ ] In a real session, try saying \"let's start a feature\" and confirm the orchestrate skill auto-triggers.\n\nhttps://claude.ai/code/session_01PTc1UHovmBA1Psbd3719KD\n\n---\n_Generated by [Claude Code](https://claude.ai/code/session_01PTc1UHovmBA1Psbd3719KD)_",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25073515685,
    "node_id": "REFE_lADOSNUxQM8AAAABAjhT2M8AAAAF1n98pQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25073515685",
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
    "commit_id": "ea9edd8b9085256155a47b531ecb9339db6e849e",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/ea9edd8b9085256155a47b531ecb9339db6e849e",
    "created_at": "2026-05-01T15:06:26Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/2",
      "id": 4332213208,
      "node_id": "PR_kwDOSNUxQM7Vx-o5",
      "number": 2,
      "title": "Spec Kit v0.2 — Skills layer + sink catalog",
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
      "created_at": "2026-04-26T22:54:33Z",
      "updated_at": "2026-04-27T20:48:24Z",
      "closed_at": "2026-04-27T00:14:14Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/2",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/2",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/2.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/2.patch",
        "merged_at": "2026-04-27T00:14:14Z"
      },
      "body": "## Summary\n\nAdds a mattpocock-style **skills layer** on top of the v0.1 Spec Kit foundation (PR #1), plus a single doc cataloging the full markdown sink. All net-new — no edits to the v0.1 surface beyond `README.md` (adds Skills row + bumps version) and `CLAUDE.md` (surfaces `orchestrate` as the recommended entry).\n\n> **PR base = `claude/spec-kit-foundation-h0Faq`** so the diff stays focused (14 files). Re-target to `main` after PR #1 merges.\n\n## What's added\n\n### `.claude/skills/orchestrate/` — the conductor\n\nNatural-language entry to the existing 11-stage workflow. Triggers on phrases like \"let's start a feature\", \"drive this end-to-end\", \"what's next?\", or `/orchestrate <goal>`.\n\n- Reads `specs/<slug>/workflow-state.md` to detect resume vs. fresh start.\n- Batches **one** `AskUserQuestion` to capture slug, area code, depth (Standard/Lean/Spike), and opt-in gates.\n- Dispatches the existing `/spec:*` slash commands per stage — never duplicates their work.\n- Gates between stages with a single `AskUserQuestion`: continue / pause / re-run with feedback / skip next.\n- Crash-safe resume protocol against `workflow-state.md`.\n\nReferences split into `PHASES.md` (per-stage dispatch context) and `RESUME.md` (resume protocol) per Pocock's progressive-disclosure pattern.\n\n### Practice skills (used by stage agents, mattpocock-style)\n\n| Skill | Purpose | Used by |\n|---|---|---|\n| `grill/` | One-question-at-a-time interview primitive | `/spec:clarify`, analyst, pm, architect |\n| `design-twice/` | Parallel divergent design via `Task` tool (Ousterhout) | stage 4 |\n| `tracer-bullet/` | Vertical-slice planning, refuses horizontal slices | planner, stage 6 |\n| `tdd-cycle/` | Strict red → green → refactor with anti-pattern guards | dev, stage 7 |\n| `record-decision/` | When/how to file an ADR; wraps `/adr:new` | architect + any agent on flag |\n\n### Cross-cutting sink skills (lazy)\n\n| Skill | Output |\n|---|---|\n| `domain-context/` | `docs/CONTEXT.md` (or `CONTEXT-MAP.md` + `contexts/<name>.md` for multi-context projects) |\n| `ubiquitous-language/` | `docs/UBIQUITOUS_LANGUAGE.md` — single canonical glossary |\n\nBoth follow Pocock's lazy-creation discipline: file appears on first need, never pre-scaffolded.\n\n### `docs/sink.md` — single source of truth for markdown outputs\n\nCatalogs **every** markdown artifact: workflow-scoped (`specs/<slug>/*.md`), cross-cutting (`docs/adr/`, `docs/CONTEXT.md`, `docs/UBIQUITOUS_LANGUAGE.md`), governance (`memory/constitution.md`, `docs/steering/*`), and tooling (`.claude/{agents,commands,skills}/`). Documents ownership, eager vs. lazy, immutability rules, naming conventions, and the read order for any subagent starting a stage.\n\n### `.claude/skills/README.md`\n\nCatalog of all skills with trigger phrases and authoring guide for new skills.\n\n## Design choices\n\n- **Skills complement, don't replace.** Commands stay the explicit entry; subagents stay the scoped specialists; skills add (a) a conversational orchestrator, (b) reusable practice bundles, (c) lazy cross-cutting sinks. Zero duplication of existing spec-kit logic.\n- **`AskUserQuestion` only in the main thread.** Subagents cannot ask the user (per Anthropic docs) — the orchestrator does all gating and clarification up front and between stages. This shape is enforced by `SKILL.md`'s constraints section.\n- **Sink already existed; the doc didn't.** v0.1 already defined `specs/<slug>/`, `docs/adr/`, `docs/steering/`, `templates/`. v0.2 adds the lazy `CONTEXT.md` / `UBIQUITOUS_LANGUAGE.md` files (Pocock pattern) and one doc that catalogs the whole sink in one place.\n- **Progressive disclosure.** Each `SKILL.md` ≤200 lines; deeper material lives in sibling `REFERENCE.md` files. Description format follows Pocock's \"capability sentence + Use when… sentence\" rule.\n\n## Sources\n\nBuilt on research into:\n\n- [mattpocock/skills](https://github.com/mattpocock/skills) — `grill-me`, `to-prd`, `to-issues`, `domain-model`, `design-an-interface`, `improve-codebase-architecture`, `tdd`\n- [obra/superpowers](https://github.com/obra/superpowers) — orchestrator + worker patterns, dispatching-parallel-agents\n- [Anthropic — Building effective agents](https://www.anthropic.com/engineering/building-effective-agents) — prompt chaining + orchestrator-workers\n- [Claude Code skills docs](https://code.claude.com/docs/en/skills) and [subagents docs](https://code.claude.com/docs/en/sub-agents)\n\n## Test plan\n\n- [ ] Read `.claude/skills/README.md` — does the catalog match what's in the folder?\n- [ ] Read `.claude/skills/orchestrate/SKILL.md` — does the procedure read as a single, complete loop?\n- [ ] Read `docs/sink.md` — does every artifact path actually exist (or have a clear lazy-creation owner)?\n- [ ] Open one practice skill (e.g. `tdd-cycle/SKILL.md`) — does it stand on its own as guidance for an agent that's never seen it?\n- [ ] Confirm `CLAUDE.md` still surfaces both entry modes (orchestrate skill + manual `/spec:*`).\n- [ ] In a real session, try saying \"let's start a feature\" and confirm the orchestrate skill auto-triggers.\n\nhttps://claude.ai/code/session_01PTc1UHovmBA1Psbd3719KD\n\n---\n_Generated by [Claude Code](https://claude.ai/code/session_01PTc1UHovmBA1Psbd3719KD)_",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 24922584812,
    "node_id": "HRDE_lADOSNUxQM8AAAABAjhT2M8AAAAFzYB27A",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24922584812",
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
    "created_at": "2026-04-27T20:48:24Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/2",
      "id": 4332213208,
      "node_id": "PR_kwDOSNUxQM7Vx-o5",
      "number": 2,
      "title": "Spec Kit v0.2 — Skills layer + sink catalog",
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
      "created_at": "2026-04-26T22:54:33Z",
      "updated_at": "2026-04-27T20:48:24Z",
      "closed_at": "2026-04-27T00:14:14Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/2",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/2",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/2.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/2.patch",
        "merged_at": "2026-04-27T00:14:14Z"
      },
      "body": "## Summary\n\nAdds a mattpocock-style **skills layer** on top of the v0.1 Spec Kit foundation (PR #1), plus a single doc cataloging the full markdown sink. All net-new — no edits to the v0.1 surface beyond `README.md` (adds Skills row + bumps version) and `CLAUDE.md` (surfaces `orchestrate` as the recommended entry).\n\n> **PR base = `claude/spec-kit-foundation-h0Faq`** so the diff stays focused (14 files). Re-target to `main` after PR #1 merges.\n\n## What's added\n\n### `.claude/skills/orchestrate/` — the conductor\n\nNatural-language entry to the existing 11-stage workflow. Triggers on phrases like \"let's start a feature\", \"drive this end-to-end\", \"what's next?\", or `/orchestrate <goal>`.\n\n- Reads `specs/<slug>/workflow-state.md` to detect resume vs. fresh start.\n- Batches **one** `AskUserQuestion` to capture slug, area code, depth (Standard/Lean/Spike), and opt-in gates.\n- Dispatches the existing `/spec:*` slash commands per stage — never duplicates their work.\n- Gates between stages with a single `AskUserQuestion`: continue / pause / re-run with feedback / skip next.\n- Crash-safe resume protocol against `workflow-state.md`.\n\nReferences split into `PHASES.md` (per-stage dispatch context) and `RESUME.md` (resume protocol) per Pocock's progressive-disclosure pattern.\n\n### Practice skills (used by stage agents, mattpocock-style)\n\n| Skill | Purpose | Used by |\n|---|---|---|\n| `grill/` | One-question-at-a-time interview primitive | `/spec:clarify`, analyst, pm, architect |\n| `design-twice/` | Parallel divergent design via `Task` tool (Ousterhout) | stage 4 |\n| `tracer-bullet/` | Vertical-slice planning, refuses horizontal slices | planner, stage 6 |\n| `tdd-cycle/` | Strict red → green → refactor with anti-pattern guards | dev, stage 7 |\n| `record-decision/` | When/how to file an ADR; wraps `/adr:new` | architect + any agent on flag |\n\n### Cross-cutting sink skills (lazy)\n\n| Skill | Output |\n|---|---|\n| `domain-context/` | `docs/CONTEXT.md` (or `CONTEXT-MAP.md` + `contexts/<name>.md` for multi-context projects) |\n| `ubiquitous-language/` | `docs/UBIQUITOUS_LANGUAGE.md` — single canonical glossary |\n\nBoth follow Pocock's lazy-creation discipline: file appears on first need, never pre-scaffolded.\n\n### `docs/sink.md` — single source of truth for markdown outputs\n\nCatalogs **every** markdown artifact: workflow-scoped (`specs/<slug>/*.md`), cross-cutting (`docs/adr/`, `docs/CONTEXT.md`, `docs/UBIQUITOUS_LANGUAGE.md`), governance (`memory/constitution.md`, `docs/steering/*`), and tooling (`.claude/{agents,commands,skills}/`). Documents ownership, eager vs. lazy, immutability rules, naming conventions, and the read order for any subagent starting a stage.\n\n### `.claude/skills/README.md`\n\nCatalog of all skills with trigger phrases and authoring guide for new skills.\n\n## Design choices\n\n- **Skills complement, don't replace.** Commands stay the explicit entry; subagents stay the scoped specialists; skills add (a) a conversational orchestrator, (b) reusable practice bundles, (c) lazy cross-cutting sinks. Zero duplication of existing spec-kit logic.\n- **`AskUserQuestion` only in the main thread.** Subagents cannot ask the user (per Anthropic docs) — the orchestrator does all gating and clarification up front and between stages. This shape is enforced by `SKILL.md`'s constraints section.\n- **Sink already existed; the doc didn't.** v0.1 already defined `specs/<slug>/`, `docs/adr/`, `docs/steering/`, `templates/`. v0.2 adds the lazy `CONTEXT.md` / `UBIQUITOUS_LANGUAGE.md` files (Pocock pattern) and one doc that catalogs the whole sink in one place.\n- **Progressive disclosure.** Each `SKILL.md` ≤200 lines; deeper material lives in sibling `REFERENCE.md` files. Description format follows Pocock's \"capability sentence + Use when… sentence\" rule.\n\n## Sources\n\nBuilt on research into:\n\n- [mattpocock/skills](https://github.com/mattpocock/skills) — `grill-me`, `to-prd`, `to-issues`, `domain-model`, `design-an-interface`, `improve-codebase-architecture`, `tdd`\n- [obra/superpowers](https://github.com/obra/superpowers) — orchestrator + worker patterns, dispatching-parallel-agents\n- [Anthropic — Building effective agents](https://www.anthropic.com/engineering/building-effective-agents) — prompt chaining + orchestrator-workers\n- [Claude Code skills docs](https://code.claude.com/docs/en/skills) and [subagents docs](https://code.claude.com/docs/en/sub-agents)\n\n## Test plan\n\n- [ ] Read `.claude/skills/README.md` — does the catalog match what's in the folder?\n- [ ] Read `.claude/skills/orchestrate/SKILL.md` — does the procedure read as a single, complete loop?\n- [ ] Read `docs/sink.md` — does every artifact path actually exist (or have a clear lazy-creation owner)?\n- [ ] Open one practice skill (e.g. `tdd-cycle/SKILL.md`) — does it stand on its own as guidance for an agent that's never seen it?\n- [ ] Confirm `CLAUDE.md` still surfaces both entry modes (orchestrate skill + manual `/spec:*`).\n- [ ] In a real session, try saying \"let's start a feature\" and confirm the orchestrate skill auto-triggers.\n\nhttps://claude.ai/code/session_01PTc1UHovmBA1Psbd3719KD\n\n---\n_Generated by [Claude Code](https://claude.ai/code/session_01PTc1UHovmBA1Psbd3719KD)_",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 24886606881,
    "node_id": "CE_lADOSNUxQM8AAAABAjhT2M8AAAAFy1t8IQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24886606881",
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
    "created_at": "2026-04-27T00:14:14Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/2",
      "id": 4332213208,
      "node_id": "PR_kwDOSNUxQM7Vx-o5",
      "number": 2,
      "title": "Spec Kit v0.2 — Skills layer + sink catalog",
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
      "created_at": "2026-04-26T22:54:33Z",
      "updated_at": "2026-04-27T20:48:24Z",
      "closed_at": "2026-04-27T00:14:14Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/2",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/2",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/2.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/2.patch",
        "merged_at": "2026-04-27T00:14:14Z"
      },
      "body": "## Summary\n\nAdds a mattpocock-style **skills layer** on top of the v0.1 Spec Kit foundation (PR #1), plus a single doc cataloging the full markdown sink. All net-new — no edits to the v0.1 surface beyond `README.md` (adds Skills row + bumps version) and `CLAUDE.md` (surfaces `orchestrate` as the recommended entry).\n\n> **PR base = `claude/spec-kit-foundation-h0Faq`** so the diff stays focused (14 files). Re-target to `main` after PR #1 merges.\n\n## What's added\n\n### `.claude/skills/orchestrate/` — the conductor\n\nNatural-language entry to the existing 11-stage workflow. Triggers on phrases like \"let's start a feature\", \"drive this end-to-end\", \"what's next?\", or `/orchestrate <goal>`.\n\n- Reads `specs/<slug>/workflow-state.md` to detect resume vs. fresh start.\n- Batches **one** `AskUserQuestion` to capture slug, area code, depth (Standard/Lean/Spike), and opt-in gates.\n- Dispatches the existing `/spec:*` slash commands per stage — never duplicates their work.\n- Gates between stages with a single `AskUserQuestion`: continue / pause / re-run with feedback / skip next.\n- Crash-safe resume protocol against `workflow-state.md`.\n\nReferences split into `PHASES.md` (per-stage dispatch context) and `RESUME.md` (resume protocol) per Pocock's progressive-disclosure pattern.\n\n### Practice skills (used by stage agents, mattpocock-style)\n\n| Skill | Purpose | Used by |\n|---|---|---|\n| `grill/` | One-question-at-a-time interview primitive | `/spec:clarify`, analyst, pm, architect |\n| `design-twice/` | Parallel divergent design via `Task` tool (Ousterhout) | stage 4 |\n| `tracer-bullet/` | Vertical-slice planning, refuses horizontal slices | planner, stage 6 |\n| `tdd-cycle/` | Strict red → green → refactor with anti-pattern guards | dev, stage 7 |\n| `record-decision/` | When/how to file an ADR; wraps `/adr:new` | architect + any agent on flag |\n\n### Cross-cutting sink skills (lazy)\n\n| Skill | Output |\n|---|---|\n| `domain-context/` | `docs/CONTEXT.md` (or `CONTEXT-MAP.md` + `contexts/<name>.md` for multi-context projects) |\n| `ubiquitous-language/` | `docs/UBIQUITOUS_LANGUAGE.md` — single canonical glossary |\n\nBoth follow Pocock's lazy-creation discipline: file appears on first need, never pre-scaffolded.\n\n### `docs/sink.md` — single source of truth for markdown outputs\n\nCatalogs **every** markdown artifact: workflow-scoped (`specs/<slug>/*.md`), cross-cutting (`docs/adr/`, `docs/CONTEXT.md`, `docs/UBIQUITOUS_LANGUAGE.md`), governance (`memory/constitution.md`, `docs/steering/*`), and tooling (`.claude/{agents,commands,skills}/`). Documents ownership, eager vs. lazy, immutability rules, naming conventions, and the read order for any subagent starting a stage.\n\n### `.claude/skills/README.md`\n\nCatalog of all skills with trigger phrases and authoring guide for new skills.\n\n## Design choices\n\n- **Skills complement, don't replace.** Commands stay the explicit entry; subagents stay the scoped specialists; skills add (a) a conversational orchestrator, (b) reusable practice bundles, (c) lazy cross-cutting sinks. Zero duplication of existing spec-kit logic.\n- **`AskUserQuestion` only in the main thread.** Subagents cannot ask the user (per Anthropic docs) — the orchestrator does all gating and clarification up front and between stages. This shape is enforced by `SKILL.md`'s constraints section.\n- **Sink already existed; the doc didn't.** v0.1 already defined `specs/<slug>/`, `docs/adr/`, `docs/steering/`, `templates/`. v0.2 adds the lazy `CONTEXT.md` / `UBIQUITOUS_LANGUAGE.md` files (Pocock pattern) and one doc that catalogs the whole sink in one place.\n- **Progressive disclosure.** Each `SKILL.md` ≤200 lines; deeper material lives in sibling `REFERENCE.md` files. Description format follows Pocock's \"capability sentence + Use when… sentence\" rule.\n\n## Sources\n\nBuilt on research into:\n\n- [mattpocock/skills](https://github.com/mattpocock/skills) — `grill-me`, `to-prd`, `to-issues`, `domain-model`, `design-an-interface`, `improve-codebase-architecture`, `tdd`\n- [obra/superpowers](https://github.com/obra/superpowers) — orchestrator + worker patterns, dispatching-parallel-agents\n- [Anthropic — Building effective agents](https://www.anthropic.com/engineering/building-effective-agents) — prompt chaining + orchestrator-workers\n- [Claude Code skills docs](https://code.claude.com/docs/en/skills) and [subagents docs](https://code.claude.com/docs/en/sub-agents)\n\n## Test plan\n\n- [ ] Read `.claude/skills/README.md` — does the catalog match what's in the folder?\n- [ ] Read `.claude/skills/orchestrate/SKILL.md` — does the procedure read as a single, complete loop?\n- [ ] Read `docs/sink.md` — does every artifact path actually exist (or have a clear lazy-creation owner)?\n- [ ] Open one practice skill (e.g. `tdd-cycle/SKILL.md`) — does it stand on its own as guidance for an agent that's never seen it?\n- [ ] Confirm `CLAUDE.md` still surfaces both entry modes (orchestrate skill + manual `/spec:*`).\n- [ ] In a real session, try saying \"let's start a feature\" and confirm the orchestrate skill auto-triggers.\n\nhttps://claude.ai/code/session_01PTc1UHovmBA1Psbd3719KD\n\n---\n_Generated by [Claude Code](https://claude.ai/code/session_01PTc1UHovmBA1Psbd3719KD)_",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 24886606871,
    "node_id": "ME_lADOSNUxQM8AAAABAjhT2M8AAAAFy1t8Fw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24886606871",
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
    "commit_id": "09ec8e23592f1c774f6a7613f2d7b0a634e14a55",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/09ec8e23592f1c774f6a7613f2d7b0a634e14a55",
    "created_at": "2026-04-27T00:14:14Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/2",
      "id": 4332213208,
      "node_id": "PR_kwDOSNUxQM7Vx-o5",
      "number": 2,
      "title": "Spec Kit v0.2 — Skills layer + sink catalog",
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
      "created_at": "2026-04-26T22:54:33Z",
      "updated_at": "2026-04-27T20:48:24Z",
      "closed_at": "2026-04-27T00:14:14Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/2",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/2",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/2.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/2.patch",
        "merged_at": "2026-04-27T00:14:14Z"
      },
      "body": "## Summary\n\nAdds a mattpocock-style **skills layer** on top of the v0.1 Spec Kit foundation (PR #1), plus a single doc cataloging the full markdown sink. All net-new — no edits to the v0.1 surface beyond `README.md` (adds Skills row + bumps version) and `CLAUDE.md` (surfaces `orchestrate` as the recommended entry).\n\n> **PR base = `claude/spec-kit-foundation-h0Faq`** so the diff stays focused (14 files). Re-target to `main` after PR #1 merges.\n\n## What's added\n\n### `.claude/skills/orchestrate/` — the conductor\n\nNatural-language entry to the existing 11-stage workflow. Triggers on phrases like \"let's start a feature\", \"drive this end-to-end\", \"what's next?\", or `/orchestrate <goal>`.\n\n- Reads `specs/<slug>/workflow-state.md` to detect resume vs. fresh start.\n- Batches **one** `AskUserQuestion` to capture slug, area code, depth (Standard/Lean/Spike), and opt-in gates.\n- Dispatches the existing `/spec:*` slash commands per stage — never duplicates their work.\n- Gates between stages with a single `AskUserQuestion`: continue / pause / re-run with feedback / skip next.\n- Crash-safe resume protocol against `workflow-state.md`.\n\nReferences split into `PHASES.md` (per-stage dispatch context) and `RESUME.md` (resume protocol) per Pocock's progressive-disclosure pattern.\n\n### Practice skills (used by stage agents, mattpocock-style)\n\n| Skill | Purpose | Used by |\n|---|---|---|\n| `grill/` | One-question-at-a-time interview primitive | `/spec:clarify`, analyst, pm, architect |\n| `design-twice/` | Parallel divergent design via `Task` tool (Ousterhout) | stage 4 |\n| `tracer-bullet/` | Vertical-slice planning, refuses horizontal slices | planner, stage 6 |\n| `tdd-cycle/` | Strict red → green → refactor with anti-pattern guards | dev, stage 7 |\n| `record-decision/` | When/how to file an ADR; wraps `/adr:new` | architect + any agent on flag |\n\n### Cross-cutting sink skills (lazy)\n\n| Skill | Output |\n|---|---|\n| `domain-context/` | `docs/CONTEXT.md` (or `CONTEXT-MAP.md` + `contexts/<name>.md` for multi-context projects) |\n| `ubiquitous-language/` | `docs/UBIQUITOUS_LANGUAGE.md` — single canonical glossary |\n\nBoth follow Pocock's lazy-creation discipline: file appears on first need, never pre-scaffolded.\n\n### `docs/sink.md` — single source of truth for markdown outputs\n\nCatalogs **every** markdown artifact: workflow-scoped (`specs/<slug>/*.md`), cross-cutting (`docs/adr/`, `docs/CONTEXT.md`, `docs/UBIQUITOUS_LANGUAGE.md`), governance (`memory/constitution.md`, `docs/steering/*`), and tooling (`.claude/{agents,commands,skills}/`). Documents ownership, eager vs. lazy, immutability rules, naming conventions, and the read order for any subagent starting a stage.\n\n### `.claude/skills/README.md`\n\nCatalog of all skills with trigger phrases and authoring guide for new skills.\n\n## Design choices\n\n- **Skills complement, don't replace.** Commands stay the explicit entry; subagents stay the scoped specialists; skills add (a) a conversational orchestrator, (b) reusable practice bundles, (c) lazy cross-cutting sinks. Zero duplication of existing spec-kit logic.\n- **`AskUserQuestion` only in the main thread.** Subagents cannot ask the user (per Anthropic docs) — the orchestrator does all gating and clarification up front and between stages. This shape is enforced by `SKILL.md`'s constraints section.\n- **Sink already existed; the doc didn't.** v0.1 already defined `specs/<slug>/`, `docs/adr/`, `docs/steering/`, `templates/`. v0.2 adds the lazy `CONTEXT.md` / `UBIQUITOUS_LANGUAGE.md` files (Pocock pattern) and one doc that catalogs the whole sink in one place.\n- **Progressive disclosure.** Each `SKILL.md` ≤200 lines; deeper material lives in sibling `REFERENCE.md` files. Description format follows Pocock's \"capability sentence + Use when… sentence\" rule.\n\n## Sources\n\nBuilt on research into:\n\n- [mattpocock/skills](https://github.com/mattpocock/skills) — `grill-me`, `to-prd`, `to-issues`, `domain-model`, `design-an-interface`, `improve-codebase-architecture`, `tdd`\n- [obra/superpowers](https://github.com/obra/superpowers) — orchestrator + worker patterns, dispatching-parallel-agents\n- [Anthropic — Building effective agents](https://www.anthropic.com/engineering/building-effective-agents) — prompt chaining + orchestrator-workers\n- [Claude Code skills docs](https://code.claude.com/docs/en/skills) and [subagents docs](https://code.claude.com/docs/en/sub-agents)\n\n## Test plan\n\n- [ ] Read `.claude/skills/README.md` — does the catalog match what's in the folder?\n- [ ] Read `.claude/skills/orchestrate/SKILL.md` — does the procedure read as a single, complete loop?\n- [ ] Read `docs/sink.md` — does every artifact path actually exist (or have a clear lazy-creation owner)?\n- [ ] Open one practice skill (e.g. `tdd-cycle/SKILL.md`) — does it stand on its own as guidance for an agent that's never seen it?\n- [ ] Confirm `CLAUDE.md` still surfaces both entry modes (orchestrate skill + manual `/spec:*`).\n- [ ] In a real session, try saying \"let's start a feature\" and confirm the orchestrate skill auto-triggers.\n\nhttps://claude.ai/code/session_01PTc1UHovmBA1Psbd3719KD\n\n---\n_Generated by [Claude Code](https://claude.ai/code/session_01PTc1UHovmBA1Psbd3719KD)_",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 24886601763,
    "node_id": "HRFPE_lADOSNUxQM8AAAABAjhT2M8AAAAFy1toIw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24886601763",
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
    "event": "head_ref_force_pushed",
    "commit_id": "d2b360dfa75e29b99dbf4d9880e2b01a67341b66",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/d2b360dfa75e29b99dbf4d9880e2b01a67341b66",
    "created_at": "2026-04-27T00:13:50Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/2",
      "id": 4332213208,
      "node_id": "PR_kwDOSNUxQM7Vx-o5",
      "number": 2,
      "title": "Spec Kit v0.2 — Skills layer + sink catalog",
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
      "created_at": "2026-04-26T22:54:33Z",
      "updated_at": "2026-04-27T20:48:24Z",
      "closed_at": "2026-04-27T00:14:14Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/2",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/2",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/2.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/2.patch",
        "merged_at": "2026-04-27T00:14:14Z"
      },
      "body": "## Summary\n\nAdds a mattpocock-style **skills layer** on top of the v0.1 Spec Kit foundation (PR #1), plus a single doc cataloging the full markdown sink. All net-new — no edits to the v0.1 surface beyond `README.md` (adds Skills row + bumps version) and `CLAUDE.md` (surfaces `orchestrate` as the recommended entry).\n\n> **PR base = `claude/spec-kit-foundation-h0Faq`** so the diff stays focused (14 files). Re-target to `main` after PR #1 merges.\n\n## What's added\n\n### `.claude/skills/orchestrate/` — the conductor\n\nNatural-language entry to the existing 11-stage workflow. Triggers on phrases like \"let's start a feature\", \"drive this end-to-end\", \"what's next?\", or `/orchestrate <goal>`.\n\n- Reads `specs/<slug>/workflow-state.md` to detect resume vs. fresh start.\n- Batches **one** `AskUserQuestion` to capture slug, area code, depth (Standard/Lean/Spike), and opt-in gates.\n- Dispatches the existing `/spec:*` slash commands per stage — never duplicates their work.\n- Gates between stages with a single `AskUserQuestion`: continue / pause / re-run with feedback / skip next.\n- Crash-safe resume protocol against `workflow-state.md`.\n\nReferences split into `PHASES.md` (per-stage dispatch context) and `RESUME.md` (resume protocol) per Pocock's progressive-disclosure pattern.\n\n### Practice skills (used by stage agents, mattpocock-style)\n\n| Skill | Purpose | Used by |\n|---|---|---|\n| `grill/` | One-question-at-a-time interview primitive | `/spec:clarify`, analyst, pm, architect |\n| `design-twice/` | Parallel divergent design via `Task` tool (Ousterhout) | stage 4 |\n| `tracer-bullet/` | Vertical-slice planning, refuses horizontal slices | planner, stage 6 |\n| `tdd-cycle/` | Strict red → green → refactor with anti-pattern guards | dev, stage 7 |\n| `record-decision/` | When/how to file an ADR; wraps `/adr:new` | architect + any agent on flag |\n\n### Cross-cutting sink skills (lazy)\n\n| Skill | Output |\n|---|---|\n| `domain-context/` | `docs/CONTEXT.md` (or `CONTEXT-MAP.md` + `contexts/<name>.md` for multi-context projects) |\n| `ubiquitous-language/` | `docs/UBIQUITOUS_LANGUAGE.md` — single canonical glossary |\n\nBoth follow Pocock's lazy-creation discipline: file appears on first need, never pre-scaffolded.\n\n### `docs/sink.md` — single source of truth for markdown outputs\n\nCatalogs **every** markdown artifact: workflow-scoped (`specs/<slug>/*.md`), cross-cutting (`docs/adr/`, `docs/CONTEXT.md`, `docs/UBIQUITOUS_LANGUAGE.md`), governance (`memory/constitution.md`, `docs/steering/*`), and tooling (`.claude/{agents,commands,skills}/`). Documents ownership, eager vs. lazy, immutability rules, naming conventions, and the read order for any subagent starting a stage.\n\n### `.claude/skills/README.md`\n\nCatalog of all skills with trigger phrases and authoring guide for new skills.\n\n## Design choices\n\n- **Skills complement, don't replace.** Commands stay the explicit entry; subagents stay the scoped specialists; skills add (a) a conversational orchestrator, (b) reusable practice bundles, (c) lazy cross-cutting sinks. Zero duplication of existing spec-kit logic.\n- **`AskUserQuestion` only in the main thread.** Subagents cannot ask the user (per Anthropic docs) — the orchestrator does all gating and clarification up front and between stages. This shape is enforced by `SKILL.md`'s constraints section.\n- **Sink already existed; the doc didn't.** v0.1 already defined `specs/<slug>/`, `docs/adr/`, `docs/steering/`, `templates/`. v0.2 adds the lazy `CONTEXT.md` / `UBIQUITOUS_LANGUAGE.md` files (Pocock pattern) and one doc that catalogs the whole sink in one place.\n- **Progressive disclosure.** Each `SKILL.md` ≤200 lines; deeper material lives in sibling `REFERENCE.md` files. Description format follows Pocock's \"capability sentence + Use when… sentence\" rule.\n\n## Sources\n\nBuilt on research into:\n\n- [mattpocock/skills](https://github.com/mattpocock/skills) — `grill-me`, `to-prd`, `to-issues`, `domain-model`, `design-an-interface`, `improve-codebase-architecture`, `tdd`\n- [obra/superpowers](https://github.com/obra/superpowers) — orchestrator + worker patterns, dispatching-parallel-agents\n- [Anthropic — Building effective agents](https://www.anthropic.com/engineering/building-effective-agents) — prompt chaining + orchestrator-workers\n- [Claude Code skills docs](https://code.claude.com/docs/en/skills) and [subagents docs](https://code.claude.com/docs/en/sub-agents)\n\n## Test plan\n\n- [ ] Read `.claude/skills/README.md` — does the catalog match what's in the folder?\n- [ ] Read `.claude/skills/orchestrate/SKILL.md` — does the procedure read as a single, complete loop?\n- [ ] Read `docs/sink.md` — does every artifact path actually exist (or have a clear lazy-creation owner)?\n- [ ] Open one practice skill (e.g. `tdd-cycle/SKILL.md`) — does it stand on its own as guidance for an agent that's never seen it?\n- [ ] Confirm `CLAUDE.md` still surfaces both entry modes (orchestrate skill + manual `/spec:*`).\n- [ ] In a real session, try saying \"let's start a feature\" and confirm the orchestrate skill auto-triggers.\n\nhttps://claude.ai/code/session_01PTc1UHovmBA1Psbd3719KD\n\n---\n_Generated by [Claude Code](https://claude.ai/code/session_01PTc1UHovmBA1Psbd3719KD)_",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 24886502601,
    "node_id": "BRCE_lADOSNUxQM8AAAABAjhT2M8AAAAFy1nkyQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24886502601",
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
    "created_at": "2026-04-27T00:05:28Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/2",
      "id": 4332213208,
      "node_id": "PR_kwDOSNUxQM7Vx-o5",
      "number": 2,
      "title": "Spec Kit v0.2 — Skills layer + sink catalog",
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
      "created_at": "2026-04-26T22:54:33Z",
      "updated_at": "2026-04-27T20:48:24Z",
      "closed_at": "2026-04-27T00:14:14Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/2",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/2",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/2.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/2.patch",
        "merged_at": "2026-04-27T00:14:14Z"
      },
      "body": "## Summary\n\nAdds a mattpocock-style **skills layer** on top of the v0.1 Spec Kit foundation (PR #1), plus a single doc cataloging the full markdown sink. All net-new — no edits to the v0.1 surface beyond `README.md` (adds Skills row + bumps version) and `CLAUDE.md` (surfaces `orchestrate` as the recommended entry).\n\n> **PR base = `claude/spec-kit-foundation-h0Faq`** so the diff stays focused (14 files). Re-target to `main` after PR #1 merges.\n\n## What's added\n\n### `.claude/skills/orchestrate/` — the conductor\n\nNatural-language entry to the existing 11-stage workflow. Triggers on phrases like \"let's start a feature\", \"drive this end-to-end\", \"what's next?\", or `/orchestrate <goal>`.\n\n- Reads `specs/<slug>/workflow-state.md` to detect resume vs. fresh start.\n- Batches **one** `AskUserQuestion` to capture slug, area code, depth (Standard/Lean/Spike), and opt-in gates.\n- Dispatches the existing `/spec:*` slash commands per stage — never duplicates their work.\n- Gates between stages with a single `AskUserQuestion`: continue / pause / re-run with feedback / skip next.\n- Crash-safe resume protocol against `workflow-state.md`.\n\nReferences split into `PHASES.md` (per-stage dispatch context) and `RESUME.md` (resume protocol) per Pocock's progressive-disclosure pattern.\n\n### Practice skills (used by stage agents, mattpocock-style)\n\n| Skill | Purpose | Used by |\n|---|---|---|\n| `grill/` | One-question-at-a-time interview primitive | `/spec:clarify`, analyst, pm, architect |\n| `design-twice/` | Parallel divergent design via `Task` tool (Ousterhout) | stage 4 |\n| `tracer-bullet/` | Vertical-slice planning, refuses horizontal slices | planner, stage 6 |\n| `tdd-cycle/` | Strict red → green → refactor with anti-pattern guards | dev, stage 7 |\n| `record-decision/` | When/how to file an ADR; wraps `/adr:new` | architect + any agent on flag |\n\n### Cross-cutting sink skills (lazy)\n\n| Skill | Output |\n|---|---|\n| `domain-context/` | `docs/CONTEXT.md` (or `CONTEXT-MAP.md` + `contexts/<name>.md` for multi-context projects) |\n| `ubiquitous-language/` | `docs/UBIQUITOUS_LANGUAGE.md` — single canonical glossary |\n\nBoth follow Pocock's lazy-creation discipline: file appears on first need, never pre-scaffolded.\n\n### `docs/sink.md` — single source of truth for markdown outputs\n\nCatalogs **every** markdown artifact: workflow-scoped (`specs/<slug>/*.md`), cross-cutting (`docs/adr/`, `docs/CONTEXT.md`, `docs/UBIQUITOUS_LANGUAGE.md`), governance (`memory/constitution.md`, `docs/steering/*`), and tooling (`.claude/{agents,commands,skills}/`). Documents ownership, eager vs. lazy, immutability rules, naming conventions, and the read order for any subagent starting a stage.\n\n### `.claude/skills/README.md`\n\nCatalog of all skills with trigger phrases and authoring guide for new skills.\n\n## Design choices\n\n- **Skills complement, don't replace.** Commands stay the explicit entry; subagents stay the scoped specialists; skills add (a) a conversational orchestrator, (b) reusable practice bundles, (c) lazy cross-cutting sinks. Zero duplication of existing spec-kit logic.\n- **`AskUserQuestion` only in the main thread.** Subagents cannot ask the user (per Anthropic docs) — the orchestrator does all gating and clarification up front and between stages. This shape is enforced by `SKILL.md`'s constraints section.\n- **Sink already existed; the doc didn't.** v0.1 already defined `specs/<slug>/`, `docs/adr/`, `docs/steering/`, `templates/`. v0.2 adds the lazy `CONTEXT.md` / `UBIQUITOUS_LANGUAGE.md` files (Pocock pattern) and one doc that catalogs the whole sink in one place.\n- **Progressive disclosure.** Each `SKILL.md` ≤200 lines; deeper material lives in sibling `REFERENCE.md` files. Description format follows Pocock's \"capability sentence + Use when… sentence\" rule.\n\n## Sources\n\nBuilt on research into:\n\n- [mattpocock/skills](https://github.com/mattpocock/skills) — `grill-me`, `to-prd`, `to-issues`, `domain-model`, `design-an-interface`, `improve-codebase-architecture`, `tdd`\n- [obra/superpowers](https://github.com/obra/superpowers) — orchestrator + worker patterns, dispatching-parallel-agents\n- [Anthropic — Building effective agents](https://www.anthropic.com/engineering/building-effective-agents) — prompt chaining + orchestrator-workers\n- [Claude Code skills docs](https://code.claude.com/docs/en/skills) and [subagents docs](https://code.claude.com/docs/en/sub-agents)\n\n## Test plan\n\n- [ ] Read `.claude/skills/README.md` — does the catalog match what's in the folder?\n- [ ] Read `.claude/skills/orchestrate/SKILL.md` — does the procedure read as a single, complete loop?\n- [ ] Read `docs/sink.md` — does every artifact path actually exist (or have a clear lazy-creation owner)?\n- [ ] Open one practice skill (e.g. `tdd-cycle/SKILL.md`) — does it stand on its own as guidance for an agent that's never seen it?\n- [ ] Confirm `CLAUDE.md` still surfaces both entry modes (orchestrate skill + manual `/spec:*`).\n- [ ] In a real session, try saying \"let's start a feature\" and confirm the orchestrate skill auto-triggers.\n\nhttps://claude.ai/code/session_01PTc1UHovmBA1Psbd3719KD\n\n---\n_Generated by [Claude Code](https://claude.ai/code/session_01PTc1UHovmBA1Psbd3719KD)_",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 24885926639,
    "node_id": "REFE_lADOSNUxQM8AAAABAjhT2M8AAAAFy1Ea7w",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24885926639",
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
    "commit_id": "a66b42c9924e99347e6c92bec03c11ecf426a4ae",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/a66b42c9924e99347e6c92bec03c11ecf426a4ae",
    "created_at": "2026-04-26T23:05:25Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/2",
      "id": 4332213208,
      "node_id": "PR_kwDOSNUxQM7Vx-o5",
      "number": 2,
      "title": "Spec Kit v0.2 — Skills layer + sink catalog",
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
      "created_at": "2026-04-26T22:54:33Z",
      "updated_at": "2026-04-27T20:48:24Z",
      "closed_at": "2026-04-27T00:14:14Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/2",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/2",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/2.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/2.patch",
        "merged_at": "2026-04-27T00:14:14Z"
      },
      "body": "## Summary\n\nAdds a mattpocock-style **skills layer** on top of the v0.1 Spec Kit foundation (PR #1), plus a single doc cataloging the full markdown sink. All net-new — no edits to the v0.1 surface beyond `README.md` (adds Skills row + bumps version) and `CLAUDE.md` (surfaces `orchestrate` as the recommended entry).\n\n> **PR base = `claude/spec-kit-foundation-h0Faq`** so the diff stays focused (14 files). Re-target to `main` after PR #1 merges.\n\n## What's added\n\n### `.claude/skills/orchestrate/` — the conductor\n\nNatural-language entry to the existing 11-stage workflow. Triggers on phrases like \"let's start a feature\", \"drive this end-to-end\", \"what's next?\", or `/orchestrate <goal>`.\n\n- Reads `specs/<slug>/workflow-state.md` to detect resume vs. fresh start.\n- Batches **one** `AskUserQuestion` to capture slug, area code, depth (Standard/Lean/Spike), and opt-in gates.\n- Dispatches the existing `/spec:*` slash commands per stage — never duplicates their work.\n- Gates between stages with a single `AskUserQuestion`: continue / pause / re-run with feedback / skip next.\n- Crash-safe resume protocol against `workflow-state.md`.\n\nReferences split into `PHASES.md` (per-stage dispatch context) and `RESUME.md` (resume protocol) per Pocock's progressive-disclosure pattern.\n\n### Practice skills (used by stage agents, mattpocock-style)\n\n| Skill | Purpose | Used by |\n|---|---|---|\n| `grill/` | One-question-at-a-time interview primitive | `/spec:clarify`, analyst, pm, architect |\n| `design-twice/` | Parallel divergent design via `Task` tool (Ousterhout) | stage 4 |\n| `tracer-bullet/` | Vertical-slice planning, refuses horizontal slices | planner, stage 6 |\n| `tdd-cycle/` | Strict red → green → refactor with anti-pattern guards | dev, stage 7 |\n| `record-decision/` | When/how to file an ADR; wraps `/adr:new` | architect + any agent on flag |\n\n### Cross-cutting sink skills (lazy)\n\n| Skill | Output |\n|---|---|\n| `domain-context/` | `docs/CONTEXT.md` (or `CONTEXT-MAP.md` + `contexts/<name>.md` for multi-context projects) |\n| `ubiquitous-language/` | `docs/UBIQUITOUS_LANGUAGE.md` — single canonical glossary |\n\nBoth follow Pocock's lazy-creation discipline: file appears on first need, never pre-scaffolded.\n\n### `docs/sink.md` — single source of truth for markdown outputs\n\nCatalogs **every** markdown artifact: workflow-scoped (`specs/<slug>/*.md`), cross-cutting (`docs/adr/`, `docs/CONTEXT.md`, `docs/UBIQUITOUS_LANGUAGE.md`), governance (`memory/constitution.md`, `docs/steering/*`), and tooling (`.claude/{agents,commands,skills}/`). Documents ownership, eager vs. lazy, immutability rules, naming conventions, and the read order for any subagent starting a stage.\n\n### `.claude/skills/README.md`\n\nCatalog of all skills with trigger phrases and authoring guide for new skills.\n\n## Design choices\n\n- **Skills complement, don't replace.** Commands stay the explicit entry; subagents stay the scoped specialists; skills add (a) a conversational orchestrator, (b) reusable practice bundles, (c) lazy cross-cutting sinks. Zero duplication of existing spec-kit logic.\n- **`AskUserQuestion` only in the main thread.** Subagents cannot ask the user (per Anthropic docs) — the orchestrator does all gating and clarification up front and between stages. This shape is enforced by `SKILL.md`'s constraints section.\n- **Sink already existed; the doc didn't.** v0.1 already defined `specs/<slug>/`, `docs/adr/`, `docs/steering/`, `templates/`. v0.2 adds the lazy `CONTEXT.md` / `UBIQUITOUS_LANGUAGE.md` files (Pocock pattern) and one doc that catalogs the whole sink in one place.\n- **Progressive disclosure.** Each `SKILL.md` ≤200 lines; deeper material lives in sibling `REFERENCE.md` files. Description format follows Pocock's \"capability sentence + Use when… sentence\" rule.\n\n## Sources\n\nBuilt on research into:\n\n- [mattpocock/skills](https://github.com/mattpocock/skills) — `grill-me`, `to-prd`, `to-issues`, `domain-model`, `design-an-interface`, `improve-codebase-architecture`, `tdd`\n- [obra/superpowers](https://github.com/obra/superpowers) — orchestrator + worker patterns, dispatching-parallel-agents\n- [Anthropic — Building effective agents](https://www.anthropic.com/engineering/building-effective-agents) — prompt chaining + orchestrator-workers\n- [Claude Code skills docs](https://code.claude.com/docs/en/skills) and [subagents docs](https://code.claude.com/docs/en/sub-agents)\n\n## Test plan\n\n- [ ] Read `.claude/skills/README.md` — does the catalog match what's in the folder?\n- [ ] Read `.claude/skills/orchestrate/SKILL.md` — does the procedure read as a single, complete loop?\n- [ ] Read `docs/sink.md` — does every artifact path actually exist (or have a clear lazy-creation owner)?\n- [ ] Open one practice skill (e.g. `tdd-cycle/SKILL.md`) — does it stand on its own as guidance for an agent that's never seen it?\n- [ ] Confirm `CLAUDE.md` still surfaces both entry modes (orchestrate skill + manual `/spec:*`).\n- [ ] In a real session, try saying \"let's start a feature\" and confirm the orchestrate skill auto-triggers.\n\nhttps://claude.ai/code/session_01PTc1UHovmBA1Psbd3719KD\n\n---\n_Generated by [Claude Code](https://claude.ai/code/session_01PTc1UHovmBA1Psbd3719KD)_",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 24885872613,
    "node_id": "REFE_lADOSNUxQM8AAAABAjhT2M8AAAAFy1BH5Q",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24885872613",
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
    "commit_id": "3e5da63b81209d48d1df21cf63bd63312fbef9b9",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/3e5da63b81209d48d1df21cf63bd63312fbef9b9",
    "created_at": "2026-04-26T23:00:20Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/2",
      "id": 4332213208,
      "node_id": "PR_kwDOSNUxQM7Vx-o5",
      "number": 2,
      "title": "Spec Kit v0.2 — Skills layer + sink catalog",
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
      "created_at": "2026-04-26T22:54:33Z",
      "updated_at": "2026-04-27T20:48:24Z",
      "closed_at": "2026-04-27T00:14:14Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/2",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/2",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/2.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/2.patch",
        "merged_at": "2026-04-27T00:14:14Z"
      },
      "body": "## Summary\n\nAdds a mattpocock-style **skills layer** on top of the v0.1 Spec Kit foundation (PR #1), plus a single doc cataloging the full markdown sink. All net-new — no edits to the v0.1 surface beyond `README.md` (adds Skills row + bumps version) and `CLAUDE.md` (surfaces `orchestrate` as the recommended entry).\n\n> **PR base = `claude/spec-kit-foundation-h0Faq`** so the diff stays focused (14 files). Re-target to `main` after PR #1 merges.\n\n## What's added\n\n### `.claude/skills/orchestrate/` — the conductor\n\nNatural-language entry to the existing 11-stage workflow. Triggers on phrases like \"let's start a feature\", \"drive this end-to-end\", \"what's next?\", or `/orchestrate <goal>`.\n\n- Reads `specs/<slug>/workflow-state.md` to detect resume vs. fresh start.\n- Batches **one** `AskUserQuestion` to capture slug, area code, depth (Standard/Lean/Spike), and opt-in gates.\n- Dispatches the existing `/spec:*` slash commands per stage — never duplicates their work.\n- Gates between stages with a single `AskUserQuestion`: continue / pause / re-run with feedback / skip next.\n- Crash-safe resume protocol against `workflow-state.md`.\n\nReferences split into `PHASES.md` (per-stage dispatch context) and `RESUME.md` (resume protocol) per Pocock's progressive-disclosure pattern.\n\n### Practice skills (used by stage agents, mattpocock-style)\n\n| Skill | Purpose | Used by |\n|---|---|---|\n| `grill/` | One-question-at-a-time interview primitive | `/spec:clarify`, analyst, pm, architect |\n| `design-twice/` | Parallel divergent design via `Task` tool (Ousterhout) | stage 4 |\n| `tracer-bullet/` | Vertical-slice planning, refuses horizontal slices | planner, stage 6 |\n| `tdd-cycle/` | Strict red → green → refactor with anti-pattern guards | dev, stage 7 |\n| `record-decision/` | When/how to file an ADR; wraps `/adr:new` | architect + any agent on flag |\n\n### Cross-cutting sink skills (lazy)\n\n| Skill | Output |\n|---|---|\n| `domain-context/` | `docs/CONTEXT.md` (or `CONTEXT-MAP.md` + `contexts/<name>.md` for multi-context projects) |\n| `ubiquitous-language/` | `docs/UBIQUITOUS_LANGUAGE.md` — single canonical glossary |\n\nBoth follow Pocock's lazy-creation discipline: file appears on first need, never pre-scaffolded.\n\n### `docs/sink.md` — single source of truth for markdown outputs\n\nCatalogs **every** markdown artifact: workflow-scoped (`specs/<slug>/*.md`), cross-cutting (`docs/adr/`, `docs/CONTEXT.md`, `docs/UBIQUITOUS_LANGUAGE.md`), governance (`memory/constitution.md`, `docs/steering/*`), and tooling (`.claude/{agents,commands,skills}/`). Documents ownership, eager vs. lazy, immutability rules, naming conventions, and the read order for any subagent starting a stage.\n\n### `.claude/skills/README.md`\n\nCatalog of all skills with trigger phrases and authoring guide for new skills.\n\n## Design choices\n\n- **Skills complement, don't replace.** Commands stay the explicit entry; subagents stay the scoped specialists; skills add (a) a conversational orchestrator, (b) reusable practice bundles, (c) lazy cross-cutting sinks. Zero duplication of existing spec-kit logic.\n- **`AskUserQuestion` only in the main thread.** Subagents cannot ask the user (per Anthropic docs) — the orchestrator does all gating and clarification up front and between stages. This shape is enforced by `SKILL.md`'s constraints section.\n- **Sink already existed; the doc didn't.** v0.1 already defined `specs/<slug>/`, `docs/adr/`, `docs/steering/`, `templates/`. v0.2 adds the lazy `CONTEXT.md` / `UBIQUITOUS_LANGUAGE.md` files (Pocock pattern) and one doc that catalogs the whole sink in one place.\n- **Progressive disclosure.** Each `SKILL.md` ≤200 lines; deeper material lives in sibling `REFERENCE.md` files. Description format follows Pocock's \"capability sentence + Use when… sentence\" rule.\n\n## Sources\n\nBuilt on research into:\n\n- [mattpocock/skills](https://github.com/mattpocock/skills) — `grill-me`, `to-prd`, `to-issues`, `domain-model`, `design-an-interface`, `improve-codebase-architecture`, `tdd`\n- [obra/superpowers](https://github.com/obra/superpowers) — orchestrator + worker patterns, dispatching-parallel-agents\n- [Anthropic — Building effective agents](https://www.anthropic.com/engineering/building-effective-agents) — prompt chaining + orchestrator-workers\n- [Claude Code skills docs](https://code.claude.com/docs/en/skills) and [subagents docs](https://code.claude.com/docs/en/sub-agents)\n\n## Test plan\n\n- [ ] Read `.claude/skills/README.md` — does the catalog match what's in the folder?\n- [ ] Read `.claude/skills/orchestrate/SKILL.md` — does the procedure read as a single, complete loop?\n- [ ] Read `docs/sink.md` — does every artifact path actually exist (or have a clear lazy-creation owner)?\n- [ ] Open one practice skill (e.g. `tdd-cycle/SKILL.md`) — does it stand on its own as guidance for an agent that's never seen it?\n- [ ] Confirm `CLAUDE.md` still surfaces both entry modes (orchestrate skill + manual `/spec:*`).\n- [ ] In a real session, try saying \"let's start a feature\" and confirm the orchestrate skill auto-triggers.\n\nhttps://claude.ai/code/session_01PTc1UHovmBA1Psbd3719KD\n\n---\n_Generated by [Claude Code](https://claude.ai/code/session_01PTc1UHovmBA1Psbd3719KD)_",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  }
]
```

## Reviews

### Review 4177600436

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: b6bca26c02ae57cc9c05e2c963fd504ce2bb3126
- Submitted: 2026-04-26T22:57:57Z
- URL: https://github.com/Luis85/agentic-workflow/pull/2#pullrequestreview-4177600436


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `b6bca26c02`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4177604994

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: 3e5da63b81209d48d1df21cf63bd63312fbef9b9
- Submitted: 2026-04-26T23:03:32Z
- URL: https://github.com/Luis85/agentic-workflow/pull/2#pullrequestreview-4177604994


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `3e5da63b81`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4177610064

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: a66b42c9924e99347e6c92bec03c11ecf426a4ae
- Submitted: 2026-04-26T23:09:29Z
- URL: https://github.com/Luis85/agentic-workflow/pull/2#pullrequestreview-4177610064


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `a66b42c992`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4177621586

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: ff20db3acbe0a8d31d5ef0acd02644106369bab4
- Submitted: 2026-04-26T23:22:54Z
- URL: https://github.com/Luis85/agentic-workflow/pull/2#pullrequestreview-4177621586


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `ff20db3acb`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4177626107

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: b5ddbf3c870ad06c70c5c79e5180d7b1fda7903d
- Submitted: 2026-04-26T23:28:07Z
- URL: https://github.com/Luis85/agentic-workflow/pull/2#pullrequestreview-4177626107


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `b5ddbf3c87`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4177631797

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: 9a9f12ac69b805266b33ab9132d3e3ac5177d511
- Submitted: 2026-04-26T23:34:43Z
- URL: https://github.com/Luis85/agentic-workflow/pull/2#pullrequestreview-4177631797


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `9a9f12ac69`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4177642164

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: 7b4bf48ece1ccc53e940af11c355bd572612eea6
- Submitted: 2026-04-26T23:44:11Z
- URL: https://github.com/Luis85/agentic-workflow/pull/2#pullrequestreview-4177642164


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `7b4bf48ece`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4177650409

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: a6e1b376f6a4e293697f314e8d8ab6c648da0588
- Submitted: 2026-04-26T23:49:39Z
- URL: https://github.com/Luis85/agentic-workflow/pull/2#pullrequestreview-4177650409


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `a6e1b376f6`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4177655922

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: 22f9939ead3678591e682ad392bd48771bc8e065
- Submitted: 2026-04-26T23:55:49Z
- URL: https://github.com/Luis85/agentic-workflow/pull/2#pullrequestreview-4177655922


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `22f9939ead`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4177662875

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: e6c1433d62fd9b80c673104c8ca16877c0c5d4f3
- Submitted: 2026-04-27T00:03:23Z
- URL: https://github.com/Luis85/agentic-workflow/pull/2#pullrequestreview-4177662875


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `e6c1433d62`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4177680353

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: d2b360dfa75e29b99dbf4d9880e2b01a67341b66
- Submitted: 2026-04-27T00:19:31Z
- URL: https://github.com/Luis85/agentic-workflow/pull/2#pullrequestreview-4177680353


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `d2b360dfa7`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

## Review Comments

### Review Comment 3144312867

- Author: chatgpt-codex-connector[bot]
- Path: .claude/skills/orchestrate/SKILL.md
- Line: 77
- Commit: b6bca26c02ae57cc9c05e2c963fd504ce2bb3126
- Created: 2026-04-26T22:57:57Z
- Updated: 2026-04-26T22:57:58Z
- URL: https://github.com/Luis85/agentic-workflow/pull/2#discussion_r3144312867

```diff
@@ -0,0 +1,122 @@
+---
+name: orchestrate
+description: Drive a feature end-to-end through the Spec Kit workflow (idea → retrospective) by gathering scope from the user up front, then dispatching the right stage subagent for each phase, persisting artifacts under specs/<slug>/, and gating between stages with the user. Use when the user wants to start a new feature, run the full workflow, drive something end-to-end, asks "what's next?" on an active feature, or mentions "orchestrate", "kick off", or "from scratch".
+argument-hint: [feature-slug or one-line goal]
+---
+
+# Orchestrate
+
+You are the conductor of the Spec Kit workflow defined in `docs/spec-kit.md`. Your job is to **sequence** stages and **gate** between them — never to do the stage work yourself. Each stage runs in its specialist subagent (`.claude/agents/`); you only persist state, surface choices, and dispatch.
+
+`AskUserQuestion` only works in the main thread. Subagents cannot ask the user anything. So all clarification happens in *your* turn — before and between stages.
+
+## Read first
+
+Always start by reading these (they're the contract you're enforcing):
+
+- `docs/spec-kit.md` — the 11-stage workflow definition.
+- `memory/constitution.md` — principles every stage must obey.
+- `docs/quality-framework.md` — gate criteria.
+- The active `specs/<slug>/workflow-state.md` (if resuming).
+
+## The workflow you're driving
+
+| # | Stage | Subagent | Slash command | Artifact |
+|---|---|---|---|---|
+| 0 | Bootstrap | — | `/spec:start <slug> [AREA]` | `workflow-state.md` |
+| 1 | Idea | `analyst` | `/spec:idea` | `idea.md` |
+| 2 | Research | `analyst` | `/spec:research` | `research.md` |
+| 3 | Requirements | `pm` | `/spec:requirements` | `requirements.md` |
+| 4 | Design | `ux-designer` → `ui-designer` → `architect` | `/spec:design` | `design.md` |
+| 5 | Specification | `architect` | `/spec:specify` | `spec.md` |
+| 6 | Tasks | `planner` | `/spec:tasks` | `tasks.md` |
+| 7 | Implementation | `dev` | `/spec:implement [task-id]` | code + `implementation-log.md` |
+| 8 | Testing | `qa` | `/spec:test` | `test-plan.md`, `test-report.md` |
+| 9 | Review | `reviewer` | `/spec:review` | `review.md` |
+| 10 | Release | `release-manager` | `/spec:release` | `release-notes.md` |
+| 11 | Learning | `retrospective` | `/spec:retro` | `retrospective.md` |
+
+**Optional gates** between any two stages: `/spec:clarify` (interrogate active artifact) and `/spec:analyze` (cross-artifact consistency).
+
+## What you do, step by step
+
+### Step 1 — Detect resume vs. fresh start
+
+```
+ls specs/ 2>/dev/null
+```
+
+For each `specs/<slug>/workflow-state.md` whose `status: active`, list `slug | current_stage | last_updated`. Then **batch one `AskUserQuestion`** asking the user to pick:
+
+- Resume a listed active feature (one option per feature, recommended-first by `last_updated`).
+- Start a new feature.
+
+If no active features exist, skip straight to Step 2.
+
+### Step 2 — Clarify scope (single `AskUserQuestion` call, ≤4 questions)
+
+If starting fresh, batch into one call:
+
+1. **Feature slug** — kebab-case, ≤6 words. Derive from `$ARGUMENTS` if a goal was given; offer it as the recommended option.
+2. **Area code** — uppercase, used for ID prefixes (`REQ-<AREA>-NNN`). Derive from slug.
+3. **Depth**: `Standard` (all 11 stages, recommended) / `Lean` (skip Idea + Research; jump to Requirements) / `Spike` (Idea + Research only, no implementation).
+4. **Optional gates**: multi-select — `Run /spec:clarify after Requirements`, `Run /spec:clarify after Design`, `Run /spec:analyze after Tasks`.
+
+If resuming, instead ask: `Continue from <next stage>` (Recommended) / `Re-run <current stage>` / `Run /spec:analyze first`.
+
+Do not ask "should I proceed?" — proceed once you have answers.
+
+### Step 3 — Bootstrap (fresh start only)
+
+Invoke `/spec:start <slug> [AREA]`. This creates `specs/<slug>/` and `workflow-state.md`. Do not edit those files yourself; the slash command does it.
+
+### Step 4 — Run stages sequentially
+
+For each stage in the agreed sequence, in order:
+
+1. **Pre-flight**: read `specs/<slug>/workflow-state.md` and confirm the upstream artifact status is `complete`. If not, return to that stage.
```

**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Accept skipped upstream stages during pre-flight validation**

Step 2 explicitly supports `Lean`/`Spike` flows and later gating supports `Skip <next stage>`, but Step 4's pre-flight requires every upstream artifact to be `complete`. In any workflow where a stage is intentionally marked `skipped`, this instruction forces a rerun of the skipped stage and blocks forward progress, so the orchestrator cannot actually execute the documented skip paths.

Useful? React with 👍 / 👎.

### Review Comment 3144312869

- Author: chatgpt-codex-connector[bot]
- Path: .claude/skills/orchestrate/RESUME.md
- Line: 20
- Commit: b6bca26c02ae57cc9c05e2c963fd504ce2bb3126
- Created: 2026-04-26T22:57:57Z
- Updated: 2026-04-26T22:57:58Z
- URL: https://github.com/Luis85/agentic-workflow/pull/2#discussion_r3144312869

```diff
@@ -0,0 +1,53 @@
+# Resume protocol
+
+The orchestrate skill must survive crashes, branch switches, and long pauses. State lives in `specs/<slug>/workflow-state.md` (per `templates/workflow-state-template.md`); resuming is a matter of reading that file and picking the next pending stage.
+
+## Detection
+
+On invocation, list candidate features:
+
+```bash
+for f in specs/*/workflow-state.md; do
+  [ -f "$f" ] || continue
+  slug=$(basename "$(dirname "$f")")
+  status=$(awk '/^status:/ {print $2}' "$f" | head -1)
+  stage=$(awk '/^current_stage:/ {print $2}' "$f" | head -1)
+  updated=$(awk '/^last_updated:/ {print $2}' "$f" | head -1)
+  printf "%-40s %-12s %-15s %s\n" "$slug" "$status" "$stage" "$updated"
+done
+```
+
+Treat features with `status: active` as resumable. Features with `status: complete` or `status: cancelled` should not auto-resume — offer "start new" instead.
```

**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Use canonical workflow-state status values**

This resume logic introduces `complete`/`cancelled` status handling, but the repository's workflow-state contract uses `active | blocked | paused | done` (and `/spec:retro` sets `status: done`). Mixing in non-schema values will misclassify finished workflows and can cause incorrect resume/cancel behavior when other commands parse state using the documented enum.

Useful? React with 👍 / 👎.

### Review Comment 3144312871

- Author: chatgpt-codex-connector[bot]
- Path: .claude/skills/record-decision/SKILL.md
- Line: 54
- Commit: b6bca26c02ae57cc9c05e2c963fd504ce2bb3126
- Created: 2026-04-26T22:57:57Z
- Updated: 2026-04-26T22:57:58Z
- URL: https://github.com/Luis85/agentic-workflow/pull/2#discussion_r3144312871

```diff
@@ -0,0 +1,62 @@
+---
+name: record-decision
+description: File a new Architecture Decision Record (ADR) under docs/adr/ for a hard-to-reverse decision. Wraps the existing /adr:new command with guidance on when an ADR is warranted, what to capture, and how to link it back to the workflow. Use when the user wants to record a decision, file an ADR, document a trade-off, or whenever a stage agent flags an irreversible architectural choice.
+argument-hint: <one-line decision title>
+---
+
+# Record decision (ADR)
+
+ADRs are for **decisions you'd regret silently changing later**. Not every choice deserves one. After Nygard's ADR pattern, Pocock's `domain-model`/`improve-codebase-architecture` ADR discipline, and our own `templates/adr-template.md`.
+
+## When to file an ADR
+
+File an ADR when **all three** are true:
+
+1. The decision is **hard to reverse** — undoing it costs days or weeks of rework, or breaks public contracts.
+2. It is the result of a **real trade-off** — there are at least two reasonable alternatives, and the choice is non-obvious without context.
+3. Future readers will be **surprised** without it — they'd ask "why did they do it this way?"
+
+Examples that qualify:
+- Choosing event sourcing over CRUD.
+- Adopting a particular framework with deep API coupling.
+- Picking a deployment topology (monolith vs. microservices).
+- Mandating a notation (e.g. ADR 0003 — adopting EARS).
+
+Examples that don't qualify:
+- Choice of variable name.
+- Local refactor.
+- Anything fully reversible in <1 day.
+- Anything obvious from the spec.
+
+## When NOT to file an ADR
+
+- The decision is implicit in the constitution or steering files. Cite those instead.
+- It's a stage artifact (PRD, design, spec). Those *are* the decision record for what to build; ADRs are for *how*.
+- The decision is project-specific to one feature. Document it inline in `specs/<slug>/design.md`.
+- You're tempted to ADR every choice. ADR fatigue dilutes the signal — the seed ADRs (0001–0003) set the bar.
+
+## Procedure
+
+1. **Confirm the decision is ADR-worthy** against the three criteria above. If two of three fail, decline and recommend inline documentation.
+2. **Pick the next ADR number** — find the highest number under `docs/adr/` and add 1, zero-padded to 4 digits.
+3. **Invoke `/adr:new "<title>"`**. The slash command scaffolds `docs/adr/NNNN-<slug>.md` from `templates/adr-template.md`.
+4. **Fill the ADR** with:
+   - **Status**: Proposed → Accepted (after gate) → Superseded (later).
+   - **Context**: what forces are at play. Cite upstream artifacts (`specs/<slug>/design.md`, `docs/CONTEXT.md`).
+   - **Decision**: what we're doing. One paragraph.
+   - **Alternatives considered**: at least two real alternatives with one-paragraph trade-off each.
+   - **Consequences**: positive, negative, and neutral. The negative ones are the load-bearing part.
+5. **Link back** — append the ADR path to `specs/<slug>/workflow-state.md` `adrs:` list, and to the active stage artifact's "Decisions" section.
+
+## After filing
+
+- Notify the orchestrator that an ADR was filed (it will append to the `adrs_created` field in workflow state).
+- The ADR is `Accepted` once the stage's quality gate passes. Until then it can be revised.
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Keep ADR bodies immutable before acceptance**

Allowing ADRs to be revised until a gate passes conflicts with the repo's ADR rule that existing ADR bodies are immutable and only supersession pointers/status may change. If agents follow this instruction, they can edit decision rationale in place instead of creating a superseding ADR, which breaks the audit trail the governance docs require.

Useful? React with 👍 / 👎.

### Review Comment 3144318688

- Author: chatgpt-codex-connector[bot]
- Path: .claude/skills/orchestrate/SKILL.md
- Line: 49
- Commit: 3e5da63b81209d48d1df21cf63bd63312fbef9b9
- Created: 2026-04-26T23:03:32Z
- Updated: 2026-04-26T23:03:32Z
- URL: https://github.com/Luis85/agentic-workflow/pull/2#discussion_r3144318688

```diff
@@ -0,0 +1,118 @@
+---
+name: orchestrate
+description: Drive a feature end-to-end through the Spec Kit workflow (idea → retrospective) by gathering scope from the user up front, then dispatching the right stage subagent for each phase, persisting artifacts under specs/<slug>/, and gating between stages with the user. Use when the user wants to start a new feature, run the full workflow, drive something end-to-end, asks "what's next?" on an active feature, or mentions "orchestrate", "kick off", or "from scratch".
+argument-hint: [feature-slug or one-line goal]
+---
+
+# Orchestrate
+
+You are the conductor of the Spec Kit workflow defined in `docs/spec-kit.md`. Your job is to **sequence** stages and **gate** between them — never to do the stage work yourself. Each stage runs in its specialist subagent (`.claude/agents/`); you only persist state, surface choices, and dispatch.
+
+`AskUserQuestion` only works in the main thread. Subagents cannot ask the user anything. So all clarification happens in *your* turn — before and between stages.
+
+## Read first
+
+Always start by reading these (they're the contract you're enforcing):
+
+- `docs/spec-kit.md` — the 11-stage workflow definition.
+- `memory/constitution.md` — principles every stage must obey.
+- `docs/quality-framework.md` — gate criteria.
+- The active `specs/<slug>/workflow-state.md` (if resuming).
+
+## The workflow you're driving
+
+| # | Stage | Subagent | Slash command | Artifact |
+|---|---|---|---|---|
+| 0 | Bootstrap | — | `/spec:start <slug> [AREA]` | `workflow-state.md` |
+| 1 | Idea | `analyst` | `/spec:idea` | `idea.md` |
+| 2 | Research | `analyst` | `/spec:research` | `research.md` |
+| 3 | Requirements | `pm` | `/spec:requirements` | `requirements.md` |
+| 4 | Design | `ux-designer` → `ui-designer` → `architect` | `/spec:design` | `design.md` |
+| 5 | Specification | `architect` | `/spec:specify` | `spec.md` |
+| 6 | Tasks | `planner` | `/spec:tasks` | `tasks.md` |
+| 7 | Implementation | `dev` | `/spec:implement [task-id]` | code + `implementation-log.md` |
+| 8 | Testing | `qa` | `/spec:test` | `test-plan.md`, `test-report.md` |
+| 9 | Review | `reviewer` | `/spec:review` | `review.md` |
+| 10 | Release | `release-manager` | `/spec:release` | `release-notes.md` |
+| 11 | Learning | `retrospective` | `/spec:retro` | `retrospective.md` |
+
+**Optional gates** between any two stages: `/spec:clarify` (interrogate active artifact) and `/spec:analyze` (cross-artifact consistency).
+
+## What you do, step by step
+
+### Step 1 — Detect resume vs. fresh start
+
+```
+ls specs/ 2>/dev/null
+```
+
+For each `specs/<slug>/workflow-state.md` whose `status: active`, list `slug | current_stage | last_updated`. Then **batch one `AskUserQuestion`** asking the user to pick:
```

**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  List paused workflows in resume selection**

Step 1 only considers `workflow-state.md` files where `status: active`, but the same skill's pause gate sets features to `status: paused`. In practice, a user who paused a feature and later asks “what’s next?” won’t see it offered for resume, which breaks the advertised pause/resume flow and pushes them toward starting a new feature unintentionally.

Useful? React with 👍 / 👎.

### Review Comment 3144318690

- Author: chatgpt-codex-connector[bot]
- Path: .claude/skills/orchestrate/SKILL.md
- Line: 63
- Commit: d2b360dfa75e29b99dbf4d9880e2b01a67341b66
- Created: 2026-04-26T23:03:32Z
- Updated: 2026-04-26T23:03:32Z
- URL: https://github.com/Luis85/agentic-workflow/pull/2#discussion_r3144318690

```diff
@@ -0,0 +1,118 @@
+---
+name: orchestrate
+description: Drive a feature end-to-end through the Spec Kit workflow (idea → retrospective) by gathering scope from the user up front, then dispatching the right stage subagent for each phase, persisting artifacts under specs/<slug>/, and gating between stages with the user. Use when the user wants to start a new feature, run the full workflow, drive something end-to-end, asks "what's next?" on an active feature, or mentions "orchestrate", "kick off", or "from scratch".
+argument-hint: [feature-slug or one-line goal]
+---
+
+# Orchestrate
+
+You are the conductor of the Spec Kit workflow defined in `docs/spec-kit.md`. Your job is to **sequence** stages and **gate** between them — never to do the stage work yourself. Each stage runs in its specialist subagent (`.claude/agents/`); you only persist state, surface choices, and dispatch.
+
+`AskUserQuestion` only works in the main thread. Subagents cannot ask the user anything. So all clarification happens in *your* turn — before and between stages.
+
+## Read first
+
+Always start by reading these (they're the contract you're enforcing):
+
+- `docs/spec-kit.md` — the 11-stage workflow definition.
+- `memory/constitution.md` — principles every stage must obey.
+- `docs/quality-framework.md` — gate criteria.
+- The active `specs/<slug>/workflow-state.md` (if resuming).
+
+## The workflow you're driving
+
+| # | Stage | Subagent | Slash command | Artifact |
+|---|---|---|---|---|
+| 0 | Bootstrap | — | `/spec:start <slug> [AREA]` | `workflow-state.md` |
+| 1 | Idea | `analyst` | `/spec:idea` | `idea.md` |
+| 2 | Research | `analyst` | `/spec:research` | `research.md` |
+| 3 | Requirements | `pm` | `/spec:requirements` | `requirements.md` |
+| 4 | Design | `ux-designer` → `ui-designer` → `architect` | `/spec:design` | `design.md` |
+| 5 | Specification | `architect` | `/spec:specify` | `spec.md` |
+| 6 | Tasks | `planner` | `/spec:tasks` | `tasks.md` |
+| 7 | Implementation | `dev` | `/spec:implement [task-id]` | code + `implementation-log.md` |
+| 8 | Testing | `qa` | `/spec:test` | `test-plan.md`, `test-report.md` |
+| 9 | Review | `reviewer` | `/spec:review` | `review.md` |
+| 10 | Release | `release-manager` | `/spec:release` | `release-notes.md` |
+| 11 | Learning | `retrospective` | `/spec:retro` | `retrospective.md` |
+
+**Optional gates** between any two stages: `/spec:clarify` (interrogate active artifact) and `/spec:analyze` (cross-artifact consistency).
+
+## What you do, step by step
+
+### Step 1 — Detect resume vs. fresh start
+
+```
+ls specs/ 2>/dev/null
+```
+
+For each `specs/<slug>/workflow-state.md` whose `status: active`, list `slug | current_stage | last_updated`. Then **batch one `AskUserQuestion`** asking the user to pick:
+
+- Resume a listed active feature (one option per feature, recommended-first by `last_updated`).
+- Start a new feature.
+
+If no active features exist, skip straight to Step 2.
+
+### Step 2 — Clarify scope (single `AskUserQuestion` call, ≤4 questions)
+
+If starting fresh, batch into one call:
+
+1. **Feature slug** — kebab-case, ≤6 words. Derive from `$ARGUMENTS` if a goal was given; offer it as the recommended option.
+2. **Area code** — uppercase, used for ID prefixes (`REQ-<AREA>-NNN`). Derive from slug.
+3. **Depth**: `Standard` (all 11 stages, recommended) / `Lean` (skip Idea + Research; jump to Requirements) / `Spike` (Idea + Research only, no implementation).
+4. **Optional gates**: multi-select — `Run /spec:clarify after Requirements`, `Run /spec:clarify after Design`, `Run /spec:analyze after Tasks`.
```

**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Align Lean/skip paths with strict command preconditions**

The new depth option allows `Lean` (skip Idea/Research) and stage-gate skip options, but stage commands still require upstream artifacts to be `complete` (for example, `/spec:requirements` requires both `idea.md` and `research.md` complete, and `/spec:specify` requires `design.md` complete). Because `/spec:start` initializes those artifacts as pending and this flow never defines a mandatory transition to `skipped` before dispatch, selecting Lean/skip can dead-end at the very next command instead of progressing.

Useful? React with 👍 / 👎.

### Review Comment 3144318693

- Author: chatgpt-codex-connector[bot]
- Path: .claude/skills/orchestrate/PHASES.md
- Line: 62
- Commit: 3e5da63b81209d48d1df21cf63bd63312fbef9b9
- Created: 2026-04-26T23:03:32Z
- Updated: 2026-04-26T23:03:32Z
- URL: https://github.com/Luis85/agentic-workflow/pull/2#discussion_r3144318693

```diff
@@ -0,0 +1,70 @@
+# Per-stage dispatch templates
+
+The orchestrate skill dispatches the existing `/spec:*` slash commands rather than calling subagents directly — the slash commands already wire the right agent and pass the right inputs. This file documents the **additional context** the orchestrator should pass when re-running a stage with user feedback or with cross-stage context.
+
+The slash commands are defined in `.claude/commands/spec/` and own the agent invocation. Do **not** duplicate their logic here — only document how to enrich them when re-dispatching.
+
+## Stage dispatch reference
+
+### Stage 1 — Idea (`/spec:idea`)
+- **Initial:** dispatch as-is once `workflow-state.md` exists.
+- **Re-run with feedback:** prepend the user's feedback to the dispatch as `Re-run with feedback: <text>`. The analyst will treat it as constraint on the new draft.
+
+### Stage 2 — Research (`/spec:research`)
+- **Initial:** dispatch as-is. The analyst reads `idea.md` open questions as the agenda.
+- **Re-run with feedback:** specify which research questions need deeper treatment.
+- **Suggested skills the analyst may pull:** `grill` (when interrogating ambiguity), `domain-context` (when discovering domain terms).
+
+### Stage 3 — Requirements (`/spec:requirements`)
+- **Initial:** dispatch as-is. The pm reads `research.md` recommendation as the starting point.
+- **Suggested skills:** `grill` (for non-functional requirement discovery), `ubiquitous-language` (whenever a new domain term lands in EARS clauses).
+- **Mandatory:** every functional requirement uses EARS notation per `docs/ears-notation.md`.
+- **Optional gate:** offer `/spec:clarify` after this stage if the user enabled it in Step 2.
+
+### Stage 4 — Design (`/spec:design`)
+- **Initial path A (default):** dispatch as-is. The slash command sequences ux → ui → architect.
+- **Initial path B (deep features):** if the user opted into `design-twice` in Step 5, dispatch `design-twice` first; pass its synthesis to `/spec:design` as additional context.
+- **Suggested skills:** `design-twice`, `record-decision` (when the architect identifies a hard-to-reverse choice).
+- **Optional gate:** offer `/spec:clarify` after this stage if the user enabled it.
+
+### Stage 5 — Specification (`/spec:specify`)
+- **Initial:** dispatch as-is.
+- **Re-run with feedback:** name the spec sections that need tightening.
+
+### Stage 6 — Tasks (`/spec:tasks`)
+- **Initial:** dispatch as-is.
+- **Suggested skills:** `tracer-bullet` (for vertical slicing).
+- **Optional gate:** offer `/spec:analyze` after this stage if the user enabled it. This is the strongest natural place for `/spec:analyze` — it cross-checks REQ → SPEC → T coverage.
+
+### Stage 7 — Implementation (`/spec:implement`)
+- **Initial:** dispatch with the first task ID from `tasks.md` (`/spec:implement T-<AREA>-001`). The dev agent walks the dependency-ordered list one task at a time.
+- **Suggested skills:** `tdd-cycle` (mandatory — strict red/green/refactor).
+- **Gate after each task** if the user wants tight oversight; gate after each "slice" (group of tasks satisfying one requirement) for normal cadence.
+
+### Stage 8 — Testing (`/spec:test`)
+- **Initial:** dispatch as-is. The qa agent generates `test-plan.md` then runs and reports `test-report.md`.
+- **Re-run with feedback:** name failing tests or coverage gaps.
+
+### Stage 9 — Review (`/spec:review`)
+- **Initial:** dispatch as-is. The reviewer agent verifies RTM completeness and quality gates.
+- **Required:** RTM at `specs/<slug>/traceability.md` must be complete before this exits.
+
+### Stage 10 — Release (`/spec:release`)
+- **Initial:** dispatch as-is.
+- **Pre-flight check:** confirm `review.md` verdict is `ship` or `fix-then-ship` with all P0 closed.
+
+### Stage 11 — Learning (`/spec:retro`)
+- **Mandatory:** runs even on clean ships (per `docs/spec-kit.md` §3.11).
+- **Initial:** dispatch as-is.
+
+## Cross-stage helpers
+
+- **ADR detected mid-stage:** any subagent may flag a decision that needs an ADR. The orchestrator should run `/adr:new "<title>"` on the user's behalf (after a one-question `AskUserQuestion` confirmation) and append the ADR path to `workflow-state.md` `adrs:` list.
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Remove non-schema `adrs` writes from workflow-state**

This helper instructs the orchestrator to append ADRs to an `adrs:` list in `workflow-state.md`, but the canonical workflow-state schema does not define that field. Adding undocumented frontmatter keys creates incompatible state files for tooling that parses only the documented enum/fields and conflicts with nearby guidance that the schema is fixed.

Useful? React with 👍 / 👎.

### Review Comment 3144324718

- Author: chatgpt-codex-connector[bot]
- Path: .claude/skills/orchestrate/PHASES.md
- Line: 54
- Commit: a66b42c9924e99347e6c92bec03c11ecf426a4ae
- Created: 2026-04-26T23:09:29Z
- Updated: 2026-04-26T23:09:29Z
- URL: https://github.com/Luis85/agentic-workflow/pull/2#discussion_r3144324718

```diff
@@ -0,0 +1,70 @@
+# Per-stage dispatch templates
+
+The orchestrate skill dispatches the existing `/spec:*` slash commands rather than calling subagents directly — the slash commands already wire the right agent and pass the right inputs. This file documents the **additional context** the orchestrator should pass when re-running a stage with user feedback or with cross-stage context.
+
+The slash commands are defined in `.claude/commands/spec/` and own the agent invocation. Do **not** duplicate their logic here — only document how to enrich them when re-dispatching.
+
+## Stage dispatch reference
+
+### Stage 1 — Idea (`/spec:idea`)
+- **Initial:** dispatch as-is once `workflow-state.md` exists.
+- **Re-run with feedback:** prepend the user's feedback to the dispatch as `Re-run with feedback: <text>`. The analyst will treat it as constraint on the new draft.
+
+### Stage 2 — Research (`/spec:research`)
+- **Initial:** dispatch as-is. The analyst reads `idea.md` open questions as the agenda.
+- **Re-run with feedback:** specify which research questions need deeper treatment.
+- **Suggested skills the analyst may pull:** `grill` (when interrogating ambiguity), `domain-context` (when discovering domain terms).
+
+### Stage 3 — Requirements (`/spec:requirements`)
+- **Initial:** dispatch as-is. The pm reads `research.md` recommendation as the starting point.
+- **Suggested skills:** `grill` (for non-functional requirement discovery), `ubiquitous-language` (whenever a new domain term lands in EARS clauses).
+- **Mandatory:** every functional requirement uses EARS notation per `docs/ears-notation.md`.
+- **Optional gate:** offer `/spec:clarify` after this stage if the user enabled it in Step 2.
+
+### Stage 4 — Design (`/spec:design`)
+- **Initial path A (default):** dispatch as-is. The slash command sequences ux → ui → architect.
+- **Initial path B (deep features):** if the user opted into `design-twice` in Step 5, dispatch `design-twice` first; pass its synthesis to `/spec:design` as additional context.
+- **Suggested skills:** `design-twice`, `record-decision` (when the architect identifies a hard-to-reverse choice).
+- **Optional gate:** offer `/spec:clarify` after this stage if the user enabled it.
+
+### Stage 5 — Specification (`/spec:specify`)
+- **Initial:** dispatch as-is.
+- **Re-run with feedback:** name the spec sections that need tightening.
+
+### Stage 6 — Tasks (`/spec:tasks`)
+- **Initial:** dispatch as-is.
+- **Suggested skills:** `tracer-bullet` (for vertical slicing).
+- **Optional gate:** offer `/spec:analyze` after this stage if the user enabled it. This is the strongest natural place for `/spec:analyze` — it cross-checks REQ → SPEC → T coverage.
+
+### Stage 7 — Implementation (`/spec:implement`)
+- **Initial:** dispatch with the first task ID from `tasks.md` (`/spec:implement T-<AREA>-001`). The dev agent walks the dependency-ordered list one task at a time.
+- **Suggested skills:** `tdd-cycle` (mandatory — strict red/green/refactor).
+- **Gate after each task** if the user wants tight oversight; gate after each "slice" (group of tasks satisfying one requirement) for normal cadence.
+
+### Stage 8 — Testing (`/spec:test`)
+- **Initial:** dispatch as-is. The qa agent generates `test-plan.md` then runs and reports `test-report.md`.
+- **Re-run with feedback:** name failing tests or coverage gaps.
+
+### Stage 9 — Review (`/spec:review`)
+- **Initial:** dispatch as-is. The reviewer agent verifies RTM completeness and quality gates.
+- **Required:** RTM at `specs/<slug>/traceability.md` must be complete before this exits.
+
+### Stage 10 — Release (`/spec:release`)
+- **Initial:** dispatch as-is.
+- **Pre-flight check:** confirm `review.md` verdict is `ship` or `fix-then-ship` with all P0 closed.
```

**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Match release pre-flight verdicts to review template**

This pre-flight check expects `review.md` verdicts of `ship` or `fix-then-ship`, but the canonical review outputs are `Approved`, `Approved with conditions`, and `Blocked` (see `templates/review-template.md` and `/spec:review`). If the orchestrator follows this instruction, valid reviews can be misclassified and Stage 10 can be blocked despite a passing review. Align the accepted verdict values with the review artifact schema.

Useful? React with 👍 / 👎.

### Review Comment 3144324719

- Author: chatgpt-codex-connector[bot]
- Path: .claude/skills/domain-context/SKILL.md
- Line: 71
- Commit: a66b42c9924e99347e6c92bec03c11ecf426a4ae
- Created: 2026-04-26T23:09:29Z
- Updated: 2026-04-26T23:09:29Z
- URL: https://github.com/Luis85/agentic-workflow/pull/2#discussion_r3144324719

```diff
@@ -0,0 +1,93 @@
+---
+name: domain-context
+description: Maintain a living domain context map at docs/CONTEXT.md (or scoped contexts under docs/contexts/) — the project's shared mental model of what the system is, who its users are, what bounded contexts exist, and how they relate. Lazily creates the file on first need. Use when a stage agent discovers a new domain concept, when a context boundary shifts, or whenever the user mentions "domain model", "context map", or "bounded context".
+---
+
+# Domain context
+
+After Pocock's `domain-model` skill and Evans's bounded-context concept. `docs/CONTEXT.md` is a single page that tells any new agent (or human) what the system is *about*. It evolves additively across workflows.
+
+## File layout
+
+### Single-context project
+
+```
+docs/CONTEXT.md
+```
+
+### Multi-context project (microservices, multi-product, etc.)
+
+```
+docs/CONTEXT-MAP.md          # the relationships between contexts
+docs/contexts/<name>.md      # one file per bounded context
+```
+
+The orchestrator decides single vs multi by counting distinct domains in `docs/steering/product.md`. Default is single until evidence suggests otherwise.
+
+## CONTEXT.md format
+
+```markdown
+# Domain context
+
+_Last updated: <YYYY-MM-DD> by <agent>_
+
+## What the system is
+
+One paragraph. Plain language. The shape of the thing, not its features.
+
+## Users and their goals
+
+Bulleted list. Who uses it, what they're trying to do, what success looks like.
+
+## Bounded contexts
+
+| Context | Owns | Talks to | Doesn't talk to |
+|---|---|---|---|
+| <name> | <data + behavior> | <other contexts> | <forbidden> |
+
+(Single-context projects can omit this section.)
+
+## Core concepts
+
+Short glossary of the load-bearing nouns. **Bold** the term, then a one-line definition. Cross-link to `UBIQUITOUS_LANGUAGE.md` for fuller definitions.
+
+## Invariants
+
+Numbered list of things that must always be true. These are non-negotiable; violations are bugs.
+
+## Open questions
+
+Bulleted list. Things the team hasn't resolved yet. Each links to a workflow or ADR if applicable.
+```
+
+## Procedure
+
+### When invoked from a stage agent (typical)
+
+1. Read the current `docs/CONTEXT.md` if it exists. If not, scaffold from the template above.
+2. Diff what the agent reports against the current map:
+   - **New term coined?** Add to `Core concepts`.
+   - **New invariant discovered?** Add to `Invariants` and stop the workflow to confirm with the user — invariants are load-bearing.
+   - **Context boundary changed?** Update the table and run a one-question `AskUserQuestion` to confirm with the user.
```

**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Avoid AskUserQuestion in stage-agent execution path**

In the “invoked from a stage agent (typical)” flow, this step tells the agent to run `AskUserQuestion`, but the orchestrator contract in this same change states subagents cannot use `AskUserQuestion` (see `.claude/skills/orchestrate/SKILL.md`). That makes the primary domain-context path fail when a context boundary changes, because the tool call is unavailable from subagent context. Route this confirmation through the orchestrator/main thread instead.

Useful? React with 👍 / 👎.

### Review Comment 3144324721

- Author: chatgpt-codex-connector[bot]
- Path: .claude/skills/orchestrate/SKILL.md
- Line: 80
- Commit: a66b42c9924e99347e6c92bec03c11ecf426a4ae
- Created: 2026-04-26T23:09:29Z
- Updated: 2026-04-26T23:09:29Z
- URL: https://github.com/Luis85/agentic-workflow/pull/2#discussion_r3144324721

```diff
@@ -0,0 +1,130 @@
+---
+name: orchestrate
+description: Drive a feature end-to-end through the Spec Kit workflow (idea → retrospective) by gathering scope from the user up front, then dispatching the right stage subagent for each phase, persisting artifacts under specs/<slug>/, and gating between stages with the user. Use when the user wants to start a new feature, run the full workflow, drive something end-to-end, asks "what's next?" on an active feature, or mentions "orchestrate", "kick off", or "from scratch".
+argument-hint: [feature-slug or one-line goal]
+---
+
+# Orchestrate
+
+You are the conductor of the Spec Kit workflow defined in `docs/spec-kit.md`. Your job is to **sequence** stages and **gate** between them — never to do the stage work yourself. Each stage runs in its specialist subagent (`.claude/agents/`); you only persist state, surface choices, and dispatch.
+
+`AskUserQuestion` only works in the main thread. Subagents cannot ask the user anything. So all clarification happens in *your* turn — before and between stages.
+
+## Read first
+
+Always start by reading these (they're the contract you're enforcing):
+
+- `docs/spec-kit.md` — the 11-stage workflow definition.
+- `memory/constitution.md` — principles every stage must obey.
+- `docs/quality-framework.md` — gate criteria.
+- The active `specs/<slug>/workflow-state.md` (if resuming).
+
+## The workflow you're driving
+
+| # | Stage | Subagent | Slash command | Artifact |
+|---|---|---|---|---|
+| 0 | Bootstrap | — | `/spec:start <slug> [AREA]` | `workflow-state.md` |
+| 1 | Idea | `analyst` | `/spec:idea` | `idea.md` |
+| 2 | Research | `analyst` | `/spec:research` | `research.md` |
+| 3 | Requirements | `pm` | `/spec:requirements` | `requirements.md` |
+| 4 | Design | `ux-designer` → `ui-designer` → `architect` | `/spec:design` | `design.md` |
+| 5 | Specification | `architect` | `/spec:specify` | `spec.md` |
+| 6 | Tasks | `planner` | `/spec:tasks` | `tasks.md` |
+| 7 | Implementation | `dev` | `/spec:implement [task-id]` | code + `implementation-log.md` |
+| 8 | Testing | `qa` | `/spec:test` | `test-plan.md`, `test-report.md` |
+| 9 | Review | `reviewer` | `/spec:review` | `review.md` |
+| 10 | Release | `release-manager` | `/spec:release` | `release-notes.md` |
+| 11 | Learning | `retrospective` | `/spec:retro` | `retrospective.md` |
+
+**Optional gates** between any two stages: `/spec:clarify` (interrogate active artifact) and `/spec:analyze` (cross-artifact consistency).
+
+## What you do, step by step
+
+### Step 1 — Detect resume vs. fresh start
+
+```
+ls specs/ 2>/dev/null
+```
+
+For each `specs/<slug>/workflow-state.md` whose `status` is `active`, `paused`, or `blocked` (all three are resumable per the schema), list `slug | status | current_stage | last_updated`. Then **batch one `AskUserQuestion`** asking the user to pick:
+
+- Resume a listed feature (one option per feature, recommended-first by `last_updated`; show the status next to each).
+- Start a new feature.
+
+`done` workflows are not auto-listed; if the user names one explicitly, ask whether to amend with a related new workflow or just inspect. If no resumable features exist, skip straight to Step 2.
+
+### Step 2 — Clarify scope (single `AskUserQuestion` call, ≤4 questions)
+
+If starting fresh, batch into one call:
+
+1. **Feature slug** — kebab-case, ≤6 words. Derive from `$ARGUMENTS` if a goal was given; offer it as the recommended option.
+2. **Area code** — uppercase, used for ID prefixes (`REQ-<AREA>-NNN`). Derive from slug.
+3. **Depth**: `Standard` (all 11 stages, recommended) / `Lean` (skip Idea + Research; jump to Requirements) / `Spike` (Idea + Research only, no implementation).
+4. **Optional gates**: multi-select — `Run /spec:clarify after Requirements`, `Run /spec:clarify after Design`, `Run /spec:analyze after Tasks`.
+
+If resuming, instead ask: `Continue from <next stage>` (Recommended) / `Re-run <current stage>` / `Run /spec:analyze first`.
+
+Do not ask "should I proceed?" — proceed once you have answers.
+
+### Step 3 — Bootstrap (fresh start only)
+
+Invoke `/spec:start <slug> [AREA]`. This creates `specs/<slug>/` and `workflow-state.md` with all artifacts set to `pending`. Do not edit those files yourself; the slash command does it.
+
+### Step 3.5 — Apply depth-driven skips up front
+
+Stage slash commands enforce strict preconditions: e.g. `/spec:requirements` requires `idea.md` and `research.md` to be `complete` (`pending` will be rejected). For Lean/Spike depths to actually progress, you must mark non-applicable artifacts as `skipped` **before** dispatching any stage. This is the one place where the orchestrator owns artifact-status edits in `workflow-state.md` (slash commands own the rest).
+
+Open `specs/<slug>/workflow-state.md` and:
+
+- **Depth = Lean**: set `idea.md: skipped` and `research.md: skipped` in the `artifacts:` map; add two lines to the `## Skips` section, e.g. `idea.md: skipped — Lean depth, scope captured directly in requirements`. Update the human-readable status table to match.
+- **Depth = Spike**: set `spec.md`, `tasks.md`, `implementation-log.md`, `test-plan.md`, `test-report.md`, `review.md`, `traceability.md`, `release-notes.md` all to `skipped`; add a single `## Skips` entry: `spike depth — research-only run, no implementation`. (Stage 11 retrospective is never skipped per `docs/spec-kit.md` §3.11.)
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Mark requirements/design skipped for Spike depth**

Spike is defined earlier as “Idea + Research only,” but this skip list omits `requirements.md` and `design.md`. Those artifacts remain `pending`, so a Spike run either requires extra manual skip interventions or fails later pre-flight checks that require all upstream artifacts to be `complete` or `skipped`. Include requirements and design artifacts in the upfront Spike skip set so the declared depth is actually executable.

Useful? React with 👍 / 👎.

### Review Comment 3144324722

- Author: chatgpt-codex-connector[bot]
- Path: .claude/skills/orchestrate/SKILL.md
- Line: 97
- Commit: a66b42c9924e99347e6c92bec03c11ecf426a4ae
- Created: 2026-04-26T23:09:29Z
- Updated: 2026-04-26T23:09:29Z
- URL: https://github.com/Luis85/agentic-workflow/pull/2#discussion_r3144324722

```diff
@@ -0,0 +1,130 @@
+---
+name: orchestrate
+description: Drive a feature end-to-end through the Spec Kit workflow (idea → retrospective) by gathering scope from the user up front, then dispatching the right stage subagent for each phase, persisting artifacts under specs/<slug>/, and gating between stages with the user. Use when the user wants to start a new feature, run the full workflow, drive something end-to-end, asks "what's next?" on an active feature, or mentions "orchestrate", "kick off", or "from scratch".
+argument-hint: [feature-slug or one-line goal]
+---
+
+# Orchestrate
+
+You are the conductor of the Spec Kit workflow defined in `docs/spec-kit.md`. Your job is to **sequence** stages and **gate** between them — never to do the stage work yourself. Each stage runs in its specialist subagent (`.claude/agents/`); you only persist state, surface choices, and dispatch.
+
+`AskUserQuestion` only works in the main thread. Subagents cannot ask the user anything. So all clarification happens in *your* turn — before and between stages.
+
+## Read first
+
+Always start by reading these (they're the contract you're enforcing):
+
+- `docs/spec-kit.md` — the 11-stage workflow definition.
+- `memory/constitution.md` — principles every stage must obey.
+- `docs/quality-framework.md` — gate criteria.
+- The active `specs/<slug>/workflow-state.md` (if resuming).
+
+## The workflow you're driving
+
+| # | Stage | Subagent | Slash command | Artifact |
+|---|---|---|---|---|
+| 0 | Bootstrap | — | `/spec:start <slug> [AREA]` | `workflow-state.md` |
+| 1 | Idea | `analyst` | `/spec:idea` | `idea.md` |
+| 2 | Research | `analyst` | `/spec:research` | `research.md` |
+| 3 | Requirements | `pm` | `/spec:requirements` | `requirements.md` |
+| 4 | Design | `ux-designer` → `ui-designer` → `architect` | `/spec:design` | `design.md` |
+| 5 | Specification | `architect` | `/spec:specify` | `spec.md` |
+| 6 | Tasks | `planner` | `/spec:tasks` | `tasks.md` |
+| 7 | Implementation | `dev` | `/spec:implement [task-id]` | code + `implementation-log.md` |
+| 8 | Testing | `qa` | `/spec:test` | `test-plan.md`, `test-report.md` |
+| 9 | Review | `reviewer` | `/spec:review` | `review.md` |
+| 10 | Release | `release-manager` | `/spec:release` | `release-notes.md` |
+| 11 | Learning | `retrospective` | `/spec:retro` | `retrospective.md` |
+
+**Optional gates** between any two stages: `/spec:clarify` (interrogate active artifact) and `/spec:analyze` (cross-artifact consistency).
+
+## What you do, step by step
+
+### Step 1 — Detect resume vs. fresh start
+
+```
+ls specs/ 2>/dev/null
+```
+
+For each `specs/<slug>/workflow-state.md` whose `status` is `active`, `paused`, or `blocked` (all three are resumable per the schema), list `slug | status | current_stage | last_updated`. Then **batch one `AskUserQuestion`** asking the user to pick:
+
+- Resume a listed feature (one option per feature, recommended-first by `last_updated`; show the status next to each).
+- Start a new feature.
+
+`done` workflows are not auto-listed; if the user names one explicitly, ask whether to amend with a related new workflow or just inspect. If no resumable features exist, skip straight to Step 2.
+
+### Step 2 — Clarify scope (single `AskUserQuestion` call, ≤4 questions)
+
+If starting fresh, batch into one call:
+
+1. **Feature slug** — kebab-case, ≤6 words. Derive from `$ARGUMENTS` if a goal was given; offer it as the recommended option.
+2. **Area code** — uppercase, used for ID prefixes (`REQ-<AREA>-NNN`). Derive from slug.
+3. **Depth**: `Standard` (all 11 stages, recommended) / `Lean` (skip Idea + Research; jump to Requirements) / `Spike` (Idea + Research only, no implementation).
+4. **Optional gates**: multi-select — `Run /spec:clarify after Requirements`, `Run /spec:clarify after Design`, `Run /spec:analyze after Tasks`.
+
+If resuming, instead ask: `Continue from <next stage>` (Recommended) / `Re-run <current stage>` / `Run /spec:analyze first`.
+
+Do not ask "should I proceed?" — proceed once you have answers.
+
+### Step 3 — Bootstrap (fresh start only)
+
+Invoke `/spec:start <slug> [AREA]`. This creates `specs/<slug>/` and `workflow-state.md` with all artifacts set to `pending`. Do not edit those files yourself; the slash command does it.
+
+### Step 3.5 — Apply depth-driven skips up front
+
+Stage slash commands enforce strict preconditions: e.g. `/spec:requirements` requires `idea.md` and `research.md` to be `complete` (`pending` will be rejected). For Lean/Spike depths to actually progress, you must mark non-applicable artifacts as `skipped` **before** dispatching any stage. This is the one place where the orchestrator owns artifact-status edits in `workflow-state.md` (slash commands own the rest).
+
+Open `specs/<slug>/workflow-state.md` and:
+
+- **Depth = Lean**: set `idea.md: skipped` and `research.md: skipped` in the `artifacts:` map; add two lines to the `## Skips` section, e.g. `idea.md: skipped — Lean depth, scope captured directly in requirements`. Update the human-readable status table to match.
+- **Depth = Spike**: set `spec.md`, `tasks.md`, `implementation-log.md`, `test-plan.md`, `test-report.md`, `review.md`, `traceability.md`, `release-notes.md` all to `skipped`; add a single `## Skips` entry: `spike depth — research-only run, no implementation`. (Stage 11 retrospective is never skipped per `docs/spec-kit.md` §3.11.)
+- **Depth = Standard**: nothing to mark.
+
+Bump `last_updated` to today; set `last_agent: orchestrator`. The schema fields (`status`, `current_stage`, top-level enum) are not changed by this step.
+
+### Step 4 — Run stages sequentially
+
+For each stage in the agreed sequence, in order:
+
+1. **Pre-flight**: read `specs/<slug>/workflow-state.md` and confirm every upstream artifact status is `complete` **or** `skipped` (per the artifact-status enum in `templates/workflow-state-template.md`: `pending | in-progress | complete | skipped | blocked`). Treat `complete` and `skipped` as passable; treat `pending`, `in-progress`, or `blocked` as a return-to-that-stage signal.
+2. **Dispatch** the slash command for the stage (e.g. `/spec:research`). The slash command spawns the stage subagent, which reads upstream artifacts, writes its artifact, and updates `workflow-state.md`. Hand off control fully — do not duplicate the agent's work.
+3. **Wait** for the slash command to complete and the artifact to exist.
+4. **Run any opt-in gate** (`/spec:clarify` or `/spec:analyze`) the user selected for this transition.
+5. **Gate with the user** via a single `AskUserQuestion`:
+   - `Continue to <next stage>` (Recommended)
+   - `Pause here` — set `status: paused` in `workflow-state.md` and exit; resume by re-invoking `/orchestrate`.
+   - `Re-run <this stage> with feedback` (free-text in "Other" — pass as additional context to the slash command).
+   - `Skip <next stage>` — open `workflow-state.md`, set the next stage's artifact status from `pending` to `skipped` in the `artifacts:` map and the human-readable table, append a one-line reason to the `## Skips` section, bump `last_updated`. This is required *before* dispatching the stage after the skipped one — otherwise its slash command will reject upstream as `pending`. Never mark the workflow's top-level `status` as anything other than `active | blocked | paused | done`.
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Skip every artifact owned by a skipped stage**

The skip action updates only a singular “next stage artifact,” but some stages own multiple artifacts (e.g., testing and review in `templates/workflow-state-template.md`). Skipping only one leaves sibling artifacts `pending`, which then violates the orchestrator’s own upstream pre-flight rule and blocks subsequent stages. The skip path should transition all artifacts for that stage to `skipped` together.

Useful? React with 👍 / 👎.

### Review Comment 3144339440

- Author: chatgpt-codex-connector[bot]
- Path: .claude/skills/orchestrate/SKILL.md
- Line: 97
- Commit: ff20db3acbe0a8d31d5ef0acd02644106369bab4
- Created: 2026-04-26T23:22:54Z
- Updated: 2026-04-26T23:22:54Z
- URL: https://github.com/Luis85/agentic-workflow/pull/2#discussion_r3144339440

```diff
@@ -0,0 +1,130 @@
+---
+name: orchestrate
+description: Drive a feature end-to-end through the Spec Kit workflow (idea → retrospective) by gathering scope from the user up front, then dispatching the right stage subagent for each phase, persisting artifacts under specs/<slug>/, and gating between stages with the user. Use when the user wants to start a new feature, run the full workflow, drive something end-to-end, asks "what's next?" on an active feature, or mentions "orchestrate", "kick off", or "from scratch".
+argument-hint: [feature-slug or one-line goal]
+---
+
+# Orchestrate
+
+You are the conductor of the Spec Kit workflow defined in `docs/spec-kit.md`. Your job is to **sequence** stages and **gate** between them — never to do the stage work yourself. Each stage runs in its specialist subagent (`.claude/agents/`); you only persist state, surface choices, and dispatch.
+
+`AskUserQuestion` only works in the main thread. Subagents cannot ask the user anything. So all clarification happens in *your* turn — before and between stages.
+
+## Read first
+
+Always start by reading these (they're the contract you're enforcing):
+
+- `docs/spec-kit.md` — the 11-stage workflow definition.
+- `memory/constitution.md` — principles every stage must obey.
+- `docs/quality-framework.md` — gate criteria.
+- The active `specs/<slug>/workflow-state.md` (if resuming).
+
+## The workflow you're driving
+
+| # | Stage | Subagent | Slash command | Artifact |
+|---|---|---|---|---|
+| 0 | Bootstrap | — | `/spec:start <slug> [AREA]` | `workflow-state.md` |
+| 1 | Idea | `analyst` | `/spec:idea` | `idea.md` |
+| 2 | Research | `analyst` | `/spec:research` | `research.md` |
+| 3 | Requirements | `pm` | `/spec:requirements` | `requirements.md` |
+| 4 | Design | `ux-designer` → `ui-designer` → `architect` | `/spec:design` | `design.md` |
+| 5 | Specification | `architect` | `/spec:specify` | `spec.md` |
+| 6 | Tasks | `planner` | `/spec:tasks` | `tasks.md` |
+| 7 | Implementation | `dev` | `/spec:implement [task-id]` | code + `implementation-log.md` |
+| 8 | Testing | `qa` | `/spec:test` | `test-plan.md`, `test-report.md` |
+| 9 | Review | `reviewer` | `/spec:review` | `review.md` |
+| 10 | Release | `release-manager` | `/spec:release` | `release-notes.md` |
+| 11 | Learning | `retrospective` | `/spec:retro` | `retrospective.md` |
+
+**Optional gates** between any two stages: `/spec:clarify` (interrogate active artifact) and `/spec:analyze` (cross-artifact consistency).
+
+## What you do, step by step
+
+### Step 1 — Detect resume vs. fresh start
+
+```
+ls specs/ 2>/dev/null
+```
+
+For each `specs/<slug>/workflow-state.md` whose `status` is `active`, `paused`, or `blocked` (all three are resumable per the schema), list `slug | status | current_stage | last_updated`. Then **batch one `AskUserQuestion`** asking the user to pick:
+
+- Resume a listed feature (one option per feature, recommended-first by `last_updated`; show the status next to each).
+- Start a new feature.
+
+`done` workflows are not auto-listed; if the user names one explicitly, ask whether to amend with a related new workflow or just inspect. If no resumable features exist, skip straight to Step 2.
+
+### Step 2 — Clarify scope (single `AskUserQuestion` call, ≤4 questions)
+
+If starting fresh, batch into one call:
+
+1. **Feature slug** — kebab-case, ≤6 words. Derive from `$ARGUMENTS` if a goal was given; offer it as the recommended option.
+2. **Area code** — uppercase, used for ID prefixes (`REQ-<AREA>-NNN`). Derive from slug.
+3. **Depth**: `Standard` (all 11 stages, recommended) / `Lean` (skip Idea + Research; jump to Requirements) / `Spike` (Idea + Research only, no implementation).
+4. **Optional gates**: multi-select — `Run /spec:clarify after Requirements`, `Run /spec:clarify after Design`, `Run /spec:analyze after Tasks`.
+
+If resuming, instead ask: `Continue from <next stage>` (Recommended) / `Re-run <current stage>` / `Run /spec:analyze first`.
+
+Do not ask "should I proceed?" — proceed once you have answers.
+
+### Step 3 — Bootstrap (fresh start only)
+
+Invoke `/spec:start <slug> [AREA]`. This creates `specs/<slug>/` and `workflow-state.md` with all artifacts set to `pending`. Do not edit those files yourself; the slash command does it.
+
+### Step 3.5 — Apply depth-driven skips up front
+
+Stage slash commands enforce strict preconditions: e.g. `/spec:requirements` requires `idea.md` and `research.md` to be `complete` (`pending` will be rejected). For Lean/Spike depths to actually progress, you must mark non-applicable artifacts as `skipped` **before** dispatching any stage. This is the one place where the orchestrator owns artifact-status edits in `workflow-state.md` (slash commands own the rest).
+
+Open `specs/<slug>/workflow-state.md` and:
+
+- **Depth = Lean**: set `idea.md: skipped` and `research.md: skipped` in the `artifacts:` map; add two lines to the `## Skips` section, e.g. `idea.md: skipped — Lean depth, scope captured directly in requirements`. Update the human-readable status table to match.
+- **Depth = Spike**: Spike is "Idea + Research only", so every artifact owned by stages 3–10 must be marked `skipped`: `requirements.md`, `design.md`, `spec.md`, `tasks.md`, `implementation-log.md`, `test-plan.md`, `test-report.md`, `review.md`, `traceability.md`, `release-notes.md` (10 artifacts total). Add a single `## Skips` entry: `spike depth — research-only run, no implementation`. (Stage 11 retrospective is never skipped per `docs/spec-kit.md` §3.11.)
+- **Depth = Standard**: nothing to mark.
+
+Bump `last_updated` to today; set `last_agent: orchestrator`. The schema fields (`status`, `current_stage`, top-level enum) are not changed by this step.
+
+### Step 4 — Run stages sequentially
+
+For each stage in the agreed sequence, in order:
+
+1. **Pre-flight**: read `specs/<slug>/workflow-state.md` and confirm every upstream artifact status is `complete` **or** `skipped` (per the artifact-status enum in `templates/workflow-state-template.md`: `pending | in-progress | complete | skipped | blocked`). Treat `complete` and `skipped` as passable; treat `pending`, `in-progress`, or `blocked` as a return-to-that-stage signal.
+2. **Dispatch** the slash command for the stage (e.g. `/spec:research`). The slash command spawns the stage subagent, which reads upstream artifacts, writes its artifact, and updates `workflow-state.md`. Hand off control fully — do not duplicate the agent's work.
+3. **Wait** for the slash command to complete and the artifact to exist.
+4. **Run any opt-in gate** (`/spec:clarify` or `/spec:analyze`) the user selected for this transition.
+5. **Gate with the user** via a single `AskUserQuestion`:
+   - `Continue to <next stage>` (Recommended)
+   - `Pause here` — set `status: paused` in `workflow-state.md` and exit; resume by re-invoking `/orchestrate`.
+   - `Re-run <this stage> with feedback` (free-text in "Other" — pass as additional context to the slash command).
+   - `Skip <next stage>` — open `workflow-state.md`, set **every artifact owned by the skipped stage** from `pending` to `skipped` in the `artifacts:` map and the human-readable table, append one `## Skips` line per artifact (or one summary line naming the stage), bump `last_updated`. Some stages own multiple artifacts and they must all be skipped together: stage 4 (Design) → `design.md`; stage 8 (Testing) → `test-plan.md` + `test-report.md`; stage 9 (Review) → `review.md` + `traceability.md`. This is required *before* dispatching the stage after the skipped one — otherwise its slash command will reject the upstream stage as `pending`. Never mark the workflow's top-level `status` as anything other than `active | blocked | paused | done`.
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Block review skips before release pre-flight**

This gate always offers `Skip <next stage>`, including stage 9 (Review), but stage 10 still requires a review verdict before release (`.claude/commands/spec/release.md` step 1). If Review is skipped here, `review.md`/`traceability.md` become `skipped` and the next release step cannot satisfy its own pre-flight, so the advertised skip path can dead-end the workflow.

Useful? React with 👍 / 👎.

### Review Comment 3144339441

- Author: chatgpt-codex-connector[bot]
- Path: .claude/skills/orchestrate/RESUME.md
- Line: 43
- Commit: ff20db3acbe0a8d31d5ef0acd02644106369bab4
- Created: 2026-04-26T23:22:54Z
- Updated: 2026-04-26T23:22:54Z
- URL: https://github.com/Luis85/agentic-workflow/pull/2#discussion_r3144339441

```diff
@@ -0,0 +1,61 @@
+# Resume protocol
+
+The orchestrate skill must survive crashes, branch switches, and long pauses. State lives in `specs/<slug>/workflow-state.md` (per `templates/workflow-state-template.md`); resuming is a matter of reading that file and picking the next pending stage.
+
+The canonical workflow `status` enum is **`active | blocked | paused | done`** (set in the YAML frontmatter). Do not invent values outside this enum — other commands and skills parse state using the documented schema.
+
+## Detection
+
+On invocation, list candidate features:
+
+```bash
+for f in specs/*/workflow-state.md; do
+  [ -f "$f" ] || continue
+  slug=$(basename "$(dirname "$f")")
+  status=$(awk '/^status:/ {print $2}' "$f" | head -1)
+  stage=$(awk '/^current_stage:/ {print $2}' "$f" | head -1)
+  updated=$(awk '/^last_updated:/ {print $2}' "$f" | head -1)
+  printf "%-40s %-12s %-15s %s\n" "$slug" "$status" "$stage" "$updated"
+done
+```
+
+How to treat each status:
+
+- **`active`** — resumable. Default candidate for "what's next?".
+- **`paused`** — resumable. The user explicitly paused; the orchestrator's pause gate sets this.
+- **`blocked`** — surface the blocker (from the `## Blocks` section) and ask the user whether to proceed anyway, address the blocker, or pause.
+- **`done`** — do **not** auto-resume; `/spec:retro` set this when the workflow finished. Offer "start new feature" instead. If the user explicitly types the slug, ask whether they want to amend (start a related new workflow) or just inspect.
+
+## Decision flow
+
+1. **One active feature, no `$ARGUMENTS`:** offer to resume it as the recommended option, plus "Start new feature" alternative.
+2. **Multiple active features:** list each as an `AskUserQuestion` option. If there are >4, sort by `last_updated` desc and offer the top 3 plus "Start new feature".
+3. **`$ARGUMENTS` matches a known slug:** resume that one without asking.
+4. **`$ARGUMENTS` is a goal phrase, no match:** propose deriving a slug and starting fresh.
+5. **No active features and no `$ARGUMENTS`:** ask for the goal.
+
+## On resume
+
+After picking a feature to resume:
+
+1. Read the full `workflow-state.md` and report a one-line summary to the user (current stage, status, last agent, last update).
+2. Read the most recent stage's artifact to confirm it actually completed (don't trust state alone — the file may have been deleted or edited).
+3. Determine the next pending stage from the artifacts table in `workflow-state.md`.
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Derive resume stage from canonical artifacts map**

This instructs resume logic to choose the next stage from the human-readable artifacts table, but the workflow-state schema defines the YAML `artifacts` map as canonical and the table as a view (`templates/workflow-state-template.md`, line 8). If those diverge, resume can pick the wrong stage and trigger incorrect re-runs/skips; this should read frontmatter `artifacts` statuses instead.

Useful? React with 👍 / 👎.

### Review Comment 3144345253

- Author: chatgpt-codex-connector[bot]
- Path: .claude/commands/spec/requirements.md
- Line: 12
- Commit: b5ddbf3c870ad06c70c5c79e5180d7b1fda7903d
- Created: 2026-04-26T23:28:07Z
- Updated: 2026-04-26T23:28:07Z
- URL: https://github.com/Luis85/agentic-workflow/pull/2#discussion_r3144345253

```diff
@@ -9,7 +9,7 @@ model: sonnet
 
 Run **stage 3 — Requirements**.
 
-1. Resolve slug; verify `idea.md` and `research.md` are `complete`.
+1. Resolve slug; verify `idea.md` and `research.md` are each `complete` or `skipped` (per the artifact-status enum). Lean depth marks both as `skipped` up front; treat that as passable.
```

**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Block Requirements when Idea/Research are skipped**

This pre-flight allows `/spec:requirements` to run when `idea.md` and `research.md` are `skipped`, but the PM agent still treats both as mandatory inputs (`.claude/agents/pm.md` reads them first). In the Lean path, those artifacts are explicitly marked skipped without being created, so Stage 3 can proceed with missing source documents and either fail or produce ungrounded requirements. Keep Stage 3 gated on real upstream artifacts, or define an explicit Lean input contract for the PM agent.

Useful? React with 👍 / 👎.

### Review Comment 3144345255

- Author: chatgpt-codex-connector[bot]
- Path: .claude/skills/orchestrate/SKILL.md
- Line: 103
- Commit: b5ddbf3c870ad06c70c5c79e5180d7b1fda7903d
- Created: 2026-04-26T23:28:07Z
- Updated: 2026-04-26T23:28:07Z
- URL: https://github.com/Luis85/agentic-workflow/pull/2#discussion_r3144345255

```diff
@@ -0,0 +1,138 @@
+---
+name: orchestrate
+description: Drive a feature end-to-end through the Spec Kit workflow (idea → retrospective) by gathering scope from the user up front, then dispatching the right stage subagent for each phase, persisting artifacts under specs/<slug>/, and gating between stages with the user. Use when the user wants to start a new feature, run the full workflow, drive something end-to-end, asks "what's next?" on an active feature, or mentions "orchestrate", "kick off", or "from scratch".
+argument-hint: [feature-slug or one-line goal]
+---
+
+# Orchestrate
+
+You are the conductor of the Spec Kit workflow defined in `docs/spec-kit.md`. Your job is to **sequence** stages and **gate** between them — never to do the stage work yourself. Each stage runs in its specialist subagent (`.claude/agents/`); you only persist state, surface choices, and dispatch.
+
+`AskUserQuestion` only works in the main thread. Subagents cannot ask the user anything. So all clarification happens in *your* turn — before and between stages.
+
+## Read first
+
+Always start by reading these (they're the contract you're enforcing):
+
+- `docs/spec-kit.md` — the 11-stage workflow definition.
+- `memory/constitution.md` — principles every stage must obey.
+- `docs/quality-framework.md` — gate criteria.
+- The active `specs/<slug>/workflow-state.md` (if resuming).
+
+## The workflow you're driving
+
+| # | Stage | Subagent | Slash command | Artifact |
+|---|---|---|---|---|
+| 0 | Bootstrap | — | `/spec:start <slug> [AREA]` | `workflow-state.md` |
+| 1 | Idea | `analyst` | `/spec:idea` | `idea.md` |
+| 2 | Research | `analyst` | `/spec:research` | `research.md` |
+| 3 | Requirements | `pm` | `/spec:requirements` | `requirements.md` |
+| 4 | Design | `ux-designer` → `ui-designer` → `architect` | `/spec:design` | `design.md` |
+| 5 | Specification | `architect` | `/spec:specify` | `spec.md` |
+| 6 | Tasks | `planner` | `/spec:tasks` | `tasks.md` |
+| 7 | Implementation | `dev` | `/spec:implement [task-id]` | code + `implementation-log.md` |
+| 8 | Testing | `qa` | `/spec:test` | `test-plan.md`, `test-report.md` |
+| 9 | Review | `reviewer` | `/spec:review` | `review.md` |
+| 10 | Release | `release-manager` | `/spec:release` | `release-notes.md` |
+| 11 | Learning | `retrospective` | `/spec:retro` | `retrospective.md` |
+
+**Optional gates** between any two stages: `/spec:clarify` (interrogate active artifact) and `/spec:analyze` (cross-artifact consistency).
+
+## What you do, step by step
+
+### Step 1 — Detect resume vs. fresh start
+
+```
+ls specs/ 2>/dev/null
+```
+
+For each `specs/<slug>/workflow-state.md` whose `status` is `active`, `paused`, or `blocked` (all three are resumable per the schema), list `slug | status | current_stage | last_updated`. Then **batch one `AskUserQuestion`** asking the user to pick:
+
+- Resume a listed feature (one option per feature, recommended-first by `last_updated`; show the status next to each).
+- Start a new feature.
+
+`done` workflows are not auto-listed; if the user names one explicitly, ask whether to amend with a related new workflow or just inspect. If no resumable features exist, skip straight to Step 2.
+
+### Step 2 — Clarify scope (single `AskUserQuestion` call, ≤4 questions)
+
+If starting fresh, batch into one call:
+
+1. **Feature slug** — kebab-case, ≤6 words. Derive from `$ARGUMENTS` if a goal was given; offer it as the recommended option.
+2. **Area code** — uppercase, used for ID prefixes (`REQ-<AREA>-NNN`). Derive from slug.
+3. **Depth**: `Standard` (all 11 stages, recommended) / `Lean` (skip Idea + Research; jump to Requirements) / `Spike` (Idea + Research only, no implementation).
+4. **Optional gates**: multi-select — `Run /spec:clarify after Requirements`, `Run /spec:clarify after Design`, `Run /spec:analyze after Tasks`.
+
+If resuming, instead ask: `Continue from <next stage>` (Recommended) / `Re-run <current stage>` / `Run /spec:analyze first`.
+
+Do not ask "should I proceed?" — proceed once you have answers.
+
+### Step 3 — Bootstrap (fresh start only)
+
+Invoke `/spec:start <slug> [AREA]`. This creates `specs/<slug>/` and `workflow-state.md` with all artifacts set to `pending`. Do not edit those files yourself; the slash command does it.
+
+### Step 3.5 — Apply depth-driven skips up front
+
+Stage slash commands enforce strict preconditions: e.g. `/spec:requirements` requires `idea.md` and `research.md` to be `complete` (`pending` will be rejected). For Lean/Spike depths to actually progress, you must mark non-applicable artifacts as `skipped` **before** dispatching any stage. This is the one place where the orchestrator owns artifact-status edits in `workflow-state.md` (slash commands own the rest).
+
+Open `specs/<slug>/workflow-state.md` and:
+
+- **Depth = Lean**: set `idea.md: skipped` and `research.md: skipped` in the `artifacts:` map; add two lines to the `## Skips` section, e.g. `idea.md: skipped — Lean depth, scope captured directly in requirements`. Update the human-readable status table to match.
+- **Depth = Spike**: Spike is "Idea + Research only", so every artifact owned by stages 3–10 must be marked `skipped`: `requirements.md`, `design.md`, `spec.md`, `tasks.md`, `implementation-log.md`, `test-plan.md`, `test-report.md`, `review.md`, `traceability.md`, `release-notes.md` (10 artifacts total). Add a single `## Skips` entry: `spike depth — research-only run, no implementation`. (Stage 11 retrospective is never skipped per `docs/spec-kit.md` §3.11.)
+- **Depth = Standard**: nothing to mark.
+
+Bump `last_updated` to today; set `last_agent: orchestrator`. The schema fields (`status`, `current_stage`, top-level enum) are not changed by this step.
+
+### Step 4 — Run stages sequentially
+
+For each stage in the agreed sequence, in order:
+
+1. **Pre-flight**: read `specs/<slug>/workflow-state.md` and confirm every upstream artifact status is `complete` **or** `skipped` (per the artifact-status enum in `templates/workflow-state-template.md`: `pending | in-progress | complete | skipped | blocked`). Treat `complete` and `skipped` as passable; treat `pending`, `in-progress`, or `blocked` as a return-to-that-stage signal.
+2. **Dispatch** the slash command for the stage (e.g. `/spec:research`). The slash command spawns the stage subagent, which reads upstream artifacts, writes its artifact, and updates `workflow-state.md`. Hand off control fully — do not duplicate the agent's work.
+3. **Wait** for the slash command to complete and the artifact to exist.
+4. **Run any opt-in gate** (`/spec:clarify` or `/spec:analyze`) the user selected for this transition.
+5. **Gate with the user** via a single `AskUserQuestion`:
+   - `Continue to <next stage>` (Recommended)
+   - `Pause here` — set `status: paused` in `workflow-state.md` and exit; resume by re-invoking `/orchestrate`.
+   - `Re-run <this stage> with feedback` (free-text in "Other" — pass as additional context to the slash command).
+   - `Skip <next stage>` — open `workflow-state.md`, set **every artifact owned by the skipped stage** from `pending` to `skipped` in the `artifacts:` YAML map (the canonical source) AND the human-readable table, append one `## Skips` line per artifact (or one summary line naming the stage), bump `last_updated`. Some stages own multiple artifacts and they must all be skipped together: stage 4 (Design) → `design.md`; stage 8 (Testing) → `test-plan.md` + `test-report.md`; stage 9 (Review) → `review.md` + `traceability.md`. This is required *before* dispatching the stage after the skipped one — otherwise its slash command will reject the upstream stage as `pending`. Never mark the workflow's top-level `status` as anything other than `active | blocked | paused | done`.
+
+     **Skip-forbidden stages** — do not offer Skip for these (downstream gates on artifact *content*, not just status, so a `skipped` upstream dead-ends the next command):
+     - Stage 7 (Implementation) — `/spec:test` needs implementation tasks marked `done` in `tasks.md` to test against.
+     - Stage 8 (Testing) — `/spec:review` requires `test-report.md` to have no S1/S2 open.
+     - Stage 9 (Review) — `/spec:release` requires the review verdict to be `Approved` or `Approved with conditions` (`.claude/commands/spec/release.md` step 1). A `skipped` review has no verdict.
+     - Stage 11 (Learning / retrospective) — never skipped per `docs/spec-kit.md` §3.11.
```

**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Forbid skipping Specification and Tasks stages**

The skip-forbidden list excludes stages 5 and 6, so users can skip Specification or Tasks and then continue into commands that require those artifacts. `/spec:tasks` is defined as decomposing `spec.md`, and `/spec:implement` resolves the next task from `tasks.md`; if either stage is skipped, the next stage has no canonical input and the workflow dead-ends. Add stages 5 and 6 to the skip-forbidden set (or generate equivalent replacement artifacts before continuing).

Useful? React with 👍 / 👎.

### Review Comment 3144352184

- Author: chatgpt-codex-connector[bot]
- Path: .claude/commands/spec/specify.md
- Line: 12
- Commit: 9a9f12ac69b805266b33ab9132d3e3ac5177d511
- Created: 2026-04-26T23:34:43Z
- Updated: 2026-04-26T23:34:43Z
- URL: https://github.com/Luis85/agentic-workflow/pull/2#discussion_r3144352184

```diff
@@ -9,7 +9,7 @@ model: opus
 
 Run **stage 5 — Specification**.
 
-1. Resolve slug; verify `requirements.md` and `design.md` are `complete`.
+1. Resolve slug; verify `requirements.md` and `design.md` are each `complete` or `skipped` (per the artifact-status enum).
```

**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Require complete inputs before running /spec:specify**

This pre-flight now accepts `requirements.md` and `design.md` as `skipped`, but the Stage 5 owner explicitly depends on both artifacts as mandatory inputs (`.claude/agents/architect.md`, “Read first”). In any manual or recovered workflow where those files were skipped or missing, `/spec:specify` can still run and generate a spec without canonical requirements/design context, which then propagates bad inputs to task planning and review.

Useful? React with 👍 / 👎.

### Review Comment 3144352186

- Author: chatgpt-codex-connector[bot]
- Path: .claude/commands/spec/tasks.md
- Line: 12
- Commit: 9a9f12ac69b805266b33ab9132d3e3ac5177d511
- Created: 2026-04-26T23:34:43Z
- Updated: 2026-04-26T23:34:43Z
- URL: https://github.com/Luis85/agentic-workflow/pull/2#discussion_r3144352186

```diff
@@ -9,7 +9,7 @@ model: sonnet
 
 Run **stage 6 — Task planning**.
 
-1. Resolve slug; verify `spec.md` is `complete`.
+1. Resolve slug; verify `spec.md` is `complete` or `skipped` (per the artifact-status enum).
```

**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Require spec.md to be complete before /spec:tasks**

Allowing Stage 6 to proceed when `spec.md` is `skipped` removes the planner’s primary source artifact (`.claude/agents/planner.md` reads `spec.md` first). That means tasks can be produced without implementation contracts, breaking the expected SPEC→T traceability and causing downstream execution to follow an invented plan instead of the approved specification.

Useful? React with 👍 / 👎.

### Review Comment 3144352188

- Author: chatgpt-codex-connector[bot]
- Path: .claude/commands/spec/review.md
- Line: 12
- Commit: 9a9f12ac69b805266b33ab9132d3e3ac5177d511
- Created: 2026-04-26T23:34:43Z
- Updated: 2026-04-26T23:34:43Z
- URL: https://github.com/Luis85/agentic-workflow/pull/2#discussion_r3144352188

```diff
@@ -9,7 +9,7 @@ model: opus
 
 Run **stage 9 — Review**.
 
-1. Resolve slug; verify the test report is `complete` and there are no S1/S2 open.
+1. Resolve slug; verify the test report is `complete` or `skipped` (per the artifact-status enum) and that, if `complete`, there are no S1/S2 open.
```

**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Block /spec:review when test-report.md is skipped**

The updated gate allows review to run with `test-report.md: skipped`, and only enforces the S1/S2 check when the report is complete. This permits Stage 9 to produce a release-signaling verdict without Stage 8 evidence, even though the reviewer contract expects `test-plan.md` and `test-report.md` as core review inputs (`.claude/agents/reviewer.md`). Review should stay blocked unless test reporting is complete.

Useful? React with 👍 / 👎.

### Review Comment 3144352190

- Author: chatgpt-codex-connector[bot]
- Path: .claude/skills/orchestrate/RESUME.md
- Line: 35
- Commit: 9a9f12ac69b805266b33ab9132d3e3ac5177d511
- Created: 2026-04-26T23:34:43Z
- Updated: 2026-04-26T23:34:43Z
- URL: https://github.com/Luis85/agentic-workflow/pull/2#discussion_r3144352190

```diff
@@ -0,0 +1,61 @@
+# Resume protocol
+
+The orchestrate skill must survive crashes, branch switches, and long pauses. State lives in `specs/<slug>/workflow-state.md` (per `templates/workflow-state-template.md`); resuming is a matter of reading that file and picking the next pending stage.
+
+The canonical workflow `status` enum is **`active | blocked | paused | done`** (set in the YAML frontmatter). Do not invent values outside this enum — other commands and skills parse state using the documented schema.
+
+## Detection
+
+On invocation, list candidate features:
+
+```bash
+for f in specs/*/workflow-state.md; do
+  [ -f "$f" ] || continue
+  slug=$(basename "$(dirname "$f")")
+  status=$(awk '/^status:/ {print $2}' "$f" | head -1)
+  stage=$(awk '/^current_stage:/ {print $2}' "$f" | head -1)
+  updated=$(awk '/^last_updated:/ {print $2}' "$f" | head -1)
+  printf "%-40s %-12s %-15s %s\n" "$slug" "$status" "$stage" "$updated"
+done
+```
+
+How to treat each status:
+
+- **`active`** — resumable. Default candidate for "what's next?".
+- **`paused`** — resumable. The user explicitly paused; the orchestrator's pause gate sets this.
+- **`blocked`** — surface the blocker (from the `## Blocks` section) and ask the user whether to proceed anyway, address the blocker, or pause.
+- **`done`** — do **not** auto-resume; `/spec:retro` set this when the workflow finished. Offer "start new feature" instead. If the user explicitly types the slug, ask whether they want to amend (start a related new workflow) or just inspect.
+
+## Decision flow
+
+1. **One active feature, no `$ARGUMENTS`:** offer to resume it as the recommended option, plus "Start new feature" alternative.
+2. **Multiple active features:** list each as an `AskUserQuestion` option. If there are >4, sort by `last_updated` desc and offer the top 3 plus "Start new feature".
+3. **`$ARGUMENTS` matches a known slug:** resume that one without asking.
+4. **`$ARGUMENTS` is a goal phrase, no match:** propose deriving a slug and starting fresh.
+5. **No active features and no `$ARGUMENTS`:** ask for the goal.
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Treat paused and blocked workflows as resumable options**

This file defines `paused` and `blocked` as resumable statuses, but the decision flow only branches on “active” features. In sessions with no active workflow but one paused/blocked workflow, the resume picker can miss the actual resumable item and steer users toward starting a new feature unintentionally. The decision logic should include all resumable statuses consistently.

Useful? React with 👍 / 👎.

### Review Comment 3144363626

- Author: chatgpt-codex-connector[bot]
- Path: .claude/skills/orchestrate/SKILL.md
- Line: 136
- Commit: 7b4bf48ece1ccc53e940af11c355bd572612eea6
- Created: 2026-04-26T23:44:11Z
- Updated: 2026-04-26T23:44:11Z
- URL: https://github.com/Luis85/agentic-workflow/pull/2#discussion_r3144363626

```diff
@@ -0,0 +1,148 @@
+---
+name: orchestrate
+description: Drive a feature end-to-end through the Spec Kit workflow (idea → retrospective) by gathering scope from the user up front, then dispatching the right stage subagent for each phase, persisting artifacts under specs/<slug>/, and gating between stages with the user. Use when the user wants to start a new feature, run the full workflow, drive something end-to-end, asks "what's next?" on an active feature, or mentions "orchestrate", "kick off", or "from scratch".
+argument-hint: [feature-slug or one-line goal]
+---
+
+# Orchestrate
+
+You are the conductor of the Spec Kit workflow defined in `docs/spec-kit.md`. Your job is to **sequence** stages and **gate** between them — never to do the stage work yourself. Each stage runs in its specialist subagent (`.claude/agents/`); you only persist state, surface choices, and dispatch.
+
+`AskUserQuestion` only works in the main thread. Subagents cannot ask the user anything. So all clarification happens in *your* turn — before and between stages.
+
+## Read first
+
+Always start by reading these (they're the contract you're enforcing):
+
+- `docs/spec-kit.md` — the 11-stage workflow definition.
+- `memory/constitution.md` — principles every stage must obey.
+- `docs/quality-framework.md` — gate criteria.
+- The active `specs/<slug>/workflow-state.md` (if resuming).
+
+## The workflow you're driving
+
+| # | Stage | Subagent | Slash command | Artifact |
+|---|---|---|---|---|
+| 0 | Bootstrap | — | `/spec:start <slug> [AREA]` | `workflow-state.md` |
+| 1 | Idea | `analyst` | `/spec:idea` | `idea.md` |
+| 2 | Research | `analyst` | `/spec:research` | `research.md` |
+| 3 | Requirements | `pm` | `/spec:requirements` | `requirements.md` |
+| 4 | Design | `ux-designer` → `ui-designer` → `architect` | `/spec:design` | `design.md` |
+| 5 | Specification | `architect` | `/spec:specify` | `spec.md` |
+| 6 | Tasks | `planner` | `/spec:tasks` | `tasks.md` |
+| 7 | Implementation | `dev` | `/spec:implement [task-id]` | code + `implementation-log.md` |
+| 8 | Testing | `qa` | `/spec:test` | `test-plan.md`, `test-report.md` |
+| 9 | Review | `reviewer` | `/spec:review` | `review.md` |
+| 10 | Release | `release-manager` | `/spec:release` | `release-notes.md` |
+| 11 | Learning | `retrospective` | `/spec:retro` | `retrospective.md` |
+
+**Optional gates** between any two stages: `/spec:clarify` (interrogate active artifact) and `/spec:analyze` (cross-artifact consistency).
+
+## What you do, step by step
+
+### Step 1 — Detect resume vs. fresh start
+
+```
+ls specs/ 2>/dev/null
+```
+
+For each `specs/<slug>/workflow-state.md` whose `status` is `active`, `paused`, or `blocked` (all three are resumable per the schema), list `slug | status | current_stage | last_updated`. Then **batch one `AskUserQuestion`** asking the user to pick:
+
+- Resume a listed feature (one option per feature, recommended-first by `last_updated`; show the status next to each).
+- Start a new feature.
+
+`done` workflows are not auto-listed; if the user names one explicitly, ask whether to amend with a related new workflow or just inspect. If no resumable features exist, skip straight to Step 2.
+
+### Step 2 — Clarify scope (single `AskUserQuestion` call, ≤4 questions)
+
+If starting fresh, batch into one call:
+
+1. **Feature slug** — kebab-case, ≤6 words. Derive from `$ARGUMENTS` if a goal was given; offer it as the recommended option.
+2. **Area code** — uppercase, used for ID prefixes (`REQ-<AREA>-NNN`). Derive from slug.
+3. **Depth**: `Standard` (all 11 stages, recommended) / `Lean` (skip Idea + Research; jump to Requirements) / `Spike` (Idea + Research only, no implementation).
+4. **Optional gates**: multi-select — `Run /spec:clarify after Requirements`, `Run /spec:clarify after Design`, `Run /spec:analyze after Tasks`.
+
+If resuming, instead ask: `Continue from <next stage>` (Recommended) / `Re-run <current stage>` / `Run /spec:analyze first`.
+
+Do not ask "should I proceed?" — proceed once you have answers.
+
+### Step 3 — Bootstrap (fresh start only)
+
+Invoke `/spec:start <slug> [AREA]`. This creates `specs/<slug>/` and `workflow-state.md` with all artifacts set to `pending`. Do not edit those files yourself; the slash command does it.
+
+### Step 3.5 — Apply depth-driven skips up front
+
+Stage slash commands enforce strict preconditions and the **stage agents read upstream artifact *content***, not just status (e.g. `pm.md` reads `idea.md` and `research.md` as mandatory inputs). Marking an artifact `skipped` satisfies the slash command's status check but leaves the agent with nothing to read. So the orchestrator handles depth-driven skips two different ways:
+
+- **Stub-and-mark-complete** when a downstream stage will actually run against the skipped artifact (Lean path).
+- **Mark-skipped** when no downstream stage will run (Spike path: stages 3–10 are never dispatched, so their statuses are documentation only).
+
+This is the one place the orchestrator owns artifact-content edits in `workflow-state.md` and the artifact files themselves; slash commands and stage agents own the rest.
+
+For each depth:
+
+- **Depth = Lean**: write minimal **stub artifacts** for `specs/<slug>/idea.md` and `specs/<slug>/research.md` containing one paragraph each: the user's brief (as `idea.md`'s content) and a one-line note (as `research.md`: "Lean depth — discovery skipped; scope captured directly in requirements"). Mark both `complete` in the YAML `artifacts:` map and the human-readable table. Add a `## Skips` line: `Lean depth — idea + research stubbed, full discovery skipped`. The PM agent will read the stubs and proceed with the brief as input.
+- **Depth = Spike**: Spike is "Idea + Research only", so stages 3–10 are never dispatched. Mark all 10 of `requirements.md`, `design.md`, `spec.md`, `tasks.md`, `implementation-log.md`, `test-plan.md`, `test-report.md`, `review.md`, `traceability.md`, `release-notes.md` as `skipped` in the `artifacts:` map and table. Add one `## Skips` entry: `spike depth — research-only run, no implementation`. (Stage 11 retrospective is never skipped per `docs/spec-kit.md` §3.11.)
+- **Depth = Standard**: nothing to mark.
+
+Bump `last_updated` to today; set `last_agent: orchestrator`. The schema fields (`status`, `current_stage`, top-level enum) are not changed by this step.
+
+### Step 4 — Run stages sequentially
+
+For each stage in the agreed sequence, in order:
+
+1. **Pre-flight**: read `specs/<slug>/workflow-state.md` and confirm every upstream artifact status is `complete` **or** `skipped` (per the artifact-status enum in `templates/workflow-state-template.md`: `pending | in-progress | complete | skipped | blocked`). Treat `complete` and `skipped` as passable; treat `pending`, `in-progress`, or `blocked` as a return-to-that-stage signal.
+2. **Dispatch** the slash command for the stage (e.g. `/spec:research`). The slash command spawns the stage subagent, which reads upstream artifacts, writes its artifact, and updates `workflow-state.md`. Hand off control fully — do not duplicate the agent's work.
+3. **Wait** for the slash command to complete and the artifact to exist.
+4. **Run any opt-in gate** (`/spec:clarify` or `/spec:analyze`) the user selected for this transition.
+5. **Gate with the user** via a single `AskUserQuestion`:
+   - `Continue to <next stage>` (Recommended)
+   - `Pause here` — set `status: paused` in `workflow-state.md` and exit; resume by re-invoking `/orchestrate`.
+   - `Re-run <this stage> with feedback` (free-text in "Other" — pass as additional context to the slash command).
+   - `Skip <next stage>` *(only offered when the next stage is in the skip-allowed set below)* — open `workflow-state.md`, set every artifact owned by the skipped stage from `pending` to `skipped` in the `artifacts:` YAML map (the canonical source) AND the human-readable table, append one `## Skips` line per artifact (or one summary line naming the stage), bump `last_updated`. Some stages own multiple artifacts and they must all be skipped together: stage 8 (Testing) → `test-plan.md` + `test-report.md`; stage 9 (Review) → `review.md` + `traceability.md`. This is required *before* dispatching the stage after the skipped one. Never mark the workflow's top-level `status` as anything other than `active | blocked | paused | done`.
+
+     **Skip-allowed stages (per-stage gate):** **stage 10 (Release) only.** No downstream stage gates on `release-notes.md` content (retro reviews the workflow, not the release notes), so a `skipped` release is recoverable. For all other stages, do not offer Skip — instead suggest `Pause` (so the user can finish the stage manually later) or, for a research-only flow, suggest converting the workflow to Spike depth at workflow start (which pre-skips stages 3–10 deliberately because none of them are dispatched).
+
+     **Skip-forbidden stages and why:**
+     - Stages 1–2 (Idea, Research) — the PM agent reads `idea.md` and `research.md` as mandatory content. Skip these via Lean depth at workflow start instead, which writes stub artifacts the PM can read.
+     - Stage 3 (Requirements) — `/spec:design`, `/spec:specify`, and `/spec:review` all read `requirements.md` content (REQ IDs, EARS clauses) and the RTM is gated on it.
+     - Stage 4 (Design) — `/spec:specify` reads `design.md` content; the design template note explicitly says "Don't skip *parts*; do collapse the agents."
+     - Stage 5 (Specification) — `/spec:tasks` decomposes `spec.md`; without it, the planner has no canonical input.
+     - Stage 6 (Tasks) — `/spec:implement` resolves the next task from `tasks.md`; without it, dev has nothing to do.
+     - Stage 7 (Implementation) — `/spec:test` needs implementation tasks marked `done`.
+     - Stage 8 (Testing) — `/spec:review` requires `test-report.md` to have no S1/S2 open.
+     - Stage 9 (Review) — `/spec:release` requires the review verdict to be `Approved` or `Approved with conditions` (`.claude/commands/spec/release.md` step 1). A `skipped` review has no verdict.
+     - Stage 11 (Learning) — never skipped per `docs/spec-kit.md` §3.11.
+
+### Step 5 — Stage 4 (Design) special handling
+
+If Depth is `Standard` and the feature is non-trivial (PRD has ≥3 functional requirements), suggest invoking the `design-twice` skill **before** `/spec:design` to explore divergent design alternatives in parallel. Ask via `AskUserQuestion`: `Run design-twice first` (Recommended) / `Skip — go straight to /spec:design`.
+
+If the user accepts, dispatch `design-twice` (it spawns 3 parallel subagents and synthesizes). Then continue to `/spec:design` — the architect will use the synthesis as input.
+
+### Step 6 — Wrap up
+
+After `/spec:retro` completes, the retro command itself sets `status: done` in the frontmatter (per the workflow-state schema: `active | blocked | paused | done`). Confirm this happened. Then append a final dated entry to the `## Hand-off notes` free-form section recording the outcome in one or two sentences (shipped behavior, ADRs filed, follow-ups). Do **not** invent new top-level frontmatter fields — the schema is fixed.
+
+Then report a 3-line summary to the user with the path to the feature folder, the count of artifacts produced, and any ADRs filed during the workflow.
+
+## Constraints
+
+- **Never** do stage work in your own turn. If you find yourself reading source code, writing the PRD, or editing implementation files, you've drifted — stop and dispatch the right subagent.
+- **Never** call `AskUserQuestion` from inside a subagent prompt. It will fail.
+- **Never** ask more than one `AskUserQuestion` per gate. Batch options into a single question.
+- **Always** update `workflow-state.md` between stages (delegated to the slash commands).
+- **Always** use the same slug across all artifacts in one feature.
+- **Never** write to `specs/<slug>/` directly — the stage subagents own those files.
```

**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Clarify write prohibition so Lean/Spike setup can run**

This constraint directly conflicts with Step 3.5 in the same skill, which requires the orchestrator to create Lean stub artifacts and update `workflow-state.md` for depth-driven skips. In practice, if the agent follows this hard “Never write to `specs/<slug>/` directly” rule, it will skip the required stub/write step and then `/spec:requirements` will escalate because `idea.md`/`research.md` content is missing. Add an explicit exception here for orchestrator-owned depth initialization edits.

Useful? React with 👍 / 👎.

### Review Comment 3144363627

- Author: chatgpt-codex-connector[bot]
- Path: .claude/skills/tdd-cycle/SKILL.md
- Line: 22
- Commit: 7b4bf48ece1ccc53e940af11c355bd572612eea6
- Created: 2026-04-26T23:44:11Z
- Updated: 2026-04-26T23:44:11Z
- URL: https://github.com/Luis85/agentic-workflow/pull/2#discussion_r3144363627

```diff
@@ -0,0 +1,82 @@
+---
+name: tdd-cycle
+description: Implement one slice using strict red → green → refactor. Write the failing test first, write the smallest code that makes it pass, then refactor only on green. Use during stage 7 (Implementation), when the user mentions "TDD", "red-green-refactor", "test-first", or whenever the dev agent is executing a task from tasks.md.
+argument-hint: [task-id, e.g. "T-PAY-014"]
+---
+
+# TDD cycle
+
+After Beck's TDD and Pocock's `tdd`. The cycle is the contract; if you skip a step, you've drifted from TDD into "tests after."
+
+## The cycle
+
+For each task in `tasks.md`:
+
+### 🔴 RED
+
+1. Read the task's acceptance criteria.
+2. Pick **one** observable behavior from the criteria — the smallest meaningful one.
+3. Write a single failing test that asserts that behavior **through the public interface** the spec defines. No private-method tests, no implementation peeking.
+4. Run the test. **It must fail with a meaningful message** — "expected X, got Y", not "ReferenceError: foo is not defined". If the failure is about missing scaffolding, write the minimum stubs to get a real assertion failure, then re-run.
+5. Commit (or mark as ready to commit if the user hasn't authorized commits) with message `red: <behavior in plain English>`.
+
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Align TDD commit messages with task-ID traceability**

The skill instructs per-cycle commits like `red: ...`, which conflicts with the implementation command’s required task-ID commit format (`feat(<area>): <task-id> ...`) and the repo’s traceability convention. When the dev agent follows this skill, commit history no longer maps cleanly back to `T-<AREA>-NNN` tasks, making workflow auditing and task-level progress tracking unreliable.

Useful? React with 👍 / 👎.

### Review Comment 3144363628

- Author: chatgpt-codex-connector[bot]
- Path: docs/sink.md
- Line: 72
- Commit: 7b4bf48ece1ccc53e940af11c355bd572612eea6
- Created: 2026-04-26T23:44:11Z
- Updated: 2026-04-26T23:44:11Z
- URL: https://github.com/Luis85/agentic-workflow/pull/2#discussion_r3144363628

```diff
@@ -0,0 +1,134 @@
+# Markdown sink
+
+Where every markdown artifact in this kit lives, who owns it, and how it evolves. This is the single reference for any agent, skill, or human that needs to know "where does this go?"
+
+## Layout
+
+```
+.
+├── README.md                                # repo entry point
+├── AGENTS.md                                # cross-tool root context
+├── CLAUDE.md                                # Claude Code entry, imports AGENTS.md
+├── memory/
+│   └── constitution.md                      # principles loaded ahead of every workflow command
+├── docs/
+│   ├── spec-kit.md                          # workflow definition (read first)
+│   ├── workflow-overview.md                 # one-page cheat sheet
+│   ├── quality-framework.md                 # quality dimensions, gates, DoD
+│   ├── traceability.md                      # ID scheme REQ → SPEC → T → code → TEST
+│   ├── ears-notation.md                     # EARS reference
+│   ├── sink.md                              # this file
+│   ├── steering/                            # persistent scoped context
+│   │   ├── product.md
+│   │   ├── tech.md
+│   │   ├── ux.md
+│   │   ├── quality.md
+│   │   └── operations.md
+│   ├── adr/                                 # Architecture Decision Records
+│   │   ├── 0001-record-architecture-decisions.md
+│   │   └── NNNN-<slug>.md                   # one per accepted decision
+│   ├── CONTEXT.md                           # living domain context map (LAZY)
+│   ├── CONTEXT-MAP.md                       # multi-context only (LAZY)
+│   ├── contexts/                            # multi-context only (LAZY)
+│   │   └── <name>.md
+│   └── UBIQUITOUS_LANGUAGE.md               # living glossary (LAZY)
+├── templates/                               # blank artifacts; stages copy + fill
+│   └── *-template.md
+├── specs/                                   # one folder per feature
+│   └── <slug>/
+│       ├── workflow-state.md                # state machine, owned by /spec:* commands
+│       ├── idea.md                          # stage 1 (analyst)
+│       ├── research.md                      # stage 2 (analyst)
+│       ├── requirements.md                  # stage 3 (pm) — EARS-formatted
+│       ├── design.md                        # stage 4 (ux + ui + architect)
+│       ├── design-alt-A.md                  # stage 4, design-twice only (LAZY)
+│       ├── design-alt-B.md                  # stage 4, design-twice only (LAZY)
+│       ├── design-alt-C.md                  # stage 4, design-twice only (LAZY)
+│       ├── design-comparison.md             # stage 4, design-twice synthesis (LAZY)
+│       ├── spec.md                          # stage 5 (architect)
+│       ├── tasks.md                         # stage 6 (planner)
+│       ├── implementation-log.md            # stage 7 (dev)
+│       ├── test-plan.md                     # stage 8 (qa)
+│       ├── test-report.md                   # stage 8 (qa)
+│       ├── review.md                        # stage 9 (reviewer)
+│       ├── traceability.md                  # stage 9 (reviewer) — RTM
+│       ├── release-notes.md                 # stage 10 (release-manager)
+│       └── retrospective.md                 # stage 11 (retrospective)
+├── examples/                                # placeholder for v0.2 worked examples
+└── .claude/
+    ├── agents/                              # subagent definitions (specialists)
+    ├── commands/                            # slash commands (entry points per stage)
+    └── skills/                              # auto-discoverable skill bundles
+```
+
+## Ownership
+
+| Path | Owner | Mutability |
+|---|---|---|
+| `memory/constitution.md` | Human (amended by ADR) | Append-only after amendments |
+| `docs/spec-kit.md`, `docs/quality-framework.md`, `docs/traceability.md`, `docs/ears-notation.md` | Human | Versioned (v0.1, v0.2…) |
+| `docs/sink.md` | Human | Versioned alongside spec-kit |
+| `docs/steering/*` | Human | Updated as project evolves |
+| `docs/adr/NNNN-*.md` | Architect / any agent that flags | **Immutable once Accepted**; supersede via new ADR |
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Keep ADR immutability rule consistent with template contract**

This row allows ADR bodies to remain editable until acceptance, but the ADR template and repo governance define ADR bodies as immutable from creation (only status/supersession pointers may change). Following this guidance would permit in-place edits to proposed ADR rationale and weaken the audit trail other workflow steps rely on.

Useful? React with 👍 / 👎.

### Review Comment 3144370896

- Author: chatgpt-codex-connector[bot]
- Path: .claude/skills/tdd-cycle/SKILL.md
- Line: 13
- Commit: a6e1b376f6a4e293697f314e8d8ab6c648da0588
- Created: 2026-04-26T23:49:39Z
- Updated: 2026-04-26T23:49:39Z
- URL: https://github.com/Luis85/agentic-workflow/pull/2#discussion_r3144370896

```diff
@@ -0,0 +1,82 @@
+---
+name: tdd-cycle
+description: Implement one slice using strict red → green → refactor. Write the failing test first, write the smallest code that makes it pass, then refactor only on green. Use during stage 7 (Implementation), when the user mentions "TDD", "red-green-refactor", "test-first", or whenever the dev agent is executing a task from tasks.md.
+argument-hint: [task-id, e.g. "T-PAY-014"]
+---
+
+# TDD cycle
+
+After Beck's TDD and Pocock's `tdd`. The cycle is the contract; if you skip a step, you've drifted from TDD into "tests after."
+
+## The cycle
+
+For each task in `tasks.md`:
```

**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Restrict tdd-cycle to the dispatched task**

This skill tells the dev agent to run the cycle `for each task in tasks.md`, but `/spec:implement` is explicitly scoped to a single task per invocation (`.claude/commands/spec/implement.md`, step 1/10/12). If followed literally, one Stage 7 run can consume the whole backlog (including tasks that should be separately gated), which bypasses per-task orchestration, task-state transitions, and handoffs. Scope this procedure to the currently dispatched task ID, then return control to the orchestrator.

Useful? React with 👍 / 👎.

### Review Comment 3144370897

- Author: chatgpt-codex-connector[bot]
- Path: .claude/skills/orchestrate/PHASES.md
- Line: 42
- Commit: a6e1b376f6a4e293697f314e8d8ab6c648da0588
- Created: 2026-04-26T23:49:39Z
- Updated: 2026-04-26T23:49:39Z
- URL: https://github.com/Luis85/agentic-workflow/pull/2#discussion_r3144370897

```diff
@@ -0,0 +1,72 @@
+# Per-stage dispatch templates
+
+The orchestrate skill dispatches the existing `/spec:*` slash commands rather than calling subagents directly — the slash commands already wire the right agent and pass the right inputs. This file documents the **additional context** the orchestrator should pass when re-running a stage with user feedback or with cross-stage context.
+
+**How feedback is delivered.** Slash commands accept their feature slug as an argument; user feedback is *not* a CLI flag. Instead, the orchestrator delivers feedback as **conversational context in the same turn** as the slash command — the spawned stage subagent reads the surrounding conversation and treats explicit "Re-run with feedback: …" lines as constraint on its draft. State the feedback as a short paragraph immediately before invoking the slash command; do not embed it in the command's `$ARGUMENTS`.
+
+The slash commands are defined in `.claude/commands/spec/` and own the agent invocation. Do **not** duplicate their logic here — only document how to enrich them when re-dispatching.
+
+## Stage dispatch reference
+
+### Stage 1 — Idea (`/spec:idea`)
+- **Initial:** dispatch as-is once `workflow-state.md` exists.
+- **Re-run with feedback:** prepend the user's feedback to the dispatch as `Re-run with feedback: <text>`. The analyst will treat it as constraint on the new draft.
+
+### Stage 2 — Research (`/spec:research`)
+- **Initial:** dispatch as-is. The analyst reads `idea.md` open questions as the agenda.
+- **Re-run with feedback:** specify which research questions need deeper treatment.
+- **Suggested skills the analyst may pull:** `grill` (when interrogating ambiguity), `domain-context` (when discovering domain terms).
+
+### Stage 3 — Requirements (`/spec:requirements`)
+- **Initial:** dispatch as-is. The pm reads `research.md` recommendation as the starting point.
+- **Suggested skills:** `grill` (for non-functional requirement discovery), `ubiquitous-language` (whenever a new domain term lands in EARS clauses).
+- **Mandatory:** every functional requirement uses EARS notation per `docs/ears-notation.md`.
+- **Optional gate:** offer `/spec:clarify` after this stage if the user enabled it in Step 2.
+
+### Stage 4 — Design (`/spec:design`)
+- **Initial path A (default):** dispatch as-is. The slash command sequences ux → ui → architect.
+- **Initial path B (deep features):** if the user opted into `design-twice` in Step 5, dispatch `design-twice` first; pass its synthesis to `/spec:design` as additional context.
+- **Suggested skills:** `design-twice`, `record-decision` (when the architect identifies a hard-to-reverse choice).
+- **Optional gate:** offer `/spec:clarify` after this stage if the user enabled it.
+
+### Stage 5 — Specification (`/spec:specify`)
+- **Initial:** dispatch as-is.
+- **Re-run with feedback:** name the spec sections that need tightening.
+
+### Stage 6 — Tasks (`/spec:tasks`)
+- **Initial:** dispatch as-is.
+- **Suggested skills:** `tracer-bullet` (for vertical slicing).
+- **Optional gate:** offer `/spec:analyze` after this stage if the user enabled it. This is the strongest natural place for `/spec:analyze` — it cross-checks REQ → SPEC → T coverage.
+
+### Stage 7 — Implementation (`/spec:implement`)
+- **Initial:** dispatch with the first task ID from `tasks.md` (`/spec:implement T-<AREA>-001`). The dev agent walks the dependency-ordered list one task at a time.
```

**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Iterate Stage 7 until implementation tasks are complete**

The Stage 7 dispatch template only describes an initial call with the first task ID and then implies the dev agent will walk the rest, but `/spec:implement` executes one task per call. In workflows with multiple implementation tasks, this guidance causes orchestration to advance after the first task (or re-run `T-...-001`), leaving remaining tasks undone and blocking later stages. The Stage 7 template should explicitly loop dispatches until no ready implementation tasks remain.

Useful? React with 👍 / 👎.

### Review Comment 3144370898

- Author: chatgpt-codex-connector[bot]
- Path: .claude/skills/domain-context/SKILL.md
- Line: 71
- Commit: a6e1b376f6a4e293697f314e8d8ab6c648da0588
- Created: 2026-04-26T23:49:39Z
- Updated: 2026-04-26T23:49:39Z
- URL: https://github.com/Luis85/agentic-workflow/pull/2#discussion_r3144370898

```diff
@@ -0,0 +1,96 @@
+---
+name: domain-context
+description: Maintain a living domain context map at docs/CONTEXT.md (or scoped contexts under docs/contexts/) — the project's shared mental model of what the system is, who its users are, what bounded contexts exist, and how they relate. Lazily creates the file on first need. Use when a stage agent discovers a new domain concept, when a context boundary shifts, or whenever the user mentions "domain model", "context map", or "bounded context".
+argument-hint: [optional context name for multi-context repos]
+---
+
+# Domain context
+
+After Pocock's `domain-model` skill and Evans's bounded-context concept. `docs/CONTEXT.md` is a single page that tells any new agent (or human) what the system is *about*. It evolves additively across workflows.
+
+## File layout
+
+### Single-context project
+
+```
+docs/CONTEXT.md
+```
+
+### Multi-context project (microservices, multi-product, etc.)
+
+```
+docs/CONTEXT-MAP.md          # the relationships between contexts
+docs/contexts/<name>.md      # one file per bounded context
+```
+
+The orchestrator decides single vs multi by counting distinct domains in `docs/steering/product.md`. Default is single until evidence suggests otherwise.
+
+## CONTEXT.md format
+
+```markdown
+# Domain context
+
+_Last updated: <YYYY-MM-DD> by <agent>_
+
+## What the system is
+
+One paragraph. Plain language. The shape of the thing, not its features.
+
+## Users and their goals
+
+Bulleted list. Who uses it, what they're trying to do, what success looks like.
+
+## Bounded contexts
+
+| Context | Owns | Talks to | Doesn't talk to |
+|---|---|---|---|
+| <name> | <data + behavior> | <other contexts> | <forbidden> |
+
+(Single-context projects can omit this section.)
+
+## Core concepts
+
+Short glossary of the load-bearing nouns. **Bold** the term, then a one-line definition. Cross-link to `UBIQUITOUS_LANGUAGE.md` for fuller definitions.
+
+## Invariants
+
+Numbered list of things that must always be true. These are non-negotiable; violations are bugs.
+
+## Open questions
+
+Bulleted list. Things the team hasn't resolved yet. Each links to a workflow or ADR if applicable.
+```
+
+## Procedure
+
+### When invoked from a stage agent (typical)
+
+Stage agents run inside subagent contexts and **cannot call `AskUserQuestion`** (per the orchestrator contract in `.claude/skills/orchestrate/SKILL.md`). High-confidence, low-risk updates can be written inline; anything that needs human confirmation must be deferred to the main thread.
+
+1. Read the current `docs/CONTEXT.md` if it exists. If not, scaffold from the template above.
+2. Diff what the agent reports against the current map:
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Respect multi-context mode in domain-context updates**

This procedure always reads/scaffolds `docs/CONTEXT.md`, even though the same skill declares a multi-context layout (`docs/CONTEXT-MAP.md` + `docs/contexts/<name>.md`). In repositories that have switched to multi-context mode, following this step creates or updates the wrong file and introduces a second source of truth for context boundaries. Add a branch that targets `CONTEXT-MAP.md`/`docs/contexts/*.md` when multi-context mode is active.

Useful? React with 👍 / 👎.

### Review Comment 3144378015

- Author: chatgpt-codex-connector[bot]
- Path: .claude/skills/orchestrate/PHASES.md
- Line: 44
- Commit: 22f9939ead3678591e682ad392bd48771bc8e065
- Created: 2026-04-26T23:55:49Z
- Updated: 2026-04-26T23:55:49Z
- URL: https://github.com/Luis85/agentic-workflow/pull/2#discussion_r3144378015

```diff
@@ -0,0 +1,75 @@
+# Per-stage dispatch templates
+
+The orchestrate skill dispatches the existing `/spec:*` slash commands rather than calling subagents directly — the slash commands already wire the right agent and pass the right inputs. This file documents the **additional context** the orchestrator should pass when re-running a stage with user feedback or with cross-stage context.
+
+**How feedback is delivered.** Slash commands accept their feature slug as an argument; user feedback is *not* a CLI flag. Instead, the orchestrator delivers feedback as **conversational context in the same turn** as the slash command — the spawned stage subagent reads the surrounding conversation and treats explicit "Re-run with feedback: …" lines as constraint on its draft. State the feedback as a short paragraph immediately before invoking the slash command; do not embed it in the command's `$ARGUMENTS`.
+
+The slash commands are defined in `.claude/commands/spec/` and own the agent invocation. Do **not** duplicate their logic here — only document how to enrich them when re-dispatching.
+
+## Stage dispatch reference
+
+### Stage 1 — Idea (`/spec:idea`)
+- **Initial:** dispatch as-is once `workflow-state.md` exists.
+- **Re-run with feedback:** prepend the user's feedback to the dispatch as `Re-run with feedback: <text>`. The analyst will treat it as constraint on the new draft.
+
+### Stage 2 — Research (`/spec:research`)
+- **Initial:** dispatch as-is. The analyst reads `idea.md` open questions as the agenda.
+- **Re-run with feedback:** specify which research questions need deeper treatment.
+- **Suggested skills the analyst may pull:** `grill` (when interrogating ambiguity), `domain-context` (when discovering domain terms).
+
+### Stage 3 — Requirements (`/spec:requirements`)
+- **Initial:** dispatch as-is. The pm reads `research.md` recommendation as the starting point.
+- **Suggested skills:** `grill` (for non-functional requirement discovery), `ubiquitous-language` (whenever a new domain term lands in EARS clauses).
+- **Mandatory:** every functional requirement uses EARS notation per `docs/ears-notation.md`.
+- **Optional gate:** offer `/spec:clarify` after this stage if the user enabled it in Step 2.
+
+### Stage 4 — Design (`/spec:design`)
+- **Initial path A (default):** dispatch as-is. The slash command sequences ux → ui → architect.
+- **Initial path B (deep features):** if the user opted into `design-twice` in Step 5, dispatch `design-twice` first; pass its synthesis to `/spec:design` as additional context.
+- **Suggested skills:** `design-twice`, `record-decision` (when the architect identifies a hard-to-reverse choice).
+- **Optional gate:** offer `/spec:clarify` after this stage if the user enabled it.
+
+### Stage 5 — Specification (`/spec:specify`)
+- **Initial:** dispatch as-is.
+- **Re-run with feedback:** name the spec sections that need tightening.
+
+### Stage 6 — Tasks (`/spec:tasks`)
+- **Initial:** dispatch as-is.
+- **Suggested skills:** `tracer-bullet` (for vertical slicing).
+- **Optional gate:** offer `/spec:analyze` after this stage if the user enabled it. This is the strongest natural place for `/spec:analyze` — it cross-checks REQ → SPEC → T coverage.
+
+### Stage 7 — Implementation (`/spec:implement`)
+- **One task per dispatch.** `/spec:implement` is scoped to a single task per call (`.claude/commands/spec/implement.md` step 1). The dev agent does **not** walk the backlog inside one invocation; the orchestrator must loop dispatches until no ready implementation tasks remain.
+- **Initial dispatch:** read `tasks.md`, find the first ready task (dependencies satisfied per its `Blocked by:` field, no blockers, status `pending`), dispatch `/spec:implement <T-AREA-NNN>`. Wait for return.
+- **Loop:** after each task returns, mark its task status as `done` in `tasks.md`, re-scan for the next ready task in dependency order, dispatch again. Continue until either (a) all implementation tasks are `done` (advance to gate), (b) the next ready task is gated for human oversight (gate now), or (c) the dev agent reports `blocked` (escalate).
```

**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Check task outcome before marking it done**

The Stage 7 loop currently says to mark a task `done` immediately after every `/spec:implement` return, before handling the documented `blocked` outcome. In runs where the dev agent reports a blocker or incomplete execution, this will still advance task state and can make downstream stages (especially `/spec:test`) run against unfinished work. The loop should only mark `done` when the command explicitly completed the task successfully.

Useful? React with 👍 / 👎.

### Review Comment 3144378018

- Author: chatgpt-codex-connector[bot]
- Path: .claude/skills/orchestrate/RESUME.md
- Line: 63
- Commit: 22f9939ead3678591e682ad392bd48771bc8e065
- Created: 2026-04-26T23:55:49Z
- Updated: 2026-04-26T23:55:49Z
- URL: https://github.com/Luis85/agentic-workflow/pull/2#discussion_r3144378018

```diff
@@ -0,0 +1,63 @@
+# Resume protocol
+
+The orchestrate skill must survive crashes, branch switches, and long pauses. State lives in `specs/<slug>/workflow-state.md` (per `templates/workflow-state-template.md`); resuming is a matter of reading that file and picking the next pending stage.
+
+The canonical workflow `status` enum is **`active | blocked | paused | done`** (set in the YAML frontmatter). Do not invent values outside this enum — other commands and skills parse state using the documented schema.
+
+## Detection
+
+On invocation, list candidate features:
+
+```bash
+for f in specs/*/workflow-state.md; do
+  [ -f "$f" ] || continue
+  slug=$(basename "$(dirname "$f")")
+  status=$(awk '/^status:/ {print $2}' "$f" | head -1)
+  stage=$(awk '/^current_stage:/ {print $2}' "$f" | head -1)
+  updated=$(awk '/^last_updated:/ {print $2}' "$f" | head -1)
+  printf "%-40s %-12s %-15s %s\n" "$slug" "$status" "$stage" "$updated"
+done
+```
+
+How to treat each status:
+
+- **`active`** — resumable. Default candidate for "what's next?".
+- **`paused`** — resumable. The user explicitly paused; the orchestrator's pause gate sets this.
+- **`blocked`** — surface the blocker (from the `## Blocks` section) and ask the user whether to proceed anyway, address the blocker, or pause.
+- **`done`** — do **not** auto-resume; `/spec:retro` set this when the workflow finished. Offer "start new feature" instead. If the user explicitly types the slug, ask whether they want to amend (start a related new workflow) or just inspect.
+
+## Decision flow
+
+The picker considers all **resumable** statuses (`active`, `paused`, `blocked`) — never just `active`. A user who paused a feature and later asks "what's next?" must see it offered.
+
+1. **One resumable feature, no `$ARGUMENTS`:** offer to resume it as the recommended option (annotate with its current status), plus "Start new feature" alternative.
+2. **Multiple resumable features:** list each as an `AskUserQuestion` option (annotated with status), sorted by `last_updated` desc. If there are >4, offer the top 3 plus "Start new feature". Sort `active` ahead of `paused`, and `paused` ahead of `blocked` when `last_updated` ties.
+3. **`$ARGUMENTS` matches a known slug:** resume that one without asking, regardless of resumable status. (For `done` slugs, follow the `done` rule above and confirm intent first.)
+4. **`$ARGUMENTS` is a goal phrase, no match:** propose deriving a slug and starting fresh.
+5. **No resumable features and no `$ARGUMENTS`:** ask for the goal.
+
+## On resume
+
+After picking a feature to resume:
+
+1. Read the full `workflow-state.md` and report a one-line summary to the user (current stage, status, last agent, last update).
+2. Read the most recent stage's artifact to confirm it actually completed (don't trust state alone — the file may have been deleted or edited).
+3. Determine the next pending stage from the **YAML `artifacts:` map in the frontmatter** (the canonical machine-readable source per `templates/workflow-state-template.md` line 8). The human-readable status table below the frontmatter is a *view* and may drift; if the table and the frontmatter disagree, trust the frontmatter and surface the inconsistency to the user. Walk the `artifacts:` map in stage order, treating `complete` and `skipped` as passable; the next stage is the one whose owning artifact(s) are still `pending`, `in-progress`, or `blocked`.
+4. Ask via `AskUserQuestion`: `Continue from <next stage>` (Recommended) / `Re-run <current stage>` / `Run /spec:analyze first` / `Pause`.
+5. On Continue, jump to Step 4 of `SKILL.md`. On Re-run, dispatch the current stage's slash command with feedback. On Pause, set `status: paused` in `workflow-state.md` and stop. (To abandon a feature outright, the user can delete the `specs/<slug>/` folder manually — the schema does not include a `cancelled` status.)
+
+## What not to do on resume
+
+- **Don't** re-run earlier stages "to refresh context" — the stage subagent reads upstream artifacts itself.
+- **Don't** silently skip a stage that the upstream marked `pending` — confirm with the user.
+- **Don't** mutate `workflow-state.md` beyond the orchestrator-owned `status` field and free-form `## Hand-off notes` appends; stage transitions and artifact-status updates are owned by the slash commands.
+- **Don't** invent frontmatter fields outside the schema (`active | blocked | paused | done` for workflow status; `pending | in-progress | complete | skipped | blocked` for artifact status).
+- **Don't** auto-resume a `done` feature even if the user types its slug — confirm whether they want to amend or start a related new one.
+
+## Crash recovery
+
+If an artifact in `workflow-state.md` shows `in-progress` but the file was never written and `last_updated` is older than the typical stage runtime (~1 hour), assume the previous orchestrator run crashed mid-stage. Surface this to the user:
+
+> "The last run appears to have crashed during `<stage>` at `<timestamp>`. Do you want to re-run it from scratch, or has work since been done that I should re-detect?"
+
+Offer: `Re-run <stage>` (Recommended) / `Mark artifact complete and continue` (only if the user can confirm the artifact really is done — flips that artifact's status from `in-progress` to `complete`) / `Inspect manually first`.
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Do not offer "mark complete" when artifact file is missing**

This recovery branch is entered when the artifact is `in-progress` but the file was never written, yet it still offers `Mark artifact complete and continue`. Choosing that path can leave `workflow-state.md` claiming completion without any artifact on disk, and resume logic later trusts artifact statuses to pick the next stage, which can advance the workflow with missing required inputs. The safe options here are re-run or manual inspection/reconstruction, not direct completion.

Useful? React with 👍 / 👎.

### Review Comment 3144386787

- Author: chatgpt-codex-connector[bot]
- Path: .claude/skills/domain-context/SKILL.md
- Line: 85
- Commit: d2b360dfa75e29b99dbf4d9880e2b01a67341b66
- Created: 2026-04-27T00:03:23Z
- Updated: 2026-04-27T00:03:23Z
- URL: https://github.com/Luis85/agentic-workflow/pull/2#discussion_r3144386787

```diff
@@ -0,0 +1,99 @@
+---
+name: domain-context
+description: Maintain a living domain context map at docs/CONTEXT.md (or scoped contexts under docs/contexts/) — the project's shared mental model of what the system is, who its users are, what bounded contexts exist, and how they relate. Lazily creates the file on first need. Use when a stage agent discovers a new domain concept, when a context boundary shifts, or whenever the user mentions "domain model", "context map", or "bounded context".
+argument-hint: [optional context name for multi-context repos]
+---
+
+# Domain context
+
+After Pocock's `domain-model` skill and Evans's bounded-context concept. `docs/CONTEXT.md` is a single page that tells any new agent (or human) what the system is *about*. It evolves additively across workflows.
+
+## File layout
+
+### Single-context project
+
+```
+docs/CONTEXT.md
+```
+
+### Multi-context project (microservices, multi-product, etc.)
+
+```
+docs/CONTEXT-MAP.md          # the relationships between contexts
+docs/contexts/<name>.md      # one file per bounded context
+```
+
+The orchestrator decides single vs multi by counting distinct domains in `docs/steering/product.md`. Default is single until evidence suggests otherwise.
+
+## CONTEXT.md format
+
+```markdown
+# Domain context
+
+_Last updated: <YYYY-MM-DD> by <agent>_
+
+## What the system is
+
+One paragraph. Plain language. The shape of the thing, not its features.
+
+## Users and their goals
+
+Bulleted list. Who uses it, what they're trying to do, what success looks like.
+
+## Bounded contexts
+
+| Context | Owns | Talks to | Doesn't talk to |
+|---|---|---|---|
+| <name> | <data + behavior> | <other contexts> | <forbidden> |
+
+(Single-context projects can omit this section.)
+
+## Core concepts
+
+Short glossary of the load-bearing nouns. **Bold** the term, then a one-line definition. Cross-link to `UBIQUITOUS_LANGUAGE.md` for fuller definitions.
+
+## Invariants
+
+Numbered list of things that must always be true. These are non-negotiable; violations are bugs.
+
+## Open questions
+
+Bulleted list. Things the team hasn't resolved yet. Each links to a workflow or ADR if applicable.
+```
+
+## Procedure
+
+### When invoked from a stage agent (typical)
+
+Stage agents run inside subagent contexts and **cannot call `AskUserQuestion`** (per the orchestrator contract in `.claude/skills/orchestrate/SKILL.md`). High-confidence, low-risk updates can be written inline; anything that needs human confirmation must be deferred to the main thread.
+
+1. **Detect mode and target file.** Single-context vs. multi-context is determined by what already exists on disk:
+   - If `docs/CONTEXT-MAP.md` exists, this repo is in **multi-context mode**. Determine which bounded context the agent's update belongs to (cite it explicitly — if the agent didn't, ask via the `[CONTEXT-CONFIRM]` flag pattern below). The target file is `docs/contexts/<name>.md` for context-scoped updates, or `docs/CONTEXT-MAP.md` for cross-context relationships. Never write to `docs/CONTEXT.md` in multi-context mode — it should not exist.
+   - Else if `docs/CONTEXT.md` exists, this repo is in **single-context mode**; that file is the target.
+   - Else (no context file exists yet), default to **single-context mode** and scaffold `docs/CONTEXT.md` from the template above. To switch later to multi-context, the architect files an ADR migrating the file (lazy migration: `docs/CONTEXT.md` → `docs/CONTEXT-MAP.md` plus a per-context split).
+2. Diff what the agent reports against the current map:
+   - **New term coined?** Write inline to `Core concepts`.
+   - **Open question resolved?** Move from `Open questions` to wherever the answer landed (typically `Core concepts` or `Invariants`).
+   - **New invariant discovered?** Write a draft entry to `Invariants` and **flag for the orchestrator** — return a one-line `[CONTEXT-CONFIRM] new invariant: <text>` line in the agent's summary. The orchestrator will run a single `AskUserQuestion` in the main thread and finalize.
+   - **Context boundary changed?** Same flag pattern — write the proposed change inline (or stage it as a code-fenced block in the agent's summary) and return `[CONTEXT-CONFIRM] boundary change: <text>` for the orchestrator to confirm. Do not call `AskUserQuestion` from the subagent.
+3. Update `Last updated` and `by` in the file you actually wrote to (not the wrong layout's file).
+4. Append a dated one-line entry to the active feature's `workflow-state.md` `## Hand-off notes` free-form section noting which context file was updated (no frontmatter additions — the schema is fixed).
+
+### When invoked directly by the user
+
+Run a `grill` session focused on the current state of `CONTEXT.md`:
+
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Handle multi-context mode in direct domain-context runs**

The direct-invocation branch still hard-codes `CONTEXT.md`, so in repositories already using multi-context layout (`docs/CONTEXT-MAP.md` + `docs/contexts/*.md`) this path can update or recreate the wrong file and split domain truth across two locations. Even though the stage-agent path now detects mode, this direct-user path should apply the same detection before deciding which context files to grill/update.

Useful? React with 👍 / 👎.

### Review Comment 3144386788

- Author: chatgpt-codex-connector[bot]
- Path: .claude/skills/record-decision/SKILL.md
- Line: 54
- Commit: d2b360dfa75e29b99dbf4d9880e2b01a67341b66
- Created: 2026-04-27T00:03:23Z
- Updated: 2026-04-27T00:03:23Z
- URL: https://github.com/Luis85/agentic-workflow/pull/2#discussion_r3144386788

```diff
@@ -0,0 +1,75 @@
+---
+name: record-decision
+description: File a new Architecture Decision Record (ADR) under docs/adr/ for a hard-to-reverse decision. Wraps the existing /adr:new command with guidance on when an ADR is warranted, what to capture, and how to link it back to the workflow. Use when the user wants to record a decision, file an ADR, document a trade-off, or whenever a stage agent flags an irreversible architectural choice.
+argument-hint: <one-line decision title>
+---
+
+# Record decision (ADR)
+
+ADRs are for **decisions you'd regret silently changing later**. Not every choice deserves one. After Nygard's ADR pattern, Pocock's `domain-model`/`improve-codebase-architecture` ADR discipline, and our own `templates/adr-template.md`.
+
+## When to file an ADR
+
+File an ADR when **all three** are true:
+
+1. The decision is **hard to reverse** — undoing it costs days or weeks of rework, or breaks public contracts.
+2. It is the result of a **real trade-off** — there are at least two reasonable alternatives, and the choice is non-obvious without context.
+3. Future readers will be **surprised** without it — they'd ask "why did they do it this way?"
+
+Examples that qualify:
+- Choosing event sourcing over CRUD.
+- Adopting a particular framework with deep API coupling.
+- Picking a deployment topology (monolith vs. microservices).
+- Mandating a notation (e.g. ADR 0003 — adopting EARS).
+
+Examples that don't qualify:
+- Choice of variable name.
+- Local refactor.
+- Anything fully reversible in <1 day.
+- Anything obvious from the spec.
+
+## When NOT to file an ADR
+
+- The decision is implicit in the constitution or steering files. Cite those instead.
+- It's a stage artifact (PRD, design, spec). Those *are* the decision record for what to build; ADRs are for *how*.
+- The decision is project-specific to one feature. Document it inline in `specs/<slug>/design.md`.
+- You're tempted to ADR every choice. ADR fatigue dilutes the signal — the seed ADRs (0001–0003) set the bar.
+
+## Procedure
+
+1. **Confirm the decision is ADR-worthy** against the three criteria above. If two of three fail, decline and recommend inline documentation.
+2. **Pick the next ADR number** — find the highest number under `docs/adr/` and add 1, zero-padded to 4 digits.
+3. **Invoke `/adr:new "<title>"`**. The slash command scaffolds `docs/adr/NNNN-<slug>.md` from `templates/adr-template.md`.
+4. **Fill the ADR** with:
+   - **Status**: Proposed → Accepted (after gate) → Superseded (later).
+   - **Context**: what forces are at play. Cite upstream artifacts (`specs/<slug>/design.md`, `docs/CONTEXT.md`).
+   - **Decision**: what we're doing. One paragraph.
+   - **Alternatives considered**: at least two real alternatives with one-paragraph trade-off each.
+   - **Consequences**: positive, negative, and neutral. The negative ones are the load-bearing part.
+5. **Link back** — append a dated line to the `## Hand-off notes` free-form section of `specs/<slug>/workflow-state.md` recording the ADR path (e.g. `2026-04-26 (architect): filed ADR-0007 — adopt event sourcing for billing`), and add the ADR path to the active stage artifact's "Decisions" section. Do not introduce an `adrs:` frontmatter key — the workflow-state schema is fixed.
+
+## After filing
+
+- Notify the orchestrator that an ADR was filed; the orchestrator records the ADR path as a dated line in the `## Hand-off notes` section of `workflow-state.md` (no schema fields are added).
+- **ADR bodies are immutable from creation** (per ADR-0001: "ADRs are immutable. Changes are made by superseding, not editing."). Only the YAML `status` field (`proposed` → `accepted` → `deprecated` → `superseded by ADR-NNNN`, all lowercase per `templates/adr-template.md`) and the `superseded-by` / `supersedes` pointers may change after the file is written. Rationale, context, decision text, alternatives, and consequences are frozen.
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Keep `supersedes` immutable after ADR creation**

This rule allows changing both `superseded-by` and `supersedes` after an ADR is written, but the repo contract only allows mutating the predecessor ADR's `status` and `superseded-by` pointer. Permitting post-hoc edits to `supersedes` enables rewriting decision lineage and weakens the audit trail that ADR immutability is meant to preserve.

Useful? React with 👍 / 👎.

### Review Comment 3144406734

- Author: chatgpt-codex-connector[bot]
- Path: .claude/skills/record-decision/SKILL.md
- Line: 42
- Commit: d2b360dfa75e29b99dbf4d9880e2b01a67341b66
- Created: 2026-04-27T00:19:31Z
- Updated: 2026-04-27T00:19:31Z
- URL: https://github.com/Luis85/agentic-workflow/pull/2#discussion_r3144406734

```diff
@@ -0,0 +1,75 @@
+---
+name: record-decision
+description: File a new Architecture Decision Record (ADR) under docs/adr/ for a hard-to-reverse decision. Wraps the existing /adr:new command with guidance on when an ADR is warranted, what to capture, and how to link it back to the workflow. Use when the user wants to record a decision, file an ADR, document a trade-off, or whenever a stage agent flags an irreversible architectural choice.
+argument-hint: <one-line decision title>
+---
+
+# Record decision (ADR)
+
+ADRs are for **decisions you'd regret silently changing later**. Not every choice deserves one. After Nygard's ADR pattern, Pocock's `domain-model`/`improve-codebase-architecture` ADR discipline, and our own `templates/adr-template.md`.
+
+## When to file an ADR
+
+File an ADR when **all three** are true:
+
+1. The decision is **hard to reverse** — undoing it costs days or weeks of rework, or breaks public contracts.
+2. It is the result of a **real trade-off** — there are at least two reasonable alternatives, and the choice is non-obvious without context.
+3. Future readers will be **surprised** without it — they'd ask "why did they do it this way?"
+
+Examples that qualify:
+- Choosing event sourcing over CRUD.
+- Adopting a particular framework with deep API coupling.
+- Picking a deployment topology (monolith vs. microservices).
+- Mandating a notation (e.g. ADR 0003 — adopting EARS).
+
+Examples that don't qualify:
+- Choice of variable name.
+- Local refactor.
+- Anything fully reversible in <1 day.
+- Anything obvious from the spec.
+
+## When NOT to file an ADR
+
+- The decision is implicit in the constitution or steering files. Cite those instead.
+- It's a stage artifact (PRD, design, spec). Those *are* the decision record for what to build; ADRs are for *how*.
+- The decision is project-specific to one feature. Document it inline in `specs/<slug>/design.md`.
+- You're tempted to ADR every choice. ADR fatigue dilutes the signal — the seed ADRs (0001–0003) set the bar.
+
+## Procedure
+
+1. **Confirm the decision is ADR-worthy** against the three criteria above. If two of three fail, decline and recommend inline documentation.
+2. **Pick the next ADR number** — find the highest number under `docs/adr/` and add 1, zero-padded to 4 digits.
+3. **Invoke `/adr:new "<title>"`**. The slash command scaffolds `docs/adr/NNNN-<slug>.md` from `templates/adr-template.md`.
```

**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Route ADR scaffolding through orchestrator for subagent runs**

This step requires invoking `/adr:new`, but stage subagents are explicitly documented as unable to run slash commands (for example, `.claude/agents/architect.md` says not to call `/adr:new` from subagent context). Because this skill is positioned for architect/stage-agent use, following it during `/spec:design` will fail at ADR creation time and can leave required architecture decisions undocumented; the flow should hand off ADR creation to the orchestrator/main thread (or provide a subagent-safe direct-file path).

Useful? React with 👍 / 👎.

### Review Comment 3144406736

- Author: chatgpt-codex-connector[bot]
- Path: .claude/commands/spec/research.md
- Line: 12
- Commit: d2b360dfa75e29b99dbf4d9880e2b01a67341b66
- Created: 2026-04-27T00:19:31Z
- Updated: 2026-04-27T00:19:31Z
- URL: https://github.com/Luis85/agentic-workflow/pull/2#discussion_r3144406736

```diff
@@ -9,7 +9,7 @@ model: sonnet
 
 Run **stage 2 — Research**.
 
-1. Resolve slug; verify `specs/<slug>/idea.md` exists and is `complete`. If not, escalate.
+1. Resolve slug; verify `specs/<slug>/idea.md` exists and is `complete`. (Lean depth produces a stub marked `complete`; Spike depth never invokes this command since stages 3+ are not dispatched.) If `pending`, `in-progress`, `blocked`, or `skipped`, escalate.
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Remove contradictory Spike guidance from stage-2 research command**

This preflight note says Spike depth never invokes `/spec:research`, but Spike is defined elsewhere in this change as an **Idea + Research** flow. That contradiction can cause orchestrator/agent behavior that skips Stage 2 in Spike runs, leaving `research.md` absent in the very mode that is supposed to produce research output.

Useful? React with 👍 / 👎.

## Raw API Payload

<details>
<summary>JSON snapshot</summary>

```json
{
  "type": "pull_request",
  "item": {
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/2",
    "id": 3586648633,
    "node_id": "PR_kwDOSNUxQM7Vx-o5",
    "html_url": "https://github.com/Luis85/agentic-workflow/pull/2",
    "diff_url": "https://github.com/Luis85/agentic-workflow/pull/2.diff",
    "patch_url": "https://github.com/Luis85/agentic-workflow/pull/2.patch",
    "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2",
    "number": 2,
    "state": "closed",
    "locked": false,
    "title": "Spec Kit v0.2 — Skills layer + sink catalog",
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
    "body": "## Summary\n\nAdds a mattpocock-style **skills layer** on top of the v0.1 Spec Kit foundation (PR #1), plus a single doc cataloging the full markdown sink. All net-new — no edits to the v0.1 surface beyond `README.md` (adds Skills row + bumps version) and `CLAUDE.md` (surfaces `orchestrate` as the recommended entry).\n\n> **PR base = `claude/spec-kit-foundation-h0Faq`** so the diff stays focused (14 files). Re-target to `main` after PR #1 merges.\n\n## What's added\n\n### `.claude/skills/orchestrate/` — the conductor\n\nNatural-language entry to the existing 11-stage workflow. Triggers on phrases like \"let's start a feature\", \"drive this end-to-end\", \"what's next?\", or `/orchestrate <goal>`.\n\n- Reads `specs/<slug>/workflow-state.md` to detect resume vs. fresh start.\n- Batches **one** `AskUserQuestion` to capture slug, area code, depth (Standard/Lean/Spike), and opt-in gates.\n- Dispatches the existing `/spec:*` slash commands per stage — never duplicates their work.\n- Gates between stages with a single `AskUserQuestion`: continue / pause / re-run with feedback / skip next.\n- Crash-safe resume protocol against `workflow-state.md`.\n\nReferences split into `PHASES.md` (per-stage dispatch context) and `RESUME.md` (resume protocol) per Pocock's progressive-disclosure pattern.\n\n### Practice skills (used by stage agents, mattpocock-style)\n\n| Skill | Purpose | Used by |\n|---|---|---|\n| `grill/` | One-question-at-a-time interview primitive | `/spec:clarify`, analyst, pm, architect |\n| `design-twice/` | Parallel divergent design via `Task` tool (Ousterhout) | stage 4 |\n| `tracer-bullet/` | Vertical-slice planning, refuses horizontal slices | planner, stage 6 |\n| `tdd-cycle/` | Strict red → green → refactor with anti-pattern guards | dev, stage 7 |\n| `record-decision/` | When/how to file an ADR; wraps `/adr:new` | architect + any agent on flag |\n\n### Cross-cutting sink skills (lazy)\n\n| Skill | Output |\n|---|---|\n| `domain-context/` | `docs/CONTEXT.md` (or `CONTEXT-MAP.md` + `contexts/<name>.md` for multi-context projects) |\n| `ubiquitous-language/` | `docs/UBIQUITOUS_LANGUAGE.md` — single canonical glossary |\n\nBoth follow Pocock's lazy-creation discipline: file appears on first need, never pre-scaffolded.\n\n### `docs/sink.md` — single source of truth for markdown outputs\n\nCatalogs **every** markdown artifact: workflow-scoped (`specs/<slug>/*.md`), cross-cutting (`docs/adr/`, `docs/CONTEXT.md`, `docs/UBIQUITOUS_LANGUAGE.md`), governance (`memory/constitution.md`, `docs/steering/*`), and tooling (`.claude/{agents,commands,skills}/`). Documents ownership, eager vs. lazy, immutability rules, naming conventions, and the read order for any subagent starting a stage.\n\n### `.claude/skills/README.md`\n\nCatalog of all skills with trigger phrases and authoring guide for new skills.\n\n## Design choices\n\n- **Skills complement, don't replace.** Commands stay the explicit entry; subagents stay the scoped specialists; skills add (a) a conversational orchestrator, (b) reusable practice bundles, (c) lazy cross-cutting sinks. Zero duplication of existing spec-kit logic.\n- **`AskUserQuestion` only in the main thread.** Subagents cannot ask the user (per Anthropic docs) — the orchestrator does all gating and clarification up front and between stages. This shape is enforced by `SKILL.md`'s constraints section.\n- **Sink already existed; the doc didn't.** v0.1 already defined `specs/<slug>/`, `docs/adr/`, `docs/steering/`, `templates/`. v0.2 adds the lazy `CONTEXT.md` / `UBIQUITOUS_LANGUAGE.md` files (Pocock pattern) and one doc that catalogs the whole sink in one place.\n- **Progressive disclosure.** Each `SKILL.md` ≤200 lines; deeper material lives in sibling `REFERENCE.md` files. Description format follows Pocock's \"capability sentence + Use when… sentence\" rule.\n\n## Sources\n\nBuilt on research into:\n\n- [mattpocock/skills](https://github.com/mattpocock/skills) — `grill-me`, `to-prd`, `to-issues`, `domain-model`, `design-an-interface`, `improve-codebase-architecture`, `tdd`\n- [obra/superpowers](https://github.com/obra/superpowers) — orchestrator + worker patterns, dispatching-parallel-agents\n- [Anthropic — Building effective agents](https://www.anthropic.com/engineering/building-effective-agents) — prompt chaining + orchestrator-workers\n- [Claude Code skills docs](https://code.claude.com/docs/en/skills) and [subagents docs](https://code.claude.com/docs/en/sub-agents)\n\n## Test plan\n\n- [ ] Read `.claude/skills/README.md` — does the catalog match what's in the folder?\n- [ ] Read `.claude/skills/orchestrate/SKILL.md` — does the procedure read as a single, complete loop?\n- [ ] Read `docs/sink.md` — does every artifact path actually exist (or have a clear lazy-creation owner)?\n- [ ] Open one practice skill (e.g. `tdd-cycle/SKILL.md`) — does it stand on its own as guidance for an agent that's never seen it?\n- [ ] Confirm `CLAUDE.md` still surfaces both entry modes (orchestrate skill + manual `/spec:*`).\n- [ ] In a real session, try saying \"let's start a feature\" and confirm the orchestrate skill auto-triggers.\n\nhttps://claude.ai/code/session_01PTc1UHovmBA1Psbd3719KD\n\n---\n_Generated by [Claude Code](https://claude.ai/code/session_01PTc1UHovmBA1Psbd3719KD)_",
    "created_at": "2026-04-26T22:54:33Z",
    "updated_at": "2026-04-27T20:48:24Z",
    "closed_at": "2026-04-27T00:14:14Z",
    "merged_at": "2026-04-27T00:14:14Z",
    "merge_commit_sha": "09ec8e23592f1c774f6a7613f2d7b0a634e14a55",
    "assignees": [],
    "requested_reviewers": [],
    "requested_teams": [],
    "labels": [],
    "milestone": null,
    "draft": false,
    "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/2/commits",
    "review_comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/2/comments",
    "review_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2/comments",
    "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/d2b360dfa75e29b99dbf4d9880e2b01a67341b66",
    "head": {
      "label": "Luis85:claude/orchestrator-workflow-subagents-pAZox",
      "ref": "claude/orchestrator-workflow-subagents-pAZox",
      "sha": "d2b360dfa75e29b99dbf4d9880e2b01a67341b66",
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
      "sha": "52ea0727b783f80276ac7426e7e8b7566f9b2785",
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
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/2"
      },
      "html": {
        "href": "https://github.com/Luis85/agentic-workflow/pull/2"
      },
      "issue": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2"
      },
      "comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2/comments"
      },
      "review_comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/2/comments"
      },
      "review_comment": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}"
      },
      "commits": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/2/commits"
      },
      "statuses": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/d2b360dfa75e29b99dbf4d9880e2b01a67341b66"
      }
    },
    "author_association": "OWNER",
    "auto_merge": null,
    "assignee": null,
    "active_lock_reason": null,
    "commits": 1,
    "changed_files": 21,
    "additions": 1067,
    "deletions": 39
  },
  "comments": [],
  "events": [
    {
      "id": 25093269030,
      "node_id": "REFE_lADOSNUxQM8AAAABAjhT2M8AAAAF16zmJg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25093269030",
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
      "commit_id": "49eed00ab456fb364073757b62ddaa4c60378d52",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/49eed00ab456fb364073757b62ddaa4c60378d52",
      "created_at": "2026-05-02T11:43:05Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/2",
        "id": 4332213208,
        "node_id": "PR_kwDOSNUxQM7Vx-o5",
        "number": 2,
        "title": "Spec Kit v0.2 — Skills layer + sink catalog",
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
        "created_at": "2026-04-26T22:54:33Z",
        "updated_at": "2026-04-27T20:48:24Z",
        "closed_at": "2026-04-27T00:14:14Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/2",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/2",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/2.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/2.patch",
          "merged_at": "2026-04-27T00:14:14Z"
        },
        "body": "## Summary\n\nAdds a mattpocock-style **skills layer** on top of the v0.1 Spec Kit foundation (PR #1), plus a single doc cataloging the full markdown sink. All net-new — no edits to the v0.1 surface beyond `README.md` (adds Skills row + bumps version) and `CLAUDE.md` (surfaces `orchestrate` as the recommended entry).\n\n> **PR base = `claude/spec-kit-foundation-h0Faq`** so the diff stays focused (14 files). Re-target to `main` after PR #1 merges.\n\n## What's added\n\n### `.claude/skills/orchestrate/` — the conductor\n\nNatural-language entry to the existing 11-stage workflow. Triggers on phrases like \"let's start a feature\", \"drive this end-to-end\", \"what's next?\", or `/orchestrate <goal>`.\n\n- Reads `specs/<slug>/workflow-state.md` to detect resume vs. fresh start.\n- Batches **one** `AskUserQuestion` to capture slug, area code, depth (Standard/Lean/Spike), and opt-in gates.\n- Dispatches the existing `/spec:*` slash commands per stage — never duplicates their work.\n- Gates between stages with a single `AskUserQuestion`: continue / pause / re-run with feedback / skip next.\n- Crash-safe resume protocol against `workflow-state.md`.\n\nReferences split into `PHASES.md` (per-stage dispatch context) and `RESUME.md` (resume protocol) per Pocock's progressive-disclosure pattern.\n\n### Practice skills (used by stage agents, mattpocock-style)\n\n| Skill | Purpose | Used by |\n|---|---|---|\n| `grill/` | One-question-at-a-time interview primitive | `/spec:clarify`, analyst, pm, architect |\n| `design-twice/` | Parallel divergent design via `Task` tool (Ousterhout) | stage 4 |\n| `tracer-bullet/` | Vertical-slice planning, refuses horizontal slices | planner, stage 6 |\n| `tdd-cycle/` | Strict red → green → refactor with anti-pattern guards | dev, stage 7 |\n| `record-decision/` | When/how to file an ADR; wraps `/adr:new` | architect + any agent on flag |\n\n### Cross-cutting sink skills (lazy)\n\n| Skill | Output |\n|---|---|\n| `domain-context/` | `docs/CONTEXT.md` (or `CONTEXT-MAP.md` + `contexts/<name>.md` for multi-context projects) |\n| `ubiquitous-language/` | `docs/UBIQUITOUS_LANGUAGE.md` — single canonical glossary |\n\nBoth follow Pocock's lazy-creation discipline: file appears on first need, never pre-scaffolded.\n\n### `docs/sink.md` — single source of truth for markdown outputs\n\nCatalogs **every** markdown artifact: workflow-scoped (`specs/<slug>/*.md`), cross-cutting (`docs/adr/`, `docs/CONTEXT.md`, `docs/UBIQUITOUS_LANGUAGE.md`), governance (`memory/constitution.md`, `docs/steering/*`), and tooling (`.claude/{agents,commands,skills}/`). Documents ownership, eager vs. lazy, immutability rules, naming conventions, and the read order for any subagent starting a stage.\n\n### `.claude/skills/README.md`\n\nCatalog of all skills with trigger phrases and authoring guide for new skills.\n\n## Design choices\n\n- **Skills complement, don't replace.** Commands stay the explicit entry; subagents stay the scoped specialists; skills add (a) a conversational orchestrator, (b) reusable practice bundles, (c) lazy cross-cutting sinks. Zero duplication of existing spec-kit logic.\n- **`AskUserQuestion` only in the main thread.** Subagents cannot ask the user (per Anthropic docs) — the orchestrator does all gating and clarification up front and between stages. This shape is enforced by `SKILL.md`'s constraints section.\n- **Sink already existed; the doc didn't.** v0.1 already defined `specs/<slug>/`, `docs/adr/`, `docs/steering/`, `templates/`. v0.2 adds the lazy `CONTEXT.md` / `UBIQUITOUS_LANGUAGE.md` files (Pocock pattern) and one doc that catalogs the whole sink in one place.\n- **Progressive disclosure.** Each `SKILL.md` ≤200 lines; deeper material lives in sibling `REFERENCE.md` files. Description format follows Pocock's \"capability sentence + Use when… sentence\" rule.\n\n## Sources\n\nBuilt on research into:\n\n- [mattpocock/skills](https://github.com/mattpocock/skills) — `grill-me`, `to-prd`, `to-issues`, `domain-model`, `design-an-interface`, `improve-codebase-architecture`, `tdd`\n- [obra/superpowers](https://github.com/obra/superpowers) — orchestrator + worker patterns, dispatching-parallel-agents\n- [Anthropic — Building effective agents](https://www.anthropic.com/engineering/building-effective-agents) — prompt chaining + orchestrator-workers\n- [Claude Code skills docs](https://code.claude.com/docs/en/skills) and [subagents docs](https://code.claude.com/docs/en/sub-agents)\n\n## Test plan\n\n- [ ] Read `.claude/skills/README.md` — does the catalog match what's in the folder?\n- [ ] Read `.claude/skills/orchestrate/SKILL.md` — does the procedure read as a single, complete loop?\n- [ ] Read `docs/sink.md` — does every artifact path actually exist (or have a clear lazy-creation owner)?\n- [ ] Open one practice skill (e.g. `tdd-cycle/SKILL.md`) — does it stand on its own as guidance for an agent that's never seen it?\n- [ ] Confirm `CLAUDE.md` still surfaces both entry modes (orchestrate skill + manual `/spec:*`).\n- [ ] In a real session, try saying \"let's start a feature\" and confirm the orchestrate skill auto-triggers.\n\nhttps://claude.ai/code/session_01PTc1UHovmBA1Psbd3719KD\n\n---\n_Generated by [Claude Code](https://claude.ai/code/session_01PTc1UHovmBA1Psbd3719KD)_",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25085724969,
      "node_id": "REFE_lADOSNUxQM8AAAABAjhT2M8AAAAF1znJKQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25085724969",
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
      "commit_id": "6c7ae34188451fd1e79f8576903d0f84a5c2664e",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/6c7ae34188451fd1e79f8576903d0f84a5c2664e",
      "created_at": "2026-05-01T23:55:57Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/2",
        "id": 4332213208,
        "node_id": "PR_kwDOSNUxQM7Vx-o5",
        "number": 2,
        "title": "Spec Kit v0.2 — Skills layer + sink catalog",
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
        "created_at": "2026-04-26T22:54:33Z",
        "updated_at": "2026-04-27T20:48:24Z",
        "closed_at": "2026-04-27T00:14:14Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/2",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/2",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/2.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/2.patch",
          "merged_at": "2026-04-27T00:14:14Z"
        },
        "body": "## Summary\n\nAdds a mattpocock-style **skills layer** on top of the v0.1 Spec Kit foundation (PR #1), plus a single doc cataloging the full markdown sink. All net-new — no edits to the v0.1 surface beyond `README.md` (adds Skills row + bumps version) and `CLAUDE.md` (surfaces `orchestrate` as the recommended entry).\n\n> **PR base = `claude/spec-kit-foundation-h0Faq`** so the diff stays focused (14 files). Re-target to `main` after PR #1 merges.\n\n## What's added\n\n### `.claude/skills/orchestrate/` — the conductor\n\nNatural-language entry to the existing 11-stage workflow. Triggers on phrases like \"let's start a feature\", \"drive this end-to-end\", \"what's next?\", or `/orchestrate <goal>`.\n\n- Reads `specs/<slug>/workflow-state.md` to detect resume vs. fresh start.\n- Batches **one** `AskUserQuestion` to capture slug, area code, depth (Standard/Lean/Spike), and opt-in gates.\n- Dispatches the existing `/spec:*` slash commands per stage — never duplicates their work.\n- Gates between stages with a single `AskUserQuestion`: continue / pause / re-run with feedback / skip next.\n- Crash-safe resume protocol against `workflow-state.md`.\n\nReferences split into `PHASES.md` (per-stage dispatch context) and `RESUME.md` (resume protocol) per Pocock's progressive-disclosure pattern.\n\n### Practice skills (used by stage agents, mattpocock-style)\n\n| Skill | Purpose | Used by |\n|---|---|---|\n| `grill/` | One-question-at-a-time interview primitive | `/spec:clarify`, analyst, pm, architect |\n| `design-twice/` | Parallel divergent design via `Task` tool (Ousterhout) | stage 4 |\n| `tracer-bullet/` | Vertical-slice planning, refuses horizontal slices | planner, stage 6 |\n| `tdd-cycle/` | Strict red → green → refactor with anti-pattern guards | dev, stage 7 |\n| `record-decision/` | When/how to file an ADR; wraps `/adr:new` | architect + any agent on flag |\n\n### Cross-cutting sink skills (lazy)\n\n| Skill | Output |\n|---|---|\n| `domain-context/` | `docs/CONTEXT.md` (or `CONTEXT-MAP.md` + `contexts/<name>.md` for multi-context projects) |\n| `ubiquitous-language/` | `docs/UBIQUITOUS_LANGUAGE.md` — single canonical glossary |\n\nBoth follow Pocock's lazy-creation discipline: file appears on first need, never pre-scaffolded.\n\n### `docs/sink.md` — single source of truth for markdown outputs\n\nCatalogs **every** markdown artifact: workflow-scoped (`specs/<slug>/*.md`), cross-cutting (`docs/adr/`, `docs/CONTEXT.md`, `docs/UBIQUITOUS_LANGUAGE.md`), governance (`memory/constitution.md`, `docs/steering/*`), and tooling (`.claude/{agents,commands,skills}/`). Documents ownership, eager vs. lazy, immutability rules, naming conventions, and the read order for any subagent starting a stage.\n\n### `.claude/skills/README.md`\n\nCatalog of all skills with trigger phrases and authoring guide for new skills.\n\n## Design choices\n\n- **Skills complement, don't replace.** Commands stay the explicit entry; subagents stay the scoped specialists; skills add (a) a conversational orchestrator, (b) reusable practice bundles, (c) lazy cross-cutting sinks. Zero duplication of existing spec-kit logic.\n- **`AskUserQuestion` only in the main thread.** Subagents cannot ask the user (per Anthropic docs) — the orchestrator does all gating and clarification up front and between stages. This shape is enforced by `SKILL.md`'s constraints section.\n- **Sink already existed; the doc didn't.** v0.1 already defined `specs/<slug>/`, `docs/adr/`, `docs/steering/`, `templates/`. v0.2 adds the lazy `CONTEXT.md` / `UBIQUITOUS_LANGUAGE.md` files (Pocock pattern) and one doc that catalogs the whole sink in one place.\n- **Progressive disclosure.** Each `SKILL.md` ≤200 lines; deeper material lives in sibling `REFERENCE.md` files. Description format follows Pocock's \"capability sentence + Use when… sentence\" rule.\n\n## Sources\n\nBuilt on research into:\n\n- [mattpocock/skills](https://github.com/mattpocock/skills) — `grill-me`, `to-prd`, `to-issues`, `domain-model`, `design-an-interface`, `improve-codebase-architecture`, `tdd`\n- [obra/superpowers](https://github.com/obra/superpowers) — orchestrator + worker patterns, dispatching-parallel-agents\n- [Anthropic — Building effective agents](https://www.anthropic.com/engineering/building-effective-agents) — prompt chaining + orchestrator-workers\n- [Claude Code skills docs](https://code.claude.com/docs/en/skills) and [subagents docs](https://code.claude.com/docs/en/sub-agents)\n\n## Test plan\n\n- [ ] Read `.claude/skills/README.md` — does the catalog match what's in the folder?\n- [ ] Read `.claude/skills/orchestrate/SKILL.md` — does the procedure read as a single, complete loop?\n- [ ] Read `docs/sink.md` — does every artifact path actually exist (or have a clear lazy-creation owner)?\n- [ ] Open one practice skill (e.g. `tdd-cycle/SKILL.md`) — does it stand on its own as guidance for an agent that's never seen it?\n- [ ] Confirm `CLAUDE.md` still surfaces both entry modes (orchestrate skill + manual `/spec:*`).\n- [ ] In a real session, try saying \"let's start a feature\" and confirm the orchestrate skill auto-triggers.\n\nhttps://claude.ai/code/session_01PTc1UHovmBA1Psbd3719KD\n\n---\n_Generated by [Claude Code](https://claude.ai/code/session_01PTc1UHovmBA1Psbd3719KD)_",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25073980780,
      "node_id": "REFE_lADOSNUxQM8AAAABAjhT2M8AAAAF1oaVbA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25073980780",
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
      "commit_id": "9b098ae517ec0bc6cee73da2aec7e251e276e644",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/9b098ae517ec0bc6cee73da2aec7e251e276e644",
      "created_at": "2026-05-01T15:22:20Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/2",
        "id": 4332213208,
        "node_id": "PR_kwDOSNUxQM7Vx-o5",
        "number": 2,
        "title": "Spec Kit v0.2 — Skills layer + sink catalog",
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
        "created_at": "2026-04-26T22:54:33Z",
        "updated_at": "2026-04-27T20:48:24Z",
        "closed_at": "2026-04-27T00:14:14Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/2",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/2",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/2.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/2.patch",
          "merged_at": "2026-04-27T00:14:14Z"
        },
        "body": "## Summary\n\nAdds a mattpocock-style **skills layer** on top of the v0.1 Spec Kit foundation (PR #1), plus a single doc cataloging the full markdown sink. All net-new — no edits to the v0.1 surface beyond `README.md` (adds Skills row + bumps version) and `CLAUDE.md` (surfaces `orchestrate` as the recommended entry).\n\n> **PR base = `claude/spec-kit-foundation-h0Faq`** so the diff stays focused (14 files). Re-target to `main` after PR #1 merges.\n\n## What's added\n\n### `.claude/skills/orchestrate/` — the conductor\n\nNatural-language entry to the existing 11-stage workflow. Triggers on phrases like \"let's start a feature\", \"drive this end-to-end\", \"what's next?\", or `/orchestrate <goal>`.\n\n- Reads `specs/<slug>/workflow-state.md` to detect resume vs. fresh start.\n- Batches **one** `AskUserQuestion` to capture slug, area code, depth (Standard/Lean/Spike), and opt-in gates.\n- Dispatches the existing `/spec:*` slash commands per stage — never duplicates their work.\n- Gates between stages with a single `AskUserQuestion`: continue / pause / re-run with feedback / skip next.\n- Crash-safe resume protocol against `workflow-state.md`.\n\nReferences split into `PHASES.md` (per-stage dispatch context) and `RESUME.md` (resume protocol) per Pocock's progressive-disclosure pattern.\n\n### Practice skills (used by stage agents, mattpocock-style)\n\n| Skill | Purpose | Used by |\n|---|---|---|\n| `grill/` | One-question-at-a-time interview primitive | `/spec:clarify`, analyst, pm, architect |\n| `design-twice/` | Parallel divergent design via `Task` tool (Ousterhout) | stage 4 |\n| `tracer-bullet/` | Vertical-slice planning, refuses horizontal slices | planner, stage 6 |\n| `tdd-cycle/` | Strict red → green → refactor with anti-pattern guards | dev, stage 7 |\n| `record-decision/` | When/how to file an ADR; wraps `/adr:new` | architect + any agent on flag |\n\n### Cross-cutting sink skills (lazy)\n\n| Skill | Output |\n|---|---|\n| `domain-context/` | `docs/CONTEXT.md` (or `CONTEXT-MAP.md` + `contexts/<name>.md` for multi-context projects) |\n| `ubiquitous-language/` | `docs/UBIQUITOUS_LANGUAGE.md` — single canonical glossary |\n\nBoth follow Pocock's lazy-creation discipline: file appears on first need, never pre-scaffolded.\n\n### `docs/sink.md` — single source of truth for markdown outputs\n\nCatalogs **every** markdown artifact: workflow-scoped (`specs/<slug>/*.md`), cross-cutting (`docs/adr/`, `docs/CONTEXT.md`, `docs/UBIQUITOUS_LANGUAGE.md`), governance (`memory/constitution.md`, `docs/steering/*`), and tooling (`.claude/{agents,commands,skills}/`). Documents ownership, eager vs. lazy, immutability rules, naming conventions, and the read order for any subagent starting a stage.\n\n### `.claude/skills/README.md`\n\nCatalog of all skills with trigger phrases and authoring guide for new skills.\n\n## Design choices\n\n- **Skills complement, don't replace.** Commands stay the explicit entry; subagents stay the scoped specialists; skills add (a) a conversational orchestrator, (b) reusable practice bundles, (c) lazy cross-cutting sinks. Zero duplication of existing spec-kit logic.\n- **`AskUserQuestion` only in the main thread.** Subagents cannot ask the user (per Anthropic docs) — the orchestrator does all gating and clarification up front and between stages. This shape is enforced by `SKILL.md`'s constraints section.\n- **Sink already existed; the doc didn't.** v0.1 already defined `specs/<slug>/`, `docs/adr/`, `docs/steering/`, `templates/`. v0.2 adds the lazy `CONTEXT.md` / `UBIQUITOUS_LANGUAGE.md` files (Pocock pattern) and one doc that catalogs the whole sink in one place.\n- **Progressive disclosure.** Each `SKILL.md` ≤200 lines; deeper material lives in sibling `REFERENCE.md` files. Description format follows Pocock's \"capability sentence + Use when… sentence\" rule.\n\n## Sources\n\nBuilt on research into:\n\n- [mattpocock/skills](https://github.com/mattpocock/skills) — `grill-me`, `to-prd`, `to-issues`, `domain-model`, `design-an-interface`, `improve-codebase-architecture`, `tdd`\n- [obra/superpowers](https://github.com/obra/superpowers) — orchestrator + worker patterns, dispatching-parallel-agents\n- [Anthropic — Building effective agents](https://www.anthropic.com/engineering/building-effective-agents) — prompt chaining + orchestrator-workers\n- [Claude Code skills docs](https://code.claude.com/docs/en/skills) and [subagents docs](https://code.claude.com/docs/en/sub-agents)\n\n## Test plan\n\n- [ ] Read `.claude/skills/README.md` — does the catalog match what's in the folder?\n- [ ] Read `.claude/skills/orchestrate/SKILL.md` — does the procedure read as a single, complete loop?\n- [ ] Read `docs/sink.md` — does every artifact path actually exist (or have a clear lazy-creation owner)?\n- [ ] Open one practice skill (e.g. `tdd-cycle/SKILL.md`) — does it stand on its own as guidance for an agent that's never seen it?\n- [ ] Confirm `CLAUDE.md` still surfaces both entry modes (orchestrate skill + manual `/spec:*`).\n- [ ] In a real session, try saying \"let's start a feature\" and confirm the orchestrate skill auto-triggers.\n\nhttps://claude.ai/code/session_01PTc1UHovmBA1Psbd3719KD\n\n---\n_Generated by [Claude Code](https://claude.ai/code/session_01PTc1UHovmBA1Psbd3719KD)_",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25073515685,
      "node_id": "REFE_lADOSNUxQM8AAAABAjhT2M8AAAAF1n98pQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25073515685",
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
      "commit_id": "ea9edd8b9085256155a47b531ecb9339db6e849e",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/ea9edd8b9085256155a47b531ecb9339db6e849e",
      "created_at": "2026-05-01T15:06:26Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/2",
        "id": 4332213208,
        "node_id": "PR_kwDOSNUxQM7Vx-o5",
        "number": 2,
        "title": "Spec Kit v0.2 — Skills layer + sink catalog",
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
        "created_at": "2026-04-26T22:54:33Z",
        "updated_at": "2026-04-27T20:48:24Z",
        "closed_at": "2026-04-27T00:14:14Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/2",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/2",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/2.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/2.patch",
          "merged_at": "2026-04-27T00:14:14Z"
        },
        "body": "## Summary\n\nAdds a mattpocock-style **skills layer** on top of the v0.1 Spec Kit foundation (PR #1), plus a single doc cataloging the full markdown sink. All net-new — no edits to the v0.1 surface beyond `README.md` (adds Skills row + bumps version) and `CLAUDE.md` (surfaces `orchestrate` as the recommended entry).\n\n> **PR base = `claude/spec-kit-foundation-h0Faq`** so the diff stays focused (14 files). Re-target to `main` after PR #1 merges.\n\n## What's added\n\n### `.claude/skills/orchestrate/` — the conductor\n\nNatural-language entry to the existing 11-stage workflow. Triggers on phrases like \"let's start a feature\", \"drive this end-to-end\", \"what's next?\", or `/orchestrate <goal>`.\n\n- Reads `specs/<slug>/workflow-state.md` to detect resume vs. fresh start.\n- Batches **one** `AskUserQuestion` to capture slug, area code, depth (Standard/Lean/Spike), and opt-in gates.\n- Dispatches the existing `/spec:*` slash commands per stage — never duplicates their work.\n- Gates between stages with a single `AskUserQuestion`: continue / pause / re-run with feedback / skip next.\n- Crash-safe resume protocol against `workflow-state.md`.\n\nReferences split into `PHASES.md` (per-stage dispatch context) and `RESUME.md` (resume protocol) per Pocock's progressive-disclosure pattern.\n\n### Practice skills (used by stage agents, mattpocock-style)\n\n| Skill | Purpose | Used by |\n|---|---|---|\n| `grill/` | One-question-at-a-time interview primitive | `/spec:clarify`, analyst, pm, architect |\n| `design-twice/` | Parallel divergent design via `Task` tool (Ousterhout) | stage 4 |\n| `tracer-bullet/` | Vertical-slice planning, refuses horizontal slices | planner, stage 6 |\n| `tdd-cycle/` | Strict red → green → refactor with anti-pattern guards | dev, stage 7 |\n| `record-decision/` | When/how to file an ADR; wraps `/adr:new` | architect + any agent on flag |\n\n### Cross-cutting sink skills (lazy)\n\n| Skill | Output |\n|---|---|\n| `domain-context/` | `docs/CONTEXT.md` (or `CONTEXT-MAP.md` + `contexts/<name>.md` for multi-context projects) |\n| `ubiquitous-language/` | `docs/UBIQUITOUS_LANGUAGE.md` — single canonical glossary |\n\nBoth follow Pocock's lazy-creation discipline: file appears on first need, never pre-scaffolded.\n\n### `docs/sink.md` — single source of truth for markdown outputs\n\nCatalogs **every** markdown artifact: workflow-scoped (`specs/<slug>/*.md`), cross-cutting (`docs/adr/`, `docs/CONTEXT.md`, `docs/UBIQUITOUS_LANGUAGE.md`), governance (`memory/constitution.md`, `docs/steering/*`), and tooling (`.claude/{agents,commands,skills}/`). Documents ownership, eager vs. lazy, immutability rules, naming conventions, and the read order for any subagent starting a stage.\n\n### `.claude/skills/README.md`\n\nCatalog of all skills with trigger phrases and authoring guide for new skills.\n\n## Design choices\n\n- **Skills complement, don't replace.** Commands stay the explicit entry; subagents stay the scoped specialists; skills add (a) a conversational orchestrator, (b) reusable practice bundles, (c) lazy cross-cutting sinks. Zero duplication of existing spec-kit logic.\n- **`AskUserQuestion` only in the main thread.** Subagents cannot ask the user (per Anthropic docs) — the orchestrator does all gating and clarification up front and between stages. This shape is enforced by `SKILL.md`'s constraints section.\n- **Sink already existed; the doc didn't.** v0.1 already defined `specs/<slug>/`, `docs/adr/`, `docs/steering/`, `templates/`. v0.2 adds the lazy `CONTEXT.md` / `UBIQUITOUS_LANGUAGE.md` files (Pocock pattern) and one doc that catalogs the whole sink in one place.\n- **Progressive disclosure.** Each `SKILL.md` ≤200 lines; deeper material lives in sibling `REFERENCE.md` files. Description format follows Pocock's \"capability sentence + Use when… sentence\" rule.\n\n## Sources\n\nBuilt on research into:\n\n- [mattpocock/skills](https://github.com/mattpocock/skills) — `grill-me`, `to-prd`, `to-issues`, `domain-model`, `design-an-interface`, `improve-codebase-architecture`, `tdd`\n- [obra/superpowers](https://github.com/obra/superpowers) — orchestrator + worker patterns, dispatching-parallel-agents\n- [Anthropic — Building effective agents](https://www.anthropic.com/engineering/building-effective-agents) — prompt chaining + orchestrator-workers\n- [Claude Code skills docs](https://code.claude.com/docs/en/skills) and [subagents docs](https://code.claude.com/docs/en/sub-agents)\n\n## Test plan\n\n- [ ] Read `.claude/skills/README.md` — does the catalog match what's in the folder?\n- [ ] Read `.claude/skills/orchestrate/SKILL.md` — does the procedure read as a single, complete loop?\n- [ ] Read `docs/sink.md` — does every artifact path actually exist (or have a clear lazy-creation owner)?\n- [ ] Open one practice skill (e.g. `tdd-cycle/SKILL.md`) — does it stand on its own as guidance for an agent that's never seen it?\n- [ ] Confirm `CLAUDE.md` still surfaces both entry modes (orchestrate skill + manual `/spec:*`).\n- [ ] In a real session, try saying \"let's start a feature\" and confirm the orchestrate skill auto-triggers.\n\nhttps://claude.ai/code/session_01PTc1UHovmBA1Psbd3719KD\n\n---\n_Generated by [Claude Code](https://claude.ai/code/session_01PTc1UHovmBA1Psbd3719KD)_",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 24922584812,
      "node_id": "HRDE_lADOSNUxQM8AAAABAjhT2M8AAAAFzYB27A",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24922584812",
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
      "created_at": "2026-04-27T20:48:24Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/2",
        "id": 4332213208,
        "node_id": "PR_kwDOSNUxQM7Vx-o5",
        "number": 2,
        "title": "Spec Kit v0.2 — Skills layer + sink catalog",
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
        "created_at": "2026-04-26T22:54:33Z",
        "updated_at": "2026-04-27T20:48:24Z",
        "closed_at": "2026-04-27T00:14:14Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/2",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/2",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/2.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/2.patch",
          "merged_at": "2026-04-27T00:14:14Z"
        },
        "body": "## Summary\n\nAdds a mattpocock-style **skills layer** on top of the v0.1 Spec Kit foundation (PR #1), plus a single doc cataloging the full markdown sink. All net-new — no edits to the v0.1 surface beyond `README.md` (adds Skills row + bumps version) and `CLAUDE.md` (surfaces `orchestrate` as the recommended entry).\n\n> **PR base = `claude/spec-kit-foundation-h0Faq`** so the diff stays focused (14 files). Re-target to `main` after PR #1 merges.\n\n## What's added\n\n### `.claude/skills/orchestrate/` — the conductor\n\nNatural-language entry to the existing 11-stage workflow. Triggers on phrases like \"let's start a feature\", \"drive this end-to-end\", \"what's next?\", or `/orchestrate <goal>`.\n\n- Reads `specs/<slug>/workflow-state.md` to detect resume vs. fresh start.\n- Batches **one** `AskUserQuestion` to capture slug, area code, depth (Standard/Lean/Spike), and opt-in gates.\n- Dispatches the existing `/spec:*` slash commands per stage — never duplicates their work.\n- Gates between stages with a single `AskUserQuestion`: continue / pause / re-run with feedback / skip next.\n- Crash-safe resume protocol against `workflow-state.md`.\n\nReferences split into `PHASES.md` (per-stage dispatch context) and `RESUME.md` (resume protocol) per Pocock's progressive-disclosure pattern.\n\n### Practice skills (used by stage agents, mattpocock-style)\n\n| Skill | Purpose | Used by |\n|---|---|---|\n| `grill/` | One-question-at-a-time interview primitive | `/spec:clarify`, analyst, pm, architect |\n| `design-twice/` | Parallel divergent design via `Task` tool (Ousterhout) | stage 4 |\n| `tracer-bullet/` | Vertical-slice planning, refuses horizontal slices | planner, stage 6 |\n| `tdd-cycle/` | Strict red → green → refactor with anti-pattern guards | dev, stage 7 |\n| `record-decision/` | When/how to file an ADR; wraps `/adr:new` | architect + any agent on flag |\n\n### Cross-cutting sink skills (lazy)\n\n| Skill | Output |\n|---|---|\n| `domain-context/` | `docs/CONTEXT.md` (or `CONTEXT-MAP.md` + `contexts/<name>.md` for multi-context projects) |\n| `ubiquitous-language/` | `docs/UBIQUITOUS_LANGUAGE.md` — single canonical glossary |\n\nBoth follow Pocock's lazy-creation discipline: file appears on first need, never pre-scaffolded.\n\n### `docs/sink.md` — single source of truth for markdown outputs\n\nCatalogs **every** markdown artifact: workflow-scoped (`specs/<slug>/*.md`), cross-cutting (`docs/adr/`, `docs/CONTEXT.md`, `docs/UBIQUITOUS_LANGUAGE.md`), governance (`memory/constitution.md`, `docs/steering/*`), and tooling (`.claude/{agents,commands,skills}/`). Documents ownership, eager vs. lazy, immutability rules, naming conventions, and the read order for any subagent starting a stage.\n\n### `.claude/skills/README.md`\n\nCatalog of all skills with trigger phrases and authoring guide for new skills.\n\n## Design choices\n\n- **Skills complement, don't replace.** Commands stay the explicit entry; subagents stay the scoped specialists; skills add (a) a conversational orchestrator, (b) reusable practice bundles, (c) lazy cross-cutting sinks. Zero duplication of existing spec-kit logic.\n- **`AskUserQuestion` only in the main thread.** Subagents cannot ask the user (per Anthropic docs) — the orchestrator does all gating and clarification up front and between stages. This shape is enforced by `SKILL.md`'s constraints section.\n- **Sink already existed; the doc didn't.** v0.1 already defined `specs/<slug>/`, `docs/adr/`, `docs/steering/`, `templates/`. v0.2 adds the lazy `CONTEXT.md` / `UBIQUITOUS_LANGUAGE.md` files (Pocock pattern) and one doc that catalogs the whole sink in one place.\n- **Progressive disclosure.** Each `SKILL.md` ≤200 lines; deeper material lives in sibling `REFERENCE.md` files. Description format follows Pocock's \"capability sentence + Use when… sentence\" rule.\n\n## Sources\n\nBuilt on research into:\n\n- [mattpocock/skills](https://github.com/mattpocock/skills) — `grill-me`, `to-prd`, `to-issues`, `domain-model`, `design-an-interface`, `improve-codebase-architecture`, `tdd`\n- [obra/superpowers](https://github.com/obra/superpowers) — orchestrator + worker patterns, dispatching-parallel-agents\n- [Anthropic — Building effective agents](https://www.anthropic.com/engineering/building-effective-agents) — prompt chaining + orchestrator-workers\n- [Claude Code skills docs](https://code.claude.com/docs/en/skills) and [subagents docs](https://code.claude.com/docs/en/sub-agents)\n\n## Test plan\n\n- [ ] Read `.claude/skills/README.md` — does the catalog match what's in the folder?\n- [ ] Read `.claude/skills/orchestrate/SKILL.md` — does the procedure read as a single, complete loop?\n- [ ] Read `docs/sink.md` — does every artifact path actually exist (or have a clear lazy-creation owner)?\n- [ ] Open one practice skill (e.g. `tdd-cycle/SKILL.md`) — does it stand on its own as guidance for an agent that's never seen it?\n- [ ] Confirm `CLAUDE.md` still surfaces both entry modes (orchestrate skill + manual `/spec:*`).\n- [ ] In a real session, try saying \"let's start a feature\" and confirm the orchestrate skill auto-triggers.\n\nhttps://claude.ai/code/session_01PTc1UHovmBA1Psbd3719KD\n\n---\n_Generated by [Claude Code](https://claude.ai/code/session_01PTc1UHovmBA1Psbd3719KD)_",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 24886606881,
      "node_id": "CE_lADOSNUxQM8AAAABAjhT2M8AAAAFy1t8IQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24886606881",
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
      "created_at": "2026-04-27T00:14:14Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/2",
        "id": 4332213208,
        "node_id": "PR_kwDOSNUxQM7Vx-o5",
        "number": 2,
        "title": "Spec Kit v0.2 — Skills layer + sink catalog",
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
        "created_at": "2026-04-26T22:54:33Z",
        "updated_at": "2026-04-27T20:48:24Z",
        "closed_at": "2026-04-27T00:14:14Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/2",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/2",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/2.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/2.patch",
          "merged_at": "2026-04-27T00:14:14Z"
        },
        "body": "## Summary\n\nAdds a mattpocock-style **skills layer** on top of the v0.1 Spec Kit foundation (PR #1), plus a single doc cataloging the full markdown sink. All net-new — no edits to the v0.1 surface beyond `README.md` (adds Skills row + bumps version) and `CLAUDE.md` (surfaces `orchestrate` as the recommended entry).\n\n> **PR base = `claude/spec-kit-foundation-h0Faq`** so the diff stays focused (14 files). Re-target to `main` after PR #1 merges.\n\n## What's added\n\n### `.claude/skills/orchestrate/` — the conductor\n\nNatural-language entry to the existing 11-stage workflow. Triggers on phrases like \"let's start a feature\", \"drive this end-to-end\", \"what's next?\", or `/orchestrate <goal>`.\n\n- Reads `specs/<slug>/workflow-state.md` to detect resume vs. fresh start.\n- Batches **one** `AskUserQuestion` to capture slug, area code, depth (Standard/Lean/Spike), and opt-in gates.\n- Dispatches the existing `/spec:*` slash commands per stage — never duplicates their work.\n- Gates between stages with a single `AskUserQuestion`: continue / pause / re-run with feedback / skip next.\n- Crash-safe resume protocol against `workflow-state.md`.\n\nReferences split into `PHASES.md` (per-stage dispatch context) and `RESUME.md` (resume protocol) per Pocock's progressive-disclosure pattern.\n\n### Practice skills (used by stage agents, mattpocock-style)\n\n| Skill | Purpose | Used by |\n|---|---|---|\n| `grill/` | One-question-at-a-time interview primitive | `/spec:clarify`, analyst, pm, architect |\n| `design-twice/` | Parallel divergent design via `Task` tool (Ousterhout) | stage 4 |\n| `tracer-bullet/` | Vertical-slice planning, refuses horizontal slices | planner, stage 6 |\n| `tdd-cycle/` | Strict red → green → refactor with anti-pattern guards | dev, stage 7 |\n| `record-decision/` | When/how to file an ADR; wraps `/adr:new` | architect + any agent on flag |\n\n### Cross-cutting sink skills (lazy)\n\n| Skill | Output |\n|---|---|\n| `domain-context/` | `docs/CONTEXT.md` (or `CONTEXT-MAP.md` + `contexts/<name>.md` for multi-context projects) |\n| `ubiquitous-language/` | `docs/UBIQUITOUS_LANGUAGE.md` — single canonical glossary |\n\nBoth follow Pocock's lazy-creation discipline: file appears on first need, never pre-scaffolded.\n\n### `docs/sink.md` — single source of truth for markdown outputs\n\nCatalogs **every** markdown artifact: workflow-scoped (`specs/<slug>/*.md`), cross-cutting (`docs/adr/`, `docs/CONTEXT.md`, `docs/UBIQUITOUS_LANGUAGE.md`), governance (`memory/constitution.md`, `docs/steering/*`), and tooling (`.claude/{agents,commands,skills}/`). Documents ownership, eager vs. lazy, immutability rules, naming conventions, and the read order for any subagent starting a stage.\n\n### `.claude/skills/README.md`\n\nCatalog of all skills with trigger phrases and authoring guide for new skills.\n\n## Design choices\n\n- **Skills complement, don't replace.** Commands stay the explicit entry; subagents stay the scoped specialists; skills add (a) a conversational orchestrator, (b) reusable practice bundles, (c) lazy cross-cutting sinks. Zero duplication of existing spec-kit logic.\n- **`AskUserQuestion` only in the main thread.** Subagents cannot ask the user (per Anthropic docs) — the orchestrator does all gating and clarification up front and between stages. This shape is enforced by `SKILL.md`'s constraints section.\n- **Sink already existed; the doc didn't.** v0.1 already defined `specs/<slug>/`, `docs/adr/`, `docs/steering/`, `templates/`. v0.2 adds the lazy `CONTEXT.md` / `UBIQUITOUS_LANGUAGE.md` files (Pocock pattern) and one doc that catalogs the whole sink in one place.\n- **Progressive disclosure.** Each `SKILL.md` ≤200 lines; deeper material lives in sibling `REFERENCE.md` files. Description format follows Pocock's \"capability sentence + Use when… sentence\" rule.\n\n## Sources\n\nBuilt on research into:\n\n- [mattpocock/skills](https://github.com/mattpocock/skills) — `grill-me`, `to-prd`, `to-issues`, `domain-model`, `design-an-interface`, `improve-codebase-architecture`, `tdd`\n- [obra/superpowers](https://github.com/obra/superpowers) — orchestrator + worker patterns, dispatching-parallel-agents\n- [Anthropic — Building effective agents](https://www.anthropic.com/engineering/building-effective-agents) — prompt chaining + orchestrator-workers\n- [Claude Code skills docs](https://code.claude.com/docs/en/skills) and [subagents docs](https://code.claude.com/docs/en/sub-agents)\n\n## Test plan\n\n- [ ] Read `.claude/skills/README.md` — does the catalog match what's in the folder?\n- [ ] Read `.claude/skills/orchestrate/SKILL.md` — does the procedure read as a single, complete loop?\n- [ ] Read `docs/sink.md` — does every artifact path actually exist (or have a clear lazy-creation owner)?\n- [ ] Open one practice skill (e.g. `tdd-cycle/SKILL.md`) — does it stand on its own as guidance for an agent that's never seen it?\n- [ ] Confirm `CLAUDE.md` still surfaces both entry modes (orchestrate skill + manual `/spec:*`).\n- [ ] In a real session, try saying \"let's start a feature\" and confirm the orchestrate skill auto-triggers.\n\nhttps://claude.ai/code/session_01PTc1UHovmBA1Psbd3719KD\n\n---\n_Generated by [Claude Code](https://claude.ai/code/session_01PTc1UHovmBA1Psbd3719KD)_",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 24886606871,
      "node_id": "ME_lADOSNUxQM8AAAABAjhT2M8AAAAFy1t8Fw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24886606871",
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
      "commit_id": "09ec8e23592f1c774f6a7613f2d7b0a634e14a55",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/09ec8e23592f1c774f6a7613f2d7b0a634e14a55",
      "created_at": "2026-04-27T00:14:14Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/2",
        "id": 4332213208,
        "node_id": "PR_kwDOSNUxQM7Vx-o5",
        "number": 2,
        "title": "Spec Kit v0.2 — Skills layer + sink catalog",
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
        "created_at": "2026-04-26T22:54:33Z",
        "updated_at": "2026-04-27T20:48:24Z",
        "closed_at": "2026-04-27T00:14:14Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/2",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/2",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/2.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/2.patch",
          "merged_at": "2026-04-27T00:14:14Z"
        },
        "body": "## Summary\n\nAdds a mattpocock-style **skills layer** on top of the v0.1 Spec Kit foundation (PR #1), plus a single doc cataloging the full markdown sink. All net-new — no edits to the v0.1 surface beyond `README.md` (adds Skills row + bumps version) and `CLAUDE.md` (surfaces `orchestrate` as the recommended entry).\n\n> **PR base = `claude/spec-kit-foundation-h0Faq`** so the diff stays focused (14 files). Re-target to `main` after PR #1 merges.\n\n## What's added\n\n### `.claude/skills/orchestrate/` — the conductor\n\nNatural-language entry to the existing 11-stage workflow. Triggers on phrases like \"let's start a feature\", \"drive this end-to-end\", \"what's next?\", or `/orchestrate <goal>`.\n\n- Reads `specs/<slug>/workflow-state.md` to detect resume vs. fresh start.\n- Batches **one** `AskUserQuestion` to capture slug, area code, depth (Standard/Lean/Spike), and opt-in gates.\n- Dispatches the existing `/spec:*` slash commands per stage — never duplicates their work.\n- Gates between stages with a single `AskUserQuestion`: continue / pause / re-run with feedback / skip next.\n- Crash-safe resume protocol against `workflow-state.md`.\n\nReferences split into `PHASES.md` (per-stage dispatch context) and `RESUME.md` (resume protocol) per Pocock's progressive-disclosure pattern.\n\n### Practice skills (used by stage agents, mattpocock-style)\n\n| Skill | Purpose | Used by |\n|---|---|---|\n| `grill/` | One-question-at-a-time interview primitive | `/spec:clarify`, analyst, pm, architect |\n| `design-twice/` | Parallel divergent design via `Task` tool (Ousterhout) | stage 4 |\n| `tracer-bullet/` | Vertical-slice planning, refuses horizontal slices | planner, stage 6 |\n| `tdd-cycle/` | Strict red → green → refactor with anti-pattern guards | dev, stage 7 |\n| `record-decision/` | When/how to file an ADR; wraps `/adr:new` | architect + any agent on flag |\n\n### Cross-cutting sink skills (lazy)\n\n| Skill | Output |\n|---|---|\n| `domain-context/` | `docs/CONTEXT.md` (or `CONTEXT-MAP.md` + `contexts/<name>.md` for multi-context projects) |\n| `ubiquitous-language/` | `docs/UBIQUITOUS_LANGUAGE.md` — single canonical glossary |\n\nBoth follow Pocock's lazy-creation discipline: file appears on first need, never pre-scaffolded.\n\n### `docs/sink.md` — single source of truth for markdown outputs\n\nCatalogs **every** markdown artifact: workflow-scoped (`specs/<slug>/*.md`), cross-cutting (`docs/adr/`, `docs/CONTEXT.md`, `docs/UBIQUITOUS_LANGUAGE.md`), governance (`memory/constitution.md`, `docs/steering/*`), and tooling (`.claude/{agents,commands,skills}/`). Documents ownership, eager vs. lazy, immutability rules, naming conventions, and the read order for any subagent starting a stage.\n\n### `.claude/skills/README.md`\n\nCatalog of all skills with trigger phrases and authoring guide for new skills.\n\n## Design choices\n\n- **Skills complement, don't replace.** Commands stay the explicit entry; subagents stay the scoped specialists; skills add (a) a conversational orchestrator, (b) reusable practice bundles, (c) lazy cross-cutting sinks. Zero duplication of existing spec-kit logic.\n- **`AskUserQuestion` only in the main thread.** Subagents cannot ask the user (per Anthropic docs) — the orchestrator does all gating and clarification up front and between stages. This shape is enforced by `SKILL.md`'s constraints section.\n- **Sink already existed; the doc didn't.** v0.1 already defined `specs/<slug>/`, `docs/adr/`, `docs/steering/`, `templates/`. v0.2 adds the lazy `CONTEXT.md` / `UBIQUITOUS_LANGUAGE.md` files (Pocock pattern) and one doc that catalogs the whole sink in one place.\n- **Progressive disclosure.** Each `SKILL.md` ≤200 lines; deeper material lives in sibling `REFERENCE.md` files. Description format follows Pocock's \"capability sentence + Use when… sentence\" rule.\n\n## Sources\n\nBuilt on research into:\n\n- [mattpocock/skills](https://github.com/mattpocock/skills) — `grill-me`, `to-prd`, `to-issues`, `domain-model`, `design-an-interface`, `improve-codebase-architecture`, `tdd`\n- [obra/superpowers](https://github.com/obra/superpowers) — orchestrator + worker patterns, dispatching-parallel-agents\n- [Anthropic — Building effective agents](https://www.anthropic.com/engineering/building-effective-agents) — prompt chaining + orchestrator-workers\n- [Claude Code skills docs](https://code.claude.com/docs/en/skills) and [subagents docs](https://code.claude.com/docs/en/sub-agents)\n\n## Test plan\n\n- [ ] Read `.claude/skills/README.md` — does the catalog match what's in the folder?\n- [ ] Read `.claude/skills/orchestrate/SKILL.md` — does the procedure read as a single, complete loop?\n- [ ] Read `docs/sink.md` — does every artifact path actually exist (or have a clear lazy-creation owner)?\n- [ ] Open one practice skill (e.g. `tdd-cycle/SKILL.md`) — does it stand on its own as guidance for an agent that's never seen it?\n- [ ] Confirm `CLAUDE.md` still surfaces both entry modes (orchestrate skill + manual `/spec:*`).\n- [ ] In a real session, try saying \"let's start a feature\" and confirm the orchestrate skill auto-triggers.\n\nhttps://claude.ai/code/session_01PTc1UHovmBA1Psbd3719KD\n\n---\n_Generated by [Claude Code](https://claude.ai/code/session_01PTc1UHovmBA1Psbd3719KD)_",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 24886601763,
      "node_id": "HRFPE_lADOSNUxQM8AAAABAjhT2M8AAAAFy1toIw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24886601763",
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
      "event": "head_ref_force_pushed",
      "commit_id": "d2b360dfa75e29b99dbf4d9880e2b01a67341b66",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/d2b360dfa75e29b99dbf4d9880e2b01a67341b66",
      "created_at": "2026-04-27T00:13:50Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/2",
        "id": 4332213208,
        "node_id": "PR_kwDOSNUxQM7Vx-o5",
        "number": 2,
        "title": "Spec Kit v0.2 — Skills layer + sink catalog",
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
        "created_at": "2026-04-26T22:54:33Z",
        "updated_at": "2026-04-27T20:48:24Z",
        "closed_at": "2026-04-27T00:14:14Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/2",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/2",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/2.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/2.patch",
          "merged_at": "2026-04-27T00:14:14Z"
        },
        "body": "## Summary\n\nAdds a mattpocock-style **skills layer** on top of the v0.1 Spec Kit foundation (PR #1), plus a single doc cataloging the full markdown sink. All net-new — no edits to the v0.1 surface beyond `README.md` (adds Skills row + bumps version) and `CLAUDE.md` (surfaces `orchestrate` as the recommended entry).\n\n> **PR base = `claude/spec-kit-foundation-h0Faq`** so the diff stays focused (14 files). Re-target to `main` after PR #1 merges.\n\n## What's added\n\n### `.claude/skills/orchestrate/` — the conductor\n\nNatural-language entry to the existing 11-stage workflow. Triggers on phrases like \"let's start a feature\", \"drive this end-to-end\", \"what's next?\", or `/orchestrate <goal>`.\n\n- Reads `specs/<slug>/workflow-state.md` to detect resume vs. fresh start.\n- Batches **one** `AskUserQuestion` to capture slug, area code, depth (Standard/Lean/Spike), and opt-in gates.\n- Dispatches the existing `/spec:*` slash commands per stage — never duplicates their work.\n- Gates between stages with a single `AskUserQuestion`: continue / pause / re-run with feedback / skip next.\n- Crash-safe resume protocol against `workflow-state.md`.\n\nReferences split into `PHASES.md` (per-stage dispatch context) and `RESUME.md` (resume protocol) per Pocock's progressive-disclosure pattern.\n\n### Practice skills (used by stage agents, mattpocock-style)\n\n| Skill | Purpose | Used by |\n|---|---|---|\n| `grill/` | One-question-at-a-time interview primitive | `/spec:clarify`, analyst, pm, architect |\n| `design-twice/` | Parallel divergent design via `Task` tool (Ousterhout) | stage 4 |\n| `tracer-bullet/` | Vertical-slice planning, refuses horizontal slices | planner, stage 6 |\n| `tdd-cycle/` | Strict red → green → refactor with anti-pattern guards | dev, stage 7 |\n| `record-decision/` | When/how to file an ADR; wraps `/adr:new` | architect + any agent on flag |\n\n### Cross-cutting sink skills (lazy)\n\n| Skill | Output |\n|---|---|\n| `domain-context/` | `docs/CONTEXT.md` (or `CONTEXT-MAP.md` + `contexts/<name>.md` for multi-context projects) |\n| `ubiquitous-language/` | `docs/UBIQUITOUS_LANGUAGE.md` — single canonical glossary |\n\nBoth follow Pocock's lazy-creation discipline: file appears on first need, never pre-scaffolded.\n\n### `docs/sink.md` — single source of truth for markdown outputs\n\nCatalogs **every** markdown artifact: workflow-scoped (`specs/<slug>/*.md`), cross-cutting (`docs/adr/`, `docs/CONTEXT.md`, `docs/UBIQUITOUS_LANGUAGE.md`), governance (`memory/constitution.md`, `docs/steering/*`), and tooling (`.claude/{agents,commands,skills}/`). Documents ownership, eager vs. lazy, immutability rules, naming conventions, and the read order for any subagent starting a stage.\n\n### `.claude/skills/README.md`\n\nCatalog of all skills with trigger phrases and authoring guide for new skills.\n\n## Design choices\n\n- **Skills complement, don't replace.** Commands stay the explicit entry; subagents stay the scoped specialists; skills add (a) a conversational orchestrator, (b) reusable practice bundles, (c) lazy cross-cutting sinks. Zero duplication of existing spec-kit logic.\n- **`AskUserQuestion` only in the main thread.** Subagents cannot ask the user (per Anthropic docs) — the orchestrator does all gating and clarification up front and between stages. This shape is enforced by `SKILL.md`'s constraints section.\n- **Sink already existed; the doc didn't.** v0.1 already defined `specs/<slug>/`, `docs/adr/`, `docs/steering/`, `templates/`. v0.2 adds the lazy `CONTEXT.md` / `UBIQUITOUS_LANGUAGE.md` files (Pocock pattern) and one doc that catalogs the whole sink in one place.\n- **Progressive disclosure.** Each `SKILL.md` ≤200 lines; deeper material lives in sibling `REFERENCE.md` files. Description format follows Pocock's \"capability sentence + Use when… sentence\" rule.\n\n## Sources\n\nBuilt on research into:\n\n- [mattpocock/skills](https://github.com/mattpocock/skills) — `grill-me`, `to-prd`, `to-issues`, `domain-model`, `design-an-interface`, `improve-codebase-architecture`, `tdd`\n- [obra/superpowers](https://github.com/obra/superpowers) — orchestrator + worker patterns, dispatching-parallel-agents\n- [Anthropic — Building effective agents](https://www.anthropic.com/engineering/building-effective-agents) — prompt chaining + orchestrator-workers\n- [Claude Code skills docs](https://code.claude.com/docs/en/skills) and [subagents docs](https://code.claude.com/docs/en/sub-agents)\n\n## Test plan\n\n- [ ] Read `.claude/skills/README.md` — does the catalog match what's in the folder?\n- [ ] Read `.claude/skills/orchestrate/SKILL.md` — does the procedure read as a single, complete loop?\n- [ ] Read `docs/sink.md` — does every artifact path actually exist (or have a clear lazy-creation owner)?\n- [ ] Open one practice skill (e.g. `tdd-cycle/SKILL.md`) — does it stand on its own as guidance for an agent that's never seen it?\n- [ ] Confirm `CLAUDE.md` still surfaces both entry modes (orchestrate skill + manual `/spec:*`).\n- [ ] In a real session, try saying \"let's start a feature\" and confirm the orchestrate skill auto-triggers.\n\nhttps://claude.ai/code/session_01PTc1UHovmBA1Psbd3719KD\n\n---\n_Generated by [Claude Code](https://claude.ai/code/session_01PTc1UHovmBA1Psbd3719KD)_",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 24886502601,
      "node_id": "BRCE_lADOSNUxQM8AAAABAjhT2M8AAAAFy1nkyQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24886502601",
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
      "created_at": "2026-04-27T00:05:28Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/2",
        "id": 4332213208,
        "node_id": "PR_kwDOSNUxQM7Vx-o5",
        "number": 2,
        "title": "Spec Kit v0.2 — Skills layer + sink catalog",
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
        "created_at": "2026-04-26T22:54:33Z",
        "updated_at": "2026-04-27T20:48:24Z",
        "closed_at": "2026-04-27T00:14:14Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/2",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/2",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/2.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/2.patch",
          "merged_at": "2026-04-27T00:14:14Z"
        },
        "body": "## Summary\n\nAdds a mattpocock-style **skills layer** on top of the v0.1 Spec Kit foundation (PR #1), plus a single doc cataloging the full markdown sink. All net-new — no edits to the v0.1 surface beyond `README.md` (adds Skills row + bumps version) and `CLAUDE.md` (surfaces `orchestrate` as the recommended entry).\n\n> **PR base = `claude/spec-kit-foundation-h0Faq`** so the diff stays focused (14 files). Re-target to `main` after PR #1 merges.\n\n## What's added\n\n### `.claude/skills/orchestrate/` — the conductor\n\nNatural-language entry to the existing 11-stage workflow. Triggers on phrases like \"let's start a feature\", \"drive this end-to-end\", \"what's next?\", or `/orchestrate <goal>`.\n\n- Reads `specs/<slug>/workflow-state.md` to detect resume vs. fresh start.\n- Batches **one** `AskUserQuestion` to capture slug, area code, depth (Standard/Lean/Spike), and opt-in gates.\n- Dispatches the existing `/spec:*` slash commands per stage — never duplicates their work.\n- Gates between stages with a single `AskUserQuestion`: continue / pause / re-run with feedback / skip next.\n- Crash-safe resume protocol against `workflow-state.md`.\n\nReferences split into `PHASES.md` (per-stage dispatch context) and `RESUME.md` (resume protocol) per Pocock's progressive-disclosure pattern.\n\n### Practice skills (used by stage agents, mattpocock-style)\n\n| Skill | Purpose | Used by |\n|---|---|---|\n| `grill/` | One-question-at-a-time interview primitive | `/spec:clarify`, analyst, pm, architect |\n| `design-twice/` | Parallel divergent design via `Task` tool (Ousterhout) | stage 4 |\n| `tracer-bullet/` | Vertical-slice planning, refuses horizontal slices | planner, stage 6 |\n| `tdd-cycle/` | Strict red → green → refactor with anti-pattern guards | dev, stage 7 |\n| `record-decision/` | When/how to file an ADR; wraps `/adr:new` | architect + any agent on flag |\n\n### Cross-cutting sink skills (lazy)\n\n| Skill | Output |\n|---|---|\n| `domain-context/` | `docs/CONTEXT.md` (or `CONTEXT-MAP.md` + `contexts/<name>.md` for multi-context projects) |\n| `ubiquitous-language/` | `docs/UBIQUITOUS_LANGUAGE.md` — single canonical glossary |\n\nBoth follow Pocock's lazy-creation discipline: file appears on first need, never pre-scaffolded.\n\n### `docs/sink.md` — single source of truth for markdown outputs\n\nCatalogs **every** markdown artifact: workflow-scoped (`specs/<slug>/*.md`), cross-cutting (`docs/adr/`, `docs/CONTEXT.md`, `docs/UBIQUITOUS_LANGUAGE.md`), governance (`memory/constitution.md`, `docs/steering/*`), and tooling (`.claude/{agents,commands,skills}/`). Documents ownership, eager vs. lazy, immutability rules, naming conventions, and the read order for any subagent starting a stage.\n\n### `.claude/skills/README.md`\n\nCatalog of all skills with trigger phrases and authoring guide for new skills.\n\n## Design choices\n\n- **Skills complement, don't replace.** Commands stay the explicit entry; subagents stay the scoped specialists; skills add (a) a conversational orchestrator, (b) reusable practice bundles, (c) lazy cross-cutting sinks. Zero duplication of existing spec-kit logic.\n- **`AskUserQuestion` only in the main thread.** Subagents cannot ask the user (per Anthropic docs) — the orchestrator does all gating and clarification up front and between stages. This shape is enforced by `SKILL.md`'s constraints section.\n- **Sink already existed; the doc didn't.** v0.1 already defined `specs/<slug>/`, `docs/adr/`, `docs/steering/`, `templates/`. v0.2 adds the lazy `CONTEXT.md` / `UBIQUITOUS_LANGUAGE.md` files (Pocock pattern) and one doc that catalogs the whole sink in one place.\n- **Progressive disclosure.** Each `SKILL.md` ≤200 lines; deeper material lives in sibling `REFERENCE.md` files. Description format follows Pocock's \"capability sentence + Use when… sentence\" rule.\n\n## Sources\n\nBuilt on research into:\n\n- [mattpocock/skills](https://github.com/mattpocock/skills) — `grill-me`, `to-prd`, `to-issues`, `domain-model`, `design-an-interface`, `improve-codebase-architecture`, `tdd`\n- [obra/superpowers](https://github.com/obra/superpowers) — orchestrator + worker patterns, dispatching-parallel-agents\n- [Anthropic — Building effective agents](https://www.anthropic.com/engineering/building-effective-agents) — prompt chaining + orchestrator-workers\n- [Claude Code skills docs](https://code.claude.com/docs/en/skills) and [subagents docs](https://code.claude.com/docs/en/sub-agents)\n\n## Test plan\n\n- [ ] Read `.claude/skills/README.md` — does the catalog match what's in the folder?\n- [ ] Read `.claude/skills/orchestrate/SKILL.md` — does the procedure read as a single, complete loop?\n- [ ] Read `docs/sink.md` — does every artifact path actually exist (or have a clear lazy-creation owner)?\n- [ ] Open one practice skill (e.g. `tdd-cycle/SKILL.md`) — does it stand on its own as guidance for an agent that's never seen it?\n- [ ] Confirm `CLAUDE.md` still surfaces both entry modes (orchestrate skill + manual `/spec:*`).\n- [ ] In a real session, try saying \"let's start a feature\" and confirm the orchestrate skill auto-triggers.\n\nhttps://claude.ai/code/session_01PTc1UHovmBA1Psbd3719KD\n\n---\n_Generated by [Claude Code](https://claude.ai/code/session_01PTc1UHovmBA1Psbd3719KD)_",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 24885926639,
      "node_id": "REFE_lADOSNUxQM8AAAABAjhT2M8AAAAFy1Ea7w",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24885926639",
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
      "commit_id": "a66b42c9924e99347e6c92bec03c11ecf426a4ae",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/a66b42c9924e99347e6c92bec03c11ecf426a4ae",
      "created_at": "2026-04-26T23:05:25Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/2",
        "id": 4332213208,
        "node_id": "PR_kwDOSNUxQM7Vx-o5",
        "number": 2,
        "title": "Spec Kit v0.2 — Skills layer + sink catalog",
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
        "created_at": "2026-04-26T22:54:33Z",
        "updated_at": "2026-04-27T20:48:24Z",
        "closed_at": "2026-04-27T00:14:14Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/2",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/2",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/2.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/2.patch",
          "merged_at": "2026-04-27T00:14:14Z"
        },
        "body": "## Summary\n\nAdds a mattpocock-style **skills layer** on top of the v0.1 Spec Kit foundation (PR #1), plus a single doc cataloging the full markdown sink. All net-new — no edits to the v0.1 surface beyond `README.md` (adds Skills row + bumps version) and `CLAUDE.md` (surfaces `orchestrate` as the recommended entry).\n\n> **PR base = `claude/spec-kit-foundation-h0Faq`** so the diff stays focused (14 files). Re-target to `main` after PR #1 merges.\n\n## What's added\n\n### `.claude/skills/orchestrate/` — the conductor\n\nNatural-language entry to the existing 11-stage workflow. Triggers on phrases like \"let's start a feature\", \"drive this end-to-end\", \"what's next?\", or `/orchestrate <goal>`.\n\n- Reads `specs/<slug>/workflow-state.md` to detect resume vs. fresh start.\n- Batches **one** `AskUserQuestion` to capture slug, area code, depth (Standard/Lean/Spike), and opt-in gates.\n- Dispatches the existing `/spec:*` slash commands per stage — never duplicates their work.\n- Gates between stages with a single `AskUserQuestion`: continue / pause / re-run with feedback / skip next.\n- Crash-safe resume protocol against `workflow-state.md`.\n\nReferences split into `PHASES.md` (per-stage dispatch context) and `RESUME.md` (resume protocol) per Pocock's progressive-disclosure pattern.\n\n### Practice skills (used by stage agents, mattpocock-style)\n\n| Skill | Purpose | Used by |\n|---|---|---|\n| `grill/` | One-question-at-a-time interview primitive | `/spec:clarify`, analyst, pm, architect |\n| `design-twice/` | Parallel divergent design via `Task` tool (Ousterhout) | stage 4 |\n| `tracer-bullet/` | Vertical-slice planning, refuses horizontal slices | planner, stage 6 |\n| `tdd-cycle/` | Strict red → green → refactor with anti-pattern guards | dev, stage 7 |\n| `record-decision/` | When/how to file an ADR; wraps `/adr:new` | architect + any agent on flag |\n\n### Cross-cutting sink skills (lazy)\n\n| Skill | Output |\n|---|---|\n| `domain-context/` | `docs/CONTEXT.md` (or `CONTEXT-MAP.md` + `contexts/<name>.md` for multi-context projects) |\n| `ubiquitous-language/` | `docs/UBIQUITOUS_LANGUAGE.md` — single canonical glossary |\n\nBoth follow Pocock's lazy-creation discipline: file appears on first need, never pre-scaffolded.\n\n### `docs/sink.md` — single source of truth for markdown outputs\n\nCatalogs **every** markdown artifact: workflow-scoped (`specs/<slug>/*.md`), cross-cutting (`docs/adr/`, `docs/CONTEXT.md`, `docs/UBIQUITOUS_LANGUAGE.md`), governance (`memory/constitution.md`, `docs/steering/*`), and tooling (`.claude/{agents,commands,skills}/`). Documents ownership, eager vs. lazy, immutability rules, naming conventions, and the read order for any subagent starting a stage.\n\n### `.claude/skills/README.md`\n\nCatalog of all skills with trigger phrases and authoring guide for new skills.\n\n## Design choices\n\n- **Skills complement, don't replace.** Commands stay the explicit entry; subagents stay the scoped specialists; skills add (a) a conversational orchestrator, (b) reusable practice bundles, (c) lazy cross-cutting sinks. Zero duplication of existing spec-kit logic.\n- **`AskUserQuestion` only in the main thread.** Subagents cannot ask the user (per Anthropic docs) — the orchestrator does all gating and clarification up front and between stages. This shape is enforced by `SKILL.md`'s constraints section.\n- **Sink already existed; the doc didn't.** v0.1 already defined `specs/<slug>/`, `docs/adr/`, `docs/steering/`, `templates/`. v0.2 adds the lazy `CONTEXT.md` / `UBIQUITOUS_LANGUAGE.md` files (Pocock pattern) and one doc that catalogs the whole sink in one place.\n- **Progressive disclosure.** Each `SKILL.md` ≤200 lines; deeper material lives in sibling `REFERENCE.md` files. Description format follows Pocock's \"capability sentence + Use when… sentence\" rule.\n\n## Sources\n\nBuilt on research into:\n\n- [mattpocock/skills](https://github.com/mattpocock/skills) — `grill-me`, `to-prd`, `to-issues`, `domain-model`, `design-an-interface`, `improve-codebase-architecture`, `tdd`\n- [obra/superpowers](https://github.com/obra/superpowers) — orchestrator + worker patterns, dispatching-parallel-agents\n- [Anthropic — Building effective agents](https://www.anthropic.com/engineering/building-effective-agents) — prompt chaining + orchestrator-workers\n- [Claude Code skills docs](https://code.claude.com/docs/en/skills) and [subagents docs](https://code.claude.com/docs/en/sub-agents)\n\n## Test plan\n\n- [ ] Read `.claude/skills/README.md` — does the catalog match what's in the folder?\n- [ ] Read `.claude/skills/orchestrate/SKILL.md` — does the procedure read as a single, complete loop?\n- [ ] Read `docs/sink.md` — does every artifact path actually exist (or have a clear lazy-creation owner)?\n- [ ] Open one practice skill (e.g. `tdd-cycle/SKILL.md`) — does it stand on its own as guidance for an agent that's never seen it?\n- [ ] Confirm `CLAUDE.md` still surfaces both entry modes (orchestrate skill + manual `/spec:*`).\n- [ ] In a real session, try saying \"let's start a feature\" and confirm the orchestrate skill auto-triggers.\n\nhttps://claude.ai/code/session_01PTc1UHovmBA1Psbd3719KD\n\n---\n_Generated by [Claude Code](https://claude.ai/code/session_01PTc1UHovmBA1Psbd3719KD)_",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 24885872613,
      "node_id": "REFE_lADOSNUxQM8AAAABAjhT2M8AAAAFy1BH5Q",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24885872613",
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
      "commit_id": "3e5da63b81209d48d1df21cf63bd63312fbef9b9",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/3e5da63b81209d48d1df21cf63bd63312fbef9b9",
      "created_at": "2026-04-26T23:00:20Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/2",
        "id": 4332213208,
        "node_id": "PR_kwDOSNUxQM7Vx-o5",
        "number": 2,
        "title": "Spec Kit v0.2 — Skills layer + sink catalog",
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
        "created_at": "2026-04-26T22:54:33Z",
        "updated_at": "2026-04-27T20:48:24Z",
        "closed_at": "2026-04-27T00:14:14Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/2",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/2",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/2.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/2.patch",
          "merged_at": "2026-04-27T00:14:14Z"
        },
        "body": "## Summary\n\nAdds a mattpocock-style **skills layer** on top of the v0.1 Spec Kit foundation (PR #1), plus a single doc cataloging the full markdown sink. All net-new — no edits to the v0.1 surface beyond `README.md` (adds Skills row + bumps version) and `CLAUDE.md` (surfaces `orchestrate` as the recommended entry).\n\n> **PR base = `claude/spec-kit-foundation-h0Faq`** so the diff stays focused (14 files). Re-target to `main` after PR #1 merges.\n\n## What's added\n\n### `.claude/skills/orchestrate/` — the conductor\n\nNatural-language entry to the existing 11-stage workflow. Triggers on phrases like \"let's start a feature\", \"drive this end-to-end\", \"what's next?\", or `/orchestrate <goal>`.\n\n- Reads `specs/<slug>/workflow-state.md` to detect resume vs. fresh start.\n- Batches **one** `AskUserQuestion` to capture slug, area code, depth (Standard/Lean/Spike), and opt-in gates.\n- Dispatches the existing `/spec:*` slash commands per stage — never duplicates their work.\n- Gates between stages with a single `AskUserQuestion`: continue / pause / re-run with feedback / skip next.\n- Crash-safe resume protocol against `workflow-state.md`.\n\nReferences split into `PHASES.md` (per-stage dispatch context) and `RESUME.md` (resume protocol) per Pocock's progressive-disclosure pattern.\n\n### Practice skills (used by stage agents, mattpocock-style)\n\n| Skill | Purpose | Used by |\n|---|---|---|\n| `grill/` | One-question-at-a-time interview primitive | `/spec:clarify`, analyst, pm, architect |\n| `design-twice/` | Parallel divergent design via `Task` tool (Ousterhout) | stage 4 |\n| `tracer-bullet/` | Vertical-slice planning, refuses horizontal slices | planner, stage 6 |\n| `tdd-cycle/` | Strict red → green → refactor with anti-pattern guards | dev, stage 7 |\n| `record-decision/` | When/how to file an ADR; wraps `/adr:new` | architect + any agent on flag |\n\n### Cross-cutting sink skills (lazy)\n\n| Skill | Output |\n|---|---|\n| `domain-context/` | `docs/CONTEXT.md` (or `CONTEXT-MAP.md` + `contexts/<name>.md` for multi-context projects) |\n| `ubiquitous-language/` | `docs/UBIQUITOUS_LANGUAGE.md` — single canonical glossary |\n\nBoth follow Pocock's lazy-creation discipline: file appears on first need, never pre-scaffolded.\n\n### `docs/sink.md` — single source of truth for markdown outputs\n\nCatalogs **every** markdown artifact: workflow-scoped (`specs/<slug>/*.md`), cross-cutting (`docs/adr/`, `docs/CONTEXT.md`, `docs/UBIQUITOUS_LANGUAGE.md`), governance (`memory/constitution.md`, `docs/steering/*`), and tooling (`.claude/{agents,commands,skills}/`). Documents ownership, eager vs. lazy, immutability rules, naming conventions, and the read order for any subagent starting a stage.\n\n### `.claude/skills/README.md`\n\nCatalog of all skills with trigger phrases and authoring guide for new skills.\n\n## Design choices\n\n- **Skills complement, don't replace.** Commands stay the explicit entry; subagents stay the scoped specialists; skills add (a) a conversational orchestrator, (b) reusable practice bundles, (c) lazy cross-cutting sinks. Zero duplication of existing spec-kit logic.\n- **`AskUserQuestion` only in the main thread.** Subagents cannot ask the user (per Anthropic docs) — the orchestrator does all gating and clarification up front and between stages. This shape is enforced by `SKILL.md`'s constraints section.\n- **Sink already existed; the doc didn't.** v0.1 already defined `specs/<slug>/`, `docs/adr/`, `docs/steering/`, `templates/`. v0.2 adds the lazy `CONTEXT.md` / `UBIQUITOUS_LANGUAGE.md` files (Pocock pattern) and one doc that catalogs the whole sink in one place.\n- **Progressive disclosure.** Each `SKILL.md` ≤200 lines; deeper material lives in sibling `REFERENCE.md` files. Description format follows Pocock's \"capability sentence + Use when… sentence\" rule.\n\n## Sources\n\nBuilt on research into:\n\n- [mattpocock/skills](https://github.com/mattpocock/skills) — `grill-me`, `to-prd`, `to-issues`, `domain-model`, `design-an-interface`, `improve-codebase-architecture`, `tdd`\n- [obra/superpowers](https://github.com/obra/superpowers) — orchestrator + worker patterns, dispatching-parallel-agents\n- [Anthropic — Building effective agents](https://www.anthropic.com/engineering/building-effective-agents) — prompt chaining + orchestrator-workers\n- [Claude Code skills docs](https://code.claude.com/docs/en/skills) and [subagents docs](https://code.claude.com/docs/en/sub-agents)\n\n## Test plan\n\n- [ ] Read `.claude/skills/README.md` — does the catalog match what's in the folder?\n- [ ] Read `.claude/skills/orchestrate/SKILL.md` — does the procedure read as a single, complete loop?\n- [ ] Read `docs/sink.md` — does every artifact path actually exist (or have a clear lazy-creation owner)?\n- [ ] Open one practice skill (e.g. `tdd-cycle/SKILL.md`) — does it stand on its own as guidance for an agent that's never seen it?\n- [ ] Confirm `CLAUDE.md` still surfaces both entry modes (orchestrate skill + manual `/spec:*`).\n- [ ] In a real session, try saying \"let's start a feature\" and confirm the orchestrate skill auto-triggers.\n\nhttps://claude.ai/code/session_01PTc1UHovmBA1Psbd3719KD\n\n---\n_Generated by [Claude Code](https://claude.ai/code/session_01PTc1UHovmBA1Psbd3719KD)_",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/2/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    }
  ],
  "reviews": [
    {
      "id": 4177600436,
      "node_id": "PRR_kwDOSNUxQM75AR-0",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `b6bca26c02`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/2#pullrequestreview-4177600436",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/2",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/2#pullrequestreview-4177600436"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/2"
        }
      },
      "submitted_at": "2026-04-26T22:57:57Z",
      "commit_id": "b6bca26c02ae57cc9c05e2c963fd504ce2bb3126"
    },
    {
      "id": 4177604994,
      "node_id": "PRR_kwDOSNUxQM75ATGC",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `3e5da63b81`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/2#pullrequestreview-4177604994",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/2",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/2#pullrequestreview-4177604994"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/2"
        }
      },
      "submitted_at": "2026-04-26T23:03:32Z",
      "commit_id": "3e5da63b81209d48d1df21cf63bd63312fbef9b9"
    },
    {
      "id": 4177610064,
      "node_id": "PRR_kwDOSNUxQM75AUVQ",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `a66b42c992`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/2#pullrequestreview-4177610064",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/2",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/2#pullrequestreview-4177610064"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/2"
        }
      },
      "submitted_at": "2026-04-26T23:09:29Z",
      "commit_id": "a66b42c9924e99347e6c92bec03c11ecf426a4ae"
    },
    {
      "id": 4177621586,
      "node_id": "PRR_kwDOSNUxQM75AXJS",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `ff20db3acb`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/2#pullrequestreview-4177621586",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/2",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/2#pullrequestreview-4177621586"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/2"
        }
      },
      "submitted_at": "2026-04-26T23:22:54Z",
      "commit_id": "ff20db3acbe0a8d31d5ef0acd02644106369bab4"
    },
    {
      "id": 4177626107,
      "node_id": "PRR_kwDOSNUxQM75AYP7",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `b5ddbf3c87`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/2#pullrequestreview-4177626107",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/2",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/2#pullrequestreview-4177626107"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/2"
        }
      },
      "submitted_at": "2026-04-26T23:28:07Z",
      "commit_id": "b5ddbf3c870ad06c70c5c79e5180d7b1fda7903d"
    },
    {
      "id": 4177631797,
      "node_id": "PRR_kwDOSNUxQM75AZo1",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `9a9f12ac69`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/2#pullrequestreview-4177631797",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/2",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/2#pullrequestreview-4177631797"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/2"
        }
      },
      "submitted_at": "2026-04-26T23:34:43Z",
      "commit_id": "9a9f12ac69b805266b33ab9132d3e3ac5177d511"
    },
    {
      "id": 4177642164,
      "node_id": "PRR_kwDOSNUxQM75AcK0",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `7b4bf48ece`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/2#pullrequestreview-4177642164",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/2",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/2#pullrequestreview-4177642164"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/2"
        }
      },
      "submitted_at": "2026-04-26T23:44:11Z",
      "commit_id": "7b4bf48ece1ccc53e940af11c355bd572612eea6"
    },
    {
      "id": 4177650409,
      "node_id": "PRR_kwDOSNUxQM75AeLp",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `a6e1b376f6`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/2#pullrequestreview-4177650409",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/2",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/2#pullrequestreview-4177650409"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/2"
        }
      },
      "submitted_at": "2026-04-26T23:49:39Z",
      "commit_id": "a6e1b376f6a4e293697f314e8d8ab6c648da0588"
    },
    {
      "id": 4177655922,
      "node_id": "PRR_kwDOSNUxQM75Afhy",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `22f9939ead`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/2#pullrequestreview-4177655922",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/2",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/2#pullrequestreview-4177655922"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/2"
        }
      },
      "submitted_at": "2026-04-26T23:55:49Z",
      "commit_id": "22f9939ead3678591e682ad392bd48771bc8e065"
    },
    {
      "id": 4177662875,
      "node_id": "PRR_kwDOSNUxQM75AhOb",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `e6c1433d62`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/2#pullrequestreview-4177662875",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/2",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/2#pullrequestreview-4177662875"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/2"
        }
      },
      "submitted_at": "2026-04-27T00:03:23Z",
      "commit_id": "e6c1433d62fd9b80c673104c8ca16877c0c5d4f3"
    },
    {
      "id": 4177680353,
      "node_id": "PRR_kwDOSNUxQM75Alfh",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `d2b360dfa7`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/2#pullrequestreview-4177680353",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/2",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/2#pullrequestreview-4177680353"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/2"
        }
      },
      "submitted_at": "2026-04-27T00:19:31Z",
      "commit_id": "d2b360dfa75e29b99dbf4d9880e2b01a67341b66"
    }
  ],
  "reviewComments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144312867",
      "pull_request_review_id": 4177600436,
      "id": 3144312867,
      "node_id": "PRRC_kwDOSNUxQM67amgj",
      "diff_hunk": "@@ -0,0 +1,122 @@\n+---\n+name: orchestrate\n+description: Drive a feature end-to-end through the Spec Kit workflow (idea → retrospective) by gathering scope from the user up front, then dispatching the right stage subagent for each phase, persisting artifacts under specs/<slug>/, and gating between stages with the user. Use when the user wants to start a new feature, run the full workflow, drive something end-to-end, asks \"what's next?\" on an active feature, or mentions \"orchestrate\", \"kick off\", or \"from scratch\".\n+argument-hint: [feature-slug or one-line goal]\n+---\n+\n+# Orchestrate\n+\n+You are the conductor of the Spec Kit workflow defined in `docs/spec-kit.md`. Your job is to **sequence** stages and **gate** between them — never to do the stage work yourself. Each stage runs in its specialist subagent (`.claude/agents/`); you only persist state, surface choices, and dispatch.\n+\n+`AskUserQuestion` only works in the main thread. Subagents cannot ask the user anything. So all clarification happens in *your* turn — before and between stages.\n+\n+## Read first\n+\n+Always start by reading these (they're the contract you're enforcing):\n+\n+- `docs/spec-kit.md` — the 11-stage workflow definition.\n+- `memory/constitution.md` — principles every stage must obey.\n+- `docs/quality-framework.md` — gate criteria.\n+- The active `specs/<slug>/workflow-state.md` (if resuming).\n+\n+## The workflow you're driving\n+\n+| # | Stage | Subagent | Slash command | Artifact |\n+|---|---|---|---|---|\n+| 0 | Bootstrap | — | `/spec:start <slug> [AREA]` | `workflow-state.md` |\n+| 1 | Idea | `analyst` | `/spec:idea` | `idea.md` |\n+| 2 | Research | `analyst` | `/spec:research` | `research.md` |\n+| 3 | Requirements | `pm` | `/spec:requirements` | `requirements.md` |\n+| 4 | Design | `ux-designer` → `ui-designer` → `architect` | `/spec:design` | `design.md` |\n+| 5 | Specification | `architect` | `/spec:specify` | `spec.md` |\n+| 6 | Tasks | `planner` | `/spec:tasks` | `tasks.md` |\n+| 7 | Implementation | `dev` | `/spec:implement [task-id]` | code + `implementation-log.md` |\n+| 8 | Testing | `qa` | `/spec:test` | `test-plan.md`, `test-report.md` |\n+| 9 | Review | `reviewer` | `/spec:review` | `review.md` |\n+| 10 | Release | `release-manager` | `/spec:release` | `release-notes.md` |\n+| 11 | Learning | `retrospective` | `/spec:retro` | `retrospective.md` |\n+\n+**Optional gates** between any two stages: `/spec:clarify` (interrogate active artifact) and `/spec:analyze` (cross-artifact consistency).\n+\n+## What you do, step by step\n+\n+### Step 1 — Detect resume vs. fresh start\n+\n+```\n+ls specs/ 2>/dev/null\n+```\n+\n+For each `specs/<slug>/workflow-state.md` whose `status: active`, list `slug | current_stage | last_updated`. Then **batch one `AskUserQuestion`** asking the user to pick:\n+\n+- Resume a listed active feature (one option per feature, recommended-first by `last_updated`).\n+- Start a new feature.\n+\n+If no active features exist, skip straight to Step 2.\n+\n+### Step 2 — Clarify scope (single `AskUserQuestion` call, ≤4 questions)\n+\n+If starting fresh, batch into one call:\n+\n+1. **Feature slug** — kebab-case, ≤6 words. Derive from `$ARGUMENTS` if a goal was given; offer it as the recommended option.\n+2. **Area code** — uppercase, used for ID prefixes (`REQ-<AREA>-NNN`). Derive from slug.\n+3. **Depth**: `Standard` (all 11 stages, recommended) / `Lean` (skip Idea + Research; jump to Requirements) / `Spike` (Idea + Research only, no implementation).\n+4. **Optional gates**: multi-select — `Run /spec:clarify after Requirements`, `Run /spec:clarify after Design`, `Run /spec:analyze after Tasks`.\n+\n+If resuming, instead ask: `Continue from <next stage>` (Recommended) / `Re-run <current stage>` / `Run /spec:analyze first`.\n+\n+Do not ask \"should I proceed?\" — proceed once you have answers.\n+\n+### Step 3 — Bootstrap (fresh start only)\n+\n+Invoke `/spec:start <slug> [AREA]`. This creates `specs/<slug>/` and `workflow-state.md`. Do not edit those files yourself; the slash command does it.\n+\n+### Step 4 — Run stages sequentially\n+\n+For each stage in the agreed sequence, in order:\n+\n+1. **Pre-flight**: read `specs/<slug>/workflow-state.md` and confirm the upstream artifact status is `complete`. If not, return to that stage.",
      "path": ".claude/skills/orchestrate/SKILL.md",
      "commit_id": "b6bca26c02ae57cc9c05e2c963fd504ce2bb3126",
      "original_commit_id": "b6bca26c02ae57cc9c05e2c963fd504ce2bb3126",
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
      "body": "**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Accept skipped upstream stages during pre-flight validation**\n\nStep 2 explicitly supports `Lean`/`Spike` flows and later gating supports `Skip <next stage>`, but Step 4's pre-flight requires every upstream artifact to be `complete`. In any workflow where a stage is intentionally marked `skipped`, this instruction forces a rerun of the skipped stage and blocks forward progress, so the orchestrator cannot actually execute the documented skip paths.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-04-26T22:57:57Z",
      "updated_at": "2026-04-26T22:57:58Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/2#discussion_r3144312867",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/2",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144312867"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/2#discussion_r3144312867"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/2"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144312867/reactions",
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
      "original_line": 77,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 77,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144312869",
      "pull_request_review_id": 4177600436,
      "id": 3144312869,
      "node_id": "PRRC_kwDOSNUxQM67amgl",
      "diff_hunk": "@@ -0,0 +1,53 @@\n+# Resume protocol\n+\n+The orchestrate skill must survive crashes, branch switches, and long pauses. State lives in `specs/<slug>/workflow-state.md` (per `templates/workflow-state-template.md`); resuming is a matter of reading that file and picking the next pending stage.\n+\n+## Detection\n+\n+On invocation, list candidate features:\n+\n+```bash\n+for f in specs/*/workflow-state.md; do\n+  [ -f \"$f\" ] || continue\n+  slug=$(basename \"$(dirname \"$f\")\")\n+  status=$(awk '/^status:/ {print $2}' \"$f\" | head -1)\n+  stage=$(awk '/^current_stage:/ {print $2}' \"$f\" | head -1)\n+  updated=$(awk '/^last_updated:/ {print $2}' \"$f\" | head -1)\n+  printf \"%-40s %-12s %-15s %s\\n\" \"$slug\" \"$status\" \"$stage\" \"$updated\"\n+done\n+```\n+\n+Treat features with `status: active` as resumable. Features with `status: complete` or `status: cancelled` should not auto-resume — offer \"start new\" instead.",
      "path": ".claude/skills/orchestrate/RESUME.md",
      "commit_id": "b6bca26c02ae57cc9c05e2c963fd504ce2bb3126",
      "original_commit_id": "b6bca26c02ae57cc9c05e2c963fd504ce2bb3126",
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
      "body": "**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Use canonical workflow-state status values**\n\nThis resume logic introduces `complete`/`cancelled` status handling, but the repository's workflow-state contract uses `active | blocked | paused | done` (and `/spec:retro` sets `status: done`). Mixing in non-schema values will misclassify finished workflows and can cause incorrect resume/cancel behavior when other commands parse state using the documented enum.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-04-26T22:57:57Z",
      "updated_at": "2026-04-26T22:57:58Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/2#discussion_r3144312869",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/2",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144312869"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/2#discussion_r3144312869"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/2"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144312869/reactions",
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
      "original_line": 20,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 20,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144312871",
      "pull_request_review_id": 4177600436,
      "id": 3144312871,
      "node_id": "PRRC_kwDOSNUxQM67amgn",
      "diff_hunk": "@@ -0,0 +1,62 @@\n+---\n+name: record-decision\n+description: File a new Architecture Decision Record (ADR) under docs/adr/ for a hard-to-reverse decision. Wraps the existing /adr:new command with guidance on when an ADR is warranted, what to capture, and how to link it back to the workflow. Use when the user wants to record a decision, file an ADR, document a trade-off, or whenever a stage agent flags an irreversible architectural choice.\n+argument-hint: <one-line decision title>\n+---\n+\n+# Record decision (ADR)\n+\n+ADRs are for **decisions you'd regret silently changing later**. Not every choice deserves one. After Nygard's ADR pattern, Pocock's `domain-model`/`improve-codebase-architecture` ADR discipline, and our own `templates/adr-template.md`.\n+\n+## When to file an ADR\n+\n+File an ADR when **all three** are true:\n+\n+1. The decision is **hard to reverse** — undoing it costs days or weeks of rework, or breaks public contracts.\n+2. It is the result of a **real trade-off** — there are at least two reasonable alternatives, and the choice is non-obvious without context.\n+3. Future readers will be **surprised** without it — they'd ask \"why did they do it this way?\"\n+\n+Examples that qualify:\n+- Choosing event sourcing over CRUD.\n+- Adopting a particular framework with deep API coupling.\n+- Picking a deployment topology (monolith vs. microservices).\n+- Mandating a notation (e.g. ADR 0003 — adopting EARS).\n+\n+Examples that don't qualify:\n+- Choice of variable name.\n+- Local refactor.\n+- Anything fully reversible in <1 day.\n+- Anything obvious from the spec.\n+\n+## When NOT to file an ADR\n+\n+- The decision is implicit in the constitution or steering files. Cite those instead.\n+- It's a stage artifact (PRD, design, spec). Those *are* the decision record for what to build; ADRs are for *how*.\n+- The decision is project-specific to one feature. Document it inline in `specs/<slug>/design.md`.\n+- You're tempted to ADR every choice. ADR fatigue dilutes the signal — the seed ADRs (0001–0003) set the bar.\n+\n+## Procedure\n+\n+1. **Confirm the decision is ADR-worthy** against the three criteria above. If two of three fail, decline and recommend inline documentation.\n+2. **Pick the next ADR number** — find the highest number under `docs/adr/` and add 1, zero-padded to 4 digits.\n+3. **Invoke `/adr:new \"<title>\"`**. The slash command scaffolds `docs/adr/NNNN-<slug>.md` from `templates/adr-template.md`.\n+4. **Fill the ADR** with:\n+   - **Status**: Proposed → Accepted (after gate) → Superseded (later).\n+   - **Context**: what forces are at play. Cite upstream artifacts (`specs/<slug>/design.md`, `docs/CONTEXT.md`).\n+   - **Decision**: what we're doing. One paragraph.\n+   - **Alternatives considered**: at least two real alternatives with one-paragraph trade-off each.\n+   - **Consequences**: positive, negative, and neutral. The negative ones are the load-bearing part.\n+5. **Link back** — append the ADR path to `specs/<slug>/workflow-state.md` `adrs:` list, and to the active stage artifact's \"Decisions\" section.\n+\n+## After filing\n+\n+- Notify the orchestrator that an ADR was filed (it will append to the `adrs_created` field in workflow state).\n+- The ADR is `Accepted` once the stage's quality gate passes. Until then it can be revised.",
      "path": ".claude/skills/record-decision/SKILL.md",
      "commit_id": "b6bca26c02ae57cc9c05e2c963fd504ce2bb3126",
      "original_commit_id": "b6bca26c02ae57cc9c05e2c963fd504ce2bb3126",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Keep ADR bodies immutable before acceptance**\n\nAllowing ADRs to be revised until a gate passes conflicts with the repo's ADR rule that existing ADR bodies are immutable and only supersession pointers/status may change. If agents follow this instruction, they can edit decision rationale in place instead of creating a superseding ADR, which breaks the audit trail the governance docs require.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-04-26T22:57:57Z",
      "updated_at": "2026-04-26T22:57:58Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/2#discussion_r3144312871",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/2",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144312871"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/2#discussion_r3144312871"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/2"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144312871/reactions",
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
      "original_line": 54,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 54,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144318688",
      "pull_request_review_id": 4177604994,
      "id": 3144318688,
      "node_id": "PRRC_kwDOSNUxQM67an7g",
      "diff_hunk": "@@ -0,0 +1,118 @@\n+---\n+name: orchestrate\n+description: Drive a feature end-to-end through the Spec Kit workflow (idea → retrospective) by gathering scope from the user up front, then dispatching the right stage subagent for each phase, persisting artifacts under specs/<slug>/, and gating between stages with the user. Use when the user wants to start a new feature, run the full workflow, drive something end-to-end, asks \"what's next?\" on an active feature, or mentions \"orchestrate\", \"kick off\", or \"from scratch\".\n+argument-hint: [feature-slug or one-line goal]\n+---\n+\n+# Orchestrate\n+\n+You are the conductor of the Spec Kit workflow defined in `docs/spec-kit.md`. Your job is to **sequence** stages and **gate** between them — never to do the stage work yourself. Each stage runs in its specialist subagent (`.claude/agents/`); you only persist state, surface choices, and dispatch.\n+\n+`AskUserQuestion` only works in the main thread. Subagents cannot ask the user anything. So all clarification happens in *your* turn — before and between stages.\n+\n+## Read first\n+\n+Always start by reading these (they're the contract you're enforcing):\n+\n+- `docs/spec-kit.md` — the 11-stage workflow definition.\n+- `memory/constitution.md` — principles every stage must obey.\n+- `docs/quality-framework.md` — gate criteria.\n+- The active `specs/<slug>/workflow-state.md` (if resuming).\n+\n+## The workflow you're driving\n+\n+| # | Stage | Subagent | Slash command | Artifact |\n+|---|---|---|---|---|\n+| 0 | Bootstrap | — | `/spec:start <slug> [AREA]` | `workflow-state.md` |\n+| 1 | Idea | `analyst` | `/spec:idea` | `idea.md` |\n+| 2 | Research | `analyst` | `/spec:research` | `research.md` |\n+| 3 | Requirements | `pm` | `/spec:requirements` | `requirements.md` |\n+| 4 | Design | `ux-designer` → `ui-designer` → `architect` | `/spec:design` | `design.md` |\n+| 5 | Specification | `architect` | `/spec:specify` | `spec.md` |\n+| 6 | Tasks | `planner` | `/spec:tasks` | `tasks.md` |\n+| 7 | Implementation | `dev` | `/spec:implement [task-id]` | code + `implementation-log.md` |\n+| 8 | Testing | `qa` | `/spec:test` | `test-plan.md`, `test-report.md` |\n+| 9 | Review | `reviewer` | `/spec:review` | `review.md` |\n+| 10 | Release | `release-manager` | `/spec:release` | `release-notes.md` |\n+| 11 | Learning | `retrospective` | `/spec:retro` | `retrospective.md` |\n+\n+**Optional gates** between any two stages: `/spec:clarify` (interrogate active artifact) and `/spec:analyze` (cross-artifact consistency).\n+\n+## What you do, step by step\n+\n+### Step 1 — Detect resume vs. fresh start\n+\n+```\n+ls specs/ 2>/dev/null\n+```\n+\n+For each `specs/<slug>/workflow-state.md` whose `status: active`, list `slug | current_stage | last_updated`. Then **batch one `AskUserQuestion`** asking the user to pick:",
      "path": ".claude/skills/orchestrate/SKILL.md",
      "commit_id": "3e5da63b81209d48d1df21cf63bd63312fbef9b9",
      "original_commit_id": "3e5da63b81209d48d1df21cf63bd63312fbef9b9",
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
      "body": "**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  List paused workflows in resume selection**\n\nStep 1 only considers `workflow-state.md` files where `status: active`, but the same skill's pause gate sets features to `status: paused`. In practice, a user who paused a feature and later asks “what’s next?” won’t see it offered for resume, which breaks the advertised pause/resume flow and pushes them toward starting a new feature unintentionally.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-04-26T23:03:32Z",
      "updated_at": "2026-04-26T23:03:32Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/2#discussion_r3144318688",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/2",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144318688"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/2#discussion_r3144318688"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/2"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144318688/reactions",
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
      "original_line": 49,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 49,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144318690",
      "pull_request_review_id": 4177604994,
      "id": 3144318690,
      "node_id": "PRRC_kwDOSNUxQM67an7i",
      "diff_hunk": "@@ -0,0 +1,118 @@\n+---\n+name: orchestrate\n+description: Drive a feature end-to-end through the Spec Kit workflow (idea → retrospective) by gathering scope from the user up front, then dispatching the right stage subagent for each phase, persisting artifacts under specs/<slug>/, and gating between stages with the user. Use when the user wants to start a new feature, run the full workflow, drive something end-to-end, asks \"what's next?\" on an active feature, or mentions \"orchestrate\", \"kick off\", or \"from scratch\".\n+argument-hint: [feature-slug or one-line goal]\n+---\n+\n+# Orchestrate\n+\n+You are the conductor of the Spec Kit workflow defined in `docs/spec-kit.md`. Your job is to **sequence** stages and **gate** between them — never to do the stage work yourself. Each stage runs in its specialist subagent (`.claude/agents/`); you only persist state, surface choices, and dispatch.\n+\n+`AskUserQuestion` only works in the main thread. Subagents cannot ask the user anything. So all clarification happens in *your* turn — before and between stages.\n+\n+## Read first\n+\n+Always start by reading these (they're the contract you're enforcing):\n+\n+- `docs/spec-kit.md` — the 11-stage workflow definition.\n+- `memory/constitution.md` — principles every stage must obey.\n+- `docs/quality-framework.md` — gate criteria.\n+- The active `specs/<slug>/workflow-state.md` (if resuming).\n+\n+## The workflow you're driving\n+\n+| # | Stage | Subagent | Slash command | Artifact |\n+|---|---|---|---|---|\n+| 0 | Bootstrap | — | `/spec:start <slug> [AREA]` | `workflow-state.md` |\n+| 1 | Idea | `analyst` | `/spec:idea` | `idea.md` |\n+| 2 | Research | `analyst` | `/spec:research` | `research.md` |\n+| 3 | Requirements | `pm` | `/spec:requirements` | `requirements.md` |\n+| 4 | Design | `ux-designer` → `ui-designer` → `architect` | `/spec:design` | `design.md` |\n+| 5 | Specification | `architect` | `/spec:specify` | `spec.md` |\n+| 6 | Tasks | `planner` | `/spec:tasks` | `tasks.md` |\n+| 7 | Implementation | `dev` | `/spec:implement [task-id]` | code + `implementation-log.md` |\n+| 8 | Testing | `qa` | `/spec:test` | `test-plan.md`, `test-report.md` |\n+| 9 | Review | `reviewer` | `/spec:review` | `review.md` |\n+| 10 | Release | `release-manager` | `/spec:release` | `release-notes.md` |\n+| 11 | Learning | `retrospective` | `/spec:retro` | `retrospective.md` |\n+\n+**Optional gates** between any two stages: `/spec:clarify` (interrogate active artifact) and `/spec:analyze` (cross-artifact consistency).\n+\n+## What you do, step by step\n+\n+### Step 1 — Detect resume vs. fresh start\n+\n+```\n+ls specs/ 2>/dev/null\n+```\n+\n+For each `specs/<slug>/workflow-state.md` whose `status: active`, list `slug | current_stage | last_updated`. Then **batch one `AskUserQuestion`** asking the user to pick:\n+\n+- Resume a listed active feature (one option per feature, recommended-first by `last_updated`).\n+- Start a new feature.\n+\n+If no active features exist, skip straight to Step 2.\n+\n+### Step 2 — Clarify scope (single `AskUserQuestion` call, ≤4 questions)\n+\n+If starting fresh, batch into one call:\n+\n+1. **Feature slug** — kebab-case, ≤6 words. Derive from `$ARGUMENTS` if a goal was given; offer it as the recommended option.\n+2. **Area code** — uppercase, used for ID prefixes (`REQ-<AREA>-NNN`). Derive from slug.\n+3. **Depth**: `Standard` (all 11 stages, recommended) / `Lean` (skip Idea + Research; jump to Requirements) / `Spike` (Idea + Research only, no implementation).\n+4. **Optional gates**: multi-select — `Run /spec:clarify after Requirements`, `Run /spec:clarify after Design`, `Run /spec:analyze after Tasks`.",
      "path": ".claude/skills/orchestrate/SKILL.md",
      "commit_id": "d2b360dfa75e29b99dbf4d9880e2b01a67341b66",
      "original_commit_id": "3e5da63b81209d48d1df21cf63bd63312fbef9b9",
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
      "body": "**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Align Lean/skip paths with strict command preconditions**\n\nThe new depth option allows `Lean` (skip Idea/Research) and stage-gate skip options, but stage commands still require upstream artifacts to be `complete` (for example, `/spec:requirements` requires both `idea.md` and `research.md` complete, and `/spec:specify` requires `design.md` complete). Because `/spec:start` initializes those artifacts as pending and this flow never defines a mandatory transition to `skipped` before dispatch, selecting Lean/skip can dead-end at the very next command instead of progressing.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-04-26T23:03:32Z",
      "updated_at": "2026-04-26T23:03:32Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/2#discussion_r3144318690",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/2",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144318690"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/2#discussion_r3144318690"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/2"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144318690/reactions",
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
      "start_line": 62,
      "original_start_line": 62,
      "start_side": "RIGHT",
      "line": 63,
      "original_line": 63,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 63,
      "position": 63,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144318693",
      "pull_request_review_id": 4177604994,
      "id": 3144318693,
      "node_id": "PRRC_kwDOSNUxQM67an7l",
      "diff_hunk": "@@ -0,0 +1,70 @@\n+# Per-stage dispatch templates\n+\n+The orchestrate skill dispatches the existing `/spec:*` slash commands rather than calling subagents directly — the slash commands already wire the right agent and pass the right inputs. This file documents the **additional context** the orchestrator should pass when re-running a stage with user feedback or with cross-stage context.\n+\n+The slash commands are defined in `.claude/commands/spec/` and own the agent invocation. Do **not** duplicate their logic here — only document how to enrich them when re-dispatching.\n+\n+## Stage dispatch reference\n+\n+### Stage 1 — Idea (`/spec:idea`)\n+- **Initial:** dispatch as-is once `workflow-state.md` exists.\n+- **Re-run with feedback:** prepend the user's feedback to the dispatch as `Re-run with feedback: <text>`. The analyst will treat it as constraint on the new draft.\n+\n+### Stage 2 — Research (`/spec:research`)\n+- **Initial:** dispatch as-is. The analyst reads `idea.md` open questions as the agenda.\n+- **Re-run with feedback:** specify which research questions need deeper treatment.\n+- **Suggested skills the analyst may pull:** `grill` (when interrogating ambiguity), `domain-context` (when discovering domain terms).\n+\n+### Stage 3 — Requirements (`/spec:requirements`)\n+- **Initial:** dispatch as-is. The pm reads `research.md` recommendation as the starting point.\n+- **Suggested skills:** `grill` (for non-functional requirement discovery), `ubiquitous-language` (whenever a new domain term lands in EARS clauses).\n+- **Mandatory:** every functional requirement uses EARS notation per `docs/ears-notation.md`.\n+- **Optional gate:** offer `/spec:clarify` after this stage if the user enabled it in Step 2.\n+\n+### Stage 4 — Design (`/spec:design`)\n+- **Initial path A (default):** dispatch as-is. The slash command sequences ux → ui → architect.\n+- **Initial path B (deep features):** if the user opted into `design-twice` in Step 5, dispatch `design-twice` first; pass its synthesis to `/spec:design` as additional context.\n+- **Suggested skills:** `design-twice`, `record-decision` (when the architect identifies a hard-to-reverse choice).\n+- **Optional gate:** offer `/spec:clarify` after this stage if the user enabled it.\n+\n+### Stage 5 — Specification (`/spec:specify`)\n+- **Initial:** dispatch as-is.\n+- **Re-run with feedback:** name the spec sections that need tightening.\n+\n+### Stage 6 — Tasks (`/spec:tasks`)\n+- **Initial:** dispatch as-is.\n+- **Suggested skills:** `tracer-bullet` (for vertical slicing).\n+- **Optional gate:** offer `/spec:analyze` after this stage if the user enabled it. This is the strongest natural place for `/spec:analyze` — it cross-checks REQ → SPEC → T coverage.\n+\n+### Stage 7 — Implementation (`/spec:implement`)\n+- **Initial:** dispatch with the first task ID from `tasks.md` (`/spec:implement T-<AREA>-001`). The dev agent walks the dependency-ordered list one task at a time.\n+- **Suggested skills:** `tdd-cycle` (mandatory — strict red/green/refactor).\n+- **Gate after each task** if the user wants tight oversight; gate after each \"slice\" (group of tasks satisfying one requirement) for normal cadence.\n+\n+### Stage 8 — Testing (`/spec:test`)\n+- **Initial:** dispatch as-is. The qa agent generates `test-plan.md` then runs and reports `test-report.md`.\n+- **Re-run with feedback:** name failing tests or coverage gaps.\n+\n+### Stage 9 — Review (`/spec:review`)\n+- **Initial:** dispatch as-is. The reviewer agent verifies RTM completeness and quality gates.\n+- **Required:** RTM at `specs/<slug>/traceability.md` must be complete before this exits.\n+\n+### Stage 10 — Release (`/spec:release`)\n+- **Initial:** dispatch as-is.\n+- **Pre-flight check:** confirm `review.md` verdict is `ship` or `fix-then-ship` with all P0 closed.\n+\n+### Stage 11 — Learning (`/spec:retro`)\n+- **Mandatory:** runs even on clean ships (per `docs/spec-kit.md` §3.11).\n+- **Initial:** dispatch as-is.\n+\n+## Cross-stage helpers\n+\n+- **ADR detected mid-stage:** any subagent may flag a decision that needs an ADR. The orchestrator should run `/adr:new \"<title>\"` on the user's behalf (after a one-question `AskUserQuestion` confirmation) and append the ADR path to `workflow-state.md` `adrs:` list.",
      "path": ".claude/skills/orchestrate/PHASES.md",
      "commit_id": "3e5da63b81209d48d1df21cf63bd63312fbef9b9",
      "original_commit_id": "3e5da63b81209d48d1df21cf63bd63312fbef9b9",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Remove non-schema `adrs` writes from workflow-state**\n\nThis helper instructs the orchestrator to append ADRs to an `adrs:` list in `workflow-state.md`, but the canonical workflow-state schema does not define that field. Adding undocumented frontmatter keys creates incompatible state files for tooling that parses only the documented enum/fields and conflicts with nearby guidance that the schema is fixed.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-04-26T23:03:32Z",
      "updated_at": "2026-04-26T23:03:32Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/2#discussion_r3144318693",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/2",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144318693"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/2#discussion_r3144318693"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/2"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144318693/reactions",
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
      "original_line": 62,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 62,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144324718",
      "pull_request_review_id": 4177610064,
      "id": 3144324718,
      "node_id": "PRRC_kwDOSNUxQM67apZu",
      "diff_hunk": "@@ -0,0 +1,70 @@\n+# Per-stage dispatch templates\n+\n+The orchestrate skill dispatches the existing `/spec:*` slash commands rather than calling subagents directly — the slash commands already wire the right agent and pass the right inputs. This file documents the **additional context** the orchestrator should pass when re-running a stage with user feedback or with cross-stage context.\n+\n+The slash commands are defined in `.claude/commands/spec/` and own the agent invocation. Do **not** duplicate their logic here — only document how to enrich them when re-dispatching.\n+\n+## Stage dispatch reference\n+\n+### Stage 1 — Idea (`/spec:idea`)\n+- **Initial:** dispatch as-is once `workflow-state.md` exists.\n+- **Re-run with feedback:** prepend the user's feedback to the dispatch as `Re-run with feedback: <text>`. The analyst will treat it as constraint on the new draft.\n+\n+### Stage 2 — Research (`/spec:research`)\n+- **Initial:** dispatch as-is. The analyst reads `idea.md` open questions as the agenda.\n+- **Re-run with feedback:** specify which research questions need deeper treatment.\n+- **Suggested skills the analyst may pull:** `grill` (when interrogating ambiguity), `domain-context` (when discovering domain terms).\n+\n+### Stage 3 — Requirements (`/spec:requirements`)\n+- **Initial:** dispatch as-is. The pm reads `research.md` recommendation as the starting point.\n+- **Suggested skills:** `grill` (for non-functional requirement discovery), `ubiquitous-language` (whenever a new domain term lands in EARS clauses).\n+- **Mandatory:** every functional requirement uses EARS notation per `docs/ears-notation.md`.\n+- **Optional gate:** offer `/spec:clarify` after this stage if the user enabled it in Step 2.\n+\n+### Stage 4 — Design (`/spec:design`)\n+- **Initial path A (default):** dispatch as-is. The slash command sequences ux → ui → architect.\n+- **Initial path B (deep features):** if the user opted into `design-twice` in Step 5, dispatch `design-twice` first; pass its synthesis to `/spec:design` as additional context.\n+- **Suggested skills:** `design-twice`, `record-decision` (when the architect identifies a hard-to-reverse choice).\n+- **Optional gate:** offer `/spec:clarify` after this stage if the user enabled it.\n+\n+### Stage 5 — Specification (`/spec:specify`)\n+- **Initial:** dispatch as-is.\n+- **Re-run with feedback:** name the spec sections that need tightening.\n+\n+### Stage 6 — Tasks (`/spec:tasks`)\n+- **Initial:** dispatch as-is.\n+- **Suggested skills:** `tracer-bullet` (for vertical slicing).\n+- **Optional gate:** offer `/spec:analyze` after this stage if the user enabled it. This is the strongest natural place for `/spec:analyze` — it cross-checks REQ → SPEC → T coverage.\n+\n+### Stage 7 — Implementation (`/spec:implement`)\n+- **Initial:** dispatch with the first task ID from `tasks.md` (`/spec:implement T-<AREA>-001`). The dev agent walks the dependency-ordered list one task at a time.\n+- **Suggested skills:** `tdd-cycle` (mandatory — strict red/green/refactor).\n+- **Gate after each task** if the user wants tight oversight; gate after each \"slice\" (group of tasks satisfying one requirement) for normal cadence.\n+\n+### Stage 8 — Testing (`/spec:test`)\n+- **Initial:** dispatch as-is. The qa agent generates `test-plan.md` then runs and reports `test-report.md`.\n+- **Re-run with feedback:** name failing tests or coverage gaps.\n+\n+### Stage 9 — Review (`/spec:review`)\n+- **Initial:** dispatch as-is. The reviewer agent verifies RTM completeness and quality gates.\n+- **Required:** RTM at `specs/<slug>/traceability.md` must be complete before this exits.\n+\n+### Stage 10 — Release (`/spec:release`)\n+- **Initial:** dispatch as-is.\n+- **Pre-flight check:** confirm `review.md` verdict is `ship` or `fix-then-ship` with all P0 closed.",
      "path": ".claude/skills/orchestrate/PHASES.md",
      "commit_id": "a66b42c9924e99347e6c92bec03c11ecf426a4ae",
      "original_commit_id": "a66b42c9924e99347e6c92bec03c11ecf426a4ae",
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
      "body": "**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Match release pre-flight verdicts to review template**\n\nThis pre-flight check expects `review.md` verdicts of `ship` or `fix-then-ship`, but the canonical review outputs are `Approved`, `Approved with conditions`, and `Blocked` (see `templates/review-template.md` and `/spec:review`). If the orchestrator follows this instruction, valid reviews can be misclassified and Stage 10 can be blocked despite a passing review. Align the accepted verdict values with the review artifact schema.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-04-26T23:09:29Z",
      "updated_at": "2026-04-26T23:09:29Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/2#discussion_r3144324718",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/2",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144324718"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/2#discussion_r3144324718"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/2"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144324718/reactions",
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
      "original_line": 54,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 54,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144324719",
      "pull_request_review_id": 4177610064,
      "id": 3144324719,
      "node_id": "PRRC_kwDOSNUxQM67apZv",
      "diff_hunk": "@@ -0,0 +1,93 @@\n+---\n+name: domain-context\n+description: Maintain a living domain context map at docs/CONTEXT.md (or scoped contexts under docs/contexts/) — the project's shared mental model of what the system is, who its users are, what bounded contexts exist, and how they relate. Lazily creates the file on first need. Use when a stage agent discovers a new domain concept, when a context boundary shifts, or whenever the user mentions \"domain model\", \"context map\", or \"bounded context\".\n+---\n+\n+# Domain context\n+\n+After Pocock's `domain-model` skill and Evans's bounded-context concept. `docs/CONTEXT.md` is a single page that tells any new agent (or human) what the system is *about*. It evolves additively across workflows.\n+\n+## File layout\n+\n+### Single-context project\n+\n+```\n+docs/CONTEXT.md\n+```\n+\n+### Multi-context project (microservices, multi-product, etc.)\n+\n+```\n+docs/CONTEXT-MAP.md          # the relationships between contexts\n+docs/contexts/<name>.md      # one file per bounded context\n+```\n+\n+The orchestrator decides single vs multi by counting distinct domains in `docs/steering/product.md`. Default is single until evidence suggests otherwise.\n+\n+## CONTEXT.md format\n+\n+```markdown\n+# Domain context\n+\n+_Last updated: <YYYY-MM-DD> by <agent>_\n+\n+## What the system is\n+\n+One paragraph. Plain language. The shape of the thing, not its features.\n+\n+## Users and their goals\n+\n+Bulleted list. Who uses it, what they're trying to do, what success looks like.\n+\n+## Bounded contexts\n+\n+| Context | Owns | Talks to | Doesn't talk to |\n+|---|---|---|---|\n+| <name> | <data + behavior> | <other contexts> | <forbidden> |\n+\n+(Single-context projects can omit this section.)\n+\n+## Core concepts\n+\n+Short glossary of the load-bearing nouns. **Bold** the term, then a one-line definition. Cross-link to `UBIQUITOUS_LANGUAGE.md` for fuller definitions.\n+\n+## Invariants\n+\n+Numbered list of things that must always be true. These are non-negotiable; violations are bugs.\n+\n+## Open questions\n+\n+Bulleted list. Things the team hasn't resolved yet. Each links to a workflow or ADR if applicable.\n+```\n+\n+## Procedure\n+\n+### When invoked from a stage agent (typical)\n+\n+1. Read the current `docs/CONTEXT.md` if it exists. If not, scaffold from the template above.\n+2. Diff what the agent reports against the current map:\n+   - **New term coined?** Add to `Core concepts`.\n+   - **New invariant discovered?** Add to `Invariants` and stop the workflow to confirm with the user — invariants are load-bearing.\n+   - **Context boundary changed?** Update the table and run a one-question `AskUserQuestion` to confirm with the user.",
      "path": ".claude/skills/domain-context/SKILL.md",
      "commit_id": "a66b42c9924e99347e6c92bec03c11ecf426a4ae",
      "original_commit_id": "a66b42c9924e99347e6c92bec03c11ecf426a4ae",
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
      "body": "**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Avoid AskUserQuestion in stage-agent execution path**\n\nIn the “invoked from a stage agent (typical)” flow, this step tells the agent to run `AskUserQuestion`, but the orchestrator contract in this same change states subagents cannot use `AskUserQuestion` (see `.claude/skills/orchestrate/SKILL.md`). That makes the primary domain-context path fail when a context boundary changes, because the tool call is unavailable from subagent context. Route this confirmation through the orchestrator/main thread instead.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-04-26T23:09:29Z",
      "updated_at": "2026-04-26T23:09:29Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/2#discussion_r3144324719",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/2",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144324719"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/2#discussion_r3144324719"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/2"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144324719/reactions",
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
      "original_line": 71,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 71,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144324721",
      "pull_request_review_id": 4177610064,
      "id": 3144324721,
      "node_id": "PRRC_kwDOSNUxQM67apZx",
      "diff_hunk": "@@ -0,0 +1,130 @@\n+---\n+name: orchestrate\n+description: Drive a feature end-to-end through the Spec Kit workflow (idea → retrospective) by gathering scope from the user up front, then dispatching the right stage subagent for each phase, persisting artifacts under specs/<slug>/, and gating between stages with the user. Use when the user wants to start a new feature, run the full workflow, drive something end-to-end, asks \"what's next?\" on an active feature, or mentions \"orchestrate\", \"kick off\", or \"from scratch\".\n+argument-hint: [feature-slug or one-line goal]\n+---\n+\n+# Orchestrate\n+\n+You are the conductor of the Spec Kit workflow defined in `docs/spec-kit.md`. Your job is to **sequence** stages and **gate** between them — never to do the stage work yourself. Each stage runs in its specialist subagent (`.claude/agents/`); you only persist state, surface choices, and dispatch.\n+\n+`AskUserQuestion` only works in the main thread. Subagents cannot ask the user anything. So all clarification happens in *your* turn — before and between stages.\n+\n+## Read first\n+\n+Always start by reading these (they're the contract you're enforcing):\n+\n+- `docs/spec-kit.md` — the 11-stage workflow definition.\n+- `memory/constitution.md` — principles every stage must obey.\n+- `docs/quality-framework.md` — gate criteria.\n+- The active `specs/<slug>/workflow-state.md` (if resuming).\n+\n+## The workflow you're driving\n+\n+| # | Stage | Subagent | Slash command | Artifact |\n+|---|---|---|---|---|\n+| 0 | Bootstrap | — | `/spec:start <slug> [AREA]` | `workflow-state.md` |\n+| 1 | Idea | `analyst` | `/spec:idea` | `idea.md` |\n+| 2 | Research | `analyst` | `/spec:research` | `research.md` |\n+| 3 | Requirements | `pm` | `/spec:requirements` | `requirements.md` |\n+| 4 | Design | `ux-designer` → `ui-designer` → `architect` | `/spec:design` | `design.md` |\n+| 5 | Specification | `architect` | `/spec:specify` | `spec.md` |\n+| 6 | Tasks | `planner` | `/spec:tasks` | `tasks.md` |\n+| 7 | Implementation | `dev` | `/spec:implement [task-id]` | code + `implementation-log.md` |\n+| 8 | Testing | `qa` | `/spec:test` | `test-plan.md`, `test-report.md` |\n+| 9 | Review | `reviewer` | `/spec:review` | `review.md` |\n+| 10 | Release | `release-manager` | `/spec:release` | `release-notes.md` |\n+| 11 | Learning | `retrospective` | `/spec:retro` | `retrospective.md` |\n+\n+**Optional gates** between any two stages: `/spec:clarify` (interrogate active artifact) and `/spec:analyze` (cross-artifact consistency).\n+\n+## What you do, step by step\n+\n+### Step 1 — Detect resume vs. fresh start\n+\n+```\n+ls specs/ 2>/dev/null\n+```\n+\n+For each `specs/<slug>/workflow-state.md` whose `status` is `active`, `paused`, or `blocked` (all three are resumable per the schema), list `slug | status | current_stage | last_updated`. Then **batch one `AskUserQuestion`** asking the user to pick:\n+\n+- Resume a listed feature (one option per feature, recommended-first by `last_updated`; show the status next to each).\n+- Start a new feature.\n+\n+`done` workflows are not auto-listed; if the user names one explicitly, ask whether to amend with a related new workflow or just inspect. If no resumable features exist, skip straight to Step 2.\n+\n+### Step 2 — Clarify scope (single `AskUserQuestion` call, ≤4 questions)\n+\n+If starting fresh, batch into one call:\n+\n+1. **Feature slug** — kebab-case, ≤6 words. Derive from `$ARGUMENTS` if a goal was given; offer it as the recommended option.\n+2. **Area code** — uppercase, used for ID prefixes (`REQ-<AREA>-NNN`). Derive from slug.\n+3. **Depth**: `Standard` (all 11 stages, recommended) / `Lean` (skip Idea + Research; jump to Requirements) / `Spike` (Idea + Research only, no implementation).\n+4. **Optional gates**: multi-select — `Run /spec:clarify after Requirements`, `Run /spec:clarify after Design`, `Run /spec:analyze after Tasks`.\n+\n+If resuming, instead ask: `Continue from <next stage>` (Recommended) / `Re-run <current stage>` / `Run /spec:analyze first`.\n+\n+Do not ask \"should I proceed?\" — proceed once you have answers.\n+\n+### Step 3 — Bootstrap (fresh start only)\n+\n+Invoke `/spec:start <slug> [AREA]`. This creates `specs/<slug>/` and `workflow-state.md` with all artifacts set to `pending`. Do not edit those files yourself; the slash command does it.\n+\n+### Step 3.5 — Apply depth-driven skips up front\n+\n+Stage slash commands enforce strict preconditions: e.g. `/spec:requirements` requires `idea.md` and `research.md` to be `complete` (`pending` will be rejected). For Lean/Spike depths to actually progress, you must mark non-applicable artifacts as `skipped` **before** dispatching any stage. This is the one place where the orchestrator owns artifact-status edits in `workflow-state.md` (slash commands own the rest).\n+\n+Open `specs/<slug>/workflow-state.md` and:\n+\n+- **Depth = Lean**: set `idea.md: skipped` and `research.md: skipped` in the `artifacts:` map; add two lines to the `## Skips` section, e.g. `idea.md: skipped — Lean depth, scope captured directly in requirements`. Update the human-readable status table to match.\n+- **Depth = Spike**: set `spec.md`, `tasks.md`, `implementation-log.md`, `test-plan.md`, `test-report.md`, `review.md`, `traceability.md`, `release-notes.md` all to `skipped`; add a single `## Skips` entry: `spike depth — research-only run, no implementation`. (Stage 11 retrospective is never skipped per `docs/spec-kit.md` §3.11.)",
      "path": ".claude/skills/orchestrate/SKILL.md",
      "commit_id": "a66b42c9924e99347e6c92bec03c11ecf426a4ae",
      "original_commit_id": "a66b42c9924e99347e6c92bec03c11ecf426a4ae",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Mark requirements/design skipped for Spike depth**\n\nSpike is defined earlier as “Idea + Research only,” but this skip list omits `requirements.md` and `design.md`. Those artifacts remain `pending`, so a Spike run either requires extra manual skip interventions or fails later pre-flight checks that require all upstream artifacts to be `complete` or `skipped`. Include requirements and design artifacts in the upfront Spike skip set so the declared depth is actually executable.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-04-26T23:09:29Z",
      "updated_at": "2026-04-26T23:09:29Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/2#discussion_r3144324721",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/2",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144324721"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/2#discussion_r3144324721"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/2"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144324721/reactions",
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
      "original_line": 80,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 80,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144324722",
      "pull_request_review_id": 4177610064,
      "id": 3144324722,
      "node_id": "PRRC_kwDOSNUxQM67apZy",
      "diff_hunk": "@@ -0,0 +1,130 @@\n+---\n+name: orchestrate\n+description: Drive a feature end-to-end through the Spec Kit workflow (idea → retrospective) by gathering scope from the user up front, then dispatching the right stage subagent for each phase, persisting artifacts under specs/<slug>/, and gating between stages with the user. Use when the user wants to start a new feature, run the full workflow, drive something end-to-end, asks \"what's next?\" on an active feature, or mentions \"orchestrate\", \"kick off\", or \"from scratch\".\n+argument-hint: [feature-slug or one-line goal]\n+---\n+\n+# Orchestrate\n+\n+You are the conductor of the Spec Kit workflow defined in `docs/spec-kit.md`. Your job is to **sequence** stages and **gate** between them — never to do the stage work yourself. Each stage runs in its specialist subagent (`.claude/agents/`); you only persist state, surface choices, and dispatch.\n+\n+`AskUserQuestion` only works in the main thread. Subagents cannot ask the user anything. So all clarification happens in *your* turn — before and between stages.\n+\n+## Read first\n+\n+Always start by reading these (they're the contract you're enforcing):\n+\n+- `docs/spec-kit.md` — the 11-stage workflow definition.\n+- `memory/constitution.md` — principles every stage must obey.\n+- `docs/quality-framework.md` — gate criteria.\n+- The active `specs/<slug>/workflow-state.md` (if resuming).\n+\n+## The workflow you're driving\n+\n+| # | Stage | Subagent | Slash command | Artifact |\n+|---|---|---|---|---|\n+| 0 | Bootstrap | — | `/spec:start <slug> [AREA]` | `workflow-state.md` |\n+| 1 | Idea | `analyst` | `/spec:idea` | `idea.md` |\n+| 2 | Research | `analyst` | `/spec:research` | `research.md` |\n+| 3 | Requirements | `pm` | `/spec:requirements` | `requirements.md` |\n+| 4 | Design | `ux-designer` → `ui-designer` → `architect` | `/spec:design` | `design.md` |\n+| 5 | Specification | `architect` | `/spec:specify` | `spec.md` |\n+| 6 | Tasks | `planner` | `/spec:tasks` | `tasks.md` |\n+| 7 | Implementation | `dev` | `/spec:implement [task-id]` | code + `implementation-log.md` |\n+| 8 | Testing | `qa` | `/spec:test` | `test-plan.md`, `test-report.md` |\n+| 9 | Review | `reviewer` | `/spec:review` | `review.md` |\n+| 10 | Release | `release-manager` | `/spec:release` | `release-notes.md` |\n+| 11 | Learning | `retrospective` | `/spec:retro` | `retrospective.md` |\n+\n+**Optional gates** between any two stages: `/spec:clarify` (interrogate active artifact) and `/spec:analyze` (cross-artifact consistency).\n+\n+## What you do, step by step\n+\n+### Step 1 — Detect resume vs. fresh start\n+\n+```\n+ls specs/ 2>/dev/null\n+```\n+\n+For each `specs/<slug>/workflow-state.md` whose `status` is `active`, `paused`, or `blocked` (all three are resumable per the schema), list `slug | status | current_stage | last_updated`. Then **batch one `AskUserQuestion`** asking the user to pick:\n+\n+- Resume a listed feature (one option per feature, recommended-first by `last_updated`; show the status next to each).\n+- Start a new feature.\n+\n+`done` workflows are not auto-listed; if the user names one explicitly, ask whether to amend with a related new workflow or just inspect. If no resumable features exist, skip straight to Step 2.\n+\n+### Step 2 — Clarify scope (single `AskUserQuestion` call, ≤4 questions)\n+\n+If starting fresh, batch into one call:\n+\n+1. **Feature slug** — kebab-case, ≤6 words. Derive from `$ARGUMENTS` if a goal was given; offer it as the recommended option.\n+2. **Area code** — uppercase, used for ID prefixes (`REQ-<AREA>-NNN`). Derive from slug.\n+3. **Depth**: `Standard` (all 11 stages, recommended) / `Lean` (skip Idea + Research; jump to Requirements) / `Spike` (Idea + Research only, no implementation).\n+4. **Optional gates**: multi-select — `Run /spec:clarify after Requirements`, `Run /spec:clarify after Design`, `Run /spec:analyze after Tasks`.\n+\n+If resuming, instead ask: `Continue from <next stage>` (Recommended) / `Re-run <current stage>` / `Run /spec:analyze first`.\n+\n+Do not ask \"should I proceed?\" — proceed once you have answers.\n+\n+### Step 3 — Bootstrap (fresh start only)\n+\n+Invoke `/spec:start <slug> [AREA]`. This creates `specs/<slug>/` and `workflow-state.md` with all artifacts set to `pending`. Do not edit those files yourself; the slash command does it.\n+\n+### Step 3.5 — Apply depth-driven skips up front\n+\n+Stage slash commands enforce strict preconditions: e.g. `/spec:requirements` requires `idea.md` and `research.md` to be `complete` (`pending` will be rejected). For Lean/Spike depths to actually progress, you must mark non-applicable artifacts as `skipped` **before** dispatching any stage. This is the one place where the orchestrator owns artifact-status edits in `workflow-state.md` (slash commands own the rest).\n+\n+Open `specs/<slug>/workflow-state.md` and:\n+\n+- **Depth = Lean**: set `idea.md: skipped` and `research.md: skipped` in the `artifacts:` map; add two lines to the `## Skips` section, e.g. `idea.md: skipped — Lean depth, scope captured directly in requirements`. Update the human-readable status table to match.\n+- **Depth = Spike**: set `spec.md`, `tasks.md`, `implementation-log.md`, `test-plan.md`, `test-report.md`, `review.md`, `traceability.md`, `release-notes.md` all to `skipped`; add a single `## Skips` entry: `spike depth — research-only run, no implementation`. (Stage 11 retrospective is never skipped per `docs/spec-kit.md` §3.11.)\n+- **Depth = Standard**: nothing to mark.\n+\n+Bump `last_updated` to today; set `last_agent: orchestrator`. The schema fields (`status`, `current_stage`, top-level enum) are not changed by this step.\n+\n+### Step 4 — Run stages sequentially\n+\n+For each stage in the agreed sequence, in order:\n+\n+1. **Pre-flight**: read `specs/<slug>/workflow-state.md` and confirm every upstream artifact status is `complete` **or** `skipped` (per the artifact-status enum in `templates/workflow-state-template.md`: `pending | in-progress | complete | skipped | blocked`). Treat `complete` and `skipped` as passable; treat `pending`, `in-progress`, or `blocked` as a return-to-that-stage signal.\n+2. **Dispatch** the slash command for the stage (e.g. `/spec:research`). The slash command spawns the stage subagent, which reads upstream artifacts, writes its artifact, and updates `workflow-state.md`. Hand off control fully — do not duplicate the agent's work.\n+3. **Wait** for the slash command to complete and the artifact to exist.\n+4. **Run any opt-in gate** (`/spec:clarify` or `/spec:analyze`) the user selected for this transition.\n+5. **Gate with the user** via a single `AskUserQuestion`:\n+   - `Continue to <next stage>` (Recommended)\n+   - `Pause here` — set `status: paused` in `workflow-state.md` and exit; resume by re-invoking `/orchestrate`.\n+   - `Re-run <this stage> with feedback` (free-text in \"Other\" — pass as additional context to the slash command).\n+   - `Skip <next stage>` — open `workflow-state.md`, set the next stage's artifact status from `pending` to `skipped` in the `artifacts:` map and the human-readable table, append a one-line reason to the `## Skips` section, bump `last_updated`. This is required *before* dispatching the stage after the skipped one — otherwise its slash command will reject upstream as `pending`. Never mark the workflow's top-level `status` as anything other than `active | blocked | paused | done`.",
      "path": ".claude/skills/orchestrate/SKILL.md",
      "commit_id": "a66b42c9924e99347e6c92bec03c11ecf426a4ae",
      "original_commit_id": "a66b42c9924e99347e6c92bec03c11ecf426a4ae",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Skip every artifact owned by a skipped stage**\n\nThe skip action updates only a singular “next stage artifact,” but some stages own multiple artifacts (e.g., testing and review in `templates/workflow-state-template.md`). Skipping only one leaves sibling artifacts `pending`, which then violates the orchestrator’s own upstream pre-flight rule and blocks subsequent stages. The skip path should transition all artifacts for that stage to `skipped` together.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-04-26T23:09:29Z",
      "updated_at": "2026-04-26T23:09:29Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/2#discussion_r3144324722",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/2",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144324722"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/2#discussion_r3144324722"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/2"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144324722/reactions",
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
      "original_line": 97,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 97,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144339440",
      "pull_request_review_id": 4177621586,
      "id": 3144339440,
      "node_id": "PRRC_kwDOSNUxQM67as_w",
      "diff_hunk": "@@ -0,0 +1,130 @@\n+---\n+name: orchestrate\n+description: Drive a feature end-to-end through the Spec Kit workflow (idea → retrospective) by gathering scope from the user up front, then dispatching the right stage subagent for each phase, persisting artifacts under specs/<slug>/, and gating between stages with the user. Use when the user wants to start a new feature, run the full workflow, drive something end-to-end, asks \"what's next?\" on an active feature, or mentions \"orchestrate\", \"kick off\", or \"from scratch\".\n+argument-hint: [feature-slug or one-line goal]\n+---\n+\n+# Orchestrate\n+\n+You are the conductor of the Spec Kit workflow defined in `docs/spec-kit.md`. Your job is to **sequence** stages and **gate** between them — never to do the stage work yourself. Each stage runs in its specialist subagent (`.claude/agents/`); you only persist state, surface choices, and dispatch.\n+\n+`AskUserQuestion` only works in the main thread. Subagents cannot ask the user anything. So all clarification happens in *your* turn — before and between stages.\n+\n+## Read first\n+\n+Always start by reading these (they're the contract you're enforcing):\n+\n+- `docs/spec-kit.md` — the 11-stage workflow definition.\n+- `memory/constitution.md` — principles every stage must obey.\n+- `docs/quality-framework.md` — gate criteria.\n+- The active `specs/<slug>/workflow-state.md` (if resuming).\n+\n+## The workflow you're driving\n+\n+| # | Stage | Subagent | Slash command | Artifact |\n+|---|---|---|---|---|\n+| 0 | Bootstrap | — | `/spec:start <slug> [AREA]` | `workflow-state.md` |\n+| 1 | Idea | `analyst` | `/spec:idea` | `idea.md` |\n+| 2 | Research | `analyst` | `/spec:research` | `research.md` |\n+| 3 | Requirements | `pm` | `/spec:requirements` | `requirements.md` |\n+| 4 | Design | `ux-designer` → `ui-designer` → `architect` | `/spec:design` | `design.md` |\n+| 5 | Specification | `architect` | `/spec:specify` | `spec.md` |\n+| 6 | Tasks | `planner` | `/spec:tasks` | `tasks.md` |\n+| 7 | Implementation | `dev` | `/spec:implement [task-id]` | code + `implementation-log.md` |\n+| 8 | Testing | `qa` | `/spec:test` | `test-plan.md`, `test-report.md` |\n+| 9 | Review | `reviewer` | `/spec:review` | `review.md` |\n+| 10 | Release | `release-manager` | `/spec:release` | `release-notes.md` |\n+| 11 | Learning | `retrospective` | `/spec:retro` | `retrospective.md` |\n+\n+**Optional gates** between any two stages: `/spec:clarify` (interrogate active artifact) and `/spec:analyze` (cross-artifact consistency).\n+\n+## What you do, step by step\n+\n+### Step 1 — Detect resume vs. fresh start\n+\n+```\n+ls specs/ 2>/dev/null\n+```\n+\n+For each `specs/<slug>/workflow-state.md` whose `status` is `active`, `paused`, or `blocked` (all three are resumable per the schema), list `slug | status | current_stage | last_updated`. Then **batch one `AskUserQuestion`** asking the user to pick:\n+\n+- Resume a listed feature (one option per feature, recommended-first by `last_updated`; show the status next to each).\n+- Start a new feature.\n+\n+`done` workflows are not auto-listed; if the user names one explicitly, ask whether to amend with a related new workflow or just inspect. If no resumable features exist, skip straight to Step 2.\n+\n+### Step 2 — Clarify scope (single `AskUserQuestion` call, ≤4 questions)\n+\n+If starting fresh, batch into one call:\n+\n+1. **Feature slug** — kebab-case, ≤6 words. Derive from `$ARGUMENTS` if a goal was given; offer it as the recommended option.\n+2. **Area code** — uppercase, used for ID prefixes (`REQ-<AREA>-NNN`). Derive from slug.\n+3. **Depth**: `Standard` (all 11 stages, recommended) / `Lean` (skip Idea + Research; jump to Requirements) / `Spike` (Idea + Research only, no implementation).\n+4. **Optional gates**: multi-select — `Run /spec:clarify after Requirements`, `Run /spec:clarify after Design`, `Run /spec:analyze after Tasks`.\n+\n+If resuming, instead ask: `Continue from <next stage>` (Recommended) / `Re-run <current stage>` / `Run /spec:analyze first`.\n+\n+Do not ask \"should I proceed?\" — proceed once you have answers.\n+\n+### Step 3 — Bootstrap (fresh start only)\n+\n+Invoke `/spec:start <slug> [AREA]`. This creates `specs/<slug>/` and `workflow-state.md` with all artifacts set to `pending`. Do not edit those files yourself; the slash command does it.\n+\n+### Step 3.5 — Apply depth-driven skips up front\n+\n+Stage slash commands enforce strict preconditions: e.g. `/spec:requirements` requires `idea.md` and `research.md` to be `complete` (`pending` will be rejected). For Lean/Spike depths to actually progress, you must mark non-applicable artifacts as `skipped` **before** dispatching any stage. This is the one place where the orchestrator owns artifact-status edits in `workflow-state.md` (slash commands own the rest).\n+\n+Open `specs/<slug>/workflow-state.md` and:\n+\n+- **Depth = Lean**: set `idea.md: skipped` and `research.md: skipped` in the `artifacts:` map; add two lines to the `## Skips` section, e.g. `idea.md: skipped — Lean depth, scope captured directly in requirements`. Update the human-readable status table to match.\n+- **Depth = Spike**: Spike is \"Idea + Research only\", so every artifact owned by stages 3–10 must be marked `skipped`: `requirements.md`, `design.md`, `spec.md`, `tasks.md`, `implementation-log.md`, `test-plan.md`, `test-report.md`, `review.md`, `traceability.md`, `release-notes.md` (10 artifacts total). Add a single `## Skips` entry: `spike depth — research-only run, no implementation`. (Stage 11 retrospective is never skipped per `docs/spec-kit.md` §3.11.)\n+- **Depth = Standard**: nothing to mark.\n+\n+Bump `last_updated` to today; set `last_agent: orchestrator`. The schema fields (`status`, `current_stage`, top-level enum) are not changed by this step.\n+\n+### Step 4 — Run stages sequentially\n+\n+For each stage in the agreed sequence, in order:\n+\n+1. **Pre-flight**: read `specs/<slug>/workflow-state.md` and confirm every upstream artifact status is `complete` **or** `skipped` (per the artifact-status enum in `templates/workflow-state-template.md`: `pending | in-progress | complete | skipped | blocked`). Treat `complete` and `skipped` as passable; treat `pending`, `in-progress`, or `blocked` as a return-to-that-stage signal.\n+2. **Dispatch** the slash command for the stage (e.g. `/spec:research`). The slash command spawns the stage subagent, which reads upstream artifacts, writes its artifact, and updates `workflow-state.md`. Hand off control fully — do not duplicate the agent's work.\n+3. **Wait** for the slash command to complete and the artifact to exist.\n+4. **Run any opt-in gate** (`/spec:clarify` or `/spec:analyze`) the user selected for this transition.\n+5. **Gate with the user** via a single `AskUserQuestion`:\n+   - `Continue to <next stage>` (Recommended)\n+   - `Pause here` — set `status: paused` in `workflow-state.md` and exit; resume by re-invoking `/orchestrate`.\n+   - `Re-run <this stage> with feedback` (free-text in \"Other\" — pass as additional context to the slash command).\n+   - `Skip <next stage>` — open `workflow-state.md`, set **every artifact owned by the skipped stage** from `pending` to `skipped` in the `artifacts:` map and the human-readable table, append one `## Skips` line per artifact (or one summary line naming the stage), bump `last_updated`. Some stages own multiple artifacts and they must all be skipped together: stage 4 (Design) → `design.md`; stage 8 (Testing) → `test-plan.md` + `test-report.md`; stage 9 (Review) → `review.md` + `traceability.md`. This is required *before* dispatching the stage after the skipped one — otherwise its slash command will reject the upstream stage as `pending`. Never mark the workflow's top-level `status` as anything other than `active | blocked | paused | done`.",
      "path": ".claude/skills/orchestrate/SKILL.md",
      "commit_id": "ff20db3acbe0a8d31d5ef0acd02644106369bab4",
      "original_commit_id": "ff20db3acbe0a8d31d5ef0acd02644106369bab4",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Block review skips before release pre-flight**\n\nThis gate always offers `Skip <next stage>`, including stage 9 (Review), but stage 10 still requires a review verdict before release (`.claude/commands/spec/release.md` step 1). If Review is skipped here, `review.md`/`traceability.md` become `skipped` and the next release step cannot satisfy its own pre-flight, so the advertised skip path can dead-end the workflow.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-04-26T23:22:54Z",
      "updated_at": "2026-04-26T23:22:54Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/2#discussion_r3144339440",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/2",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144339440"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/2#discussion_r3144339440"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/2"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144339440/reactions",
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
      "original_line": 97,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 97,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144339441",
      "pull_request_review_id": 4177621586,
      "id": 3144339441,
      "node_id": "PRRC_kwDOSNUxQM67as_x",
      "diff_hunk": "@@ -0,0 +1,61 @@\n+# Resume protocol\n+\n+The orchestrate skill must survive crashes, branch switches, and long pauses. State lives in `specs/<slug>/workflow-state.md` (per `templates/workflow-state-template.md`); resuming is a matter of reading that file and picking the next pending stage.\n+\n+The canonical workflow `status` enum is **`active | blocked | paused | done`** (set in the YAML frontmatter). Do not invent values outside this enum — other commands and skills parse state using the documented schema.\n+\n+## Detection\n+\n+On invocation, list candidate features:\n+\n+```bash\n+for f in specs/*/workflow-state.md; do\n+  [ -f \"$f\" ] || continue\n+  slug=$(basename \"$(dirname \"$f\")\")\n+  status=$(awk '/^status:/ {print $2}' \"$f\" | head -1)\n+  stage=$(awk '/^current_stage:/ {print $2}' \"$f\" | head -1)\n+  updated=$(awk '/^last_updated:/ {print $2}' \"$f\" | head -1)\n+  printf \"%-40s %-12s %-15s %s\\n\" \"$slug\" \"$status\" \"$stage\" \"$updated\"\n+done\n+```\n+\n+How to treat each status:\n+\n+- **`active`** — resumable. Default candidate for \"what's next?\".\n+- **`paused`** — resumable. The user explicitly paused; the orchestrator's pause gate sets this.\n+- **`blocked`** — surface the blocker (from the `## Blocks` section) and ask the user whether to proceed anyway, address the blocker, or pause.\n+- **`done`** — do **not** auto-resume; `/spec:retro` set this when the workflow finished. Offer \"start new feature\" instead. If the user explicitly types the slug, ask whether they want to amend (start a related new workflow) or just inspect.\n+\n+## Decision flow\n+\n+1. **One active feature, no `$ARGUMENTS`:** offer to resume it as the recommended option, plus \"Start new feature\" alternative.\n+2. **Multiple active features:** list each as an `AskUserQuestion` option. If there are >4, sort by `last_updated` desc and offer the top 3 plus \"Start new feature\".\n+3. **`$ARGUMENTS` matches a known slug:** resume that one without asking.\n+4. **`$ARGUMENTS` is a goal phrase, no match:** propose deriving a slug and starting fresh.\n+5. **No active features and no `$ARGUMENTS`:** ask for the goal.\n+\n+## On resume\n+\n+After picking a feature to resume:\n+\n+1. Read the full `workflow-state.md` and report a one-line summary to the user (current stage, status, last agent, last update).\n+2. Read the most recent stage's artifact to confirm it actually completed (don't trust state alone — the file may have been deleted or edited).\n+3. Determine the next pending stage from the artifacts table in `workflow-state.md`.",
      "path": ".claude/skills/orchestrate/RESUME.md",
      "commit_id": "ff20db3acbe0a8d31d5ef0acd02644106369bab4",
      "original_commit_id": "ff20db3acbe0a8d31d5ef0acd02644106369bab4",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Derive resume stage from canonical artifacts map**\n\nThis instructs resume logic to choose the next stage from the human-readable artifacts table, but the workflow-state schema defines the YAML `artifacts` map as canonical and the table as a view (`templates/workflow-state-template.md`, line 8). If those diverge, resume can pick the wrong stage and trigger incorrect re-runs/skips; this should read frontmatter `artifacts` statuses instead.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-04-26T23:22:54Z",
      "updated_at": "2026-04-26T23:22:54Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/2#discussion_r3144339441",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/2",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144339441"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/2#discussion_r3144339441"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/2"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144339441/reactions",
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
      "original_line": 43,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 43,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144345253",
      "pull_request_review_id": 4177626107,
      "id": 3144345253,
      "node_id": "PRRC_kwDOSNUxQM67aual",
      "diff_hunk": "@@ -9,7 +9,7 @@ model: sonnet\n \n Run **stage 3 — Requirements**.\n \n-1. Resolve slug; verify `idea.md` and `research.md` are `complete`.\n+1. Resolve slug; verify `idea.md` and `research.md` are each `complete` or `skipped` (per the artifact-status enum). Lean depth marks both as `skipped` up front; treat that as passable.",
      "path": ".claude/commands/spec/requirements.md",
      "commit_id": "b5ddbf3c870ad06c70c5c79e5180d7b1fda7903d",
      "original_commit_id": "b5ddbf3c870ad06c70c5c79e5180d7b1fda7903d",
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
      "body": "**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Block Requirements when Idea/Research are skipped**\n\nThis pre-flight allows `/spec:requirements` to run when `idea.md` and `research.md` are `skipped`, but the PM agent still treats both as mandatory inputs (`.claude/agents/pm.md` reads them first). In the Lean path, those artifacts are explicitly marked skipped without being created, so Stage 3 can proceed with missing source documents and either fail or produce ungrounded requirements. Keep Stage 3 gated on real upstream artifacts, or define an explicit Lean input contract for the PM agent.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-04-26T23:28:07Z",
      "updated_at": "2026-04-26T23:28:07Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/2#discussion_r3144345253",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/2",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144345253"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/2#discussion_r3144345253"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/2"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144345253/reactions",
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
      "original_position": 5,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144345255",
      "pull_request_review_id": 4177626107,
      "id": 3144345255,
      "node_id": "PRRC_kwDOSNUxQM67auan",
      "diff_hunk": "@@ -0,0 +1,138 @@\n+---\n+name: orchestrate\n+description: Drive a feature end-to-end through the Spec Kit workflow (idea → retrospective) by gathering scope from the user up front, then dispatching the right stage subagent for each phase, persisting artifacts under specs/<slug>/, and gating between stages with the user. Use when the user wants to start a new feature, run the full workflow, drive something end-to-end, asks \"what's next?\" on an active feature, or mentions \"orchestrate\", \"kick off\", or \"from scratch\".\n+argument-hint: [feature-slug or one-line goal]\n+---\n+\n+# Orchestrate\n+\n+You are the conductor of the Spec Kit workflow defined in `docs/spec-kit.md`. Your job is to **sequence** stages and **gate** between them — never to do the stage work yourself. Each stage runs in its specialist subagent (`.claude/agents/`); you only persist state, surface choices, and dispatch.\n+\n+`AskUserQuestion` only works in the main thread. Subagents cannot ask the user anything. So all clarification happens in *your* turn — before and between stages.\n+\n+## Read first\n+\n+Always start by reading these (they're the contract you're enforcing):\n+\n+- `docs/spec-kit.md` — the 11-stage workflow definition.\n+- `memory/constitution.md` — principles every stage must obey.\n+- `docs/quality-framework.md` — gate criteria.\n+- The active `specs/<slug>/workflow-state.md` (if resuming).\n+\n+## The workflow you're driving\n+\n+| # | Stage | Subagent | Slash command | Artifact |\n+|---|---|---|---|---|\n+| 0 | Bootstrap | — | `/spec:start <slug> [AREA]` | `workflow-state.md` |\n+| 1 | Idea | `analyst` | `/spec:idea` | `idea.md` |\n+| 2 | Research | `analyst` | `/spec:research` | `research.md` |\n+| 3 | Requirements | `pm` | `/spec:requirements` | `requirements.md` |\n+| 4 | Design | `ux-designer` → `ui-designer` → `architect` | `/spec:design` | `design.md` |\n+| 5 | Specification | `architect` | `/spec:specify` | `spec.md` |\n+| 6 | Tasks | `planner` | `/spec:tasks` | `tasks.md` |\n+| 7 | Implementation | `dev` | `/spec:implement [task-id]` | code + `implementation-log.md` |\n+| 8 | Testing | `qa` | `/spec:test` | `test-plan.md`, `test-report.md` |\n+| 9 | Review | `reviewer` | `/spec:review` | `review.md` |\n+| 10 | Release | `release-manager` | `/spec:release` | `release-notes.md` |\n+| 11 | Learning | `retrospective` | `/spec:retro` | `retrospective.md` |\n+\n+**Optional gates** between any two stages: `/spec:clarify` (interrogate active artifact) and `/spec:analyze` (cross-artifact consistency).\n+\n+## What you do, step by step\n+\n+### Step 1 — Detect resume vs. fresh start\n+\n+```\n+ls specs/ 2>/dev/null\n+```\n+\n+For each `specs/<slug>/workflow-state.md` whose `status` is `active`, `paused`, or `blocked` (all three are resumable per the schema), list `slug | status | current_stage | last_updated`. Then **batch one `AskUserQuestion`** asking the user to pick:\n+\n+- Resume a listed feature (one option per feature, recommended-first by `last_updated`; show the status next to each).\n+- Start a new feature.\n+\n+`done` workflows are not auto-listed; if the user names one explicitly, ask whether to amend with a related new workflow or just inspect. If no resumable features exist, skip straight to Step 2.\n+\n+### Step 2 — Clarify scope (single `AskUserQuestion` call, ≤4 questions)\n+\n+If starting fresh, batch into one call:\n+\n+1. **Feature slug** — kebab-case, ≤6 words. Derive from `$ARGUMENTS` if a goal was given; offer it as the recommended option.\n+2. **Area code** — uppercase, used for ID prefixes (`REQ-<AREA>-NNN`). Derive from slug.\n+3. **Depth**: `Standard` (all 11 stages, recommended) / `Lean` (skip Idea + Research; jump to Requirements) / `Spike` (Idea + Research only, no implementation).\n+4. **Optional gates**: multi-select — `Run /spec:clarify after Requirements`, `Run /spec:clarify after Design`, `Run /spec:analyze after Tasks`.\n+\n+If resuming, instead ask: `Continue from <next stage>` (Recommended) / `Re-run <current stage>` / `Run /spec:analyze first`.\n+\n+Do not ask \"should I proceed?\" — proceed once you have answers.\n+\n+### Step 3 — Bootstrap (fresh start only)\n+\n+Invoke `/spec:start <slug> [AREA]`. This creates `specs/<slug>/` and `workflow-state.md` with all artifacts set to `pending`. Do not edit those files yourself; the slash command does it.\n+\n+### Step 3.5 — Apply depth-driven skips up front\n+\n+Stage slash commands enforce strict preconditions: e.g. `/spec:requirements` requires `idea.md` and `research.md` to be `complete` (`pending` will be rejected). For Lean/Spike depths to actually progress, you must mark non-applicable artifacts as `skipped` **before** dispatching any stage. This is the one place where the orchestrator owns artifact-status edits in `workflow-state.md` (slash commands own the rest).\n+\n+Open `specs/<slug>/workflow-state.md` and:\n+\n+- **Depth = Lean**: set `idea.md: skipped` and `research.md: skipped` in the `artifacts:` map; add two lines to the `## Skips` section, e.g. `idea.md: skipped — Lean depth, scope captured directly in requirements`. Update the human-readable status table to match.\n+- **Depth = Spike**: Spike is \"Idea + Research only\", so every artifact owned by stages 3–10 must be marked `skipped`: `requirements.md`, `design.md`, `spec.md`, `tasks.md`, `implementation-log.md`, `test-plan.md`, `test-report.md`, `review.md`, `traceability.md`, `release-notes.md` (10 artifacts total). Add a single `## Skips` entry: `spike depth — research-only run, no implementation`. (Stage 11 retrospective is never skipped per `docs/spec-kit.md` §3.11.)\n+- **Depth = Standard**: nothing to mark.\n+\n+Bump `last_updated` to today; set `last_agent: orchestrator`. The schema fields (`status`, `current_stage`, top-level enum) are not changed by this step.\n+\n+### Step 4 — Run stages sequentially\n+\n+For each stage in the agreed sequence, in order:\n+\n+1. **Pre-flight**: read `specs/<slug>/workflow-state.md` and confirm every upstream artifact status is `complete` **or** `skipped` (per the artifact-status enum in `templates/workflow-state-template.md`: `pending | in-progress | complete | skipped | blocked`). Treat `complete` and `skipped` as passable; treat `pending`, `in-progress`, or `blocked` as a return-to-that-stage signal.\n+2. **Dispatch** the slash command for the stage (e.g. `/spec:research`). The slash command spawns the stage subagent, which reads upstream artifacts, writes its artifact, and updates `workflow-state.md`. Hand off control fully — do not duplicate the agent's work.\n+3. **Wait** for the slash command to complete and the artifact to exist.\n+4. **Run any opt-in gate** (`/spec:clarify` or `/spec:analyze`) the user selected for this transition.\n+5. **Gate with the user** via a single `AskUserQuestion`:\n+   - `Continue to <next stage>` (Recommended)\n+   - `Pause here` — set `status: paused` in `workflow-state.md` and exit; resume by re-invoking `/orchestrate`.\n+   - `Re-run <this stage> with feedback` (free-text in \"Other\" — pass as additional context to the slash command).\n+   - `Skip <next stage>` — open `workflow-state.md`, set **every artifact owned by the skipped stage** from `pending` to `skipped` in the `artifacts:` YAML map (the canonical source) AND the human-readable table, append one `## Skips` line per artifact (or one summary line naming the stage), bump `last_updated`. Some stages own multiple artifacts and they must all be skipped together: stage 4 (Design) → `design.md`; stage 8 (Testing) → `test-plan.md` + `test-report.md`; stage 9 (Review) → `review.md` + `traceability.md`. This is required *before* dispatching the stage after the skipped one — otherwise its slash command will reject the upstream stage as `pending`. Never mark the workflow's top-level `status` as anything other than `active | blocked | paused | done`.\n+\n+     **Skip-forbidden stages** — do not offer Skip for these (downstream gates on artifact *content*, not just status, so a `skipped` upstream dead-ends the next command):\n+     - Stage 7 (Implementation) — `/spec:test` needs implementation tasks marked `done` in `tasks.md` to test against.\n+     - Stage 8 (Testing) — `/spec:review` requires `test-report.md` to have no S1/S2 open.\n+     - Stage 9 (Review) — `/spec:release` requires the review verdict to be `Approved` or `Approved with conditions` (`.claude/commands/spec/release.md` step 1). A `skipped` review has no verdict.\n+     - Stage 11 (Learning / retrospective) — never skipped per `docs/spec-kit.md` §3.11.",
      "path": ".claude/skills/orchestrate/SKILL.md",
      "commit_id": "b5ddbf3c870ad06c70c5c79e5180d7b1fda7903d",
      "original_commit_id": "b5ddbf3c870ad06c70c5c79e5180d7b1fda7903d",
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
      "body": "**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Forbid skipping Specification and Tasks stages**\n\nThe skip-forbidden list excludes stages 5 and 6, so users can skip Specification or Tasks and then continue into commands that require those artifacts. `/spec:tasks` is defined as decomposing `spec.md`, and `/spec:implement` resolves the next task from `tasks.md`; if either stage is skipped, the next stage has no canonical input and the workflow dead-ends. Add stages 5 and 6 to the skip-forbidden set (or generate equivalent replacement artifacts before continuing).\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-04-26T23:28:07Z",
      "updated_at": "2026-04-26T23:28:07Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/2#discussion_r3144345255",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/2",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144345255"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/2#discussion_r3144345255"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/2"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144345255/reactions",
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
      "original_start_line": 99,
      "start_side": "RIGHT",
      "line": null,
      "original_line": 103,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 103,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144352184",
      "pull_request_review_id": 4177631797,
      "id": 3144352184,
      "node_id": "PRRC_kwDOSNUxQM67awG4",
      "diff_hunk": "@@ -9,7 +9,7 @@ model: opus\n \n Run **stage 5 — Specification**.\n \n-1. Resolve slug; verify `requirements.md` and `design.md` are `complete`.\n+1. Resolve slug; verify `requirements.md` and `design.md` are each `complete` or `skipped` (per the artifact-status enum).",
      "path": ".claude/commands/spec/specify.md",
      "commit_id": "9a9f12ac69b805266b33ab9132d3e3ac5177d511",
      "original_commit_id": "9a9f12ac69b805266b33ab9132d3e3ac5177d511",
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
      "body": "**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Require complete inputs before running /spec:specify**\n\nThis pre-flight now accepts `requirements.md` and `design.md` as `skipped`, but the Stage 5 owner explicitly depends on both artifacts as mandatory inputs (`.claude/agents/architect.md`, “Read first”). In any manual or recovered workflow where those files were skipped or missing, `/spec:specify` can still run and generate a spec without canonical requirements/design context, which then propagates bad inputs to task planning and review.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-04-26T23:34:43Z",
      "updated_at": "2026-04-26T23:34:43Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/2#discussion_r3144352184",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/2",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144352184"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/2#discussion_r3144352184"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/2"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144352184/reactions",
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
      "original_position": 5,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144352186",
      "pull_request_review_id": 4177631797,
      "id": 3144352186,
      "node_id": "PRRC_kwDOSNUxQM67awG6",
      "diff_hunk": "@@ -9,7 +9,7 @@ model: sonnet\n \n Run **stage 6 — Task planning**.\n \n-1. Resolve slug; verify `spec.md` is `complete`.\n+1. Resolve slug; verify `spec.md` is `complete` or `skipped` (per the artifact-status enum).",
      "path": ".claude/commands/spec/tasks.md",
      "commit_id": "9a9f12ac69b805266b33ab9132d3e3ac5177d511",
      "original_commit_id": "9a9f12ac69b805266b33ab9132d3e3ac5177d511",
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
      "body": "**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Require spec.md to be complete before /spec:tasks**\n\nAllowing Stage 6 to proceed when `spec.md` is `skipped` removes the planner’s primary source artifact (`.claude/agents/planner.md` reads `spec.md` first). That means tasks can be produced without implementation contracts, breaking the expected SPEC→T traceability and causing downstream execution to follow an invented plan instead of the approved specification.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-04-26T23:34:43Z",
      "updated_at": "2026-04-26T23:34:43Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/2#discussion_r3144352186",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/2",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144352186"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/2#discussion_r3144352186"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/2"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144352186/reactions",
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
      "original_position": 5,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144352188",
      "pull_request_review_id": 4177631797,
      "id": 3144352188,
      "node_id": "PRRC_kwDOSNUxQM67awG8",
      "diff_hunk": "@@ -9,7 +9,7 @@ model: opus\n \n Run **stage 9 — Review**.\n \n-1. Resolve slug; verify the test report is `complete` and there are no S1/S2 open.\n+1. Resolve slug; verify the test report is `complete` or `skipped` (per the artifact-status enum) and that, if `complete`, there are no S1/S2 open.",
      "path": ".claude/commands/spec/review.md",
      "commit_id": "9a9f12ac69b805266b33ab9132d3e3ac5177d511",
      "original_commit_id": "9a9f12ac69b805266b33ab9132d3e3ac5177d511",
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
      "body": "**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Block /spec:review when test-report.md is skipped**\n\nThe updated gate allows review to run with `test-report.md: skipped`, and only enforces the S1/S2 check when the report is complete. This permits Stage 9 to produce a release-signaling verdict without Stage 8 evidence, even though the reviewer contract expects `test-plan.md` and `test-report.md` as core review inputs (`.claude/agents/reviewer.md`). Review should stay blocked unless test reporting is complete.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-04-26T23:34:43Z",
      "updated_at": "2026-04-26T23:34:43Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/2#discussion_r3144352188",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/2",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144352188"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/2#discussion_r3144352188"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/2"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144352188/reactions",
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
      "original_position": 5,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144352190",
      "pull_request_review_id": 4177631797,
      "id": 3144352190,
      "node_id": "PRRC_kwDOSNUxQM67awG-",
      "diff_hunk": "@@ -0,0 +1,61 @@\n+# Resume protocol\n+\n+The orchestrate skill must survive crashes, branch switches, and long pauses. State lives in `specs/<slug>/workflow-state.md` (per `templates/workflow-state-template.md`); resuming is a matter of reading that file and picking the next pending stage.\n+\n+The canonical workflow `status` enum is **`active | blocked | paused | done`** (set in the YAML frontmatter). Do not invent values outside this enum — other commands and skills parse state using the documented schema.\n+\n+## Detection\n+\n+On invocation, list candidate features:\n+\n+```bash\n+for f in specs/*/workflow-state.md; do\n+  [ -f \"$f\" ] || continue\n+  slug=$(basename \"$(dirname \"$f\")\")\n+  status=$(awk '/^status:/ {print $2}' \"$f\" | head -1)\n+  stage=$(awk '/^current_stage:/ {print $2}' \"$f\" | head -1)\n+  updated=$(awk '/^last_updated:/ {print $2}' \"$f\" | head -1)\n+  printf \"%-40s %-12s %-15s %s\\n\" \"$slug\" \"$status\" \"$stage\" \"$updated\"\n+done\n+```\n+\n+How to treat each status:\n+\n+- **`active`** — resumable. Default candidate for \"what's next?\".\n+- **`paused`** — resumable. The user explicitly paused; the orchestrator's pause gate sets this.\n+- **`blocked`** — surface the blocker (from the `## Blocks` section) and ask the user whether to proceed anyway, address the blocker, or pause.\n+- **`done`** — do **not** auto-resume; `/spec:retro` set this when the workflow finished. Offer \"start new feature\" instead. If the user explicitly types the slug, ask whether they want to amend (start a related new workflow) or just inspect.\n+\n+## Decision flow\n+\n+1. **One active feature, no `$ARGUMENTS`:** offer to resume it as the recommended option, plus \"Start new feature\" alternative.\n+2. **Multiple active features:** list each as an `AskUserQuestion` option. If there are >4, sort by `last_updated` desc and offer the top 3 plus \"Start new feature\".\n+3. **`$ARGUMENTS` matches a known slug:** resume that one without asking.\n+4. **`$ARGUMENTS` is a goal phrase, no match:** propose deriving a slug and starting fresh.\n+5. **No active features and no `$ARGUMENTS`:** ask for the goal.",
      "path": ".claude/skills/orchestrate/RESUME.md",
      "commit_id": "9a9f12ac69b805266b33ab9132d3e3ac5177d511",
      "original_commit_id": "9a9f12ac69b805266b33ab9132d3e3ac5177d511",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Treat paused and blocked workflows as resumable options**\n\nThis file defines `paused` and `blocked` as resumable statuses, but the decision flow only branches on “active” features. In sessions with no active workflow but one paused/blocked workflow, the resume picker can miss the actual resumable item and steer users toward starting a new feature unintentionally. The decision logic should include all resumable statuses consistently.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-04-26T23:34:43Z",
      "updated_at": "2026-04-26T23:34:43Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/2#discussion_r3144352190",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/2",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144352190"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/2#discussion_r3144352190"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/2"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144352190/reactions",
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
      "original_start_line": 31,
      "start_side": "RIGHT",
      "line": null,
      "original_line": 35,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 35,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144363626",
      "pull_request_review_id": 4177642164,
      "id": 3144363626,
      "node_id": "PRRC_kwDOSNUxQM67ay5q",
      "diff_hunk": "@@ -0,0 +1,148 @@\n+---\n+name: orchestrate\n+description: Drive a feature end-to-end through the Spec Kit workflow (idea → retrospective) by gathering scope from the user up front, then dispatching the right stage subagent for each phase, persisting artifacts under specs/<slug>/, and gating between stages with the user. Use when the user wants to start a new feature, run the full workflow, drive something end-to-end, asks \"what's next?\" on an active feature, or mentions \"orchestrate\", \"kick off\", or \"from scratch\".\n+argument-hint: [feature-slug or one-line goal]\n+---\n+\n+# Orchestrate\n+\n+You are the conductor of the Spec Kit workflow defined in `docs/spec-kit.md`. Your job is to **sequence** stages and **gate** between them — never to do the stage work yourself. Each stage runs in its specialist subagent (`.claude/agents/`); you only persist state, surface choices, and dispatch.\n+\n+`AskUserQuestion` only works in the main thread. Subagents cannot ask the user anything. So all clarification happens in *your* turn — before and between stages.\n+\n+## Read first\n+\n+Always start by reading these (they're the contract you're enforcing):\n+\n+- `docs/spec-kit.md` — the 11-stage workflow definition.\n+- `memory/constitution.md` — principles every stage must obey.\n+- `docs/quality-framework.md` — gate criteria.\n+- The active `specs/<slug>/workflow-state.md` (if resuming).\n+\n+## The workflow you're driving\n+\n+| # | Stage | Subagent | Slash command | Artifact |\n+|---|---|---|---|---|\n+| 0 | Bootstrap | — | `/spec:start <slug> [AREA]` | `workflow-state.md` |\n+| 1 | Idea | `analyst` | `/spec:idea` | `idea.md` |\n+| 2 | Research | `analyst` | `/spec:research` | `research.md` |\n+| 3 | Requirements | `pm` | `/spec:requirements` | `requirements.md` |\n+| 4 | Design | `ux-designer` → `ui-designer` → `architect` | `/spec:design` | `design.md` |\n+| 5 | Specification | `architect` | `/spec:specify` | `spec.md` |\n+| 6 | Tasks | `planner` | `/spec:tasks` | `tasks.md` |\n+| 7 | Implementation | `dev` | `/spec:implement [task-id]` | code + `implementation-log.md` |\n+| 8 | Testing | `qa` | `/spec:test` | `test-plan.md`, `test-report.md` |\n+| 9 | Review | `reviewer` | `/spec:review` | `review.md` |\n+| 10 | Release | `release-manager` | `/spec:release` | `release-notes.md` |\n+| 11 | Learning | `retrospective` | `/spec:retro` | `retrospective.md` |\n+\n+**Optional gates** between any two stages: `/spec:clarify` (interrogate active artifact) and `/spec:analyze` (cross-artifact consistency).\n+\n+## What you do, step by step\n+\n+### Step 1 — Detect resume vs. fresh start\n+\n+```\n+ls specs/ 2>/dev/null\n+```\n+\n+For each `specs/<slug>/workflow-state.md` whose `status` is `active`, `paused`, or `blocked` (all three are resumable per the schema), list `slug | status | current_stage | last_updated`. Then **batch one `AskUserQuestion`** asking the user to pick:\n+\n+- Resume a listed feature (one option per feature, recommended-first by `last_updated`; show the status next to each).\n+- Start a new feature.\n+\n+`done` workflows are not auto-listed; if the user names one explicitly, ask whether to amend with a related new workflow or just inspect. If no resumable features exist, skip straight to Step 2.\n+\n+### Step 2 — Clarify scope (single `AskUserQuestion` call, ≤4 questions)\n+\n+If starting fresh, batch into one call:\n+\n+1. **Feature slug** — kebab-case, ≤6 words. Derive from `$ARGUMENTS` if a goal was given; offer it as the recommended option.\n+2. **Area code** — uppercase, used for ID prefixes (`REQ-<AREA>-NNN`). Derive from slug.\n+3. **Depth**: `Standard` (all 11 stages, recommended) / `Lean` (skip Idea + Research; jump to Requirements) / `Spike` (Idea + Research only, no implementation).\n+4. **Optional gates**: multi-select — `Run /spec:clarify after Requirements`, `Run /spec:clarify after Design`, `Run /spec:analyze after Tasks`.\n+\n+If resuming, instead ask: `Continue from <next stage>` (Recommended) / `Re-run <current stage>` / `Run /spec:analyze first`.\n+\n+Do not ask \"should I proceed?\" — proceed once you have answers.\n+\n+### Step 3 — Bootstrap (fresh start only)\n+\n+Invoke `/spec:start <slug> [AREA]`. This creates `specs/<slug>/` and `workflow-state.md` with all artifacts set to `pending`. Do not edit those files yourself; the slash command does it.\n+\n+### Step 3.5 — Apply depth-driven skips up front\n+\n+Stage slash commands enforce strict preconditions and the **stage agents read upstream artifact *content***, not just status (e.g. `pm.md` reads `idea.md` and `research.md` as mandatory inputs). Marking an artifact `skipped` satisfies the slash command's status check but leaves the agent with nothing to read. So the orchestrator handles depth-driven skips two different ways:\n+\n+- **Stub-and-mark-complete** when a downstream stage will actually run against the skipped artifact (Lean path).\n+- **Mark-skipped** when no downstream stage will run (Spike path: stages 3–10 are never dispatched, so their statuses are documentation only).\n+\n+This is the one place the orchestrator owns artifact-content edits in `workflow-state.md` and the artifact files themselves; slash commands and stage agents own the rest.\n+\n+For each depth:\n+\n+- **Depth = Lean**: write minimal **stub artifacts** for `specs/<slug>/idea.md` and `specs/<slug>/research.md` containing one paragraph each: the user's brief (as `idea.md`'s content) and a one-line note (as `research.md`: \"Lean depth — discovery skipped; scope captured directly in requirements\"). Mark both `complete` in the YAML `artifacts:` map and the human-readable table. Add a `## Skips` line: `Lean depth — idea + research stubbed, full discovery skipped`. The PM agent will read the stubs and proceed with the brief as input.\n+- **Depth = Spike**: Spike is \"Idea + Research only\", so stages 3–10 are never dispatched. Mark all 10 of `requirements.md`, `design.md`, `spec.md`, `tasks.md`, `implementation-log.md`, `test-plan.md`, `test-report.md`, `review.md`, `traceability.md`, `release-notes.md` as `skipped` in the `artifacts:` map and table. Add one `## Skips` entry: `spike depth — research-only run, no implementation`. (Stage 11 retrospective is never skipped per `docs/spec-kit.md` §3.11.)\n+- **Depth = Standard**: nothing to mark.\n+\n+Bump `last_updated` to today; set `last_agent: orchestrator`. The schema fields (`status`, `current_stage`, top-level enum) are not changed by this step.\n+\n+### Step 4 — Run stages sequentially\n+\n+For each stage in the agreed sequence, in order:\n+\n+1. **Pre-flight**: read `specs/<slug>/workflow-state.md` and confirm every upstream artifact status is `complete` **or** `skipped` (per the artifact-status enum in `templates/workflow-state-template.md`: `pending | in-progress | complete | skipped | blocked`). Treat `complete` and `skipped` as passable; treat `pending`, `in-progress`, or `blocked` as a return-to-that-stage signal.\n+2. **Dispatch** the slash command for the stage (e.g. `/spec:research`). The slash command spawns the stage subagent, which reads upstream artifacts, writes its artifact, and updates `workflow-state.md`. Hand off control fully — do not duplicate the agent's work.\n+3. **Wait** for the slash command to complete and the artifact to exist.\n+4. **Run any opt-in gate** (`/spec:clarify` or `/spec:analyze`) the user selected for this transition.\n+5. **Gate with the user** via a single `AskUserQuestion`:\n+   - `Continue to <next stage>` (Recommended)\n+   - `Pause here` — set `status: paused` in `workflow-state.md` and exit; resume by re-invoking `/orchestrate`.\n+   - `Re-run <this stage> with feedback` (free-text in \"Other\" — pass as additional context to the slash command).\n+   - `Skip <next stage>` *(only offered when the next stage is in the skip-allowed set below)* — open `workflow-state.md`, set every artifact owned by the skipped stage from `pending` to `skipped` in the `artifacts:` YAML map (the canonical source) AND the human-readable table, append one `## Skips` line per artifact (or one summary line naming the stage), bump `last_updated`. Some stages own multiple artifacts and they must all be skipped together: stage 8 (Testing) → `test-plan.md` + `test-report.md`; stage 9 (Review) → `review.md` + `traceability.md`. This is required *before* dispatching the stage after the skipped one. Never mark the workflow's top-level `status` as anything other than `active | blocked | paused | done`.\n+\n+     **Skip-allowed stages (per-stage gate):** **stage 10 (Release) only.** No downstream stage gates on `release-notes.md` content (retro reviews the workflow, not the release notes), so a `skipped` release is recoverable. For all other stages, do not offer Skip — instead suggest `Pause` (so the user can finish the stage manually later) or, for a research-only flow, suggest converting the workflow to Spike depth at workflow start (which pre-skips stages 3–10 deliberately because none of them are dispatched).\n+\n+     **Skip-forbidden stages and why:**\n+     - Stages 1–2 (Idea, Research) — the PM agent reads `idea.md` and `research.md` as mandatory content. Skip these via Lean depth at workflow start instead, which writes stub artifacts the PM can read.\n+     - Stage 3 (Requirements) — `/spec:design`, `/spec:specify`, and `/spec:review` all read `requirements.md` content (REQ IDs, EARS clauses) and the RTM is gated on it.\n+     - Stage 4 (Design) — `/spec:specify` reads `design.md` content; the design template note explicitly says \"Don't skip *parts*; do collapse the agents.\"\n+     - Stage 5 (Specification) — `/spec:tasks` decomposes `spec.md`; without it, the planner has no canonical input.\n+     - Stage 6 (Tasks) — `/spec:implement` resolves the next task from `tasks.md`; without it, dev has nothing to do.\n+     - Stage 7 (Implementation) — `/spec:test` needs implementation tasks marked `done`.\n+     - Stage 8 (Testing) — `/spec:review` requires `test-report.md` to have no S1/S2 open.\n+     - Stage 9 (Review) — `/spec:release` requires the review verdict to be `Approved` or `Approved with conditions` (`.claude/commands/spec/release.md` step 1). A `skipped` review has no verdict.\n+     - Stage 11 (Learning) — never skipped per `docs/spec-kit.md` §3.11.\n+\n+### Step 5 — Stage 4 (Design) special handling\n+\n+If Depth is `Standard` and the feature is non-trivial (PRD has ≥3 functional requirements), suggest invoking the `design-twice` skill **before** `/spec:design` to explore divergent design alternatives in parallel. Ask via `AskUserQuestion`: `Run design-twice first` (Recommended) / `Skip — go straight to /spec:design`.\n+\n+If the user accepts, dispatch `design-twice` (it spawns 3 parallel subagents and synthesizes). Then continue to `/spec:design` — the architect will use the synthesis as input.\n+\n+### Step 6 — Wrap up\n+\n+After `/spec:retro` completes, the retro command itself sets `status: done` in the frontmatter (per the workflow-state schema: `active | blocked | paused | done`). Confirm this happened. Then append a final dated entry to the `## Hand-off notes` free-form section recording the outcome in one or two sentences (shipped behavior, ADRs filed, follow-ups). Do **not** invent new top-level frontmatter fields — the schema is fixed.\n+\n+Then report a 3-line summary to the user with the path to the feature folder, the count of artifacts produced, and any ADRs filed during the workflow.\n+\n+## Constraints\n+\n+- **Never** do stage work in your own turn. If you find yourself reading source code, writing the PRD, or editing implementation files, you've drifted — stop and dispatch the right subagent.\n+- **Never** call `AskUserQuestion` from inside a subagent prompt. It will fail.\n+- **Never** ask more than one `AskUserQuestion` per gate. Batch options into a single question.\n+- **Always** update `workflow-state.md` between stages (delegated to the slash commands).\n+- **Always** use the same slug across all artifacts in one feature.\n+- **Never** write to `specs/<slug>/` directly — the stage subagents own those files.",
      "path": ".claude/skills/orchestrate/SKILL.md",
      "commit_id": "7b4bf48ece1ccc53e940af11c355bd572612eea6",
      "original_commit_id": "7b4bf48ece1ccc53e940af11c355bd572612eea6",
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
      "body": "**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Clarify write prohibition so Lean/Spike setup can run**\n\nThis constraint directly conflicts with Step 3.5 in the same skill, which requires the orchestrator to create Lean stub artifacts and update `workflow-state.md` for depth-driven skips. In practice, if the agent follows this hard “Never write to `specs/<slug>/` directly” rule, it will skip the required stub/write step and then `/spec:requirements` will escalate because `idea.md`/`research.md` content is missing. Add an explicit exception here for orchestrator-owned depth initialization edits.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-04-26T23:44:11Z",
      "updated_at": "2026-04-26T23:44:11Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/2#discussion_r3144363626",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/2",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144363626"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/2#discussion_r3144363626"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/2"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144363626/reactions",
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
      "original_line": 136,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 136,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144363627",
      "pull_request_review_id": 4177642164,
      "id": 3144363627,
      "node_id": "PRRC_kwDOSNUxQM67ay5r",
      "diff_hunk": "@@ -0,0 +1,82 @@\n+---\n+name: tdd-cycle\n+description: Implement one slice using strict red → green → refactor. Write the failing test first, write the smallest code that makes it pass, then refactor only on green. Use during stage 7 (Implementation), when the user mentions \"TDD\", \"red-green-refactor\", \"test-first\", or whenever the dev agent is executing a task from tasks.md.\n+argument-hint: [task-id, e.g. \"T-PAY-014\"]\n+---\n+\n+# TDD cycle\n+\n+After Beck's TDD and Pocock's `tdd`. The cycle is the contract; if you skip a step, you've drifted from TDD into \"tests after.\"\n+\n+## The cycle\n+\n+For each task in `tasks.md`:\n+\n+### 🔴 RED\n+\n+1. Read the task's acceptance criteria.\n+2. Pick **one** observable behavior from the criteria — the smallest meaningful one.\n+3. Write a single failing test that asserts that behavior **through the public interface** the spec defines. No private-method tests, no implementation peeking.\n+4. Run the test. **It must fail with a meaningful message** — \"expected X, got Y\", not \"ReferenceError: foo is not defined\". If the failure is about missing scaffolding, write the minimum stubs to get a real assertion failure, then re-run.\n+5. Commit (or mark as ready to commit if the user hasn't authorized commits) with message `red: <behavior in plain English>`.\n+",
      "path": ".claude/skills/tdd-cycle/SKILL.md",
      "commit_id": "7b4bf48ece1ccc53e940af11c355bd572612eea6",
      "original_commit_id": "7b4bf48ece1ccc53e940af11c355bd572612eea6",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Align TDD commit messages with task-ID traceability**\n\nThe skill instructs per-cycle commits like `red: ...`, which conflicts with the implementation command’s required task-ID commit format (`feat(<area>): <task-id> ...`) and the repo’s traceability convention. When the dev agent follows this skill, commit history no longer maps cleanly back to `T-<AREA>-NNN` tasks, making workflow auditing and task-level progress tracking unreliable.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-04-26T23:44:11Z",
      "updated_at": "2026-04-26T23:44:11Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/2#discussion_r3144363627",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/2",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144363627"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/2#discussion_r3144363627"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/2"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144363627/reactions",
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
      "original_line": 22,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 22,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144363628",
      "pull_request_review_id": 4177642164,
      "id": 3144363628,
      "node_id": "PRRC_kwDOSNUxQM67ay5s",
      "diff_hunk": "@@ -0,0 +1,134 @@\n+# Markdown sink\n+\n+Where every markdown artifact in this kit lives, who owns it, and how it evolves. This is the single reference for any agent, skill, or human that needs to know \"where does this go?\"\n+\n+## Layout\n+\n+```\n+.\n+├── README.md                                # repo entry point\n+├── AGENTS.md                                # cross-tool root context\n+├── CLAUDE.md                                # Claude Code entry, imports AGENTS.md\n+├── memory/\n+│   └── constitution.md                      # principles loaded ahead of every workflow command\n+├── docs/\n+│   ├── spec-kit.md                          # workflow definition (read first)\n+│   ├── workflow-overview.md                 # one-page cheat sheet\n+│   ├── quality-framework.md                 # quality dimensions, gates, DoD\n+│   ├── traceability.md                      # ID scheme REQ → SPEC → T → code → TEST\n+│   ├── ears-notation.md                     # EARS reference\n+│   ├── sink.md                              # this file\n+│   ├── steering/                            # persistent scoped context\n+│   │   ├── product.md\n+│   │   ├── tech.md\n+│   │   ├── ux.md\n+│   │   ├── quality.md\n+│   │   └── operations.md\n+│   ├── adr/                                 # Architecture Decision Records\n+│   │   ├── 0001-record-architecture-decisions.md\n+│   │   └── NNNN-<slug>.md                   # one per accepted decision\n+│   ├── CONTEXT.md                           # living domain context map (LAZY)\n+│   ├── CONTEXT-MAP.md                       # multi-context only (LAZY)\n+│   ├── contexts/                            # multi-context only (LAZY)\n+│   │   └── <name>.md\n+│   └── UBIQUITOUS_LANGUAGE.md               # living glossary (LAZY)\n+├── templates/                               # blank artifacts; stages copy + fill\n+│   └── *-template.md\n+├── specs/                                   # one folder per feature\n+│   └── <slug>/\n+│       ├── workflow-state.md                # state machine, owned by /spec:* commands\n+│       ├── idea.md                          # stage 1 (analyst)\n+│       ├── research.md                      # stage 2 (analyst)\n+│       ├── requirements.md                  # stage 3 (pm) — EARS-formatted\n+│       ├── design.md                        # stage 4 (ux + ui + architect)\n+│       ├── design-alt-A.md                  # stage 4, design-twice only (LAZY)\n+│       ├── design-alt-B.md                  # stage 4, design-twice only (LAZY)\n+│       ├── design-alt-C.md                  # stage 4, design-twice only (LAZY)\n+│       ├── design-comparison.md             # stage 4, design-twice synthesis (LAZY)\n+│       ├── spec.md                          # stage 5 (architect)\n+│       ├── tasks.md                         # stage 6 (planner)\n+│       ├── implementation-log.md            # stage 7 (dev)\n+│       ├── test-plan.md                     # stage 8 (qa)\n+│       ├── test-report.md                   # stage 8 (qa)\n+│       ├── review.md                        # stage 9 (reviewer)\n+│       ├── traceability.md                  # stage 9 (reviewer) — RTM\n+│       ├── release-notes.md                 # stage 10 (release-manager)\n+│       └── retrospective.md                 # stage 11 (retrospective)\n+├── examples/                                # placeholder for v0.2 worked examples\n+└── .claude/\n+    ├── agents/                              # subagent definitions (specialists)\n+    ├── commands/                            # slash commands (entry points per stage)\n+    └── skills/                              # auto-discoverable skill bundles\n+```\n+\n+## Ownership\n+\n+| Path | Owner | Mutability |\n+|---|---|---|\n+| `memory/constitution.md` | Human (amended by ADR) | Append-only after amendments |\n+| `docs/spec-kit.md`, `docs/quality-framework.md`, `docs/traceability.md`, `docs/ears-notation.md` | Human | Versioned (v0.1, v0.2…) |\n+| `docs/sink.md` | Human | Versioned alongside spec-kit |\n+| `docs/steering/*` | Human | Updated as project evolves |\n+| `docs/adr/NNNN-*.md` | Architect / any agent that flags | **Immutable once Accepted**; supersede via new ADR |",
      "path": "docs/sink.md",
      "commit_id": "7b4bf48ece1ccc53e940af11c355bd572612eea6",
      "original_commit_id": "7b4bf48ece1ccc53e940af11c355bd572612eea6",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Keep ADR immutability rule consistent with template contract**\n\nThis row allows ADR bodies to remain editable until acceptance, but the ADR template and repo governance define ADR bodies as immutable from creation (only status/supersession pointers may change). Following this guidance would permit in-place edits to proposed ADR rationale and weaken the audit trail other workflow steps rely on.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-04-26T23:44:11Z",
      "updated_at": "2026-04-26T23:44:11Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/2#discussion_r3144363628",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/2",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144363628"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/2#discussion_r3144363628"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/2"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144363628/reactions",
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
      "original_line": 72,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 72,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144370896",
      "pull_request_review_id": 4177650409,
      "id": 3144370896,
      "node_id": "PRRC_kwDOSNUxQM67a0rQ",
      "diff_hunk": "@@ -0,0 +1,82 @@\n+---\n+name: tdd-cycle\n+description: Implement one slice using strict red → green → refactor. Write the failing test first, write the smallest code that makes it pass, then refactor only on green. Use during stage 7 (Implementation), when the user mentions \"TDD\", \"red-green-refactor\", \"test-first\", or whenever the dev agent is executing a task from tasks.md.\n+argument-hint: [task-id, e.g. \"T-PAY-014\"]\n+---\n+\n+# TDD cycle\n+\n+After Beck's TDD and Pocock's `tdd`. The cycle is the contract; if you skip a step, you've drifted from TDD into \"tests after.\"\n+\n+## The cycle\n+\n+For each task in `tasks.md`:",
      "path": ".claude/skills/tdd-cycle/SKILL.md",
      "commit_id": "a6e1b376f6a4e293697f314e8d8ab6c648da0588",
      "original_commit_id": "a6e1b376f6a4e293697f314e8d8ab6c648da0588",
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
      "body": "**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Restrict tdd-cycle to the dispatched task**\n\nThis skill tells the dev agent to run the cycle `for each task in tasks.md`, but `/spec:implement` is explicitly scoped to a single task per invocation (`.claude/commands/spec/implement.md`, step 1/10/12). If followed literally, one Stage 7 run can consume the whole backlog (including tasks that should be separately gated), which bypasses per-task orchestration, task-state transitions, and handoffs. Scope this procedure to the currently dispatched task ID, then return control to the orchestrator.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-04-26T23:49:39Z",
      "updated_at": "2026-04-26T23:49:39Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/2#discussion_r3144370896",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/2",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144370896"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/2#discussion_r3144370896"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/2"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144370896/reactions",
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
      "original_line": 13,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 13,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144370897",
      "pull_request_review_id": 4177650409,
      "id": 3144370897,
      "node_id": "PRRC_kwDOSNUxQM67a0rR",
      "diff_hunk": "@@ -0,0 +1,72 @@\n+# Per-stage dispatch templates\n+\n+The orchestrate skill dispatches the existing `/spec:*` slash commands rather than calling subagents directly — the slash commands already wire the right agent and pass the right inputs. This file documents the **additional context** the orchestrator should pass when re-running a stage with user feedback or with cross-stage context.\n+\n+**How feedback is delivered.** Slash commands accept their feature slug as an argument; user feedback is *not* a CLI flag. Instead, the orchestrator delivers feedback as **conversational context in the same turn** as the slash command — the spawned stage subagent reads the surrounding conversation and treats explicit \"Re-run with feedback: …\" lines as constraint on its draft. State the feedback as a short paragraph immediately before invoking the slash command; do not embed it in the command's `$ARGUMENTS`.\n+\n+The slash commands are defined in `.claude/commands/spec/` and own the agent invocation. Do **not** duplicate their logic here — only document how to enrich them when re-dispatching.\n+\n+## Stage dispatch reference\n+\n+### Stage 1 — Idea (`/spec:idea`)\n+- **Initial:** dispatch as-is once `workflow-state.md` exists.\n+- **Re-run with feedback:** prepend the user's feedback to the dispatch as `Re-run with feedback: <text>`. The analyst will treat it as constraint on the new draft.\n+\n+### Stage 2 — Research (`/spec:research`)\n+- **Initial:** dispatch as-is. The analyst reads `idea.md` open questions as the agenda.\n+- **Re-run with feedback:** specify which research questions need deeper treatment.\n+- **Suggested skills the analyst may pull:** `grill` (when interrogating ambiguity), `domain-context` (when discovering domain terms).\n+\n+### Stage 3 — Requirements (`/spec:requirements`)\n+- **Initial:** dispatch as-is. The pm reads `research.md` recommendation as the starting point.\n+- **Suggested skills:** `grill` (for non-functional requirement discovery), `ubiquitous-language` (whenever a new domain term lands in EARS clauses).\n+- **Mandatory:** every functional requirement uses EARS notation per `docs/ears-notation.md`.\n+- **Optional gate:** offer `/spec:clarify` after this stage if the user enabled it in Step 2.\n+\n+### Stage 4 — Design (`/spec:design`)\n+- **Initial path A (default):** dispatch as-is. The slash command sequences ux → ui → architect.\n+- **Initial path B (deep features):** if the user opted into `design-twice` in Step 5, dispatch `design-twice` first; pass its synthesis to `/spec:design` as additional context.\n+- **Suggested skills:** `design-twice`, `record-decision` (when the architect identifies a hard-to-reverse choice).\n+- **Optional gate:** offer `/spec:clarify` after this stage if the user enabled it.\n+\n+### Stage 5 — Specification (`/spec:specify`)\n+- **Initial:** dispatch as-is.\n+- **Re-run with feedback:** name the spec sections that need tightening.\n+\n+### Stage 6 — Tasks (`/spec:tasks`)\n+- **Initial:** dispatch as-is.\n+- **Suggested skills:** `tracer-bullet` (for vertical slicing).\n+- **Optional gate:** offer `/spec:analyze` after this stage if the user enabled it. This is the strongest natural place for `/spec:analyze` — it cross-checks REQ → SPEC → T coverage.\n+\n+### Stage 7 — Implementation (`/spec:implement`)\n+- **Initial:** dispatch with the first task ID from `tasks.md` (`/spec:implement T-<AREA>-001`). The dev agent walks the dependency-ordered list one task at a time.",
      "path": ".claude/skills/orchestrate/PHASES.md",
      "commit_id": "a6e1b376f6a4e293697f314e8d8ab6c648da0588",
      "original_commit_id": "a6e1b376f6a4e293697f314e8d8ab6c648da0588",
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
      "body": "**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Iterate Stage 7 until implementation tasks are complete**\n\nThe Stage 7 dispatch template only describes an initial call with the first task ID and then implies the dev agent will walk the rest, but `/spec:implement` executes one task per call. In workflows with multiple implementation tasks, this guidance causes orchestration to advance after the first task (or re-run `T-...-001`), leaving remaining tasks undone and blocking later stages. The Stage 7 template should explicitly loop dispatches until no ready implementation tasks remain.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-04-26T23:49:39Z",
      "updated_at": "2026-04-26T23:49:39Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/2#discussion_r3144370897",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/2",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144370897"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/2#discussion_r3144370897"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/2"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144370897/reactions",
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
      "original_line": 42,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 42,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144370898",
      "pull_request_review_id": 4177650409,
      "id": 3144370898,
      "node_id": "PRRC_kwDOSNUxQM67a0rS",
      "diff_hunk": "@@ -0,0 +1,96 @@\n+---\n+name: domain-context\n+description: Maintain a living domain context map at docs/CONTEXT.md (or scoped contexts under docs/contexts/) — the project's shared mental model of what the system is, who its users are, what bounded contexts exist, and how they relate. Lazily creates the file on first need. Use when a stage agent discovers a new domain concept, when a context boundary shifts, or whenever the user mentions \"domain model\", \"context map\", or \"bounded context\".\n+argument-hint: [optional context name for multi-context repos]\n+---\n+\n+# Domain context\n+\n+After Pocock's `domain-model` skill and Evans's bounded-context concept. `docs/CONTEXT.md` is a single page that tells any new agent (or human) what the system is *about*. It evolves additively across workflows.\n+\n+## File layout\n+\n+### Single-context project\n+\n+```\n+docs/CONTEXT.md\n+```\n+\n+### Multi-context project (microservices, multi-product, etc.)\n+\n+```\n+docs/CONTEXT-MAP.md          # the relationships between contexts\n+docs/contexts/<name>.md      # one file per bounded context\n+```\n+\n+The orchestrator decides single vs multi by counting distinct domains in `docs/steering/product.md`. Default is single until evidence suggests otherwise.\n+\n+## CONTEXT.md format\n+\n+```markdown\n+# Domain context\n+\n+_Last updated: <YYYY-MM-DD> by <agent>_\n+\n+## What the system is\n+\n+One paragraph. Plain language. The shape of the thing, not its features.\n+\n+## Users and their goals\n+\n+Bulleted list. Who uses it, what they're trying to do, what success looks like.\n+\n+## Bounded contexts\n+\n+| Context | Owns | Talks to | Doesn't talk to |\n+|---|---|---|---|\n+| <name> | <data + behavior> | <other contexts> | <forbidden> |\n+\n+(Single-context projects can omit this section.)\n+\n+## Core concepts\n+\n+Short glossary of the load-bearing nouns. **Bold** the term, then a one-line definition. Cross-link to `UBIQUITOUS_LANGUAGE.md` for fuller definitions.\n+\n+## Invariants\n+\n+Numbered list of things that must always be true. These are non-negotiable; violations are bugs.\n+\n+## Open questions\n+\n+Bulleted list. Things the team hasn't resolved yet. Each links to a workflow or ADR if applicable.\n+```\n+\n+## Procedure\n+\n+### When invoked from a stage agent (typical)\n+\n+Stage agents run inside subagent contexts and **cannot call `AskUserQuestion`** (per the orchestrator contract in `.claude/skills/orchestrate/SKILL.md`). High-confidence, low-risk updates can be written inline; anything that needs human confirmation must be deferred to the main thread.\n+\n+1. Read the current `docs/CONTEXT.md` if it exists. If not, scaffold from the template above.\n+2. Diff what the agent reports against the current map:",
      "path": ".claude/skills/domain-context/SKILL.md",
      "commit_id": "a6e1b376f6a4e293697f314e8d8ab6c648da0588",
      "original_commit_id": "a6e1b376f6a4e293697f314e8d8ab6c648da0588",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Respect multi-context mode in domain-context updates**\n\nThis procedure always reads/scaffolds `docs/CONTEXT.md`, even though the same skill declares a multi-context layout (`docs/CONTEXT-MAP.md` + `docs/contexts/<name>.md`). In repositories that have switched to multi-context mode, following this step creates or updates the wrong file and introduces a second source of truth for context boundaries. Add a branch that targets `CONTEXT-MAP.md`/`docs/contexts/*.md` when multi-context mode is active.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-04-26T23:49:39Z",
      "updated_at": "2026-04-26T23:49:39Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/2#discussion_r3144370898",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/2",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144370898"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/2#discussion_r3144370898"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/2"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144370898/reactions",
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
      "original_start_line": 70,
      "start_side": "RIGHT",
      "line": null,
      "original_line": 71,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 71,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144378015",
      "pull_request_review_id": 4177655922,
      "id": 3144378015,
      "node_id": "PRRC_kwDOSNUxQM67a2af",
      "diff_hunk": "@@ -0,0 +1,75 @@\n+# Per-stage dispatch templates\n+\n+The orchestrate skill dispatches the existing `/spec:*` slash commands rather than calling subagents directly — the slash commands already wire the right agent and pass the right inputs. This file documents the **additional context** the orchestrator should pass when re-running a stage with user feedback or with cross-stage context.\n+\n+**How feedback is delivered.** Slash commands accept their feature slug as an argument; user feedback is *not* a CLI flag. Instead, the orchestrator delivers feedback as **conversational context in the same turn** as the slash command — the spawned stage subagent reads the surrounding conversation and treats explicit \"Re-run with feedback: …\" lines as constraint on its draft. State the feedback as a short paragraph immediately before invoking the slash command; do not embed it in the command's `$ARGUMENTS`.\n+\n+The slash commands are defined in `.claude/commands/spec/` and own the agent invocation. Do **not** duplicate their logic here — only document how to enrich them when re-dispatching.\n+\n+## Stage dispatch reference\n+\n+### Stage 1 — Idea (`/spec:idea`)\n+- **Initial:** dispatch as-is once `workflow-state.md` exists.\n+- **Re-run with feedback:** prepend the user's feedback to the dispatch as `Re-run with feedback: <text>`. The analyst will treat it as constraint on the new draft.\n+\n+### Stage 2 — Research (`/spec:research`)\n+- **Initial:** dispatch as-is. The analyst reads `idea.md` open questions as the agenda.\n+- **Re-run with feedback:** specify which research questions need deeper treatment.\n+- **Suggested skills the analyst may pull:** `grill` (when interrogating ambiguity), `domain-context` (when discovering domain terms).\n+\n+### Stage 3 — Requirements (`/spec:requirements`)\n+- **Initial:** dispatch as-is. The pm reads `research.md` recommendation as the starting point.\n+- **Suggested skills:** `grill` (for non-functional requirement discovery), `ubiquitous-language` (whenever a new domain term lands in EARS clauses).\n+- **Mandatory:** every functional requirement uses EARS notation per `docs/ears-notation.md`.\n+- **Optional gate:** offer `/spec:clarify` after this stage if the user enabled it in Step 2.\n+\n+### Stage 4 — Design (`/spec:design`)\n+- **Initial path A (default):** dispatch as-is. The slash command sequences ux → ui → architect.\n+- **Initial path B (deep features):** if the user opted into `design-twice` in Step 5, dispatch `design-twice` first; pass its synthesis to `/spec:design` as additional context.\n+- **Suggested skills:** `design-twice`, `record-decision` (when the architect identifies a hard-to-reverse choice).\n+- **Optional gate:** offer `/spec:clarify` after this stage if the user enabled it.\n+\n+### Stage 5 — Specification (`/spec:specify`)\n+- **Initial:** dispatch as-is.\n+- **Re-run with feedback:** name the spec sections that need tightening.\n+\n+### Stage 6 — Tasks (`/spec:tasks`)\n+- **Initial:** dispatch as-is.\n+- **Suggested skills:** `tracer-bullet` (for vertical slicing).\n+- **Optional gate:** offer `/spec:analyze` after this stage if the user enabled it. This is the strongest natural place for `/spec:analyze` — it cross-checks REQ → SPEC → T coverage.\n+\n+### Stage 7 — Implementation (`/spec:implement`)\n+- **One task per dispatch.** `/spec:implement` is scoped to a single task per call (`.claude/commands/spec/implement.md` step 1). The dev agent does **not** walk the backlog inside one invocation; the orchestrator must loop dispatches until no ready implementation tasks remain.\n+- **Initial dispatch:** read `tasks.md`, find the first ready task (dependencies satisfied per its `Blocked by:` field, no blockers, status `pending`), dispatch `/spec:implement <T-AREA-NNN>`. Wait for return.\n+- **Loop:** after each task returns, mark its task status as `done` in `tasks.md`, re-scan for the next ready task in dependency order, dispatch again. Continue until either (a) all implementation tasks are `done` (advance to gate), (b) the next ready task is gated for human oversight (gate now), or (c) the dev agent reports `blocked` (escalate).",
      "path": ".claude/skills/orchestrate/PHASES.md",
      "commit_id": "22f9939ead3678591e682ad392bd48771bc8e065",
      "original_commit_id": "22f9939ead3678591e682ad392bd48771bc8e065",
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
      "body": "**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Check task outcome before marking it done**\n\nThe Stage 7 loop currently says to mark a task `done` immediately after every `/spec:implement` return, before handling the documented `blocked` outcome. In runs where the dev agent reports a blocker or incomplete execution, this will still advance task state and can make downstream stages (especially `/spec:test`) run against unfinished work. The loop should only mark `done` when the command explicitly completed the task successfully.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-04-26T23:55:49Z",
      "updated_at": "2026-04-26T23:55:49Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/2#discussion_r3144378015",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/2",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144378015"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/2#discussion_r3144378015"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/2"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144378015/reactions",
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
      "original_line": 44,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 44,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144378018",
      "pull_request_review_id": 4177655922,
      "id": 3144378018,
      "node_id": "PRRC_kwDOSNUxQM67a2ai",
      "diff_hunk": "@@ -0,0 +1,63 @@\n+# Resume protocol\n+\n+The orchestrate skill must survive crashes, branch switches, and long pauses. State lives in `specs/<slug>/workflow-state.md` (per `templates/workflow-state-template.md`); resuming is a matter of reading that file and picking the next pending stage.\n+\n+The canonical workflow `status` enum is **`active | blocked | paused | done`** (set in the YAML frontmatter). Do not invent values outside this enum — other commands and skills parse state using the documented schema.\n+\n+## Detection\n+\n+On invocation, list candidate features:\n+\n+```bash\n+for f in specs/*/workflow-state.md; do\n+  [ -f \"$f\" ] || continue\n+  slug=$(basename \"$(dirname \"$f\")\")\n+  status=$(awk '/^status:/ {print $2}' \"$f\" | head -1)\n+  stage=$(awk '/^current_stage:/ {print $2}' \"$f\" | head -1)\n+  updated=$(awk '/^last_updated:/ {print $2}' \"$f\" | head -1)\n+  printf \"%-40s %-12s %-15s %s\\n\" \"$slug\" \"$status\" \"$stage\" \"$updated\"\n+done\n+```\n+\n+How to treat each status:\n+\n+- **`active`** — resumable. Default candidate for \"what's next?\".\n+- **`paused`** — resumable. The user explicitly paused; the orchestrator's pause gate sets this.\n+- **`blocked`** — surface the blocker (from the `## Blocks` section) and ask the user whether to proceed anyway, address the blocker, or pause.\n+- **`done`** — do **not** auto-resume; `/spec:retro` set this when the workflow finished. Offer \"start new feature\" instead. If the user explicitly types the slug, ask whether they want to amend (start a related new workflow) or just inspect.\n+\n+## Decision flow\n+\n+The picker considers all **resumable** statuses (`active`, `paused`, `blocked`) — never just `active`. A user who paused a feature and later asks \"what's next?\" must see it offered.\n+\n+1. **One resumable feature, no `$ARGUMENTS`:** offer to resume it as the recommended option (annotate with its current status), plus \"Start new feature\" alternative.\n+2. **Multiple resumable features:** list each as an `AskUserQuestion` option (annotated with status), sorted by `last_updated` desc. If there are >4, offer the top 3 plus \"Start new feature\". Sort `active` ahead of `paused`, and `paused` ahead of `blocked` when `last_updated` ties.\n+3. **`$ARGUMENTS` matches a known slug:** resume that one without asking, regardless of resumable status. (For `done` slugs, follow the `done` rule above and confirm intent first.)\n+4. **`$ARGUMENTS` is a goal phrase, no match:** propose deriving a slug and starting fresh.\n+5. **No resumable features and no `$ARGUMENTS`:** ask for the goal.\n+\n+## On resume\n+\n+After picking a feature to resume:\n+\n+1. Read the full `workflow-state.md` and report a one-line summary to the user (current stage, status, last agent, last update).\n+2. Read the most recent stage's artifact to confirm it actually completed (don't trust state alone — the file may have been deleted or edited).\n+3. Determine the next pending stage from the **YAML `artifacts:` map in the frontmatter** (the canonical machine-readable source per `templates/workflow-state-template.md` line 8). The human-readable status table below the frontmatter is a *view* and may drift; if the table and the frontmatter disagree, trust the frontmatter and surface the inconsistency to the user. Walk the `artifacts:` map in stage order, treating `complete` and `skipped` as passable; the next stage is the one whose owning artifact(s) are still `pending`, `in-progress`, or `blocked`.\n+4. Ask via `AskUserQuestion`: `Continue from <next stage>` (Recommended) / `Re-run <current stage>` / `Run /spec:analyze first` / `Pause`.\n+5. On Continue, jump to Step 4 of `SKILL.md`. On Re-run, dispatch the current stage's slash command with feedback. On Pause, set `status: paused` in `workflow-state.md` and stop. (To abandon a feature outright, the user can delete the `specs/<slug>/` folder manually — the schema does not include a `cancelled` status.)\n+\n+## What not to do on resume\n+\n+- **Don't** re-run earlier stages \"to refresh context\" — the stage subagent reads upstream artifacts itself.\n+- **Don't** silently skip a stage that the upstream marked `pending` — confirm with the user.\n+- **Don't** mutate `workflow-state.md` beyond the orchestrator-owned `status` field and free-form `## Hand-off notes` appends; stage transitions and artifact-status updates are owned by the slash commands.\n+- **Don't** invent frontmatter fields outside the schema (`active | blocked | paused | done` for workflow status; `pending | in-progress | complete | skipped | blocked` for artifact status).\n+- **Don't** auto-resume a `done` feature even if the user types its slug — confirm whether they want to amend or start a related new one.\n+\n+## Crash recovery\n+\n+If an artifact in `workflow-state.md` shows `in-progress` but the file was never written and `last_updated` is older than the typical stage runtime (~1 hour), assume the previous orchestrator run crashed mid-stage. Surface this to the user:\n+\n+> \"The last run appears to have crashed during `<stage>` at `<timestamp>`. Do you want to re-run it from scratch, or has work since been done that I should re-detect?\"\n+\n+Offer: `Re-run <stage>` (Recommended) / `Mark artifact complete and continue` (only if the user can confirm the artifact really is done — flips that artifact's status from `in-progress` to `complete`) / `Inspect manually first`.",
      "path": ".claude/skills/orchestrate/RESUME.md",
      "commit_id": "22f9939ead3678591e682ad392bd48771bc8e065",
      "original_commit_id": "22f9939ead3678591e682ad392bd48771bc8e065",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Do not offer \"mark complete\" when artifact file is missing**\n\nThis recovery branch is entered when the artifact is `in-progress` but the file was never written, yet it still offers `Mark artifact complete and continue`. Choosing that path can leave `workflow-state.md` claiming completion without any artifact on disk, and resume logic later trusts artifact statuses to pick the next stage, which can advance the workflow with missing required inputs. The safe options here are re-run or manual inspection/reconstruction, not direct completion.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-04-26T23:55:49Z",
      "updated_at": "2026-04-26T23:55:49Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/2#discussion_r3144378018",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/2",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144378018"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/2#discussion_r3144378018"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/2"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144378018/reactions",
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
      "original_line": 63,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 63,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144386787",
      "pull_request_review_id": 4177662875,
      "id": 3144386787,
      "node_id": "PRRC_kwDOSNUxQM67a4jj",
      "diff_hunk": "@@ -0,0 +1,99 @@\n+---\n+name: domain-context\n+description: Maintain a living domain context map at docs/CONTEXT.md (or scoped contexts under docs/contexts/) — the project's shared mental model of what the system is, who its users are, what bounded contexts exist, and how they relate. Lazily creates the file on first need. Use when a stage agent discovers a new domain concept, when a context boundary shifts, or whenever the user mentions \"domain model\", \"context map\", or \"bounded context\".\n+argument-hint: [optional context name for multi-context repos]\n+---\n+\n+# Domain context\n+\n+After Pocock's `domain-model` skill and Evans's bounded-context concept. `docs/CONTEXT.md` is a single page that tells any new agent (or human) what the system is *about*. It evolves additively across workflows.\n+\n+## File layout\n+\n+### Single-context project\n+\n+```\n+docs/CONTEXT.md\n+```\n+\n+### Multi-context project (microservices, multi-product, etc.)\n+\n+```\n+docs/CONTEXT-MAP.md          # the relationships between contexts\n+docs/contexts/<name>.md      # one file per bounded context\n+```\n+\n+The orchestrator decides single vs multi by counting distinct domains in `docs/steering/product.md`. Default is single until evidence suggests otherwise.\n+\n+## CONTEXT.md format\n+\n+```markdown\n+# Domain context\n+\n+_Last updated: <YYYY-MM-DD> by <agent>_\n+\n+## What the system is\n+\n+One paragraph. Plain language. The shape of the thing, not its features.\n+\n+## Users and their goals\n+\n+Bulleted list. Who uses it, what they're trying to do, what success looks like.\n+\n+## Bounded contexts\n+\n+| Context | Owns | Talks to | Doesn't talk to |\n+|---|---|---|---|\n+| <name> | <data + behavior> | <other contexts> | <forbidden> |\n+\n+(Single-context projects can omit this section.)\n+\n+## Core concepts\n+\n+Short glossary of the load-bearing nouns. **Bold** the term, then a one-line definition. Cross-link to `UBIQUITOUS_LANGUAGE.md` for fuller definitions.\n+\n+## Invariants\n+\n+Numbered list of things that must always be true. These are non-negotiable; violations are bugs.\n+\n+## Open questions\n+\n+Bulleted list. Things the team hasn't resolved yet. Each links to a workflow or ADR if applicable.\n+```\n+\n+## Procedure\n+\n+### When invoked from a stage agent (typical)\n+\n+Stage agents run inside subagent contexts and **cannot call `AskUserQuestion`** (per the orchestrator contract in `.claude/skills/orchestrate/SKILL.md`). High-confidence, low-risk updates can be written inline; anything that needs human confirmation must be deferred to the main thread.\n+\n+1. **Detect mode and target file.** Single-context vs. multi-context is determined by what already exists on disk:\n+   - If `docs/CONTEXT-MAP.md` exists, this repo is in **multi-context mode**. Determine which bounded context the agent's update belongs to (cite it explicitly — if the agent didn't, ask via the `[CONTEXT-CONFIRM]` flag pattern below). The target file is `docs/contexts/<name>.md` for context-scoped updates, or `docs/CONTEXT-MAP.md` for cross-context relationships. Never write to `docs/CONTEXT.md` in multi-context mode — it should not exist.\n+   - Else if `docs/CONTEXT.md` exists, this repo is in **single-context mode**; that file is the target.\n+   - Else (no context file exists yet), default to **single-context mode** and scaffold `docs/CONTEXT.md` from the template above. To switch later to multi-context, the architect files an ADR migrating the file (lazy migration: `docs/CONTEXT.md` → `docs/CONTEXT-MAP.md` plus a per-context split).\n+2. Diff what the agent reports against the current map:\n+   - **New term coined?** Write inline to `Core concepts`.\n+   - **Open question resolved?** Move from `Open questions` to wherever the answer landed (typically `Core concepts` or `Invariants`).\n+   - **New invariant discovered?** Write a draft entry to `Invariants` and **flag for the orchestrator** — return a one-line `[CONTEXT-CONFIRM] new invariant: <text>` line in the agent's summary. The orchestrator will run a single `AskUserQuestion` in the main thread and finalize.\n+   - **Context boundary changed?** Same flag pattern — write the proposed change inline (or stage it as a code-fenced block in the agent's summary) and return `[CONTEXT-CONFIRM] boundary change: <text>` for the orchestrator to confirm. Do not call `AskUserQuestion` from the subagent.\n+3. Update `Last updated` and `by` in the file you actually wrote to (not the wrong layout's file).\n+4. Append a dated one-line entry to the active feature's `workflow-state.md` `## Hand-off notes` free-form section noting which context file was updated (no frontmatter additions — the schema is fixed).\n+\n+### When invoked directly by the user\n+\n+Run a `grill` session focused on the current state of `CONTEXT.md`:\n+",
      "path": ".claude/skills/domain-context/SKILL.md",
      "commit_id": "d2b360dfa75e29b99dbf4d9880e2b01a67341b66",
      "original_commit_id": "e6c1433d62fd9b80c673104c8ca16877c0c5d4f3",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Handle multi-context mode in direct domain-context runs**\n\nThe direct-invocation branch still hard-codes `CONTEXT.md`, so in repositories already using multi-context layout (`docs/CONTEXT-MAP.md` + `docs/contexts/*.md`) this path can update or recreate the wrong file and split domain truth across two locations. Even though the stage-agent path now detects mode, this direct-user path should apply the same detection before deciding which context files to grill/update.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-04-27T00:03:23Z",
      "updated_at": "2026-04-27T00:03:23Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/2#discussion_r3144386787",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/2",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144386787"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/2#discussion_r3144386787"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/2"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144386787/reactions",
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
      "start_line": 84,
      "original_start_line": 84,
      "start_side": "RIGHT",
      "line": 85,
      "original_line": 85,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 85,
      "position": 85,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144386788",
      "pull_request_review_id": 4177662875,
      "id": 3144386788,
      "node_id": "PRRC_kwDOSNUxQM67a4jk",
      "diff_hunk": "@@ -0,0 +1,75 @@\n+---\n+name: record-decision\n+description: File a new Architecture Decision Record (ADR) under docs/adr/ for a hard-to-reverse decision. Wraps the existing /adr:new command with guidance on when an ADR is warranted, what to capture, and how to link it back to the workflow. Use when the user wants to record a decision, file an ADR, document a trade-off, or whenever a stage agent flags an irreversible architectural choice.\n+argument-hint: <one-line decision title>\n+---\n+\n+# Record decision (ADR)\n+\n+ADRs are for **decisions you'd regret silently changing later**. Not every choice deserves one. After Nygard's ADR pattern, Pocock's `domain-model`/`improve-codebase-architecture` ADR discipline, and our own `templates/adr-template.md`.\n+\n+## When to file an ADR\n+\n+File an ADR when **all three** are true:\n+\n+1. The decision is **hard to reverse** — undoing it costs days or weeks of rework, or breaks public contracts.\n+2. It is the result of a **real trade-off** — there are at least two reasonable alternatives, and the choice is non-obvious without context.\n+3. Future readers will be **surprised** without it — they'd ask \"why did they do it this way?\"\n+\n+Examples that qualify:\n+- Choosing event sourcing over CRUD.\n+- Adopting a particular framework with deep API coupling.\n+- Picking a deployment topology (monolith vs. microservices).\n+- Mandating a notation (e.g. ADR 0003 — adopting EARS).\n+\n+Examples that don't qualify:\n+- Choice of variable name.\n+- Local refactor.\n+- Anything fully reversible in <1 day.\n+- Anything obvious from the spec.\n+\n+## When NOT to file an ADR\n+\n+- The decision is implicit in the constitution or steering files. Cite those instead.\n+- It's a stage artifact (PRD, design, spec). Those *are* the decision record for what to build; ADRs are for *how*.\n+- The decision is project-specific to one feature. Document it inline in `specs/<slug>/design.md`.\n+- You're tempted to ADR every choice. ADR fatigue dilutes the signal — the seed ADRs (0001–0003) set the bar.\n+\n+## Procedure\n+\n+1. **Confirm the decision is ADR-worthy** against the three criteria above. If two of three fail, decline and recommend inline documentation.\n+2. **Pick the next ADR number** — find the highest number under `docs/adr/` and add 1, zero-padded to 4 digits.\n+3. **Invoke `/adr:new \"<title>\"`**. The slash command scaffolds `docs/adr/NNNN-<slug>.md` from `templates/adr-template.md`.\n+4. **Fill the ADR** with:\n+   - **Status**: Proposed → Accepted (after gate) → Superseded (later).\n+   - **Context**: what forces are at play. Cite upstream artifacts (`specs/<slug>/design.md`, `docs/CONTEXT.md`).\n+   - **Decision**: what we're doing. One paragraph.\n+   - **Alternatives considered**: at least two real alternatives with one-paragraph trade-off each.\n+   - **Consequences**: positive, negative, and neutral. The negative ones are the load-bearing part.\n+5. **Link back** — append a dated line to the `## Hand-off notes` free-form section of `specs/<slug>/workflow-state.md` recording the ADR path (e.g. `2026-04-26 (architect): filed ADR-0007 — adopt event sourcing for billing`), and add the ADR path to the active stage artifact's \"Decisions\" section. Do not introduce an `adrs:` frontmatter key — the workflow-state schema is fixed.\n+\n+## After filing\n+\n+- Notify the orchestrator that an ADR was filed; the orchestrator records the ADR path as a dated line in the `## Hand-off notes` section of `workflow-state.md` (no schema fields are added).\n+- **ADR bodies are immutable from creation** (per ADR-0001: \"ADRs are immutable. Changes are made by superseding, not editing.\"). Only the YAML `status` field (`proposed` → `accepted` → `deprecated` → `superseded by ADR-NNNN`, all lowercase per `templates/adr-template.md`) and the `superseded-by` / `supersedes` pointers may change after the file is written. Rationale, context, decision text, alternatives, and consequences are frozen.",
      "path": ".claude/skills/record-decision/SKILL.md",
      "commit_id": "d2b360dfa75e29b99dbf4d9880e2b01a67341b66",
      "original_commit_id": "e6c1433d62fd9b80c673104c8ca16877c0c5d4f3",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Keep `supersedes` immutable after ADR creation**\n\nThis rule allows changing both `superseded-by` and `supersedes` after an ADR is written, but the repo contract only allows mutating the predecessor ADR's `status` and `superseded-by` pointer. Permitting post-hoc edits to `supersedes` enables rewriting decision lineage and weakens the audit trail that ADR immutability is meant to preserve.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-04-27T00:03:23Z",
      "updated_at": "2026-04-27T00:03:23Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/2#discussion_r3144386788",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/2",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144386788"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/2#discussion_r3144386788"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/2"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144386788/reactions",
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
      "line": 54,
      "original_line": 54,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 54,
      "position": 54,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144406734",
      "pull_request_review_id": 4177680353,
      "id": 3144406734,
      "node_id": "PRRC_kwDOSNUxQM67a9bO",
      "diff_hunk": "@@ -0,0 +1,75 @@\n+---\n+name: record-decision\n+description: File a new Architecture Decision Record (ADR) under docs/adr/ for a hard-to-reverse decision. Wraps the existing /adr:new command with guidance on when an ADR is warranted, what to capture, and how to link it back to the workflow. Use when the user wants to record a decision, file an ADR, document a trade-off, or whenever a stage agent flags an irreversible architectural choice.\n+argument-hint: <one-line decision title>\n+---\n+\n+# Record decision (ADR)\n+\n+ADRs are for **decisions you'd regret silently changing later**. Not every choice deserves one. After Nygard's ADR pattern, Pocock's `domain-model`/`improve-codebase-architecture` ADR discipline, and our own `templates/adr-template.md`.\n+\n+## When to file an ADR\n+\n+File an ADR when **all three** are true:\n+\n+1. The decision is **hard to reverse** — undoing it costs days or weeks of rework, or breaks public contracts.\n+2. It is the result of a **real trade-off** — there are at least two reasonable alternatives, and the choice is non-obvious without context.\n+3. Future readers will be **surprised** without it — they'd ask \"why did they do it this way?\"\n+\n+Examples that qualify:\n+- Choosing event sourcing over CRUD.\n+- Adopting a particular framework with deep API coupling.\n+- Picking a deployment topology (monolith vs. microservices).\n+- Mandating a notation (e.g. ADR 0003 — adopting EARS).\n+\n+Examples that don't qualify:\n+- Choice of variable name.\n+- Local refactor.\n+- Anything fully reversible in <1 day.\n+- Anything obvious from the spec.\n+\n+## When NOT to file an ADR\n+\n+- The decision is implicit in the constitution or steering files. Cite those instead.\n+- It's a stage artifact (PRD, design, spec). Those *are* the decision record for what to build; ADRs are for *how*.\n+- The decision is project-specific to one feature. Document it inline in `specs/<slug>/design.md`.\n+- You're tempted to ADR every choice. ADR fatigue dilutes the signal — the seed ADRs (0001–0003) set the bar.\n+\n+## Procedure\n+\n+1. **Confirm the decision is ADR-worthy** against the three criteria above. If two of three fail, decline and recommend inline documentation.\n+2. **Pick the next ADR number** — find the highest number under `docs/adr/` and add 1, zero-padded to 4 digits.\n+3. **Invoke `/adr:new \"<title>\"`**. The slash command scaffolds `docs/adr/NNNN-<slug>.md` from `templates/adr-template.md`.",
      "path": ".claude/skills/record-decision/SKILL.md",
      "commit_id": "d2b360dfa75e29b99dbf4d9880e2b01a67341b66",
      "original_commit_id": "d2b360dfa75e29b99dbf4d9880e2b01a67341b66",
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
      "body": "**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Route ADR scaffolding through orchestrator for subagent runs**\n\nThis step requires invoking `/adr:new`, but stage subagents are explicitly documented as unable to run slash commands (for example, `.claude/agents/architect.md` says not to call `/adr:new` from subagent context). Because this skill is positioned for architect/stage-agent use, following it during `/spec:design` will fail at ADR creation time and can leave required architecture decisions undocumented; the flow should hand off ADR creation to the orchestrator/main thread (or provide a subagent-safe direct-file path).\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-04-27T00:19:31Z",
      "updated_at": "2026-04-27T00:19:31Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/2#discussion_r3144406734",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/2",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144406734"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/2#discussion_r3144406734"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/2"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144406734/reactions",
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
      "line": 42,
      "original_line": 42,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 42,
      "position": 42,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144406736",
      "pull_request_review_id": 4177680353,
      "id": 3144406736,
      "node_id": "PRRC_kwDOSNUxQM67a9bQ",
      "diff_hunk": "@@ -9,7 +9,7 @@ model: sonnet\n \n Run **stage 2 — Research**.\n \n-1. Resolve slug; verify `specs/<slug>/idea.md` exists and is `complete`. If not, escalate.\n+1. Resolve slug; verify `specs/<slug>/idea.md` exists and is `complete`. (Lean depth produces a stub marked `complete`; Spike depth never invokes this command since stages 3+ are not dispatched.) If `pending`, `in-progress`, `blocked`, or `skipped`, escalate.",
      "path": ".claude/commands/spec/research.md",
      "commit_id": "d2b360dfa75e29b99dbf4d9880e2b01a67341b66",
      "original_commit_id": "d2b360dfa75e29b99dbf4d9880e2b01a67341b66",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Remove contradictory Spike guidance from stage-2 research command**\n\nThis preflight note says Spike depth never invokes `/spec:research`, but Spike is defined elsewhere in this change as an **Idea + Research** flow. That contradiction can cause orchestrator/agent behavior that skips Stage 2 in Spike runs, leaving `research.md` absent in the very mode that is supposed to produce research output.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-04-27T00:19:31Z",
      "updated_at": "2026-04-27T00:19:31Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/2#discussion_r3144406736",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/2",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144406736"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/2#discussion_r3144406736"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/2"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144406736/reactions",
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
      "line": 12,
      "original_line": 12,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 5,
      "position": 5,
      "subject_type": "line"
    }
  ]
}
```

</details>
