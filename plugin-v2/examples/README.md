---
title: Goal Loop — Examples
folder: plugin-v2/examples
description: Worked artifact sets demonstrating the Goal Loop in two canonical patterns.
entry_point: true
---

# Goal Loop — Examples

> Three worked artifact sets, one per common pattern. Each is a snapshot of what `goals/<slug>/` looks like after a real run. The artifacts are illustrative — copy the shape, not the data.

## Examples

| Example | Pattern | Narrative |
|---|---|---|
| [`hello-loop/`](hello-loop/) | One-shot, self-referential — the seed for [`/goal:welcome`](../commands/goal/welcome.md)'s hello-world path | [`../docs/getting-started.md`](../docs/getting-started.md) |
| [`issue-resolution/`](issue-resolution/) | One-shot, bounded | [`../docs/examples/issue-resolution.md`](../docs/examples/issue-resolution.md) |
| [`daily-brief/`](daily-brief/) | Recurring, awareness | [`../docs/examples/daily-brief.md`](../docs/examples/daily-brief.md) |
| [`policy-review/`](policy-review/) | Non-software walkthrough — public-policy consultation | [`../docs/examples/policy-consultation.md`](../docs/examples/policy-consultation.md) |

Each example folder marks itself with an `EXAMPLE — do not consume` notice. Do not point a live orchestrator at these directories — they are reference shapes, not active goals.

## Portfolio index

- [`INDEX.md`](INDEX.md) — worked example of [`../templates/goal-archive-template.md`](../templates/goal-archive-template.md), populated with the four shipped example goals above. In a real adopter's project the equivalent file lives at `goals/INDEX.md` and is owned by `goal-orchestrator`.

## Template-specific examples

Single-file worked examples that demonstrate a template's shape without a full per-goal artifact set:

- [`lessons-example.md`](lessons-example.md) — worked example of [`../templates/lessons-template.md`](../templates/lessons-template.md), filled from the closed `wiki-redirect-fix` goal (the `issue-resolution/` folder above).
- [`constitution-amendment-example.md`](constitution-amendment-example.md) — worked example of [`../templates/constitution-amendment-template.md`](../templates/constitution-amendment-template.md), proposing a canonical-enum lock as a constitutional clause.
- [`session-goal-example.md`](session-goal-example.md) — worked example of [`../templates/session-goal-template.md`](../templates/session-goal-template.md), filled for a session-scoped intent.

## What to copy

Use these examples when:

- Starting a new goal of the same pattern — copy `goal-state.md` and edit intent, constraints, acceptance criteria, sources to match.
- Reviewing whether your own artifacts hit the contract — compare against the example's frontmatter, evidence trail, and gate handling.
- Onboarding a colleague to the plugin — walk them through a complete iteration without running one.

What not to copy:

- The data. The redirect counts, error rates, and follow-up issues are fictional.
- The decision math. Real impact / confidence / cost ratings are domain-specific.
- The act-gate policy values. They are example shapes; your goal's policy is yours.

For the method itself, see [`../docs/method.md`](../docs/method.md). For pattern selection, see [`../docs/usage-patterns.md`](../docs/usage-patterns.md).
