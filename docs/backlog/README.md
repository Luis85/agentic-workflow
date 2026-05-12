---
title: "Backlog"
folder: "docs/backlog"
description: "Canonical Obsidian-compatible mirror of every GitHub issue and pull request, with Specorator roadmap overlay."
entry_point: true
---

# Backlog

Single canonical home for every GitHub issue and pull request, plus the Specorator roadmap fields that link them to feature specs. Replaces the previous `issues/`, `docs/issues/`, and `docs/pull-requests/` folders. See [ADR-0031 supersession](../adr/) and the design spec at `docs/superpowers/specs/2026-05-10-docs-backlog-canonical-design.md`.

## File naming

```
docs/backlog/<number>-<slug>.md            # one file per GitHub issue OR PR
docs/backlog/0000-<slug>.md                # pre-GitHub placeholder; renamed once on first push
```

`<number>` is the GitHub issue/PR number (single GitHub-wide numbering sequence — no collisions between issues and PRs). `<slug>` is locked at first sync; title rename in GitHub never renames the file.

## Frontmatter

See `scripts/lib/backlog-frontmatter.ts` for the canonical schema. Fields fall into three ownership groups:

- **Sync-owned:** `number`, `kind`, `state`, `state_reason`, `url`, `author`, `labels`, `milestone`, `assignees`, timestamps, counts, PR-only fields.
- **Sync-regenerated:** `tags`, `aliases`.
- **Type:** sync-owned unless `type_locked: true`.
- **Specorator-owned:** `feature_slug`, `stage`, `roadmap_status`. Sync writes on file creation only; never overwrites.
- **Body:** sync rewrites cross-references (`#123` → `[[123-<slug>]]`). The `Source: <url>` line at the top is preserved.

## Workflow

- **Create** — `/spec:start` writes `docs/backlog/0000-<slug>.md`. After `gh issue create`, `npm run sync:backlog` matches it to the new GitHub item and renames to `<real-number>-<slug>.md`.
- **Update from GitHub** — `npm run sync:backlog` pulls every issue and PR.
- **Drift check** — `npm run check:backlog` warns on schema and linkage drift.

## Obsidian compatibility

- `tags:` is sync-owned and Obsidian-flavored (no `#` prefix; nested via `/`).
- `aliases:` resolves `[[<title>]]` to the file.
- Body uses `[[<number>-<slug>]]` wikilinks for cross-references.
- Slugs are stripped of Obsidian-disallowed characters: `: / \ < > " | ? *`.

## Sample Dataview queries

```dataview
TABLE state, milestone, roadmap_status FROM "docs/backlog" WHERE kind = "issue" AND state = "open"
```

```dataview
LIST FROM "docs/backlog" WHERE contains(tags, "type/bug") AND state = "open"
```
