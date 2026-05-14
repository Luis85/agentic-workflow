---
title: "sync-backlog"
folder: "docs/scripts/sync-backlog"
description: "Entry point for generated API reference for the sync-backlog script."
entry_point: true
---
[**specorator**](../README.md)

***

[specorator](../modules.md) / sync-backlog

# sync-backlog

Pull-only GitHub sync for docs/backlog/.

Replaces sync:issues and sync:github-archive. Pulls every issue and PR
from GitHub, merges with local files via the pure planner in
scripts/lib/backlog-sync-core.ts, and writes results to docs/backlog/.

Pull-only by design. Specorator-owned fields (feature_slug, stage,
roadmap_status) are preserved across syncs. type is preserved when
type_locked: true.

Usage:
  npm run sync:backlog
  npm run sync:backlog -- --dry-run
  npm run sync:backlog -- --json
  npm run sync:backlog -- --filter <num>
  npm run sync:backlog -- --no-enrich
