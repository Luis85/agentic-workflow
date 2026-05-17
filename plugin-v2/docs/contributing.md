---
title: Goal Loop — Contributing
folder: plugin-v2/docs
description: How to contribute to the plugin baseline. Covers the fork-vs-overlay decision, the contribution rubric per surface type, and the safety checklist before opening a PR.
entry_point: false
---

# Goal Loop — Contributing

> Maintainer-level contribution guide for the `goal-loop` plugin baseline. Adopters extending the plugin **in their own project** start with [`customizing.md`](customizing.md) — most extensions belong there, not here. Contributions that propose to change the baseline itself land through this guide.

## Before you start

Read these first, in order. They are the contracts every contribution is measured against:

1. [`method.md`](method.md) — the locked Goal Loop definition. Phase order, vocabulary, state model, gates.
2. [`customizing.md`](customizing.md) — the adopter-facing extension guide. **Most "I want to add X" needs land here, not in the baseline.**
3. [`improvement-strategy.md`](improvement-strategy.md) — the maintainer's rubric for what enters the baseline and what stays an overlay or domain pack.
4. [`../memory/constitution.md`](../memory/constitution.md) — the ten governing articles. Every change is read against them.

A contribution that has not been measured against these four documents will be sent back for that step.

## Fork vs. overlay vs. baseline

The plugin is a **baseline**, not a framework — see [`improvement-strategy.md` §"The plugin's posture"](improvement-strategy.md). Three places a change can land, in preference order:

| Mechanism | Use when | Cost | Where it lives |
|---|---|---|---|
| **Overlay** (preferred) | The plugin's surfaces are sufficient; you are only adding new content for your project. | Lowest — upgrades the plugin in place. | Your project's `.claude/agents/`, `.claude/skills/`, `templates/` — never inside `plugin-v2/`. |
| **Domain pack** | A coherent bundle exists that ≥ 3 adopters in the same domain would reuse verbatim. | Medium — pack becomes its own maintenance concern. | Sibling repo or `packs/<domain>/` folder. |
| **Baseline contribution** | ≥ 5 adopters re-implement the same primitive in the same way **and** it is structurally impossible to ship as an external pack (cuts across phases, gates, or the state model). | Highest — every adopter pays the upgrade tax. | This repository, via the rubric below. |

The default answer to "should this be in the baseline?" is **no, write it as an overlay first**. See [`improvement-strategy.md` §"Domain specialisation"](improvement-strategy.md) for the full matrix and the 5-checkbox test a domain pack must pass before earning a place next to the baseline.

If you are contributing because an extension point is missing — propose the extension point (EP-N entry), not the feature.

## Adding a new agent

Use [`../templates/agent-template.md`](../templates/agent-template.md) as the scaffold. Pick **Shape A** (consult-only) unless you are amending the method — new phase agents require a constitution amendment first (see [Article II](../memory/constitution.md) and [`improvement-strategy.md` §"Extension points the maintainer should refuse to add"](improvement-strategy.md)).

Checklist (lifted from [`improvement-strategy.md` §"Accepting a new agent"](improvement-strategy.md), expanded with the file-touch list):

- [ ] **Is it consult-only?** New phase agents need a filled [`../templates/constitution-amendment-template.md`](../templates/constitution-amendment-template.md) before any agent code lands.
- [ ] **Single, narrow scope** expressible in one sentence in the `description` frontmatter.
- [ ] **Tool list is the narrowest** that supports the procedure. Read-only consultants take `[Read, Grep]`. Broadening the list beyond the parent phase agent's scope is forbidden by [`customizing.md` §"The subagent tool-list rule"](customizing.md) without an amendment log entry.
- [ ] **Domain-neutral vocabulary** — Article VII. Software metaphors (commits, branches, tests) belong in examples, not core agent prose.
- [ ] **Names the consulting skill(s)** in the `description` so the dispatch path is unambiguous.
- [ ] **Documents the artifact(s) it writes** — or "Console output only — consult-only agent." Consult-only agents must end the Outputs section with: *"Never writes a phase artifact under `goals/<slug>/`."*
- [ ] **Writes only to its own outputs** ([Article II](../memory/constitution.md)) and never to another agent's artifact.
- [ ] **Added to the agent roster** in [`../agents/README.md`](../agents/README.md) and [`../AGENTS.md`](../AGENTS.md).
- [ ] **Registered in [`../.claude-plugin/plugin.json`](../.claude-plugin/plugin.json)** `capabilities.agents`.
- [ ] **Added to `docs/tool-matrix.md`** if that file exists at contribution time.
- [ ] **Worked example** — at least one sample dispatch in [`examples/`](examples/) showing where the agent gets consulted, what input it reads, and what it returns.

## Adding a new skill

Use [`../templates/skill-template.md`](../templates/skill-template.md) as the scaffold. The skill / command boundary: skills are **reusable how-tos** any agent or human invokes; slash commands are **dispatched workflows** that resolve a goal slug and invoke one skill. Get the category right before discussing the content.

Checklist:

- [ ] **Frontmatter is complete:** `name`, `description`, optional `argument-hint`. The `description` carries **3+ trigger phrases as quoted strings** for natural-language auto-load (see [`../docs/automation-spec.md`](automation-spec.md) §A4 `lint.skill-trigger-phrases`).
- [ ] **Body section order** matches the canonical: Title, intro, `## Read first`, `## What you do, step by step`, `## Outputs`, `## Boundaries`, `## References`.
- [ ] **`## What you do, step by step`** block uses numbered or `### Step N — name` sub-headings. The final step is "Report and hand back".
- [ ] **`## Boundaries`** block names what the skill **never** does — phase isolation, gate respect, scope discipline. References [`../skills/_shared/loop-pattern.md`](../skills/_shared/loop-pattern.md) §"Constraints common to all Goal Loop conductors".
- [ ] **Touches only the phase or artifact its name implies.** Cross-phase skills are forbidden by [Article II](../memory/constitution.md).
- [ ] **Never edits `goal-state.md` directly** — state changes route through the `goal-orchestrator` dispatch.
- [ ] **References the shared rules** in [`../skills/_shared/`](../skills/_shared/) rather than restating them in prose.
- [ ] **Registered in [`../skills/README.md`](../skills/README.md)** and [`../AGENTS.md`](../AGENTS.md) skill roster.
- [ ] **Registered in [`../.claude-plugin/plugin.json`](../.claude-plugin/plugin.json)** `capabilities.skills`.
- [ ] **If wrapped by a slash command**, that command file under [`../commands/goal/`](../commands/goal/) references this skill explicitly.
- [ ] **Worked example** — at least one usage trace in [`examples/`](examples/) or a worked block in the skill body.

## Adding a new template

Templates are framework-agnostic Markdown; placeholders use `<like-this>` angle brackets.

Checklist:

- [ ] **Frontmatter** carries `title`, `folder`, `description`, and `entry_point: false` (only `templates/README.md` is the entry point).
- [ ] **Preserves canonical frontmatter fields** the agents read. You may **add** fields; you may not silently **remove** ones the existing agents depend on.
- [ ] **Framework-agnostic** — no language- or tool-specific assumptions baked into the structure.
- [ ] **Added to the [`../templates/README.md`](../templates/README.md) Index table** with three columns filled: `Produced by`, `Lives at`, `Filename pattern`.
- [ ] **Referenced from the agent or skill that produces it.** A template no one writes is dead weight.
- [ ] **Used at least once in an example** — either a worked example under [`examples/`](examples/) or an instantiated copy in a sample goal.

## Adding a new command

Commands live under [`../commands/goal/`](../commands/goal/) and resolve a goal slug, then invoke exactly one skill. See [`../commands/goal/README.md`](../commands/goal/README.md) for the existing roster.

Checklist:

- [ ] **Frontmatter** carries `description`, `argument-hint`, `allowed-tools`, and optionally `model`.
- [ ] **Standard body sections in order:** `## Inputs`, `## Procedure`, `## Don't`.
- [ ] **Resolves the goal slug** (or surfaces a clear error if it cannot) before dispatching.
- [ ] **Invokes exactly one skill** — commands are thin wrappers, not workflows in themselves.
- [ ] **Respects the act gate and goal gate.** A command never bypasses a human gate even if the underlying skill says it could.
- [ ] **Added as a row in [`../commands/goal/README.md`](../commands/goal/README.md)**.
- [ ] **Surfaced in [`../AGENTS.md`](../AGENTS.md)** slash-command roster.
- [ ] **One worked example** in the command body or under [`examples/`](examples/).

## Amending the constitution

If your contribution requires changing one of the ten governing articles — for example, introducing a new phase agent or a new phase — the amendment is the **first deliverable, not the code**.

1. Fill [`../templates/constitution-amendment-template.md`](../templates/constitution-amendment-template.md) completely. Quote current text verbatim. Name every affected template, agent, skill, and doc.
2. Cite a real loop, review, or incident that surfaced the gap — not a hypothetical.
3. Follow the process in [`../memory/constitution.md`](../memory/constitution.md) §"Amendment process".
4. Amendments to Articles I–III (Goal Primacy, Phase Isolation, Human Gates) warrant a 14-day open comment window before acceptance. Other amendments may move on 7 days.
5. The default answer on a constitution amendment is **no**; the burden is on the proposer. See [`improvement-strategy.md` §"Accepting a constitution amendment"](improvement-strategy.md) for the full acceptance rubric.

## Verification before PR

Run these locally before opening the PR. They are fast and they catch the things human reviewers should not have to.

```bash
npm run check:links        # cross-doc links resolve
npm run check:frontmatter  # YAML frontmatter is well-formed and complete
```

Both must be green. A red gate is not a request for the reviewer to help fix it — it is a request to fix it before re-asking for review.

Once implemented, every PR touching `plugin-v2/**` is gated by the **eight check categories** specified in [`automation-spec.md`](automation-spec.md):

| Category | Check ids | Purpose |
|---|---|---|
| **A — lint** | A1–A9 | Frontmatter completeness, section order, trigger phrases, capability registration. |
| **B — verify** | B1–B8 | Cross-doc link resolution, contract surfaces, schema conformance. |
| **C — validate** | C1–C5 | State-file shape, template instantiation, agent / skill / template registration. |
| **D — format** | D1–D5 | Whitespace, heading levels, list shape, code-block fencing. |
| **E — spell-check** | E1 | Glossary-aware spell-check across docs and prompts. |
| **F — security** | F1–F3 | Secret scanning, dependency surface check, tool-list audit. |
| **G — self-application** | G1, G2 | The plugin runs the Goal Loop against each release goal at release time (G1); goal artifact bodies stay under the 3500-character cap (G2). |
| **H — Obsidian compliance** | H1–H8 | Vault-shape checks on plugin-emitted artifacts. |

Until the scripts under `plugin-v2/scripts/` land, run the equivalent checks by hand, or invoke the parent repository's `npm run verify`. See [`automation-spec.md`](automation-spec.md) for the full check-id list and the JSON shape each check emits.

## PR hygiene

- **Conventional Commits 1.0.0.** `feat:`, `fix:`, `docs:`, `chore:`, `refactor:`, `test:`. See [`maintenance.md`](maintenance.md) §"Versioning" for the SemVer mapping.
- **One concern per PR.** Two new agents in one PR get sent back to be split.
- **Reference the rubric checklist** in the PR body. Tick the boxes you actually ran; do not pre-tick.
- **Cite the article(s)** your change touches if any constitution-adjacent code is in scope — even when no amendment is needed, the cite proves the change was read against the constitution.
- **Doc update rides with the change.** No "I'll write the doc later." See [`improvement-strategy.md` §"General contribution hygiene"](improvement-strategy.md).
- **Worked example or test fixture** exercising the change ships in the same PR.
- **Backward compatibility** is preserved within a major version. Breaking changes wait for the next major and ship with a deprecation period — see [`maintenance.md`](maintenance.md) for the defensive side of this rule.

## Code of conduct

This plugin lives inside the [parent `agentic-workflow` repository](../../README.md). Code of conduct follows the parent project's norms — reasonable open-source behaviour, plain language, no harassment, no demands for free maintainer time. A dedicated `CODE_OF_CONDUCT.md` may be added when the contributor base grows; until then, default to the parent repo's conventions and the constitution's escalation pattern: when in doubt, ask the human.

## See also

- [`method.md`](method.md) — the locked Goal Loop definition.
- [`customizing.md`](customizing.md) — adopter-facing extension guide. **Most "I want to add X" needs land there.**
- [`improvement-strategy.md`](improvement-strategy.md) — maintainer rubric and roadmap shape.
- [`maintenance.md`](maintenance.md) — versioning, deprecation, security, EOL.
- [`automation-spec.md`](automation-spec.md) — the eight check categories that will gate every PR once implemented.
- [`../templates/agent-template.md`](../templates/agent-template.md) — scaffold for new agents.
- [`../templates/skill-template.md`](../templates/skill-template.md) — scaffold for new skills.
- [`../templates/constitution-amendment-template.md`](../templates/constitution-amendment-template.md) — required form for any constitution change.
- [`../memory/constitution.md`](../memory/constitution.md) — the ten governing articles.
