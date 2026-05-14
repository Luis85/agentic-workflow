---
number: 260
kind: issue
type: issue
type_locked: false
title: "feat(adapters): multi-framework adapters for Cursor and Codex"
aliases:
  - "feat(adapters): multi-framework adapters for Cursor and Codex"
state: closed
state_reason: completed
url: https://github.com/Luis85/agentic-workflow/issues/260
author: Luis85
labels:
  - enhancement
  - roadmap:cross-tool-adapters
milestone: null
assignees: []
created_at: 2026-05-03T12:36:49Z
updated_at: 2026-05-05T18:49:43Z
closed_at: 2026-05-03T13:44:42Z
comments_count: 0
events_count: 3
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
  - roadmap:cross-tool-adapters
  - kind/issue
  - type/issue
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/issues/260

## Summary

Add a Node.js generation script (`npm run adapters:sync`) and companion drift check (`npm run adapters:check`) that convert the canonical Specorator Claude baseline (`.claude/agents/`, `.claude/skills/`, `AGENTS.md`) into framework-adapter files for Cursor (`.cursor/rules/*.mdc`) and Codex (new files under `.codex/agents/` and `.codex/skills/`). Generated files are additive — no canonical Claude file is touched. Drift detection wires into `npm run verify` and is CI-provider agnostic.

## Why

Per `docs/specorator-product/product.md` Strategic Priority 3, Specorator should stay portable across AI coding tools while preserving `AGENTS.md` and the workflow docs as source of truth. Today, Cursor and Codex users either ignore `.claude/` surfaces or hand-translate them — and the translations drift silently when canonical files change.

## Planning artifacts

Full lifecycle planning (Stages 1–6) lives under `specs/multi-framework-adapters/`:

- **Idea** — `specs/multi-framework-adapters/idea.md` (IDEA-ADAPT-001)
- **Research** — `specs/multi-framework-adapters/research.md` (RESEARCH-ADAPT-001) — 8 questions answered, Cursor `.mdc` format, Codex `AGENTS.md` walk, `cursor-doctor` validator, sync strategy
- **Requirements** — `specs/multi-framework-adapters/requirements.md` v2.2 (PRD-ADAPT-001) — REQ-ADAPT-001a..017, NFR-ADAPT-001..007, NG1..NG9
- **Design** — `specs/multi-framework-adapters/design.md` (DESIGN-ADAPT-001) — Parts A (UX/CLI flows), B (terminal output, file structure), C (architecture, 12-step pipeline)
- **Specification** — `specs/multi-framework-adapters/spec.md` (SPECDOC-ADAPT-001) — 10 interfaces, 5 data structures, 23 edge cases, 40 test scenarios
- **Tasks** — `specs/multi-framework-adapters/tasks.md` (TASKS-ADAPT-001) — 33 tasks across 10 phases, TDD-ordered

## ADRs

- **ADR-0028** — Treat the Claude baseline as the canonical source for multi-framework adapters
- **ADR-0029** — Make the multi-framework adapter pipeline additive-only over canonical sources

## Scope highlights

- **Cursor output**: `.cursor/rules/agent-<slug>.mdc`, `.cursor/rules/skill-<slug>.mdc`, `.cursor/rules/project-conventions.mdc` (flat layout, agent-requested rules, one always-apply for project conventions)
- **Codex output**: `.codex/agents/<slug>.md`, `.codex/skills/<slug>.md`, `.codex/agents/INDEX.md` (discovered via manual one-time `AGENTS.md` pointer)
- **Manifest**: `.cursor/rules/.adapter-manifest.json` with top-level `script_hash`, `sources[]`, `outputs[]`, `generated_at`
- **Validation**: `cursor-doctor` pinned `devDependency`
- **CI integration**: via `npm run verify` only — no provider-specific files (NG9)

## Out of scope (this issue)

- Aider, Copilot, Gemini, or any framework beyond Cursor/Codex (require separate ADRs)
- Two-way sync (canonical → adapters only)
- GUI tooling
- Modification of any canonical file

## This PR

Ships planning artifacts + ADRs only. Implementation (T-ADAPT-001..033) lands in follow-up PRs per `tasks.md`.
