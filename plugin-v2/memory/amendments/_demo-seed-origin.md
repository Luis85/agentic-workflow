---
title: Demo-seed origin marker — convention reference (not an amendment, not the cited artifact)
folder: plugin-v2/memory/amendments
description: Convention reference for the demo-seed origin marker. The actual cited artifact is per-goal at `goals/<slug>/amendments/_demo-seed-origin.md` — this file documents what that marker means and the template demo writes from. Distinguishes demo-signed goals from human-signed goals; preserves Article III §1 auditability.
entry_point: false
---

# Demo-seed origin marker — convention reference

This file is **not an amendment** to the constitution. It is **also not the artifact** any `## History` row directly cites — those rows cite a per-goal copy at `goals/<slug>/amendments/_demo-seed-origin.md` (goal-local so trace/export resolve it cleanly from the goal folder, per the canonical artifact-path convention in [`../../skills/_shared/goal-state.md`](../../skills/_shared/goal-state.md) §"Per-goal artifact map").

This page is the **convention reference** — what the marker means, why it exists, and the body content `/goal:demo` writes into each per-goal copy. Adopters and auditors land here when they want to understand the demo-seed origin convention without opening a specific goal's marker.

## Why this file exists

[Article III §1](../constitution.md) (Human Gates) requires the human to sign off on the goal definition before iteration 1 begins. `/goal:demo` is the first-touch flow: it scaffolds `goals/<slug>/` from a verified seed (`examples/hello-loop/goal-state.md`) and sets `goal_signed_off: true` programmatically — there is no human goal-gate interview during a demo.

A naive scaffold would write a `goal-state.md` whose `goal_signed_off: true` is indistinguishable from one a human approved. That breaks [Article VIII §1](../constitution.md) (Transparency) — the trail no longer reconstructs the reasoning end-to-end, because the goal-gate step has no auditable origin.

The fix is the [demo-seed origin row in `## History`](../../commands/goal/demo.md): the first row of every demo-scaffolded goal points at *this* file. A reader walking the audit trail back to its origin lands here, sees the demo-seed framing, and knows the goal was pre-signed by `/goal:demo`, not by a human approver.

## What the row looks like

```
| 0 | scope | <iso-timestamp> | <iso-timestamp> | amend | amendments/_demo-seed-origin.md |
```

- `iteration: 0` — pre-iteration scope state, owned by `set-goal` semantics (the demo bypasses the live `set-goal` skill but inherits its `scope`-state contract).
- `phase: scope` — canonical pseudo-phase, see [`docs/method.md`](../../docs/method.md) §"The four phases" rows for `scope` and `closed`.
- `outcome: amend` — the canonical four-value enum (`continue | close-met | close-abandon | amend`). The demo origin is treated as an amend-shaped transition: the seed *amends* the empty-goal state to a signed-but-not-human-approved state.
- `artifact: amendments/_demo-seed-origin.md` — goal-relative per the canonical `## History.artifact` rule (relative to `goals/<slug>/`). The file lives on disk at `goals/<slug>/amendments/_demo-seed-origin.md` (a per-goal copy written by `/goal:demo`).

## What it does NOT mean

- It does **not** amend the constitution. The constitution's Amendment Process ([§Amendment process](../constitution.md)) requires a filled instance of [`templates/constitution-amendment-template.md`](../../templates/constitution-amendment-template.md). This file is named with a `_` prefix so it sorts to the top of `ls memory/amendments/` and is visually distinct from real amendments.
- It does **not** retroactively grant `goal_signed_off: true` the legitimacy of a human signature. The `demo_seed: true` frontmatter field on the scaffolded `goal-state.md` is the canonical marker that the goal has not been human-signed. [`/goal:amend`](../../commands/goal/amend.md) refuses to clear `demo_seed: true` silently — promoting a demo to a real goal requires a recorded amendment under this directory (a real amendment, not this marker).

## Constitutional anchor

This file is auditability scaffolding for [Article III §1](../constitution.md) (goal gate is non-negotiable) and [Article VIII §1](../constitution.md) (the trail reconstructs end-to-end). It is referenced by:

- [`commands/goal/demo.md`](../../commands/goal/demo.md) — the command that emits the row.
- [`commands/goal/amend.md`](../../commands/goal/amend.md) — the command that refuses to clear `demo_seed: true` silently.
- [`skills/_shared/goal-state.md`](../../skills/_shared/goal-state.md) — the schema that declares `demo_seed` as orchestrator-owned frontmatter.

## See also

- [`README.md`](README.md) — the amendment log index (real amendments only).
- [`../../templates/constitution-amendment-template.md`](../../templates/constitution-amendment-template.md) — the shape a real amendment takes.
- [`../../examples/hello-loop/goal-state.md`](../../examples/hello-loop/goal-state.md) — the seed the demo copies.
