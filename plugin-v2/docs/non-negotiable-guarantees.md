---
title: Goal Loop — Non-negotiable guarantees
folder: plugin-v2/docs
description: The contracts the plugin promises to honour. Distilled from the constitution and the ownership matrix; each guarantee cites the article and the implementation surface that backs it.
entry_point: false
---

# Goal Loop — Non-negotiable guarantees

This doc consolidates the plugin's hard promises into a single page. It does not replace [`../memory/constitution.md`](../memory/constitution.md); it makes the constitution legible at a glance for adopters, auditors, and security reviewers. Every guarantee below cites the constitution article it derives from and the implementation surface (agent, skill, command, or contract file) that refuses to violate it. If you find behaviour that contradicts one of these, treat it as a defect, not an edge case.

## The thirteen guarantees

1. **The plugin will never run a phase agent without a human-signed goal.**
   *Backing article:* [`Article I — Goal Primacy`](../memory/constitution.md), §1–3 (every loop runs against an explicit goal recorded in `goal-state.md`; no phase agent runs until the goal gate is human-signed).
   *Enforcement surface:* [`skills/set-goal/SKILL.md`](../skills/set-goal/SKILL.md) holds the goal gate at sign-off; [`agents/goal-orchestrator.md`](../agents/goal-orchestrator.md) §Procedure step 3 blocks dispatch until `goal_signed_off: true` is recorded in `goal-state.md`.

2. **The plugin will never execute an irreversible action without explicit human approval, regardless of `act_gate` policy.**
   *Backing article:* [`Article III — Human Gates`](../memory/constitution.md), §2 (the act gate is non-negotiable for irreversible actions; `low-risk-auto` covers reversible actions only).
   *Enforcement surface:* [`agents/decider.md`](../agents/decider.md) §Procedure step 6 forces `reversible: N` when in doubt; [`skills/decide/SKILL.md`](../skills/decide/SKILL.md) is the sole writer of the `## Human Approval` section; [`agents/actor.md`](../agents/actor.md) §Procedure step 1 refuses to mutate state without that section recording approval.

3. **The plugin will never write a phase artifact from outside that phase's agent.**
   *Backing article:* [`Article II — Phase Isolation`](../memory/constitution.md), §1–3 (each phase has one writer; no agent edits another agent's artifacts).
   *Enforcement surface:* [`skills/_shared/goal-state.md`](../skills/_shared/goal-state.md) §Ownership matrix locks the writer per artifact; every agent's `## Boundaries` section repeats the rule for its own file set; the automation pipeline's [`automation-spec.md`](automation-spec.md) §B5 (`verify.phase-isolation`) flags violations at PR time.

4. **The plugin will never carry an orientation claim without an observation citation.**
   *Backing article:* [`Article IV — Evidence-Based Orientation`](../memory/constitution.md), §1 (every claim in `orientation.md` cites an observation by file and signal index).
   *Enforcement surface:* [`agents/orienter.md`](../agents/orienter.md) §Procedure (each claim traces to a signal); [`templates/orientation-template.md`](../templates/orientation-template.md) `## Signal map` (mandatory citation column); [`agents/loop-reviewer.md`](../agents/loop-reviewer.md) §Procedure rejects orientation claims lacking citations. Speculation belongs in `## Open Questions` / `## Contradictions`, not in load-bearing claims.

5. **The plugin will never silently amend a goal.**
   *Backing article:* [`Article I — Goal Primacy`](../memory/constitution.md), §4 (ad-hoc redefinition is forbidden; goals change through structured amendment only).
   *Enforcement surface:* [`skills/set-goal/SKILL.md`](../skills/set-goal/SKILL.md) amend mode plus the dedicated [`commands/goal/amend.md`](../commands/goal/amend.md) entry point re-run the goal gate; [`agents/goal-orchestrator.md`](../agents/goal-orchestrator.md) §Procedure step 8 refuses to edit `## Intent` / `## Constraints` / `## Acceptance Criteria` outside an `amend` outcome.

6. **The plugin will never close a goal without acceptance-criteria evidence.**
   *Backing article:* [`Article X — Closure Honesty`](../memory/constitution.md), §1–3 (`close-met` requires evidence against each criterion; partial / unknown verdicts block closure).
   *Enforcement surface:* [`agents/loop-reviewer.md`](../agents/loop-reviewer.md) §Procedure steps 2–3 require per-criterion verdicts (`met` / `partial` / `unmet` / `blocked`) with linked evidence; [`skills/review-loop/SKILL.md`](../skills/review-loop/SKILL.md) routes only `close-met` to `status: done` and refuses to confuse abandonment with completion.

7. **The plugin will never run a destructive command speculatively.**
   *Backing article:* [`Article V — Reversibility Bias`](../memory/constitution.md), §2 (every irreversible action carries a rollback plan; no rollback plan, no execution) and [`Article IX — Escalate, Don't Invent`](../memory/constitution.md).
   *Enforcement surface:* [`agents/actor.md`](../agents/actor.md) §Boundaries forbids destructive commands outside the approved action spec; [`automation-spec.md`](automation-spec.md) §F3 (`security.no-destructive-bash`) blocks the pattern set (`rm -rf`, `git push --force`, `git reset --hard`, `curl … | sh`, etc.) at lint time.

8. **The plugin will never schedule its own runs.**
   *Backing article:* [`Article VII — Domain Neutrality`](../memory/constitution.md) (the plugin serves any cadence; cadence is informational).
   *Enforcement surface:* [`improvement-strategy.md`](improvement-strategy.md) §Anti-patterns #2 ("a scheduler daemon") fixes the posture: the plugin ships scheduler *recipes*, not a scheduler. [`cadence-recipes.md`](cadence-recipes.md) documents adopter-owned cron / Actions / systemd entries; no plugin code starts a timer.

9. **The plugin will never auto-merge, push, or publish on the user's behalf.**
   *Backing article:* [`Article III — Human Gates`](../memory/constitution.md), §2 plus [`Article V — Reversibility Bias`](../memory/constitution.md), §1.
   *Enforcement surface:* [`improvement-strategy.md`](improvement-strategy.md) §Anti-patterns #1 ("an auto-merge plugin") and #6 ("an MCP server host") lock the posture; [`agents/actor.md`](../agents/actor.md) §Boundaries refuses scope expansion; no slash command exists for unsupervised merge / push / publish.

10. **The plugin will never fabricate observations, decisions, or approvals.**
   *Backing article:* [`Article IX — Escalate, Don't Invent`](../memory/constitution.md), §1–3 and [`Article VIII — Transparency`](../memory/constitution.md), §2 (skipped / deferred / rejected items are recorded with rationale, not silently dropped).
   *Enforcement surface:* every phase agent's `## Boundaries` section includes a "do not invent" clause; [`agents/observer.md`](../agents/observer.md) records empty-source results as `no signals` rather than padding; [`agents/decider.md`](../agents/decider.md) §Procedure step 10 forbids scaffolding the `## Human Approval` section without the gate clearing.

11. **The plugin will never broaden an agent's tool list silently.**
    *Backing article:* [`Article II — Phase Isolation`](../memory/constitution.md) and [`Article VI — Agent Specialisation`](../memory/constitution.md) (tool restrictions are deliberate; do not broaden without an amendment).
    *Enforcement surface:* [`customizing.md`](customizing.md) §"subagent tool-list rule" — narrowing is fine, broadening requires an amendment; [`maintenance.md`](maintenance.md) §"Security review" runs a per-release agent-surface audit; [`automation-spec.md`](automation-spec.md) §B7 (`verify.tool-list-discipline`) enforces consistency between declared `tools:` and procedure verbs at PR time.

12. **The plugin will never iterate past a declared hard-stop cap without an explicit amendment.**
    *Backing article:* [`Article VI — Loop Discipline`](../memory/constitution.md), §1–4 (one iteration at a time; phases run in order; sequencing is the orchestrator's responsibility).
    *Enforcement surface:* [`agents/goal-orchestrator.md`](../agents/goal-orchestrator.md) §"Hard-stop gate evaluation" forces the loop to close at 100% of any cap; [`templates/goal-state-template.md`](../templates/goal-state-template.md) §Health records the counters; [`docs/method.md`](method.md#hard-stop-gates) §"Hard-stop gates" documents the contract. The only escape is `/goal:amend <slug>` to raise the cap (recorded amendment) or `/goal:close <slug> close-abandon` (recorded rationale).

13. **The plugin will never run a goal without a one-page card summarising what it does, who owns it, and what it cannot do.**
    *Backing article:* [`Article VIII — Transparency`](../memory/constitution.md), §1–4 (every decision and every action is logged; evidence is linked; the trail must reconstruct the reasoning end-to-end).
    *Enforcement surface:* [`templates/goal-card-template.md`](../templates/goal-card-template.md) defines the card shape; the `set-goal` skill scaffolds it at creation; [`/goal:amend`](../commands/goal/amend.md) refreshes it on amendment; the card is the auditor's first surface and the adopter's elevator pitch. One [`observe-source-datasheet`](../templates/observe-source-datasheet-template.md) accompanies the card per declared source. Without a card, an outside reviewer cannot understand what the goal claims — making Article VIII unenforceable in practice.

## Cross-references

- [`../memory/constitution.md`](../memory/constitution.md) — the ten articles every guarantee is read against.
- [`../skills/_shared/goal-state.md`](../skills/_shared/goal-state.md) — the ownership matrix backing guarantees 3 and 5.
- [`threat-model.md`](threat-model.md) — OWASP-aligned threat surface; pairs guarantees with the attacks they defend against.
- [`tool-matrix.md`](tool-matrix.md) — per-agent tool list audit backing guarantee 11.
- [`automation-spec.md`](automation-spec.md) — the PR-time check ids that mechanise these guarantees.
- [`maintenance.md`](maintenance.md) §"Security review" — the cadence on which the maintainer re-audits these guarantees.
- [`improvement-strategy.md`](improvement-strategy.md) §"Anti-patterns" — the ten things the plugin must never become, paired one-to-many with the guarantees above.
