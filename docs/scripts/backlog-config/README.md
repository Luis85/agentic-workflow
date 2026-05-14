---
title: "backlog-config"
folder: "docs/scripts/backlog-config"
description: "Entry point for generated API reference for the backlog-config script."
entry_point: true
---
[**specorator**](../README.md)

***

[specorator](../modules.md) / backlog-config

# backlog-config

Backlog sync config reader.

Loads `tools/backlog-config.yml` (or a caller-supplied path) and validates:
  - every `type_priority` entry is one of the known content types
  - every `type_priority` entry has a corresponding `label_aliases` block

Returns a normalised, immutable config object consumed by sync, migrate,
and check scripts.

## Interfaces

- [BacklogConfig](interfaces/BacklogConfig.md)

## Type Aliases

- [BacklogContentType](type-aliases/BacklogContentType.md)

## Variables

- [KNOWN\_CONTENT\_TYPES](variables/KNOWN_CONTENT_TYPES.md)

## Functions

- [loadBacklogConfig](functions/loadBacklogConfig.md)
