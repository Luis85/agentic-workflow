---
title: "backlog-tags"
folder: "docs/scripts/backlog-tags"
description: "Entry point for generated API reference for the backlog-tags script."
entry_point: true
---
[**specorator**](../README.md)

***

[specorator](../modules.md) / backlog-tags

# backlog-tags

Deterministic tag generation for backlog records.

Output order:
  labels (verbatim) → kind/<kind> → type/<type> → status/<status>
  → milestone/<milestone> (only when non-null)

Deduplication preserves first-occurrence order so that user-meaningful
label tags appear before machine-generated ones.

## Interfaces

- [GenerateTagsInput](interfaces/GenerateTagsInput.md)

## Type Aliases

- [RoadmapStatus](type-aliases/RoadmapStatus.md)

## Functions

- [generateTags](functions/generateTags.md)
