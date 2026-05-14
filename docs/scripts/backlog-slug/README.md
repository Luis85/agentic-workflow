---
title: "backlog-slug"
folder: "docs/scripts/backlog-slug"
description: "Entry point for generated API reference for the backlog-slug script."
entry_point: true
---
[**specorator**](../README.md)

***

[specorator](../modules.md) / backlog-slug

# backlog-slug

Obsidian-safe slug derivation for backlog filenames.

Rules:
  - lowercase
  - replace any character outside [a-z0-9] with '-'
  - collapse repeated '-'
  - trim leading/trailing '-'
  - truncate to 60 characters at a hyphen boundary (no split words)
  - fall back to "untitled" when the result is empty

## Functions

- [deriveSlug](functions/deriveSlug.md)
