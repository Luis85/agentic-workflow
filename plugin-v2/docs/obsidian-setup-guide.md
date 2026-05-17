---
title: Goal Loop — Obsidian setup guide
folder: plugin-v2/docs
description: Step-by-step setup for adopters who want to use the goal-loop plugin's output as an Obsidian vault. Pairs with obsidian-compatibility.md (contract) and obsidian-enforcement.md (CI).
entry_point: false
---

# Goal Loop — Obsidian setup guide

If you want the plugin's `goals/`, `templates/`, and `docs/` to feel native in Obsidian, this guide gets you there in 10 minutes. It pairs with [`obsidian-compatibility.md`](obsidian-compatibility.md) (what the plugin guarantees) and [`obsidian-enforcement.md`](obsidian-enforcement.md) (how those guarantees are checked).

## Open the vault

Two shapes work. Pick the one that matches who you are.

**Shape A — open `plugin-v2/` as a vault.** Useful for plugin authors and anyone reading the docs alongside the agents, skills, and templates. The graph view shows how docs reference agents, agents reference skills, and skills reference shared contracts. Trade-off: the graph and tag panes carry plugin-internal nodes you may not care about as an adopter.

**Shape B — open `goals/` as a vault root.** Useful for adopters running real goals — tighter graph, faster indexing, no plugin-internal noise. You lose direct backlink visibility into `docs/` and `templates/`, but the artifacts themselves are self-contained. Recommended for day-to-day loop work.

You can switch later — Obsidian vaults are just folders.

## Recommended settings

Open **Settings** (gear icon, bottom left) and walk through the following panels.

### Files & Links

- **New link format** → `Relative path to file`. Matches the plugin's emit shape so renames inside the vault propagate cleanly without rewriting links.
- **Use [[Wikilinks]]** → OFF. The plugin emits Markdown links (`[text](path)`) because they survive outside Obsidian. Turning wikilinks off here means new links you author yourself match the plugin.
- **Detect all file extensions** → OFF. Keeps `.codex/`, `.claude-plugin/`, and other dot-folders hidden from the file explorer and search.
- **Automatically update internal links** → ON. Lets Obsidian fix references when you rename a file in the explorer.
- **Excluded files** → add `archive/**` if you don't want archived briefs and rolled state cluttering search and graph.

### Editor → Properties

- **Properties in document** → ON. Surfaces every artifact's frontmatter as Obsidian's structured Properties UI in the sidebar — the audit trail becomes clickable.

### Editor → Display

- **Show frontmatter** → ON in Source mode if you want both the Properties UI **and** the raw YAML visible while editing. Off if you prefer the cleaner Reading-view-only experience.

If Obsidian guesses a property type wrong (rare — usually only when the first artifact carries a malformed value), click the type icon in the property side panel and pin it. The canonical type for each field is documented in [`obsidian-compatibility.md`](obsidian-compatibility.md) §"Property types in the plugin's frontmatter".

## Recommended community plugins

None of these are required — the plugin's artifacts render and link correctly with zero community plugins. They are useful enough that most adopters end up installing them.

- **[Dataview](https://github.com/blacksmithgu/obsidian-dataview)** — portfolio dashboards, stalled-goal queries, outcome rollups. Paste-ready queries in [`dataview-snippets.md`](dataview-snippets.md).
- **[Periodic Notes](https://github.com/liamcain/obsidian-periodic-notes)** — wire recurring daily briefs to the Daily Notes calendar. See [`cadence-recipes.md`](cadence-recipes.md) §"Periodic Notes integration".
- **[Templater](https://github.com/SilentVoid13/Templater)** — adopter-side scaffolding for new goals or notes from inside Obsidian. The plugin itself uses skills, not Templater, but Templater is convenient if you live in the vault.
- **[Tag Wrangler](https://github.com/pjeby/tag-wrangler)** — bulk-rename `goal-loop/...` tags as your project evolves. Saves a tedious find-and-replace if you ever rename a goal slug.

## What you get out of the box

These work the moment you open the vault — no plugins, no config beyond the settings above.

- **Properties UI** — every artifact's frontmatter renders as typed properties in the sidebar. `status`, `current_phase`, `iteration`, timestamps, and lists all show with the right widgets.
- **Tag pane** — the `goal-loop/...` namespace folds into a tree. Click a tag to see every artifact carrying it.
- **Quick Switcher (Ctrl/Cmd-O)** — finds goals by `aliases:` (the intent line). You don't need to remember slugs.
- **Graph view** — each goal becomes a sub-graph once `orientation.md`, `decisions.md`, action logs, and reviews link to each other via the Markdown links the plugin already emits. Filter by tag to scope the graph to one goal.
- **Reading View** — callouts (`> [!warning] Example only`, `> [!info]`, etc.) render with type-coloured borders and icons. The plugin's templates avoid them by default, but worked examples and your own notes can use them.
- **Backlinks pane** — every observation, orientation, decision, action, and review shows reverse edges automatically.

## What needs the optional plugins

Add Dataview if you want any of these:

- Portfolio rollups (active goals, stalled goals, outcomes).
- Recent-reviews digest across the whole tree.
- Per-goal artifact listings as live tables instead of a manual file walk.

Add Periodic Notes if you want:

- Daily briefs from a recurring goal to appear in the Daily Notes calendar.
- Click-through from a calendar date to that day's brief.

## Common gotchas

- **Link format quirks.** If you switched the link format setting after creating notes, existing links keep their old shape — Obsidian does not retroactively reformat. The "Format → Convert link to wikilink" / "...Markdown link" commands fix individual links on demand.
- **YAML commas.** Obsidian's YAML parser historically splits comma-separated alias-like values even inside quotes ([Obsidian Forum](https://forum.obsidian.md/t/yaml-entry-with-commas-within-quotation-marks-should-produce-a-single-entry/19046)). The plugin uses block-list YAML (`- item` per line) for anything that might contain commas. If you hand-edit, keep block-list form.
- **`.md` extension required.** Obsidian only treats `.md` files as notes. The plugin always emits `.md`; if you author something without the extension, it will not appear in the graph, in search, or in backlinks.
- **Dot-folders hidden by default.** `.codex/`, `.claude-plugin/`, `.git/`, and any other leading-dot folder is hidden unless you turn **Detect all file extensions** on. Keep it off — Obsidian is for vault content, not tool config.
- **Colons in filenames.** macOS, iOS, iPadOS, and Windows forbid `:` in filenames. The plugin already uses `T10-00-00` (dashes) instead of `T10:00:00` (colons) in observation, review, and archive timestamps. If you hand-name a file, follow the same pattern.

## See also

- [`obsidian-compatibility.md`](obsidian-compatibility.md) — canonical contract: what the plugin guarantees about its output (property types, link forms, filename rules, tag namespace, recommended vault settings).
- [`obsidian-enforcement.md`](obsidian-enforcement.md) — canonical enforcement strategy: the O1–O12 automated checks that keep the contract honest, the recommended CI tooling, and the adopter-side opt-in script.
- [`dataview-snippets.md`](dataview-snippets.md) — paste-ready Dataview queries for portfolio dashboards, stalled-goal detection, outcome rollups.
- [`cadence-recipes.md`](cadence-recipes.md) — scheduler recipes for recurring goals, including the Periodic Notes integration recipe.
