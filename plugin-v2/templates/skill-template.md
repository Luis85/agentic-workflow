---
title: Skill template
folder: plugin-v2/templates
description: Scaffold for authoring a new Goal Loop skill. Copy to skills/<name>/SKILL.md and fill in.
entry_point: false
---

# Skill template

Scaffold for a new Goal Loop skill. Copy this file to `skills/<kebab-case-name>/SKILL.md` and fill in the placeholders.

> See [`../docs/contributing.md`](../docs/contributing.md) §"Adding a new skill" for the full checklist this template feeds into. The canonical shapes to read first are [`../skills/acceptance-criteria-helper/SKILL.md`](../skills/acceptance-criteria-helper/SKILL.md) (helper skill) and [`../skills/trace-loop/SKILL.md`](../skills/trace-loop/SKILL.md) (read-only skill).

## Template

```markdown
---
name: <kebab-case-name>
description: <one paragraph including 3+ trigger phrases as quoted strings for natural-language auto-load. State when to use the skill, what it dispatches (if anything), and what it produces. Example: "Use when set-goal flags a criterion as not falsifiable, when the user says 'help me write acceptance criteria', 'tighten this acceptance', or 'make this criterion falsifiable'.">
argument-hint: [<optional-arg>]
---

# <Title>

<one paragraph: the skill's role in the loop, what it dispatches (if anything), and its relationship to existing surfaces. Name the contract it serves and the agent or artifact it routes through. If the skill is intake-shaped, say so; if it is read-only, say so.>

This skill <does | does not> write `goal-state.md`. State changes always route through `goal-orchestrator` dispatch — skills never edit `goal-state.md` directly.

## Read first

- [`../_shared/loop-pattern.md`](../_shared/loop-pattern.md) — generic conductor constraints (gating, escalation, scope-discipline).
- [`../_shared/goal-state.md`](../_shared/goal-state.md) — the section contract for any state the skill touches indirectly.
- [`../../docs/method.md`](../../docs/method.md) §<relevant section>.
- The active `goals/<slug>/<inputs>` — read before acting so existing state stays in scope.

## What you do, step by step

### Step 1 — Resolve scope

<one paragraph + concrete actions. Typically: inspect `$ARGUMENTS`, branch on slug-vs-free-text, ask via `AskUserQuestion` if ambiguous.>

### Step 2 — <name>

<concrete actions; if dispatching an agent, name the agent and the input file>

### Step 3 — <name>

<…>

### Step 4 — <name>

<…>

### Step 5 — Report and hand back

<what the skill prints, what file paths it surfaces, what the next recommended command is>

## Outputs

<one paragraph: what file(s) the skill (or its dispatched agent) writes, or "Console output only.">

State changes always go through `goal-orchestrator` dispatch — this skill never edits `goal-state.md` directly.

## Boundaries

Generic conductor constraints: [`../_shared/loop-pattern.md`](../_shared/loop-pattern.md) §"Constraints common to all Goal Loop conductors". Specifics for this skill:

- **Never** edit `goals/<slug>/goal-state.md` directly. Route through the appropriate phase skill that re-runs the relevant gate.
- **Never** bypass the act gate or the goal gate.
- **Never** dispatch a phase agent outside this skill's named scope.
- **Never** invent <facts / sources / criteria>; escalate per [Article IX](../../memory/constitution.md).
- **Never** restate the constitution or the method in prose — reference, don't restate.

## References

- [`../_shared/loop-pattern.md`](../_shared/loop-pattern.md) — shared conductor rules.
- [`../_shared/goal-state.md`](../_shared/goal-state.md) — state file contract.
- [`../../docs/method.md`](../../docs/method.md) — locked method definition.
- [`../<dispatched-skill>/SKILL.md`](../<dispatched-skill>/SKILL.md) — <if this skill hands off to another skill>.
- [`../../agents/<dispatched-agent>.md`](../../agents/<dispatched-agent>.md) — <if this skill dispatches an agent>.
- [`../../templates/<produced-template>.md`](../../templates/<produced-template>.md) — <if this skill (via its agent) produces an artifact from a template>.
- [`../../memory/constitution.md`](../../memory/constitution.md) — governing principles.
```

## How to pick the shape

- **Helper skill** (intake-shaped, console output, no agent dispatch) — model on `acceptance-criteria-helper`. Walks the user through a structured task and produces a paste-ready block.
- **Phase skill** (dispatches the phase agent and gates) — model on `decide` and `act`. Owns the gate-and-route between an agent's output and the orchestrator.
- **Read-only skill** (no writes, no dispatch) — model on `trace-loop`. Reconstructs or summarises state.

The skill / command boundary: skills are **reusable how-tos** that any agent or human can invoke; slash commands are **dispatched workflows** that resolve a goal slug and invoke one skill. If your new surface is a thin wrapper around a single skill that also handles slug resolution and act-gate routing, you want a command (see [`../commands/goal/`](../commands/goal/)) — not a second skill.

## Trigger phrases

The `description` frontmatter field is what auto-loads the skill from natural language. Include 3+ trigger phrases as quoted strings inside the description. Example pattern: `"Use when <upstream agent> flags X, when the user says 'phrase one', 'phrase two', or 'phrase three'."` See [`../docs/automation-spec.md`](../docs/automation-spec.md) §A4 `lint.skill-trigger-phrases` for the lint that enforces this.

<!--
Contributor checklist (delete before committing):
- [ ] Frontmatter description contains 3+ trigger phrases as quoted strings.
- [ ] Body order: Title, Intro, Read first, What you do, Outputs, Boundaries, References.
- [ ] Never edits goal-state.md directly — dispatches goal-orchestrator.
- [ ] Honours the act gate and goal gate.
- [ ] Added to skills/README.md roster.
- [ ] Added to .claude-plugin/plugin.json capabilities.skills.
- [ ] If wrapped by a slash command, that command file references this skill.
-->
