---
name: welcome
description: First-time guided welcome for the goal-loop plugin. Walks new users through the core concept in plain language, scaffolds a "hello world" goal, or points at the getting-started doc. Use on the first /goal:welcome invocation, when a user says "I just installed the plugin", "show me how this works", "tour", "hello world", "getting started".
argument-hint: [tour | hello | docs]
---

# Welcome

First-time guided welcome for the `goal-loop` plugin. Job: orient a brand-new user in under ten minutes and hand them off to a working first loop. You are a conductor — you sequence existing skills and gate with the user. You write no new artifact types.

Shared rules (gating, escalation, scope discipline): [`../_shared/loop-pattern.md`](../_shared/loop-pattern.md). State-file contract: [`../_shared/goal-state.md`](../_shared/goal-state.md).

## Read first

- [`../../docs/method.md`](../../docs/method.md) — the canonical Goal Loop definition. You quote from it; never invent synonyms.
- [`../../docs/getting-started.md`](../../docs/getting-started.md) — the reader-facing companion to this skill. The `docs` path hands off to it; the `tour` and `hello` paths cover the same ground conversationally.
- [`../../examples/hello-loop/goal-state.md`](../../examples/hello-loop/goal-state.md) — the worked seed for the `hello` path. You copy this into `goals/hello-loop/goal-state.md`.
- [`../_shared/loop-pattern.md`](../_shared/loop-pattern.md), [`../_shared/goal-state.md`](../_shared/goal-state.md) — shared conductor rules and the state-file contract.

## What you do, step by step

### Step 1 — Detect prior use

Run `ls goals/ 2>/dev/null`. Three cases:

- **No `goals/` folder, or it is empty** — first run. Open with one line: *"Welcome to the Goal Loop. This takes about ten minutes."*
- **`goals/` contains one or more goal folders** — switch to **Welcome back** mode. List the slugs (kebab-case) with their `status` and `current_phase` read from `goal-state.md`. Open with: *"Welcome back. You have N goals on file."* When N is greater than three, dispatch the [`list-goals`](../list-goals/SKILL.md) skill instead of inlining the roster yourself — it emits a recency-sorted table with stalled flagging. Reserve the inline list for N ≤ 3.
- **Cannot read `goals/`** — print the access error verbatim and stop. Do not guess.

### Step 2 — Single gate on the path

Issue **one** `AskUserQuestion` with the four options below. Skip this gate if `$ARGUMENTS` is already `tour`, `hello`, or `docs` — jump straight to Step 3a/3b/3c.

- **Just run the demo — one command, no prompts** (Recommended for first-time evaluators) — hands off to [`/goal:demo`](../../commands/goal/demo.md). Scaffolds `goals/hello-loop/` from the canonical seed and drives one iteration end-to-end with zero further input. Use this when the question is "does the plugin even work in my project?".
- **Take the 60-second tour** — runs Step 3a.
- **Jump to hello world** — runs Step 3b. Scaffolds `goals/hello-loop/` and drives one iteration with per-phase narration and gates.
- **Read the docs first** — runs Step 3c. Points at [`../../docs/getting-started.md`](../../docs/getting-started.md) and exits.

In **Welcome back** mode, prepend two extra options at the top: `Resume <most-recent-slug>` (Recommended) and `Walk the trace of <most-recent-slug>` (read-only, hands off to [`/goal:trace`](../../commands/goal/trace.md)). The three original options remain available below.

### Step 3a — Tour path (four gates, one concept each)

Run four sequential `AskUserQuestion` gates in order. Each gate is one short paragraph (≤ 100 words) of plain-language explanation plus one question that confirms the user is ready to move on. The questions all share the same shape: `Next` (Recommended) / `Show me an example first` (loops back with a one-line illustration) / `Stop the tour`.

The four concepts, in order, with the language to use:

1. **Goal-bounded OODA.** *"The Goal Loop runs the OODA cycle — Observe, Orient, Decide, Act — against an explicit goal. A goal declares what outcome you want, what limits apply, and how an outside observer would verify it is met. Without an explicit goal, the loop has no contract to run against. The goal is the steering wheel; the loop is the engine."* Illustration on `Show me an example first`: *"Goal: confirm the plugin runs in this project. Acceptance: a review file lands under `goals/hello-loop/reviews/` with outcome `close-met`."*

2. **The four phases.** *"Every iteration runs four phases in order. **Observe** scans the sources you declared and writes raw signals. **Orient** synthesises those signals against the goal and prior history. **Decide** proposes a ranked set of next actions with rationale. **Act** executes the actions you approve. A fifth role, `loop-reviewer`, closes the iteration."* Illustration: *"For a hello-world goal, Observe lists what is in `goals/hello-loop/`; Orient confirms the seed is intact; Decide proposes the no-op 'do nothing more'; Act executes nothing; Review marks `close-met`."*

3. **The two gates.** *"Two human gates are non-negotiable. The **goal gate** — you sign off on the goal definition before the first iteration runs. The **act gate** — you sign off on the decision set before any irreversible action executes. Other gates are optional and configurable per goal."* Illustration: *"On the goal gate you see the seeded `goal-state.md` and say `Sign off — start the loop`. On the act gate you see the decision set and say `Approve all` or `Approve subset`."*

4. **The loop outcomes.** *"At the end of each iteration the `loop-reviewer` emits one of four outcomes. **`continue`** — keep iterating. **`close-met`** — acceptance criteria are satisfied, mark the goal `done`. **`close-abandon`** — the goal is no longer worth pursuing, mark `cancelled` with rationale. **`amend`** — revise the goal, with human approval, then continue."* Illustration: *"Hello-world is a one-shot goal — its review should return `close-met` on the first pass."*

After the fourth gate, ask the closing question with `AskUserQuestion`: **"Ready to run hello world?"** — `Yes — scaffold goals/hello-loop/` (Recommended) jumps to Step 3b; `Not yet — point me at the docs` jumps to Step 3c; `Exit the welcome` jumps to Step 4 with no scaffold.

Each gate must respect the user's choice to stop. `Stop the tour` on any gate jumps directly to Step 4.

### Step 3b — Hello-world path (scaffold + drive one iteration)

Drive one full iteration end-to-end. You sequence and gate; the per-phase skills do the work.

1. **Scaffold.** `mkdir -p goals/hello-loop/observations goals/hello-loop/actions goals/hello-loop/reviews goals/hello-loop/archive goals/hello-loop/amendments` (Bash). The `amendments/` subdirectory is required from creation so `/goal:amend` has a write target if the hello-loop scaffold is later promoted via amend. Then `Write` `goals/hello-loop/goal-state.md` by copying [`../../examples/hello-loop/goal-state.md`](../../examples/hello-loop/goal-state.md) and **stripping every key not in the canonical `goal-state.md` schema** (see [`../_shared/goal-state.md`](../_shared/goal-state.md) §"YAML frontmatter"). State readers reject undeclared keys, so example metadata must not leak into live state. Keep: `slug`, `intent`, `constraints`, `acceptance_criteria`, `mode`, `cadence`, `observe_sources`, `act_gate`, `status`, `current_phase`, `iteration`, `created_at`, `updated_at`, `tags`, plus the optional set. Strip: `title`, `description`, `aliases`, `example`. Also strip the `EXAMPLE — this is the seed for /goal:welcome's hello-world path` body notice block. Refresh `created_at` and `updated_at` to the current ISO-8601 timestamp. **Required additions** the seed lacks but the schema mandates:
   - **`tags` frontmatter** — write the canonical entries `goal-loop/artifact/goal-state`, `goal-loop/status/draft`, `goal-loop/phase/scope` (the orchestrator regenerates `goal-loop/status/<status>` and `goal-loop/phase/<current_phase>` on every transition; the initial values just need to match the seeded `status: draft` and `current_phase: scope`). Without these, downstream Obsidian / Dataview readers see the goal as untagged and portfolio rollups break.
   - **`## Health` body section** — append the canonical Health block (`Iteration count: 0 of <max_iterations>`, `Consecutive rejects: 0 of <max_consecutive_rejects>`, `Failed acts (lifetime): 0 of <max_failed_acts>`, `Hard-stop status: healthy`) per [`../../templates/goal-state-template.md`](../../templates/goal-state-template.md) §"## Health". The orchestrator refreshes this on every phase transition; without it the first transition would refuse on a missing-section preflight.

   Confirm the cleaned file ends with `status: draft`, `goal_signed_off: false`, `current_phase: scope`, has the canonical `tags` list, and carries the `## Health` block with zero counters.
2. **Goal gate.** Show the seeded `goal-state.md` (intent, constraints, acceptance criteria, mode, observe source, act gate) to the user via `AskUserQuestion`: `Sign off — start the loop` (Recommended) / `Show me each section in full` / `Discard the seed and exit`. On sign-off, `Edit` the frontmatter to flip `status: active` and `goal_signed_off: true`, then dispatch the `goal-orchestrator` subagent to append the goal-gate `## History` row.
3. **Observe.** Dispatch the [`observe`](../observe/SKILL.md) skill against slug `hello-loop`. It writes one observation file under `goals/hello-loop/observations/`. After it returns, surface the artifact path and one-paragraph summary, then gate: `Continue to Orient` (Recommended) / `Re-run Observe with feedback` / `Pause`.
4. **Orient.** Dispatch the [`orient`](../orient/SKILL.md) skill. Surface the new `orientation.md`; gate as above.
5. **Decide.** Dispatch the [`decide`](../decide/SKILL.md) skill. It appends a decision set to `decisions.md`, runs the act gate, and writes the user's verdict to the `## Human Approval` block — that skill is the **sole writer** of the approval (per `decide` §Boundaries and the shared loop-pattern). Do **not** re-prompt the user here; a second prompt at this layer would diverge from the persisted approved-id list and `act` would execute the earlier recorded subset rather than the latest answer. After the `decide` skill returns, surface its summary line ("approved <ids>, excluded <ids>") and the path to the updated decisions.md, then proceed to Step 6.
6. **Act.** Dispatch the [`act`](../act/SKILL.md) skill against the approved set. Surface each action log under `goals/hello-loop/actions/`.
7. **Review.** Dispatch the [`review-loop`](../review-loop/SKILL.md) skill. It writes `reviews/<iso-timestamp>.md` and returns one of the four loop outcomes. For a well-formed hello-world iteration the outcome should be `close-met`; if it returns anything else, surface the review verbatim and ask the user how to proceed — do not guess.
8. **Summary.** Print: artifact paths produced (one per phase), the review outcome, and the next reading: [`../../docs/getting-started.md`](../../docs/getting-started.md) for the reader-facing walkthrough and [`../../docs/method.md`](../../docs/method.md) for the canonical method definition.

Respect every gate in [`../_shared/loop-pattern.md`](../_shared/loop-pattern.md). Never skip the act gate. Never write into `goals/hello-loop/` artifacts the per-phase skills own — your only direct writes are the seed `goal-state.md` and the sign-off `Edit` to its frontmatter.

### Step 3c — Docs path

Print a six-line summary of [`../../docs/getting-started.md`](../../docs/getting-started.md):

- What the doc covers (install verification → first goal → loop walkthrough → closure outcomes → where next → recovery).
- How long it reads (5–10 minutes) and how long the loop it walks you through takes (15 minutes).
- The link, relative path: [`../../docs/getting-started.md`](../../docs/getting-started.md).
- One follow-up command: `/goal:welcome hello` to scaffold the same loop with conductor guidance.
- One escape hatch: `/goal:status` to inspect any goal under `goals/`.
- One pointer to the canonical method definition: [`../../docs/method.md`](../../docs/method.md).

Then exit. Do not scaffold anything.

### Step 4 — Final summary

Regardless of path, before you exit, print three lines to the user:

1. **What you did** — one of "took the tour", "ran the hello-world iteration", "read the docs", "exited without running anything", or "resumed `<slug>`".
2. **Where state lives** — `goals/hello-loop/` on the hello path, or "no state was created" on tour and docs paths.
3. **Three concrete next commands to try**, picked from this list (most relevant first for the path the user took): `/goal:start <slug>`, `/goal:run <slug>`, `/goal:status <slug>`, `/goal:trace <slug>`, `/goal:welcome hello`, `/goal:welcome tour`.

## Outputs

The welcome flow itself writes no new artifact types. Per path:

- **Tour path** — no files written.
- **Hello-world path** — writes `goals/hello-loop/goal-state.md` (copied from [`../../examples/hello-loop/goal-state.md`](../../examples/hello-loop/goal-state.md) with the `example: true` flag and notice removed) and the empty sub-directories `observations/`, `actions/`, `reviews/`, `archive/`. The per-phase skills then write their own artifacts under `goals/hello-loop/` per the standard ownership matrix in [`../_shared/goal-state.md`](../_shared/goal-state.md).
- **Docs path** — no files written.

## Boundaries

Generic conductor constraints: [`../_shared/loop-pattern.md`](../_shared/loop-pattern.md) §"Constraints common to all Goal Loop conductors". Specifics for this skill:

- **Never** edit or resume any pre-existing goal under `goals/`. Welcome-back mode lists them and offers to hand off to `/goal:run` or `/goal:trace`; it does not drive them itself.
- **Never** scaffold `goals/hello-loop/` without the user picking the `hello` path (or confirming on the closing question of the tour). The scaffold step is gated.
- **Never** dispatch a phase agent (`observer`, `orienter`, `decider`, `actor`, `loop-reviewer`) directly. Always go through the matching per-phase skill.
- **Never** skip the goal gate or the act gate, even for the hello-world iteration. The seed goal sets `act_gate: always` for that reason.
- **Never** invent synonyms for `phase`, `gate`, `iteration`, `observation`, `orientation`, `decision`, `action`, `review`, `goal`, `acceptance criterion`, or any other locked term in [`../../docs/method.md`](../../docs/method.md). Use plain language *around* the vocabulary; do not replace it.
- **Never** keep a tour gate over 100 words. Adopters reading under time pressure must absorb without re-reading.

## References

- [`../../docs/method.md`](../../docs/method.md) — the canonical Goal Loop method, vocabulary, and state model.
- [`../../docs/getting-started.md`](../../docs/getting-started.md) — reader-facing companion to this skill.
- [`../../examples/hello-loop/goal-state.md`](../../examples/hello-loop/goal-state.md) — the seed for the hello-world path.
- [`../_shared/loop-pattern.md`](../_shared/loop-pattern.md) — shared conductor rules.
- [`../_shared/goal-state.md`](../_shared/goal-state.md) — state-file schema and ownership matrix.
- [`../../templates/goal-state-template.md`](../../templates/goal-state-template.md) — canonical shape of `goal-state.md`.
