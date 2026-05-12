---
title: "backlog-type-inference"
folder: "docs/scripts/backlog-type-inference"
description: "Entry point for generated API reference for the backlog-type-inference script."
entry_point: true
---
[**specorator**](../README.md)

***

[specorator](../modules.md) / backlog-type-inference

# backlog-type-inference

Pure type inference for backlog records.

Resolution order:
  1. If `type_locked: true` AND a `currentType` exists, keep it.
  2. Otherwise, walk `cfg.typePriority`. For each type T, look up
     `cfg.labelAliases[T]`; if any of those aliases (case-insensitive)
     appears in `labels`, return T.
  3. Otherwise, fall back to `kind` (issue or pull-request) verbatim.

## Interfaces

- [InferTypeInput](interfaces/InferTypeInput.md)

## Type Aliases

- [BacklogKind](type-aliases/BacklogKind.md)
- [BacklogType](type-aliases/BacklogType.md)

## Functions

- [inferType](functions/inferType.md)
