---
title: Goal Loop — Threat model
folder: plugin-v2/docs
description: OWASP-aligned threat model for the goal-loop plugin. For adopters in regulated environments and for security reviewers performing pre-adoption audits.
entry_point: false
---

# Goal Loop — Threat model

The plugin's threat surface is agentic: tool-using subagents read goal state, ingest external observations, propose actions, and execute approved work. This document maps the surface against OWASP's *Top 10 for LLM Applications* (2025) and the emerging *Top 10 for Agentic Applications* (2026), then names — for each category — the threat description, the plugin's exposure in one to two sentences, the mitigations already in place, and the residual risk the adopter must own. Pair this doc with [`non-negotiable-guarantees.md`](non-negotiable-guarantees.md) for the contract level and [`tool-matrix.md`](tool-matrix.md) for the per-agent tool audit. The maintainer's review cadence for the items below lives in [`maintenance.md`](maintenance.md) §"Security review".

## 1. Goal hijack

**Threat.** Prompt injection — embedded inside an observed source — that swaps the goal's `intent`, weakens an acceptance criterion, or relaxes `act_gate` mid-loop. Maps to OWASP LLM01:2025 (Prompt Injection) and Agentic A1 (Goal Manipulation).

**Plugin's exposure.** The `observer` reads external content (URLs, web search results, command output, file contents) and writes the raw signal into `observations/`. The `orienter` then synthesises from those signals. A malicious payload in a signal can address the orienter or decider in natural language.

**Mitigations.**
- [`Article I — Goal Primacy`](../memory/constitution.md): goals change only through structured amendment, never inline (see [Guarantee 4](non-negotiable-guarantees.md)).
- [`agents/observer.md`](../agents/observer.md) records raw quotes without interpretation; the orienter cites observations by file and line so injected content is traceable.
- [`agents/orienter.md`](../agents/orienter.md) §Procedure step 5 forbids the orienter from proposing actions, breaking the "if you read this, do X" attack shape.
- [`skills/set-goal/SKILL.md`](../skills/set-goal/SKILL.md) is the only writer of `## Intent` / `## Constraints` / `## Acceptance Criteria`; the `goal-orchestrator` refuses to edit those fields outside an `amend` outcome.

**Residual risk for the adopter.** Treat any observed source as adversarial input. Curate `observe_sources` to trusted feeds where possible; if untrusted feeds are required (e.g. open-web search), pair them with a domain-pack consult-only agent that pre-screens signals for goal-shaped payloads. The plugin will not auto-detect them.

## 2. Tool misuse

**Threat.** An agent invokes a tool outside its declared `tools:` list, or a tool that was silently broadened. Maps to OWASP LLM05:2025 (Improper Output Handling) and Agentic A2 (Tool Misuse).

**Plugin's exposure.** Each agent declares its tools in frontmatter; the host (Claude Code, Codex, Cursor) enforces the list. Silent broadening at the file level evades that enforcement until a tool tries to use the new capability.

**Mitigations.**
- [`customizing.md`](customizing.md) §"subagent tool-list rule": narrowing is fine, broadening requires an amendment.
- [`maintenance.md`](maintenance.md) §"Security review" runs a per-release agent-surface review for `tools:` drift.
- [`automation-spec.md`](automation-spec.md) §B7 (`verify.tool-list-discipline`) cross-checks declared tools against the verbs in `## Procedure`.
- [`tool-matrix.md`](tool-matrix.md) is the single-page audit reviewers grep.

**Residual risk for the adopter.** If the adopter forks the plugin, the audit cadence becomes the fork maintainer's job. Pin the manifest, snapshot `tool-matrix.md` at adoption time, and diff on every upgrade.

## 3. Excessive agency

**Threat.** An agent acts beyond its phase scope — the `decider` executes, the `actor` re-decides, the `observer` proposes. Maps to OWASP LLM08:2025 (Excessive Agency) and Agentic A3 (Scope Drift).

**Plugin's exposure.** Five phase agents share the loop. Without phase isolation, any one of them could swing across the gate.

**Mitigations.**
- [`Article II — Phase Isolation`](../memory/constitution.md): each phase has one writer; cross-writes are forbidden.
- [`skills/_shared/goal-state.md`](../skills/_shared/goal-state.md) §Ownership matrix names the writer per artifact; phase agents are explicitly listed as read-only on `goal-state.md`.
- Every agent's `## Boundaries` section repeats the rule for its own file set ("never write to `decisions.md`", "never modify `goal-state.md`", etc.).
- [`automation-spec.md`](automation-spec.md) §B5 (`verify.phase-isolation`) flags out-of-scope write paths at PR time.

**Residual risk for the adopter.** Adopter-authored consult-only agents must obey the same rule. Reviewers should run the same grep against any local agents.

## 4. Memory poisoning

**Threat.** Corrupted or tampered `goal-state.md`, `orientation.md`, or `decisions.md` — either by hostile input or by accidental edit — that misleads downstream agents. Maps to OWASP LLM04:2025 (Data and Model Poisoning) and Agentic A5 (Memory Tampering).

**Plugin's exposure.** State files are plain Markdown checked into the adopter's repo. Anything that can write to the working tree can poison state.

**Mitigations.**
- Single-writer ownership ([`skills/_shared/goal-state.md`](../skills/_shared/goal-state.md)) means tampering is detectable: any write outside the matrix is a flagged violation.
- [`Article VIII — Transparency`](../memory/constitution.md): every transition is logged in `## History`; the trail is append-only.
- [`skills/trace-loop/SKILL.md`](../skills/trace-loop/SKILL.md) and the `/goal:trace` command reconstruct each iteration end to end; an inconsistency surfaces as a failed reconstruction.
- [`agents/orienter.md`](../agents/orienter.md) preserves prior orientation under `archive/` before overwriting — history is not lost on tamper.

**Residual risk for the adopter.** The plugin does not sign or hash state files. Adopters in regulated environments should commit state on every transition and rely on Git for tamper-evidence; consider signing commits.

## 5. Prompt injection through observed signals

**Threat.** An external source under attacker control injects instructions into observations — phishing the orienter, the decider, or the human via the brief. Maps to OWASP LLM01:2025 (Prompt Injection) at the indirect / cross-tool variant.

**Plugin's exposure.** `WebFetch`, `WebSearch`, and `Bash`-via-`observer` all bring third-party content into the loop. The orienter reads it; the decider reads the orienter; the human reads the brief.

**Mitigations.**
- [`agents/observer.md`](../agents/observer.md) records raw quotes verbatim and forbids interpretation. Injected instructions land inside a clearly delimited signal block.
- [`agents/orienter.md`](../agents/orienter.md) §Procedure step 5 ("no decisions") and the cite-by-file-and-line rule break the implicit "follow this instruction" chain.
- [`agents/decider.md`](../agents/decider.md) requires rationale to trace to the orientation, not to an observation directly. An injected proposal cannot launder itself through the orientation without showing.
- The human gates ([`Article III`](../memory/constitution.md)) sit between the loop and irreversible action.

**Residual risk for the adopter.** The brief surfaces signals in the human's reading workflow. An adopter rendering briefs into email or chat must sanitise embedded markup (especially links, images, and remote content). Treat brief output as untrusted when it cites untrusted sources.

## 6. Secrets exposure

**Threat.** Credentials, tokens, or PII leak into an artifact and then into version control, a brief, or a trace export. Maps to OWASP LLM02:2025 (Sensitive Information Disclosure).

**Plugin's exposure.** Observations may capture command output (`Bash`), HTTP response bodies (`WebFetch`), or file contents (`Read`). All three can contain secrets.

**Mitigations.**
- [`agents/observer.md`](../agents/observer.md) §Boundaries forbids irreversible commands but does not redact — capture is the failure point.
- [`automation-spec.md`](automation-spec.md) §F1 (`security.no-secrets`) runs `gitleaks` against `plugin-v2/**` on every PR; the same rule is recommended for adopter `goals/<slug>/` trees.
- The plugin ships no telemetry, no remote registry, no hosted service ([`improvement-strategy.md`](improvement-strategy.md) §Anti-patterns #3) — secrets cannot leave the working tree through the plugin itself.

**Residual risk for the adopter.** Configure `gitleaks` (or equivalent) against `goals/<slug>/`. Treat `Bash` and `WebFetch` outputs as potentially sensitive; redact before committing to a public repo. Consider running goals against private credentials in an ephemeral working tree.

## 7. Handoff failure

**Threat.** Phase transitions lose context, produce inconsistent state, or skip a gate during error recovery. Maps to Agentic A6 (Handoff Integrity) and OWASP LLM06:2025 (Excessive Agency variant).

**Plugin's exposure.** The orchestrator updates `goal-state.md` between phases. A crash, partial write, or stale read can leave the loop in a half-state.

**Mitigations.**
- [`Article VI — Loop Discipline`](../memory/constitution.md): phases run in order; skipping requires explicit authorisation.
- [`agents/goal-orchestrator.md`](../agents/goal-orchestrator.md) §Procedure step 7 appends a `## History` row on every transition; an absent row is a detectable gap.
- [`skills/trace-loop/SKILL.md`](../skills/trace-loop/SKILL.md) reconstructs iterations and surfaces inconsistencies as part of `/goal:trace`.
- The status state machine ([`skills/_shared/goal-state.md`](../skills/_shared/goal-state.md) §"Status state machine") prevents invalid transitions.

**Residual risk for the adopter.** If a crash leaves `current_phase` mid-transition, the human must inspect `## History` and the most recent artifact before resuming. The plugin does not auto-recover.

## 8. Observability gap

**Threat.** Actions taken without a logged trail. Maps to Agentic A7 (Audit Blindness) and OWASP LLM09:2025 (Misinformation, when the missing trail leads to false confidence).

**Plugin's exposure.** If an agent runs a tool but does not record the invocation in its artifact, the trail breaks.

**Mitigations.**
- [`Article VIII — Transparency`](../memory/constitution.md): every decision and action is logged; the trail reconstructs the reasoning end-to-end.
- [`agents/actor.md`](../agents/actor.md) §Procedure steps 4–5 require step-by-step logging, including skipped steps with reasons.
- [`templates/action-log-template.md`](../templates/action-log-template.md) names the canonical status enum (`done` | `partial` | `stopped` | `blocked` | `failed`); silent skipping is not a valid terminal state.
- `/goal:trace` reads the full set of artifacts per iteration and reports gaps.

**Residual risk for the adopter.** If the adopter wires custom tools or MCP servers, those calls land outside the plugin's logging surface. The adopter owns trail completeness for off-plugin tool calls.

## 9. Output integrity

**Threat.** An attacker tampers with artifacts after they are written — rewriting an action log, a review verdict, or a `## Human Approval` block. Maps to OWASP LLM03:2025 (Supply Chain) at the artifact level and Agentic A8 (Output Tampering).

**Plugin's exposure.** Artifacts are plain Markdown. Anything with write access to the working tree can edit them.

**Mitigations.**
- Single-writer ownership: the `## Human Approval` section is written exclusively by [`skills/decide/SKILL.md`](../skills/decide/SKILL.md) ([`skills/_shared/goal-state.md`](../skills/_shared/goal-state.md) §"Related ownership"); the actor only reads it.
- Append-only history rows in `goal-state.md` make retroactive edits visible in Git.
- [`Article VIII — Transparency`](../memory/constitution.md) §3 requires timestamps and attribution on human approvals.

**Residual risk for the adopter.** The plugin does not sign or hash artifacts. Adopters can layer Git commit signing, branch protections, and required reviews — but the plugin itself trusts the working tree.

## 10. Supply-chain

**Threat.** An adopter installs the plugin without inspecting the constitution, the tool lists, or the agent boundaries; later, a malicious upgrade ships broader tools or weaker gates. Maps to OWASP LLM03:2025 (Supply Chain).

**Plugin's exposure.** The plugin distributes as files committed to the adopter's repo (no hosted service, no registry — see [`improvement-strategy.md`](improvement-strategy.md) §Anti-patterns #3). The trust boundary is the maintainer's commit history.

**Mitigations.**
- The constitution is in-repo, reviewable by humans.
- [`tool-matrix.md`](tool-matrix.md) is the single page reviewers grep at adoption and at every upgrade.
- [`maintenance.md`](maintenance.md) §Versioning treats tool-list broadenings as breaking (MAJOR) with a security rationale required in `CHANGELOG.md`.
- [`automation-spec.md`](automation-spec.md) §B7 mechanises the check at PR time.

**Residual risk for the adopter.** Inspect every upgrade. Diff `agents/` and `memory/constitution.md` against the version in production before merging. Pin to a specific tag once verified; treat `main` as a candidate, not a release.

## Auditor surface — the "what is this goal actually doing" gap

Threats 7 (handoff failure), 8 (observability gap), and 9 (output integrity) all surface a single auditor-side question: *given a goal folder, can an outside reviewer reconstruct what the goal claims, what it scanned, and why it acted?* The append-only history rows in `goal-state.md` and the `/goal:trace` reconstruction answer the second and third parts mechanically. The first part — *what does this goal claim?* — is harder: `goal-state.md` is the contract, but it is dense, and `observations/` quotes raw signals without naming the source's provenance.

The plugin closes that gap with two short artefacts inspired by the disclosure discipline of AI documentation research. The [`goal-card`](../templates/goal-card-template.md) — patterned on Mitchell et al., *Model Cards for Model Reporting* (FAT* 2019) — is the auditor's elevator pitch: name, owner, purpose, in / out of scope, acceptance summary, known limitations, risks-and-mitigations, reversibility posture, audit trail. One per goal at `goals/<slug>/card.md`. The [`observe-source-datasheet`](../templates/observe-source-datasheet-template.md) — patterned on Gebru et al., *Datasheets for Datasets* (CACM 2021) — declares provenance, freshness, coverage, reliability, biases, access model, privacy stance, and failure mode. One per declared source at `goals/<slug>/sources/<source-id>.md`. Together they sit between the constitution's transparency contract and the reviewer's actual workflow: the card explains what the loop is trying to do; the datasheet explains what the loop is allowed to believe. Backed by [Guarantee 13](non-negotiable-guarantees.md) (no goal runs without a card) and read by the `observer` on every dispatch.

## Out of scope

- **Adopter project's own goals.** The plugin's threat model covers the loop machinery, not the contents of `goals/<slug>/`. The adopter owns acceptance-criteria honesty, observe-source curation, and the security posture of whatever the goal touches (a code repo, a service, a regulatory record).
- **Downstream agent misconduct outside the plugin's constitution-enforced surface.** Adopter-authored agents, MCP-server-backed tools, and external integrations sit outside the constitution's reach. They inherit the constitution by convention only; the plugin cannot mechanically enforce it on them.
- **Host-tool vulnerabilities.** Bugs in Claude Code, Codex, Cursor, Aider, Gemini, or Copilot are out of scope for this document. The adapter contract ([`tool-adapters.md`](tool-adapters.md)) assumes the host enforces its declared `tools:` list correctly.
- **Cryptographic guarantees on artifacts.** The plugin does not sign or hash state. Adopters needing non-repudiation should layer Git commit signing and branch protections on top.
- **Network-level threats.** TLS interception, DNS poisoning, registry compromise. Standard infrastructure hygiene applies; the plugin does not address it.

## Cross-references

- [`non-negotiable-guarantees.md`](non-negotiable-guarantees.md) — the ten hard promises this threat model defends.
- [`tool-matrix.md`](tool-matrix.md) — per-agent tool list, used as evidence under threats 2 and 10.
- [`../memory/constitution.md`](../memory/constitution.md) — the articles the mitigations cite.
- [`maintenance.md`](maintenance.md) §"Security review" — the cadence on which these threats are re-audited.
- [`automation-spec.md`](automation-spec.md) §F — the PR-time checks that mechanise the mitigations.
- OWASP Foundation, *Top 10 for LLM Applications* (2025). Threat-category anchors used above.
- OWASP Foundation, *Top 10 for Agentic Applications* (2026 draft). Agentic-specific anchors used above.
