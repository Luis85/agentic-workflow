---
number: 177
kind: pull-request
type: pull-request
type_locked: false
title: "feat: cross-tool adapters"
aliases:
  - "feat: cross-tool adapters"
  - "feat(v06): PR-C cross-tool adapters (T-V06-005 + T-V06-006 + T-V06-007)"
state: open
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/177
author: Luis85
labels:
  - roadmap:cross-tool-adapters
milestone: null
assignees: []
created_at: 2026-05-02T09:36:45Z
updated_at: 2026-05-09T22:34:11Z
closed_at: null
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: planned
draft: true
merged: false
merged_at: null
merge_commit_sha: null
base_ref: develop
head_ref: feat/v06-cross-tool-adapters
review_count: 0
review_comments_count: 0
commit_count: 6
changed_files: 1
additions: 120
deletions: 0
tags:
  - roadmap:cross-tool-adapters
  - kind/pull-request
  - type/pull-request
  - status/planned
---

Source: https://github.com/Luis85/agentic-workflow/pull/177

## Current branch context

- Base retargeted to `develop` on 2026-05-04 after Shape B became the repository default.
- Merged `origin/develop` into head branch `feat/v06-cross-tool-adapters` and pushed `9c156b4` during this refresh.
- PR remains draft until its Definition of Done items are complete.

## Refs

- Tracking issue: [[91-v0-6-productization-cross-tool-adapters-live-proof-hooks]]
- Milestone: v0.6
- Tasks: **T-V06-005**, **T-V06-006**, **T-V06-007**
- Plan: [`specs/version-0-6-plan/pr-plan-c-cross-tool-adapters.md`](https://github.com/Luis85/agentic-workflow/blob/feat/v06-cross-tool-adapters/specs/version-0-6-plan/pr-plan-c-cross-tool-adapters.md)

## Scope

For Claude Code users, the plugin (Layer 2) is the adapter. Non-Claude tools: Copilot + Codex + one Cursor/editor path. All adapters point to `AGENTS.md` as source of truth.

| Task | Owner role | Description |
|---|---|---|
| T-V06-005 | architect | Map canonical sources → adapter surfaces (non-Claude); ownership + drift policy per ADR-0028/0029 |
| T-V06-006 | dev | Add/extend adapter paths for Copilot, Codex (confirm/extend), one Cursor/editor-agent surface |
| T-V06-007 | dev | Add deterministic drift check or maintenance docs |

## CLAR resolution

**CLAR-V06-001** — Resolved: thin set — Claude Code via plugin (Layer 2), Codex, Copilot, one Cursor/editor path. No separate Claude Code adapter files needed; the plugin is the adapter for Claude Code users.

## Spec references

- [requirements.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/requirements.md) — REQ-V06-003, REQ-V06-004
- [design.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/design.md) — *Cross-tool adapter model*
- [spec.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/spec.md) — SPEC-V06-003
- [tasks.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/tasks.md) — T-V06-005, T-V06-006, T-V06-007

## Architecture decisions

- **ADR-0028** — Claude baseline is the canonical source; all adapters derive from it.
- **ADR-0029** — Adapter pipeline is additive-only; no adapter may override or remove canonical content.

## Requirements satisfied

- **REQ-V06-003** — Add cross-tool adapter surfaces (must)
- **REQ-V06-004** — Preserve `AGENTS.md` as source of truth (unwanted-behavior, must)
- **NFR-V06-002** — Adapter ownership clear; drift checks where practical
- **NFR-V06-004** — Markdown remains canonical artifact format
- **SPEC-V06-003** — Cross-tool adapter inventory

## Test scenarios

| ID | Scenario | Expected |
|---|---|---|
| TEST-V06-003 | Copilot/Codex user looks for native setup files | Adapter path exists; points to canonical workflow rules |
| TEST-V06-004 | Adapter content compared with canonical instructions | Drift prevented by generation, validation, or documented ownership |

## Adapter inventory (per design.md)

| Surface | Candidate path | Role |
|---|---|---|
| Claude Code plugin | `.claude/` bundled in plugin (Layer 2) | Primary harness — no separate adapter needed for Claude Code users |
| GitHub Copilot | `.github/copilot-instructions.md`, `.github/agents/`, `.github/skills/` | GitHub-native instructions |
| Codex | `.codex/`, `.agents/skills/`, plugin package | Codex delivery + reusable workflows |
| Cursor / Aider / generic | `.cursor/rules/`, `.aider.conf.yml`, `AGENTS.md` references | Thin pointers |
| All tools | `AGENTS.md`, `docs/workflow-overview.md`, `templates/` | Canonical contract |

## Files of interest

- `AGENTS.md` — *Tool-specific notes*
- `.github/copilot-instructions.md` (new)
- `.codex/instructions.md`, `.codex/README.md`
- `.cursor/rules/` (new), `.aider.conf.yml` (optional)
- `docs/adapters.md` (new)
- `scripts/check-adapter-drift.ts` (new, conditional)
- `tools/automation-registry.yml`

## Definition of Done

- [ ] T-V06-005 inventory doc landed
- [ ] T-V06-006 adapter surfaces for Copilot + Codex (confirm/extend) + one Cursor/editor-agent path
- [ ] All adapter files reference `AGENTS.md` as source of truth
- [ ] T-V06-007 drift check OR maintenance doc landed
- [ ] `docs/adapters.md` notes Claude Code adapter = plugin (Layer 2)
- [ ] Append entry to `specs/version-0-6-plan/implementation-log.md` per Stage 7
- [ ] `npm run verify` green
- [ ] PR title matches `feat(v06): ...`

## Coordination

- May lightly overlap PR-A on `AGENTS.md`. Per memory rule `feedback_parallel_pr_conflicts.md`: merge not rebase.
- T-V06-012 (positioning) cites adapters after merge.

## Workflow refs

- [AGENTS.md](https://github.com/Luis85/agentic-workflow/blob/develop/AGENTS.md)
- [docs/specorator.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/specorator.md)
- [.codex/README.md](https://github.com/Luis85/agentic-workflow/blob/develop/.codex/README.md)
- [docs/verify-gate.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/verify-gate.md)
- [tools/automation-registry.yml](https://github.com/Luis85/agentic-workflow/blob/develop/tools/automation-registry.yml)
