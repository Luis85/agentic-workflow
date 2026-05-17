---
title: Session goals vs. iteration goals
folder: plugin-v2/docs
description: When to use /create-goal (session-scoped guardrails for one sitting) vs. /goal:start (iteration-scoped Goal Loop with full audit chain). Side-by-side comparison + pick-by-scenario.
entry_point: false
---

# Session goals vs. iteration goals

> The plugin ships **two different goal surfaces** that share a name but solve different problems. Pick wrong and you either fight the ceremony of the Goal Loop on a one-sitting task, or you under-instrument a multi-iteration goal and lose the audit trail.

## The one-paragraph framing

A **session goal** is a guardrail for one sitting with an agentic tool. It keeps Claude / Codex / Cursor focused on what the user wants the *current session* to produce, and the tool stops the assistant when the stop condition is met. No phases, no act gate, no `goals/<slug>/` state folder. Authored by `/create-goal`, activated by `/set-goal`.

An **iteration goal** (a Goal Loop goal) is the contract for a multi-iteration decision or delivery cycle. It carries falsifiable acceptance criteria, declared observe sources, an act-gate policy, and produces a full audit chain (observation → orientation → decision → approval → action → review). Authored by `/goal:start`, driven by `/goal:run` or per-phase commands.

They are **distinct concepts that the plugin ships side-by-side** because both are needed for different work shapes. Some sessions wrap *into* an iteration loop; the two compose cleanly.

## Side-by-side comparison

| Dimension | **Session goal** (`/create-goal`) | **Iteration goal** (`/goal:start`) |
|---|---|---|
| **Time horizon** | One sitting (minutes to hours) | One to many iterations (hours to weeks) |
| **State location** | `session-goals/<slug>.md` (one file per goal) | `goals/<slug>/` (folder with sub-artifacts per phase) |
| **Lifecycle** | Single file; activated, then cleared at session end (or via `/set-goal --clear`) | `draft → active → (paused\|blocked\|active) → done\|cancelled` with `## History` row per phase transition |
| **Stop condition** | Observer-checkable sentence ("PRD section X populated and signed off") — the tool honours it for the rest of the session | Acceptance criteria (falsifiable, EARS-shaped); loop closes on `close-met` / `close-abandon` |
| **Phases** | None | Five phases (Observe → Orient → Decide → Act → Review) plus pseudo-phases `scope` and `closed` |
| **Gates** | None (no human-in-the-loop ceremony) | Two non-negotiable gates (goal gate + act gate); others opt-in per goal |
| **Artifacts produced** | The session-goal file only | Observation files, orientation, decision sets, action logs, reviews, history, optional brief / lessons / trace exports |
| **Audit chain** | The active goal directive; no per-decision trail | Full reasoning chain reconstructible via `/goal:trace` |
| **Tool integration** | Native `/goal` stop-hook in Claude Code; `SESSION-GOAL.md` in Codex; `.cursor/rules/session-goal.mdc` in Cursor | Slash-command namespace `/goal:*` driven by the orchestrator + phase subagents |
| **Author skill** | [`create-goal`](../skills/create-goal/SKILL.md) | [`set-goal`](../skills/set-goal/SKILL.md) |
| **Activation skill** | [`activate-goal`](../skills/activate-goal/SKILL.md) (cross-tool adapter) | n/a — orchestrator dispatches phase work directly |
| **Amendment process** | Re-author with `/create-goal <slug>` | Structured amendment via `/goal:amend` (re-runs goal gate; records `outcome: amend` in `## History`) |
| **Death-spiral caps** | None | Three hard-stop caps (`max_iterations`, `max_consecutive_rejects`, `max_failed_acts`) |
| **OODA mapping** | n/a (no decision cycle) | Boyd's Observe → Orient → Decide → Act, with Review added for explicit closure |

## When to use which — by scenario

### Pick `/create-goal` (session goal) when

- **You're starting a one-sitting drafting task** — "draft a PRD for feature X by end of session". You want the assistant to stay on rails until the PRD exists and is signed off, then stop.
- **You're pairing with an agent on focused exploration** — "find every reference to `ServiceX` in the repo and produce a migration plan". One sitting, one deliverable, no audit chain needed.
- **You're using the plugin from Cursor or Codex** without the full Claude Code stack — the cross-tool activation surface is the value, the Goal Loop ceremony would be overkill.
- **The stop condition is observable in the current session's outputs** — a file exists, a section is populated, a build passes. No external observe sources needed.

### Pick `/goal:start` (iteration goal) when

- **You're running a decision cycle that needs evidence cited per claim** — incident triage, release readiness, regulatory review, anything where the audit trail is itself part of the deliverable.
- **The goal will span multiple iterations** — bounded problems with several Observe → Act cycles before closure (issue resolution, multi-step migrations, anything where a single pass cannot satisfy acceptance).
- **You want explicit human gates** — irreversible actions require the act gate; high-stakes decisions need a recorded approver per action.
- **The work is recurring** — daily briefs, continuous awareness loops, cadence-driven monitoring. The Goal Loop's `mode: recurring` + cadence wiring is the right fit.
- **You need the trail to survive the session** — others will inspect the artifacts later (a reviewer, an auditor, a future you returning to the goal a week later). The `goals/<slug>/` folder is the durable surface.

### When they compose

A single iteration goal can run **inside** a session goal. Example: the session goal is "ship the v2.3 release"; activated via `/set-goal`. Inside the session you `/goal:start release-v2-3` to drive the release-readiness iteration loop, which carries its own acceptance criteria and act gates. The session goal stops the session when the release is shipped; the iteration goal stops the loop when its acceptance criteria are met. The two surfaces operate at different layers and do not conflict.

## Common confusions

- **"Are session goals less audited?"** — Yes, by design. A session goal is a focus directive, not a contract for evidence. If you want the audit chain, use an iteration goal.
- **"Can I convert a session goal to an iteration goal?"** — Not automatically. The two have different shapes. If a session-goal task grows into a multi-iteration problem, run `/goal:start <new-slug>` and cite the session goal as the originating context.
- **"Why two different `goal` namespaces?"** — Historical (the Claude Code `/goal` stop-hook predates the Goal Loop plugin) and ergonomic (the session-goal surface is intentionally tool-portable; the Goal Loop is plugin-native). The plugin commits to keeping them distinct: `/create-goal` and `/set-goal` are top-level; `/goal:*` is the iteration namespace. See [the `commands/goal/README.md`](../commands/goal/README.md) for the iteration slash-command roster.
- **"Which one does `/goal:demo` exercise?"** — Iteration goal. The demo scaffolds a Goal Loop goal under `goals/hello-loop/` and drives one iteration end-to-end. There is no session-goal equivalent of `/goal:demo`.

## See also

- [`first-five-minutes.md`](first-five-minutes.md) — the 90-second on-ramp; exercises the iteration-goal surface via `/goal:demo`.
- [`method.md`](method.md) — the canonical Goal Loop method definition.
- [`session-goal-best-practices.md`](session-goal-best-practices.md) — when each session-goal shape works best (drafting, exploration, paired work).
- [`../skills/create-goal/SKILL.md`](../skills/create-goal/SKILL.md) and [`../skills/activate-goal/SKILL.md`](../skills/activate-goal/SKILL.md) — the session-goal author + activator skills.
- [`../skills/set-goal/SKILL.md`](../skills/set-goal/SKILL.md) — the iteration-goal author skill.
- [`glossary.md`](glossary.md) §"Session goal" and §"Goal" — the two definitions in their canonical lookup.
