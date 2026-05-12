---
title: "backlog-frontmatter"
folder: "docs/scripts/backlog-frontmatter"
description: "Entry point for generated API reference for the backlog-frontmatter script."
entry_point: true
---
[**specorator**](../README.md)

***

[specorator](../modules.md) / backlog-frontmatter

# backlog-frontmatter

Canonical backlog frontmatter schema, parser, serializer, and validator.

Owns:
  - the `BacklogFrontmatter` type
  - REQUIRED_FIELDS / SYNC_OWNED_FIELDS / SPECORATOR_OWNED_FIELDS partitions
  - parse/serialize round-trip via the `yaml` package
  - structural validation (returns string[] of errors; empty = valid)

## Interfaces

- [BacklogFrontmatter](interfaces/BacklogFrontmatter.md)

## Type Aliases

- [Stage](type-aliases/Stage.md)

## Variables

- [REQUIRED\_FIELDS](variables/REQUIRED_FIELDS.md)
- [SPECORATOR\_OWNED\_FIELDS](variables/SPECORATOR_OWNED_FIELDS.md)
- [SYNC\_OWNED\_FIELDS](variables/SYNC_OWNED_FIELDS.md)

## Functions

- [parseBacklogFrontmatter](functions/parseBacklogFrontmatter.md)
- [serializeBacklogFrontmatter](functions/serializeBacklogFrontmatter.md)
- [validateBacklogFrontmatter](functions/validateBacklogFrontmatter.md)
