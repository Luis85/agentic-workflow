---
title: Goal Loop — Release checklist
folder: plugin-v2/docs
description: Concrete pre-release gate list. Run before bumping the version in plugin.json and tagging. Pairs with maintenance.md (the cadence) and improvement-strategy.md (the direction).
entry_point: false
---

# Goal Loop — Release checklist

> Run this before bumping `version` in [`../.claude-plugin/plugin.json`](../.claude-plugin/plugin.json) and tagging a release. Pairs with [`maintenance.md`](maintenance.md) (which governs *when* a release fires and what kind of bump it is) and [`improvement-strategy.md`](improvement-strategy.md) (which governs *what* a release should contain). This file is the *gate* — a flat, copy-pasteable list a maintainer or release agent can walk top-to-bottom without skipping. Every item is either machine-checkable (a script) or eye-checkable in under a minute. If an item drifts and becomes neither, the item is broken; fix the item rather than work around it.

Items are grouped by section. Sections are independent — you can run them in any order — but the **sign-off section at the bottom is the last gate**, and it must record an approver and a timestamp before the release fires.

## 1. Local gates

- [ ] `cd plugin-v2 && bash scripts/check-all.sh` returns zero non-zero exits.
- [ ] `npm run check:links` from the repo root passes with no broken links inside `plugin-v2/`.
- [ ] `npm run check:frontmatter` from the repo root passes for all files in `plugin-v2/`.
- [ ] `bash plugin-v2/scripts/check-vocabulary.sh` passes.
- [ ] `bash plugin-v2/scripts/check-tool-lists.sh` passes.
- [ ] `bash plugin-v2/scripts/check-obsidian.sh` passes.
- [ ] `bash plugin-v2/scripts/check-frontmatter.sh` passes.
- [ ] Spell-check across `plugin-v2/` returns no unaccepted words; new domain terms have an entry in [`glossary.md`](glossary.md).
- [ ] No working-copy diff against `HEAD` that the maintainer cannot explain in one sentence per file.

## 2. Vocabulary

- [ ] Forbidden-token sweep returns zero hits (covered by `check-vocabulary.sh`; verify the script's output names no token).
- [ ] [`method.md` §"Naming reference"](method.md) lists every agent, skill, command, and artifact present in the current manifest — no orphan name on the roster, no agent/skill missing from the table.
- [ ] No new term introduced in this release without a one-line definition in [`glossary.md`](glossary.md).
- [ ] Every closure outcome in the changelog cites one of `continue`, `close-met`, `close-abandon`, `amend`; every status reference cites one of `draft`, `active`, `paused`, `blocked`, `done`, `cancelled`.
- [ ] Every reversibility reference uses `Y|N`, never `true|false`.

## 3. Schema

- [ ] [`skills/_shared/goal-state.md`](../skills/_shared/goal-state.md) ownership matrix matches every phase-agent procedure — no agent claims to write a field it does not own.
- [ ] Every shipped example under [`../examples/`](../examples/) has a `goal-state.md` whose frontmatter matches the canonical schema (no ghost fields; every required field present).
- [ ] Every shipped template under [`../templates/`](../templates/) that emits frontmatter declares fields consistent with the schema (or, for non-`goal-state.md` artifacts, with the lessons, decision, action, observation, orientation, brief, or amendment templates).
- [ ] If a schema field changed, [`../CHANGELOG.md`](../CHANGELOG.md) entry cites the field, the migration step, and whether the change is backfillable (per [`maintenance.md` §"Schema evolution"](maintenance.md)).
- [ ] If a rename occurred, the alias window is documented in the changelog and the deprecation header is present on the old surface.

## 4. Documentation

- [ ] Every new agent file under [`../agents/`](../agents/) is registered in [`../.claude-plugin/plugin.json`](../.claude-plugin/plugin.json) `capabilities.agents` and listed in [`../AGENTS.md`](../AGENTS.md) §"Subagent roster".
- [ ] Every new skill folder under [`../skills/`](../skills/) is registered in the manifest's `capabilities.skills` and listed in [`../AGENTS.md`](../AGENTS.md) §"Skill roster".
- [ ] Every new command file under [`../commands/goal/`](../commands/goal/) is registered in the manifest's `capabilities.commands` and listed in [`../AGENTS.md`](../AGENTS.md) §"Slash-command roster".
- [ ] Every new template file under [`../templates/`](../templates/) is named in [`../templates/README.md`](../templates/README.md) with a one-line "when to use it".
- [ ] Every new doc file is registered in [`README.md`](README.md) §"Files" with a one-line description and slotted into the right reading path.
- [ ] [`../CHANGELOG.md`](../CHANGELOG.md) `[Unreleased]` has been moved to a dated release header with the right SemVer bump; categories used match the six in [`maintenance.md` §"Changelog"](maintenance.md).
- [ ] [`glossary.md`](glossary.md) has an entry for every new term that did not exist in the previous release.

## 5. Adapters

- [ ] [`../.codex/instructions.md`](../.codex/instructions.md) and [`../.codex/README.md`](../.codex/README.md) cite the current canonical anchors (`AGENTS.md`, `method.md`) and do not re-state substance.
- [ ] [`../.cursor/rules/goal-loop.mdc`](../.cursor/rules/goal-loop.mdc) frontmatter `alwaysApply` is set as intended and the body points at the canonical anchors.
- [ ] No slash-command reference in `.codex/` or `.cursor/` names a `/goal:*` command that does not appear in [`../.claude-plugin/plugin.json`](../.claude-plugin/plugin.json) `capabilities.commands`.
- [ ] No adapter file introduces a rule that contradicts the source of truth (per [`maintenance.md` §"Multi-tool drift"](maintenance.md), drift detected → fix the adapter, never the source).
- [ ] If a new tool adapter shipped this release, it satisfies all seven points of the minimum adapter contract in [`improvement-strategy.md` §"The minimum adapter contract"](improvement-strategy.md#the-minimum-adapter-contract).

## 6. Examples

- [ ] Every shipped template has at least one worked example under [`../examples/`](../examples/) or in [`examples/`](examples/).
- [ ] [`../examples/README.md`](../examples/README.md) reflects the current set of examples — no orphan folder, no orphan listing.
- [ ] The hello-loop example backing `/goal:welcome hello` and `/goal:demo` opens cleanly: the goal-state, observations, orientation, decisions, actions, and review reconstruct via `/goal:trace`.
- [ ] At least one example exercises the consult-only agents (`goal-critic`, `signal-deduper`, `risk-scout`) if those agents shipped or changed in this release.
- [ ] A non-software-domain example is current in the set — domain-neutrality (Article VII) is reinforced by visible non-software examples, not by promises.

## 7. Compatibility

- [ ] [`obsidian-compatibility.md`](obsidian-compatibility.md) contract intact — `aliases:` on every `goal-state.md`, `tags:` namespace adheres to `goal-loop/...`, datetime fields use ISO-8601 with colons in frontmatter and dashes only in filenames.
- [ ] `bash plugin-v2/scripts/check-obsidian.sh` is green.
- [ ] Tables in shipped docs render in Obsidian Reading View — no unescaped pipes inside cells (see [`anti-patterns.md` §"Pipe-in-cell tables"](anti-patterns.md)).
- [ ] Plain-text artifact references in shipped templates and examples have been replaced by Markdown links so Obsidian's graph view binds them as backlinks (see [`anti-patterns.md` §"Plain-text artifact citations"](anti-patterns.md)).
- [ ] [`dataview-snippets.md`](dataview-snippets.md) queries still run against the current schema — every cited frontmatter field exists.

## 8. Security & compliance

- [ ] [`non-negotiable-guarantees.md`](non-negotiable-guarantees.md) cites the current article numbering and the current file paths — no broken references.
- [ ] [`threat-model.md`](threat-model.md) reflects this release's surface — any new agent appears in the mitigation table, any new tool grant appears with rationale.
- [ ] [`tool-matrix.md`](tool-matrix.md) row count matches the agent roster in [`../.claude-plugin/plugin.json`](../.claude-plugin/plugin.json); each row's tool list matches the agent's frontmatter.
- [ ] [`../SECURITY.md`](../SECURITY.md) supported-versions table includes the version about to ship.
- [ ] Per-release agent-surface review (per [`maintenance.md` §"Security review"](maintenance.md)) returned no broadening without a rationale entry under `## Security` in the changelog.
- [ ] If any agent's tool list broadened this release, the broadening carries a `BREAKING:` flag in the changelog and a security rationale.

## 9. Version bump

- [ ] SemVer decision documented in the changelog entry — MAJOR / MINOR / PATCH justified against the criteria in [`maintenance.md` §"Versioning"](maintenance.md).
- [ ] `version` in [`../.claude-plugin/plugin.json`](../.claude-plugin/plugin.json) bumped to the new value in the same PR as the changes.
- [ ] Deprecation policy honoured: any surface deprecated this release ships with a header marker, a replacement, and a removal version (per [`maintenance.md` §"Deprecation"](maintenance.md)); any surface removed this release was first marked Deprecated at least two minor releases ago.
- [ ] If this release is a MAJOR, a migration doc lives at `scripts/migrate-state-v<prev>-to-v<this>.md` (or the changelog entry explicitly states "no schema migration needed").
- [ ] Changelog footer link refs at the bottom of [`../CHANGELOG.md`](../CHANGELOG.md) include the new tag's compare URL and release URL.

---

## Sign-off

When every box above is checked, fill the sign-off block. Mirrors the act-gate pattern in `decisions.md` — approver and timestamp are non-negotiable, notes capture anything the reviewer wants the changelog reader to know.

| Field | Value |
|---|---|
| Release version | `<X.Y.Z>` |
| Approver | `<name or role>` |
| Approved at | `<YYYY-MM-DDTHH:MM:SSZ>` |
| Notes | `<one-paragraph summary; cite the release's principal change, any deferred items, and the next checkpoint>` |

After sign-off: tag the release, push the tag, publish the release notes, and verify the published manifest renders cleanly in a fresh clone (`git clone && jq . plugin-v2/.claude-plugin/plugin.json`).

## See also

- [`maintenance.md`](maintenance.md) — the cadence and version-bump contract this checklist enforces.
- [`improvement-strategy.md`](improvement-strategy.md) — the direction this release fits into.
- [`anti-patterns.md`](anti-patterns.md) — the tactical drifts each section here resists.
- [`automation-spec.md`](automation-spec.md) — the seven-check pipeline most of §1's items will eventually live inside.
- [`../CHANGELOG.md`](../CHANGELOG.md) — where the release's narrative lands.
