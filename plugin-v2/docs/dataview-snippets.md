---
title: Goal Loop — Dataview snippets
folder: plugin-v2/docs
description: Paste-ready Dataview queries for adopters who open their goal-loop project as an Obsidian vault. Requires the Dataview community plugin.
entry_point: false
---

# Goal Loop — Dataview snippets

Drop any of these into a personal note in your vault. Each query is one self-contained code block. Requires the [Dataview](https://github.com/blacksmithgu/obsidian-dataview) community plugin.

The plugin itself does **not** ship Dataview — these snippets are pure adopter-side sugar. They read the frontmatter the plugin already writes (see [`obsidian-compatibility.md`](obsidian-compatibility.md) for the schema and the canonical tag namespace). Tweak field lists, filters, and limits to taste.

## Portfolio dashboard

The Obsidian-rendered equivalent of `/goal:list`. One row per goal, recency-sorted.

````markdown
```dataview
TABLE status, current_phase, iteration, updated_at
FROM "goals"
WHERE !example
SORT updated_at DESC
```
````

**What this shows.** Every `goal-state.md` under `goals/` (worked-example folders are skipped via the `example: true` frontmatter convention), with its lifecycle status, the loop phase it currently sits in, the iteration counter, and the last time the orchestrator touched it.

**Tweak it.** Filter by `status` to narrow the view: `WHERE !example AND status = "active"` gives the live portfolio; `WHERE !example AND status = "blocked"` surfaces what needs human attention.

## Stalled goals

Active, paused, or blocked goals untouched in seven days. The slowest signal that something needs follow-up.

````markdown
```dataview
TABLE status, current_phase, iteration, updated_at
FROM "goals"
WHERE !example
  AND (status = "active" OR status = "paused" OR status = "blocked")
  AND updated_at < date(today) - dur(7 days)
SORT updated_at ASC
```
````

The oldest row is the one most likely to be drifting silently. Pair with `/goal:status <slug>` to read the loop's last History row.

## Outcome rollup

Closed goals grouped by `outcome` — useful for monthly or quarterly retros.

````markdown
```dataview
TABLE WITHOUT ID
  outcome AS "Outcome",
  length(rows) AS "Count"
FROM "goals"
WHERE !example AND (status = "done" OR status = "cancelled")
GROUP BY outcome
```
````

`outcome` here is the closure verdict the orchestrator copies onto `goal-state.md` from the final review (`close-met` / `close-abandon`). For a per-review version, see the recent-reviews query below.

## Pending act gates

Decisions awaiting human approval. The frontmatter-friendly view — flagging decision-set artifacts whose `status` is still `pending`:

````markdown
```dataview
TABLE goal_slug, iteration, proposed_at
FROM "goals" AND #goal-loop/artifact/decision
WHERE !example AND status = "pending"
SORT proposed_at ASC
```
````

**Caveat — body-section gates.** A more thorough view would scan each `decisions.md` for an unfilled `## Human Approval` section. Dataview cannot reliably parse per-block content without a per-block inline-field convention the plugin does not emit. Stick to frontmatter `status` for now, or write an inline `gate_status:: pending` field on the line above the section if you want Dataview to see it.

## Per-goal artifact tree

Given a specific slug, list every artifact under it. Replace `wiki-redirect-fix` with the slug you want.

````markdown
```dataview
LIST file.link
FROM "goals/wiki-redirect-fix"
SORT file.path ASC
```
````

Handy when you want to scan one goal's full audit trail without leaving the dashboard note. For an iteration-by-iteration walk, use `/goal:trace <slug> <iter>` instead.

## Recent reviews

Last ten reviews across the whole portfolio — a lightweight weekly digest.

````markdown
```dataview
TABLE goal_slug, iteration, outcome, reviewed_at
FROM "goals" AND #goal-loop/artifact/review
WHERE !example
SORT reviewed_at DESC
LIMIT 10
```
````

Bump the `LIMIT` for a fuller view, or add `WHERE outcome = "close-met"` to filter to successful closures only.

## Tag conventions

These queries lean on the canonical `goal-loop/...` tag namespace the plugin's templates emit. Refresher:

- `goal-loop/artifact/<type>` — one of `goal-state`, `observation`, `orientation`, `decision`, `action`, `review`, `brief`, `lessons`.
- `goal-loop/status/<status>` — mirrors the `status` frontmatter on `goal-state.md`.
- `goal-loop/phase/<phase>` — `observe` / `orient` / `decide` / `act` / `review` on per-iteration artifacts.
- `goal-loop/mode/<mode>` — `one-shot` / `recurring`.
- `goal-loop/outcome/<outcome>` — `continue` / `close-met` / `close-abandon` / `amend` on reviews.
- `goal-loop/gate/<gate>` — `always` / `low-risk-auto` / `never` on `goal-state.md`.

Canonical list: [`obsidian-compatibility.md`](obsidian-compatibility.md) §Tags. Adopters may add their own; the plugin will not strip them.

## Caveats

- **Dataview is a community plugin, not core.** Adopters who do not install it will see the queries render as plain code blocks. The audit trail still works; only the rollups disappear.
- **Queries assume the canonical frontmatter shape.** If you have hand-edited an artifact and broken a property type, expect an empty row rather than an error — Dataview silently coerces.
- **`## Human Approval` blocks in `decisions.md` are not Dataview-native.** Per-block parsing requires inline fields. The frontmatter `status: pending` convention is the supported lever.
- **Example folders are excluded by `!example`.** This keeps the shipped worked examples out of an adopter's portfolio. Remove the predicate if you want to see them.
