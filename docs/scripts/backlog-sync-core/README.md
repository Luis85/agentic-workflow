---
title: "backlog-sync-core"
folder: "docs/scripts/backlog-sync-core"
description: "Entry point for generated API reference for the backlog-sync-core script."
entry_point: true
---
[**specorator**](../README.md)

***

[specorator](../modules.md) / backlog-sync-core

# backlog-sync-core

Pure plan-builder for sync-backlog.

Inputs: GitHub items (issues + PRs) + local files (parsed frontmatter + body)
        + BacklogConfig.
Output: array of SyncAction { action: create|update|rename|noop, ... }.

Side-effect-free; tested in isolation. The thin sync-backlog.ts script
is responsible only for `gh` calls, file I/O, and dispatching these actions.

## Interfaces

- [GhItem](interfaces/GhItem.md)
- [LocalFile](interfaces/LocalFile.md)
- [PlaceholderHint](interfaces/PlaceholderHint.md)
- [PlanInput](interfaces/PlanInput.md)

## Type Aliases

- [SyncAction](type-aliases/SyncAction.md)

## Functions

- [planBacklogSync](functions/planBacklogSync.md)
