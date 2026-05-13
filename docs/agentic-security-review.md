---
title: "Agentic Security Review"
folder: "docs"
description: "OWASP-aligned review path for risks unique to autonomous tool-using agents. Opt-in internal risk-reduction guidance — no certification or completeness claims."
entry_point: false
---
# Agentic Security Review

An opt-in review path for identifying and mitigating risks unique to autonomous, tool-using agents. Use it alongside Stage 9 (Review) or the Quality Assurance Track to surface agent-specific exposure before a release.

This path provides internal risk-reduction guidance. It does not certify the system, guarantee complete protection, or replace a formal security audit.

## When to use

- Before a feature release that adds or changes agent tool use.
- During Stage 9 (Review) for agent-facing workflows.
- As part of a Quality Assurance review when agentic automation is in scope.
- After a security incident or near-miss involving autonomous agent behavior.

## How to invoke

From Stage 9 (Review) or the QA track, invoke the opt-in skill (say "agentic security review" or use the explicit skill trigger):

```
/agentic-security-review
```

This is a skill trigger (`.claude/skills/agentic-security-review/SKILL.md`), not a slash command. Or ask for an agentic security review within a review session when agentic automation is in scope.

## Risk categories

The review covers seven OWASP-aligned risk categories for autonomous agents. For each, assess whether:

- The risk exists in this system.
- Controls are in place to reduce it.
- Residual risk is acceptable and documented.

Record findings in a copy of [`templates/agentic-security-findings.md`](../templates/agentic-security-findings.md).

---

### 1. Goal and instruction hijacking

**Definition:** An adversary or malformed input redirects the agent's objectives — through prompt injection, system-prompt override, or indirect manipulation via retrieved content.

**Checklist:**

- [ ] AGS-001 — System prompt is immutable at runtime and not user-controllable.
- [ ] AGS-002 — User input is not concatenated directly into the system prompt without sanitization.
- [ ] AGS-003 — Retrieved or external content (RAG, tool results) is treated as untrusted data, not trusted instructions.
- [ ] AGS-004 — Indirect prompt injection risk in external data sources is assessed.
- [ ] AGS-005 — Agent is tested against known prompt injection patterns.

---

### 2. Tool misuse, unsafe permissions, and destructive operations

**Definition:** The agent invokes tools beyond their intended scope, with excessive permissions, or in ways that cause irreversible changes (file deletion, API writes, shell execution).

**Checklist:**

- [ ] AGS-010 — Each tool's permission scope is minimized to the least privilege needed.
- [ ] AGS-011 — Destructive or irreversible tool calls (delete, overwrite, deploy, send) require explicit human authorization.
- [ ] AGS-012 — Tool call arguments are validated before execution where possible.
- [ ] AGS-013 — Dangerous shell commands are sandboxed or prohibited.
- [ ] AGS-014 — Permission model is documented and reviewed when tool set changes.

---

### 3. Excessive agency and missing human authorization

**Definition:** The agent takes high-impact actions autonomously that should require human approval — committing code, sending messages, deploying services, modifying shared state.

**Checklist:**

- [ ] AGS-020 — High-impact actions are gated on explicit human confirmation.
- [ ] AGS-021 — Autonomous operation scope is bounded and documented.
- [ ] AGS-022 — Agent cannot escalate its own permissions without human involvement.
- [ ] AGS-023 — Reversibility of each action class is assessed; irreversible actions have heightened authorization gates.
- [ ] AGS-024 — Confirmation fatigue is avoided — gates are meaningful, not a rubber-stamp.

---

### 4. Memory, context, and artifact poisoning

**Definition:** Persistent memory, retrieved context, or shared artifacts are corrupted or manipulated — causing the agent to act on false history or tampered instructions.

**Checklist:**

- [ ] AGS-030 — Agent memory (files, databases, vector stores) has write access controls.
- [ ] AGS-031 — Memory content is validated or checksummed where integrity is critical.
- [ ] AGS-032 — Retrieved context (RAG, MCP resources) is sourced from trusted, controlled locations.
- [ ] AGS-033 — Tampered or unexpected artifact content is detected and escalated rather than silently acted on.
- [ ] AGS-034 — Memory state from prior sessions is treated as potentially stale or adversarial input.

---

### 5. Secrets, credentials, and private data exposure

**Definition:** The agent leaks API keys, tokens, passwords, PII, or confidential data — through logs, output, tool calls, or model responses.

**Checklist:**

- [ ] AGS-040 — Secrets are not passed in plaintext through agent prompts or tool call arguments.
- [ ] AGS-041 — Tool outputs and model responses are not written to unsecured logs.
- [ ] AGS-042 — PII handling in agent context follows the project's data-handling policy.
- [ ] AGS-043 — Agent environment variables containing secrets are excluded from debug output.
- [ ] AGS-044 — Credential rotation policy is defined for secrets used by agent automation.

---

### 6. Inter-agent handoff failures and unreviewed autonomous outputs

**Definition:** Chained agents pass unreviewed outputs as trusted inputs — a compromised or hallucinating upstream agent contaminates downstream behavior.

**Checklist:**

- [ ] AGS-050 — Inter-agent handoff points are identified and documented.
- [ ] AGS-051 — Outputs from one agent used as inputs to another are validated at the boundary.
- [ ] AGS-052 — Autonomous outputs that reach users or external systems have a human review gate (or the absence of one is explicitly accepted).
- [ ] AGS-053 — Agent orchestration failures (timeout, error, unexpected state) degrade gracefully rather than silently continuing.
- [ ] AGS-054 — Each agent's trust boundary is defined: what it accepts, what it rejects.

---

### 7. Observability and audit trail for agent actions

**Definition:** Agent actions are not logged or are logged insufficiently — making post-incident analysis, debugging, and accountability impossible.

**Checklist:**

- [ ] AGS-060 — Tool invocations are logged with timestamp, agent ID, tool name, and arguments (redacting secrets).
- [ ] AGS-061 — Decision points (why an action was taken) are traceable in logs or model outputs.
- [ ] AGS-062 — Audit logs are append-only or tamper-evident.
- [ ] AGS-063 — Log retention period is defined and enforced.
- [ ] AGS-064 — Log review is part of the post-release or incident process.

---

## Finding record

Use [`templates/agentic-security-findings.md`](../templates/agentic-security-findings.md) to capture findings from this review. One finding per risk item where status is not `satisfied`.

## Limits

- This review reduces known risk categories. It does not eliminate risk or certify the system as secure.
- Coverage depends on the reviewer's knowledge of the deployment context.
- New attack patterns emerge continuously — treat this checklist as a living document, not a complete inventory.
- For systems handling regulated data, PII at scale, or financial transactions, supplement with a formal security assessment.

## References

- [OWASP Top 10 for LLM Applications](https://owasp.org/www-project-top-10-for-large-language-model-applications/)
- [`docs/quality-framework.md`](quality-framework.md) — per-stage quality gates
- [`docs/quality-assurance-track.md`](quality-assurance-track.md) — ISO 9001-aligned QA workflow
- [`templates/agentic-security-findings.md`](../templates/agentic-security-findings.md) — finding-record template
- [`memory/constitution.md`](../memory/constitution.md) — Article IX (Reversibility)
