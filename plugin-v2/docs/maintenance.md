---
title: Goal Loop — Maintenance Guide
folder: plugin-v2/docs
description: How to maintain the goal-loop plugin over time — versioning, deprecation, schema evolution, multi-tool drift, security review cadence, and contribution patterns.
entry_point: false
---

# Goal Loop — Maintenance Guide

> Companion to [`method.md`](method.md) (the *what*) and [`customizing.md`](customizing.md) (how *adopters* extend). This doc is for the plugin **maintainer** — the contracts behind keeping the baseline healthy as the surface evolves.

The plugin ships as a copy-and-paste baseline. Adopters fork it. That means every change you make is a change every downstream fork has to absorb. Maintain on that assumption.

## Versioning

The plugin follows Semantic Versioning 2.0.0. `version` in [`.claude-plugin/plugin.json`](../.claude-plugin/plugin.json) is the single source of truth — bump it in the same PR as the change.

### Semantic versioning rules for the plugin

- **MAJOR** — any backward-incompatible change to the plugin's public surface (defined below). Forces every adopter to re-read the migration notes.
- **MINOR** — additive change: new agent, new skill, new command, new template, new optional state-file field. Does not require adopter action.
- **PATCH** — wording fixes, doc rewordings, prompt tightening that preserves trigger phrases, internal refactors with identical externally observable behaviour.

The plugin's **public surface** is the contract adopters depend on:

1. The names, paths, and capability lists in `.claude-plugin/plugin.json`.
2. The `goal-state.md` frontmatter schema and body section names (see [`skills/_shared/goal-state.md`](../skills/_shared/goal-state.md)).
3. The `/goal:*` slash-command set, their argument hints, and their behaviour.
4. The agent roster and each agent's *intended* scope (tool list narrowings are not breaking; tool list broadenings are — see Article II of [`memory/constitution.md`](../memory/constitution.md)).
5. The skill trigger phrases — the natural-language hooks that auto-invoke a skill.
6. The constitution's articles. Wording inside an article is patch-level only when meaning is preserved.
7. The locked vocabulary block in `method.md` ("Naming reference").

### What counts as a breaking change

Bump MAJOR for any of:

- Removing or renaming a required `goal-state.md` frontmatter field, or changing its allowed values to a narrower set.
- Removing or renaming a body section in `goal-state.md`.
- Removing or renaming an agent (`observer`, `orienter`, etc.).
- Narrowing an agent's *responsibility* such that an adopter's downstream consult-agent relationship breaks. Narrowing only its tool list is **not** breaking.
- Removing or renaming a slash command, or changing its argument hint in a way that breaks the existing invocation string.
- Moving a skill's trigger phrase such that an existing chat invocation ("set up a goal loop") no longer dispatches the skill.
- Removing or renaming a template that the skills reference by path.
- Constitutional amendments that touch Articles I (Goal Primacy), II (Phase Isolation), III (Human Gates), VIII (Transparency), or X (Closure Honesty) — these are load-bearing per the amendment template's `## Version bump` rule.
- Manifest schema changes that require the host tool to re-parse `plugin.json`.

Wording amendments to Articles IV–VII and IX warrant at minimum a MINOR bump because adopters audit their fork against the constitution.

## Changelog

Follow Keep a Changelog 1.1.0. The plugin's `CHANGELOG.md` lives at the plugin root, one entry per release, latest version first, with the SemVer link.

### Format

- One `## [X.Y.Z] - YYYY-MM-DD` header per release.
- An `## [Unreleased]` block at the top while a release is in flight.
- Each entry is grouped by the standard categories below. Empty groups are omitted.
- Reference IDs (`AMEND-NNNN` for constitution amendments, agent / skill / command paths for surface changes) sit in the bullet text.

### Categories

Use exactly these six categories, in this order. They are the Keep a Changelog set; do not invent variants.

- **Added** — new agents, skills, commands, templates, optional frontmatter fields, docs.
- **Changed** — behaviour changes to existing surfaces (prompt edits that change output shape, skill procedure changes, template restructures).
- **Deprecated** — surfaces still present but on a deprecation clock. Each bullet names the replacement and the planned removal version.
- **Removed** — surfaces gone in this release. Reference the version that first marked them `Deprecated`.
- **Fixed** — bug fixes in agent procedures, broken links, schema drift between template and shared contract.
- **Security** — agentic-security findings closed, tool-list tightenings, gate hardenings.

### What an agentic plugin's changelog needs that a library's doesn't

- **State-file schema deltas** — every `Changed` or `Added` row touching `goal-state.md` cites the field, the migration step, and whether the change is backfillable.
- **Prompt-behaviour notes** — if an agent's wording change can produce a different *kind* of output, say so. Adopters compare against existing artifacts.
- **Trigger-phrase changes** — every skill trigger edit gets a one-line `Changed` entry naming both the old and new phrase. Adopters' bookmarked chat patterns depend on it.
- **Constitution links** — every entry tied to an amendment links the amendment file (`memory/amendments/<date>-<slug>.md`).
- **Tool-list deltas** — narrowings are noted but not breaking; broadenings are flagged as `BREAKING:` and required to ship with a security rationale.

## Deprecation

Deprecation is a contract, not a label. Mark, hold, then remove.

- **Mark.** Add `> **Deprecated since vX.Y.0.** Replaced by `<replacement>`. Removed in vX+1.0.0.` at the top of the agent / skill / command / template file. Log under `Deprecated` in the changelog. Bump the next release MINOR.
- **Hold.** Keep the deprecated surface fully functional for **at least two minor releases** before removal. If an adopter on `vX.0.0` upgrades to `vX+1.0.0`, they should see the deprecation warning before the surface disappears.
- **Signal.** The conductor skill (`goal-loop`) prints the active deprecations on its first response of an iteration. The `/goal:status` command surfaces deprecated artifacts referenced by the active goal.
- **Remove.** Drop the file. Update the manifest capability list. Update the changelog `Removed` group, citing the version that first marked it.

A surface in `Deprecated` state never loses functionality silently. If a bug surfaces during the hold window, fix it — adopters mid-migration depend on the deprecated path working.

## Schema evolution

`goal-state.md` is the only schema that crosses the plugin-adopter boundary at runtime. Treat it like a database migration, not a doc edit.

- **Additive (MINOR).** Add a new *optional* frontmatter field with a documented default. Adopters with live goals continue to read and write without action. Update [`skills/_shared/goal-state.md`](../skills/_shared/goal-state.md) and `templates/goal-state-template.md` together.
- **Subtractive (MAJOR).** Remove a required field, narrow an enum, rename a body section. Ship a migration script under `scripts/migrate-state-vX-to-vY.md` describing the diff and the manual steps. The script is markdown, not code — adopters apply it by hand or wire it into their own tooling.
- **Renames.** Always two-step: introduce the new name in version N (additive, both names accepted), remove the old name in version N+2 minimum. Document the alias window in the changelog.
- **Versioning the schema itself.** Add a `schema_version` frontmatter field at the next MAJOR. Until then, `plugin.json` `version` is the implicit schema version.

An adopter with a live goal mid-migration follows three steps: run `/goal:status` to capture the current state, apply the migration doc to their `goal-state.md` files, then run `/goal:trace` on the active iteration to confirm the trail still reconstructs. If `trace` fails to reconstruct, the migration is wrong — fix it, don't paper over.

## Multi-tool drift

The plugin serves Claude Code, Codex, and Cursor through thin adapters (see [`tool-adapters.md`](tool-adapters.md)). The drift risk is real because each tool has a different load order.

- **Source of truth is `AGENTS.md` plus `docs/method.md`.** Every adapter file is a pointer; substance never lives in the adapter.
- **Manifest is the binding contract for Claude Code.** When `plugin.json` changes, every adapter README cross-checks that the capability lists match what the adapter advertises.
- **Adapter parity check is per release.** Before tagging, the maintainer reads `.codex/instructions.md`, `.codex/README.md`, and `.cursor/rules/goal-loop.mdc` and confirms they still point at the right anchors. Drift detected → fix the adapter, never the source.
- **Workflows are not substance.** A new Codex workflow under `.codex/workflows/` is acceptable adapter mechanics; a *rule* that contradicts `method.md` is not. If the adapter would need a rule the source of truth lacks, the rule belongs in the source.
- **Cursor frontmatter.** The `.mdc` file's `alwaysApply` flag is the only mechanic Cursor has — confirm it on every release.

## Security review

The plugin's security surface is agentic: tool lists, gate policies, and the constitution. Run two reviews on different cadences.

- **Per-release agent-surface review.** Before tagging any release, audit every agent file for `Tools:` drift against the AGENTS.md roster. Any broadening is blocked until the changelog carries a rationale entry under `Security`.
- **Quarterly agentic security review.** Run an OWASP-aligned pass on the loop: confirm the act gate's irreversibility rule still holds, confirm no skill bypasses `AskUserQuestion` at human gates, confirm the orchestrator still owns `goal-state.md` writes exclusively. Reference: OWASP Top 10 for LLM Applications (2025); the plugin's threat model treats every phase agent as an untrusted subprocess.
- **Annual constitution audit.** Re-read the constitution end to end. Any article that has accumulated more than two amendments in the year is a candidate for a clarifying rewrite.
- **Trigger-on-incident.** Any reported case of an agent inventing state, bypassing a gate, or writing outside its scope triggers an out-of-band review and an amendment proposal if the constitution did not cover it.

The reviewer is the maintainer or a delegated reviewer named in `CODEOWNERS` (if present). Findings land in `quality/security-<YYYY-MM-DD>.md` in the consuming repo, not in the plugin folder.

## Maintenance cadence

Pick activities by tempo. Resist the urge to do everything every week.

### Weekly (10 minutes)

- Triage open issues. Tag with `bug`, `enhancement`, `amendment`, `adapter-drift`, `docs`.
- Skim `CHANGELOG.md [Unreleased]` for stale entries.
- Confirm no PRs sit beyond the branch-per-concern rule.

### Monthly (1 hour)

- Run `/goal:trace` against a synthetic goal in the plugin's own examples to confirm the loop still reconstructs end-to-end.
- Audit one agent file against its constitution articles.
- Review at least one example in [`docs/examples/`](examples/) for accuracy.
- Cut a PATCH release if any wording fixes have accumulated.

### Quarterly (half day)

- Run the agentic security review (above).
- Rotate one worked example to a fresh domain — examples drift toward the maintainer's home turf; quarterly rotation keeps the domain-neutrality promise of Article VII honest.
- Review the docs set against `plugin.json`: every capability listed in the manifest has at least one doc that names it.
- Decide on any deprecations whose hold window has elapsed; schedule their removal in the next MAJOR.
- Cut a MINOR release if accumulated additive changes warrant.

### Annually (one day)

- Constitution audit (above).
- Review the maintenance guide itself; bump versions in this doc if cadences proved wrong.
- Publish a "year in review" entry in the changelog summarising the year's amendments and the upcoming MAJOR's removals.

## Automated quality pipeline

Once implemented, every PR touching `plugin-v2/**` is gated by the eight check categories specified in [`automation-spec.md`](automation-spec.md) — lint (A), verification (B), validation (C), formatting (D), spell-check (E), security (F), the release-time self-application meta-check (G — including the G2 body-length cap), and Obsidian compliance (H). The spec is the **acceptance contract** for the follow-up implementation PR: scripts under `plugin-v2/scripts/`, a CI workflow at `.github/workflows/plugin-v2-quality.yml`, an opt-in pre-commit hook, and the G1 self-application loop against each release goal. Until the scripts land, the maintainer runs the checks manually using the spec's check ids; once they land, this section becomes the index into them.

## Contribution

External contributions are welcome but the surface is opinionated. Set expectations up front in `CONTRIBUTING.md` if you ship one.

- **New observe source types, decision dimensions, gate policies, domain consult-agents, and template variants** are all *adopter-side* extensions per [`customizing.md`](customizing.md). They live in the adopter's project, not the plugin. Reject PRs that bake domain logic into the baseline.
- **New phase agents, new state-file fields, new slash commands, new core skills** are method changes. They require a constitution amendment proposal first (see [`templates/constitution-amendment-template.md`](../templates/constitution-amendment-template.md)) and acceptance before the PR lands.
- **Doc improvements, glossary additions, example rotations, troubleshooting entries** are welcome and review-light. Use Conventional Commits (`docs:`, `fix:`, `feat:` per the 1.0.0 spec).
- **Adapter parity fixes** — when a downstream tool's adapter has gone stale, fix the adapter, never the source.
- **PR checklist:** SemVer bump declared, changelog entry under the right category, constitution amendment cited if required, adapter parity confirmed, one concern per PR.

Reviews are author-owned: the contributor responds to feedback in the same PR; the maintainer never silently rewrites a contributor's work.

## LTS and end-of-life

The plugin is not abandoned silently. Three lifecycle states beyond "active":

- **LTS.** A MAJOR may be designated long-term-support at release. LTS means: security fixes only, no new features, hold the line for the documented period (default: 12 months from the next MAJOR's release). State the LTS window in `CHANGELOG.md` under the LTS release's entry.
- **Maintenance mode.** Activity drops below quarterly cadence. Announce by updating the README's `## Status` block, opening an issue titled `MAINTENANCE MODE: <reason>`, and tagging the next release `vX.Y.Z-maintenance`. Adopters can keep using the baseline and forks; the maintainer accepts security fixes only.
- **End of life.** Sunset announced one MAJOR in advance. The final release ships a `DEPRECATED.md` at the plugin root naming any successor (fork, replacement plugin, or "use it as-is, no more updates"). Archive the GitHub repo. Do not delete it — adopter forks may still reference issues.

Signal each transition in three places minimum: the README `## Status`, the changelog, and the latest release notes. Adopters discover lifecycle changes through whichever channel they read; redundancy is the point.

## Open questions

The maintainer should resolve these before the next MAJOR.

- **Schema versioning timing.** Should `schema_version` land as an additive MINOR with a default of `1`, or wait for the next MAJOR? Earlier introduction makes future migrations cheaper but spends a field on something with no current consumer.
- **Adapter manifest.** Codex and Cursor have no native manifest. Is a `plugin-v2/adapters/manifest.md` worth introducing to make adapter parity machine-checkable? The drift policy currently relies on the maintainer's eyes.
- **Telemetry beyond `/goal:trace`.** `/goal:trace` reconstructs one iteration. A cross-iteration metrics surface (loops per goal, time-to-first-act, gate-rejection rate, amendment frequency) would inform retros — but it pulls the plugin toward stateful tooling. Decision deferred to the v2.x retrospective.
- **Hold-window length.** Two minor releases is the current floor. For adopters on annual upgrade cadences that may be too short. Consider extending to "two minors or six months, whichever is longer".
- **Constitution amendment numbering.** Amendments are currently dated and slugged; introducing `AMEND-NNNN` IDs would make traceability tighter but adds bookkeeping the constitution does not currently require.
- **External-contributor amendments.** Should non-maintainers be allowed to author constitution amendments, or only propose them via issue? The amendment template assumes a named human approver; the contribution model has not committed either way.

## References

- Tom Preston-Werner, *Semantic Versioning 2.0.0* (semver.org). MAJOR / MINOR / PATCH definitions.
- Olivier Lacan, *Keep a Changelog 1.1.0*. Six-category structure and human-readable principles.
- *Conventional Commits 1.0.0*. `feat` → MINOR, `fix` → PATCH, `BREAKING CHANGE` → MAJOR mapping.
- OWASP Foundation, *Top 10 for LLM Applications* (2025). Threat model anchor for the agentic security review.
- John Boyd, *Patterns of Conflict* (briefings, 1986). Origin of the OODA loop the plugin instantiates — relevant when auditing whether amendments respect tempo.
- RFC 9116, *A File Format to Aid in Security Vulnerability Disclosure* (`security.txt`). Optional but recommended for the consuming repo's security review surface.
- RFC 8594, *The Sunset HTTP Header Field*. Conceptual reference for the end-of-life signalling pattern.
