---
title: Cross-tool adapter inventory
folder: docs
description: Maps canonical Specorator workflow sources to each non-Claude adapter surface; defines authority and drift policy per surface.
---

# Cross-tool adapter inventory

`AGENTS.md` is the single source of truth for workflow rules, agent roles, and operating conventions that apply across every AI coding tool. All adapter surfaces derive from it — they do not redefine or override it.

> See [ADR-0028](adr/0028-claude-baseline-as-canonical-source-for-adapters.md) (Claude baseline = canonical source) and [ADR-0029](adr/0029-adapter-pipeline-additive-only.md) (adapter pipeline additive-only).

## Adapter surface map

| Surface | Path | Authority | Sync trigger |
|---|---|---|---|
| **Claude Code plugin** | `.claude/` (bundled in plugin Layer 2) | Primary harness — hand-authored; no separate adapter needed for Claude Code users | Plugin release |
| **GitHub Copilot** | `.github/copilot-instructions.md` | Pointer to `AGENTS.md`; hand-authored | On `AGENTS.md` *Tool-specific notes* change |
| **Codex** | `.codex/instructions.md`, `.codex/README.md`, `.codex/workflows/` | Codex-specific delivery mechanics; hand-authored; reads `AGENTS.md` as canonical | On significant operating rule changes in `AGENTS.md` |
| **Cursor / editor-agents** | `.cursor/rules/agents.mdc` | Thin pointer rule; hand-authored | On `AGENTS.md` *Tool-specific notes* change |
| **Aider / generic agents** | `AGENTS.md` (direct) | Canonical — no separate adapter needed | n/a |
| **All tools** | `AGENTS.md`, `templates/`, `docs/` | Canonical contract and shared methodology | n/a |

## Canonical sources

```
AGENTS.md                  ← project conventions, agent roles, operating rules
memory/constitution.md     ← governing principles
docs/specorator.md         ← full lifecycle workflow definition
templates/                 ← framework-agnostic Markdown artifacts
.claude/agents/            ← agent definitions (Claude Code)
.claude/skills/            ← skill definitions (Claude Code)
```

All non-Claude adapter files read from but never write to these paths.

## Per-surface authority

### Claude Code plugin (Layer 2)

Path: `.claude/` — bundled in the `@luis85/agentic-workflow` npm package.

The plugin is the Claude Code adapter. It delivers the complete `.claude/` surface to Claude Code users at install time. No separate pointer file is needed. Install: `claude mcp add @luis85/agentic-workflow`.

### GitHub Copilot

Path: `.github/copilot-instructions.md`

GitHub Copilot Chat reads this file automatically for repository context. The file provides a brief project description and points to `AGENTS.md` for workflow rules, agent roles, and conventions. It does not duplicate `AGENTS.md` content.

**Ownership:** hand-authored.
**Sync trigger:** update when the *Tool-specific notes* section of `AGENTS.md` changes, or when the project overview changes materially.

### Codex

Paths: `.codex/instructions.md`, `.codex/README.md`, `.codex/workflows/`

`AGENTS.md` is the shared source of truth. `.codex/instructions.md` layers Codex-specific delivery mechanics on top: worktree hygiene, PR loop, safety rails. `.codex/workflows/` holds named playbooks for common Codex operations. None of these files override `AGENTS.md` — they extend it for Codex.

**Ownership:** hand-authored.
**Sync trigger:** update `.codex/instructions.md` when significant operating rule changes land in `AGENTS.md`. Workflow playbooks are Codex-local and do not need to track `AGENTS.md` on every change.

### Cursor / editor-agents

Path: `.cursor/rules/agents.mdc`

Cursor reads `.cursor/rules/*.mdc` files as persistent context rules. `agents.mdc` sets `alwaysApply: true` so it is loaded for every session. The file provides a one-paragraph project description and a direct pointer to `AGENTS.md`. It does not inline workflow rules.

**Ownership:** hand-authored.
**Sync trigger:** update when the *Tool-specific notes* section of `AGENTS.md` changes.

### Aider and generic agents

No dedicated adapter file. Aider reads `AGENTS.md` directly (via `--read AGENTS.md` or equivalent). Generic agents that support a custom context file should point to `AGENTS.md`.

## Drift control

Adapter files are hand-authored. They do not self-update. Drift is controlled through:

1. **Explicit sync triggers** — documented per surface in the table above.
2. **Pointer discipline** — adapters point to `AGENTS.md`; they do not copy its content. A pointer cannot drift; a copy can.
3. **PR checklist** — PRs touching `AGENTS.md` *Tool-specific notes* or the project overview should check whether the Copilot and Cursor adapter files need a sync.

> A generation script (`scripts/adapters/generate.mjs`) is planned for a future release (see ADR-0028). Until then, the policy above is the drift backstop.

## Traceability

- REQ-V06-003 — Add cross-tool adapter surfaces
- REQ-V06-004 — Preserve `AGENTS.md` as source of truth
- NFR-V06-002 — Adapter ownership clear; drift checks where practical
- SPEC-V06-003 — Cross-tool adapter inventory
- T-V06-005, T-V06-006, T-V06-007
