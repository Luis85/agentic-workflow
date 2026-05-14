---
title: "Enterprise Governance"
profile: enterprise-governance
layer: "L0+1 or L1+2"
---

# Enterprise Governance

**You:** A platform, security, or governance team evaluating agentic workflows for enterprise adoption.

**Goal:** Evidence of auditability, security posture, reversibility, and quality gates before committing to the tool.

## Recommended layer

- **Layer 0+1** — if Claude Code is not available: drive the workflow through `AGENTS.md` and CLI only; all artifacts are plain Markdown.
- **Layer 1+2** — if Claude Code is approved: adds slash commands, hooks, and Claude Code–native permission controls on top.

## Minimal path

1. Clone the repo and run `npm run verify` — this is the deterministic gate for every PR and CI run.
2. Read `memory/constitution.md` — governing principles that define what agents can and cannot do.
3. Review `.claude/settings.json` for the permission model: what commands are allowed, what is denied.
4. Audit the ADR record in `docs/adr/` — every irreversible architectural decision is recorded there.
5. Run the Quality Assurance track against a feature to validate ISO 9001–aligned checklists: `/quality:start`.
6. Enable CI scans (gitleaks, typos, zizmor, Dependabot) — see [`docs/security-ci.md`](../security-ci.md).
7. Review [`docs/verify-gate.md`](../verify-gate.md) for the full local and CI gate surface.

## Relevant tracks

- ISO 9001–aligned QA: [`docs/quality-assurance-track.md`](../quality-assurance-track.md)
- Security CI guidance: [`docs/security-ci.md`](../security-ci.md)
- ADR registry: [`docs/adr/`](../adr/)
- Verify gate spec: [`docs/verify-gate.md`](../verify-gate.md)
- Hooks and permission model: [`AGENTS.md`](../../AGENTS.md), [`.claude/settings.json`](../../.claude/settings.json)

## Further reading

Product layer details: [`docs/specorator-product/product.md`](../specorator-product/product.md)
