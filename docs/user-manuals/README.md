---
title: "User manuals"
folder: "docs/user-manuals"
description: "Entry point for end-user manuals that can be read in Obsidian and surfaced by the Astro product page."
entry_point: true
status: active
audience: users
content_surface: obsidian-and-astro
last_reviewed: 2026-05-09
---
# User Manuals

This folder holds user manuals: task-spanning guidance for people adopting or operating Specorator, especially through the Claude Code plugin. Manuals are written as plain Markdown with flat frontmatter so they work in Obsidian Properties and can be loaded by the Astro product page.

## Manuals

- [Specorator Claude Code Plugin User Manual](./claude-plugin.md) - install, initialize, use, troubleshoot, and maintain Specorator from a user perspective.

## Metadata Contract

Every manual in this folder uses top-of-file YAML frontmatter with these properties:

- `title` - display title.
- `folder` - `docs/user-manuals`.
- `description` - one-sentence summary for indexes and cards.
- `manual_type` - `user-manual`.
- `audience` - primary reader group.
- `status` - lifecycle state, usually `active` or `draft`.
- `last_reviewed` - `YYYY-MM-DD`.

Keep values flat. Use Markdown links in the body for references, not nested YAML.

## Related

- [Obsidian metadata compatibility](../obsidian-metadata.md)
- [Documentation hub](../README.md)
- [Install the Specorator Claude Code plugin](../how-to/install-claude-plugin.md)
- [Specorator plugin experience checklist](../specorator-plugin-experience-checklist.md)
