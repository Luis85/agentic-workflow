---
title: Goal Loop — Improvement Strategy
folder: plugin-v2/docs
description: Forward-looking strategy for evolving the goal-loop plugin — extension points, multi-tool expansion, domain specialisation, anti-patterns, contribution rubric, roadmap shape.
entry_point: false
---

# Goal Loop — Improvement Strategy

> Companion to `maintenance.md` (defensive — versioning, deprecation, security) and [`customizing.md`](customizing.md) (adopter-facing — how to extend in your project). This doc is for the **maintainer**: what to add, when, under what guardrails. It is opinionated by design. Hedged guidance gets ignored; wrong guidance gets corrected.

## The plugin's posture

Goal Loop is a **baseline**, not a framework. The distinction is load-bearing:

- A **baseline** ships the smallest coherent set of artefacts that make the method runnable end-to-end. Adopters compose with their own conventions on top.
- A **framework** dictates how the surrounding system is shaped. Adopters fit themselves to it.

Today the plugin is firmly a baseline: nine agents, nine skills, twelve commands, eleven templates, and a thin adapter layer for three tools. The method definition in [`method.md`](method.md) is the contract; everything else is replaceable. That posture must be defended. Frameworks attract gravity — each new "you should put your X here" rule narrows the addressable problem set and raises the upgrade tax for adopters who didn't want that rule.

The plugin **should remain a baseline** until two signals show up together:

1. A clear majority of adopters re-implement the same missing piece in the same way (evidence of a missing primitive, not a missing opinion).
2. The piece is structurally impossible to ship as an external pack (it cuts across phases, gates, or the state model).

Until both are true, ship a documented extension point, not a framework feature. See [Brian Foote and Joseph Yoder, *Big Ball of Mud* (1997)] on what happens when frameworks grow without resisting accretion, and [Richard Gabriel, *The Rise of Worse is Better* (1991)] on why a smaller core that ships beats a larger one that doesn't.

The lodestars:

- **Domain neutrality** ([constitution Article VII](../memory/constitution.md)) is non-negotiable. Every proposed addition gets read against it.
- **Phase isolation** ([constitution Article II](../memory/constitution.md)) is non-negotiable. New surfaces extend phases sideways (consult-only agents, source types, ranking dimensions); they do not insert new phases.
- **Human gates** ([constitution Article III](../memory/constitution.md)) are non-negotiable. No improvement weakens a gate. Improvements may add gates; they may never remove them.

## Extension points (formal)

Today's extension points, lifted from [`customizing.md`](customizing.md) and named here so the maintainer can refer to them as a stable list:

| Extension point | Where it lives | Owner | Stability |
|---|---|---|---|
| **EP-1 — Observe source type** | `goal-state.md` `observe_sources` + adopter skill under `skills/observe-<type>/` | Adopter | Stable — the observer's contract is signals-only. |
| **EP-2 — Decision ranking dimension** | `goal-state.md` `decision_dimensions` | Adopter | Stable — decider reads the block verbatim. |
| **EP-3 — Act-gate policy table** | `goal-state.md` `act_gate` (table form) | Adopter | Stable — orchestrator routes per row. |
| **EP-4 — Consult-only subagent** | Adopter's `.claude/agents/` | Adopter | Stable — consult-only is the safe extension shape. |
| **EP-5 — Template override** | Adopter's `templates/` with `goal-state.md` pointer | Adopter | Stable — frontmatter contract is locked; bodies free. |
| **EP-6 — Cadence trigger** | External scheduler (cron / Actions / systemd) | Adopter | Stable — see [`cadence-recipes.md`](cadence-recipes.md). |
| **EP-7 — Hook recipe** | Adopter's `.claude/settings.json` | Adopter | Stable — read-only against `goals/`. See [`hooks-recipes.md`](hooks-recipes.md). |

New extension points the maintainer should plan for, in priority order:

1. **EP-8 — Brief renderer.** Recurring goals produce `brief.md`. A pluggable renderer (markdown today, HTML / Slack-block / email later) makes the brief consumable in more channels without touching the loop. Ship as a `skills/render-brief-<format>/` convention, not a framework hook.
2. **EP-9 — Observation prefilter.** A signal-deduper exists; a per-goal **prefilter** (regex / heuristic / whitelist) belongs in `goal-state.md` so noisy sources don't drown the orienter. Belongs in the goal, not in the observer.
3. **EP-10 — Trace exporter.** `/goal:trace` is read-only today. An export format (JSON, OpenLineage-shaped, OTLP-shaped) lets adopters pipe iterations into their existing observability. Format is owned by the export skill, not by the loop.
4. **EP-11 — Acceptance verifier.** Today the loop-reviewer asserts acceptance in prose. A typed verifier per criterion ("test green", "checklist row=true", "metric < X") lets reviews be reproducible without forcing a runtime. Ship the typed verifier *interfaces*; let adopters bring runners.

Extension points the maintainer should refuse to add:

- A "skip phase" extension. Phase isolation is the method's spine. Skipping requires an amendment, not a config flag.
- A "second decider" extension. Multiple deciders break Article II's single-writer rule. Use consult-only agents (`risk-scout`, `goal-critic`) instead.
- An "auto-amend" extension. Goal amendment requires a human gate by [Article I](../memory/constitution.md).

## Adding tool adapters

The plugin currently supports Claude Code, Codex, and Cursor via thin adapter shims (see [`tool-adapters.md`](tool-adapters.md)). New adapters are valuable when the underlying tool has a meaningfully different surface (different rule format, different agent model, different command syntax). They are *not* valuable when the new tool can read `AGENTS.md` raw.

### The minimum adapter contract

A new tool earns adapter status only if it provides all of:

1. **Entry-point file.** The tool reads at least one file deterministically on session start (`CLAUDE.md`, `AGENTS.md`, `.cursor/rules/*.mdc`). No entry point, no adapter.
2. **Import or inclusion mechanism.** The entry point can reference `AGENTS.md` and `docs/method.md` without copying their content. Adapters must not duplicate rules — drift is the failure mode (see [`tool-adapters.md` §"Drift policy"](tool-adapters.md)).
3. **Slash-command or workflow equivalent.** The tool has *some* shape that maps to `/goal:*` — slash commands, workflows, named prompts, or a CLI subcommand. The adapter documents the mapping; it does not invent new command verbs.
4. **Tool-list discipline.** The tool can express scoped tool access per agent (or per session). If it cannot, agents fall back to default scope and the adapter doc warns adopters explicitly. Silent broadening of agent tool scope is forbidden by [`customizing.md` §"subagent tool-list rule"](customizing.md).
5. **Read-only access to `goals/`.** The tool can read the state directory. Without this, the adapter is degraded to "intake only" and must say so.
6. **A worked example.** Every new adapter ships with at least one end-to-end example in `docs/examples/<tool>-<pattern>.md` showing one full iteration. No example, no adapter.
7. **A drift-policy note.** The adapter folder includes a `README.md` that names the source of truth (`AGENTS.md`) and the resolution rule (source-of-truth wins).

### Candidate adapters

**Aider.** Strong fit. Aider already reads `.aider.conf.yml` and conventions files; it has a chat interface and a coder model with explicit edit/commit primitives. The adapter is a `.aider.conf.yml` plus an `aider/instructions.md` pointing at `AGENTS.md`. Challenge: Aider's natural unit is the edit, not the iteration — the adapter must explain how Aider sessions map to the Act phase, not to whole loops.

**GitHub Copilot (Workspace / Chat).** Medium fit. Copilot Workspace has a planning/implementation split that maps loosely to Orient→Decide→Act. The adapter shape is `.github/copilot-instructions.md` plus a `copilot/workflows/` directory of named tasks. Challenge: Copilot's surface is more opinionated than the others — the adapter must avoid Copilot's "task" abstraction overriding the loop's phase model.

**Gemini Code Assist / Gemini CLI.** Medium fit. The Gemini CLI reads `GEMINI.md` similarly to `CLAUDE.md`. The adapter is mechanically straightforward: a thin `GEMINI.md` import shim plus a `gemini/workflows/` set. Challenge: Gemini's agent model is less mature than Claude's; expect the adapter to be more workflow-heavy than agent-heavy in the near term.

**Sourcegraph Cody.** Weaker fit today. Cody's commands and context layer are less aligned with the agent+skill+command triad; the adapter would be mostly a `.cody/` rules folder and a single chat-driven workflow. Defer until a clearer agent-style surface lands.

**Continue.dev.** Medium fit. Continue has a `config.json` with `rules` and `models`; the adapter is a rules entry plus a `continue/workflows/` set. Continue's strength is the multi-model setup — the adapter doc should note that the Goal Loop's gate model is model-agnostic.

**Order of work.** Aider first (least friction, highest leverage for non-Anthropic-stack adopters). Gemini second (parallel branch to Claude Code; mechanically symmetric). Copilot third (more delicate; needs careful avoidance of Workspace's opinions). Continue and Cody as needed.

## Domain specialisation

Goal Loop is domain-neutral by [Article VII](../memory/constitution.md). Adopters specialising for security operations, research operations, content operations, regulatory monitoring, or anything else must specialise **without forking**. Three mechanisms exist, with a clear preference order.

### Domain packs vs. forks vs. overlays

| Mechanism | What it is | Use when | Cost |
|---|---|---|---|
| **Overlay** (preferred) | A folder in the adopter project that adds agents, skills, templates, and observe-source helpers without modifying the plugin folder. | The plugin's surfaces are sufficient; you're only adding new content. | Lowest. Upgrades the plugin in place. |
| **Domain pack** | An optional sibling repo or sub-folder (`packs/security-ops/`) that ships a curated set of agents + skills + templates + example goals. Installed by copy. | A coherent bundle exists that ten or more adopters in the same domain would reuse verbatim. | Medium. Pack maintenance becomes its own concern. |
| **Fork** | Copy the plugin and edit in place. | Never as a first choice. Only when an adopter needs to violate a constitution article (and accepts the cost of leaving the upgrade path). | Highest. No upgrades. |

The preference is **always overlay first**. A domain pack only earns life when the overlay pattern produces visible duplication across three or more adopters.

### When a domain pack earns a place in the baseline

A domain pack should *only* live next to the baseline when **all** of the following hold:

- [ ] The domain's vocabulary maps cleanly onto the existing phases without redefinition. (If "Observe" needs new meaning, this is not the right approach — amend the constitution instead.)
- [ ] The pack adds only consult-only agents, source types, decision dimensions, or templates — no new phase agents, no new phases.
- [ ] At least three independent adopters have run the pack against real goals and reported feedback (not just a maintainer demo).
- [ ] The pack's footprint is < 30 % of the baseline's surface count (so adopters don't drown in domain content when installing the plugin).
- [ ] A maintainer commits to upkeep with at least one named co-owner outside the core team.

Anything failing this checklist lives in a separate repo. The baseline stays minimal. See [Eric S. Raymond, *The Cathedral and the Bazaar* (1999)] on the "small core, large periphery" principle that has kept Unix-shaped systems usable across decades.

## Composition with other plugins

Goal Loop is composable but **does not coordinate**. The rule: Goal Loop owns its goals; other plugins own theirs; the human owns the cross-plugin sequencing.

### How Goal Loop composes

- **Alongside Specorator's `core-lifecycle`.** A Specorator feature can become the *goal* of a Goal Loop; the loop drives one stage (e.g., a stalled implementation slice) inside the Specorator stage taxonomy. The loop does not replace stages and does not write outside `goals/<slug>/`.
- **Alongside a Discovery sprint kit.** Discovery produces a brief; the brief becomes the goal's intent. The loop never invokes Discovery and Discovery never invokes the loop.
- **Alongside a project-management track.** A long-running project can be a recurring goal; the PM plugin owns ceremony (standups, retros, budgets); the loop owns the daily/weekly tempo of resolution work.
- **Alongside QA / security review.** A security review can be a one-shot goal whose acceptance is the findings checklist. The QA plugin's findings flow in as observations.

### How Goal Loop refuses to coordinate

- It will **not** dispatch other plugins' commands.
- It will **not** subscribe to or react to other plugins' state files.
- It will **not** add a "parent plugin" or "child plugin" field to `goal-state.md`.

Cross-plugin coordination is the human's job because the alternative is an emergent dependency graph that no maintainer can keep coherent. (See [Lehman's Laws of Software Evolution, 1980] on how unchecked feature growth degrades structure.) If a coordination need recurs across many adopters, the right move is a separate "conductor" plugin that orchestrates Goal Loop and others as peers — never a coordination feature inside Goal Loop itself.

## Improvement signals

The plugin's `/goal:trace` and the `trace-loop` skill already produce per-iteration reasoning trails. Aggregated across many iterations, these are the maintainer's primary improvement signal source. The maintainer should expect adopters to share *aggregates*, not raw traces (which contain goal content).

Metrics worth tracking (in adopter projects, surfaced to the maintainer via reports, not by the plugin sending anything):

| Metric | What a bad value means | What the maintainer should do |
|---|---|---|
| **Median iterations to closure** (per pattern) | Goals overshooting expected ranges (e.g. issue-resolution > 3 iterations median) | Investigate whether acceptance criteria are under-specified; sharpen `set-goal` skill prompts. |
| **Acceptance-met rate at closure** | < 70 % `close-met` vs. `close-abandon` | Often a goal-quality problem upstream; tune the goal-critic agent. |
| **Gate-cleared rate** (act gate approvals / proposals) | < 50 % approval rate | Decider is proposing too aggressively; revisit the ranking rubric defaults. |
| **Observe-source dead-rate** (sources producing zero signals across iterations) | > 20 % dead sources | The `observe` skill should warn during goal definition; ship a "source-fitness" check. |
| **Mean signals-per-iteration** | Sustained downward trend | Sources are stale; needs intervention but not necessarily a plugin change. |
| **Amendment frequency per goal** | > 1 amendment per 5 iterations | Goal-gate is letting under-specified goals through; tighten the `set-goal` gate. |
| **Phase-isolation violations** (cross-writes detected) | Any | Hard bug. Fix immediately; consider stricter Write tool scoping. |
| **Time-in-phase distribution** | One phase consuming > 70 % of total time | The skill prompts for that phase need work, or the agent's tool list is wrong. |

The maintainer should publish a quarterly *State of the Loop* writeup against these metrics, pulled from voluntary adopter reports. Two reasons: it forces the maintainer to read the signal regularly, and it builds an adopter community around shared evidence rather than anecdote.

## Anti-patterns

The plugin must NEVER become any of the following. These are operational constraints, not preferences.

1. **An auto-merge plugin.** The act gate is human by construction. No amount of confidence, no historical track record, no "low-risk-auto policy v2" justifies a path that bypasses humans for irreversible actions. See [constitution Article III](../memory/constitution.md) and [Article V](../memory/constitution.md).
2. **A scheduler daemon.** Cadence is informational. The plugin ships scheduler *recipes*, not a scheduler. The day the plugin runs a daemon is the day it owns uptime, retries, secret storage, and timezone bugs forever. See [`cadence-recipes.md`](cadence-recipes.md).
3. **A SaaS platform.** No hosted service, no telemetry endpoint, no remote registry. Adopters install by copy. The plugin's distribution model is "files in your repo". Everything else is a different product.
4. **A software-only tool.** Code, content, research, operations, governance, regulatory monitoring — the method serves all. Software examples are illustrative only, never normative. See [Article VII](../memory/constitution.md).
5. **A test-runner.** Acceptance verifiers (EP-11) ship the *interface* for verification, not a runner. The day the plugin runs tests is the day it competes with every test framework on earth and loses.
6. **An MCP server host.** External tool integrations are out of scope. Adopters wire MCP servers via their tool's native mechanism; the plugin references only standard tool surfaces.
7. **A multi-tenant orchestrator.** One human, one project, one set of goals. No "team workspace" feature, no shared state daemon, no cross-project goal dependencies. Multi-tenant is a different product.
8. **A workflow engine.** No DAGs, no conditional branches inside iterations, no per-phase retries. The loop is the workflow. Iteration is the retry.
9. **A LLM router.** The plugin is model-agnostic. It does not select models, balance load, or fallback chains. That belongs in the tool, not the plugin.
10. **An observability platform.** `/goal:trace` is read-only structured output. Adopters pipe it where they like (EP-10). The plugin is not Honeycomb, Datadog, or OpenLineage.

If a contribution proposes any of these, the maintainer says no in one sentence and links here.

## Roadmap shape

### How the maintainer picks what to work on next

A triage rubric, run on every adopter-reported gap, every contribution, and every speculative idea:

1. **Does it strengthen the method or weaken it?** A change that makes the loop more honest, more traceable, or more gated is welcome. A change that hides state, weakens gates, or works around the constitution is not.
2. **Is it solvable as an extension point?** If yes, write a [`customizing.md`](customizing.md) recipe or a new EP entry; do not change the baseline.
3. **Is it requested by ≥ 3 independent adopters?** Below that bar, it's anecdote, not signal. Write it down as a candidate; don't ship it.
4. **Can it be done without amending the constitution?** If no, the constitution amendment is the first deliverable, not the code. Use [`constitution-amendment-template.md`](../templates/constitution-amendment-template.md). Amendments to Articles I–III require the highest scrutiny.
5. **Does it break any contract in [`tool-adapters.md`](tool-adapters.md)?** A change that forces every adapter to re-implement something is a high cost; needs a clear payoff.
6. **What's the rollback?** Every change has a path back. If "we'd have to fork to undo this", the change is too big — slice it.

Voting and top-down both fail at this scale. The maintainer holds the call. Adopter votes are *evidence*, not *authority*.

### Innovation budget per release

A rough release split — adjust as the project matures, but the *shape* is durable:

- **50 % polish.** Bug fixes, doc tightening, template improvements, skill prompt refinement, glossary fixes, example freshening. The vast majority of value lives here. (See [Donald Knuth, *Literate Programming* (1984)] on the long compounding return on documentation work.)
- **30 % adopter-reported gaps.** Features that came from real use — usually new extension points, new patterns, sharper prompts. The bar: at least one named adopter, ideally three.
- **15 % maintainer-driven additions.** New tool adapter, new domain pack candidate, new EP. The maintainer is allowed taste here, but only after the first 80 % is paid.
- **5 % speculative.** Experiments. Unblocked. May get cut at release. Lives behind opt-in flags or in a `next/` folder until proven.

Releases that flip this — 50 % speculative, 5 % polish — are how plugins die. The maintainer should publish the split in each release note; it forces honesty about where the energy went.

## Contribution rubric

Contributions are welcome. Acceptance is not automatic. Every kind of contribution has a checklist.

### Accepting a new agent

- [ ] Is it **consult-only**? New *phase* agents need a constitution amendment first. Consult-only agents do not.
- [ ] Does it have a single, narrow scope expressible in one sentence?
- [ ] Is its tool list **narrower** than or equal to the phase agent that consults it? Broadening requires a justification in the amendment log per [`customizing.md`](customizing.md).
- [ ] Does it use domain-neutral vocabulary?
- [ ] Is there a worked example in `docs/examples/` showing where it gets consulted and what artifact it produces?
- [ ] Does it write only to its own outputs and never to another agent's artifact ([Article II](../memory/constitution.md))?

### Accepting a new skill

- [ ] Is it a how-to (skill) or a workflow (slash command)? Skills are reusable; commands are dispatched. Get the category right before discussing the content.
- [ ] Does it have a clear trigger language (natural-language + explicit)?
- [ ] Does it touch only the phase or artifact its name implies?
- [ ] Does it reference the shared rules in `skills/_shared/`?
- [ ] Is the SKILL.md frontmatter complete (`title`, `description`, etc.)?
- [ ] Does the skill avoid re-implementing the constitution or the method in prose? (Reference, don't restate.)

### Accepting a new template

- [ ] Does it preserve the canonical frontmatter fields the agents read?
- [ ] Is it framework-agnostic markdown — no language- or tool-specific assumptions in the structure?
- [ ] Is there a one-line entry in `templates/README.md` saying when to use it?
- [ ] Has it been used at least once in an example?

### Accepting a constitution amendment

- [ ] Is the proposal in [`constitution-amendment-template.md`](../templates/constitution-amendment-template.md) form, filled out completely?
- [ ] Does it name the article touched and quote the current text verbatim?
- [ ] Does it list every affected template, agent, skill, and doc?
- [ ] Does it include a rationale that points at a real loop, review, or incident — not a hypothetical?
- [ ] Is the human approver named with a timestamp?
- [ ] Is the version bump the right magnitude (Articles I–III = minor at minimum; wording-only = patch)?

Amendments to Articles I–III warrant a 14-day open comment window before acceptance. Other amendments may move on 7 days. The maintainer's default answer on a constitution amendment is **no**; the burden is on the proposer.

### General contribution hygiene

- Every PR cites the EP, anti-pattern, or constitution article it touches.
- Every PR includes a doc update in the same change (no "I'll write the doc later").
- Every PR has a worked example or test fixture exercising the change.
- Backward compatibility is preserved within a major version. Breaking changes wait for the next major and ship with a deprecation period — see `maintenance.md` for the defensive side of this rule.

## Open questions

The maintainer should settle these next, in roughly this order:

1. **EP-11 acceptance verifier interface.** What is the minimal typed contract for a verifier? Boolean + evidence pointer? Tristate (met / unmet / unknown) + evidence + rationale? Decide before any runtime-bearing verifiers ship.
2. **Domain-pack lifecycle.** When a pack outgrows "examples in adopter projects" and earns sibling-repo status, who maintains it? Co-owners? A `MAINTAINERS.md` per pack? Set policy before the first pack lands.
3. **Trace-export schema.** OpenLineage-shaped, OTLP-shaped, or a Goal-Loop-native shape? The decision shapes which observability ecosystems Goal Loop plugs into for the next five years.
4. **Aider adapter scope.** Does the Aider adapter cover one full iteration, or only the Act phase (where Aider's edit-loop strength lives)? The answer changes the adapter doc structure.
5. **Telemetry consent model.** Adopter-driven sharing only — but in what form? A `goal-loop report` skill that emits a sanitised aggregate? A schema for voluntary submissions? Decide before publishing a *State of the Loop*.
6. **Skill vs. command boundary.** The current split (skills are reusable how-tos, commands are dispatched workflows) works, but the boundary is fuzzy around `/goal:run`. Tighten the rule in a follow-up to `AGENTS.md`.
7. **Constitution v1.0.** When does the method move from v0.x to v1.0? Proposal: when (a) no Article I–III amendment has been needed for two release cycles, (b) at least five independent adopters have shipped, and (c) the worked-example set covers all five canonical patterns.
8. **A "stop the loop" gate.** Today, the only way a goal closes against the human's wishes is abandonment. Should there be a hard automatic stop (e.g. > 20 iterations, > 5 abandoned proposals in a row, > N failed acts) that forces human review? Lean yes — protect the human from runaway loops — but the gate's defaults need careful selection.

---

## References

The opinions above lean on the following published sources. None of these are linked; cite by author + title so the reference survives URL rot.

- John Boyd, *Patterns of Conflict* briefing and *The Essence of Winning and Losing* (1995–96), for the OODA loop.
- Eric S. Raymond, *The Cathedral and the Bazaar* (1999), for "small core, large periphery" and the bazaar contribution model.
- Richard Gabriel, *The Rise of Worse is Better* (1991), for the small-shipping-thing wins argument.
- Brian Foote and Joseph Yoder, *Big Ball of Mud* (1997), for the failure mode of frameworks without resistance.
- Meir M. Lehman, "Programs, Life Cycles, and Laws of Software Evolution" (1980), for the laws on feature growth and structural degradation.
- Donald Knuth, *Literate Programming* (1984), for the compounding return on documentation.
- Tim Peters, *PEP 20 — The Zen of Python* (2004), for "There should be one-- and preferably only one --obvious way to do it".
- Daniele Procida, *Diátaxis* (2017–) documentation framework, for the tutorials / how-tos / reference / explanation split underlying this doc set.
- IETF RFC 2119 and RFC 8174, for the MUST / SHOULD / MAY vocabulary used in constitution articles.
- Tom Preston-Werner, *Semantic Versioning 2.0.0*, for the versioning grammar `maintenance.md` documents.
- Hyrum Wright, *Hyrum's Law*, for why every observable behaviour will eventually be depended on (informs the backward-compatibility rule).

## See also

- [`method.md`](method.md) — the locked method definition that every improvement is measured against.
- [`customizing.md`](customizing.md) — adopter-facing companion (extensions in your project, not in the baseline).
- [`tool-adapters.md`](tool-adapters.md) — adapter contract; new adapters must satisfy it.
- [`memory/constitution.md`](../memory/constitution.md) — the ten articles every change is read against.
- [`templates/constitution-amendment-template.md`](../templates/constitution-amendment-template.md) — the required form for any change touching the articles.
- `maintenance.md` (defensive companion) — versioning, deprecation, security; sibling to this doc.
