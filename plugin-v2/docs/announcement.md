---
title: Goal Loop plugin — Announcement
folder: plugin-v2/docs
description: Adopter-facing onboarding announcement for the goal-loop plugin v2.1.0. Explains what it is, what it gives you, who should adopt it, and the migration story for existing Specorator users.
entry_point: false
---

# Goal Loop plugin — Announcement

> **Announcement-voice doc, more direct than the rest of the doc set.** This page is built for the unprepared first reader — pitch and value rather than method. For the methodical introduction, start with [`getting-started.md`](getting-started.md). For the canonical method, see [`method.md`](method.md). For the type map in one read, [`domain-model.md`](domain-model.md). Read those first if you want the contract before the marketing.

## TL;DR

- The `goal-loop` plugin is a domain-agnostic, goal-bounded OODA loop for any decision or delivery cycle — code, content, research, operations, strategy. The method is defined in [`method.md`](method.md).
- One command — `/goal:demo` — scaffolds a sample goal and drives a full Observe → Orient → Decide → Act → Review iteration end-to-end. You can see it work in under two minutes.
- Install by `git subtree` into the plugin root of any project, or as a Claude Code plugin via the standard plugin install path. The plugin manifest is `.claude-plugin/plugin.json`; see [`getting-started.md`](getting-started.md).

## What's new in v2.1

The v2.1 line ships the plugin's first set of hardened guarantees:

- **Hard-stop gates.** Three pre-declared caps (`max_iterations`, `max_consecutive_rejects`, `max_failed_acts`) bound the loop against the three canonical death-spiral shapes (Time / Decision / Act). See [`death-spirals.md`](death-spirals.md) and [`method.md` §"Hard-stop gates"](method.md#hard-stop-gates).
- **Canonical enum lock.** The `status`, `current_phase`, action-log `status`, review `verdict`, History-row `outcome`, and decision `reversible` values are now constitution-bound; [`scripts/check-vocabulary.sh`](../scripts/check-vocabulary.sh) enforces them.
- **OpenTelemetry GenAI trace export.** `/goal:export-trace` emits OTLP-shaped JSON for ingestion into Langfuse / Datadog / Helicone / Arize / Phoenix. Machine-facing sibling of `/goal:trace`.
- **Per-goal health surface.** `goals/<slug>/health.md` rolls a snapshot of counters and trend on each phase transition.
- **Session goals (cross-tool).** `/create-goal` + `/set-goal` produce session-scoped intents that keep the assistant aligned for one sitting — distinct from full Goal Loop iterations.
- **Adapter parity.** Claude Code, Codex (via `.codex/`), and Cursor (via `.cursor/rules/`) all read the same templates and the same contract; the plugin owns no runtime.
- **Worked examples for every canonical pattern.** Five `examples/` artifact sets plus one non-software example cover the canonical usage patterns from [`usage-patterns.md`](usage-patterns.md).

## Who should adopt it

Three personas the v2.1 line is shaped for:

- **The solo operator who wants session-scoped guardrails.** You drive long sessions with Claude Code, Codex, or Cursor; you want the assistant to stay aligned without re-prompting every 20 minutes. Start with `/create-goal` + `/set-goal`. Cost: five minutes.
- **The team running a recurring awareness loop.** You want a daily brief, a weekly stand-up, an incident-triage runbook, or a release-readiness checklist driven with the same discipline every time. Start with `/goal:start <slug>` then `/goal:run <slug>` on cadence. Cost: one iteration to feel the rhythm.
- **The regulated-environment adopter.** You need a method whose audit trail reconstructs every decision (observation → orientation → decision → approval → execution → verification) and whose constitution your compliance reviewer can cite. Read [`constitution-v1-criteria.md`](constitution-v1-criteria.md) for the v1.0 graduation story; the spine (Articles I–X) is already stable enough to pilot against.

## How to try it in 60 seconds

```
/goal:demo
```

That command scaffolds `goals/hello-loop/`, signs the goal gate against a canonical seed (no questions asked), runs one full Observe → Orient → Decide → Act → Review iteration, prints the closing summary, and stops. You will see one goal contract, one observation set, one orientation, one decision set, one action log, one review, and one closing `## History` row. The method's shape is visible from this single artifact tree.

## Migration story for Specorator users

Nothing breaks. Specorator's spec-driven lifecycle, its 11 stages, its `specs/<slug>/` artifact tree, and its quality framework are unchanged by this release. The plugin sits alongside under `goals/<slug>/` and `plugin-v2/`; the two workflows do not share state and do not compete for slugs (see [`specorator-interop.md`](specorator-interop.md) for the coexistence rules). You can adopt the plugin feature-by-feature, goal-by-goal, or not at all — your existing Specorator work stays valid either way.

## Where to file feedback / bugs

[https://github.com/Luis85/agentic-workflow/issues](https://github.com/Luis85/agentic-workflow/issues) — use the `plugin-v2` label so the maintainer can route it. Adoption tracking is voluntary and lives in [`adoption-tracking.md`](adoption-tracking.md).

## What's next

The v2.2 roadmap is shaped around three goals:

- **Constitution v1.0 graduation.** Hit the three criteria in [`constitution-v1-criteria.md`](constitution-v1-criteria.md) — two release cycles without an Article I–III amendment, five adopters with one completed goal closure each, all five canonical patterns shipped (one already done in v2.1).
- **`/goal:diff` and the forensic surface.** A read-only diff between two iterations' artifacts (orientation, decisions, reviews), and a forensic mode for after-action analysis.
- **More pattern examples.** Non-software patterns (research, regulatory monitoring, content production) get worked artifact sets to match the software-centric ones.

See [`improvement-strategy.md`](improvement-strategy.md) for the longer roadmap and the open EP-1 … EP-11 extension points.
