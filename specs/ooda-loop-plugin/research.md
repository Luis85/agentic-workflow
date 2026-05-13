---
id: RESEARCH-OODA-001
title: OODA Loop Plugin — Research
stage: research
feature: ooda-loop-plugin
status: complete
owner: analyst
inputs:
  - IDEA-OODA-001
created: 2026-05-13
updated: 2026-05-13
---

# Research — OODA Loop Plugin

## Research questions

| ID | Question | Status |
|---|---|---|
| Q1 | Loop trigger: manual / cron / event-driven — trade-offs? | answered |
| Q2 | Observe sources: hardcoded vs. configurable manifest? | answered |
| Q3 | Orient memory: stateless vs. persistent — what mechanism? | answered |
| Q4 | Act gate: always-prompt / auto-act / configurable threshold? | answered |
| Q5 | Brief format: markdown file / inline / both? | answered |
| Q6 | Multi-project scope: single repo first? | answered |
| Q7 | Plugin packaging: standalone manifest vs. existing group? | answered |
| Q8 | Subagent granularity: dedicated agent files vs. runtime variants? | answered |
| Q9 | Loop iteration semantics: when is a run "done"? | answered |
| Q10 | Graceful degradation: minimum viable brief with missing sources? | answered |

### Q1 — Loop trigger

Start with **manual invocation only** (`/ooda:brief` skill entry point). Add **background monitors** (Claude Code native `monitors/monitors.json`) for continuous Observe-phase signal tailing as the second increment. Add a **GitHub Actions cron schedule** (`on: schedule`) calling `claude -p "/ooda:brief"` headlessly for standing daily runs as the third increment. The three tiers — manual, continuous monitor, full-loop cron — map to the AWS Agentic AI Scoping Matrix progression from Scope 2 → 3 → 4 and let trust build before expanding autonomy.

### Q2 — Observe sources

Use an **OTel Collector-style YAML manifest** (`ooda-sources.yaml`). Each entry declares a source with `enabled`, tool binding, and `on_failure` policy. Toggling a source is a config-file edit; no prompt or code change needed. This pattern is the most widely validated "configure what to observe without code changes" design, stable in the OpenTelemetry spec since April 2026. Sources: `git_log`, `github_issues`, `github_prs`, `ci_status`, `workflow_state_files`, `roadmaps`. Per-source `on_failure: skip_with_warning | abort_loop` controls graceful degradation.

### Q3 — Orient memory

Use the **two-file hybrid**:
- `memory/state.md` — current project state in named sections (Pinned Constraints, Active Goals, Open Blockers, Recent Decisions, Open Questions). Updated in-place after each run. Loaded in full every session. Budget: ≤3,000 tokens. This is the pattern already proven in this repo's `.claude/memory/MEMORY.md`.
- `memory/events.jsonl` — append-only daily log (one line per run). Never overwritten; functions as ground truth. Not loaded directly; consumed only by the weekly summariser agent.
- **Summariser trigger**: when `state.md` exceeds 3,000 tokens, re-derive from the last 14 `events.jsonl` entries. A monthly archive pass compresses older JSONL entries to `memory/archive/YYYY-MM.md`.

Rationale: MemMachine (arXiv:2604.04853) validates "raw episodes as ground truth + LLM reserved for high-level abstraction" — 93% accuracy at 80% token cost reduction. Claude Sonnet 4.6 has a 1M-token context window, but research shows reasoning quality degrades noticeably beyond 100K tokens for multi-step tasks. Keep Orient working context under 20K tokens. The upgrade path (SQLite + BM25 via memweave) requires no format change.

### Q4 — Act gate

Use a **four-tier model**:

| Tier | Description | Examples | Mechanism |
|---|---|---|---|
| 0 | Read-only | Fetch issue details, list PRs, read workflow state | Auto-execute, audit-log only |
| 1 | Non-destructive write | Add/remove label, post comment, add reviewer, create draft issue | Auto-execute + post-hoc notification with timed undo (60 s) |
| 2 | State-changing write | Open issue, create PR, trigger `/spec:start`, assign, close as completed | Preview-then-act: show intent, require explicit approval |
| 3 | Irreversible | Merge PR, delete branch, close as won't-fix, trigger release | Hard gate + typed confirmation; never auto-approve |

Cross-tier upgrade rules: any action targeting `main`/`develop`, triggering a downstream GitHub Actions workflow, or acting outside the current repo scope upgrades one tier regardless of default classification. Implementation: Tier 0-1 in `settings.json` allow/deny rules; Tier 2-3 in `PreToolUse` hooks with dynamic context evaluation. Default: ship v1 with Tier 0 only (read-only loop), add Tier 1-2 in v2, Tier 3 opt-in only.

### Q5 — Brief format

Produce **both**:
1. `briefs/YYYY-MM-DD.md` persisted to the repo — provides the audit trail and feeds the weekly summariser.
2. Inline chat response — the user's immediate working output. Structured as: Status Header → New Since Last Brief → Blocked / At Risk → Recommended Actions (3–5 ranked with rationale).

The persisted file is the Orient phase's episodic memory input; the inline response is the user-facing deliverable. Both are required for the two-file memory model to function correctly.

### Q6 — Multi-project scope

**Single Specorator workspace repo for v1.** Multi-repo Observe is architecturally possible (GitHub MCP server can query any authorised repo) but the Orient memory model becomes significantly more complex: separate `state.md` per repo or a unified cross-repo state file both have trade-offs. The repowise MCP tool provides cross-repo read-only intelligence but has no briefing or recommendation layer. Validate single-repo first; design the source manifest so repo scope is a configurable parameter that can expand later.

### Q7 — Plugin packaging

**Standalone plugin group** under `plugins/ooda/` (new directory, not merged into an existing group). Rationale: the OODA loop is a distinct capability surface with its own tool requirements, release cadence, and agent files. Adding it to an existing group would couple unrelated concerns. No new ADR required to add a new plugin group; ADR-0036 (plugin manifest standard) covers the packaging format. An ADR is only required if this becomes a new first-class lifecycle track (which it is explicitly not — see out-of-scope in idea.md).

### Q8 — Subagent granularity

**Dedicated filesystem-based agent files** (`agents/observe.md`, `agents/orient.md`, `agents/decide.md`, `agents/act.md`). Each carries YAML frontmatter with scoped `tools`, `model`, and `description`. Rationale: the four OODA phases are semantically stable and have distinct tool requirements (Observe: Read+Bash+MCP; Orient: Read only; Decide: Read only; Act: Read+Edit+Bash+MCP). Dedicated files are version-controlled, auditable, and can be independently updated. Reserve programmatic `AgentDefinition` runtime variants for the Observe phase's per-source sub-workers where dynamic source scoping is needed at runtime.

Model tiering for cost control: **Haiku** for Observe and Act (mechanical data collection and file writes); **Sonnet** for Orient and Decide (synthesis and judgment).

### Q9 — Loop iteration semantics

A loop iteration is **"done" after the user confirms or dismisses the inline brief** (not after Act phase, since Act is optional and v1 ships without it). The iteration produces exactly two artifacts: `briefs/YYYY-MM-DD.md` and an updated `memory/events.jsonl` entry. It does not re-enter Observe after completion — one-shot per invocation. Continuous looping (run → Act → re-Observe) is a v3+ concern after the orient memory and Act gate are stable.

### Q10 — Graceful degradation

Each source in `ooda-sources.yaml` carries an `on_failure` policy. The Observe agent writes a structured absence notice (`source: ci_status, status: unavailable, reason: <error>`) to the run's observation file when a source fails. Orient reads both present data and declared absences and qualifies its analysis explicitly ("Note: CI status was unavailable — orientation based on git log and issue data only"). The minimum viable brief (all sources unavailable except `git_log`) is a git-log-only summary, which always works in a Specorator workspace. No phase fails silently; the brief degrades transparently.

---

## Market / ecosystem

### Direct competitors

| Solution | Approach | Strengths | Weaknesses | Source |
|---|---|---|---|---|
| GitHub Agentic Workflows | Cron-scheduled AI agent reads issues/PRs/code; outputs daily status issue | Native GitHub; AI-authored; actionable next steps; CI failure analysis | Technical preview only (Feb 2026); single-repo; no spec-file awareness; outputs a GitHub issue, not a developer-facing digest | https://github.github.com/gh-aw/ |
| Git Digest | AI-generated summaries of commit activity via email/Slack on schedule | Flat-rate pricing; 5-min setup; velocity analytics | Commits-only; no issue/PR/CI/spec awareness; entirely retrospective; no "what to do next" | https://gitdigest.ai |
| Swarmia | Daily Slack digest of PRs, review-time SLA violations | Tight GitHub+Jira integration; surfacing stale PRs | Manager-oriented; no recommended actions for ICs; no CI or spec signals; customisation very limited | https://help.swarmia.com |
| LinearB WorkerB Pulse | Pre-standup view of 24-hour progress, blocked PRs, WIP, risk flags | Correlates Git + project management + release signals | Manager-tier platform; no spec files; no IC "what do I do today" output | https://linearb.io |
| DigestDiff | Pay-per-credit git-log analysis producing recaps/release notes | Privacy-preserving; no code access | Git log only; no project management signals; entirely backward-looking | https://www.digestdiff.com |
| OODAloop.com / OODA LLC | Subscription intelligence platform delivering daily Pulse Reports (cybersecurity/tech/global risk) | Explicitly OODA-framed; daily cadence; briefing format matches the concept | Enterprise security audience; not developer-project specific; human-curated, not automated from project signals | https://oodaloop.com |

### Adjacent tools

| Solution | Category | Overlap | Gap |
|---|---|---|---|
| Geekbot / DailyBot | Async standup | Collects self-reported text; no-meeting format | Input is what people typed, not what the project shows; no signal integration |
| Axolo | PR-centric Slack bot | Stale PRs, CI results, review blockers | PR-only scope; no issues, specs, or ranked prioritisation |
| HotBot | PR review reminder | "What needs review today" morning digest | Single signal; no cross-signal synthesis |
| Claude Cowork briefs | Personal productivity brief | Morning brief pattern; Claude-native | Aggregates calendar/email/tasks, not developer project signals |
| Raycast + GitHub extension | Launcher with GitHub MCP | On-demand GitHub state retrieval | On-demand only; no scheduled synthesis or recommendations |

### Gap analysis

No existing tool simultaneously: (a) ingests GitHub issues + PRs, (b) ingests CI status, (c) reads structured spec/task files, and (d) produces a forward-looking ranked action list for an individual developer. The closest is GitHub Agentic Workflows — but it is in technical preview, single-repo scoped, outputs a GitHub issue (not a brief), and has no spec-file ingestion. The "what should I work on today" question is explicitly unaddressed by every tool found.

---

## User needs

Evidence base for the core problem:

- **Context-switching tax:** Gloria Mark (UC Irvine) — 23 minutes 15 seconds to regain deep focus after one interruption; developers experience 12–15 major context switches per day; estimated $78,000/developer/year in lost productivity. *(Source: pandev-metrics.com)*
- **Tool proliferation:** DORA 2024 — 97% of developers experience context-switching overhead from multi-vendor tooling; average 14 tools managed per developer; tooling beyond 3 CI/CD tools correlates with worse lead time and deployment frequency. *(Source: dora.dev/research/2024/dora-report)*
- **Alert fatigue:** 77% of on-call teams receive ≥10 alerts/day; 57% say <30% are actionable; 83% ignore or dismiss alerts at least occasionally. Root causes: no actionable next step, too much noise, missing context, no prioritisation. *(Source: incident.io/blog)*
- **Knowledge silos:** Stack Overflow Developer Survey 2024 (65,000 respondents) — 53% say waiting for answers causes flow interruptions; 61% spend >30 min/day searching for answers; 45% frequently encounter knowledge silos. *(Source: survey.stackoverflow.co/2024)*
- **Orientation time:** Waydev data — engineers spend 27% of their day deciding what to do next — a poor Orientation problem, not a speed problem. *(Source: waydev.co)*
- **AI productivity paradox:** DORA 2024 — teams increasing AI adoption showed 1.5% decrease in delivery throughput and 7.2% decrease in delivery stability despite individual productivity gains. Coordination and awareness problems persist even with AI coding tools. *(Source: dora.dev)*

**Critical validation assumption (no primary research done):** The plugin's value proposition rests on the assumption that developers using Specorator have enough concurrent project activity that a daily brief provides materially more value than a manual GitHub notification scan. This assumption must be validated in the first beta cohort.

---

## Alternatives considered

### Alternative A — Read-only loop only (no Act phase, ever)

**Description:** Ship the plugin as Observe + Orient + Decide, permanently. The output is always a brief; the user takes all actions manually. No Act gate complexity.

**Pros:**
- Zero trust-model design surface — no permission tiers needed
- No risk of unintended side effects; fully safe by construction
- Faster to ship; simpler architecture
- Aligns with the Constitution's Article IX "preference for reversible actions" at the architecture level

**Cons:**
- Misses the highest-value use case: users can eventually delegate Tier 1 actions (labelling, commenting) that are safe and tedious
- The "Act" phase is what makes OODA a *loop* — without it, it is a reporting tool
- Competitive with GitHub Agentic Workflows on core value; less differentiated
- Leaves the "intelligent assistant" half of the value proposition unshipped

**When to pick:** If early user research shows the brief alone fully satisfies users and demand for autonomous action is low.

---

### Alternative B — Two-file Orient memory with cadenced summarisation (recommended)

**Description:** `memory/state.md` (current state, loaded every run, ≤3,000 tokens) + `memory/events.jsonl` (append-only ground truth, never loaded directly). Weekly summariser agent re-derives `state.md` from the last 14 JSONL entries.

**Pros:**
- Ground truth never overwritten (mitigates summarisation drift and hallucination amplification)
- Context budget stays bounded regardless of project age
- Fully repo-native; no external services
- Git-diffable; human-readable; rollback via `git revert`
- Validated by MemMachine (arXiv:2604.04853) and the existing MEMORY.md pattern in this repo
- Clear upgrade path to SQLite+BM25 when log exceeds recency-based retrieval

**Cons:**
- Requires disciplined JSONL structure; noisy entries degrade the summariser
- Summariser agent adds a weekly LLM call cost
- Compression loss risk if summariser prompt is poorly designed (mitigated by retaining JSONL)

**When to pick:** Default choice for v1. Upgrade to vector store only when the 3-month / 200-line trigger is hit and retrieval needs exceed recency filtering.

---

### Alternative C — Stateless per-run Orient (no persistent memory)

**Description:** Each run synthesises solely from the current observation window. No `state.md`, no `events.jsonl`. The Orient phase has no knowledge of prior runs.

**Pros:**
- Zero state management complexity
- No summarisation drift or context poisoning risk
- Simplest possible implementation

**Cons:**
- Orient never improves — the IG&C fast-path (implicit guidance and control, Boyd's direct Orient→Act bypass) never develops
- No "new since last check-in" detection — cannot surface deltas, only absolute state
- No audit trail; each brief is disconnected from context
- Fundamentally violates Boyd's Orient model, which is defined by accumulated experience

**When to pick:** Only as a v0 prototype to validate the Observe + Decide pipeline before investing in memory. Not a viable production model.

---

### Alternative D — Temporal knowledge graph (Zep / Graphiti)

**Description:** Facts extracted from each brief run are stored as nodes with dual timestamps in a temporal knowledge graph. Contradictions auto-invalidate stale facts. Retrieval combines BM25 + cosine + graph traversal.

**Pros:**
- Handles evolving facts correctly (blockers marked resolved, not deleted)
- Best benchmark accuracy: 94.8% on DMR; 90% latency reduction vs. naive loading
- Purpose-built for "things change over time" data like project state

**Cons:**
- Requires graph database (Neo4j or Graphiti embedded) — not pure repo-native
- Entity/relation extraction requires careful prompt engineering
- Significantly higher setup and operational complexity
- Overkill for a single-project daily brief with <100 daily facts

**When to pick:** If the plugin expands to multi-repo or team-level scope, or if the two-file hybrid's compression loss proves problematic after 12+ months of usage.

---

## Technical considerations

### Plugin architecture

The canonical layout for the OODA plugin:

```
plugins/ooda/
├── .claude-plugin/
│   └── plugin.json              ← required manifest
├── skills/
│   └── ooda/
│       └── SKILL.md             ← entry point: /ooda:brief
├── agents/
│   ├── observe.md               ← Haiku; tools: Read, Bash, MCP
│   ├── orient.md                ← Sonnet; tools: Read only
│   ├── decide.md                ← Sonnet; tools: Read only
│   └── act.md                   ← Haiku; tools: Read, Edit, Bash, MCP (v2+)
├── monitors/
│   └── monitors.json            ← optional: background signal watchers
└── settings.json                ← pre-ships Tier 0 allow rules, Tier 3 deny rules
```

**Subagent constraint:** subagents cannot spawn subagents. The SKILL.md orchestrator dispatches all four phase agents via the `Agent` tool. Shared state is passed via explicit file paths (per-run directory: `ooda-runs/<timestamp>/observe.md`, `orient.md`, `decision.md`).

**Parallel topology:**

```
Orchestrator (Sonnet)
├── [parallel] observe/source-git     (Haiku, Read+Bash)
├── [parallel] observe/source-gh-issues (Haiku, MCP)
└── [parallel] observe/source-ci      (Haiku, MCP)
        ↓ all complete → writes ooda-runs/<ts>/observe.md
orient   (Sonnet, Read)     ← sequential; needs observe.md
        ↓
decide   (Sonnet, Read)     ← sequential; needs orient.md
        ↓ user reviews brief
act      (Haiku, R+E+B+MCP) ← sequential; v2+; needs decision.md
```

### Observe source manifest

```yaml
# ooda-sources.yaml
sources:
  git_log:
    enabled: true
    tool: Bash
    command: "git log --since=48h --oneline --no-merges"
    on_failure: skip_with_warning
  github_issues:
    enabled: true
    tool: mcp
    server: github
    query: "repo:{owner}/{repo} is:issue is:open"
    on_failure: skip_with_warning
  github_prs:
    enabled: true
    tool: mcp
    server: github
    query: "repo:{owner}/{repo} is:pr is:open"
    on_failure: skip_with_warning
  ci_status:
    enabled: true
    tool: mcp
    server: github
    on_failure: skip_with_warning
  workflow_state_files:
    enabled: true
    tool: Read
    glob: "specs/*/workflow-state.md"
    on_failure: skip_with_warning
```

### Act gate implementation

The `settings.json` shipped with the plugin pre-populates the Claude Code permission model:

```json
{
  "permissions": {
    "allow": ["mcp__github__get_*", "mcp__github__list_*", "mcp__github__search_*"],
    "deny": ["mcp__github__merge_pull_request", "mcp__github__delete_*"]
  }
}
```

A `PreToolUse` hook handles dynamic context evaluation: detecting if a label triggers a downstream workflow (upgrading Tier 1 → Tier 2), detecting target branch is `main` (upgrading any write → Tier 3), detecting bulk operations (requiring scope confirmation before execution).

### Orient memory budget

Claude Sonnet 4.6 context window: 1,000,000 tokens. Practical Orient context budget: ≤20,000 tokens (working memory layer). At ~1,000 tokens/run, naive full-history loading hits practical degradation at ~100 runs (100 days). With the two-file hybrid, `state.md` stays ≤3,000 tokens indefinitely. Compression ratio: 10:1 to 20:1 per LLM summarisation pass (validated by LLMLingua and Zep benchmarks).

### Integration points

- **Existing operational bots** (`agents/operational/`): OODA plugin is interactive + user-invoked; bots are fully automated. No overlap, but the pattern (PROMPT.md + README.md per agent) is a precedent for the plugin's agent file structure.
- **Specorator lifecycle stages:** Orient consumes `specs/*/workflow-state.md` as a structured signal source. The Act phase can dispatch `/spec:start`, `/issue:tackle`, and similar commands as approved actions.
- **ADR-0036:** The plugin manifest standard is already adopted. The new plugin group adds a `plugins/ooda/` directory without modifying existing groups.

---

## Risks

| ID | Risk | Severity | Likelihood | Mitigation |
|---|---|---|---|---|
| RISK-OODA-001 | **Orientation lock** — stale beliefs in `state.md` filter out disconfirming signals (Boyd's incestuous amplification) | High | Medium | Represent belief age in `state.md` entries; implement "anomaly emphasis" — observations that contradict current orientation surface as high-priority. Pinned Constraints section exempt from summariser compression. |
| RISK-OODA-002 | **Summarisation drift** — weekly compress pass silently discards low-salience details from `events.jsonl`; agent operates on sanitised history | High | Medium | Never derive summary from prior summary (always re-derive from raw JSONL). Pinned section exempt from compression. JSONL is immutable ground truth. |
| RISK-OODA-003 | **Approval fatigue** — frequent Act gate prompts cause users to approve blindly (BYU/Google Chrome study: 90% ignore confirmations during concurrent tasks) | High | High if Act is enabled | Ship v1 without Act phase. Introduce Tier 1 (auto-execute with notification) first. Cap Tier 2 prompts with "batch by type" grouping. Use specific intent previews ("Open issue: 'X' with label Y") not generic "Execute action". |
| RISK-OODA-004 | **Cross-tier upgrade missing** — a Tier 1 action (add label) triggers a downstream GitHub Actions workflow (Tier 3 consequence) | High | Medium | `PreToolUse` hook must detect downstream automation triggers dynamically, not just classify tool name. Workflow-triggering labels should be declared in `ooda-sources.yaml` and treated as Tier 2. |
| RISK-OODA-005 | **Naive sequential implementation** — treating OODA as a blocking pipeline rather than parallel/recursive | Medium | High | Parallelise Observe sub-workers by source (each source is independent). Allow Orient to update incrementally as Observe results arrive. Document the non-sequential model explicitly in the SKILL.md. |
| RISK-OODA-006 | **Brief noise / signal-to-noise failure** — Orient produces a noisy brief that users stop reading (alert fatigue equivalent for briefings) | High | Medium | Ranked actions capped at 5 items. Orient explicitly instructed to favour high-confidence, actionable signals over exhaustive cataloguing. User feedback mechanism (thumbs up/down on brief) feeds the JSONL log for Orient quality improvement. |
| RISK-OODA-007 | **Context poisoning** — a malicious tool response or indirect prompt injection lands in `state.md` and is treated as factual project state in all subsequent runs | High | Low (closed pipeline) | Git commit history provides forensic trail. `state.md` writes go through human review in v1 (Orient proposes, user approves update). Pinned Constraints section is human-edit-only. |
| RISK-OODA-008 | **Subagent permission inheritance** — if orchestrator runs in `bypassPermissions` or `auto` mode, all subagents inherit that mode | High | Low (plugin ships conservative defaults) | Ship plugin with `settings.json` explicit deny list for Tier 3 actions. Deny rules beat all permission modes including `bypassPermissions`. |
| RISK-OODA-009 | **Adoption friction** — initial `ooda-sources.yaml` configuration is a barrier; users skip setup and get incomplete briefs | Medium | Medium | Ship a `ooda-sources-default.yaml` pre-configured for a standard Specorator workspace (all sources enabled, all `on_failure: skip_with_warning`). First-run wizard detects missing configuration and offers to generate it. |

---

## Recommendation

**Proceed to requirements with the following architectural decisions resolved:**

### Core decisions

1. **Ship v1 as a read-only loop (Observe + Orient + Decide).** No Act phase in v1. This eliminates the trust model surface area, accelerates delivery, and validates the core value proposition (the brief itself) before investing in autonomous action. The Act gate design (four-tier model with PreToolUse hooks) is documented here and implemented in v2.

2. **Orient memory: two-file hybrid** (`memory/state.md` + `memory/events.jsonl`). Aligns with the existing MEMORY.md pattern in this repo. Summariser agent runs weekly. Upgrade path to SQLite+BM25 is non-breaking.

3. **Observe sources: OTel-style YAML manifest** (`ooda-sources.yaml`). Starts with six sources (git log, GitHub issues, PRs, CI status, workflow state files, roadmaps). All `on_failure: skip_with_warning` by default.

4. **Plugin packaging: standalone group** under `plugins/ooda/` with the canonical `.claude-plugin/plugin.json`, `skills/ooda/SKILL.md`, `agents/` (four files), and `settings.json`. No ADR required; fits within ADR-0036.

5. **Subagent model: dedicated filesystem agent files** per OODA phase. Haiku for Observe/Act; Sonnet for Orient/Decide. Parallel dispatch within Observe; sequential across phases.

6. **Brief format: both** — `briefs/YYYY-MM-DD.md` (persisted, feeds Orient memory) and inline chat response (user-facing, ranked 3–5 actions).

7. **Loop trigger: manual for v1.** Roadmap: background monitors in v2, CI cron in v3.

8. **Multi-project scope: single repo for v1.**

### What still needs validating before requirements are finalised

- **RISK-OODA-006 (brief noise):** how much Orient prompt engineering is needed to produce consistently useful ranked actions? Prototype the Orient agent on 5 real Specorator workspace snapshots before writing requirements.
- **RISK-OODA-001 (orientation lock):** the "anomaly emphasis" mechanism needs UX definition — how does the brief surface a signal that contradicts the current orientation? This is a requirements-level decision.
- **V1 scope boundary:** confirm that "no Act phase" is acceptable as the v1 deliverable. If users need at least Tier 1 actions (label, comment) in v1, the trust model and `PreToolUse` hooks must be in scope from the start.

---

## Sources

### OODA theory
- [OODA loop — Wikipedia](https://en.wikipedia.org/wiki/OODA_loop)
- [The OODA Loop Explained: The Real Story — OODAloop](https://oodaloop.com/the-ooda-loop-explained-the-real-story-about-the-ultimate-model-for-decision-making-in-competitive-environments/)
- [Boyd's OODA Loop (It's Not What You Think) — Chet Richards](https://slightlyeastofnew.com/wp-content/uploads/2012/03/boydsrealooda_loop.pdf)
- [OODA Loop — Farnam Street](https://fs.blog/ooda-loop/)
- [Cybernetic Recursion: Architectures, Dynamics, and Engineering of AI Agent Loops — AtlasSC](https://atlassc.net/2026/02/13/cybernetic-recursion-ai-agent-loops)
- [The OODA Loop Pattern for Autonomous AI Agents — DEV Community](https://dev.to/yedanyagamiaicmd/the-ooda-loop-pattern-for-autonomous-ai-agents-how-i-built-a-self-improving-system-2ap3)
- [Optimizing Data Center Performance with AI Agents and OODA — NVIDIA](https://developer.nvidia.com/blog/optimizing-data-center-performance-with-ai-agents-and-the-ooda-loop-strategy/)
- [The Agentic OODA Loop: How AI and Humans Learn to Defend Together — Snyk](https://snyk.io/blog/agentic-ooda-loop/)
- [OODA Loops for Agentic AI in Enterprise Systems — Kamiwaza](https://www.kamiwaza.ai/insights/ooda-loops-for-agentic-ai-in-enterprise-systems)
- [Agentic AI's OODA Loop Problem — Schneier on Security](https://www.schneier.com/blog/archives/2025/10/agentic-ais-ooda-loop-problem.html)
- [OODA Loop Decision Framework — MCPMarket](https://mcpmarket.com/tools/skills/ooda-loop-decision-framework)

### Competitive landscape & user needs
- [GitHub Agentic Workflows — GitHub Next](https://github.github.com/gh-aw/)
- [2024 DORA State of DevOps Report](https://dora.dev/research/2024/dora-report/)
- [2024 Stack Overflow Developer Survey](https://survey.stackoverflow.co/2024/)
- [GitHub Octoverse 2024](https://github.blog/news-insights/octoverse/octoverse-2024/)
- [Context switching costs for developers — PanDev Metrics](https://pandev-metrics.com/docs/blog/context-switching-kills-productivity)
- [Alert fatigue solutions for DevOps teams 2025 — incident.io](https://incident.io/blog/alert-fatigue-solutions-for-dev-ops-teams-in-2025-what-works)
- [Git Digest](https://gitdigest.ai/)
- [Swarmia team notifications](https://help.swarmia.com/settings/team/team-notifications)
- [Create a daily brief with Claude and ContextStore — 32pixels](https://32pixels.co/blog/create-a-daily-brief-with-claude-and-contextstore)

### Orient memory
- [MemGPT: Towards LLMs as Operating Systems — arXiv:2310.08560](https://arxiv.org/abs/2310.08560)
- [Zep: A Temporal Knowledge Graph Architecture for Agent Memory — arXiv:2501.13956](https://arxiv.org/abs/2501.13956)
- [Mem0: Building Production-Ready AI Agents with Scalable Long-Term Memory — arXiv:2504.19413](https://arxiv.org/abs/2504.19413)
- [MemMachine: A Ground-Truth-Preserving Memory System — arXiv:2604.04853](https://arxiv.org/abs/2604.04853)
- [Compressing Context — Factory.ai](https://factory.ai/news/compressing-context)
- [Multi-Agent Memory Without a Vector Database: The Markdown-First Approach — DEV Community](https://dev.to/whoffagents/multi-agent-memory-without-a-vector-database-the-markdown-first-approach-2lo0)
- [memweave: Zero-Infra AI Agent Memory with Markdown and SQLite — Towards Data Science](https://towardsdatascience.com/memweave-zero-infra-ai-agent-memory-with-markdown-and-sqlite-no-vector-database-required/)
- [Claude Sonnet 4.6's 1M Token Context Window — AI for Anything](https://www.aiforanything.io/blog/claude-sonnet-4-6-1m-context-window-guide)

### Act gate trust models
- [Building Effective AI Agents — Anthropic](https://www.anthropic.com/research/building-effective-agents)
- [The Agentic AI Security Scoping Matrix — AWS Security Blog](https://aws.amazon.com/blogs/security/the-agentic-ai-security-scoping-matrix-a-framework-for-securing-autonomous-ai-systems/)
- [Configure Permissions — Claude Code Docs](https://code.claude.com/docs/en/permissions)
- [Human-in-the-Loop — OpenAI Agents SDK](https://openai.github.io/openai-agents-python/human_in_the_loop/)
- [Human in the Loop — Cloudflare Agents](https://developers.cloudflare.com/agents/concepts/human-in-the-loop/)
- [The Permission Ladder — MindStudio](https://www.mindstudio.ai/blog/ai-agent-permission-ladder-autonomy-levels)
- [The Minimal Footprint Principle — TianPan.co](https://tianpan.co/blog/2026-04-17-minimal-footprint-principle-autonomous-ai-agents)
- [Confirmation Dialogs Can Prevent User Errors — Nielsen Norman Group](https://www.nngroup.com/articles/confirmation-dialog/)
- [The Agent Approval Fatigue Problem — Molten.bot](https://molten.bot/blog/agent-approval-fatigue/)
- [Top AI Security Incidents of 2025 — Adversa AI](https://adversa.ai/blog/adversa-ai-unveils-explosive-2025-ai-security-incidents-report-revealing-how-generative-and-agentic-ai-are-already-under-attack/)

### Plugin architecture
- [Create custom subagents — Claude Code Docs](https://code.claude.com/docs/en/sub-agents)
- [Plugins in the SDK — Claude API Docs](https://code.claude.com/docs/en/agent-sdk/plugins)
- [Create plugins — Claude Code Docs](https://code.claude.com/docs/en/plugins)
- [OpenTelemetry Collector Configuration](https://opentelemetry.io/docs/collector/configuration/)
- [OpenTelemetry Declarative Configuration Reaches Stability Milestone — InfoQ](https://www.infoq.com/news/2026/04/opentelemetry-declarative-config/)
- [Agentic Design Pattern: Fallback Degradation — Three Point Formula](https://threepointformula.wordpress.com/2025/11/02/agentic-design-pattern-fallback-degradation/)
- [REL05-BP01 Implement graceful degradation — AWS Well-Architected](https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/rel_mitigate_interaction_failure_graceful_degradation.html)
- [Specialists or Generalists? Multi-Agent and Single-Agent LLMs — arXiv:2601.22386](https://arxiv.org/html/2601.22386v1)

---

## Quality gate

- [x] Each research question is answered or marked open.
- [x] Sources cited.
- [x] ≥ 2 alternatives explored.
- [x] User needs supported by evidence (or assumptions explicit).
- [x] Technical considerations noted.
- [x] Risks listed with severity.
- [x] Recommendation made.
