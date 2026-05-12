---
id: RETRO-V07-001
title: Version 0.7 automation quality hardening — Retrospective
stage: learning
feature: version-0-7-plan
status: complete
owner: retrospective
inputs: []
created: 2026-05-09
updated: 2026-05-09
---

# Retrospective — Version 0.7 automation quality hardening

## Outcome

**Shipped.** Work landed direct via PR [#104](https://github.com/Luis85/agentic-workflow/pull/104) and PR [#113](https://github.com/Luis85/agentic-workflow/pull/113) on 2026-05-01. No spec folder was opened at the time; this retrospective is a retroactive artifact produced by issue #407.

**What shipped:**
- `tools/automation-registry.yml` — machine-readable registry for scripts, checks, workflows, skills, and operational bots
- `scripts/automation-registry-discover.ts` — discovers registry entries
- `scripts/check-automation-registry.ts` — validates registry vs `package.json`, workflows, skills, and operational bots
- `scripts/check-agents.ts` — agent artifact validation
- Verify tiers: `verify:fast`, `verify:content`, `verify:workflow`, `verify:agents`, `verify:changed`, `verify:json`
- `fix:*` auto-fix commands for mechanical surfaces

**Deferred (to v0.8+):** workflow simulation fixtures, canonical JSON diagnostics schema, expanded auto-fix commands, updated automation-contract docs.

---

## What worked

- Shipping direct without spec overhead was fast for hardening work with a clear prior scope.
- The automation registry pattern proved immediately useful: `check-automation-registry` catches drift that previously required manual audits.

## What didn't work

- Skipping the spec workflow meant no requirements doc, no traceability IDs, and no formal retrospective until issue #407 forced one. The deferred scope in issue #98 (fixtures, JSON schema) is now stale and untracked.
- Retro stub created weeks after the fact loses concrete "surprises" and metrics that would have been captured at merge time.

## Actions

- (deferred) File proper spec for remaining v0.7 scope (fixtures, JSON diagnostics schema) when that work resumes — do not land direct again.
