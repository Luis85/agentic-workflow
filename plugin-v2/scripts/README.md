---
title: Goal Loop — Scripts
folder: plugin-v2/scripts
description: Baseline implementation of the verify gate described in docs/automation-spec.md. POSIX-shell wrappers around grep/find/jq.
entry_point: true
---

# Goal Loop — Scripts

> Baseline implementation of the verify gate. POSIX-shell wrappers around `grep`, `find`, `awk`, `sed`. See [`../docs/automation-spec.md`](../docs/automation-spec.md) for the full spec.

These scripts are the **plugin-local** verify gate. They are deliberately thin — no Node, no `package.json`, no external installs — so the floor of the gate runs anywhere `bash`, `grep`, and `awk` are available. The full eight-category pipeline in [`../docs/automation-spec.md`](../docs/automation-spec.md) lands in a follow-up PR; this baseline covers the structurally cheap checks today.

## Scripts

| Script | What it checks | Spec ref | Invoke |
|---|---|---|---|
| [`check-all.sh`](check-all.sh) | Orchestrator. Runs every check below in order; exits non-zero on first failure. | §"Pipeline structure" | `bash scripts/check-all.sh` |
| [`check-frontmatter.sh`](check-frontmatter.sh) | Every `.md` under `agents/`, `skills/`, `commands/`, `templates/`, `docs/`, `examples/` opens with a YAML frontmatter block. Folder `README.md` carries matching `folder:` plus `entry_point: true`. | A1, A2, A3 | `bash scripts/check-frontmatter.sh` |
| [`check-vocabulary.sh`](check-vocabulary.sh) | No deprecated or never-introduced tokens (`pending_actions`, `act_approval`, `/goal:set`, `closed_at:`, `current_phase: goal`, `reversible: true|false`, `outcome: done|failed|skipped`) outside `docs/`. | B4 | `bash scripts/check-vocabulary.sh` |
| [`check-tool-lists.sh`](check-tool-lists.sh) | Each `agents/*.md` `tools:` frontmatter line matches the canonical roster (parent of [`../agents/README.md`](../agents/README.md) and [`../docs/tool-matrix.md`](../docs/tool-matrix.md)). | B7 (subset) | `bash scripts/check-tool-lists.sh` |
| [`check-obsidian.sh`](check-obsidian.sh) | No dash-form datetimes in frontmatter, `tags:` blocks use the `goal-loop/` namespace, no `[[wikilinks]]` in templates. | H subset (O2, O5, O8) | `bash scripts/check-obsidian.sh` |
| [`fix.sh`](fix.sh) | Auto-fix harness. Strips trailing whitespace; ensures final newline on every `.md`. Deterministic only. | D4, D5 | `bash scripts/fix.sh` |

## What is not yet covered

This is a **baseline**. [`../docs/automation-spec.md`](../docs/automation-spec.md) lists eight check categories (A–H) totalling ~40 check ids; this baseline implements a substantive subset and delegates the rest:

- **Categories A (lint), C (validate), D (format), F (security), G (self-application), and most of H (Obsidian)** — deferred to the implementation PR called out by `automation-spec.md`.
- **B3 (cross-references)** — delegated to the parent repository's `npm run check:links`.
- **A1 (frontmatter shape, full schema)** — delegated to the parent repository's `npm run check:frontmatter`. This folder's `check-frontmatter.sh` is a presence-and-shape sanity floor only.
- **E1 (spell-check)** — delegated to the parent repository's `typos` run, configured by [`../_typos.toml`](../_typos.toml).

Run the full parent-repo gate from the repository root with `npm run verify`. Run this folder's plugin-local floor with `bash scripts/check-all.sh`.
