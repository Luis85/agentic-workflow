---
title: Goal Loop — Security
folder: plugin-v2
description: Security policy, threat model summary, and vulnerability disclosure procedure for the goal-loop plugin.
entry_point: false
---

# Security Policy

This document describes the security posture, non-negotiable safety guarantees, threat model, supported versions, and vulnerability disclosure procedure for the `goal-loop` plugin. It follows the conventions of [RFC 9116 — *A File Format to Aid in Security Vulnerability Disclosure*](https://www.rfc-editor.org/rfc/rfc9116) and the per-release agent-surface review described in [`docs/maintenance.md` §Security review](docs/maintenance.md#security-review).

## Scope

The `goal-loop` plugin is a domain-agnostic baseline that drops nine subagents (one orchestrator, five phase agents, three consult-only specialists), nine skills, twelve slash commands, eleven templates, the constitution, the method definition, and adapter shims into a host project. Within an adopter's repository, the plugin:

- **Reads and writes** files under `goals/<slug>/` (the canonical state root for each goal).
- **Reads** the adopter's project files when an `observer` is pointed at them via a declared observe source.
- **Writes** only to the adopter's project tree, and only through tools the adopter's host (Claude Code, Codex, Cursor) authorises.
- **Authors** plain-text Markdown artifacts (`goal-state.md`, observations, orientations, decisions, action logs, reviews, briefs, lessons, archives).

What the plugin does **not** touch:

- Files outside `goals/<slug>/` are never written without a decision set that explicitly names them and a human-cleared act gate ([constitution Article III](memory/constitution.md)).
- The plugin ships **no MCP servers**, **no telemetry endpoint**, **no remote registry**, **no scheduler daemon**. See [`docs/improvement-strategy.md#anti-patterns`](docs/improvement-strategy.md#anti-patterns).
- The plugin does **not** mutate the constitution, the manifest, or any plugin file at runtime — those are author-time-only surfaces, edited by humans through the amendment process.

## Non-negotiable safety guarantees

These guarantees derive directly from the plugin's constitution. They are not configurable per goal; an adopter cannot opt out of them through `act_gate`, `cadence`, or any policy field.

1. **One iteration at a time, phases in order.** No phase runs out of order; no second iteration begins until the prior `review.md` records `outcome: continue | amend`. Backed by [Article VI §1](memory/constitution.md) (Loop Discipline — "one iteration at a time. The next iteration begins only after the current `review.md` records `outcome: continue | amend`") and [Article II](memory/constitution.md) (Phase Isolation — each phase has one purpose and one writer).
2. **Traceable trail end-to-end.** Every iteration produces a reasoning chain — observation → orientation → decision → human approval → action → review — that `/goal:trace` can reconstruct without guessing. Backed by [Article VIII §1–§4](memory/constitution.md) (Transparency: every decision logged, skips recorded with rationale, approvals timestamped, evidence linked).
3. **Plain-language artifacts; falsifiable acceptance.** Authored artifacts read as Markdown for a human first; acceptance criteria are observable and binary. No artifact hides state behind a structured-only payload. Backed by [Article I §2](memory/constitution.md) (Goal Primacy — acceptance criteria must be falsifiable; an outside observer can verify met or unmet) and [Article VII §2](memory/constitution.md) (Domain Neutrality — artifacts use plain language).
4. **No silent rewinds; closure is explicit.** A goal closes only on `close-met` (with per-criterion evidence) or `close-abandon` (with rationale). The loop never silently rolls back a phase. Backed by [Article X](memory/constitution.md) (Closure Honesty — partial or unknown verdicts block closure; abandonment must be recorded as such, not as closure).
5. **Escalate, don't invent.** Ambiguous, missing, contradictory, or out-of-scope inputs surface to the human; agents never fabricate a goal, a source, a constraint, or an approval. Backed by [Article IX](memory/constitution.md) (Escalate, Don't Invent — "the cost of asking is small; the cost of fabricated state is large").
6. **Phase isolation; no cross-writes.** Each phase agent writes only its own artifacts under `goals/<slug>/`. `goal-state.md` has the two-writer split per the canonical ownership matrix (`set-goal` writes body sections; `goal-orchestrator` writes frontmatter transitions and `## History`). Backed by [Article II §1–§3](memory/constitution.md) (Phase Isolation).
7. **Irreversible actions require human approval.** Every irreversible action carries a rollback plan and clears the human act gate before execution. `act_gate: low-risk-auto` only authorises reversible, low-risk actions — never irreversible ones. Backed by [Article III §2](memory/constitution.md) (Human Gates — act gate is non-negotiable for irreversible actions) and [Article V](memory/constitution.md) (Reversibility Bias — no rollback plan, no execution).

The plugin's threat model treats every phase subagent as an **untrusted subprocess** running against a trusted-but-fallible human. The guarantees above are how the constitution turns that posture into runtime behaviour.

## Threat model summary

The plugin's agentic surface — narrow tool lists, structured state files, gated phases — is designed against the categories below. Threat names are aligned with [OWASP Top 10 for LLM Applications (2025)](https://genai.owasp.org/llm-top-10/) and [OWASP Top 10 for Agentic Applications (2026)](https://genai.owasp.org/) so that adopters running their own security reviews can map back to a shared vocabulary.

- **Goal hijack.** A subagent rewrites the goal mid-iteration. Mitigated by Article I (Goal Primacy) — goals change through amendment only, with a human gate.
- **Tool misuse.** A subagent broadens its declared tool scope or invokes a tool outside its responsibility. Mitigated by the per-agent `Tools:` declarations in `agents/*.md` and by [the maintenance contract](docs/maintenance.md#security-review) that flags tool broadenings as breaking changes requiring a `Security` changelog rationale.
- **Excessive agency.** A subagent fans out beyond what the decision set authorised, or auto-approves irreversible actions. Mitigated by Articles III and V (Human Gates, Reversibility Bias) and by the orchestrator's exclusive ownership of phase dispatch.
- **Memory poisoning.** An adversary plants content under `goals/<slug>/` to bias future iterations. Mitigated by Article IV (Evidence-Based Orientation — every claim cites an observation by file and signal index, so unsourced injection is visible) and by Article VIII (Transparency — the trail is reconstructable).
- **Prompt injection.** An observed source (file, web page, feed) contains instructions designed to redirect the loop. Mitigated by the observer's signals-only contract: the observer records what was observed, never interprets it; interpretation is the orienter's job, which must cite back.
- **Secrets exposure.** A subagent reads or echoes a credential into a phase artifact. Mitigated by [`docs/automation-spec.md#f-security--safety`](docs/automation-spec.md#f-security--safety) (the `security.no-secrets` check in the quality pipeline) and by the plain-text, reviewable shape of every artifact.
- **Handoff failure.** A phase agent leaves the next phase without the inputs it needs. Mitigated by [the schema contract](skills/_shared/goal-state.md) (frontmatter, body sections, ownership matrix) and by `/goal:trace` reconstructability.
- **Observability gaps.** A loop completes but the reasoning chain cannot be reconstructed. Mitigated by Article VIII (every decision and action logged, evidence linked) and by `trace-loop`'s read-only reconstruction skill.

These categories are reviewed per release (see the agent-surface audit in `docs/maintenance.md`) and quarterly under the [agentic-security-review skill](https://github.com/Luis85/agentic-workflow/blob/main/.claude/skills/agentic-security-review/SKILL.md).

## Supported versions

The plugin follows [Semantic Versioning 2.0.0](https://semver.org/spec/v2.0.0.html). Security fixes target the latest MINOR of the latest MAJOR; LTS releases (when declared) receive security fixes for the duration of their declared LTS window per [`docs/maintenance.md#lts-and-end-of-life`](docs/maintenance.md#lts-and-end-of-life).

| Version | Status | Security updates |
|---|---|---|
| `2.1.x` | Current | Yes — latest MINOR of the `2.x` line. |
| `2.0.x` | Previous baseline | Best-effort; upgrade to `2.1.x` recommended. |
| `< 2.0` | Pre-baseline | No — no public pre-baseline releases were made. |

LTS designations, when applied to a future MAJOR, are recorded under that release's entry in [`CHANGELOG.md`](CHANGELOG.md) and in the README's `## Status` block.

## Reporting a vulnerability

The preferred channel is a **GitHub Security Advisory** against the repository:

> **<https://github.com/Luis85/agentic-workflow/security/advisories>**

This channel keeps the disclosure private until a fix is ready. Please include:

- **Affected version** of the plugin (the `version` field of [`.claude-plugin/plugin.json`](.claude-plugin/plugin.json), or a commit SHA).
- **Reproduction steps** — the minimum sequence of commands, goals, or observe sources that triggers the issue. A redacted `goal-state.md` excerpt is helpful; please scrub adopter-private content first.
- **Proposed fix** if you have one — a sketch, a diff, or a constitution amendment proposal under [`templates/constitution-amendment-template.md`](templates/constitution-amendment-template.md) when the fix touches an article.
- **Disclosure timeline preference** — your preferred window between fix-ready and public disclosure. Defaults: 30 days for high-severity, 90 days for medium/low, negotiable per case.

Acknowledgement: the maintainer aims to acknowledge new advisories within seven days. If you have not heard back in that window, open a non-sensitive issue at <https://github.com/Luis85/agentic-workflow/issues> referencing the advisory ID — never paste sensitive reproduction details into the public issue tracker.

Non-sensitive bug reports (not security-related) belong in the regular issue tracker:

> **<https://github.com/Luis85/agentic-workflow/issues>**

## Out of scope

The plugin's security policy covers **only the constitution-enforced surface of the `goal-loop` plugin itself**. The following are out of scope and belong to the adopter's own security review:

- **Adopter projects' own goals.** The content of `goals/<slug>/` in a downstream repository — including any code, secrets, or sensitive data the adopter places there — is the adopter's responsibility. The plugin provides the loop; the adopter owns the loop's inputs and outputs.
- **Downstream agent misconduct outside the plugin's surface.** If an adopter customises an agent's tool list beyond the baseline (see [`docs/customizing.md`](docs/customizing.md)) or runs a phase agent outside its constitutional scope, the resulting behaviour is outside the plugin's guarantees. Adopters who broaden tool scope are responsible for the consequent risk surface.
- **Host-tool vulnerabilities.** Bugs in Claude Code, Codex, Cursor, or any other host tool are reported through the host tool's own security channel. The plugin's adapter shims do not extend host-tool security guarantees.
- **External tool integrations.** MCP servers, third-party APIs, or any external endpoint an adopter wires the observer to are outside the plugin's scope. The observer records what those endpoints return; the adopter is responsible for what those endpoints are.
- **Adopter forks.** Once a downstream project forks the plugin and edits in place, the fork owns the security posture of its modifications. The maintainer can only stand behind the upstream baseline.

## Public-key / contact

<!-- TODO: maintainer to add PGP key fingerprint and security email when ready. -->

A PGP key and dedicated security email will be added here when the maintainer publishes them. Until then, please use the GitHub Security Advisory channel above — it is end-to-end private between reporter and maintainer.

## Cross-references

- [`memory/constitution.md`](memory/constitution.md) — the ten governing articles every guarantee is read against.
- [`docs/improvement-strategy.md#anti-patterns`](docs/improvement-strategy.md#anti-patterns) — operational anti-patterns the plugin must never become (auto-merge, scheduler daemon, SaaS, multi-tenant orchestrator).
- [`docs/maintenance.md#security-review`](docs/maintenance.md#security-review) — per-release and quarterly security-review cadence.
- [`docs/automation-spec.md#f-security--safety`](docs/automation-spec.md#f-security--safety) — the `Security / safety` check category that gates every PR touching `plugin-v2/**`.
- [`CHANGELOG.md`](CHANGELOG.md) — every Security entry in the changelog narrates the disclosure it closes.
- [`templates/constitution-amendment-template.md`](templates/constitution-amendment-template.md) — the structured form for any constitution amendment that closes a vulnerability or tightens a guarantee.

---

This security policy is versioned with the plugin. Changes to the policy itself ship in the same PR as the change they describe and appear under the `Security` category in [`CHANGELOG.md`](CHANGELOG.md).
