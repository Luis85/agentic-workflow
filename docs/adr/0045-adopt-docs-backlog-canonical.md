---
id: ADR-0045
title: Adopt docs/backlog/ as the canonical issue and pull-request mirror
status: accepted
date: 2026-05-10
deciders:
  - Luis Mendez
consulted: []
informed: []
supersedes: [ADR-0031]
superseded-by: []
tags: [workflow, backlog, github, sync, obsidian]
---

# ADR-0045 — Adopt docs/backlog/ as the canonical issue and pull-request mirror

## Status

Accepted. Supersedes ADR-0031.

## Context

ADR-0031 introduced `issues/` at the repository root as the canonical local mirror of feature issue tracking. In parallel, a separate `sync-github-archive` script wrote raw issue and pull-request snapshots into `docs/issues/` and `docs/pull-requests/`. The split:

- forced two systems to track the same identity (`issues/<n>-<slug>.md` vs `docs/issues/<n>.md`),
- left no canonical home for pull requests as roadmap-relevant records,
- offered no Obsidian-friendly browsing surface,
- had no shared schema for content classification (PRD, task, requirement, bug, deliverable).

## Decision

Adopt `docs/backlog/` as the single canonical local home for every GitHub issue and pull request, with a shared frontmatter schema, a single sync script (`sync:backlog`), and full Obsidian compatibility.

### §1 Folder layout

```
docs/backlog/
  README.md                       # entry point
  <number>-<slug>.md              # one file per GitHub issue OR PR
  0000-<slug>.md                  # pre-GitHub placeholder
```

Slug locked at first sync; filename never renames on title change. One-time exception: `0000-<slug>.md` → `<real-number>-<slug>.md` after `gh issue create`.

### §2 Frontmatter schema

`scripts/lib/backlog-frontmatter.ts` defines the canonical shape. Field ownership:

- **Sync-owned:** number, kind, title, state, state_reason, url, author, labels, milestone, assignees, timestamps, counts, PR-only fields, plus `tags` and `aliases` (regenerated deterministically).
- **Type:** sync-owned unless `type_locked: true`.
- **Specorator-owned:** feature_slug, stage, roadmap_status. Sync writes on create only; never overwrites.

### §3 Type inference

`scripts/lib/backlog-type-inference.ts` walks `tools/backlog-config.yml` `type_priority` against GitHub labels (case-insensitive, with aliases) and falls back to `kind` when no content type matches.

### §4 Tag generation

`scripts/lib/backlog-tags.ts` generates Obsidian-flavored nested tags deterministically from labels + kind + type + roadmap_status + milestone. User edits to `tags:` are overwritten on every sync.

### §5 Body rewriting

`scripts/lib/backlog-body-rewrite.ts` converts `#N` and `https://github.com/.../issues/N` (and `/pull/N`) into `[[N-<slug>]]` wikilinks when the target backlog file exists. Code blocks are skipped. The `Source: <url>` line is preserved at the top.

### §6 Migration

`scripts/migrate-backlog.ts` is a one-shot transform from the three legacy frontmatter shapes (archive issue, archive PR, ADR-0031 roadmap mirror) into the canonical shape. The script is removed after the migration PR merges.

### §7 CI

`.github/workflows/sync-backlog.yml` (renamed from `sync-github-archive.yml`) runs `npm run sync:backlog` daily on the `automation/backlog-sync` branch and opens an auto-merging PR.

Full-CI workflows (verify, markdownlint, typos, codeql, scorecard, gitleaks) `paths-ignore` `docs/backlog/**` so generated content does not burn CI minutes; schema validation happens inside the sync workflow via `check:backlog`.

### §8 Drift check

`npm run check:backlog` validates frontmatter and warns on linkage drift (warn-only; not in `npm run verify`).

## Considered options

### Option A — Keep ADR-0031 layout and add archive folders alongside (rejected)

Perpetuates the split and keeps two scripts duplicating identity tracking.

### Option B — Single canonical folder with merged sync (chosen)

One folder, one script, one schema. Obsidian compatibility built in.

### Option C — Two-way sync (rejected)

Out of scope: complexity not justified. Local edits to roadmap fields stay local; everything else is pull-only.

### Option D — Database-backed mirror (rejected)

Conflicts with the file-first principle and forfeits Obsidian browsing.

## Consequences

### Positive

- Single canonical location for issues + PRs.
- Single sync script with a tested pure planner core.
- Obsidian-friendly browsing: tags, aliases, wikilinks, safe slugs.
- Specorator roadmap overlay survives every sync.
- `type_locked` provides an explicit override hatch when label-based inference is wrong.

### Negative

- One-shot migration PR is large (rewrites hundreds of files at once).
- Slug-lock means filename can drift from latest title — mitigated by `aliases:` and stable `title:` field.
- `tags:` is sync-owned — user-only tags require a future `extra_tags:` extension.

### Neutral

- `docs/backlog/` is an intake folder for the released template package; ships with only README.

## Compliance

- `npm run check:backlog` validates schema and warns on drift.
- `docs/sink.md` documents `docs/backlog/` ownership.
- `docs/release-package-contents.md` lists `docs/backlog/` as an intake folder.
- `tools/automation-registry.yml` registers `sync-backlog`.

## References

- [ADR-0021](0021-release-package-fresh-surface.md) — release package fresh-surface contract.
- [ADR-0026](0026-freeze-v1-workflow-track-taxonomy.md) — v1.0 track taxonomy freeze.
- [ADR-0031](0031-adopt-issues-folder-for-canonical-issue-tracking.md) — superseded predecessor.
- [`docs/sink.md`](../sink.md) — artifact ownership.
- [`docs/superpowers/specs/2026-05-10-docs-backlog-canonical-design.md`](../superpowers/specs/2026-05-10-docs-backlog-canonical-design.md) — design spec.
- `scripts/sync-backlog.ts`, `scripts/check-backlog.ts`, `scripts/lib/backlog-*.ts` — implementation.

---

> **ADR bodies are immutable.** To change a decision, supersede it with a new ADR; only the predecessor's `status` and `superseded-by` pointer fields may be updated.
