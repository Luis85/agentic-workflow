---
id: IDEA-OODA-001
title: OODA Loop Plugin — Observe→Orient→Decide→Act orchestrator for continuous situation awareness
stage: idea
feature: ooda-loop-plugin
status: accepted
owner: analyst
created: 2026-05-13
updated: 2026-05-13
---

# Idea — OODA Loop Plugin

## Problem statement

Developers and small teams using Specorator already have a rigorous feature lifecycle, but they lack a lightweight, repeating rhythm for staying oriented across all active work between feature cycles. Without a structured check-in, project signals — stalled PRs, blocked specs, failing CI, overdue milestones — accumulate silently until they become crises. Today this awareness depends on ad-hoc manual review: the user must remember to scan GitHub issues, read CI dashboards, and cross-reference spec state themselves, then mentally synthesise it all before deciding what to do next. The OODA Loop (Observe → Orient → Decide → Act), originally developed by John Boyd for high-tempo military decision-making, encodes exactly this cycle as a formal pattern suited to operating under uncertainty with incomplete information. Packaging it as a Claude Plugin makes the pattern reusable for any repeating situation-awareness task — daily stand-ups, incident triage, sprint check-ins, release readiness — without ad-hoc prompting each time.

## Target users

- Primary: Solo builder or small product team using Specorator (Layer 0–2) who wants a structured daily or per-sprint situation-awareness rhythm without building it from scratch each time.
- Secondary: Service provider or agency using Specorator to manage multiple client repos who needs a repeatable morning brief or incident-triage trigger per engagement.
- Secondary: Brownfield maintainer who wants a quick daily pulse on open risks and blocked work across a legacy codebase they are incrementally improving.

## Desired outcome

After adoption, a user invokes the plugin (or it fires on a schedule), and within a few minutes receives a concise, prioritised brief that tells them: what is new since last check-in, what is blocked or at risk, and what three to five actions they should take next — with rationale for each. The user spends their first focused minutes acting on high-signal work rather than gathering it. Over time the brief history provides a lightweight audit trail of decisions made and actions taken. Teams using the plugin should find fewer surprises at standups and sprint reviews because the loop surfaces risk proactively.

## Constraints

- Technical — context window: Orient accumulates signals across days; without a persistent summary layer, full brief history will exceed the context window quickly. The design must address how Orient stores and retrieves prior state without re-processing every historical brief.
- Technical — data availability: Observe sources (GitHub API, CI, git log, `specs/*/workflow-state.md`) may be unavailable or unauthenticated in some environments. The plugin must handle missing or partial data sources without failing the entire loop.
- Technical — trust model for Act: The Act phase may dispatch slash commands (`/issue:tackle`, `/spec:start`) or perform writes. These actions are irreversible or shared-state. Per Constitution Article IX, they require explicit user authorisation scoped to each action. Auto-acting on low-risk items is a configurable option, not a default.
- Technical — plugin packaging: The plugin must fit within the v1.0 frozen track taxonomy (ADR-0026). Adding a new first-party track before v1.0 requires a superseding ADR. This idea does not propose a new lifecycle track — it proposes a companion plugin that operates between feature cycles.
- Scope: The primary use-case is the daily project brief for a single Specorator workspace. Multi-workspace federation, external competitive monitoring, and hosted scheduling are out of scope for the initial version.
- Policy: All agent actions must remain within the scoped tool permissions defined in `.claude/settings.json`. The plugin may not broaden agent tool lists without an ADR.
- Time / budget: No fixed deadline at idea stage. The complexity of the Orient memory problem and Act trust model means early iterations should ship a read-only loop (Observe + Orient + Decide, no Act) before adding the Act phase.

## Open questions

> These become the research agenda in stage 2.

- Q1 (D1) — Loop trigger: Should the loop be invoked manually by the user, on a cron/scheduled basis, or triggered by an event (e.g., a new issue, a failed CI run)? What are the operational and trust trade-offs of each trigger mode?
- Q2 (D2) — Observe sources: Should the set of data sources (GitHub issues/PRs, CI status, git log, `specs/*/workflow-state.md`, `roadmaps/`) be hardcoded for the Specorator workspace, or driven by a configurable manifest that the user maintains? What prior art exists for source manifests in agentic observability tools?
- Q3 (D3) — Orient memory: Should Orient be stateless per run (each brief synthesised from scratch), or should it maintain a persistent rolling summary of prior briefs? If persistent, what storage mechanism (a summary file, vector store, structured log) fits within the repo-native, file-based Specorator model without ballooning context?
- Q4 (D4) — Act gate: What is the right default for the Act phase — always prompt the user before any action, allow auto-act on low-risk actions (e.g., labelling an issue), or make the threshold configurable? What trust tiers and risk classifications are needed?
- Q5 (D5) — Brief format: Should the output be a markdown file saved to `briefs/YYYY-MM-DD.md`, an inline chat response, or both? Are there format requirements for downstream consumption (e.g., by the roadmap or portfolio track)?
- Q6 (D6) — Multi-project scope: Should the initial version operate on a single Specorator workspace repo, or span a configured workspace of repos? What are the complexity and performance implications of multi-repo Observe?
- Q7 (D7) — Plugin packaging: Should this ship as a standalone plugin manifest or as a member of an existing Specorator plugin group (see ADR-0036 and the 12 versioned plugin groups)? Does adding it require a new ADR to extend a group or supersede ADR-0026?
- Q8 — Subagent granularity: Should each OODA quadrant be a dedicated subagent with its own `.claude/agents/` file and scoped tools, or a prompt-specialised variant of a general agent? What are the maintenance and composability trade-offs?
- Q9 — Loop iteration semantics: Is a loop iteration "done" after the Act phase completes, after the user confirms the brief, or after user-approved actions have been verified? Should the loop be one-shot per invocation or continuous (re-entering Observe after Act)?
- Q10 — Graceful degradation: If an Observe source is unavailable (no GitHub token, no CI integration), what is the minimum viable brief the loop can still produce? How should absent sources be surfaced to the user?

## Out of scope (preliminary)

- Hosted or cloud-scheduled invocation (cron as a service). The plugin may support local cron config as a convenience, but no server-side scheduling infrastructure is in scope.
- Multi-workspace federation across unrelated organisations or GitHub accounts.
- Competitive intelligence monitoring of external products or markets.
- Real-time streaming updates or persistent background daemon processes.
- Replacing or duplicating any existing Specorator lifecycle stage (Stages 1–11). The OODA loop operates between feature cycles, not inside them.
- Natural language dashboards, charts, or BI-style visualisations of brief history.
- Automatic PR merging or branch deletion in the Act phase (irreversible shared-state actions that require separate authorisation per Constitution Article IX).

## References

- GitHub issue #502 — original proposal (source brief for this idea)
- John Boyd, "A Discourse on Winning and Losing" (1987) — foundational OODA Loop framing
- `docs/specorator.md` — Specorator lifecycle, Stage 1–11 methodology
- `docs/adr/0026-freeze-v1-workflow-track-taxonomy.md` — constraint on new first-party tracks before v1.0
- `docs/adr/0036-adopt-plugin-manifest-standard.md` — plugin group packaging standard
- `agents/operational/` — existing operational bots (related: review-bot, plan-recon-bot); OODA plugin is interactive, not a scheduled-only bot
- `docs/discovery-track.md` — Discovery Track for comparison (pre-Stage-1 ideation, not a continuous loop)
- `specs/*/workflow-state.md` — structured input the Orient subagent will consume

---

## Quality gate

- [x] Problem statement is one paragraph and understandable to a non-expert.
- [x] Target users named.
- [x] Desired outcome stated.
- [x] Constraints listed.
- [x] Open questions captured.
- [x] Scope is bounded — no "boil the ocean" framing.
