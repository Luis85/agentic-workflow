---
title: Goal Loop — Specorator interop
folder: plugin-v2/docs
description: How the goal-loop plugin relates to the parent Specorator workflow. When to use Goal Loop (iteration-bounded decision cycles); when to use Specorator's spec-driven lifecycle (artifact-bounded feature work). They coexist; they do not replace each other.
entry_point: false
---

# Goal Loop — Specorator interop

> Companion to [`method.md`](method.md) (the Goal Loop method), the parent repo's [`AGENTS.md`](../../AGENTS.md) (Specorator's cross-tool context), and [`docs/specorator.md`](../../docs/specorator.md) (Specorator's workflow definition). This doc names the contract between the two: when each fits, when both fit at once, and what state the two systems share (none — by design).

The `goal-loop` plugin lives inside the Specorator repo at `plugin-v2/`, but the two workflows answer different questions. Specorator drives feature development from idea to retro through 11 spec stages with state under `specs/<slug>/`. Goal Loop drives any decision or delivery cycle through OODA iterations with state under `goals/<slug>/`. Adopters can use one, the other, or both — and the most common mature pattern is to run both on the same project.

## When to use Specorator

Pick Specorator (`/spec:start`, `/spec:idea`, …, `/spec:retro`) when:

- You are building a software feature with a recognisable artifact chain (idea → research → requirements → design → spec → tasks → implementation → tests → review → release → retro).
- The work needs EARS-formatted requirements with `REQ-*` IDs, a traceability matrix, and ADR-tracked irreversible decisions.
- You want the 11 stage specialists: `analyst`, `pm`, `ux-designer`, `ui-designer`, `architect`, `planner`, `dev`, `qa`, `reviewer`, `release-manager`, `retrospective`.
- The deliverable is code, code-adjacent docs, or a deployable artifact — and the "done" condition is "the feature ships against its acceptance criteria".
- Cross-stage gates (between requirements and design, between design and spec, between tests and review) are the right rhythm for the work.

Specorator's authoritative definition is [`docs/specorator.md`](../../docs/specorator.md); the cross-tool root is [`AGENTS.md`](../../AGENTS.md) at the parent-repo root.

## When to use Goal Loop

Pick Goal Loop (`/goal:start`, `/goal:observe`, …, `/goal:review`, or `/goal:run` for the full iteration) when:

- The work is a *decision or delivery cycle*, not a software feature — and the OODA tempo (Observe → Orient → Decide → Act → Review) fits better than a stage-by-stage artifact chain.
- You need explicit, human-gated execution at each iteration: a signed goal contract, an act-gate before every Act phase.
- The domain is non-software — operations, research, content production, policy, strategy, regulatory monitoring, incident triage.
- You need a *session-scoped intent* that keeps the assistant on rails for a single sitting — the lightest weight is `/create-goal` + `/set-goal` (session goals, distinct from Goal Loop iteration goals; see [`session-goal-best-practices.md`](session-goal-best-practices.md)).
- You are running a recurring loop (daily brief, weekly stand-up, release-readiness checklist, monitoring sweep) where the same observation → orientation → action cycle repeats on a cadence.

Goal Loop's authoritative definition is [`method.md`](method.md); the cross-tool root is [`../AGENTS.md`](../AGENTS.md) at the plugin root.

## When to use both

The two workflows compose well. Concrete combinations the plugin maintainer has run:

- **Portfolio Goal Loop + per-feature Specorator.** A recurring `goals/project-alpha-oriented/` daily-brief loop keeps the human oriented on Project Alpha as a whole, while `specs/feature-a/`, `specs/feature-b/`, and `specs/feature-c/` each drive a Specorator lifecycle for one feature inside it. The Goal Loop's Observe phase declares `specs/*/workflow-state.md` as an observe-source; the human reads one brief, not nine workflow-state files.
- **Release-readiness Goal Loop + Specorator feature work.** A one-shot `goals/v1.2.3-release-ready/` loop runs Observe → Orient → Decide → Act → Review against a release-readiness checklist (tests green, CHANGELOG updated, sign-offs collected); the underlying feature work proceeds in `specs/v1.2.3-feature-x/` with Specorator. The Goal Loop closes when every checklist item is `met`; Specorator closes when the feature ships.
- **Session goals + Specorator stages.** A `session-goals/finish-stage-7-impl.md` keeps the assistant focused on Stage 7 implementation work for the duration of one coding session; Specorator's `/spec:implement` drives the actual work. The session goal is a discipline layer over the stage, not a replacement for it.

## Sharing state

The two workflows **do not** share state. `specs/` and `goals/` are independent folders with independent schemas, independent ownership matrices, and independent quality gates. A Goal Loop iteration can *observe* a Specorator artifact (declare `specs/<slug>/workflow-state.md` as an observe source; declare a path-glob over `specs/*/requirements.md`) without coupling — the read is a one-way signal, not a bidirectional dependency. Cross-references are by file path only; neither workflow writes into the other's tree.

This is by design. Specorator's spec-driven lifecycle treats specs as the source of truth and code as the artifact; Goal Loop treats `goal-state.md` as the contract and per-iteration artifacts as the trail. Mixing the two state models would weaken both — a goal that owns spec edits would bypass `/spec:requirements`'s EARS discipline; a spec that owns goal-state edits would bypass Article II Phase Isolation.

## Coexistence rules

A small contract holds the two workflows in productive proximity:

- **Different slug spaces.** Never share a slug between `specs/` and `goals/`. `specs/login-redesign/` and `goals/login-redesign/` collide cognitively even though the filesystem does not — pick distinct slugs (e.g., `specs/login-redesign/` + `goals/login-rollout-monitor/`).
- **One-way reads only.** Goal Loop never edits `specs/` artifacts; Specorator never edits `goals/` artifacts. Reads across the boundary are fine and useful; writes are not.
- **Independent quality gates.** Specorator's quality gates live in [`docs/quality-framework.md`](../../docs/quality-framework.md); Goal Loop's gates live in [`memory/constitution.md`](../memory/constitution.md). Neither defers to the other. A goal can use spec-driven quality framing inside its acceptance criteria, but the gates are still Goal Loop's.
- **Act-gate covers cross-tree writes.** When a Goal Loop iteration's Act phase touches `specs/<slug>/` artifacts (e.g., the action is "update the requirements doc per the customer-research findings"), the action spec must declare the affected `specs/<slug>/` paths and obtain explicit user approval at the act gate. The orchestrator does not silently extend write authority across the boundary.
- **Lifecycle independence.** A Specorator feature can ship and retro without a Goal Loop touching it. A Goal Loop can close-met without ever observing a Specorator artifact. Each workflow is fully usable on its own.

## See also

- [`method.md`](method.md) — the Goal Loop method definition.
- [`../AGENTS.md`](../AGENTS.md) — the plugin's cross-tool root context.
- [`../../AGENTS.md`](../../AGENTS.md) — Specorator's cross-tool root context (parent repo).
- [`../../docs/specorator.md`](../../docs/specorator.md) — the Specorator workflow definition.
- [`announcement.md`](announcement.md) — adopter-facing onboarding for the plugin.
- [`tool-adapters.md`](tool-adapters.md) — how the plugin lands in Claude Code / Codex / Cursor; informs how Specorator-using teams adopt Goal Loop alongside.
- [`session-goal-best-practices.md`](session-goal-best-practices.md) — when a session goal fits and when the full Goal Loop fits.
