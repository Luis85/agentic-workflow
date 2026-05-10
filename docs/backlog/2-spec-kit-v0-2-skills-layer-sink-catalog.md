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

Source: https://github.com/Luis85/agentic-workflow/pull/2

## Summary

Adds a mattpocock-style **skills layer** on top of the v0.1 Spec Kit foundation (PR [[1-spec-kit-v0-1-agentic-sdlc-workflow-foundation]]), plus a single doc cataloging the full markdown sink. All net-new — no edits to the v0.1 surface beyond `README.md` (adds Skills row + bumps version) and `CLAUDE.md` (surfaces `orchestrate` as the recommended entry).

> **PR base = `claude/spec-kit-foundation-h0Faq`** so the diff stays focused (14 files). Re-target to `main` after PR [[1-spec-kit-v0-1-agentic-sdlc-workflow-foundation]] merges.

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
