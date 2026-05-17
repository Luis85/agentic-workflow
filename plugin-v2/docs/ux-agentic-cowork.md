---
title: Goal Loop — UX patterns for agentic cowork
folder: plugin-v2/docs
description: Deep UX research on agentic-cowork patterns and how they apply to the goal-loop plugin. For the maintainer and for adopters extending the plugin for their own users.
entry_point: false
---

# UX patterns for agentic cowork

> Background research on what makes humans and AI agents collaborate well, applied to the `goal-loop` plugin. Use this doc when you are shaping a new agent or skill and need to decide whether to **gate**, **infer**, or **surface**.

## The first-hour problem

A user who installs an agentic plugin is making one decision in the first five minutes and a different one in the first hour. In minute five they ask "is this thing alive?" — they need a visible heartbeat, one credible outcome, and a clear next move. In hour one they ask "do I trust this thing with work that matters?" — they need to have *seen* the agent decline, ask, escalate, and undo at least once. Both decisions are made on UX signals, not on README quality.

The Goal Loop plugin already does the structural work right: it has a contract (`goal-state.md`), a state machine, named gates, and named phases. What it does not yet do is *meet the user where their attention is*. A new adopter does not arrive ready to absorb eleven docs, twelve commands, and ten constitution articles. They arrive ready to absorb one verifiable success, one visible gate, and one trustworthy "you are here" surface — then leave for thirty minutes and come back.

This doc is the design budget. It names twelve patterns, scores each against the current plugin, and lists the cheapest moves that buy the biggest trust gain. Where a pattern is already honoured, the verdict says so. Where it is not, the verdict points at a file and a section.

## Twelve patterns (with verdicts for Goal Loop)

### Pattern 1 — Progressive disclosure

- **What it is.** Reveal complexity only when the user needs it. The first thing a user touches is a name and a one-line description; the next thing is the body of instructions; supporting material loads only on demand. Anthropic's Agent Skills standard formalises this for AI tools — frontmatter (~100 tokens) is always loaded, the SKILL.md body loads on match, references load on execution (Anthropic, *Equipping agents for the real world with Agent Skills*).
- **Research.** Nielsen Norman Group, *Progressive Disclosure*: complexity tiered into "common case visible, advanced case one click away" measurably reduces error rate and accelerates task completion. Amershi et al. CHI 2019 Guideline G1 ("Make clear what the system can do") and G2 ("Make clear how well") sit at the disclosure surface.
- **Goal Loop today.** Skills already use the YAML-frontmatter pattern with `name` + `description`. The README's "What you get" table is a strong second tier. The "Quick start (5 minutes)" block in `plugin-v2/README.md` lines 59–86 is a credible first-touch.
- **Gaps.** A new user is asked to read `method.md`, `glossary.md`, `usage-patterns.md` and a worked example *before* their first `/goal:start`. That is third-tier material at first-touch position. The `docs/README.md` "Brand new to the plugin" reading path lists four files before any command runs.
- **Recommended next steps.**
  1. Promote a 60-second path that requires *zero docs*: `/goal:start demo` → plugin elicits intent + acceptance → signs off → runs Observe on the demo folder. Land this above "Read first" in `docs/README.md`.
  2. Move `method.md` to the second tier; introduce it via a "want to know why?" link inside the first interactive output.
  3. Defer `constitution.md` to the third tier (linked from the first amend or override prompt, not from onboarding).

### Pattern 2 — Gating UX: when to ask, when to do

- **What it is.** Every agent decision is a four-cell matrix: ask-and-needed, ask-and-not-needed, act-and-correct, act-and-wrong. The cost of cell-two (asking unnecessarily) is friction; the cost of cell-four (acting without asking) is broken trust or worse. Horvitz CHI 1999 frames this as the **expected utility** of dialogue: ask when the expected cost of a wrong action exceeds the cost of the interruption, weighted by the probability the agent has misunderstood. The Microsoft Agent Governance Toolkit (2026) formalises this as deterministic human-in-the-loop for high-risk or irreversible actions.
- **Research.** Horvitz, *Principles of Mixed-Initiative User Interfaces* (CHI 1999): "inferring the user's goals and attentional status", "considering uncertainty about a user's goals", "employing dialog to resolve key uncertainties". Amershi G3 "Time services based on context", G10 "Scope services when in doubt".
- **Goal Loop today.** Both non-negotiable gates (goal gate, act gate) are explicit and named (Constitution Article III, `set-goal/SKILL.md` Step 5, `goal-loop/SKILL.md` Step 4). The `act_gate: low-risk-auto` escape hatch is a principled response to the cell-two cost. `risk-scout` exists as an opt-in pre-decide consult.
- **Gaps.** The plugin gates *between phases* well but does not yet gate *inside phases* well — for example, when `observer` finds zero signals on a declared source, it currently writes an empty observation and continues. That is a cell-three risk (acting silently on a degraded signal). The act gate UX (`goal-loop/SKILL.md` Step 4) reads as `Approve all / Approve subset / Reject all / Edit` — good as a list but no enforced minimum metadata (rationale per action, confidence, blast-radius) presented at the gate.
- **Recommended next steps.**
  1. Require each `decisions.md` entry to surface `confidence`, `reversibility`, and `blast-radius` at the act gate, lifted verbatim from the decision spec — do not require the user to scroll to find them.
  2. Add a "soft gate" pattern for in-phase escalation: when observer source returns nothing, dispatch a one-question `AskUserQuestion` ("source X returned no signals — broaden / retry / proceed empty / pause") rather than producing a degenerate artifact.
  3. Codify the gate-policy decision rubric in `docs/goal-orientation.md`: when to choose `always`, `low-risk-auto`, `never`. Today the choice is offered without guidance.

### Pattern 3 — Conversational onboarding without infantilisation

- **What it is.** First-run tours that hand-hold a developer feel patronising; first-run tours that demonstrate one capability and then step back feel respectful. Candu's teardown of Postman onboarding finds the strongest pattern is a **one-question wizard** that personalises context, then surfaces real product surface — not a five-screen overlay.
- **Research.** Norman, *The Design of Everyday Things*: signifiers should reveal affordances, not narrate them. UX literature on developer tools: experienced developers will abandon a tool that requires more than three onboarding clicks before showing real output (Stack Overflow Developer Survey, recurring finding 2021–2025).
- **Goal Loop today.** `set-goal/SKILL.md` Round A–C is a structured intake interview with batched `AskUserQuestion` (≤ 4 questions per round). This is well-judged for the *substance* of goal definition but is the *only* onboarding the plugin ships — there is no "watch one loop run" demo path.
- **Gaps.** No first-run demo goal. The `/goal:start demo` example in README is text the user must type, not a one-command bootstrap. No "see one loop run before defining your own" affordance.
- **Recommended next steps.**
  1. Ship a `/goal:demo` command (or `/goal:start --demo`) that pre-fills a one-shot goal against `goals/demo/`, signs the goal gate on the user's behalf with a visible "demo mode" badge, and runs one Observe-Orient-Decide cycle with the act gate explicit. Total user actions to first artifact: one.
  2. After `/goal:demo`, surface "now do your own: `/goal:start <slug>`" as the next-step prompt. Do not return the user to docs.
  3. Keep the structured intake unchanged for real goals — it is doing the right work.

### Pattern 4 — "You are here" affordances

- **What it is.** When users lose track of where they are in a multi-step flow, they need a single surface that answers: "what phase, what iteration, what artifact just landed, what comes next, who is waiting on whom." Nielsen Heuristic #1 (Visibility of system status) is the foundational version; for agentic loops it has to extend to *agent* status, not just *system* status.
- **Research.** Nielsen, *10 Usability Heuristics*: "the design should always keep users informed about what is going on, through appropriate feedback within a reasonable amount of time". Amershi G4 "Show contextually relevant information". Agentic-specific: deepsense.ai's *Coordinate or Collapse* and HatchWorks' *Agent UX Patterns* both single out shared-trace objects as the missing primitive in most agentic systems.
- **Goal Loop today.** `/goal:status` is read-only and is the closest thing to a "you are here" surface. `/goal:trace` walks one iteration's reasoning chain. Both exist. `goal-state.md` carries `current_phase` and `iteration` in frontmatter.
- **Gaps.** `/goal:status` output format is not specified in the command file (`commands/goal/status.md` referenced but no canonical example in this research). A user who has been away for a day cannot quickly answer "what changed since I last looked?". No diff view, no "since last touched" delta.
- **Recommended next steps.**
  1. Specify the canonical `/goal:status` output: 8–12 lines, frontmatter summary + last 3 `## History` rows + next recommended command. Bake into `commands/goal/status.md`.
  2. Add `/goal:status --since <iso-time>` to surface what changed since a timestamp, primarily for recurring-mode goals.
  3. Surface "you are here" implicitly: every per-phase skill ends its turn with a one-line state stamp (`phase: orient → decide | iter 3 | next: /goal:decide`).

### Pattern 5 — Trust calibration

- **What it is.** Users do not arrive trusting an agent; they calibrate trust over the first hour and the first week. Calibration is **bilateral** — the user trusts the agent more *and* the agent reveals where its confidence is low. Over-trust (user believes agent more than warranted) and under-trust (user ignores correct agent output) are both UX failures, not user failures.
- **Research.** Amershi G2 "Make clear how well the system can do what it can do" and G11 "Make clear why the system did what it did" are calibration guidelines. Microsoft HAX Toolkit operationalises this with disclosure patterns. Cursor's product writing on "trust through visible review" — staged changes, sandboxed automations, never auto-apply without explicit policy — is the leading agentic-tool implementation (Cursor, *Best practices for coding with agents*).
- **Goal Loop today.** `orienter` cites observations (Article IV); `decider` is expected to carry rationale and confidence (Article VIII, `method.md` §Quality gates "Decision rationale" — but marked opt-in). `loop-reviewer` cites acceptance criteria explicitly with per-criterion verdicts. The reversibility bias (Article V) and the rollback-plan requirement are trust-calibration features.
- **Gaps.** Decision-rationale and confidence are **opt-in** quality gates rather than required. A new user does not see them by default. The plugin has no mechanism for the agent to *say it is not sure* — orientation either cites or escalates, no middle ground.
- **Recommended next steps.**
  1. Promote `decision_rationale` and `decision_confidence` from opt-in to required in `method.md` §Quality gates. Cost: one schema row. Benefit: every act gate ships with calibration data.
  2. Add a `## Confidence` line to `orientation.md` — `high | medium | low` with one-sentence justification — distinct from the open-questions section. Lets the orienter signal weak orientation without escalating.
  3. Surface the `## Risks surfaced` block from `risk-scout` at the act gate even when its severity is low, marked clearly as "risk-scout consulted, no blockers" — absence of risk is itself signal.

### Pattern 6 — Mixed-initiative principles

- **What it is.** Horvitz's twelve critical factors for mixed-initiative interfaces: developing significant value-added automation, considering uncertainty about a user's goals, considering the status of the user's attention in timing of services, inferring ideal action in light of costs and benefits, employing dialog to resolve key uncertainties, allowing efficient direct invocation and termination, minimising the cost of poor guesses, scoping precision of service to match uncertainty, providing mechanisms for efficient agent–user collaboration to refine results, employing socially appropriate behaviours, maintaining working memory of recent interactions, and continuing to learn by observing.
- **Research.** Horvitz, *Principles of Mixed-Initiative User Interfaces* (CHI 1999). The principles that map most directly onto plugin-driven agentic loops: value-added automation, dialogue to resolve uncertainty, efficient direct invocation, scoping precision to uncertainty, minimising poor-guess cost.
- **Goal Loop today.** Strong on "employing dialogue to resolve key uncertainties" (every gate is a dialogue), "efficient direct invocation and termination" (slash commands, pause/resume, manual close). Weak on "maintaining working memory of recent interactions" beyond the per-goal state — there is no cross-goal memory, no "what did this user do last time I was asked something like this".
- **Gaps.** "Scoping precision to uncertainty" — the plugin treats decisions as binary (approve / reject) and does not let the agent return a *partial* decision spec scoped to its own confidence. "Continuing to learn by observing" — no mechanism for lessons-learned to feed forward into the next goal of similar shape.
- **Recommended next steps.**
  1. Allow `decider` to return a decision set with explicit "I would do X if you confirmed Y" partial commitments — the act gate becomes a small joint refinement, not a yes/no.
  2. Add a `lessons.md` per goal (template already exists per the README's templates list) and a `/goal:lessons` read command that surfaces relevant prior lessons at `set-goal` time. Bounded carry-forward, not unbounded memory.

### Pattern 7 — Feedback latency and "thinking visible"

- **What it is.** Users tolerate computation time; they do not tolerate silence. Studies of progress indicators find users will wait roughly **3× longer** with a visible indicator than without (UXmatters, *Handling Delays*). The agentic-specific version: stream intermediate artifacts, not just spinners.
- **Research.** Redis, *Streaming LLM Responses*: "silence reads as: is it broken?". Anthropic, *Building with extended thinking*: visible reasoning blocks reduce abandonment. Amershi G3 "Time services based on context".
- **Goal Loop today.** Each phase produces a named artifact on disk (`observations/<ts>.md`, `orientation.md`, etc.); these are the equivalent of intermediate progress. The plugin assumes the agent harness (Claude Code, Codex, Cursor) handles in-turn streaming.
- **Gaps.** A long-running `observer × N` fan-out has no surfaced progress — the user sees the eventual merged output, not "source A done, source B running, source C waiting". A parallel `actor × M` is similarly opaque.
- **Recommended next steps.**
  1. In parallel-observer mode, write a `goals/<slug>/observations/_progress.md` that each spawned observer appends to on start and on completion. Cheap, file-system-only, no harness dependency.
  2. Document in `hooks-recipes.md` an opt-in PostToolUse hook that prints `observer-<id>: done` after each observation lands. Surfaces fan-out progress to terminal users without needing the harness to stream.
  3. After 30 seconds with no artifact, the orchestrator emits a "still working — last phase: orient, started at <ts>" line. Concrete heartbeat for the user.

### Pattern 8 — Concept introduction order

- **What it is.** A plugin with a constitution, a method doc, a glossary, agents, skills, commands, templates has a **concept stack** that must be introduced in dependency order, not in alphabetical order. The minimum viable concept stack to *run* (not to understand) the plugin is much smaller than the docs imply.
- **Research.** Norman, *The Design of Everyday Things*: "the system image" — what the user infers from the system itself — must be coherent before any external documentation matters. Costanza-Chock, *Design Justice*: technical vocabulary that excludes domain-neutral users is an access barrier, not a precision gain.
- **Goal Loop today.** The README's `What you get` table introduces seven concept categories (method, subagents, skills, slash commands, templates, docs, examples) in one glance. The docs README lists 15 files. Glossary exists but is third-tier reading.
- **Gaps.** The minimum viable concept stack to run a one-shot goal is **goal**, **acceptance criterion**, **observe source**, **act gate**. The user does not need to know about *phase isolation*, *parallel observers*, *consult-only agents*, or *amendment process* until they have run one loop. Today's onboarding does not partition this way.
- **Recommended next steps.**
  1. Add a `docs/concept-stack.md` (or a section in `glossary.md`) that names the four "first-loop concepts" explicitly and links each to one sentence in `goal-state-template.md`.
  2. Re-order the `docs/README.md` reading path: "Brand new" → just the four concepts and one example. "After your first loop" → method, glossary, usage-patterns. "Extending" → customizing, hooks, cadence.
  3. Reserve constitutional concepts (phase isolation, reversibility bias) for the *third* reading path — they belong when the user is about to deviate, not on day one.

### Pattern 9 — Recovery: when things go wrong

- **What it is.** Fault-tolerant UI literature (going back to PARC and continued in operating-systems UX) treats recovery as a first-class flow, not an error handler. Three guarantees: the user's work is never silently lost, the user can always reach a known-good state, and the system can explain what just happened in plain terms.
- **Research.** Nielsen H#3 "User control and freedom" (clearly marked emergency exit), H#9 "Help users recognize, diagnose, and recover from errors". Amershi G9 "Support efficient correction". Microsoft Agent Governance Toolkit emphasises sandboxed execution as a recovery primitive.
- **Goal Loop today.** `status: paused` and `status: blocked` are first-class states; `/goal:close` is a manual override; the orchestrator never edits another agent's artifacts (Article II) so corruption is contained. `troubleshooting.md` exists.
- **Gaps.** No documented "undo last phase" affordance. If `actor` writes a wrong action log, the user has to manually edit it or delete it — there is no `/goal:undo` or `/goal:rollback-phase`. The "what just happened" surface is `/goal:trace`, which is comprehensive but verbose; nothing maps to "give me a 5-line summary of the last 10 minutes".
- **Recommended next steps.**
  1. Add `/goal:rollback-phase [slug]` that archives the most recent phase artifact and resets `current_phase` to the prior phase, with a `## History` entry recording the rollback. Confirms via `AskUserQuestion`.
  2. Add a `## Last 10 minutes` summary mode to `/goal:trace` (or a new `/goal:since` command) that returns a tight delta, not a full reasoning walk.
  3. Document in `troubleshooting.md` the canonical recovery flows: agent wrote wrong artifact (rollback-phase), gate refuses (review goal), goal cannot advance (amend or close-abandon).

### Pattern 10 — Affordance vocabulary

- **What it is.** Technical vocabulary in user-facing surfaces is a Pareto trade. Precise terms ("act gate", "loop closure", "phase isolation") win when the user is a domain expert and the alternative is ambiguity. They lose when the user is encountering the concept for the first time and the term blocks comprehension. NN/G's *Technical Jargon*: "jargon is relative — whether a word counts as jargon depends on who is reading it".
- **Research.** Costanza-Chock, *Design Justice*: vocabulary chosen without considering who is locked out is a design failure. Nielsen H#2 "Match between system and the real world". Microsoft HAX G5 "Match relevant social norms".
- **Goal Loop today.** Vocabulary is *locked* and *consistent* — `method.md` §"Naming reference" enforces verbatim use across artifacts. Glossary exists. Domain neutrality is constitutional (Article VII). These are strengths.
- **Gaps.** The user encounters precise terms ("dispatch", "fan out", "act gate", "loop closure", "phase isolation", "current_phase enum", "scope pseudo-phase") in the first three docs without progressive disclosure of meaning. The README uses "consult-only agents" without defining it in-line.
- **Recommended next steps.**
  1. Audit the README and `method.md` for first-mention terms; ensure each is parenthetically glossed ("act gate — the human approval before any irreversible action") on first use. Keep the glossary as the authoritative source.
  2. Reserve precise vocabulary for the second touch (after the user has seen the concept act); use plain phrasing for the first touch. Example: README says "the human signs off before the agent acts" (plain) and links to "act gate" (precise) for those who care.
  3. Never sacrifice precision in `method.md` — domain experts arrive at that doc and benefit from the locked vocabulary. Audit only the first-touch surfaces.

### Pattern 11 — Asynchronous agentic UX

- **What it is.** When an agent runs in the background (cron-triggered daily brief, fan-out observers, parallel actors), the user is **not present** during the work. The surface they return to is the only feedback channel. Async agentic UX literature names two failure modes: the silent-success ("agent ran, you would not know unless you opened the file") and the silent-failure ("agent failed, you assumed success").
- **Research.** LogRocket, *UI patterns for async workflows*: "show queued or pending statuses with indications of how many jobs are ahead and estimated start time". OpenAI Codex GitHub issue #10685 ("Show background process progress") and the Microsoft Agent Framework's background-responses pattern both highlight this gap.
- **Goal Loop today.** Recurring mode + cadence is supported in goal definition; `brief.md` is the canonical async surface. Cadence is *informational only* — the plugin schedules nothing (Glossary, "Cadence"). Adopters wire their own scheduler via `cadence-recipes.md`.
- **Gaps.** No documented pattern for "the agent ran overnight; what is the one surface I check this morning?". `brief.md` exists but its expected shape and the "did it actually run?" signal are not documented. No fan-out progress (covered in Pattern 7) compounds this.
- **Recommended next steps.**
  1. Specify `brief.md` shape in a template: top-of-file "since last brief: <delta>", three bullets of "what changed", three "what you should do today", explicit "next scheduled run" timestamp.
  2. For scheduled goals, write a `goals/<slug>/_last_run.md` after each cadence run with `started_at`, `ended_at`, `outcome`, `next_scheduled`. A user returning after 24h can answer "did it run?" in one read.
  3. In `cadence-recipes.md`, add a "missed-run detection" recipe: if `_last_run.md` is older than 2× cadence, surface a warning at the next `/goal:status` call.

### Pattern 12 — "What would change your mind"

- **What it is.** A high-trust agent does not only tell the user what it would do; it tells the user **what evidence would make it do something different**. This is the steel-man pattern from epistemics, ported to agentic UX. It is also the operational form of Amershi G11 ("Make clear why the system did what it did") — explained not as post-hoc justification, but as a falsifiable counterfactual.
- **Research.** Pre-mortem literature (Klein, 2007; reformulated in agentic-AI contexts by ExplainX and others): name the failure mode *now* so it is visible, not just the success mode. Schön, *The Reflective Practitioner*: reflective practitioners surface their *frames* — the assumptions that, if changed, would change the decision.
- **Goal Loop today.** `risk-scout` is the structural beginning of this pattern — adversarial review before decide, surfaced as a risks block the act gate sees. `goal-critic` does similar adversarial work pre-sign-off. Both are consult-only (read-only, do not write to phase artifacts).
- **Gaps.** `risk-scout` surfaces *what could go wrong*, not *what would change my recommendation*. The decision spec carries rationale (when opt-in) but not "the assumption this decision depends on most heavily". No explicit counterfactual surfacing.
- **Recommended next steps.**
  1. Add a `## Load-bearing assumption` line to each action spec in `decisions.md`: one sentence naming the assumption the action depends on most. If that assumption flips, the decider would re-rank. Surfaced at the act gate.
  2. Extend `risk-scout` to optionally emit a `## Would change rank` block — "if signal X were absent, action Y would drop below action Z". Frames the risk against the decision, not in the abstract.
  3. In recurring goals, have `loop-reviewer` track which load-bearing assumptions have held across iterations. Cheap calibration signal over time.

## Cross-pattern principles

Five principles cut across the twelve patterns; pull these into any new agent or skill design.

1. **Reveal in tiers; act in one.** A user should be able to act on the plugin with one decision, then learn the second tier on demand. Patterns 1, 3, 8, 10 all reduce to this.
2. **Gates carry calibration data, not just permission asks.** An act gate that says "approve / reject" without showing confidence, reversibility, blast-radius, and load-bearing assumption is asking the user to underwrite a black box. Patterns 2, 5, 12 all assert this.
3. **Silence is the worst signal.** Visible heartbeat, intermediate artifacts, and progress files cost almost nothing and buy disproportionate patience. Patterns 4, 7, 11 all converge here.
4. **Recovery is a first-class flow.** Undo-last-phase, status-since, rollback-action are not nice-to-haves; they are the difference between trying again and abandoning. Patterns 4, 9, 11.
5. **Domain neutrality is non-negotiable, but plain language is the entry point.** Vocabulary precision is a tool, not a goal. Patterns 8, 10. The constitution's Article VII is already explicit on this — apply it at the first-touch surfaces, not only in template authorship.

## Anti-patterns the plugin must avoid

- **Asking before showing.** Forcing the user through Round A–C intake before they have seen the loop run at all. Counter-move: ship `/goal:demo`.
- **Silent success.** A recurring goal that ran but wrote no breadcrumb a returning user can find in one read. Counter-move: `_last_run.md` and a `brief.md` shape spec.
- **Silent degradation.** An observer that wrote an empty observation because its source was down, with no surfaced signal. Counter-move: soft-gate in-phase escalation.
- **Approve/reject without metadata.** Act gates that surface action names but not confidence, reversibility, or load-bearing assumption. Counter-move: required metadata at the gate.
- **Vocabulary wall on first touch.** README and method.md throwing six precise terms at the user before they have signed one goal. Counter-move: gloss first-mentions in-line; preserve precision for second-touch.
- **Unbounded carry-forward.** Letting "lessons learned" become unbounded memory the agent carries between unrelated goals. Counter-move: explicit, scoped lessons surfaces tied to goal-shape similarity, gated by the user.
- **Wizardised first-run.** A five-screen overlay that hand-holds without showing real product surface. Developers will abandon. Counter-move: one-command demo with a clear "now do your own" hand-off.

## Open research questions

- **Cross-goal memory shape.** What is the right primitive for "this user has run 20 incident-triage goals; surface the patterns they have actually adopted"? Bounded by what unit? File, frontmatter tag, vector embedding?
- **Trust calibration timeline.** What does the trust curve look like across the first week of plugin use? At what point does a user stop reading every act-gate metadata field, and what should the plugin do then — collapse the gate, or insist on it?
- **Soft-gate vs hard-gate cost.** What is the actual cost (measured in user-friction-seconds) of a soft `AskUserQuestion` vs a hard gate? Where does the plugin pay one when the other would have sufficed?
- **Async surface decay.** A returning user after 24h is one case; after 7 days is another; after 30 days is a third. What does the recurring-goal surface need to look like to remain legible at each horizon?
- **Vocabulary localisation.** The plugin is domain-agnostic in *intent* but English-precise in surface. What does the same gating UX look like in a non-English locale, or in a domain whose practitioners do not share the OODA vocabulary?

## References

- Saleema Amershi, Dan Weld, Mihaela Vorvoreanu, Adam Fourney, Besmira Nushi, Penny Collisson, et al. *Guidelines for Human-AI Interaction*. Proceedings of the 2019 CHI Conference on Human Factors in Computing Systems, 2019.
- Eric Horvitz. *Principles of Mixed-Initiative User Interfaces*. Proceedings of the SIGCHI Conference on Human Factors in Computing Systems (CHI '99), pp. 159–166, ACM Press, 1999.
- Jakob Nielsen. *10 Usability Heuristics for User Interface Design*. Nielsen Norman Group, 1994 (refined from Nielsen & Molich, 1990).
- Jakob Nielsen. *Progressive Disclosure*. Nielsen Norman Group.
- Jakob Nielsen. *Visibility of System Status (Usability Heuristic #1)*. Nielsen Norman Group.
- Hoa Loranger. *Technical Jargon*. Nielsen Norman Group.
- Don Norman. *The Design of Everyday Things*. Basic Books, revised edition 2013.
- Donald Schön. *The Reflective Practitioner: How Professionals Think in Action*. Basic Books, 1983.
- Sasha Costanza-Chock. *Design Justice: Community-Led Practices to Build the Worlds We Need*. MIT Press, 2020.
- Gary Klein. *Performing a Project Pre-mortem*. Harvard Business Review, September 2007.
- Microsoft. *HAX (Human-AI Experience) Toolkit*. Microsoft Research.
- Microsoft. *Agent Governance Toolkit — Runtime Security for Autonomous AI Agents*. Microsoft Open Source Blog, April 2026.
- Anthropic. *Equipping agents for the real world with Agent Skills*. Anthropic Engineering, December 2025.
- Anthropic. *Building with Extended Thinking*. Claude API Documentation.
- Cursor. *Best Practices for Coding with Agents*. Cursor Product Documentation.
- Cursor. *Money Forward — Bringing Coding Agents to Product, Design, and QA*. Cursor Blog.
- OpenAI. *GPT-5 Prompting Guide*. OpenAI Developer Documentation.
- Redis. *Streaming LLM Responses: Make Your AI App Feel Fast*.
- Redis. *How to Improve LLM UX: Speed, Latency & Caching*.
- LogRocket. *UI Patterns for Async Workflows, Background Jobs, and Data Pipelines*.
- UXmatters. *Handling Delays*. July 2018.
- deepsense.ai. *Coordinate or Collapse: Why Enterprise Agentic Systems Break at Scale*.
- HatchWorks. *Agent UX Patterns: Chat-First UX Fails. Use These Patterns Instead*.
- OWASP. *Top 10 for Agentic Applications, 2026*.
- Stack Overflow. *Developer Survey* (recurring, 2021–2025) — adoption-friction data points.
