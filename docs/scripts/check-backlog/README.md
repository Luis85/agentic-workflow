---
title: "check-backlog"
folder: "docs/scripts/check-backlog"
description: "Entry point for generated API reference for the check-backlog script."
entry_point: true
---
[**specorator**](../README.md)

***

[specorator](../modules.md) / check-backlog

# check-backlog

Drift check for docs/backlog/.

- validates frontmatter schema (errors → exit 1)
- warns on feature_slug pointing at missing specs/<slug>/
- warns on specs/<slug>/ with no backlog file referencing it

Usage:
  npm run check:backlog
  npm run check:backlog -- --json
