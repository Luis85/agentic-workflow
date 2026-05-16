---
title: Goal Loop — Agent tool matrix
folder: plugin-v2/docs
description: Single-page audit summary of every agent's tool list. Use for compliance review or to verify the plugin's tool surface has not broadened silently.
entry_point: false
---

# Goal Loop — Agent tool matrix

This page is the single-glance audit of every agent the plugin ships and the tools each one is allowed to invoke. Pair it with [`non-negotiable-guarantees.md`](non-negotiable-guarantees.md) §10 (no silent broadening) and [`threat-model.md`](threat-model.md) §2 (tool misuse) when reviewing the plugin for compliance, or when diffing one release against another. The contents below are derived directly from the frontmatter of each `agents/*.md` file and the `## Outputs` section therein; every row links back to the agent file as the source of truth.

## Canonical table

| Agent | Class | Tools | Writes (paths under `goals/<slug>/`) | Reads (paths) |
|---|---|---|---|---|
| [`goal-orchestrator`](../agents/goal-orchestrator.md) | orchestrator | Read, Grep, Edit, Write, AskUserQuestion | `goal-state.md` | `goal-state.md`, latest artifact per phase, `../templates/goal-state-template.md` |
| [`observer`](../agents/observer.md) | phase | Read, Grep, Write, Bash, WebFetch, WebSearch | `observations/<iso-timestamp>[--<source>].md` | `goal-state.md`, prior `observations/*` for the same source, `../templates/observation-template.md` |
| [`orienter`](../agents/orienter.md) | phase | Read, Edit, Write | `orientation.md`, `archive/orientation-<iso-timestamp>.md` | `goal-state.md`, all `observations/*` for this iteration, prior `orientation.md`, latest `reviews/*`, `../templates/orientation-template.md` |
| [`decider`](../agents/decider.md) | phase | Read, Edit, Write | `decisions.md` (append) | `goal-state.md`, `orientation.md`, prior `decisions.md`, latest `actions/iter-<n-1>/*` (last iteration's logs), latest `reviews/*`, `../templates/decision-template.md` |
| [`actor`](../agents/actor.md) | phase | Read, Edit, Write, Bash | `actions/iter-<n>/<action-id>.md` | `goal-state.md`, `decisions.md` (including `## Human Approval`), prior `actions/iter-*/*`, `orientation.md`, `../templates/action-log-template.md` |
| [`loop-reviewer`](../agents/loop-reviewer.md) | phase | Read, Edit, Write, Grep | `reviews/<iso-timestamp>.md` | `goal-state.md`, `orientation.md`, latest `decisions.md`, all `actions/iter-<n>/*` this iteration, prior `reviews/*`, `../templates/review-template.md` |
| [`goal-critic`](../agents/goal-critic.md) | consult | Read, Grep | — (console output only) | drafted `goal-state.md`, `../memory/constitution.md`, `../docs/goal-orientation.md`, `../docs/method.md` |
| [`signal-deduper`](../agents/signal-deduper.md) | consult | Read, Edit, Write, Grep | `observations/<iso-timestamp>--_merged.md` | `observations/<iso-timestamp>--<src>.md` for every source this iteration, `goal-state.md` (`acceptance_criteria`, `constraints`), `../memory/constitution.md`, `../docs/method.md` |
| [`risk-scout`](../agents/risk-scout.md) | consult | Read, Grep | — (console output, or transient `risks-iter-<n>.md` when directed) | `goal-state.md`, `orientation.md`, `decisions.md`, `reviews/*`, `../memory/constitution.md`, `../docs/method.md` |

## Tool surface summary

- **Total agents:** 9 (1 orchestrator, 5 phase, 3 consult). **Distinct tools used:** 7 (`Read`, `Grep`, `Edit`, `Write`, `Bash`, `WebFetch`, `WebSearch`).
- **Elevated agents (carry `Bash`):** `observer` (read-only Bash for inspection per its `## Boundaries`) and `actor` (mutating Bash, gated by the act gate). **State-mutating agents (carry `Write`):** `goal-orchestrator`, `observer`, `orienter`, `decider`, `actor`, `loop-reviewer`, `signal-deduper` — every one constrained by the ownership matrix in [`../skills/_shared/goal-state.md`](../skills/_shared/goal-state.md).

## Verifying integrity

A compliance reviewer can audit the tool surface with two commands and one rule.

1. Grep the declared lists:

   ```
   rg --no-heading -n '^tools:' plugin-v2/agents/
   ```

   Every line must match the row in the table above. A line that does not match is the audit finding.

2. Confirm class assignment:

   ```
   rg --no-heading -n '^name:' plugin-v2/agents/ | sort
   ```

   Match against the nine names above. Extra names that are not consult-only require an amendment per [`customizing.md`](customizing.md).

3. The rule: **narrowing is fine; broadening requires an amendment.** [`customizing.md`](customizing.md) §"subagent tool-list rule" is the canonical statement. A fork or downstream project may remove tools from any agent without notice; adding a tool is a breaking change tracked in [`maintenance.md`](maintenance.md) §Versioning and surfaced under the `Security` category in `CHANGELOG.md`.

For automation, [`automation-spec.md`](automation-spec.md) §B7 (`verify.tool-list-discipline`) cross-checks every agent's `tools:` declaration against the verbs in its `## Procedure` section and fails the PR if a declared tool is unused or an undeclared tool is implied by a procedure verb. Run that check before merging any change to `agents/*.md`.
