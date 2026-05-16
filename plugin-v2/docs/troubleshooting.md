---
title: Goal Loop — Troubleshooting
description: Problem -> cause -> fix lookup for the most common blockers in a Goal Loop iteration.
folder: plugin-v2/docs
---

# Goal Loop — Troubleshooting

> Most loop blockers trace to a small set of root causes — a goal that is not quite falsifiable, a phase agent that wrote outside its lane, or a gate that was never recorded. This doc is the lookup table. Walk the row that matches your symptom; if the symptom is not here, escalate per [`skills/_shared/loop-pattern.md` §Error escalation](../skills/_shared/loop-pattern.md) rather than improvise.

For terminology, see [`glossary.md`](glossary.md). For the contract each phase enforces, see [`method.md`](method.md) and [`memory/constitution.md`](../memory/constitution.md).

## Lookup table

| Problem | Likely cause | Fix |
|---|---|---|
| The loop will not advance past Decide. | No human approval recorded in the latest decision set — the act gate has not been cleared. | Run `/goal:decide` again; the `decide` skill is the sole writer of `## Human Approval`. Once the user approves, the act gate is cleared and `/goal:act` can run. |
| `/goal:act` fails preflight with "no approval found". | The `## Human Approval` section is missing or malformed in the latest decision set in `decisions.md`. | Re-run `/goal:decide`; do not hand-edit `decisions.md` (`actor` only **reads** that block per [the schema](../skills/_shared/goal-state.md#related-ownership--decisionsmd--human-approval)). |
| Observer wrote interpretation instead of raw signals. | Scope drift — the observer crossed into orient territory. | Re-dispatch the `observer` with an explicit `## Boundaries` reminder ("signals only, no synthesis"). Discard the contaminated `observations/<timestamp>.md` and rerun against the same sources. |
| Orientation cites unbacked claims. | [Article IV](../memory/constitution.md) violation — every claim in `orientation.md` must cite an observation by file and signal index. | Re-dispatch the `orienter` to either back the claim with an observation reference or downgrade it to an entry under `## Open Questions` / `## Contradictions`. Do not patch in place. |
| Review verdict is malformed (not one of the four outcomes). | `loop-reviewer` returned something other than `continue | close-met | close-abandon | amend`, or the frontmatter is missing. | Escalate per [`skills/_shared/loop-pattern.md` §Error escalation](../skills/_shared/loop-pattern.md). Options: re-dispatch `loop-reviewer`, treat as a named verdict (only with user consent), or pause the goal. **Never guess.** |
| Recurring goal will not run on cadence. | The plugin schedules nothing — `cadence:` is informational only. | Wire `/goal:run <slug>` to your own scheduler. See [`cadence-recipes.md`](cadence-recipes.md) for cron, GitHub Actions, and systemd timer recipes. |
| Goal feels stuck — keeps producing `partial` on the same criterion. | The criterion is not falsifiable, or the declared observe sources are not informative against it. | Run `/goal:trace` to audit the chain (criterion → verdict → evidence → decision → orientation → observation). Then run `/goal:amend` to tighten the criterion or add a better source. See [`goal-orientation.md` §What "falsifiable" means here](goal-orientation.md#what-falsifiable-means-here). |
| `set-goal` keeps asking the same question about an acceptance criterion. | The clarity gate is rejecting the criterion as not falsifiable. | Use the `acceptance-criteria-helper` skill (or the worked examples in [`goal-orientation.md`](goal-orientation.md)). Reframe "feels right" / "is better" / "is faster" as observable, binary, or measurable. |
| `goal-orchestrator` wrote to a phase artifact. | Orchestrator drift — only the orchestrator may write `goal-state.md` and `## History`; it must not author observations, orientations, decisions, actions, or reviews. | Revert the contaminating commit. Surface as a bug against the orchestrator (it is a regression against [Article II](../memory/constitution.md)). The phase agent owns the file; re-dispatch it. |
| A phase agent edited `goal-state.md`. | Boundary leak — phase agents are read-only on `goal-state.md` per [the schema](../skills/_shared/goal-state.md#ownership-matrix). | Revert the edit. Re-dispatch the orchestrator to record any state change the phase agent surfaced. If the phase agent needs a state change, it should escalate, not write. |
| Act gate auto-approved an irreversible action. | The action was mis-marked `reversible: true` in the decision set, or `act_gate: low-risk-auto` was misread for "auto-approve everything reversible plus this one". | Stop and reverse the action via its rollback plan. Re-tag the action class in `decisions.md`. Treat as an incident — every irreversible action requires a human gate regardless of policy ([Article V](../memory/constitution.md)). |
| Closed `close-met` without per-criterion evidence. | [Article X](../memory/constitution.md) violation — closure requires evidence against each criterion. | Closure is closure; do not silently reopen. Record the defect in the goal's `lessons.md` (see [`templates/lessons-template.md`](../templates/lessons-template.md)) and surface it in retrospective. If recurrence warrants, file a constitution amendment (see [`templates/constitution-amendment-template.md`](../templates/constitution-amendment-template.md)) to tighten the `loop-reviewer` contract. |
| `goal-state.md` has fields the schema does not declare. | A subagent invented a field — readers parse a known shape, so silent additions break downstream readers. | Remove the unknown fields. If a new field is genuinely needed, revise [the schema](../skills/_shared/goal-state.md) first via amendment, then add it. |
| Two iterations are running against the same goal at once. | [Article VI](../memory/constitution.md) violation — one iteration at a time. | Stop the later iteration. The next iteration begins only after the prior `review.md` records `continue` or `amend`. Audit `## History` for the gap. |
| Observer fan-out produced overlapping signals. | Parallel observers ran without dedup, and the orienter swallowed the duplicates silently. | This is opt-in quality gate "Parallel-observer dedup" per [`method.md` §Quality gates](method.md#quality-gates). Re-dispatch the `orienter` with explicit instructions to surface duplicates and resolve them in `## Contradictions` or `## Open Questions`. |
| Conductor skill drafted a phase artifact in its own turn. | Conductor drift — a conductor never produces a phase artifact; it gates, dispatches, persists. | Discard the conductor-written draft. Dispatch the phase agent properly. The phase artifact belongs to the agent, not the conductor. See [`skills/_shared/loop-pattern.md`](../skills/_shared/loop-pattern.md) §"What a Goal Loop conductor skill is". |

## When in doubt

Escalate, do not invent. [Article IX](../memory/constitution.md) is unambiguous: ambiguity goes to the human; the cost of asking is small; the cost of fabricated state is large.
