---
title: Goal Loop — Docs
folder: plugin-v2/docs
description: Index of the goal-loop plugin documentation set.
entry_point: true
---

# Goal Loop — Docs

> **Start here:** [`method.md`](method.md) is the canonical definition of the Goal Loop. Every other file in this folder either backgrounds it (foundations), shapes it (patterns and customisation), or shows it in action (examples).

## Files

| File | One-line description |
|---|---|
| [`method.md`](method.md) | Canonical definition of the Goal Loop — phases, agents, gates, state model. The contract. |
| [`ooda-foundations.md`](ooda-foundations.md) | Background primer on Boyd's OODA loop and how Goal Loop instantiates it. |
| [`goal-orientation.md`](goal-orientation.md) | Why explicit goals beat implicit ones, what makes an acceptance criterion falsifiable, plus the Goal Quality Checklist. |
| [`usage-patterns.md`](usage-patterns.md) | The five canonical goal patterns (issue resolution, daily brief, incident triage, release readiness, continuous awareness) with a pattern picker. |
| [`customizing.md`](customizing.md) | How to extend the plugin in your own project — sources, decision criteria, gate policies, subagents, templates. |
| [`tool-adapters.md`](tool-adapters.md) | How the same plugin serves Claude Code, Codex, and Cursor through thin adapters. |
| [`examples/issue-resolution.md`](examples/issue-resolution.md) | Narrative walkthrough — one-shot issue resolution end-to-end. |
| [`examples/daily-brief.md`](examples/daily-brief.md) | Narrative walkthrough — recurring daily brief end-to-end. |
| [`examples/incident-triage.md`](examples/incident-triage.md) | Narrative walkthrough — compressed-tempo incident triage. |
| [`glossary.md`](glossary.md) | Quick definitions of the terms the plugin uses, lifted from the canonical sources so domain-neutral newcomers do not have to chase cross-references. |
| [`troubleshooting.md`](troubleshooting.md) | Problem → cause → fix table for the common loop blockers. |
| [`hooks-recipes.md`](hooks-recipes.md) | Opt-in Claude Code hook recipes that surface Goal Loop state. The plugin ships no hooks; these are adopter-owned. |
| [`cadence-recipes.md`](cadence-recipes.md) | Scheduler recipes (cron, GitHub Actions, systemd) for recurring `/goal:run`. The plugin schedules nothing. |

## Reading paths

- **Brand new to the plugin.** Read `method.md`, then `glossary.md` (5 minutes), then pick a pattern in `usage-patterns.md`, then read the example that matches.
- **Need OODA context.** Read `ooda-foundations.md` first, then `method.md`.
- **Want to extend the plugin.** Read `method.md` to lock in the contract, then `customizing.md`. For recurring runs see `cadence-recipes.md`. For hooks that surface state see `hooks-recipes.md`.
- **Adopting the plugin in Codex or Cursor.** Read `tool-adapters.md` and the adapter folders ([`.codex/`](../.codex/), [`.cursor/rules/`](../.cursor/rules/)).
- **Loop stuck or behaving weirdly.** Open `troubleshooting.md`.

## Cross-references

- Worked example artifacts live under [`../examples/`](../examples/).
- Plugin manifest with the locked agent and skill list: [`../.claude-plugin/plugin.json`](../.claude-plugin/plugin.json).
- Templates referenced by every phase agent: [`../templates/`](../templates/).
- Plugin-wide operating rules: [`../AGENTS.md`](../AGENTS.md).
- Governing principles: [`../memory/constitution.md`](../memory/constitution.md).
