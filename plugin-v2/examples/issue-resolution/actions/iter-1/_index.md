---
title: "EXAMPLE — Action Index — issue-resolution iteration 1"
description: "EXAMPLE — fan-in index for the iteration-1 Act phase (3 actions executed sequentially against the approved decision set)."
example: true
iteration: 1
action_count: 3
tags:
  - goal-loop/artifact/action-index
---

# Action index — iteration 1

Fan-in artifact for Act phase iteration 1. Decision set `ds-iter1-2026-01-15T10-15-00` approved 3 actions; the reporter signed the act gate at `2026-01-15T10:20:00Z`.

| id | status | file |
|---|---|---|
| a-1 | done | [a-1.md](a-1.md) — build the legacy-URL → new-slug mapping |
| a-2 | done | [a-2.md](a-2.md) — apply the redirects via a dry-run rehearsal then live edit |
| a-3 | done | [a-3.md](a-3.md) — open the redirect PR with the diff + verification command |
