---
name: set-goal
description: Run a structured intake interview to draft a well-formed Goal Loop goal — intent, constraints, falsifiable acceptance criteria, mode, cadence, observe sources, and act-gate policy — then write or amend goals/<slug>/goal-state.md from the canonical template. Enforces the clarity gate on acceptance criteria (loops on any criterion that is not falsifiable) and the goal gate (no advance until the human signs off). Use when starting a new goal, scoping a problem, defining acceptance, amending an existing goal mid-loop, or when the user mentions "/goal:start", "define a goal", "scope this problem", "draft a goal", "amend the goal", "tighten the acceptance criteria".
argument-hint: [goal-slug]
---

# Set Goal

Structured intake for the Goal Loop. Job: elicit the contract the loop will run against, write `goals/<slug>/goal-state.md` from the canonical template, and clear the **goal gate** before the loop begins. Also handles **amend mode** when a `loop-reviewer` returns `amend` or the user explicitly asks to revise a live goal.

Shared rules (gating, escalation, scope discipline): [`../_shared/loop-pattern.md`](../_shared/loop-pattern.md). Schema and ownership matrix for the file you write: [`../_shared/goal-state.md`](../_shared/goal-state.md).

## Read first

- [`../../docs/method.md`](../../docs/method.md) — especially the **Goal** core concept, the **goal gate**, and the **act-gate** policy options.
- [`../_shared/loop-pattern.md`](../_shared/loop-pattern.md) — generic conductor rules; this skill follows them.
- [`../_shared/goal-state.md`](../_shared/goal-state.md) — every field, its allowed values, and which writer owns it.
- [`../../templates/goal-state-template.md`](../../templates/goal-state-template.md) — the file you will produce.
- For amend mode: the existing `goals/<slug>/goal-state.md` and the most recent `goals/<slug>/reviews/*.md` that triggered the amendment (if any).

## What you do, step by step

### Step 1 — Detect mode (create vs. amend)

Resolve the slug:

- If `$ARGUMENTS` is a kebab-case slug and `goals/<slug>/goal-state.md` exists, this is **amend mode**.
- If `$ARGUMENTS` is a free-text one-line intent or empty, this is **create mode**. Derive a proposed kebab-case slug (≤ 6 words, outcome-named not solution-named — push back on "build-feature-x", propose "reduce-onboarding-drop-off").

In create mode, list any other goals under `goals/` whose `status` is `active`, `paused`, or `blocked` and ask via a single `AskUserQuestion`: `Start a new goal called <proposed-slug>` (Recommended) / `Amend an existing goal: <listed>` / `Choose a different slug` (free-text in "Other"). Resolve to one path.

### Step 2 — Intake interview (single batched `AskUserQuestion` per round, ≤ 4 questions per round)

You may run more than one round, but each round batches its questions into one `AskUserQuestion` call. Never chain back-to-back single questions. Carry forward earlier answers into subsequent rounds as confirmed context.

**Round A — Intent and mode** (create mode only; in amend mode, skip questions whose section is not changing):

1. **Intent** — "What outcome do you want, in plain language?" Push back on tool-flavoured framings ("set up dashboard X") — restate as outcome ("see daily readiness signal for area Y"). Two or three sentences max in the answer.
2. **Mode** — `One-shot (close after one Act+Review)` / `Recurring (iterate on cadence until stopped)`.
3. **Cadence** (only if recurring) — `Daily <time>` / `Weekly <day>` / `Ad-hoc (run on demand)` / `Event-driven (trigger names)` / free-text.
4. **Escalation contact** (optional) — name or role to escalate to when the loop blocks.

**Round B — Constraints and acceptance criteria:**

1. **Constraints** — at least one hard limit. Prompt: "What must not change? What limits apply — time, budget, scope, policy, blackouts?"
2. **Acceptance criteria** — at least one. Prompt: "How will an outside observer verify this goal is met? Each criterion must be falsifiable — binary or measurable."

After Round B, **run the clarity gate** (Step 3) before proceeding. Do not proceed to Round C until every criterion passes.

**Round C — Observe sources and act-gate policy:**

1. **Observe sources** — at least one. For each: `id` (slug), `type` (`feed` / `repo` / `inbox` / `api` / `document` / `sensor` / `person` / `command`), and `target` (URL, path, channel, query, command, contact). Multi-select-style input via `AskUserQuestion` per source if needed.
2. **Parallel observe** (only if more than one source) — `Allow parallel observers` (Recommended) / `Strictly sequential`.
3. **Act-gate policy** — `always` (every action gated by the human) / `low-risk-auto` (reversible auto, irreversible gated) / `never` (decisions surfaced but not executed automatically).
4. **Parallel act** (optional) — `Allow parallel actors when actions are independent` / `Strictly sequential` (default).

### Step 3 — Clarity gate (falsifiability check on acceptance criteria)

For each acceptance criterion the user offered:

1. Test for falsifiability: can an outside observer, given the criterion alone, verify met vs. unmet without consulting the author? Useful heuristics:
   - Contains a measurable threshold, count, percentage, or binary observable state (e.g., "is true" / "is present" / "produces output X").
   - Names a verification source ("measured by tool Y", "checked against dashboard Z", "verified by signal in observation source A").
   - Avoids vague intensifiers ("better", "smoother", "more user-friendly") without a defined measure.
2. If a criterion fails, **loop on that criterion specifically** via `AskUserQuestion`:
   - Show the criterion verbatim.
   - Explain in one line why it is not falsifiable (e.g., "no threshold", "no observer-visible signal", "vague verb").
   - Offer one or two reframed candidates as multi-choice options, plus a free-text "Other".

   3a. **When a criterion fails twice** (the user has tried to sharpen it once and it still does not pass) — invoke the [`acceptance-criteria-helper`](../acceptance-criteria-helper/SKILL.md) skill on the specific failing criterion. The helper applies a structured rubric and produces an amend-ready criterion block. Carry the result back into the clarity-gate loop; do not skip the gate.
3. **Pre-mortem on each passing criterion.** Once a criterion clears the falsifiability check, ask the user one more question via `AskUserQuestion` (or batch across all passing criteria in one round): *"Name one piece of evidence that, if absent at close time, would force you to mark this criterion `unmet`."* This is Klein's pre-mortem move applied per-criterion — the same prompt that surfaces a Decision-spiral mis-scope in [`../../docs/death-spirals.md`](../../docs/death-spirals.md) §49, run here at scope time so the loop never gets there. If the user surfaces a meaningful piece of evidence (a specific observation, threshold, artifact, or signal that would flip the verdict), record it in `## Open Questions` of `goal-state.md` tagged as a Review checkpoint — the `loop-reviewer` reads it at every Review to test the criterion against the named evidence. A vague answer ("we'd know it when we saw it") is itself a falsifiability defect; loop back to step 1 on that criterion.
4. Do not proceed to Round C until every criterion passes the gate.

Record borderline cases in a `## Open Questions` section temporarily so the user knows what was tightened.

### Step 4 — Draft `goal-state.md`

Read [`../../templates/goal-state-template.md`](../../templates/goal-state-template.md). Produce `goals/<slug>/goal-state.md` populating:

- **Frontmatter:** `slug`, `intent`, `constraints` (list), `acceptance_criteria` (list), `mode`, `cadence` (or `null`), `observe_sources` (list of `{id, type, target}` objects), `act_gate`, `status: draft`, `current_phase: scope`, `iteration: 0`, `created_at` (now, UTC ISO-8601), `updated_at` (same), **`tags`** (canonical list: `goal-loop/artifact/goal-state`, `goal-loop/status/draft`, `goal-loop/phase/scope` — the orchestrator regenerates the status/phase entries on every transition; the initial values match the draft/scope values being written now), optional `escalation_contact`, `parallel_observe`, `parallel_act`. Mirror schema in [`../_shared/goal-state.md`](../_shared/goal-state.md). Without `tags` the Obsidian / Dataview portfolio rollups see the goal as untagged.
- **Body sections** in canonical order: `## Intent`, `## Constraints`, `## Acceptance Criteria` (numbered), `## Mode & Cadence` (three lines including Stop condition), `## Observe Sources` (table), `## Act Gate Policy` (four lines), **`## Health`** (the canonical zero-counter block: `Iteration count: 0 of <max_iterations>` / `Consecutive rejects: 0 of <max_consecutive_rejects>` / `Failed acts (lifetime): 0 of <max_failed_acts>` / `Hard-stop status: healthy` per [`../../templates/goal-state-template.md`](../../templates/goal-state-template.md) §"## Health" — the orchestrator refreshes this on every phase transition but the first transition's preflight expects the block to exist), `## History` (empty header — `goal-orchestrator` will append).

In create mode, ensure the parent directory `goals/<slug>/` exists; create it.

In amend mode, **preserve `## History` verbatim** and update only the body sections affected by the amendment. Bump `updated_at`. Do not change `slug`, `created_at`, or `iteration` (the orchestrator manages iteration). If the user requested amendments to acceptance criteria, re-run Step 3 on the new criteria.

**Body-length cap (3500 chars).** Per [`../_shared/goal-state.md`](../_shared/goal-state.md) §"Body-length cap", the total body length (everything after the closing `---` of the frontmatter) must not exceed 3500 characters. After writing, count the body with `awk 'NR==1 && $0=="---" {in_fm=1; next} in_fm && $0=="---" {in_fm=0; body=1; next} body {n+=length+1} END{print n+0}' goals/<slug>/goal-state.md`. If over the cap, surface to the user via `AskUserQuestion`: `Tighten the prose now` (Recommended — loop back to the relevant intake round and trim) / `Split into two goals` (the goal is doing too much). Refuse to advance to Step 5 until the file fits. The `scripts/check-goal-length.sh` gate enforces the same cap at verify time.

**Lock discipline in amend mode (two-writer race guard, THREAT-06).** Before reading or writing `goal-state.md` body sections in amend mode, `set-goal` follows the same protocol [`goal-orchestrator`](../../agents/goal-orchestrator.md) §7c uses for its own transitions:
   1. **Read** `lock:` from frontmatter. **Absent key or `lock: none` both mean "unlocked"** — `lock` is an optional field per [`../_shared/goal-state.md`](../_shared/goal-state.md) §"Optional frontmatter" with default `none`, and legacy / freshly scaffolded goals omit it entirely. Only refuse when `lock` is present with a non-`none` value (`amend-in-progress` set by a concurrent `/goal:amend`, or `phase-in-progress` set by an active orchestrator dispatch). On refuse, surface to the human and wait. Matches the parallel rule in [`../../agents/goal-orchestrator.md`](../../agents/goal-orchestrator.md) §7c.1 — treating absent-key as locked would block every amendment on goals that have not yet had a writer set the lock for the first time.
   2. **Set** `lock: amend-in-progress` as the first frontmatter edit of the amend interview (single atomic Edit on the `lock:` line).
   3. **Apply** body-section edits (Intent / Constraints / Acceptance Criteria / Mode & Cadence / Observe Sources / Act Gate Policy as the user directed).
   4. **Clear** `lock: none` on goal-gate re-sign (Step 5). The lock is held for the duration of the intake interview so a parallel `/goal:run` cannot race.

The orchestrator and `set-goal` never hold the lock simultaneously by construction (intake vs. phase transition are disjoint lifecycle events). The lock closes the file-level race that bites scheduled-cadence adopters whose cron-triggered orchestrator runs could otherwise overlap with an in-flight `/goal:amend`.

#### Revive-amend mode

**In revive-amend mode (the closed-goal re-open path entered from [`/goal:amend`](../../commands/goal/amend.md) Step 2 case 2 — the `done | cancelled` branch), when the user amends `## Acceptance Criteria`, surface an explicit criteria-diff gate before re-running Step 3.** Read the prior criteria from `goal-state.md` as it stands (still carrying the criteria the goal was closed against). Compare old vs. new — line-by-line, by criterion number. Present a one-screen diff via `AskUserQuestion` and ask the user to attest one of: `Equivalent — same falsifiable bar, reworded` / `Weaker — easier to meet than the criteria the goal was closed against` / `Stronger — harder to meet than the criteria the goal was closed against`. The free-text "Other" allows mixed cases (e.g., "criteria 1 weaker, criteria 2-3 equivalent"). Record the attestation verbatim in the per-goal amendment record file at `goals/<slug>/amendments/<YYYY-MM-DD>-amend-<n>.md` that the `/goal:amend` command writes for this revival. The attestation is the audit trail's protection against criteria-laundering — a goal that was `close-abandon`ed cannot be silently re-opened with weaker criteria and re-closed as `close-met`. [Article X §3](../../memory/constitution.md) is preserved through the recorded attestation rather than through diff-detection in the parser. Refuse to advance to Step 5 (the goal gate) until the attestation is recorded.

### Step 4.4 — Optional policies (defaults are safe; operator may override)

Before adversarial review, surface a single `AskUserQuestion` round offering the three opt-in policy fields. Skipping leaves them at their schema defaults — every goal ships safely without this round; the round exists so the operator learns the fields exist and can opt in deliberately.

1. **`decision_mode`** — `ranked (default — full enumeration)` / `rpd (Klein's shortcut — single satisfactory proposal at confidence H; falls back to ranked if confidence drops)`. RPD suits expert operators on goals where the audit cost of full enumeration outweighs the tempo gain; novices and high-stakes goals keep `ranked`.
2. **`tempo`** — `deliberate (default — full orientation and decision blocks)` / `compressed (time-critical loops — Signal Map + Centre of Gravity + Contradictions in orientation; one top proposal + alternatives one-liners in decision)`. Use `compressed` for incident triage; default elsewhere.
3. **`approver_anonymisation`** — `role-only (default — exports emit "<role>" + sha256 hash, never the approver's full name)` / `full (exports emit the verbatim name; requires the operator to confirm the trace destination is tenant-isolated)` / `redacted (exports emit "[redacted]"; loses individual attribution)`. The default is safe for any third-party observability sink.

Record each non-default selection in `goal-state.md` frontmatter. The defaults are not written explicitly — absent field means "default value applies", per the schema's "Optional frontmatter" rule. This keeps the file clean for the common case while letting downstream readers (`decider`, `orienter`, `export-trace`) see the override when the operator opted in.

### Step 4.5 — Adversarial review (optional)

Before surfacing the goal gate, optionally dispatch the [`goal-critic`](../../agents/goal-critic.md) subagent on the drafted `goal-state.md`. The critic returns a numbered findings list with severities (`blocker` / `should-fix` / `nit`) covering intent, constraints, acceptance criteria (against the five-item falsifiability rubric), observe sources, act-gate policy, and mode/cadence coherence. Surface the findings to the user via `AskUserQuestion`:

- `Apply all blocker + should-fix findings` (Recommended when any blocker is present) — loop back to the relevant intake round to revise.
- `Apply blockers only` — same loop, narrower scope.
- `Acknowledge and proceed` — record the surfaced nits as `## Open Questions` and continue to Step 5.
- `Skip adversarial review` — proceed without dispatching the critic; record the skip in `## Open Questions`.

The critic is consult-only and never edits the goal. The decision to incorporate findings is the user's; you carry it into Step 5.

### Step 5 — Goal gate (final sign-off)

Present a one-screen summary of the drafted (or amended) goal to the user via `AskUserQuestion`:

- `Sign off — start the loop` (Recommended for create mode) / `Sign off — resume the loop` (amend mode).
- `Edit a section` (free-text in "Other" — name the section).
- `Discard` — delete the draft (create mode) or revert (amend mode); exit. **In amend mode, clear `lock: none` before exit** — the lock was set to `amend-in-progress` at Step 4 (per the lock discipline this skill follows alongside the orchestrator); leaving it held would block every subsequent `/goal:run`, `/goal:observe`, or future amendment until someone hand-edits frontmatter to clear the dangling lock. The cleanup is unconditional on every non-sign-off exit path (Discard, abort via "Other" with `exit`, or any error path that bails after Step 4's lock-set).

On sign-off:

- **Create mode** — set `goal_signed_off: true` and `status: active` in the frontmatter. Bump `updated_at`. These are both creation-time transitions explicitly permitted to `set-goal` per the ownership matrix in [`../_shared/goal-state.md`](../_shared/goal-state.md) §"Ownership matrix". (Create mode never sets the amend lock, so no lock cleanup is needed here.)
- **Amend mode** — set `goal_signed_off: true` (re-affirmed on goal-gate re-sign), bump `updated_at`, and **clear `lock: none`** as the final frontmatter edit (matches the lock-discipline contract in Step 4 — "clear on goal-gate re-sign"). **Do not touch `status`.** `status` is orchestrator-owned for every transition after creation (`paused | blocked | active resume | done | cancelled`); flipping it to `active` here would silently resume a `paused` or `blocked` goal as a side effect of editing scope, bypassing the orchestrator's resume contract ([`../_shared/loop-pattern.md`](../_shared/loop-pattern.md) §"Re-entry / resume rules"). The downstream `goal-orchestrator` dispatch from [`/goal:amend`](../../commands/goal/amend.md) Step 5 (or the revive-via-amend branch which explicitly flips `status: done | cancelled → active`) owns the status transition; `set-goal` leaves it untouched.

### Step 6 — Hand back to the conductor

Report to the user (or the calling skill, when invoked from [`goal-loop`](../goal-loop/SKILL.md)):

- Path to `goals/<slug>/goal-state.md`.
- Mode + cadence + act-gate policy (one line each).
- The count and headline of each acceptance criterion.
- The recommended next command — `/goal:observe <slug>` (or `goal-loop` to drive end-to-end).

Do **not** dispatch the next phase yourself. The conductor or the user picks the entry point.

## Outputs

One file:

- `goals/<slug>/goal-state.md` — created (create mode) or amended (amend mode) from [`../../templates/goal-state-template.md`](../../templates/goal-state-template.md). Frontmatter and body sections owned by this skill per [`../_shared/goal-state.md`](../_shared/goal-state.md). `## History` is owned by `goal-orchestrator` and is left untouched (empty in create mode, preserved in amend mode).

## Boundaries

Generic conductor constraints: [`../_shared/loop-pattern.md`](../_shared/loop-pattern.md) §"Constraints common to all Goal Loop conductors". Specifics for this skill:

- **Never** advance to the loop without the goal gate cleared (`goal_signed_off: true`). The orchestrator will refuse Observe otherwise; this is the backstop.
- **Never** accept a non-falsifiable acceptance criterion. Loop on it until it passes the clarity gate.
- **Never** edit `## History` — that is `goal-orchestrator`'s section per [`../_shared/goal-state.md`](../_shared/goal-state.md).
- **Never** invent observe sources or constraints the user did not name. Ask; do not infer.
- **Never** silently change `mode` or `cadence` in amend mode without confirming with the user — those are load-bearing for orchestrator behaviour.
- **Never** delete a goal-state file outside the explicit "Discard" choice on the goal gate.

## References

- [`../../docs/method.md`](../../docs/method.md) §Goal, §The human gates.
- [`../_shared/loop-pattern.md`](../_shared/loop-pattern.md).
- [`../_shared/goal-state.md`](../_shared/goal-state.md) — schema and ownership matrix.
- [`../../templates/goal-state-template.md`](../../templates/goal-state-template.md) — the file shape.
