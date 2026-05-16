---
title: "Codex"
folder: "plugin-v2/.codex"
description: "Entry point for Codex-specific delivery mechanics layered on the shared goal-loop plugin rules."
entry_point: true
---
# Codex

Codex-specific operating context for the `goal-loop` plugin. [`AGENTS.md`](../AGENTS.md) at the plugin root remains the shared source of truth for every AI coding agent; this folder holds the extra delivery mechanics that help Codex drive a Goal Loop cleanly.

Read in this order for non-trivial work:

1. [`AGENTS.md`](../AGENTS.md) — plugin-wide rules, agent roster, operating conventions.
2. [`../memory/constitution.md`](../memory/constitution.md) — governing principles.
3. [`../docs/method.md`](../docs/method.md) — the canonical Goal Loop definition.
4. [`instructions.md`](instructions.md) — Codex-specific defaults.
5. The workflow playbook that matches the task:
   - [`workflows/goal-iteration.md`](workflows/goal-iteration.md) — one end-to-end iteration of the loop.
   - [`workflows/daily-brief.md`](workflows/daily-brief.md) — producing the daily brief for a recurring goal.

This folder is the Codex adapter layer. It extends but does not override `AGENTS.md` or `docs/method.md`. See [`../docs/tool-adapters.md`](../docs/tool-adapters.md) for the full adapter rationale.

> When a Codex operation has no matching file under `.codex/workflows/`, open the corresponding `skills/<name>/SKILL.md` and follow its step-by-step block directly. The Claude-Code-specific dispatch language (`AskUserQuestion`, `Task`) maps to "ask the human" and "delegate to a sub-agent" respectively.

This folder is part of the plugin. Local Codex cache, secrets, or session state should not be committed here.
