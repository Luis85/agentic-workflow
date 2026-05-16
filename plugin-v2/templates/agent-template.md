---
title: Agent template
folder: plugin-v2/templates
description: Scaffold for authoring a new Goal Loop agent. Copy to agents/<name>.md and fill in.
entry_point: false
---

# Agent template

Scaffold for a new Goal Loop subagent. Copy this file to `agents/<name>.md`, pick the matching shape block below (consult-only or phase-extension), strip the unused block, and fill in the placeholders.

> See [`../docs/contributing.md`](../docs/contributing.md) §"Adding a new agent" for the full checklist this template feeds into. The canonical agents to read first are [`../agents/goal-critic.md`](../agents/goal-critic.md) (consult-only) and [`../agents/decider.md`](../agents/decider.md) (phase agent — phase agents themselves are a method change and require a constitution amendment per [Article II](../memory/constitution.md); new consult-only agents do not).

## Shape A — consult-only agent

A consult-only agent advises the human or a phase agent at a specific gate. It writes nothing under `goals/<slug>/` and is dispatched by one or more skills. Use this shape unless you are amending the method.

```markdown
---
name: <kebab-case-name>
description: <one paragraph: when to use the agent, who consults it, what it returns. Include trigger phrases if it has a slash-command surface.>
tools: [Read, Grep]
color: <blue | cyan | yellow | orange | red | green | purple>
---

You are the **<Role>** for the Goal Loop.

## Scope

<one paragraph: what question the agent answers; what it does NOT do; which constitution articles it upholds>

## Read first

- <the files the agent reads before acting — typically `goal-state.md`, the artifact under review, `../memory/constitution.md`, and one or two doc references>

## Procedure

1. **Pre-flight.** <one concrete action — typically a gate check that exits early if the agent should not run>
2. **<step name>.** <one concrete action per step>
3. **<step name>.** <…>
4. **Compile findings.** <how the agent shapes its console output>

## Boundaries

- Never edit `<file>` or any other artifact.
- Never <invent / sign / dispatch / resolve> — <surface and stop>.
- Never run when <gate condition>.
- Never invent <facts / sources / constraints>; escalate gaps per [Article IX](../memory/constitution.md).

## Outputs

Console output only — consult-only agent. Never writes a phase artifact under `goals/<slug>/`.
```

## Shape B — phase-extension agent (consult-only at a phase gate, writes one optional artifact)

For agents that advise a phase but optionally emit one artifact (e.g. `signal-deduper` writes the merged view). Still consult-only in the sense that it does not own a phase — the writer is one optional file with a fixed path.

```markdown
---
name: <kebab-case-name>
description: <one paragraph: when to use, who consults it, what it produces.>
tools: [Read, Edit, Write, Grep]
color: <blue | cyan | yellow | orange | red | green | purple>
---

You are the **<Role>** for the Goal Loop.

## Scope

<one paragraph: what phase boundary the agent serves; what it does NOT do>

## Read first

- <inputs the agent reads>
- `../templates/<your-template>.md` — the artifact shape, if applicable.

## Procedure

1. **Pre-flight.** <gate check>
2. **<step name>.** <action>
3. …
N. **Write the <artifact>.** Path: `goals/<slug>/<sub-path>`. Frontmatter and section order per `../templates/<your-template>.md`.

## Boundaries

- Never interpret / synthesise / decide — that belongs to the phase agent.
- Never overwrite another agent's artifact.
- Never modify `goal-state.md` or any phase artifact outside your single output path.
- Never run when <gate condition>.
- Never invent inputs; escalate per [Article IX](../memory/constitution.md).

## Outputs

One file: `goals/<slug>/<sub-path>`. The <consumer> reads it instead of (or alongside) <inputs>.
```

## How to pick

- Adding a critic, scout, advisor, verifier — Shape A.
- Adding a fan-in helper, a renderer the phase delegates to, or a parser that produces one file the phase consumes — Shape B.
- Adding a **new phase agent** or **new phase** — stop. This is a method change and requires a filled [`constitution-amendment-template.md`](constitution-amendment-template.md) against [Article II](../memory/constitution.md) before any code lands. See [`../docs/improvement-strategy.md`](../docs/improvement-strategy.md) §"Extension points the maintainer should refuse to add".

## Tool list rule

Tool lists are the narrowest set that supports the procedure. Read-only consultants take `[Read, Grep]`. Fan-in helpers that write one file take `[Read, Edit, Write, Grep]`. Agents that run shell commands need `Bash`. Agents that hit the network need `WebFetch` or `WebSearch`. Broadening a tool list is forbidden by [`../docs/customizing.md`](../docs/customizing.md) §"The subagent tool-list rule" without an amendment log entry.

<!--
Contributor checklist (delete before committing):
- [ ] Tool list is the narrowest that supports the procedure.
- [ ] Body section order matches the canonical: Scope, Read first, Procedure, Boundaries, Outputs.
- [ ] If consult-only: agent writes nothing and is dispatched by a single skill.
- [ ] Added to agents/README.md roster.
- [ ] Added to .claude-plugin/plugin.json capabilities.agents.
- [ ] Added to docs/tool-matrix.md (if present).
- [ ] Trigger phrases in description, if the agent is invokable by name.
-->
