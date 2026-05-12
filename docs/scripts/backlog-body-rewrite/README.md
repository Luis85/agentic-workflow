---
title: "backlog-body-rewrite"
folder: "docs/scripts/backlog-body-rewrite"
description: "Entry point for generated API reference for the backlog-body-rewrite script."
entry_point: true
---
[**specorator**](../README.md)

***

[specorator](../modules.md) / backlog-body-rewrite

# backlog-body-rewrite

Cross-reference rewrite for backlog body text.

Transforms:
  - `#N` -> `[[<N>-<slug>]]` when index has N
  - `https://github.com/<org>/<repo>/issues/N` (and /pull/N) -> same wikilink
  - `Source: <url>` line preserved at the top; prepended if missing

Code blocks (fenced ``` ``` and inline `...`) are skipped so embedded
`#N` strings in shell commands or example text are not rewritten.

## Interfaces

- [RewriteOptions](interfaces/RewriteOptions.md)

## Functions

- [rewriteBody](functions/rewriteBody.md)
