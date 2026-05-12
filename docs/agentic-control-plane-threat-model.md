---
title: Agentic control-plane threat model
folder: docs
description: Trust boundaries, threat surfaces, existing mitigations, and gaps for the agentic control plane formed by local permissions, memory files, prompt instructions, operational bots, and GitHub mutation paths.
entry_point: false
---

# Agentic control-plane threat model

Local tool permissions, GitHub mutation paths, operational bots, memory/state files, and prompt instructions form an **agentic control plane** — the set of surfaces that determine what autonomous agents can read, decide, write, or execute. Controls exist (deny rules, branch protection, per-agent tool lists), but their rationale and gaps are implicit. This document makes the model explicit.

Read this alongside [`docs/rbac.md`](rbac.md) (permission declarations and enforcement files) and [`docs/security-ci.md`](security-ci.md) (CI-layer security gates). Those docs declare what permissions exist; this doc explains what an attacker or misconfiguration could do with them.

## Trust model

| Actor / surface | Trust level | Reasoning |
|---|---|---|
| Human maintainer commits, settings edits, ADRs | **Trusted** | Passes branch protection, GPG optional, reviewed on `main`. |
| Claude Code harness (local session) | **Semi-trusted** | Constrained by `settings.json` deny rules; scope is intentional and documented. |
| Skill / agent instruction files (`.claude/skills/`, `.claude/agents/`) | **Semi-trusted** | Committed by humans, reviewed in PRs, but read-executed without a second parse at runtime. |
| Operational bots (scheduled Claude Code runs) | **Semi-trusted** | Each bot's scope is declared in `PROMPT.md`; fail-closed on missing creds; no push to `main`/`develop`. |
| GitHub issue / PR body content | **Untrusted** | Author unknown; bots and agents read this content as context. |
| External URLs, cloned repos, file uploads | **Untrusted** | Content can include adversarial instructions. |
| Agent-generated text written back to disk | **Untrusted until reviewed** | A compromised session could write instructions to memory or spec files. |

## Threat surfaces

### 1 — Local command permissions (`settings.json`)

**What it is.** [`.claude/settings.json`](../.claude/settings.json) defines the `permissions.allow` and `permissions.deny` lists enforced by the Claude Code harness on every `Bash(...)` call.

**Threats.**

| Threat | Description |
|---|---|
| Allow list too broad | A future allow entry (e.g., `Bash(npm run:*)`) could permit execution of arbitrary scripts if a session is manipulated into constructing a command string. |
| Deny list bypass via aliasing | An agent manipulated by injected context could attempt `env GIT_DIR=... git push` or other aliased forms not matched by string-prefix deny rules. |
| Allow entry added without ADR | A maintainer widens a deny rule to unblock a task; the change does not receive the required ADR + reviewer sign-off; the irreversibility boundary is silently lowered. |

**Existing mitigations.**

- Deny entries cover `--force`, `--force-with-lease`, `--no-verify`, hook bypass (`core.hooksPath`, `HUSKY`), push to protected branches, and destructive `rm -rf` on protected paths. See `docs/rbac.md §Claude Code harness`.
- Widening any deny entry requires a recorded ADR per [Constitution Article IX](../memory/constitution.md#article-ix--reversibility) and is double-enforced by GitHub branch protection.
- Human-in-the-loop: the harness prompts before executing non-allow-listed commands.

**Gaps.**

- No automated check that the deny list covers all documented irreversible operations (the deferred `check:rbac` script — see `docs/rbac.md §Future work`).
- String-prefix matching does not catch all aliased command forms; full shell-expansion analysis is not feasible at this level.

---

### 2 — Memory and state files

**What they are.** `.claude/memory/` (MEMORY.md + detail files), `specs/<feature>/workflow-state.md`, `CLAUDE.md`, `AGENTS.md`, `memory/constitution.md`. These are read at session start or stage entry and directly shape agent behaviour.

**Threats.**

| Threat | Description |
|---|---|
| Memory poisoning | A compromised or manipulated session writes adversarial instructions to `.claude/memory/*.md` or appends to `CLAUDE.md`. Subsequent sessions read them as trusted context. |
| Workflow-state tampering | `workflow-state.md` is edited to skip a quality gate (e.g., marking a stage complete without running it) or to change the active stage in a way that lets an agent skip validation. |
| Constitution drift | `memory/constitution.md` is altered to lower the reversibility standard or remove human-oversight requirements without the required ADR. |

**Existing mitigations.**

- Memory edits ride their own PR with no code changeset (see `feedback_memory_edits.md`) — a reviewer sees the isolated diff.
- No direct push to `main`/`develop`; memory changes go through branch protection + PR review.
- `workflow-state.md` is plain text — a reviewer can diff it during PR review.

**Gaps.**

- No schema or integrity check on `workflow-state.md`. A tampered file passes silently unless a reviewer spots it.
- Memory files are writable within a normal session; a sufficiently manipulated session could write and commit them in the same flow before a human sees the diff.
- No automated detection of instructions inserted into memory that expand agent scope or lower deny thresholds.

---

### 3 — Prompt and skill/agent instructions

**What they are.** `.claude/skills/<name>/SKILL.md`, `.claude/agents/<name>.md`, session-start hooks in `settings.json`, `CLAUDE.md`, `AGENTS.md`.

**Threats.**

| Threat | Description |
|---|---|
| Skill scope expansion | A skill file edited to grant broader tool access or bypass a quality gate changes agent behaviour for every caller without a visible permission change in `settings.json`. |
| Session-start hook injection | A hook added to `settings.json` executes arbitrary code before every session; a compromised settings edit is the attack vector. |
| Instruction confusion | Multiple skills provide contradictory guidance; a session follows the least restrictive interpretation. |

**Existing mitigations.**

- Skill and agent files are committed Markdown — changes go through PR review.
- Per-agent `tools:` frontmatter restricts the tool set; the harness enforces it regardless of skill instructions.
- `settings.json` is committed and diff-visible; hook additions appear in normal PR review.

**Gaps.**

- No automated check that skill files do not grant capabilities beyond the declared `tools:` list.
- Session-start hooks execute with the full harness permission set; a hook added by a compromised commit runs before any per-session deny logic.

---

### 4 — GitHub mutation paths (issues, PRs, labels, releases)

**What they are.** Operational bots and the issue-breakdown workflow read issue bodies, PR descriptions, and review comments as context. Labels (`breakdown-me`) trigger automation. Release workflow is `workflow_dispatch` gated.

**Threats.**

| Threat | Description |
|---|---|
| Issue-body injection | An adversarial issue body contains instructions that redirect an operational bot (e.g., `review-bot`, `docs-review-bot`) to post misleading findings, open spurious issues, or close real ones. |
| Label-triggered automation spoofing | A contributor with triage rights applies `breakdown-me` to an issue that was not spec-driven to trigger the `issue-breakdown-bot` against an incomplete task list. |
| PR description manipulation | A review-bot reads the PR description to scope its review; an attacker plants instructions in the description to suppress a finding. |
| Release trigger abuse | `workflow_dispatch` for `release.yml` is available to anyone with `Actions: write`; an unauthorised trigger could publish a release artifact before a human has approved. |

**Existing mitigations.**

- `issue-breakdown-bot` is gated by `vars.ISSUE_BREAKDOWN_BOT_ENABLED == 'true'` and fail-closes on missing `ANTHROPIC_API_KEY`; it uses `ROUTINE_GH_LOGIN` to verify bot authorship before taking action.
- Operational bots are fail-closed on missing `GH_TOKEN` / `ROUTINE_GH_LOGIN` / `TRUSTED_DEP_BOT_LOGINS` — they cannot silently skip writes on partial cred sets.
- Release workflow requires a manual trigger; the `release.yml` self-validates its permission shape via `RELEASE_READINESS_WORKFLOW_PERMISSIONS`.
- Branch protection requires PRs on `main`/`develop` — bots cannot merge directly.

**Gaps.**

- No content-filtering or instruction-pattern detection on issue/PR text before bots consume it. Prompt injection via GitHub content is not blocked at ingest.
- `TRUSTED_DEP_BOT_LOGINS` is a simple allowlist; a contributor whose account is compromised but on the allowlist can trigger bot actions.
- Release `workflow_dispatch` actors are not logged in a durable, human-readable audit trail within the repository.

---

### 5 — Operational bots

**What they are.** Scheduled Claude Code agents under `agents/operational/` (`review-bot`, `docs-review-bot`, `plan-recon-bot`, `dep-triage-bot`, `actions-bump-bot`, `issue-breakdown-bot`). Each reads live repository content and writes to GitHub.

**Threats.**

| Threat | Description |
|---|---|
| PROMPT.md as attack surface | The bot's `PROMPT.md` is read at runtime and drives the agent's behaviour; a tampered `PROMPT.md` changes what the bot does on its next scheduled run. |
| Drift between declared scope and runtime behaviour | The bot's `PROMPT.md` describes narrower scope than the token's GitHub scopes; if the bot is manipulated, it has more write authority than the declared scope suggests. |
| Bot output poisoning | A bot posts a review issue with content that a human or another agent treats as authoritative; an adversarial prior run planted that content. |

**Existing mitigations.**

- `PROMPT.md` is committed and diff-visible; changes go through PR review.
- Least-privilege token scopes per bot (see `docs/rbac.md §Operational bots`); bots do not push to `main`/`develop`.
- `DRY_RUN=1` mode exists for testing without side effects.
- Bots fail-closed on missing creds; no silent partial execution.

**Gaps.**

- No scheduled integrity check that the running `PROMPT.md` hash matches the last reviewed commit.
- No dry-run gate before scheduled execution (dry-run is available but not mandatory pre-run).
- Bot output (issues, PR comments) is not marked with a cryptographic signature or provenance identifier that would let a human distinguish a legitimate bot run from a spoofed one.

---

### 6 — GitHub Actions workflows

**What they are.** Workflow YAML files under `.github/workflows/` that run on PRs, pushes, schedules, and `workflow_dispatch`. They carry explicit `permissions:` blocks and are scanned by `actionlint` and `zizmor`.

**Threats.**

| Threat | Description |
|---|---|
| Template injection | `${{ github.event.issue.title }}` or similar untrusted values interpolated into `run:` blocks enable command injection. |
| Unpinned action supply-chain attack | An action referenced by a floating tag (`v2`) can be replaced by a malicious commit under that tag without changing the workflow file. |
| Excessive workflow permissions | A workflow with `contents: write` that also reads untrusted issue/PR input has a broader blast radius if exploited. |
| `workflow_dispatch` actor logging gap | Manual triggers are not surfaced in a persistent, in-repo audit log. |

**Existing mitigations.**

- `zizmor` scans for template injection, unpinned actions, and excessive permissions; SARIF results land in the Security tab.
- All `uses:` references are pinned to commit SHAs with version comments; Dependabot bumps them.
- `actionlint` catches YAML schema errors and shellcheck issues in `run:` blocks.
- Per-workflow `permissions:` blocks are least-privilege; the release workflow self-validates its shape.
- See [`docs/security-ci.md`](security-ci.md) for the full CI gate inventory.

**Gaps.**

- `zizmor` and `actionlint` run on PR and schedule — a window exists between a workflow merge and the next scheduled scan for new patterns.
- No automated check that new `workflow_dispatch` surfaces are captured in the release-readiness guide.

---

## Risk × mitigation map

| Risk | Surface(s) | Existing controls | Residual gap |
|---|---|---|---|
| **Excessive agency** | settings.json, agent tools: lists | Deny rules, per-agent tool restriction, branch protection | No automated scope-vs-settings diff check |
| **Prompt injection / goal hijacking** | GitHub content (issues/PRs), memory files, PROMPT.md | Fail-closed bots, human review gates, Constitution | No runtime injection detection; no content filter at ingest |
| **Unsafe command shapes** | settings.json allow list, agent Bash calls | String-prefix deny rules, harness prompting | Aliased command forms not fully covered |
| **Credential exposure** | Workflow YAML, agent outputs, committed files | gitleaks, settings deny on protected paths | Agent-generated artifacts not scanned before commit |
| **Control-plane drift** | Agent files, skills, settings.json, workflow YAML | PR review, check:automation-registry, rbac.md maintenance contract | No automated diff of declared scope vs. enforcement files |
| **Memory / context poisoning** | .claude/memory/, workflow-state.md, CLAUDE.md | Separate memory PRs, PR review | No schema validation; writable within a normal session |
| **Inter-agent handoff failure** | workflow-state.md, spec artifacts | Spec-driven handoff, stage gates, human acceptance | No schema validation on workflow-state.md transitions |
| **Bot output spoofing** | Operational bot GitHub writes | ROUTINE_GH_LOGIN trust boundary | No cryptographic provenance on bot-created issues/comments |

---

## Gaps → follow-up actions

These gaps are actionable but deferred. Each is a candidate for a Specorator improvement issue (`/specorator:update`).

| Gap ID | Description | Suggested action |
|---|---|---|
| GAP-TM-001 | No automated scope-vs-settings diff check | Implement the deferred `check:rbac` script (`docs/rbac.md §Future work`). |
| GAP-TM-002 | No runtime prompt-injection detection | Document the detection patterns reviewers should watch for; consider an advisory check for known injection fingerprints in issue/PR bodies consumed by bots. |
| GAP-TM-003 | No schema or integrity check on `workflow-state.md` | Define a JSON schema for `workflow-state.md`; add `check:workflow-state` to `npm run verify`. |
| GAP-TM-004 | Agent-generated artifacts not scanned before commit | Add a pre-commit hook or verify-gate step that runs gitleaks on staged agent-generated files. |
| GAP-TM-005 | No mandatory dry-run gate before operational bot scheduled execution | Add `DRY_RUN=1` pre-flight step to each scheduled workflow before the live run. |
| GAP-TM-006 | `workflow_dispatch` triggers not captured in in-repo audit log | Add a post-dispatch step to `release.yml` that appends a signed release-trigger entry to a log file and commits it. |

---

## Regression checks for bypass patterns

The table maps existing automated checks to the bypass patterns they catch. Use this when triaging a new bypass report.

| Check | Where it runs | Bypass pattern caught |
|---|---|---|
| `gitleaks` | PR + push (CI), local (`gitleaks detect`) | Committed secrets, API keys in staged files |
| `zizmor` (auditor + default persona) | PR + push (CI), weekly schedule | Workflow template injection, unpinned actions, excessive permissions |
| `actionlint` | PR + push on workflow paths (CI) | Shell injection in `run:` blocks, deprecated action calls |
| `dependency-review` | PRs touching manifests / workflows (CI) | Vulnerable new dependency introduced via PR |
| `check:automation-registry` | `npm run verify` (local + CI) | New script/skill/agent not registered; registry drift |
| `rbac.md` maintenance contract | PR review (human) | Permission change without doc update |
| Memory PR isolation rule | PR review (human) | Memory file edit bundled with code change |
| Deny rules in `settings.json` | Every harness `Bash(...)` call | Push to protected branches, force-push, hook bypass, destructive rm |
| Branch protection ruleset | GitHub server-side | Direct push to `main`/`develop`, merge without required checks |

Checks that are **not yet implemented** but address known gaps are listed in [§ Gaps](#gaps--follow-up-actions) above.

---

## Cross-references

- [`docs/rbac.md`](rbac.md) — permission declarations, enforcement files, and the maintenance contract.
- [`docs/security-ci.md`](security-ci.md) — CI-layer security gate inventory (actionlint, zizmor, gitleaks, CodeQL, dependency-review).
- [`docs/verify-gate.md`](verify-gate.md) — local and CI verify gate; what `npm run verify` runs.
- [`docs/automation-contract.md`](automation-contract.md) — operational agent registry and automation surfaces.
- [`memory/constitution.md`](../memory/constitution.md) — Articles VI (Agent Specialisation) and IX (Reversibility).
- [`.claude/settings.json`](../.claude/settings.json) — harness permission enforcement (ground truth for allow/deny).
- [`agents/operational/`](../agents/operational/) — operational bot prompts and auth contracts.
