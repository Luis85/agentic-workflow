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
| [`getting-started.md`](getting-started.md) | Guided first-loop walkthrough. Pairs with [`/goal:welcome`](../commands/goal/welcome.md). Reads in 5–10 minutes; runs in 15. **Start here on day one.** |
| [`method.md`](method.md) | Canonical definition of the Goal Loop — phases, agents, gates, state model. The contract. |
| [`domain-model.md`](domain-model.md) | The single-read mental model. Every domain type — Goal, Iteration, Phase, Observation, Orientation, DecisionSet, ActionLog, Review, History, Health — documented with shape, ownership, lifecycle, transformations. Read this once before deep work. |
| [`ooda-foundations.md`](ooda-foundations.md) | Background primer on Boyd's OODA loop and how Goal Loop instantiates it. |
| [`goal-orientation.md`](goal-orientation.md) | Why explicit goals beat implicit ones, what makes an acceptance criterion falsifiable, plus the Goal Quality Checklist. |
| [`session-goal-best-practices.md`](session-goal-best-practices.md) | How to formulate a high-quality session goal — falsifiable, bounded, single-outcome, with a clear stop condition. Pairs with `/create-goal` and `/set-goal`; complements but does not replace Goal Loop iteration goals. |
| [`usage-patterns.md`](usage-patterns.md) | The five canonical goal patterns (issue resolution, daily brief, incident triage, release readiness, continuous awareness) with a pattern picker. |
| [`customizing.md`](customizing.md) | How to extend the plugin in your own project — sources, decision criteria, gate policies, subagents, templates. |
| [`contributing.md`](contributing.md) | **Deep-dive** contributor guide — fork-vs-overlay decision, per-surface contribution rubric (agent / skill / template / command / amendment), and the verification checklist before opening a PR. The **entry point** is [`../CONTRIBUTING.md`](../CONTRIBUTING.md) at the plugin root; this file is the long-form reference it links to. |
| [`maintenance.md`](maintenance.md) | How the plugin maintainer keeps the baseline healthy — versioning, deprecation, schema evolution, multi-tool drift, security cadence, contribution model, EOL. |
| [`improvement-strategy.md`](improvement-strategy.md) | Maintainer-facing forward-looking strategy — extension points, multi-tool expansion, domain specialisation, anti-patterns, contribution rubric, roadmap shape. |
| [`anti-patterns.md`](anti-patterns.md) | Tactical anti-patterns catalogue — concrete drifts seen during plugin-v2 development (enum drift, ghost frontmatter, phase-isolation leaks, etc.), the contract or check that resists each, and the grep query that catches a regression. Pairs with the strategic anti-patterns in `improvement-strategy.md`. |
| [`release-checklist.md`](release-checklist.md) | Concrete pre-release gate list — local gates, vocabulary, schema, docs, adapters, examples, compatibility, security, version bump, sign-off. Run before bumping `version` in `plugin.json` and tagging. Pairs with `maintenance.md` (cadence) and `improvement-strategy.md` (direction). |
| [`constitution-v1-criteria.md`](constitution-v1-criteria.md) | Graduation criteria for the constitution moving from v0.1 (Foundation) to v1.0 — the three criteria (no Article I–III amendments for two cycles, five adopters with closures, all five canonical patterns shipped), current status, and what v1.0 does and does not unlock. |
| [`automation-spec.md`](automation-spec.md) | **Spec** (implementation deferred) for the lint / verify / validate / format / spell-check / security / self-application / Obsidian-compliance pipeline that gates every PR touching `plugin-v2/**`. |
| [`tool-adapters.md`](tool-adapters.md) | How the same plugin serves Claude Code, Codex, and Cursor through thin adapters. |

### Integration & compatibility

| File | One-line description |
|---|---|
| [`obsidian-compatibility.md`](obsidian-compatibility.md) | How the plugin's `goals/<slug>/` output integrates with Obsidian vaults — frontmatter property types, tag namespace, link form, file naming, recommended vault setup, and optional Dataview / Bases rollups. The **contract**; pairs with `obsidian-enforcement.md`. |
| [`obsidian-enforcement.md`](obsidian-enforcement.md) | How the Obsidian-compatibility contract is **enforced** — automated O1–O12 checks, recommended tooling stack (`markdownlint-obsidian-cli` + `lychee`), three-layer rollout (plugin CI, adopter pre-commit, adopter on-demand), and integration with `automation-spec.md` Section H. Pairs with `obsidian-compatibility.md`. |
| [`obsidian-setup-guide.md`](obsidian-setup-guide.md) | Step-by-step adopter setup for using the plugin's output as an Obsidian vault — vault-shape choice, recommended Settings panels, recommended community plugins, what works out of the box, common gotchas. Pairs with the compatibility and enforcement contracts. |
| [`dataview-snippets.md`](dataview-snippets.md) | Paste-ready Dataview queries (portfolio dashboard, stalled goals, outcome rollups, per-goal artifact tree, recent reviews) for adopters who open their goal-loop project as an Obsidian vault. Requires the Dataview community plugin. |
| [`examples/issue-resolution.md`](examples/issue-resolution.md) | Narrative walkthrough — one-shot issue resolution end-to-end. |
| [`examples/daily-brief.md`](examples/daily-brief.md) | Narrative walkthrough — recurring daily brief end-to-end. |
| [`examples/incident-triage.md`](examples/incident-triage.md) | Narrative walkthrough — compressed-tempo incident triage. |
| [`examples/release-readiness.md`](examples/release-readiness.md) | Narrative walkthrough — checklist-gated release readiness end-to-end. |
| [`examples/continuous-awareness.md`](examples/continuous-awareness.md) | Narrative walkthrough — perpetual non-software awareness loop (regulatory monitoring). |
| [`glossary.md`](glossary.md) | Quick definitions of the terms the plugin uses, lifted from the canonical sources so domain-neutral newcomers do not have to chase cross-references. |
| [`ux-agentic-cowork.md`](ux-agentic-cowork.md) | Deep UX research on agentic-cowork patterns and how they apply to the goal-loop plugin. For the maintainer and for adopters extending the plugin for their own users. |
| [`research-goal-oriented-ai.md`](research-goal-oriented-ai.md) | Deep research synthesis on goal-oriented work with AI and the OODA loop, read from six product perspectives (user, agent, maintainer, compliance, operations, strategy). Surfaces concrete recommendations for the next RALPH wave. |
| [`troubleshooting.md`](troubleshooting.md) | Problem → cause → fix table for the common loop blockers. |
| [`hooks-recipes.md`](hooks-recipes.md) | Opt-in Claude Code hook recipes that surface Goal Loop state. The plugin ships no hooks; these are adopter-owned. |
| [`progress-affordance-recipe.md`](progress-affordance-recipe.md) | Opt-in adopter recipes for surfacing fan-out / async progress during Observe and Act phases — file-system `_progress.md` primitive plus an optional Claude Code heartbeat hook. |
| [`cadence-recipes.md`](cadence-recipes.md) | Scheduler recipes (cron, GitHub Actions, systemd) for recurring `/goal:run`. The plugin schedules nothing. |
| [`death-spirals.md`](death-spirals.md) | Diagnostic catalogue for the three canonical death-spiral shapes the hard-stop caps prevent — Time spiral, Decision spiral, Act spiral. Pairs with `method.md` §"Hard-stop gates". |
| [`specorator-interop.md`](specorator-interop.md) | How the Goal Loop plugin coexists with the parent Specorator workflow — when to use each, sharing rules, lifecycle independence. |
| [`announcement.md`](announcement.md) | v2.1.0 adopter-facing announcement. TL;DR + persona-by-persona adoption story + 60-second try-it-out. |
| [`adoption-tracking.md`](adoption-tracking.md) | Voluntary adopter self-report channel feeding constitution v1.0 criterion 2 (5 adopters with one closure each). Opt-in only; no telemetry. |

### Security & compliance

| File | One-line description |
|---|---|
| [`non-negotiable-guarantees.md`](non-negotiable-guarantees.md) | Distilled hard promises with article and file citations. |
| [`threat-model.md`](threat-model.md) | OWASP-aligned threat-and-mitigation breakdown. |
| [`tool-matrix.md`](tool-matrix.md) | Agent-by-agent tool list for compliance audits. |

## Reading paths

- **Need the whole mental model in one read.** Open `domain-model.md` — every type, every relationship, every transformation in a single page. The map; `method.md` and the per-template files are the territory.
- **Brand new — first 10 minutes.** Run [`/goal:welcome`](../commands/goal/welcome.md) — it walks you through the concept and runs a hello-world iteration with you. Reading-first equivalent: [`getting-started.md`](getting-started.md). Either path gets you to a working loop without reading the rest of the docs.
- **Brand new to the plugin.** Read `method.md`, then `glossary.md` (5 minutes), then pick a pattern in `usage-patterns.md`, then read the example that matches.
- **Need OODA context.** Read `ooda-foundations.md` first, then `method.md`.
- **Want to extend the plugin.** Read `method.md` to lock in the contract, then `customizing.md`. For recurring runs see `cadence-recipes.md`. For hooks that surface state see `hooks-recipes.md`. For surfacing fan-out / async progress during long observe or act phases see `progress-affordance-recipe.md`.
- **Contributing to the plugin baseline.** Read `contributing.md` — fork-vs-overlay decision, per-surface contribution rubric, and the verification checklist. Pair with `improvement-strategy.md` for the maintainer's roadmap rubric and `../templates/agent-template.md` / `../templates/skill-template.md` for the scaffolds.
- **Maintaining the plugin itself.** Read `maintenance.md` — versioning, deprecation windows, schema migrations, adapter parity, security cadence, contribution model, and EOL signalling. Pair with `anti-patterns.md` for the tactical drifts each review pass should resist.
- **Improving the plugin (forward-looking).** Read `improvement-strategy.md` — extension points, multi-tool expansion, domain specialisation, anti-patterns, contribution rubric, roadmap shape. Companion to `maintenance.md`.
- **Operating the plugin (release / amendment cycle).** Read `release-checklist.md` before bumping `version` in `plugin.json` and tagging — top-to-bottom pre-release gate. Read `constitution-v1-criteria.md` when planning the v0.1 → v1.0 graduation — the three criteria and what each one is currently sitting on.
- **Shaping plugin UX.** Read `ux-agentic-cowork.md` — twelve agentic-cowork patterns with verdicts against the current plugin, cross-pattern principles, anti-patterns to avoid, and concrete next-step recommendations. Use when designing a new agent, skill, or command surface.
- **Updating the plugin's intellectual foundations.** Read `research-goal-oriented-ai.md` — literature synthesis from six perspectives with concrete file-targeted recommendations. Use when planning a wave that touches the method's foundations, gate metadata, trace exports, runaway protection, acceptance-criteria templates, or regulator-facing artefacts.
- **Wiring the quality pipeline.** Read `automation-spec.md` — the contract every PR-blocking lint / verify / validate / format / spell-check / security / Obsidian-compliance script must satisfy. Implementation lands in a follow-up PR; the spec is the acceptance contract.
- **Keeping output Obsidian-clean.** Read `obsidian-compatibility.md` for the contract, then `obsidian-enforcement.md` for the automated checks that uphold it.
- **Setting up Obsidian.** Read `obsidian-setup-guide.md`, then `dataview-snippets.md` for queries. Reference `obsidian-compatibility.md` (contract) and `obsidian-enforcement.md` (CI).
- **Adopting the plugin in Codex or Cursor.** Read `tool-adapters.md` and the adapter folders ([`.codex/`](../.codex/), [`.cursor/rules/`](../.cursor/rules/)).
- **Auditing the plugin for adoption in a regulated environment.** Read `non-negotiable-guarantees.md` for the contract level, then `threat-model.md` for the OWASP-aligned threat surface, then `tool-matrix.md` for the per-agent tool audit, then [`../memory/constitution.md`](../memory/constitution.md) for the governing principles every guarantee is read against.
- **Loop stuck or behaving weirdly.** Open `troubleshooting.md`.

## Cross-references

- Worked example artifacts live under [`../examples/`](../examples/).
- Plugin manifest with the locked agent and skill list: [`../.claude-plugin/plugin.json`](../.claude-plugin/plugin.json).
- Templates referenced by every phase agent: [`../templates/`](../templates/).
- Plugin-wide operating rules: [`../AGENTS.md`](../AGENTS.md).
- Governing principles: [`../memory/constitution.md`](../memory/constitution.md).
