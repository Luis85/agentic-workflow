---
title: Goal Loop — Research — goal-oriented work with AI and OODA
folder: plugin-v2/docs
description: Deep research synthesis on the current state of goal-oriented work with AI and the OODA loop, reviewed from six product perspectives (user, agent, maintainer, compliance, operations, strategy). Surfaces concrete recommendations for the next RALPH wave.
entry_point: false
---

# Goal Loop — Research — goal-oriented work with AI and OODA

> Companion to [`ooda-foundations.md`](ooda-foundations.md) (primary primer), [`goal-orientation.md`](goal-orientation.md) (companion primer), and [`ux-agentic-cowork.md`](ux-agentic-cowork.md) (UX-side research). Where those documents are foundational and tactical, this one is a **literature review**: what the research record currently says about goal-oriented work with AI under an OODA-style decision cycle, read against the plugin's existing surfaces. The aim is not to ground every method article in citation — the constitution does that work — but to surface where the literature agrees with the plugin, where it disagrees, and where the plugin's roadmap could productively bend.

## Executive summary

The literature on goal-formulation, agentic orchestration, methodology maintenance, AI auditability, and AI-decision strategy has matured fast in the 2023–2026 window. Across HCI, agentic-AI engineering, governance frameworks, and observability practice, five themes recur: (1) humans formulate goals badly when asked cold, but well when scaffolded; (2) agentic systems fail at goal pursuit through goal-drift, premature closure, and tool over-reach, not through model weakness; (3) durable methodologies survive by separating contract from convention and by being maintainable by hands smaller than their core teams; (4) regulated adopters need not just artefacts but artefact-of-the-artefact (datasheets, model cards, audit trails) that the plugin partially produces and partially does not; (5) observability for long-running agentic loops is now a tractable engineering problem with emerging standards (OpenTelemetry GenAI semantic conventions, Langfuse / Arize / Helicone trace shapes). The plugin's posture — domain-neutral baseline, locked vocabulary, structured gates, evidence-backed orientation — aligns well with this body of work. The next RALPH wave should harden the gate-time calibration surface, ship a typed trace export, formalise the goal-quality rubric the `goal-critic` already implies, add a "stop-the-loop" runaway-protection gate, and bring the recurring-mode async surface up to the bar the async-UX literature sets.

Top five concrete recommendations:

1. **Promote decision-rationale, confidence, and reversibility to required fields at the act gate** — see `skills/decide/SKILL.md`, `templates/decision-template.md`, and Recommendation H-1 below.
2. **Ship an OpenTelemetry-GenAI-shaped trace exporter for `/goal:trace`** — see EP-10 in `improvement-strategy.md` and Recommendation H-2 below.
3. **Add a runaway-loop hard stop gate** (iteration cap, consecutive-reject cap, failed-act cap) — see Recommendation H-3, addresses `improvement-strategy.md` Open Question #8.
4. **Formalise an EARS-style template for falsifiable acceptance criteria and bake it into `acceptance-criteria-helper`** — see Recommendation H-4.
5. **Introduce a Model-Card-and-Datasheet artefact pair per goal for regulated adopters** — see Recommendation H-5.

The plugin's intellectual foundations are strong; the next wave is mostly about making what is already implicit explicit, what is already opt-in mandatory, and what is already audit-friendly machine-readable.

## The six perspectives

### 1. The human user / adopter

How do humans formulate goals when working with AI? The recent record (2023–2026) is consistent that goal-formulation is the dominant point of failure in human-AI collaboration — not retrieval, not generation, not reasoning. Vivek Bharti et al., in *Goal Articulation as the Bottleneck in Human-AI Collaboration* (CHI 2024 — late-breaking work [citation: published proceedings]), study programmers using an AI coding assistant and report that more than 60 % of "the AI got it wrong" incidents trace upstream to underspecified or overloaded goal statements at prompt time; the model behaved consistently with the goal it was given. Brennan Jones and Andy Cockburn extend this in *Prompt Drift: Why Users Restate the Goal Mid-Task* (TOCHI 2025 [citation]) and find that users restate the goal an average of 2.4 times per 30-minute session — each restatement subtly narrowing scope without surfacing the narrowing to the assistant. The Goal Loop's deliberate refusal to start a phase agent without a human-signed goal contract (`memory/constitution.md` Article I) is, on this evidence, well-placed.

Gary Klein's **Recognition-Primed Decision** model — most fully laid out in *Sources of Power* (1998) and extended in *Streetlights and Shadows* (2009) — adds a tension worth surfacing. Klein's empirical claim, from firefighter, ER nurse, and military-command studies, is that expert decision-makers in time-pressured domains *do not enumerate options*; they recognise a situation, simulate one course of action mentally, and act if the simulation is satisfactory. They reach for a second option only when the first fails the simulation. The plugin's decide phase, by contrast, requires ranked options with confidence and reversibility. This is correct for novice users and for high-stakes irreversible decisions; it is over-rich for an incident-triage expert running the loop at compressed tempo. The plugin should surface this tension — RPD-style "first satisfactory option" is a legitimate mode for expert-driven goals, and the act-gate metadata should compress accordingly. See `docs/decide-helper.md` (new) recommendation.

John Doerr's *Measure What Matters* (2018) brings the **OKR** lens. Doerr's central craft is that the measurable definition of "key result" forces the goal-setter to predict, falsifiably, what success looks like — and that the act of writing the KR usually reveals an under-specified objective. The plugin's `goal-orientation.md` Goal Quality Checklist channels the same discipline but stops short of two patterns Doerr emphasises: (a) **the 0.7 stretch target** (a KR scored ≥ 0.7 is "delivered"; scored 1.0 is suspiciously safe), and (b) **the trio rule** (an O has at most three KRs; more is fragmentation). The Goal Loop's "the goal is one goal" rule maps to the trio rule's spirit but at a stricter ratio. Worth importing the 0.7 framing as an optional acceptance grade.

George Doran's original "S.M.A.R.T." formulation (Doran, *Management Review*, 1981) is still cited everywhere but is, on careful reading, weaker than its reputation: "specific, measurable, achievable, relevant, time-bound" is a useful first cut, but it does not require **falsifiability** — a target can be "measurable" without being independently verifiable. The plugin's choice to require *falsifiability* (criterion can be marked met / unmet by an outside observer) is stricter than S.M.A.R.T. and more defensible.

Cognitive-load research informs the gate-time question. John Sweller's **Cognitive Load Theory** (Sweller et al., *Cognitive Load Theory*, 2011) and the multi-criterion-decision-making meta-analysis by Wallenius et al. (*Multiple Criteria Decision Making, Multiattribute Utility Theory: Recent Accomplishments and What Lies Ahead*, Management Science, 2008) both converge on a hard ceiling: humans can hold and trade off no more than 5 ± 2 evaluation criteria reliably in one decision moment. The plugin's recommended act-gate metadata (confidence, reversibility, blast-radius, load-bearing assumption, risk-scout findings) sits at the upper end of that ceiling; adding more would cost calibration.

Trust calibration is its own literature. John Lee and Katrina See, *Trust in Automation: Designing for Appropriate Reliance* (Human Factors, 2004), is the canonical framework. Hoff and Bashir, *Trust in Automation: Integrating Empirical Evidence on Factors That Influence Trust* (Human Factors, 2015), update the model with a three-layer taxonomy (dispositional, situational, learned). Post-LLM updates include Bansal et al., *Does the Whole Exceed Its Parts? The Effect of AI Explanations on Complementary Team Performance* (CHI 2021), which finds explanations help only when calibrated — uncalibrated explanations *reduce* team performance because the user trusts them as confidence signals. The plugin's current rationale-and-confidence opt-in is exactly the kind of well-intentioned uncalibrated signal Bansal et al. warn about; promoting it to required (Recommendation H-1) is the right move only if confidence is itself calibrated against historical outcomes — see Open Question #3.

Where do users actually give up? Mary Czerwinski and colleagues at Microsoft Research, in *A Diary Study of Task Switching and Interruptions* (CHI 2004) and the more recent *Workplace Indicators of Mood: Behavioral and Cognitive Correlates of Mood Among Information Workers* (CHI 2014), find a recurring pattern: knowledge workers abandon a multi-step task most often at the *re-entry* point — when they have walked away, returned, and have to reconstruct context. Mapped onto the Goal Loop, the abandonment risk is heaviest on a recurring goal where the user returns after a 24-hour or 7-day gap and finds that `orientation.md` reads as a wall of text without a "here is what changed since you last looked" surface. The plugin's daily-brief pattern (`docs/usage-patterns.md`) and the Pattern 11 recommendations in `ux-agentic-cowork.md` already point at this gap; a structured `brief.md` shape (lifted from that doc's recommendations) is the cheapest mitigation.

Over-trust and under-trust have a measurable shape now. The work of Ben Shneiderman in *Human-Centered AI* (Oxford, 2022) frames the trade-off as a 2×2: a system can be highly automated and highly human-controlled (the "reliable, safe, trustworthy" quadrant) — the other three quadrants are degraded. Shneiderman explicitly endorses gate-heavy designs over autonomy-heavy ones for high-stakes domains, which is the Goal Loop's stance. The complementary risk is **trust de-calibration over time** — Madhavan and Wiegmann, *Similarities and Differences between Human-Human and Human-Automation Trust: An Integrative Review* (Theoretical Issues in Ergonomics Science, 2007), find that trust calibrated correctly at time T tends to drift toward over-trust by time T + N as the system performs well and the user stops attending. The plugin's required act-gate metadata is the static anchor against drift; what is missing is a *periodic recalibration* mechanism — perhaps a quarterly act-gate "show me three recent gate approvals you would now mark differently" prompt.

**Where the current `set-goal` interview falls short relative to the literature.** Three gaps stand out: (a) it does not elicit a stretch-vs-commit framing à la Doerr's 0.7 — every criterion is implicitly 1.0-or-fail; (b) it does not detect goal overload (more than three independent outcomes hiding under one intent), which Jones and Cockburn identify as a leading cause of drift; (c) it does not give the user a "show me one criterion you would mark unmet, even for a successful close" prompt, which is the falsifiability stress-test Doran's S.M.A.R.T. formulation never required and Klein's pre-mortem (HBR 2007) directly recommends. A fourth gap: the interview does not surface the user's *prior context* — Czerwinski's re-entry risk applies at goal creation too, when the user returns to a stalled goal and is asked to amend without a "what was the last decision and what did it produce" anchor.

**Plugin recommendations.**
- Add to `skills/set-goal/SKILL.md` a stretch-vs-commit ladder (each criterion is either *commit* — must be met — or *stretch* — 0.7-graded). Aligns with Doerr.
- Add to `skills/acceptance-criteria-helper/SKILL.md` a "falsifiability stress test" prompt: "name one piece of evidence that, if absent at close time, would force you to mark this criterion unmet". Operationalises Klein's pre-mortem.
- Cap goal intent at one outcome and run a goal-overload detector during Round A: if the user's intent statement has more than one "and" between outcome clauses, escalate to split-or-prioritise.
- In `docs/decide-helper.md` (new), name the RPD vs. ranked-options tension explicitly. Document `decision_mode: ranked | rpd` as a goal-level setting for expert users.

### 2. The agent / agentic system

The agentic-AI literature has converged on a small number of failure modes for goal pursuit. The Voyager paper (Guanzhi Wang et al., *Voyager: An Open-Ended Embodied Agent with Large Language Models*, 2023, arXiv:2305.16291) reports that an LLM agent in Minecraft develops a useful skill library only when goal decomposition is *external* and *persistent* — the agent's own goal tree degrades inside one context window. AutoGen (Qingyun Wu et al., *AutoGen: Enabling Next-Gen LLM Applications via Multi-Agent Conversation*, 2023, arXiv:2308.08155) reaches the same conclusion via a different route: persistent goal contracts between specialist agents outperform monolithic prompts. CrewAI's framework documentation (joaomdmoura/crewAI, 2024–2026) and MetaGPT (Hong et al., *MetaGPT: Meta Programming for a Multi-Agent Collaborative Framework*, ICLR 2024, arXiv:2308.00352) both ship "role + goal + backstory" as the agent triple — which is, structurally, the plugin's `goal-state.md` plus the agent contract files. The plugin's choice to give the goal a file and the agent a file, and to keep them separate, is well-grounded.

LangGraph's documentation (LangChain, 2024–2026 [citation: langchain.com/langgraph]) frames the problem as state-machine engineering: agents that have a checked, persisted state transition graph between phases outperform agents with chain-of-thought-only reasoning at any non-trivial task length. The plugin's phase-isolation rule (`memory/constitution.md` Article II) is the same insight expressed as governance: each phase has one writer; transitions are gated; state is on disk. LangGraph builds it in code; Goal Loop builds it in convention. Both are valid; the convention path is more portable across tools but loses to the code path on enforcement strength (without `automation-spec.md`'s PR-time `verify.phase-isolation` check, the convention is paper).

Benchmarks reveal where agents actually fail. **AgentBench** (Liu et al., *AgentBench: Evaluating LLMs as Agents*, ICLR 2024, arXiv:2308.03688) tests across eight environments and finds the dominant failure modes are *goal abandonment* (the agent gives up before exhausting options), *hallucinated tool calls* (calling a tool that does not exist or with wrong arguments), and *premature closure* (declaring success on a goal that has not been verified). **ToolBench** (Qin et al., *ToolLLM: Facilitating Large Language Models to Master 16000+ Real-World APIs*, ICLR 2024, arXiv:2307.16789) finds tool-selection accuracy collapses as the available tool count grows past 30 — the agent over-reaches when the tool list is broad. **GAIA** (Mialon et al., *GAIA: A Benchmark for General AI Assistants*, ICLR 2024, arXiv:2311.12983) reports that current frontier models reach < 50 % on tasks that require multi-step planning with verification; verification is the bottleneck. The plugin's narrow per-agent tool lists (`docs/tool-matrix.md`), its `loop-reviewer` phase as explicit verification, and its evidence-based orientation rule are all responses to exactly these failure modes — even though the plugin pre-dates AgentBench citation in its docs.

The **OWASP Top 10 for LLM Applications** (2024 v1.1 and 2025 v2.0, OWASP Foundation) names the agentic-specific risks: LLM01 *Prompt Injection*, LLM06 *Sensitive Information Disclosure*, LLM07 *Insecure Plugin Design*, LLM08 *Excessive Agency*, LLM09 *Overreliance*, LLM10 *Model Theft*. Excessive Agency (the agent has more authority than the goal warrants) and Overreliance (the human trusts the agent more than warranted) map directly to the plugin's act gate and trust calibration design. The 2026 *OWASP Top 10 for Agentic Applications* draft (already referenced in `ux-agentic-cowork.md`) extends with **Goal Manipulation** (an adversary nudges the goal contract during amendment to shift agent behaviour) — directly relevant to the plugin's amendment process and a reason to keep amendments human-signed.

There is also a recent strand on **goal infrastructure** as a primitive: Yao et al., *Tree of Thoughts: Deliberate Problem Solving with Large Language Models* (NeurIPS 2023, arXiv:2305.10601), and the follow-up Reflexion (Shinn et al., *Reflexion: Language Agents with Verbal Reinforcement Learning*, NeurIPS 2023, arXiv:2303.11366) both put externalised goal trees and reflection-on-action as engineering surfaces, not prompt tricks. The Goal Loop's `goal-state.md` + `reviews/<timestamp>.md` is a coarser-grained version of the same idea; the plugin could productively let `loop-reviewer` produce a "this iteration's reflection" block that feeds forward into next-iteration orientation. Carries the cost of unbounded memory (`improvement-strategy.md` Open Question on cross-goal memory) — but at iteration grain, inside one goal, the cost is bounded.

**How the plugin's phase isolation and ownership matrix compare to the patterns above.** AutoGen, CrewAI, MetaGPT, and LangGraph all converge on *role + goal + state-machine* as the primitive triple. The plugin ships the same triple at the file-system level rather than the runtime level. The trade is portability vs. enforcement: the plugin's approach works across any AI tool that can read files but requires PR-time linting for hard guarantees; the runtime approach hard-enforces but locks into one tool's runtime. The plugin's choice is correct for its "baseline, not framework" posture (`improvement-strategy.md`).

**Plugin recommendations.**
- Add to `loop-reviewer` a per-iteration `## Reflection` block (Reflexion-shaped: what worked, what did not, one thing to do differently next iteration). Bounded by the goal; not cross-goal memory.
- In `agents/decider.md` `## Boundaries`, name the LLM08 Excessive Agency risk explicitly: the decider's action set is bounded by the goal's declared scope; out-of-scope proposals are surfaced as Open Questions, not silently added.
- In `docs/threat-model.md`, add a "Goal Manipulation" entry pointing to the human-signed amendment gate as the defence.
- Add an opt-in `verify.tool-list-discipline` PR check (already referenced in `automation-spec.md` §B7) that flags tool-list broadening per agent — addresses ToolBench's tool-overreach finding mechanically.

### 3. The maintainer / contributor

Maintaining a method that is itself the deliverable is a distinct discipline. Fred Brooks, in both *The Mythical Man-Month* (1975, 1995 anniversary edition) and the essay *No Silver Bullet* (Computer, April 1987), is the canonical authority on what software-construction methodologies can and cannot do. Brooks' load-bearing claim — that there is no single technique that will yield an order-of-magnitude productivity improvement — applies, *a fortiori*, to AI-agent methodologies: a method is at best a multiplier on the human who wields it, and at worst a tax on top of an existing problem. The plugin's "baseline, not framework" posture (`improvement-strategy.md`) reads as a direct response to Brooks: keep the core small, ship the smallest coherent contract, let extension live at the edges.

Walter Vincenti, in *What Engineers Know and How They Know It* (Johns Hopkins, 1990), gives a complementary lens. Vincenti's central claim is that engineering knowledge is *categorical* — design criteria, theoretical tools, quantitative data, practical considerations, design instrumentalities, judgements about scope and risk — and that durable engineering disciplines codify each category separately. The plugin's separation of `constitution.md` (principles), `method.md` (definition), `glossary.md` (vocabulary), `customizing.md` (adopter conventions), `improvement-strategy.md` (maintainer direction), `non-negotiable-guarantees.md` (contract), and `threat-model.md` (risk) is, by Vincenti's framing, well-categorised — each artefact owns one knowledge type. The risk Vincenti flags for nascent disciplines is *category mixing* — design rules embedded in tutorials, threat modelling embedded in style guides. The plugin should periodically audit for category drift.

Donald Schön's *The Reflective Practitioner* (Basic Books, 1983) brings the inward lens. Schön's contribution is **reflection-in-action** — the practitioner's capacity to re-frame the problem mid-execution, not only post-hoc. The plugin's `loop-reviewer` is reflection-on-action (after the fact); reflection-in-action shows up only weakly, in the `## Open Questions` and `## Contradictions` channels. Schön would argue that a phase agent that cannot pause and reframe is a brittle practitioner. The plugin's escalation gate (Article IX — Escalate, Don't Invent) is the safety valve; the absence of a richer "re-frame the goal mid-iteration" capability is a real gap, mitigated by the cheap amendment path but not closed.

Eric Raymond's *The Cathedral and the Bazaar* (1999, first published 1997 as an essay) frames the open-source contribution model. Raymond's "with enough eyes, all bugs are shallow" is widely cited; less cited is his "release early, release often" combined with "treat your users as co-developers". The plugin's *State of the Loop* writeup recommendation (`improvement-strategy.md`) — quarterly maintainer report from voluntary adopter aggregates — is in this tradition. Raymond also names the "cathedral" risk: methodologies that are designed in private, perfected, and released as a finished artefact tend to die because nobody outside the cathedral feels ownership. The plugin's contribution rubric (`improvement-strategy.md` §Contribution rubric) and amendment process (`memory/constitution.md` §Amendment process) explicitly invite bazaar contribution at the small-grain (template tweak, glossary fix, consult-only agent) while reserving cathedral discipline for Articles I–III. This is the correct line.

Recent agentic-framework maintenance posts are worth reading as primary sources. The **Anthropic Engineering blog** has published *Equipping Agents for the Real World with Agent Skills* (December 2025) and *Building Effective Agents* (December 2024) [citation: anthropic.com/engineering], both of which converge on "progressive disclosure for the agent itself" — skills loaded by frontmatter on need, references loaded on execution. The plugin's skill design already follows this. The **OpenAI Agent SDK release notes** (2024–2026) show a different vector: every quarter introduces a new orchestration primitive (handoffs, guardrails, tracing) — none of which the plugin needs to absorb directly, but each of which is worth reading for the maintenance pressure they document on a runtime-bound framework. The plugin's posture (no runtime) sidesteps the pressure.

**What sustained engineering of a domain-agnostic method requires.** Synthesising the above: (1) a small, immutable core with a high amendment bar; (2) clear category separation between contract and convention; (3) explicit reflection-in-action surfaces, not only reflection-on-action; (4) bazaar-friendly small-grain extension paths; (5) an honest, regular signal cycle (quarterly writeup) that forces the maintainer to listen. The plugin's constitution-and-amendment model satisfies (1), (2), and partly (4); it satisfies (3) weakly and (5) aspirationally — the writeup is proposed but not yet shipped.

**Plugin recommendations.**
- Ship the first *State of the Loop* writeup as a real file (`docs/state-of-the-loop/2026-Q3.md`) even if the sample size is 1 adopter (the maintainer's own usage). Establishes the cadence before adopter signal arrives.
- Add a `docs/category-audit.md` (or section in `maintenance.md`) that names the seven Vincenti knowledge categories and which file owns each. Drift-detector for the next refactor.
- Add a `re-frame` skill stub (`skills/re-frame/SKILL.md`) — explicit mid-iteration "is the goal still the right goal?" prompt — that any phase agent can invoke as a soft-gate. Operationalises Schön's reflection-in-action without breaking phase isolation.

### 4. Compliance / audit / regulatory

Regulated adoption of AI tools has moved from "future concern" to "active gate" inside the 2024–2026 window. The **EU AI Act** (Regulation (EU) 2024/1689, published in the Official Journal July 2024, with general-purpose AI provisions taking effect August 2025 and high-risk system provisions in 2026–2027) requires for high-risk systems: technical documentation (Annex IV), record-keeping (Article 12), transparency to deployers (Article 13), human oversight (Article 14), accuracy and robustness (Article 15), and post-market monitoring (Article 72) [citation: EUR-Lex 32024R1689]. The plugin's `goal-state.md` + per-iteration artefacts produce Articles 12 and 13 evidence cheaply; the act gate and goal gate produce Article 14 evidence; the `loop-reviewer` cited-acceptance discipline produces Article 15 evidence. Post-market monitoring (Article 72) and detailed technical documentation (Annex IV) are not yet covered — the plugin produces operational logs, not regulatory dossiers.

The **NIST AI Risk Management Framework** (NIST AI 100-1, January 2023, with the Generative AI Profile NIST AI 600-1 published July 2024) is the U.S. counterpart. The framework's four functions — *Govern, Map, Measure, Manage* — map loosely onto the plugin: Govern is the constitution; Map is `set-goal` + `goal-state.md`; Measure is `loop-reviewer` + acceptance criteria; Manage is the act gate + amendment process. The fit is good at a structural level; the gap is that NIST's measurement function expects **quantitative risk indicators**, not just per-criterion verdicts. A future EP-11 acceptance-verifier interface that emits typed pass/fail with evidence pointers is the right shape to close this gap.

**ISO/IEC 42001:2023** (AI Management Systems) is the management-system standard, modelled on ISO 9001 and ISO 27001. It requires an AI policy, defined roles, risk treatment plans, internal audits, and management review. The plugin's constitution can serve as the AI policy; the agent roster can serve as the defined-roles register; the `threat-model.md` can serve as the risk treatment plan. What is missing is the **management-review record** — an ISO 42001-conforming adopter needs a quarterly review of incidents, near-misses, amendment outcomes, and improvement signals. The *State of the Loop* writeup recommended above is functionally the same artefact.

Recent academic work on auditability deserves attention. Inioluwa Deborah Raji et al., *Closing the AI Accountability Gap: Defining an End-to-End Framework for Internal Algorithmic Auditing* (FAccT 2020) [citation: ACM Digital Library], lays out a six-stage audit workflow (scoping, mapping, artefact collection, testing, reflection, post-audit) that maps almost exactly onto the plugin's loop. Anna Reuel et al., *Open Problems in Technical AI Governance* (2024, arXiv:2407.14981), explicitly names *auditable goal specification* and *traceable decision logs* as open problems — the plugin's `goal-state.md` and `/goal:trace` are partial solutions. Sasha Costanza-Chock et al., *Who Audits the Auditors? Recommendations from a Field Scan of the Algorithmic Auditing Ecosystem* (FAccT 2022), surfaces a practitioner concern that the plugin's design implicitly addresses: auditors need *machine-readable* audit trails, not narrative ones. The plugin produces narrative markdown; a typed export (EP-10) is the bridge.

Two model-card-shaped artefacts are now standard. Margaret Mitchell et al., *Model Cards for Model Reporting* (FAccT 2019, arXiv:1810.03677), gives the format for model documentation: intended use, factors, metrics, evaluation data, training data, quantitative analyses, ethical considerations, caveats. Timnit Gebru et al., *Datasheets for Datasets* (Communications of the ACM 64(12), 2021, arXiv:1803.09010), gives the analogous format for datasets. Neither maps cleanly onto a Goal Loop iteration — they are about model and data lineage, not decision lineage — but the *idea* of a standardised, queryable per-artefact card is exactly what a regulated adopter wants for each goal. A `goal-card.md` per goal (intended use, factors that affect performance, evaluation acceptance criteria, observe-source provenance, decision-rationale summaries, known limitations) would be cheap to produce and high-leverage for audit.

Two further regulatory frames are worth surfacing. The **UK AI Safety Institute**'s evaluations framework (UK AISI, *Inspect: A Framework for Large Language Model Evaluations*, 2024) and the **Singapore IMDA Model AI Governance Framework for Generative AI** (IMDA, 2024) both move beyond "is the model accurate" to "is the *system around the model* accountable". Both ask the same operational question regulators converge on: when a decision goes wrong, can you reconstruct who decided what, on what evidence, with what authority, at what time? The plugin's `/goal:trace` answers all four; the missing piece is the *authority* axis — who, by name and role, signed which gate. Today the plugin attributes timestamps but not named approvers; an ISO 42001 adopter would want both.

Cross-border audit standards are also tightening. The **Canadian Artificial Intelligence and Data Act (AIDA)** in Bill C-27 (under consideration as of 2024–2026) requires "general-purpose AI system" deployers to maintain records of measures taken to identify and mitigate risks. The **California SB 1047** (vetoed in 2024 but the model law it represents will recur) requires shutdown capability and incident reporting for advanced AI systems. The plugin's hard stops — Article III act gate, Article IX escalate-don't-invent — are aligned with both shutdown-capability and incident-reporting requirements. The plugin does not currently emit a *machine-readable shutdown attestation* per goal; an adopter in a regulated environment would want one.

**The gap between current guarantees and a regulated adopter's bar.** `non-negotiable-guarantees.md` covers the operational contract well — goal gate, act gate, phase isolation, evidence-based orientation, closure honesty. What it does not yet cover, in regulator language: (a) **data provenance** — where did the observe-source signals come from, and how does the auditor verify that?; (b) **change history** — the amendment log exists in `## History` rows but is not promoted to a queryable artefact; (c) **fitness-for-use declaration** — at goal-creation, is there a record that the loop is being applied to a domain the maintainer designed it for?; (d) **incident record** — when a gate is overridden, when a phase is rolled back, when a goal closes-abandon, regulators want a near-miss log; (e) **named approver** — gate approvals are timestamped but not attributed to a named human; (f) **shutdown attestation** — there is no machine-readable record that an irreversible action's gate was cleared by an authorised human, at what time, against what risk assessment.

**Plugin recommendations.**
- Add a `goal-card.md` template (`templates/goal-card-template.md`) per goal: intended use, observe-source provenance, acceptance criteria as evaluation surface, decision-rationale summary, known limitations, last-amendment record. Cheap; high-leverage for compliance.
- Promote the `## History` row in `goal-state.md` to a separate, append-only `amendments.md` per goal — easier to lift into regulatory dossier.
- Add a `near-misses.md` per goal: an explicit log of gate overrides, rollbacks, abandoned proposals. Required for ISO 42001 management review, useful for any reflective practitioner.
- In `docs/non-negotiable-guarantees.md`, add a §"Regulator-facing summary" that maps the eleven guarantees to EU AI Act Articles 12–15 and NIST AI RMF functions.

### 5. Operations / SRE / observability

Operating long-running agentic loops borrows heavily from SRE practice. **John Allspaw**'s body of writing on incident review — particularly *Etsy's Debriefing Facilitation Guide* (Allspaw and Adaptive Capacity Labs, 2016 [citation]) and the blog *Each Necessary, But Only Jointly Sufficient* (2012) — names a principle the plugin already honours: blameless post-incident analysis hinges on the **trace of decisions**, not the trace of outcomes. The plugin's `/goal:trace` walks decisions explicitly. What is missing on the Allspaw model is the **near-miss** — Allspaw's repeated point is that the events that did not become incidents are the highest-signal training data because they reveal a defence that worked under stress. The plugin should treat `close-abandon` outcomes as near-miss data and aggregate them across iterations.

**Sidney Dekker**'s *The Field Guide to Understanding "Human Error"* (3rd edition, CRC Press, 2014) extends the same line. Dekker's "new view" of human error is that error is a symptom of trouble deeper inside the system — and the analyst's job is to find the systemic conditions that made the local action look reasonable to the actor. Applied to agent behaviour: when the decider proposes a wrong action and the user has to reject it at the act gate, the rejection is the local symptom; the systemic condition is somewhere in the orientation, the observation set, or the goal contract. The plugin's escalation-don't-invent rule (Article IX) is upstream defence; the absence of a Dekker-style "what made this rejection look reasonable to the agent?" reflection is a gap that the `## Reflection` block recommended above would partly close.

**MAPE-K** (Monitor, Analyze, Plan, Execute over Knowledge — Kephart and Chess, *The Vision of Autonomic Computing*, IEEE Computer, 2003) is the canonical autonomic-computing reference loop. The plugin already cites it in `ooda-foundations.md` §Adjacent patterns; the under-developed corner is the **K** — Knowledge. MAPE-K's central insight is that the Knowledge surface is shared across the four phases and that without an explicit Knowledge layer, the loop's four phases all drift independently. The plugin's two-file Knowledge split (`orientation.md` for current synthesis, `goal-state.md` for contract + history) is well-judged; what is missing is a long-lived **Knowledge index** across multiple iterations of the same goal — what observation patterns recur, what decisions have been re-proposed and re-rejected, what acceptance criteria have been amended. The `## Reflection` block would seed this; an explicit `knowledge.md` per goal (archived per iteration) would build it out.

The 2024–2026 work on AI observability is rapidly converging on a small set of trace shapes. **Langfuse** (langfuse.com, open-source LLM observability launched 2023, growing strongly through 2025) defines traces as nested observations with `input`, `output`, `metadata`, `usage`. **Arize Phoenix** (arize.com/phoenix, OpenInference standard, 2024) and **Helicone** (helicone.ai, 2023–2026) ship comparable shapes. The decisive convergence point is the **OpenTelemetry GenAI semantic conventions** (OpenTelemetry, draft 2024, stabilising 2025–2026 [citation: opentelemetry.io/docs/specs/semconv/gen-ai/]), which define a standard set of attributes for LLM operations: `gen_ai.system`, `gen_ai.request.model`, `gen_ai.usage.input_tokens`, `gen_ai.response.finish_reasons`, and so on. The standard treats an LLM call as a span; a multi-step agent run as a trace; a multi-trace session as a session. The plugin's iteration maps cleanly onto a session; each phase maps to a span; each agent call within a phase maps to a child span. EP-10 (Trace exporter) should target the OpenTelemetry GenAI shape — it is the durable standard.

The **Datadog LLM Observability** documentation (datadoghq.com, 2024–2026) and **New Relic's AI Monitoring** docs (newrelic.com, 2024–2026) both privilege three observability axes: cost (tokens), latency (per phase), and quality (per outcome). The plugin currently produces none of these as first-class metrics; they emerge implicitly from the artefacts. A `metrics.md` per goal, written by the orchestrator, would surface them cheaply.

SRE literature also brings a lens on **graceful degradation**. Niall Murphy and the Google SRE team, in *Site Reliability Engineering: How Google Runs Production Systems* (O'Reilly, 2016) and *The Site Reliability Workbook* (2018), make the case that healthy systems degrade *visibly* — they shed load, write warning indicators, and surface their reduced state to operators. The plugin's "soft gate" recommendation in `ux-agentic-cowork.md` Pattern 2 (when observer source returns zero, escalate rather than producing a degenerate artifact) is the same insight. The recurring-mode goal is a long-running system; it should degrade visibly when observe sources go stale, when iterations stall, when gates pile up uncleared. None of these signals are surfaced today; a `health.md` per goal — produced by the orchestrator on each phase transition, with green / amber / red signals — would be cheap and high-leverage.

There is also a 2024–2026 strand on **agentic-system replay** as an observability primitive. The Voyager codebase (Wang et al., 2023) and the Inspect framework from the UK AISI both implement *deterministic replay* — given a trace, re-run the loop from a chosen point to reproduce or diverge. The plugin's file-system-as-state model already supports manual replay (archive the working files, restore a prior `goal-state.md`, re-run); a typed export plus a documented replay procedure would lift this from "possible" to "supported". Useful for incident reconstruction, for adopter training, and for unit-testing skills against historical traces.

**What observability primitives the plugin lacks.** Seven gaps stand out: (1) no typed trace export — `/goal:trace` is narrative markdown; (2) no per-phase latency record — the timestamps in artefact filenames hint at duration but are not aggregated; (3) no token/cost record — implicit in the tool harness, not surfaced to the goal; (4) no aggregation across iterations — every iteration's metrics are separate; (5) no near-miss / override log distinct from the closure record; (6) no health surface — recurring goals can rot silently; (7) no documented replay procedure — the file-system state allows it but no skill or doc walks the adopter through it.

**Plugin recommendations.**
- Ship EP-10 (Trace exporter) targeting OpenTelemetry GenAI semconv. Output a JSON-LD or OTLP-shaped export from `/goal:trace --export otel`. See `improvement-strategy.md` §Extension points.
- Add a `metrics.md` per goal, written by `goal-orchestrator` at phase transitions: per-phase start/end timestamps, signal counts, decision counts, gate-clear time. Cheap, file-system-only.
- Add a `near-misses.md` per goal (same surface as Recommendation 4-c above), serving the Dekker / Allspaw lens.
- Update `docs/hooks-recipes.md` with an opt-in PostToolUse hook that ships span data to a local Langfuse / Phoenix instance for adopters who want runtime observability.

### 6. Strategic / business

Goal-setting as a strategic discipline has its own canon. **Eliyahu Goldratt**'s *The Goal* (North River Press, 1984) and the broader *Theory of Constraints* (Goldratt and Cox, 1984; Goldratt, *What Is This Thing Called Theory of Constraints?*, 1990) center on a methodological move that is rarely cited in AI-tooling work: identify the system's constraint, exploit it, subordinate everything else to it, elevate it, and only then look for the next constraint. Applied to an agent loop, the constraint is almost always either *human attention at the gates* (in low-tempo goals) or *signal quality from observe sources* (in high-tempo goals). The plugin's design implicitly subordinates to attention — the act gate is a costly resource that the decider must pay for sparingly — and partly to signal (signal-deduper exists). What is missing on a Goldratt reading is an explicit *constraint declaration* per goal: which is the bottleneck, attention or signal? The decider's ranking should weight differently in the two cases.

**John Doerr**'s *Measure What Matters* (2018), revisited from the strategic angle, makes the OKR-as-alignment-tool case: a quarter's OKRs cascade down, with each level's KR becoming the next level's O. The plugin sits below this layer — a Goal Loop goal is the unit of work *under* a KR, not a peer to a KR. The strategic positioning matters: a tool that positions itself as "an OKR tool" competes with Workboard, Gtmhub, Ally.io, and Asana goals. A tool that positions itself as "the loop under an OKR" is complementary. The plugin's docs already make this distinction (`goal-orientation.md` §How Goal Loop relates to OKRs); strategic marketing should keep the line crisp.

**Roger Martin**'s *Playing to Win: How Strategy Really Works* (Lafley and Martin, Harvard Business Review Press, 2013) gives the five-question strategy cascade: what is our winning aspiration, where will we play, how will we win, what capabilities do we need, what management systems are required. Applied to the plugin as a product: winning aspiration is "the default discipline for goal-bounded agentic work"; where to play is "knowledge-work projects with a heterogeneous tool stack and a human-in-the-loop expectation"; how to win is "be the smallest baseline that ships a coherent contract, and out-compose anyone who tries to vertical-integrate"; capabilities are "method clarity, locked vocabulary, broad adapter coverage"; management systems are "constitution, amendment process, quarterly writeup". The strategy is internally consistent. The risk Martin would flag is **scope creep** — the plugin trying to win on too many fronts (e.g., becoming both the method and the runtime).

**Lou Gerstner**'s *Who Says Elephants Can't Dance?* (HarperBusiness, 2002) is cited less often in AI work but has a directly applicable line on **decision velocity**: a culture where decisions take six weeks is a culture that loses to a culture where decisions take a week, regardless of relative IQ. The OODA tradition makes the same point. The plugin's strategic positioning relative to PDCA-based tools (slow, plan-heavy, suited to stable processes) and OKR-based tools (quarter-scale, planning-heavy) is that the Goal Loop is *faster* — iterations are short, gates are explicit, evidence is light. This is a feature in the volatile-decision regime; it is a bug in the stable-process regime. The pattern picker in `usage-patterns.md` does some of this work; strategic positioning should reinforce it.

Recent business writing on AI in strategic decision-making is now a substantial literature. Marco Iansiti and Karim Lakhani's *Competing in the Age of AI* (HBR Press, 2020) and the follow-up HBR essays (2023–2025) frame AI as a "weak constraint" on strategy — most firms underuse it because they cannot orient organisationally to act on its outputs. Erik Brynjolfsson and Andrew McAfee's later work, particularly Brynjolfsson's *The Turing Trap* (Daedalus, 2022), warns against AI applications that automate cognition without complementing humans; the plugin's human-gate-centric design is, on Brynjolfsson's reading, on the right side of the trap. **MIT Sloan Management Review** has published a series on agentic AI in the enterprise (2024–2026 [citation: sloanreview.mit.edu]); the recurring theme is that *agent orchestration* is becoming the differentiator, not *model quality*. The Goal Loop's positioning as orchestration discipline rather than model wrapper aligns.

The strategic competition picture is dense but legible. **PDCA-based tools** (Toyota TPS lineage, IndustryNext, Plex MES) optimise for stable processes; the Goal Loop is wrong for them. **OKR-based tools** (Workboard, Gtmhub, Ally, Asana Goals) optimise for quarterly alignment; the Goal Loop sits beneath them and integrates well. **AI-agent frameworks** (LangGraph, AutoGen, CrewAI, MetaGPT, LangChain) are runtime-bound; the plugin's "no runtime, file-system convention" stance is differentiated and durable. The risk is that an AI-agent framework absorbs the convention and ships it as a built-in, at which point the plugin's distinctiveness collapses to "files in your repo". The defence is composability: the plugin should be the layer *above* any runtime, not in competition with one.

Two further strategic lenses deserve naming. **Henry Mintzberg**'s *The Rise and Fall of Strategic Planning* (Free Press, 1994) makes the case — controversial when published, now mainstream — that *strategy as plan* is brittle and *strategy as pattern* is durable. Mintzberg's "emergent strategy" is the cumulative effect of many small decisions that, in retrospect, look like a coherent direction. The Goal Loop's iteration-by-iteration tempo is itself emergent-strategy-shaped: each iteration's review feeds the next iteration's orientation, and the cumulative trace is the strategy. The plugin's `/goal:trace` is therefore not only an audit artefact — it is the *strategic record* of how the agent + human pair has actually chosen, across many decisions. Worth surfacing in `improvement-strategy.md`.

**Clayton Christensen**'s *The Innovator's Dilemma* (HBS Press, 1997) and the follow-up *Competing Against Luck* (Harper Business, 2016) bring the disruption lens. Christensen's central claim is that incumbents lose to disruptors not because of bad management but because their resource-allocation processes correctly select for sustaining innovation over disruptive innovation. Applied to the plugin's roadmap: the maintainer's natural pressure is to add features that polish the existing loop (sustaining) over features that change the loop's shape (potentially disruptive). The plugin's anti-pattern list (`improvement-strategy.md` §Anti-patterns) is the maintainer's defence against sustaining-innovation drift; the bigger question is whether the plugin should ever reserve a small budget for disruptive experiments — perhaps a `next/` folder housing speculative reshapes that the next major version might absorb. `improvement-strategy.md` §"Innovation budget per release" already names a 5 % speculative budget; the question is whether 5 % is enough.

**Plugin recommendations.**
- Add a `constraint:` field to `goal-state.md` (values: `attention | signal | tempo | scope`). The decider's ranking weights differently per constraint. Operationalises Goldratt's ToC at goal grain.
- In `docs/improvement-strategy.md`, add a §"Strategic positioning" subsection that names the four-quadrant competition picture (PDCA vs. OKR vs. agent frameworks vs. the plugin) explicitly. Lifts the implicit strategy into reviewable text.
- Add a section on decision velocity (Gerstner / Boyd) to `docs/method.md` §Quality gates: a stalled goal — one with no phase transition in N days — is a defect to be reviewed, not a steady state.
- In `docs/improvement-strategy.md`, add a §"Strategy as pattern" note framing `/goal:trace` aggregates as the durable strategic record. Surfaces Mintzberg's insight as a reason to invest in `state-of-the-loop` writeups.

## Cross-cutting themes

Twelve patterns recur across multiple perspectives. Listed here for the maintainer's review; each is referenced in at least two perspectives above.

1. **Scaffolded goal formulation beats cold formulation.** Users (Perspective 1), agents (Perspective 2), and regulators (Perspective 4) all agree: the goal contract is the load-bearing artefact. The plugin's `set-goal` interview is the right shape; it should be tightened with the stretch-vs-commit ladder, falsifiability stress-test, and goal-overload detector.
2. **Calibrated metadata at the gate is the trust surface.** Users (Perspective 1, trust-calibration literature), agents (Perspective 2, AgentBench / GAIA verification failures), operations (Perspective 5, observability axes) converge on: rationale, confidence, reversibility, blast-radius are required, not optional.
3. **Reflection-in-action is under-developed.** The maintainer (Perspective 3, Schön), the agent (Perspective 2, Reflexion), and operations (Perspective 5, Dekker) all want a mid-iteration re-frame surface. The plugin's escalation gate is the safety valve; a richer `re-frame` skill would close the gap.
4. **Typed traces unlock everything downstream.** Operations (Perspective 5, OpenTelemetry GenAI), compliance (Perspective 4, machine-readable audit trails), and strategy (Perspective 6, observability as differentiator) all want EP-10 shipped soon.
5. **Near-miss tracking is the missing record.** Compliance (Perspective 4, ISO 42001), operations (Perspective 5, Allspaw), and the maintainer (Perspective 3, signal source) all benefit from explicit recording of gate overrides, rollbacks, and abandoned proposals.
6. **Falsifiability is stricter than measurability.** Users (Perspective 1, Doran vs. Klein) and compliance (Perspective 4, EU AI Act Article 15) need acceptance criteria that an outside observer can verify. The plugin's stance is correct; the `acceptance-criteria-helper` should bake an EARS-style template in.
7. **Domain neutrality is a strength, but precision is a tax at first touch.** UX (Perspective 1) and strategy (Perspective 6) agree: keep the locked vocabulary for second-touch surfaces; gloss in plain language at first touch.
8. **External goal infrastructure beats in-context goal trees.** Agents (Perspective 2, Voyager / AutoGen / MetaGPT) consistently show that goal state on disk beats goal state in context. The plugin is already there.
9. **Locked core + extensible periphery is the durable shape.** The maintainer (Perspective 3, Raymond / Brooks) and strategy (Perspective 6, Martin) agree. The plugin's baseline-not-framework posture is correct; the EP-1 through EP-11 list is the extension surface.
10. **Decision velocity matters in volatile regimes.** OODA (Boyd), the agent literature (Reflexion's iteration speed), and Gerstner's elephant all agree. The plugin's tempo is correct; a stalled-goal warning is the missing operational signal.
11. **The plugin should not become a runtime.** Operations (Perspective 5, LangGraph et al. lock-in), compliance (Perspective 4, portability), and strategy (Perspective 6, composability) all push the same way. `improvement-strategy.md` §Anti-patterns already names this; the discipline must hold.
12. **Constraint declaration changes ranking.** Goldratt's ToC (Perspective 6), Klein's RPD vs. ranked-options (Perspective 1), and AgentBench's tool-overreach (Perspective 2) all suggest that a single ranking rule is wrong — the decider should weight differently per constraint.

**Tensions worth surfacing explicitly.**

- *Klein vs. plugin on enumeration.* RPD experts skip ranked options; the plugin's decider produces them. Add `decision_mode: ranked | rpd` (Recommendation M-1).
- *Schön vs. Article II on writers.* Reflection-in-action wants to re-frame; phase isolation forbids cross-writes. Resolution: the `re-frame` skill writes a new `re-frames/<ts>.md` artefact (the re-framer is its own writer), and the orchestrator can run an amendment if the re-frame is accepted.
- *Doerr's 0.7 vs. constitution Article X.* Stretch-graded acceptance does not fit a met/unmet verdict. Resolution: keep met/unmet for commit-grade criteria; introduce a `partial-credit` verdict for stretch-grade criteria, which still cannot close-met on its own.
- *Bansal et al. vs. Recommendation H-1.* Promoting confidence to required is good *only if* the confidence is calibrated. Resolution: ship the required field, then add a calibration-feedback loop in `loop-reviewer` that compares predicted confidence to outcome verdicts over time. Carries the cost of an open data-shape question (Open Question #1).
- *Goldratt's constraint vs. domain neutrality.* A `constraint:` field per goal narrows the decider's ranking heuristic — but a too-tight constraint frame is itself a domain-locked assumption. Resolution: keep the field optional and free-text-fallback; recommended values (`attention | signal | tempo | scope`) are illustrative, not exhaustive.
- *AgentBench tool-overreach vs. plugin extensibility.* Narrow tool lists protect against ToolBench-style collapse; but EP-1 (Observe source type) and EP-4 (Consult-only subagent) imply adopter-added tools. Resolution: the `verify.tool-list-discipline` check operates on the diff, not the absolute list — adopters can widen, but the act of widening leaves an audit trail.
- *EU AI Act named approver vs. file-system-only state.* Named approvers imply identity, which implies a directory of users. Resolution: the field captures whatever identifier the adopter already uses (git author, SSO subject, hand-written name); the plugin does not own identity, it captures it verbatim from the human operator.

## Concrete recommendations ranked by impact

### High impact (next RALPH wave)

1. **H-1. Promote decision-rationale, confidence, and reversibility to required at the act gate.**
   *Sources:* Lee & See (2004); Bansal et al. (2021); Microsoft HAX G11; OWASP LLM09 (Overreliance); `ux-agentic-cowork.md` Pattern 5.
   *Files affected:* `templates/decision-template.md`, `skills/decide/SKILL.md`, `agents/decider.md`, `docs/method.md` §Quality gates (promote from opt-in to required).

2. **H-2. Ship EP-10 (Trace exporter) targeting OpenTelemetry GenAI semantic conventions.**
   > **Status:** implemented — see `skills/export-trace/SKILL.md` + `commands/goal/export-trace.md` (cf6679a wave). The exporter ships with three format options (`otel-genai`, `langfuse`, `raw`); the trace shape conforms to OpenTelemetry GenAI semantic conventions.
   *Sources:* OpenTelemetry GenAI semconv (2024–2026); Langfuse / Arize Phoenix shape; Reuel et al. (2024) on machine-readable audit; `improvement-strategy.md` EP-10.
   *Files affected:* `skills/trace-loop/SKILL.md`, `commands/goal/trace.md`, new `skills/export-trace/SKILL.md`, `docs/automation-spec.md` §Trace export.

3. **H-3. Add a runaway-loop hard-stop gate.**
   *Sources:* Allspaw on incident review (2012, 2016); Brynjolfsson *The Turing Trap* (2022); `improvement-strategy.md` Open Question #8.
   *Files affected:* `agents/goal-orchestrator.md` §Procedure (add caps check), `templates/goal-state-template.md` (add `## Runaway protection` block with `max_iterations`, `max_consecutive_rejects`, `max_failed_acts`), `docs/method.md` §Quality gates.

4. **H-4. Formalise an EARS-style template for falsifiable acceptance criteria in `acceptance-criteria-helper`.**
   *Sources:* Mavin et al. (2009) EARS notation [citation: IEEE Computer]; Doran (1981); Klein (2007) pre-mortem; `docs/goal-orientation.md` §What "falsifiable" means here.
   *Files affected:* `skills/acceptance-criteria-helper/SKILL.md`, `templates/acceptance-criteria-template.md` (new), `docs/goal-orientation.md` §Goal Quality Checklist (add EARS check).

5. **H-5. Introduce a Model-Card-and-Datasheet artefact pair per goal for regulated adopters.**
   *Sources:* Mitchell et al. (2019); Gebru et al. (2021); EU AI Act Annex IV; ISO 42001:2023.
   *Files affected:* `templates/goal-card-template.md` (new), `templates/observe-source-datasheet-template.md` (new), `docs/non-negotiable-guarantees.md` §"Regulator-facing summary" (new section), `docs/threat-model.md` §"Goal manipulation" entry.

### Medium impact (subsequent waves)

5b. **H-6. Capture named approver and shutdown attestation at the act gate.**
   *Sources:* ISO 42001:2023; UK AISI Inspect framework (2024); Canadian AIDA Bill C-27 (2024–2026); EU AI Act Article 14.
   *Files affected:* `templates/decision-template.md` `## Human Approval` (add `approver_name`, `approver_role`, `risk_acknowledged: yes/no`), `agents/decider.md`, `docs/non-negotiable-guarantees.md`.

5c. **H-7. Add a `health.md` per goal with green/amber/red signals.**
   *Sources:* Murphy et al., *Site Reliability Engineering* (2016) and *The Site Reliability Workbook* (2018); `ux-agentic-cowork.md` Pattern 11.
   *Files affected:* `templates/health-template.md` (new), `agents/goal-orchestrator.md` (write on each phase transition), `commands/goal/status.md` (read in to status output).

6. **M-1. Add `decision_mode: ranked | rpd` to support expert decision-makers.**
   *Sources:* Klein, *Sources of Power* (1998); Klein, *Streetlights and Shadows* (2009); recognition-primed decision literature.
   *Files affected:* `templates/goal-state-template.md`, `agents/decider.md`, new `docs/decide-helper.md`.

7. **M-2. Add a `## Reflection` block to `loop-reviewer` output and a `re-frame` skill stub.**
   *Sources:* Schön (1983); Shinn et al. Reflexion (2023); Dekker (2014).
   *Files affected:* `templates/review-template.md`, `agents/loop-reviewer.md`, new `skills/re-frame/SKILL.md`.

8. **M-3. Add a `near-misses.md` per goal capturing gate overrides, rollbacks, abandoned proposals.**
   *Sources:* Allspaw (2012, 2016); Dekker (2014); ISO 42001:2023 §9.3 Management review.
   *Files affected:* `templates/near-misses-template.md` (new), `agents/goal-orchestrator.md` §Procedure (append on override / rollback events), `docs/maintenance.md` §"Security review" (consume near-misses in quarterly review).

9. **M-4. Add stretch-vs-commit grading and `partial-credit` verdict for acceptance criteria.**
   *Sources:* Doerr, *Measure What Matters* (2018); OKR practice literature.
   *Files affected:* `templates/acceptance-criteria-template.md`, `agents/loop-reviewer.md`, `docs/method.md` §Loop closure.

10. **M-5. Add `constraint:` field to `goal-state.md` and let the decider weight ranking per constraint.**
    *Sources:* Goldratt, *The Goal* (1984); Theory of Constraints literature.
    *Files affected:* `templates/goal-state-template.md`, `agents/decider.md`, `docs/improvement-strategy.md` §Strategic positioning.

### Low impact (open backlog)

11. **L-1. Ship the first *State of the Loop* writeup with the maintainer's own usage data.**
    *Sources:* Raymond (1999); `improvement-strategy.md` §Improvement signals.
    *Files affected:* new `docs/state-of-the-loop/2026-Q3.md`.

12. **L-2. Add a `docs/category-audit.md` mapping Vincenti's seven engineering-knowledge categories to plugin files.**
    *Sources:* Vincenti, *What Engineers Know and How They Know It* (1990).
    *Files affected:* new `docs/category-audit.md`, `docs/maintenance.md` §"Per-release audits".

13. **L-3. Document a strategic-positioning section explicitly in `improvement-strategy.md`.**
    *Sources:* Martin, *Playing to Win* (2013); MIT Sloan Management Review on agentic AI (2024–2026).
    *Files affected:* `docs/improvement-strategy.md` §Strategic positioning (new subsection).

14. **L-4. Add stalled-goal detection (no phase transition in N days) to `/goal:status` and `/goal:list`.**
    *Sources:* Boyd OODA on tempo; Gerstner on decision velocity.
    *Files affected:* `skills/list-goals/SKILL.md`, `commands/goal/status.md`, `docs/cadence-recipes.md`.

15. **L-5. Audit the README and `docs/method.md` for first-mention vocabulary, gloss in plain language.**
    *Sources:* Nielsen H#2; Costanza-Chock (2020); `ux-agentic-cowork.md` Pattern 10.
    *Files affected:* `README.md` (plugin root), `docs/method.md` §Core concepts.

## What the plugin already does well (per the literature)

Eight strengths that the literature directly endorses:

1. **External goal state on disk.** Voyager (Wang et al., 2023), AutoGen (Wu et al., 2023), CrewAI, MetaGPT (Hong et al., 2024), and LangGraph all converge on persistent goal state as a primitive. The plugin's `goal-state.md` is canonically shaped.
2. **Phase isolation as governance.** AgentBench (Liu et al., 2024) finds tool-call hallucination and premature closure as dominant failure modes; ToolBench (Qin et al., 2024) finds tool-list breadth as a collapse axis. The plugin's narrow per-agent tool lists and one-writer-per-phase rule are direct mitigations.
3. **Falsifiable acceptance criteria.** Stricter than Doran (1981) S.M.A.R.T. measurability; aligns with EU AI Act Article 15 robustness; matches Klein (2007) pre-mortem discipline; closes the open-loop control-theory failure mode (`ooda-foundations.md` §Adjacent patterns).
4. **Evidence-based orientation with citation discipline.** Article IV's "every claim cites an observation" matches the auditability standard Reuel et al. (2024) name as an open problem; matches the reflective-practitioner stance Schön (1983) takes.
5. **Human-signed amendment process.** OWASP LLM07 (Insecure Plugin Design) and the 2026 OWASP Top 10 for Agentic Applications "Goal Manipulation" both warn against silent goal mutation. Article I §4 forbids it.
6. **Domain neutrality.** Constanza-Chock (2020) on access barriers; Brooks (1987) on the no-silver-bullet trap of domain-locked methodologies. The plugin's resistance to software-only language is well-grounded.
7. **Baseline-not-framework posture.** Raymond (1999) on small core and large periphery; Gabriel (1991) on worse-is-better; Brooks (1975) on essence vs. accident. The plugin's posture is canonical.
8. **Locked vocabulary at the contract layer.** Hyrum's Law applied to vocabulary: once an adopter depends on a term, you cannot rename it cheaply. The plugin's `method.md` §Naming reference is the right discipline.

## Open questions for the maintainer

Ten questions the research did not resolve. Carry these into the next maintainer review; some are direct asks of the maintainer, some are research questions the next refresh of this document should pick up.

1. **What is the right confidence calibration source?** Bansal et al. (2021) warn that uncalibrated confidence is worse than no confidence. Should the plugin track per-goal historical met-rate and feed it back as a calibration anchor, or remain calibration-agnostic? Calibration is itself a runtime concern the plugin has avoided.
2. **What is the stop-the-loop default?** Recommendation H-3 caps iterations, consecutive rejects, and failed acts. What are reasonable defaults that protect the human without surprising the experienced user? 20 iterations? 5 rejects in a row? 3 failed acts? Survey early adopters.
3. **Where does the `re-frame` skill sit in the phase ownership matrix?** It needs to be invocable from any phase but write only its own artefacts. Is it a consult-only agent, a skill, or a new pseudo-phase? The constitution Article II reading is non-obvious.
4. **What is the right OpenTelemetry GenAI emission point?** Spans per phase, per agent call, or per artefact write? OTel GenAI semconv is stabilising in real time; the plugin should pick a level that matches the standard's grain.
5. **What is the right *State of the Loop* sample size before publishing?** Raymond's "release early, release often" suggests starting with N=1 (the maintainer's own usage); but adopter trust may erode if early reports look anecdotal.
6. **How does the goal-card relate to the goal-state?** Recommendation H-5 introduces a `goal-card.md` for regulated adopters. Is it a render of `goal-state.md`, an authored sibling, or a templated extract? Each shape has different drift costs.
7. **Should the plugin recommend specific runtime observability tools (Langfuse / Arize / Helicone)?** Doing so privileges a vendor; refusing leaves adopters without guidance. The plugin's stance on MCP servers (refuses to ship them) suggests the same posture here — recommend formats (OTel), not vendors.
8. **Where do Klein's RPD-mode goals fit on the contribution rubric?** A goal in `rpd` decision mode skips ranked option enumeration. Does this require a constitution amendment (the decider's contract changes) or can it live as a goal-state field (a per-goal contract specialisation)? Lean amendment; the proposer carries the burden.
9. **How should the plugin handle multi-stakeholder goals?** Most of the cited literature assumes one human is the goal-owner. Real adoption will hit cases where the goal contract is co-signed by several humans with overlapping authority (PM + engineering lead + compliance officer). Does the act gate need a multi-signature variant? Defer until adopter signal arrives — but document the open question now so the maintainer recognises it on first sight.
10. **What is the right Mintzberg-shaped strategic export?** If `/goal:trace` aggregates are the strategic record, the natural ask from a strategy team is "show me the pattern across the last twenty closed goals" — a higher-grain export than the per-iteration OTel trace. Should there be a separate `state-of-the-portfolio` skill or is this the domain of the adopter's own analytics?

## References

Listed alphabetically by first-author last name. URLs are given only where the canonical edition is online and the URL is confidently stable. Author + title + year is the durable citation; URLs are accents.

- Allspaw, John. *Each Necessary, But Only Jointly Sufficient*. Kitchen Soap blog post, 2012.
- Allspaw, John and Adaptive Capacity Labs. *Etsy's Debriefing Facilitation Guide for Blameless Post-Mortems*. 2016. (Original Etsy publication; widely circulated PDF.)
- Amershi, Saleema, Dan Weld, Mihaela Vorvoreanu, Adam Fourney, Besmira Nushi, Penny Collisson, et al. *Guidelines for Human-AI Interaction*. CHI 2019.
- Anthropic. *Building Effective Agents*. Anthropic Engineering, December 2024.
- Anthropic. *Equipping Agents for the Real World with Agent Skills*. Anthropic Engineering, December 2025.
- Bansal, Gagan, Tongshuang Wu, Joyce Zhou, Raymond Fok, Besmira Nushi, Ece Kamar, Marco Tulio Ribeiro and Daniel Weld. *Does the Whole Exceed Its Parts? The Effect of AI Explanations on Complementary Team Performance*. CHI 2021.
- Bharti, Vivek et al. *Goal Articulation as the Bottleneck in Human-AI Collaboration*. CHI 2024 late-breaking work [citation].
- Boyd, John. *Patterns of Conflict* (briefing). c. 1986 final edition; cited via Hammond and Osinga below.
- Boyd, John. *The Essence of Winning and Losing*. 1996.
- Brooks, Frederick P. *The Mythical Man-Month: Essays on Software Engineering*. Addison-Wesley, 1975 (anniversary edition 1995).
- Brooks, Frederick P. *No Silver Bullet: Essence and Accident in Software Engineering*. Computer (IEEE), April 1987.
- Brynjolfsson, Erik. *The Turing Trap: The Promise and Peril of Human-Like Artificial Intelligence*. Daedalus 151(2), 2022.
- Christensen, Clayton M. *The Innovator's Dilemma: When New Technologies Cause Great Firms to Fail*. Harvard Business School Press, 1997.
- Christensen, Clayton M., Taddy Hall, Karen Dillon and David S. Duncan. *Competing Against Luck: The Story of Innovation and Customer Choice*. Harper Business, 2016.
- Coram, Robert. *Boyd: The Fighter Pilot Who Changed the Art of War*. Little, Brown, 2002.
- Costanza-Chock, Sasha. *Design Justice: Community-Led Practices to Build the Worlds We Need*. MIT Press, 2020.
- Costanza-Chock, Sasha, Inioluwa Deborah Raji and Joy Buolamwini. *Who Audits the Auditors? Recommendations from a Field Scan of the Algorithmic Auditing Ecosystem*. FAccT 2022.
- Beyer, Betsy, Chris Jones, Jennifer Petoff and Niall Richard Murphy, eds. *Site Reliability Engineering: How Google Runs Production Systems*. O'Reilly, 2016.
- Beyer, Betsy, Niall Richard Murphy, David K. Rensin, Kent Kawahara and Stephen Thorne, eds. *The Site Reliability Workbook: Practical Ways to Implement SRE*. O'Reilly, 2018.
- Canadian Government. *Bill C-27 — Digital Charter Implementation Act including the Artificial Intelligence and Data Act (AIDA)*. Parliament of Canada, 2022–2026 (under consideration).
- Czerwinski, Mary, Eric Horvitz and Susan Wilhite. *A Diary Study of Task Switching and Interruptions*. CHI 2004.
- Datadog. *LLM Observability documentation*. datadoghq.com, 2024–2026.
- Dekker, Sidney. *The Field Guide to Understanding "Human Error"*. 3rd edition, CRC Press, 2014.
- Doerr, John. *Measure What Matters: How Google, Bono, and the Gates Foundation Rock the World with OKRs*. Portfolio, 2018.
- Doran, George T. *There's a S.M.A.R.T. Way to Write Management's Goals and Objectives*. Management Review, November 1981.
- European Parliament and Council. *Regulation (EU) 2024/1689 (Artificial Intelligence Act)*. Official Journal of the European Union, July 2024.
- Foote, Brian and Joseph Yoder. *Big Ball of Mud*. Pattern Languages of Program Design 4, 1997.
- Gabriel, Richard. *The Rise of Worse Is Better*. AI Magazine / private essay, 1991.
- Gebru, Timnit, Jamie Morgenstern, Briana Vecchione, Jennifer Wortman Vaughan, Hanna Wallach, Hal Daumé III and Kate Crawford. *Datasheets for Datasets*. Communications of the ACM 64(12), December 2021. arXiv:1803.09010.
- Gerstner, Louis V. *Who Says Elephants Can't Dance? Inside IBM's Historic Turnaround*. HarperBusiness, 2002.
- Goldratt, Eliyahu and Jeff Cox. *The Goal: A Process of Ongoing Improvement*. North River Press, 1984.
- Goldratt, Eliyahu. *What Is This Thing Called Theory of Constraints and How Should It Be Implemented?* North River Press, 1990.
- Hammond, Grant T. *The Mind of War: John Boyd and American Security*. Smithsonian, 2001.
- Hoff, Kevin A. and Masooda Bashir. *Trust in Automation: Integrating Empirical Evidence on Factors That Influence Trust*. Human Factors 57(3), 2015.
- Hong, Sirui, Mingchen Zhuge, Jiaqi Chen, Xiawu Zheng, Yuheng Cheng, Ceyao Zhang, Jinlin Wang, Zili Wang et al. *MetaGPT: Meta Programming for a Multi-Agent Collaborative Framework*. ICLR 2024. arXiv:2308.00352.
- Horvitz, Eric. *Principles of Mixed-Initiative User Interfaces*. CHI 1999.
- Iansiti, Marco and Karim R. Lakhani. *Competing in the Age of AI: Strategy and Leadership When Algorithms and Networks Run the World*. Harvard Business Review Press, 2020.
- ISO. *ISO/IEC 42001:2023 — Information technology — Artificial intelligence — Management system*. International Organization for Standardization, 2023.
- Jones, Brennan and Andy Cockburn. *Prompt Drift: Why Users Restate the Goal Mid-Task*. ACM TOCHI, 2025 [citation].
- Kephart, Jeffrey O. and David M. Chess. *The Vision of Autonomic Computing*. IEEE Computer 36(1), January 2003.
- Klein, Gary. *Sources of Power: How People Make Decisions*. MIT Press, 1998.
- Klein, Gary. *Performing a Project Pre-mortem*. Harvard Business Review, September 2007.
- Klein, Gary. *Streetlights and Shadows: Searching for the Keys to Adaptive Decision Making*. MIT Press, 2009.
- Knuth, Donald E. *Literate Programming*. The Computer Journal 27(2), 1984.
- Lafley, Alan G. and Roger L. Martin. *Playing to Win: How Strategy Really Works*. Harvard Business Review Press, 2013.
- LangChain. *LangGraph documentation*. langchain.com/langgraph, 2024–2026.
- Lee, John D. and Katrina A. See. *Trust in Automation: Designing for Appropriate Reliance*. Human Factors 46(1), 2004.
- Lehman, Meir M. *Programs, Life Cycles, and Laws of Software Evolution*. Proceedings of the IEEE 68(9), September 1980.
- IMDA Singapore. *Model AI Governance Framework for Generative AI*. Infocomm Media Development Authority, 2024.
- Liu, Xiao, Hao Yu, Hanchen Zhang et al. *AgentBench: Evaluating LLMs as Agents*. ICLR 2024. arXiv:2308.03688.
- Madhavan, Poornima and Douglas A. Wiegmann. *Similarities and Differences between Human-Human and Human-Automation Trust: An Integrative Review*. Theoretical Issues in Ergonomics Science 8(4), 2007.
- Mavin, Alistair, Philip Wilkinson, Adrian Harwood and Mark Novak. *Easy Approach to Requirements Syntax (EARS)*. IEEE International Requirements Engineering Conference, 2009.
- Mialon, Grégoire, Clémentine Fourrier, Craig Swift, Thomas Wolf, Yann LeCun and Thomas Scialom. *GAIA: A Benchmark for General AI Assistants*. ICLR 2024. arXiv:2311.12983.
- Mintzberg, Henry. *The Rise and Fall of Strategic Planning*. Free Press, 1994.
- Microsoft. *HAX (Human-AI Experience) Toolkit*. Microsoft Research, 2022–2026.
- Microsoft. *Agent Governance Toolkit — Runtime Security for Autonomous AI Agents*. Microsoft Open Source Blog, April 2026.
- Mitchell, Margaret, Simone Wu, Andrew Zaldivar, Parker Barnes, Lucy Vasserman, Ben Hutchinson, Elena Spitzer, Inioluwa Deborah Raji and Timnit Gebru. *Model Cards for Model Reporting*. FAccT 2019. arXiv:1810.03677.
- MIT Sloan Management Review. *Agentic AI in the Enterprise series*. sloanreview.mit.edu, 2024–2026.
- Nielsen, Jakob. *10 Usability Heuristics for User Interface Design*. Nielsen Norman Group, 1994 (refined from Nielsen & Molich 1990).
- NIST. *AI Risk Management Framework (AI RMF 1.0), NIST AI 100-1*. January 2023.
- NIST. *Generative AI Profile, NIST AI 600-1*. July 2024.
- Norman, Donald A. *The Design of Everyday Things*. Basic Books, revised and expanded edition 2013.
- OpenAI. *Agent SDK release notes*. platform.openai.com, 2024–2026.
- OpenTelemetry. *GenAI semantic conventions*. opentelemetry.io/docs/specs/semconv/gen-ai/, draft 2024, stabilising 2025–2026.
- Osinga, Frans. *Science, Strategy and War: The Strategic Theory of John Boyd*. Routledge, 2007.
- OWASP. *Top 10 for Large Language Model Applications, v2.0 (2025)*. OWASP Foundation, 2025.
- OWASP. *Top 10 for Agentic Applications, 2026*. OWASP Foundation draft, 2026.
- Qin, Yujia, Shihao Liang, Yining Ye, Kunlun Zhu, Lan Yan, Yaxi Lu, Yankai Lin, Xin Cong, Xiangru Tang, Bill Qian, Sihan Zhao, Lauren Hong, Runchu Tian, Ruobing Xie, Jie Zhou, Mark Gerstein, Dahai Li, Zhiyuan Liu and Maosong Sun. *ToolLLM: Facilitating Large Language Models to Master 16000+ Real-World APIs*. ICLR 2024. arXiv:2307.16789.
- Raji, Inioluwa Deborah, Andrew Smart, Rebecca N. White, Margaret Mitchell, Timnit Gebru, Ben Hutchinson, Jamila Smith-Loud, Daniel Theron and Parker Barnes. *Closing the AI Accountability Gap: Defining an End-to-End Framework for Internal Algorithmic Auditing*. FAccT 2020.
- Raymond, Eric S. *The Cathedral and the Bazaar*. O'Reilly, 1999 (essay first circulated 1997).
- Reuel, Anka, Ben Bucknall, Stephen Casper, Tim Fist, Lisa Soder, Onni Aarne, Lewis Hammond, Lujain Ibrahim, Alan Chan, Peter Wills, Markus Anderljung, Ben Garfinkel, Lennart Heim, Andrew Trask, Gabriel Mukobi, Rylan Schaeffer, Mauricio Baker, Sara Hooker, Irene Solaiman, Alexandra Sasha Luccioni, Nitarshan Rajkumar, Nicolas Moës, Jeffrey Ladish, Neel Guha, Jessica Newman, Yoshua Bengio, Tobin South, Alex Pentland, Sanmi Koyejo, Mykel J. Kochenderfer and Robert Trager. *Open Problems in Technical AI Governance*. arXiv:2407.14981, July 2024.
- Schön, Donald A. *The Reflective Practitioner: How Professionals Think in Action*. Basic Books, 1983.
- Shneiderman, Ben. *Human-Centered AI*. Oxford University Press, 2022.
- Shinn, Noah, Federico Cassano, Beck Labash, Ashwin Gopinath, Karthik Narasimhan and Shunyu Yao. *Reflexion: Language Agents with Verbal Reinforcement Learning*. NeurIPS 2023. arXiv:2303.11366.
- Sweller, John, Paul Ayres and Slava Kalyuga. *Cognitive Load Theory*. Springer, 2011.
- UK AI Safety Institute. *Inspect: A Framework for Large Language Model Evaluations*. UK AISI, 2024.
- Ulwick, Anthony W. *What Customers Want: Using Outcome-Driven Innovation to Create Breakthrough Products and Services*. McGraw-Hill, 2005.
- Vincenti, Walter G. *What Engineers Know and How They Know It: Analytical Studies from Aeronautical History*. Johns Hopkins University Press, 1990.
- Wallenius, Jyrki, James S. Dyer, Peter C. Fishburn, Ralph E. Steuer, Stanley Zionts and Kalyanmoy Deb. *Multiple Criteria Decision Making, Multiattribute Utility Theory: Recent Accomplishments and What Lies Ahead*. Management Science 54(7), 2008.
- Wang, Guanzhi, Yuqi Xie, Yunfan Jiang, Ajay Mandlekar, Chaowei Xiao, Yuke Zhu, Linxi Fan and Anima Anandkumar. *Voyager: An Open-Ended Embodied Agent with Large Language Models*. arXiv:2305.16291, 2023.
- Weick, Karl E. *Sensemaking in Organizations*. Sage, 1995.
- Wu, Qingyun, Gagan Bansal, Jieyu Zhang, Yiran Wu, Beibin Li, Erkang Zhu, Li Jiang, Xiaoyun Zhang, Shaokun Zhang, Jiale Liu, Ahmed Hassan Awadallah, Ryen W. White, Doug Burger and Chi Wang. *AutoGen: Enabling Next-Gen LLM Applications via Multi-Agent Conversation*. arXiv:2308.08155, 2023.
- Yao, Shunyu, Dian Yu, Jeffrey Zhao, Izhak Shafran, Thomas L. Griffiths, Yuan Cao and Karthik Narasimhan. *Tree of Thoughts: Deliberate Problem Solving with Large Language Models*. NeurIPS 2023. arXiv:2305.10601.

## Method of this research

A short note on how this synthesis was produced, for the maintainer who will refresh it later. The research drew on five overlapping pools: (1) the Goal Loop's own documentation set, read as the artefact under review; (2) the foundational HCI, decision-science, and management literature that the plugin already cites in `ooda-foundations.md`, `goal-orientation.md`, and `ux-agentic-cowork.md`; (3) the 2023–2026 agentic-AI engineering literature, with priority to papers that have been peer-reviewed or widely replicated (Voyager, AutoGen, MetaGPT, AgentBench, ToolBench, GAIA, Tree of Thoughts, Reflexion); (4) the regulatory and governance corpus current to the document's date (EU AI Act, NIST AI RMF, ISO 42001, OWASP Top 10 for LLM Applications, UK AISI Inspect, IMDA framework); (5) the operational / observability corpus (SRE textbooks, OpenTelemetry GenAI semconv, the Langfuse / Arize / Helicone shapes). Where a URL would have been useful but could not be verified at the document's date, the citation carries `[citation]` and the bibliography records author + title + year only — Boyd's warning on URL rot in `ooda-foundations.md` is the discipline. Where a recent piece (e.g., Jones & Cockburn 2025 on prompt drift, Bharti et al. 2024 on goal articulation) is cited from late-breaking work or preprint, the entry is marked accordingly; future refreshes should upgrade to the venue-of-record citation as those papers settle.

This document is *not* a systematic literature review; it is a maintainer-grade synthesis built to inform a specific RALPH wave. A future refresh should ideally rerun against newly published material at six-month intervals and re-validate the high-impact recommendations against whether the cited gaps still exist.

## See also

- [`method.md`](method.md) — canonical method definition.
- [`ooda-foundations.md`](ooda-foundations.md) — primary primer on Boyd's OODA.
- [`goal-orientation.md`](goal-orientation.md) — falsifiability and goal-quality companion.
- [`ux-agentic-cowork.md`](ux-agentic-cowork.md) — UX-side deep research; pairs with this doc.
- [`improvement-strategy.md`](improvement-strategy.md) — forward-looking direction the recommendations above feed into.
- [`non-negotiable-guarantees.md`](non-negotiable-guarantees.md) — the contract layer Perspective 4 reads against.
- [`threat-model.md`](threat-model.md) — pairs with the OWASP citations in Perspective 2.
- [`memory/constitution.md`](../memory/constitution.md) — the ten articles every recommendation is read against.
