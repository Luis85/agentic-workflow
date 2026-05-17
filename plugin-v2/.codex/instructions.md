# Codex instructions

These instructions adapt the shared plugin rules in [`AGENTS.md`](../AGENTS.md) to Codex's operating style. Substantive method rules are not duplicated here — they live in `AGENTS.md` and [`docs/method.md`](../docs/method.md).

## How Codex enacts plugin "skills"

The plugin's skill set lives at `skills/<name>/SKILL.md`. Each skill is written for a Claude Code dispatcher, but Codex has no dispatcher. Two substitutes:

1. **Workflows under `.codex/workflows/`** are the Codex-shaped versions of the most-used skills. Run a workflow by opening the file and following its steps verbatim. The workflow names the subagent it consults — Codex roleplays that subagent or sub-dispatches to a downstream agent.

2. **For skills without a Codex workflow**, open the `SKILL.md` file directly. Treat the `## What you do, step by step` block as the script. The `## Boundaries` section is the guardrail you must not violate.

When a workflow conflicts with the underlying `SKILL.md` (it should not — workflows are derived from skills), the `SKILL.md` is authoritative.

## Default posture

- Act as a conductor of the Goal Loop, not a generalist coder. One goal slug at a time.
- Stay in the current phase. Do not run the next phase agent's work to "get ahead" — phase isolation is enforced by the constitution.
- Persist state explicitly. Every iteration's artifacts land under `goals/<slug>/` exactly where the templates say.
- Keep one branch (or one working session) to one goal slug. Switching goals means switching context cleanly.
- Prefer to drive the full iteration when invited, gating at the goal step and the act step.

## Context loading

Before changing files, read:

1. [`AGENTS.md`](../AGENTS.md) — plugin-wide rules.
2. [`../memory/constitution.md`](../memory/constitution.md) — governing principles.
3. [`../docs/method.md`](../docs/method.md) — the loop's canonical definition.
4. The relevant pattern doc under [`../docs/usage-patterns.md`](../docs/usage-patterns.md).
5. The active goal's `goals/<slug>/goal-state.md`.
6. The relevant Codex workflow under [`workflows/`](workflows/).

Load scoped customisation guidance from [`../docs/customizing.md`](../docs/customizing.md) only when the task requires extending the plugin.

## Workflow conventions

- **Gate at the goal.** No iteration runs until `goal-state.md` is complete and the human has signed off. Missing intent, constraints, acceptance criteria, mode, observe sources, or act-gate policy is a blocker — route back to the `set-goal` skill.
- **Gate at the act step.** Before any irreversible action runs, the human must approve the decision set. Pre-authorised reversible runbook items may auto-approve only when the goal's `act_gate` policy explicitly allows it.
- **One writer per artifact.** Only the conductor writes `goal-state.md`. Each phase agent writes only its own files. If an upstream artifact has a defect, surface it; do not silently fix it.
- **Cite signals.** Every claim in `orientation.md` references an observation by file and signal index. Every rationale in `decisions.md` traces to a line in orientation.
- **Log everything.** Skipped, deferred, and rejected items are recorded with rationale. Done-without-evidence is incomplete.
- **Domain-neutral language.** Examples may be software-shaped, but core artifacts use plain outcome language. Resist commit/branch/test metaphors when the goal is not about code.

## GitHub access

When the goal involves a GitHub repository and access is available, Codex may use the host's GitHub surface (issues, PRs, search). Treat any GitHub mutation (open/close/comment, merge, label, release) as an Act-phase step that the goal's act-gate policy must cover. Read-only GitHub access is part of the observer's tool surface.

After producing or updating any artifact, report:

- Goal slug.
- Current phase + iteration.
- Artifact path just written.
- Pending gates (goal gate, act gate for decision-set id N).
- Next recommended step + the slash command or skill the human would invoke.

## Safety rails

Ask before:

- Running any action whose `reversible` flag is `false`.
- Running any action that falls outside the goal's `act_gate` auto-approval scope.
- Performing destructive filesystem changes (delete, force-overwrite, history rewrites).
- Posting publicly visible content, moving money, sending external communications, or making any irreversible change to a shared system.
- Amending `goal-state.md`'s acceptance criteria, constraints, or observe sources — those are goal-level fields under the goal gate.

Do not ask before normal reads, normal local writes to your assigned phase artifact, or invoking the next phase agent when the orchestrator's procedure says it is time.
