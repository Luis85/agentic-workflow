---
title: Rule Engine POC — Strategic Positioning & JTBD
status: draft
phase: discovery / frame
author: product-strategist
inputs:
  - docs/specorator-product/product.md
  - docs/specorator.md
  - docs/backlog/501-idea-goal-oriented-orchestrator-plugin-research-design-plan.md
  - docs/backlog/502-idea-ooda-loop-plugin-observe-orient-decide-act.md
  - pattern source: Reddit thread on AI fact-checking — "llm extracts, rules decide"
---

# Rule Engine POC — Positioning & JTBD

## 1. Positioning shift for Specorator

Today's mission line (`docs/specorator-product/product.md`): *Specorator helps humans build software with AI agents without surrendering intent, traceability, or quality gates.* The current value prop is "file-based operating system for agentic software delivery: specs first, role-scoped agents, quality gates, traceability in plain Markdown." Determinism already shows up *around* the agents (verify gate, EARS-to-test mapping, RTM) — not *inside* their decisions.

A deterministic rule layer extends that mission into the decision surface itself. The pattern — **LLM extracts structured flags; a rule engine produces verdicts and recommended actions** — converts judgment from an opaque model call into an auditable, replayable artifact. It is the same logic Specorator already applies to specs (`code is an artifact of the spec`) applied one layer up: **verdicts are artifacts of rules, not artifacts of model mood.**

Elevator pitch shift:

- **Before:** "Spec-driven workflow for building software with AI agents, with quality gates around the agents."
- **After:** "Spec-driven workflow for building software with AI agents, with quality gates *inside* the agents — every agent decision is a rule firing on extracted flags, replayable, diff-able, and reviewable like code."

This sharpens the "auditable / governance / enterprise evaluator" arc on the product ladder (Layer 3 runtime extensions) without weakening the Layer 0 Markdown-first story. The rule pack itself becomes a Markdown + JSON artifact.

## 2. Candidate JTBD statements

Format: *When [situation], I want to [motivation], so I can [outcome].* Marked `TBD — assumption` until validated by user-researcher.

1. **Reviewer / approver JTBD (rule engine):** When an AI agent recommends an action that touches code, a release, or a customer, I want every recommendation to come with the rule that fired and the flags that triggered it, so I can approve, override, or escalate without re-reading the entire model trace. *(Forces — Push: agent decisions feel opaque; Pull: replayable verdicts; Anxiety: silently approving a bad call; Habit: scrolling chat history.)* `TBD — assumption`
2. **Orchestrator-author JTBD (OODA Decide quadrant):** When I run a continuous OODA loop across my projects, I want the Decide step to produce identical verdicts for identical Orient flags, so I can trust the daily brief enough to automate the Act quadrant on low-risk classes. *(Push: non-reproducible recommendations; Pull: scheduled auto-act; Anxiety: model drift between runs; Habit: re-reading every brief in full.)* `TBD — assumption`
3. **Enterprise-evaluator JTBD (governance):** When I evaluate an agentic workflow for adoption, I want to see which decisions are governed by deterministic rules vs. raw model judgment, so I can map the system to my existing change-control and audit regime. *(Push: compliance teams reject "LLM said so"; Pull: rule packs map to controls; Anxiety: ungoverned autonomy; Habit: blocking adoption outright.)* `TBD — assumption`

## 3. North Star metric candidates

| Candidate | Definition | Leading? | Understandable? | Actionable? | Measurable? |
|---|---|---|---|---|---|
| Explainable actions per loop | % of Act-phase actions that carry a (rule_id, flag_set) provenance pair | yes | yes | yes — rule coverage drives it | yes |
| Rule coverage of Orient flags | % of distinct flags emitted by Orient that have ≥ 1 rule consuming them | yes | medium | yes | yes |
| Verdict reproducibility rate | % of (flag_set → verdict) pairs that are identical across two consecutive runs on the same input | yes | yes | yes — surfaces rule gaps and model drift | yes |

**Recommendation: Verdict reproducibility rate.** It directly tests the pattern's promise ("more stable than letting the model judge"), it falsifies the value prop if it drops, and a low score is a concrete signal to either (a) tighten the rule pack or (b) constrain the LLM extractor schema. Explainable-actions-per-loop is a strong *secondary* — it measures coverage rather than stability. Rule-coverage-of-Orient-flags is a useful internal health metric but is too inside-the-machine to be a North Star.

Current value: `TBD — owner: prototyper` (POC has not produced two-run measurements yet). Target: ≥ 95% on the daily-brief use case; ≥ 99% on release-readiness verdicts (where stability matters more than coverage).

## 4. Adjacent domains and one-line flag schemas

| Domain | Flag schema (1 line) |
|---|---|
| Code review | `{has_test_change: bool, touches_security_path: bool, diff_size_loc: int, breaks_public_api: bool, missing_changeset: bool}` |
| PR approval gate | `{ci_green: bool, codex_review_passed: bool, mergeable_clean: bool, title_conventional: bool, branch_is_topic: bool}` |
| Agentic security review (OWASP) | `{calls_untrusted_tool: bool, reads_user_input_into_prompt: bool, has_egress: bool, can_modify_filesystem: bool, secrets_in_context: bool}` |
| Release readiness | `{rollback_plan_present: bool, changelog_complete: bool, observability_hooks_wired: bool, open_critical_findings: int, fresh_surface_contract_green: bool}` |
| Incident triage | `{severity: enum, customer_impact_pct: float, runbook_match: string|null, on_call_acked: bool, similar_incident_id: string|null}` |
| Fact-checking (origin pattern) | `{claim_type: enum, source_count: int, source_authority_score: float, contradiction_found: bool, recency_days: int}` |

In every row the LLM is the extractor (it reads the diff, the PR, the incident, the article and emits the structured object). The rule pack is deterministic markdown-and-JSON authored by humans and reviewable like any spec.

## 5. Competitive positioning

| Tool | What it optimises for | Where it leaves a gap | Specorator + rule engine wedge |
|---|---|---|---|
| LangGraph | Graph-based agent state machines; flexible control flow | Decisions inside nodes are still LLM-judgment; no first-class rule layer | Decisions are rules, not nodes; verdicts are diff-able artifacts |
| CrewAI | Role-based multi-agent crews | Coordination is the product; auditability of decisions is left to the user | Spec-driven roles already; rule layer adds verdict provenance |
| OpenDevin | Autonomous coding agent | Maximises autonomy; minimises human-readable governance | Specorator already inverts this; rule engine extends the inversion to runtime |
| Inngest Agent Kit | Durable, event-driven agent functions | Strong on durability + observability of *invocation*; thin on governance of *decision* | Rule engine governs the decision; can sit inside an Inngest function |

Differentiated value: **the only file-based, spec-driven workflow where agent decisions are themselves spec'd.** Everything else governs the agent's *plumbing*; this governs the agent's *judgment*.

## 6. Strategic risks

- **Determinism vs. "agentic" tension.** Real risk if framed as "rules replace LLMs." Framing must be "LLM extracts, rules decide" — the LLM keeps the open-ended perception job; the rules keep the bounded judgment job. The line: anything that can be enumerated as a closed-world flag set belongs in rules; anything requiring world-knowledge or language understanding stays with the LLM.
- **Rule-pack maintenance becomes its own product.** If rules drift, the audit trail becomes theatre. Mitigation: rules ship with tests (EARS-style) and live under `specs/`-style traceability — Specorator already has the infrastructure.
- **Scope creep into a full DSL.** Resist. v0 should be JSON-Logic or a tiny declarative subset; a DSL is an ADR-worthy decision, not a POC choice.
- **Pivot flag for Converge phase:** if user research surfaces that adopters want *more* autonomy rather than *more* governance, the Decide-quadrant framing wins but the broader "rule layer for all agents" framing must be re-scoped to opt-in surfaces only (release, security review, PR approval).

## 7. Lean Canvas — riskiest assumption

Skipping the full canvas (internal/template work, no direct revenue model in scope). Riskiest assumption to flag for the critic: **that adopters perceive reproducible verdicts as more valuable than novel recommendations.** If they prefer the model's latest creativity over yesterday's identical answer, the North Star is wrong and the wedge collapses.

## 8. Handoff to user-researcher

Strategic context for upcoming interviews: Specorator's positioning hinges on auditability and human oversight of AI agents. The rule-engine POC is testing whether moving agent *decisions* (not just plumbing) into deterministic, spec'd artifacts is something adopters actively want — particularly enterprise evaluators and reviewers approving agent-recommended actions. Interview targets should include at least one OODA-Decide consumer (daily-brief user), one release-gate approver, and one enterprise evaluator. Validate JTBD #1 and #3 first; #2 depends on the OODA plugin existing.
