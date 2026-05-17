---
title: Goal Loop — Changelog
folder: plugin-v2
description: Versioned history of the goal-loop plugin. Follows Keep a Changelog 1.1.0 + Semantic Versioning 2.0.0 per docs/maintenance.md.
entry_point: false
---

# Changelog

All notable changes to the `goal-loop` plugin are recorded here.

The format follows [Keep a Changelog 1.1.0](https://keepachangelog.com/en/1.1.0/) and the plugin adheres to [Semantic Versioning 2.0.0](https://semver.org/spec/v2.0.0.html). See [`docs/maintenance.md`](docs/maintenance.md) for the contract that governs version bumps, category use, and schema-delta annotations.

## [Unreleased]

_No changes yet — open an entry under the appropriate category when work begins._

## [2.2.0] — 2026-05-17

Additive release. Lands the new `check-goal-length.sh` quality gate (G2 in the automation spec) and threads the body-length cap through the authoring surfaces. No state-file schema change; no breaking change.

### Added

- **Quality gate — body-length cap.** [`scripts/check-goal-length.sh`](scripts/check-goal-length.sh) enforces a 3500-character cap on the body (everything after the closing `---` of the frontmatter) of every goal artifact — `templates/goal-state-template.md`, `templates/session-goal-template.md`, `examples/**/goal-state.md`, `examples/session-goal-example.md`, adopter live `goals/**/goal-state.md`, and `session-goals/*.md`. CRLF-safe; malformed frontmatter is treated as FAIL. Wired into [`scripts/check-all.sh`](scripts/check-all.sh). Documented at [`skills/_shared/goal-state.md`](skills/_shared/goal-state.md) §"Body-length cap", [`docs/method.md`](docs/method.md) §"Quality gates", [`docs/automation-spec.md`](docs/automation-spec.md) §G2.
- **Write-time enforcement.** [`skills/set-goal/SKILL.md`](skills/set-goal/SKILL.md) Step 4 and [`skills/create-goal/SKILL.md`](skills/create-goal/SKILL.md) Step 6 count body characters after writing and refuse to advance past the goal gate when the cap is exceeded.
- **Fan-in index artifacts.** Six worked `_index.md` files added across `examples/{continuous-awareness,incident-triage,policy-review,release-readiness}/` for the canonical N ≥ 2 fan-in pattern (`observations/<iso>--_index.md`, `actions/iter-<n>/_index.md`).

### Changed

- **Worked examples trimmed.** Four oversized example `goal-state.md` files (continuous-awareness, incident-triage, policy-review, release-readiness) tightened to fit under the cap without losing illustrative value. `templates/session-goal-template.md` trimmed by ~250 chars to make room for the cap notice.

## [2.1.0] — 2026-05-16

Additive release. Broadens the consult surface, ships a first-run welcome flow, and rounds out the docs set. No state-file schema change; no breaking change. Adopters on `v2.0.0` may upgrade without action.

### Added

- **Agents (consult-only).** Three advice-bearing roles that never own phase artifacts: [`agents/goal-critic.md`](agents/goal-critic.md) (adversarial review of a drafted `goal-state.md` at the goal gate), [`agents/signal-deduper.md`](agents/signal-deduper.md) (merges duplicates when N ≥ 2 observers fan out), [`agents/risk-scout.md`](agents/risk-scout.md) (surfaces unstated risks pre-Act).
- **Skills (helpers).** [`skills/acceptance-criteria-helper/SKILL.md`](skills/acceptance-criteria-helper/SKILL.md) walks the user through writing or sharpening a falsifiable acceptance criterion. [`skills/trace-loop/SKILL.md`](skills/trace-loop/SKILL.md) reconstructs the full reasoning trail for one iteration, read-only.
- **Skill + command (welcome).** [`skills/welcome/SKILL.md`](skills/welcome/SKILL.md) and [`commands/goal/welcome.md`](commands/goal/welcome.md) ship a first-run flow with three modes — `tour`, `hello`, `docs`.
- **Commands.** [`commands/goal/amend.md`](commands/goal/amend.md) provides a dedicated amend entry that re-runs the goal gate; [`commands/goal/trace.md`](commands/goal/trace.md) exposes the trace-loop skill as a slash command.
- **Templates.** [`templates/constitution-amendment-template.md`](templates/constitution-amendment-template.md) (structured amendment proposals), [`templates/goal-archive-template.md`](templates/goal-archive-template.md) (closure snapshot), [`templates/lessons-template.md`](templates/lessons-template.md) (per-goal lessons capture).
- **Docs.** [`docs/glossary.md`](docs/glossary.md) (5-minute orientation for domain-neutral readers), [`docs/troubleshooting.md`](docs/troubleshooting.md) (problem → cause → fix lookup), [`docs/hooks-recipes.md`](docs/hooks-recipes.md) (opt-in Claude Code hooks that surface loop state), [`docs/cadence-recipes.md`](docs/cadence-recipes.md) (cron / GitHub Actions / systemd recipes for recurring runs).
- **Docs (strategy + onboarding).** [`docs/maintenance.md`](docs/maintenance.md) (versioning, deprecation, schema evolution, multi-tool drift, security review, cadence, contribution, LTS), [`docs/improvement-strategy.md`](docs/improvement-strategy.md) (forward-looking direction; extension points, anti-patterns, roadmap shape), [`docs/automation-spec.md`](docs/automation-spec.md) (acceptance contract for the quality pipeline), [`docs/ux-agentic-cowork.md`](docs/ux-agentic-cowork.md) (UX rationale for the human-gate surface), [`docs/getting-started.md`](docs/getting-started.md) (reading-along version of `/goal:welcome hello`).
- **Worked examples.** Policy-consultation example demonstrating the loop on a non-software domain; hello-loop seed example backing `/goal:welcome hello`.
- **Manifest.** Top-level `bugs` field pointing at the issues tracker and security-advisory channel for downstream tooling that reads `plugin.json`.

### Changed

_No behaviour changes to existing surfaces in this release._

### Deprecated

_None._

### Removed

_None._

### Fixed

_None._

### Security

- **Bug + security disclosure surface.** New [`SECURITY.md`](SECURITY.md) documents the threat model summary, supported-versions table, and the GitHub Security Advisory disclosure channel. Aligned with RFC 9116 conventions per [`docs/maintenance.md` §Security review](docs/maintenance.md#security-review).
- **Tool-list audit.** Per-release agent-surface review (per maintenance contract) confirms no broadenings vs. the `v2.0.0` baseline. The three new consult-only agents (`goal-critic`, `signal-deduper`, `risk-scout`) ship with tool lists narrower than the phase agents that consult them.

## [2.0.0] — 2026-05-16 (baseline)

Initial public baseline for the `goal-loop` plugin. The plugin unifies goal-oriented orchestration with the Boyd OODA loop in a domain-agnostic, parallel-capable, human-gated baseline. See [`docs/method.md`](docs/method.md) for the authoritative method definition.

### Added

- **Constitution.** Ten governing articles at [`memory/constitution.md`](memory/constitution.md): Goal Primacy, Phase Isolation, Human Gates, Evidence-Based Orientation, Reversibility Bias, Loop Discipline, Domain Neutrality, Transparency, Escalate-Don't-Invent, Closure Honesty.
- **Agents (6).** Orchestrator + five phase specialists: [`agents/goal-orchestrator.md`](agents/goal-orchestrator.md), [`agents/observer.md`](agents/observer.md), [`agents/orienter.md`](agents/orienter.md), [`agents/decider.md`](agents/decider.md), [`agents/actor.md`](agents/actor.md), [`agents/loop-reviewer.md`](agents/loop-reviewer.md).
- **Skills (7).** Conductor + per-phase how-tos: [`skills/goal-loop`](skills/goal-loop), [`skills/set-goal`](skills/set-goal), [`skills/observe`](skills/observe), [`skills/orient`](skills/orient), [`skills/decide`](skills/decide), [`skills/act`](skills/act), [`skills/review-loop`](skills/review-loop). Shared rules under [`skills/_shared/`](skills/_shared/).
- **Commands (10).** `/goal:start`, `/goal:observe`, `/goal:orient`, `/goal:decide`, `/goal:act`, `/goal:review`, `/goal:run`, `/goal:status`, `/goal:close`, `/goal:brief` — registered through [`commands/goal/`](commands/goal/).
- **Templates.** Per-artifact framework-agnostic Markdown under [`templates/`](templates/): goal-state, observation, orientation, decision, action-log, action-spec, review, brief.
- **Docs.** [`docs/method.md`](docs/method.md), [`docs/usage-patterns.md`](docs/usage-patterns.md), [`docs/goal-orientation.md`](docs/goal-orientation.md), [`docs/customizing.md`](docs/customizing.md), [`docs/tool-adapters.md`](docs/tool-adapters.md), [`docs/ooda-foundations.md`](docs/ooda-foundations.md).
- **Adapters.** Codex (`.codex/`) and Cursor (`.cursor/rules/goal-loop.mdc`) entry points, per the tool-adapter contract.
- **Manifest.** [`.claude-plugin/plugin.json`](.claude-plugin/plugin.json) registering agents, skills, and commands for Claude Code.

[Unreleased]: https://github.com/Luis85/agentic-workflow/compare/plugin-v2-2.1.0...HEAD
[2.1.0]: https://github.com/Luis85/agentic-workflow/releases/tag/plugin-v2-2.1.0
[2.0.0]: https://github.com/Luis85/agentic-workflow/releases/tag/plugin-v2-2.0.0

---

This changelog follows [Keep a Changelog 1.1.0](https://keepachangelog.com/en/1.1.0/). The plugin uses [Semantic Versioning 2.0.0](https://semver.org/spec/v2.0.0.html).
