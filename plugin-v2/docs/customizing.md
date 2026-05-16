---
title: Customizing the Goal Loop
description: How to extend the goal-loop plugin in your own project — new observe sources, decision criteria, act-gate policies, domain subagents, and template swaps.
---

# Customizing the Goal Loop

> Extend the plugin in your own project without forking it. The plugin's locked vocabulary, phase order, and human gates are non-negotiable; everything else is a place to plug in. See [`method.md`](method.md) for the contract and [`.claude-plugin/plugin.json`](../.claude-plugin/plugin.json) for the surface the host project loads.

Extensions live in the consuming project, not in the plugin folder. Keep customisations close to the goal they serve so the plugin can be upgraded without losing your work.

## Adding a new observe source type

The `observer` already handles file, directory, URL, search query, command output, and document sources. Add a new type when none of these fits — for example, a metrics API, a chat archive, or a sensor stream.

Steps:

1. Add the new `type` to the source table in your goal's `goal-state.md` (`observe_sources` block). Use a short kebab-case slug — `metrics-api`, `chat-archive`, `sensor-feed`.
2. Document how to read it. Two options:
   - **Inline** — describe the read command or query in the source row's `target` column. The observer follows it verbatim.
   - **Helper skill** — if the source is reused across goals, add a small skill in your project under `.claude/skills/observe-<source-type>/` whose only job is to fetch and shape signals for that type. The observer invokes it during step 2 of its procedure.
3. Keep the observer contract intact: signals only, no interpretation. New source types do not get a licence to summarise.

## Custom decision-ranking criteria

The default `decider` ranks by `impact × confidence ÷ cost`. Domains often need extra dimensions — regulatory exposure, customer impact, blast radius, strategic fit.

Steps:

1. In `goal-state.md`, add a `decision_dimensions:` block under the act-gate section listing the extra dimensions and their 1–5 (or H/M/L) rubrics.
2. Reference the block from the goal's intent or constraints so the decider knows to read it.
3. The decider's procedure already enumerates candidates and ranks them; the extra dimensions feed into its score. Keep the formula explicit in `decisions.md` so the audit trail shows the math.
4. If a dimension is binary and disqualifying (e.g. "violates a regulation"), encode it as a constraint in `goal-state.md` rather than a ranking dimension. Constraint violations drop the action entirely; ranking dimensions only reorder.

## Custom act-gate policies

The shipped policies are `always`, `low-risk-auto`, and `never`. A project may need a policy that depends on the action's target or value.

Steps:

1. In `goal-state.md`, replace the single `act_gate` field with a small policy table — per action class, declare a gate. Example classes: `read-only`, `local-edit`, `external-write`, `customer-visible`, `money-movement`. Each row maps a class to `auto` or `human`.
2. The decider's procedure already tags each proposal with `reversible: true|false`; extend its rubric to also tag the action class so the gate maps cleanly.
3. The orchestrator's act-gate handling step (procedure step 6) reads the policy table and routes each proposal to the right gate.
4. Irreversible actions always require a human gate regardless of class. That rule is in the constitution; no policy can override it.

## Adding domain-specific subagents

The five phase agents are domain-neutral. Domain expertise belongs in additional subagents the phase agents *consult*, not in new phase agents.

Steps:

1. Create the new subagent under your project's `.claude/agents/` (not in the plugin folder). Give it a narrow scope and an explicit tool list. Example: `compliance-reviewer`, `release-notes-drafter`, `metrics-summariser`.
2. Document when the existing phase agents consult it. For instance, the `decider` may consult `compliance-reviewer` to mark whether an action class clears regulatory constraints; the consult result lands in the rationale.
3. Keep the consult one-way: the consulted agent returns a fact or verdict; the phase agent decides what to do with it. The consulted agent does not own the phase artifact.
4. Tool lists may be **narrowed** for stricter scopes — give a read-only consultant only `Read` and `Grep`. Tool lists may not be silently **broadened** beyond the parent phase agent's surface. If a new tool is genuinely needed, record the change in your project's amendment log and explain why.

## Swapping templates

Every artifact has a template under [`templates/`](../templates/). You may swap a template for a project-specific one when the goal demands extra structure.

Steps:

1. Copy the template into your project (e.g. `templates/goal-state-template.<project>.md`). Do not edit the plugin's copy.
2. Keep the existing frontmatter fields. The orchestrator and phase agents read them. You may **add** fields; you may not **remove** the canonical ones.
3. Reference your variant from the goal's `goal-state.md` so the agents read your version. The agents follow the path the goal points at.
4. Sections in the body may be reshaped freely, as long as the contract each agent depends on (e.g. "every claim cites an observation") still holds.

## The subagent tool-list rule

This rule applies to every customisation above and is worth stating once, clearly:

- Subagent tool lists may be **narrowed** to enforce stricter scopes.
- Subagent tool lists may **not** be silently **broadened**.
- A widened tool list is a method change. Record it in your amendment log alongside the rationale and the constraint it relaxes. The constitution's Article II (Phase Isolation) and Article IX (Escalate, Don't Invent) apply unchanged.

## Where to look next

- [`method.md`](method.md) — the locked contract for phases, artifacts, and gates.
- [`usage-patterns.md`](usage-patterns.md) — pick the right shape before customising the parts.
- [`tool-adapters.md`](tool-adapters.md) — how the same plugin serves Claude Code, Codex, and Cursor.

## See also

When your customisation outgrows your own project and you want to land it upstream in the plugin baseline:

- [`contributing.md`](contributing.md) — the maintainer-level contribution guide. Fork-vs-overlay decision, per-surface rubric (agent / skill / template / command / amendment), verification checklist before PR.
- [`../templates/agent-template.md`](../templates/agent-template.md) — scaffold for a new consult-only or phase-extension agent.
- [`../templates/skill-template.md`](../templates/skill-template.md) — scaffold for a new helper, phase, or read-only skill.
- [`improvement-strategy.md`](improvement-strategy.md) — the rubric the maintainer applies when deciding what enters the baseline vs. what stays an overlay or domain pack.
