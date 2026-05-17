---
title: "EXAMPLE — Action Index — release-readiness iteration 1"
description: "EXAMPLE — fan-in index for the iteration-1 Act phase (2 executed actions shipped as files; 2 additional actions executed but summarised inline only)."
example: true
iteration: 1
action_count: 4
tags:
  - goal-loop/artifact/action-index
---

# Action index — iteration 1

Fan-in artifact for Act phase iteration 1. Decision set `ds-iter1-2026-03-12T10-00-00` proposed 4 actions; release captain approved all 4 with one edit on a-3 (added the feature-owning PM as a third approver).

| id | status | file |
|---|---|---|
| a-1 | done | [a-1.md](a-1.md) — rerun CI on `release/v1.4.0` |
| a-2 | done | [a-2.md](a-2.md) — back-fill `CHANGELOG.md` PR ids |
| a-3 | done | _summary only — pinged engineering lead + product lead + feature-owning PM for sign-off_ |
| a-4 | done | _summary only — filed runbook PR `R-v1.4.0`_ |
