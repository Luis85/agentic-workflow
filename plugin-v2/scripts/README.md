---
title: Goal Loop — Scripts
folder: plugin-v2/scripts
description: Baseline implementation of the verify gate described in docs/automation-spec.md. POSIX-shell wrappers around grep/find/jq.
entry_point: true
---

# Goal Loop — Scripts

> Baseline implementation of the verify gate. POSIX-shell wrappers around `grep`, `find`, `awk`, `sed`. See [`../docs/automation-spec.md`](../docs/automation-spec.md) for the full spec.

These scripts are the **plugin-local** verify gate. They are deliberately thin — no Node, no `package.json`, no external installs — so the floor of the gate runs anywhere `bash`, `grep`, and `awk` are available. `jq` is used when available with a `grep`/`awk` fallback. The full eight-category pipeline in [`../docs/automation-spec.md`](../docs/automation-spec.md) is being implemented incrementally; the suite below now covers a substantive portion of categories **A**, **B**, **C**, **D**, **G**, and **H**.

## Scripts

| Script | What it checks | Spec ref | Invoke |
|---|---|---|---|
| [`check-all.sh`](check-all.sh) | Orchestrator. Runs every check below in order; exits non-zero on first failure. Runs **eight** checks (was four). | §"Pipeline structure" | `bash scripts/check-all.sh` |
| [`check-frontmatter.sh`](check-frontmatter.sh) | Every `.md` under `agents/`, `skills/`, `commands/`, `templates/`, `docs/`, `examples/` opens with a YAML frontmatter block. Folder `README.md` carries matching `folder:` plus `entry_point: true`. | A1, A2, A3 | `bash scripts/check-frontmatter.sh` |
| [`check-vocabulary.sh`](check-vocabulary.sh) | No deprecated or never-introduced tokens (`pending_actions`, `act_approval`, `/goal:set`, `closed_at:`, `current_phase: goal`, `reversible: true|false`, `outcome: done|failed|skipped`) outside `docs/`. | B4 | `bash scripts/check-vocabulary.sh` |
| [`check-iso8601.sh`](check-iso8601.sh) | Frontmatter timestamp values (`created_at`, `updated_at`, `started_at`, `ended_at`, `synthesised_at`, `reviewed_at`, `proposed_at`, …) match `YYYY-MM-DD`, `YYYY-MM-DDTHH:MM:SSZ`, `null`, or a `<placeholder>`. Dash-form datetimes, space separators, and bare epochs are rejected. | C5 | `bash scripts/check-iso8601.sh` |
| [`check-tool-lists.sh`](check-tool-lists.sh) | Each `agents/*.md` `tools:` frontmatter line matches the canonical roster (parent of [`../agents/README.md`](../agents/README.md) and [`../docs/tool-matrix.md`](../docs/tool-matrix.md)). | B7 (subset) | `bash scripts/check-tool-lists.sh` |
| [`check-roster.sh`](check-roster.sh) | Cross-checks the agent / skill / command rosters across `.claude-plugin/plugin.json`, `agents/README.md`, `skills/README.md`, `commands/goal/README.md`, `AGENTS.md` (`## Subagent roster` + `## Skill roster`), `README.md` `## Status` inventory counts, and per-command frontmatter ↔ `commands/goal/README.md` `## Commands` table consistency. Every roster MUST be set-equal to disk reality. | B2 | `bash scripts/check-roster.sh` |
| [`check-obsidian.sh`](check-obsidian.sh) | No dash-form datetimes in frontmatter, `tags:` blocks use the `goal-loop/` namespace, no `[[wikilinks]]` in templates. | H subset (O2, O5, O8) | `bash scripts/check-obsidian.sh` |
| [`check-self-application.sh`](check-self-application.sh) | Static subset of the self-application meta-check: `goals/` hygiene, template→example coverage, locked-vocabulary references, constitution-article coverage, semver `plugin.json` version. `INFO`/`WARN` advisory; only `FAIL` exits non-zero. | G1 | `bash scripts/check-self-application.sh` |
| [`check-goal-length.sh`](check-goal-length.sh) | Body-length cap (3500 chars, frontmatter excluded) on every goal artifact — `templates/goal-state-template.md`, `templates/session-goal-template.md`, `examples/**/goal-state.md`, `examples/session-goal-example.md`, adopter live `goals/**/goal-state.md`, and `session-goals/*.md`. CRLF-safe; treats malformed frontmatter (open `---` with no close) as FAIL. | G2 | `bash scripts/check-goal-length.sh` |
| [`fix.sh`](fix.sh) | Auto-fix harness. Strips trailing whitespace; ensures final newline on every `.md`. Deterministic only. | D4, D5 | `bash scripts/fix.sh` |

## What is not yet covered

[`../docs/automation-spec.md`](../docs/automation-spec.md) lists eight check categories (A–H) totalling ~40 check ids. The suite above implements a substantive portion of **A**, **B**, **C**, **D**, **G**, and **H**; the remaining check ids stay deferred to the follow-up PR called out at the top of `automation-spec.md`. Specifically:

- **Category A — Lint.** A1, A2, A3 (frontmatter presence + folder/entry-point shape) are in `check-frontmatter.sh`. A4–A9 (trigger phrases, heading order, link convention, emoji baseline, line length, indent discipline) remain `[spec]`.
- **Category B — Verification.** B2 (`check-roster.sh`), B4 (`check-vocabulary.sh`), B7 subset (`check-tool-lists.sh`) implemented. B1, B3, B5, B6, B8 remain `[spec]`.
- **Category C — Validation.** C5 (`check-iso8601.sh`) implemented. C1–C4 remain `[spec]`.
- **Category D — Formatting.** D4 and D5 implemented in `fix.sh`. D1–D3 remain `[spec]`.
- **Category E — Spell-check.** Delegated to the parent repository's `typos` run, configured by [`../_typos.toml`](../_typos.toml).
- **Category F — Security.** F1–F3 remain `[spec]`.
- **Category G — Self-application.** G1 implemented as a static meta-check (`check-self-application.sh`); G2 implemented as the 3500-char body-length cap (`check-goal-length.sh`).
- **Category H — Obsidian compliance.** H1 (O2, O5, O8 subset) in `check-obsidian.sh`. Remaining H2–H8 remain `[spec]`.
- **B3 (cross-references)** — also delegated to the parent repository's `npm run check:links`.
- **A1 (full schema)** — also delegated to the parent repository's `npm run check:frontmatter`.

Run the full parent-repo gate from the repository root with `npm run verify`. Run this folder's plugin-local floor with `bash scripts/check-all.sh`.

## CI

The same eight checks orchestrated by `check-all.sh` run identically in CI via the workflow at [`../../.github/workflows/plugin-v2-quality.yml`](../../.github/workflows/plugin-v2-quality.yml). The workflow triggers on every pull request and `main` push that touches `plugin-v2/**` (or the workflow file itself), and is PR-blocking — a red `plugin-v2 quality` check stops the merge. Adopters who copy `plugin-v2/` into their own repository should also copy the workflow file, adjusting the path filters to match the destination path of the plugin tree.
