---
title: Acceptance criteria — <goal-slug>
folder: plugin-v2/templates
description: EARS-style template for authoring falsifiable acceptance criteria. Five canonical patterns cover most goals. Consumed by skills/acceptance-criteria-helper/SKILL.md.
entry_point: false
---

# Acceptance criteria — <goal-slug>

EARS (Easy Approach to Requirements Syntax, Alistair Mavin et al., 2009) is the most common structured pattern for writing unambiguous acceptance criteria. Each EARS clause is a single sentence in one of five canonical shapes. The Goal Loop's [`acceptance-criteria-helper`](../skills/acceptance-criteria-helper/SKILL.md) skill uses this template to sharpen vague criteria into falsifiable ones. The five patterns below cover ~95% of real goals.

## The five EARS patterns

Each pattern is a single sentence with named slots. The trigger condition decides which pattern fits; the response is the observable change that confirms the criterion is met.

### 1. Ubiquitous (always true)

Shape: `The <system> shall <response>.`

Use when the criterion is an invariant — it must hold at every observable moment, with no triggering condition.

- **Example:** "The redirect map shall return 301 for every legacy URL listed in `inputs/legacy-urls.csv`."
- **Example:** "The published changelog shall list every merged PR since the prior release tag."
- **Anti-pattern:** "The redirect map should work reliably." — `should` is not falsifiable, "reliably" names no measure, no observer-checkable signal.

### 2. Event-driven

Shape: `When <trigger>, the <system> shall <response>.`

Use when a discrete event must cause a defined response.

- **Example:** "When a stakeholder submits a consultation response, the system shall log it within 24 hours."
- **Example:** "When the build completes, the dashboard shall publish the latest test-coverage percentage within five minutes."
- **Anti-pattern:** "When users submit feedback, the team should consider it." — `consider` is not observer-checkable; no timing bound.

### 3. State-driven

Shape: `While <state>, the <system> shall <response>.`

Use when a sustained condition must hold a defined response in place for its duration.

- **Example:** "While `act_gate: always` is in effect, no action shall run without explicit human approval recorded in `decisions.md`."
- **Example:** "While the project is in code-freeze, the release branch shall reject pushes that lack the `hotfix` label."
- **Anti-pattern:** "When the project is busy, we should be careful." — `busy` is not a defined state, `careful` is not an observable response.

### 4. Optional feature

Shape: `Where <feature> is enabled, the <system> shall <response>.`

Use when the criterion only applies if a configurable feature, mode, or flag is active.

- **Example:** "Where parallel observe is enabled, the orienter shall surface cross-source duplicates before synthesis."
- **Example:** "Where the user has opted in to email digests, the system shall send one digest per active goal per week."
- **Anti-pattern:** "If the feature exists, things should be better." — `exists` is not a feature toggle, `better` is not measurable.

### 5. Unwanted behaviour

Shape: `If <trigger>, then the <system> shall <response>.`

Use when the criterion defines what must happen on an error, failure, ambiguity, or other unwanted trigger. This pattern is load-bearing for safety properties.

- **Example:** "If the human approval section is missing or ambiguous, then the actor shall refuse to mutate state and write `status: blocked`."
- **Example:** "If the trace exporter fails, then the orchestrator shall retain the local trace and surface a non-fatal warning to the next review."
- **Anti-pattern:** "If something goes wrong, we'll handle it." — `something` names no trigger, `handle` names no response.

## How to apply the template

When the helper skill walks a user through sharpening one criterion, it works through these five steps:

1. **Start with the user's vague intent.** Quote it verbatim ("X should be better").
2. **Identify the response.** What observable change confirms 'better'? If the user cannot name one, the criterion is not yet a criterion — keep eliciting.
3. **Pick the EARS pattern that fits the trigger condition.** Always true → Ubiquitous. Discrete event → Event-driven. Sustained state → State-driven. Configurable feature → Optional feature. Error / unwanted condition → Unwanted behaviour. When none fits cleanly, the criterion likely contains two clauses — split it.
4. **Write the clause** by filling the slots of the chosen shape.
5. **Run the falsifiability check.** Can an outside observer verify met / unmet without consulting the author? If not, identify which slot is still vague (usually the response) and tighten it.

The helper skill surfaces these patterns as `AskUserQuestion` options on a failing criterion so the user picks the shape before drafting the rewrite.

## When EARS does not fit

EARS is the default, not the only option. Adopters legitimately deviate when:

- **Emergent acceptance.** The criterion can only be defined after observation (e.g., "the team's chosen baseline for `latency-p95` from week 1 holds in week 4"). EARS cannot pre-state the threshold. Record the criterion in plain language and amend after baseline.
- **Counterfactual reasoning.** The criterion is about something that *would not* happen under different conditions (e.g., "without the proposed change, customer X churns"). EARS does not model counterfactuals well; record as a hypothesis with the verification source named.
- **Multi-criterion compound goals.** A single outcome statement that depends on N independent sub-criteria (e.g., "release readiness"). EARS each sub-criterion separately; do not try to compress them into one clause.
- **Aesthetic or judgement-only criteria.** Some goals legitimately depend on human judgement that resists structured criteria (e.g., "the brand voice on the new page reads as our voice"). Name the qualified judge as the verification source instead of forcing a measurable response.

Cite the limitation honestly when you deviate — the goal gate is the human's check, and it should see the reason a non-EARS criterion was accepted.

## Worked rewrite examples

Three rewrites the helper skill applies to common vague criteria.

### Example A — "The onboarding flow should be smoother."

- **Why it fails:** `should` is not falsifiable; `smoother` names no measure; no trigger or response.
- **Pattern chosen:** Event-driven (the trigger is "a new user begins onboarding"; the response is a defined completion outcome).
- **Rewrite:** "When a new user begins onboarding, the system shall record a completion outcome within seven days for at least 60% of users, measured against the `onboarding-completed` event in tool X."
- **Verification source:** the `onboarding-completed` event stream (declared as an observe source in `## Observe Sources`).

### Example B — "Engagement on the landing page should be high."

- **Why it fails:** `high` is not falsifiable; no threshold, no window.
- **Pattern chosen:** Ubiquitous (the criterion must hold for the measurement window).
- **Rewrite:** "The landing page shall sustain a 7-day rolling engagement rate above 8%, measured by event `cta-click` divided by event `page-view` in tool Y."
- **Verification source:** the `cta-click` / `page-view` event stream.

### Example C — "If something breaks, the loop should handle it gracefully."

- **Why it fails:** `something` is not a trigger; `handle gracefully` is not a response. The criterion is two clauses (detect + respond) compressed into one.
- **Pattern chosen:** Unwanted behaviour, split into two criteria.
- **Rewrite 1:** "If an actor reports a failed action, then the orchestrator shall mark the goal `status: blocked` and notify the escalation contact within one hour."
- **Rewrite 2:** "If the goal is `status: blocked` for more than 48 hours, then the orchestrator shall surface an `AskUserQuestion` proposing `amend` or `close-abandon`."
- **Verification source:** the `## Health` block in `goal-state.md` and the most recent `reviews/*.md`.

## See also

- [`../skills/acceptance-criteria-helper/SKILL.md`](../skills/acceptance-criteria-helper/SKILL.md) — the skill that consumes this template and surfaces the five patterns as `AskUserQuestion` options.
- [`../skills/set-goal/SKILL.md`](../skills/set-goal/SKILL.md) §Step 3 — the clarity gate that loops on a non-falsifiable criterion until it passes, and dispatches the helper on repeat failure.
- [`../docs/goal-orientation.md`](../docs/goal-orientation.md) — falsifiability primer, Goal Quality Checklist, and the EARS subsection.
- [`../docs/glossary.md`](../docs/glossary.md) — `EARS` and `Acceptance criterion` entries.
- Mavin, Wilkinson, Harwood, Novak (2009), *Easy Approach to Requirements Syntax (EARS)* — the canonical paper introducing the five patterns, published in the proceedings of the IEEE Requirements Engineering conference. The patterns are also summarised on Wikipedia under "Easy Approach to Requirements Syntax".
