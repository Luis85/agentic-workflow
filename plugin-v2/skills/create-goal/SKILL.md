---
name: create-goal
description: Interactive interview that produces a high-quality session-goal file. Walks the user through intent, primary success criterion, stop condition, anti-goals, time budget, and reversibility flag. Use when the user says "create a session goal", "/create-goal", "kick off this session", "set up a working session". Distinct from set-goal (the Goal Loop intake skill) which produces an iteration-scoped goal-state.md.
argument-hint: [slug or one-line intent]
---

# Create Goal

Run a focused interview that produces a well-formed **session goal** at `session-goals/<slug>.md`. A session goal is a session-scoped intent — it keeps the assistant aligned on what the user wants the *current sitting* to produce. Distinct from the Goal Loop intake skill [`set-goal`](../set-goal/SKILL.md), which produces an iteration-scoped `goals/<slug>/goal-state.md` with phases, gates, and history. This skill writes only `session-goals/<slug>.md`; activation belongs to [`activate-goal`](../activate-goal/SKILL.md).

## Read first

- [`../../templates/session-goal-template.md`](../../templates/session-goal-template.md) — the file shape you produce.
- [`../../examples/session-goal-example.md`](../../examples/session-goal-example.md) — a worked example.
- [`../../docs/goal-orientation.md`](../../docs/goal-orientation.md) — the Goal Quality Checklist and what "falsifiable" means. The same rubric applies here.
- [`../set-goal/SKILL.md`](../set-goal/SKILL.md) §"Step 3 — Clarity gate" — the falsifiability check pattern this skill mirrors. Do not modify the `set-goal` skill; it owns the Goal Loop intake path.
- [`../_shared/loop-pattern.md`](../_shared/loop-pattern.md) — generic conductor rules (gating, escalation, scope discipline) you follow.

## What you do, step by step

### Step 1 — Detect prior session goal

Run `ls session-goals/ 2>/dev/null`. If `$ARGUMENTS` is a kebab-case slug and `session-goals/<slug>.md` exists, gate with `AskUserQuestion`:

- `Edit existing` (Recommended) — read the file and jump into Round A with each field pre-filled as the carried-forward default.
- `Replace existing` — archive the prior file to `session-goals/archive/<slug>-<iso-timestamp>.md` (use `Bash` `mkdir -p session-goals/archive && mv ...`) before continuing.
- `Cancel` — exit cleanly with the path to the existing file.

If the prior file's `status: active`, prepend a one-line caution: "This goal is currently active. Editing it will not deactivate it; run `/set-goal --clear` first if that is what you want."

### Step 2 — Derive slug

Resolve `slug` from `$ARGUMENTS`:

- If `$ARGUMENTS` already looks like a kebab-case slug (≤ 6 words, all lowercase, hyphens), use it.
- If `$ARGUMENTS` is free-text or empty, propose a kebab-case slug (≤ 6 words, outcome-named not solution-named — push back on "build-feature-x", propose "see-readiness-signal-area-y") and confirm with one `AskUserQuestion`: `Use <proposed-slug>` (Recommended) / `Choose a different slug` (free-text in "Other").

Reject any slug that collides with `goals/<slug>/` (a Goal Loop iteration goal). Surface the collision and ask the user to pick a different slug — these are different surfaces and must not share a name.

### Step 3 — Round A interview (single `AskUserQuestion` batch)

Ask all three together in one `AskUserQuestion` call. Carry the answers forward into Round B as confirmed context.

1. **Primary intent** — "What outcome do you want the *current sitting* to produce, in one sentence?" Push back on tool-flavoured framings ("set up dashboard X") — restate as outcome ("see today's readiness signal for area Y"). Plain language; no jargon.
2. **Success criterion** — "How will an outside reader verify this sitting was successful?" One falsifiable, observable condition. Mirrors the Goal Loop falsifiability rubric.
3. **Stop condition** — "What concrete trigger ends this session?" In Claude Code this string is quoted verbatim into the native `/goal` command, so it must be a complete observer-checkable statement. "Until I'm done" is not a stop condition.

### Step 4 — Round B interview (single `AskUserQuestion` batch)

1. **Anti-goals** — "What must the assistant NOT do in this session, even if asked or tempted?" Multi-select-style; free-text in "Other". Empty list is allowed and is itself a deliberate signal — confirm it back to the user as "no scope restriction".
2. **Time budget** (optional) — "Rough estimate, not a hard limit. `30m`, `2h`, `half-day`, `until I leave for lunch`, or `null`."
3. **Reversibility** — multi-choice: `mostly_reversible` (Recommended for drafts and local edits) / `mixed` (local + some external-but-undoable) / `irreversible_actions_present` (deploy, public post, money movement, force-push, customer email). If the user picks `irreversible_actions_present`, surface a one-line note: "Activation will raise a stronger warning. Each irreversible action should still be confirmed at the moment of execution."

### Step 5 — Clarity gate

Apply the falsifiability rubric (same pattern as `set-goal` Step 3) to **both** the `success_criterion` and the `stop_condition`. Useful heuristics:

- Contains a measurable threshold, count, observable state, or named verification source.
- Avoids vague intensifiers ("better", "smoother", "more aligned") without a defined measure.
- An outside reader, given the criterion alone, can mark it met or unmet without consulting the author.

For each failing field, loop with one `AskUserQuestion`:

- Show the field verbatim.
- Explain in one line why it is not falsifiable (e.g., "no observer-visible signal", "vague verb").
- Offer one or two reframed candidates as multi-choice options, plus free-text in "Other".

If a field **fails twice**, invoke the [`acceptance-criteria-helper`](../acceptance-criteria-helper/SKILL.md) skill on it. Carry the helper's result back into the gate; do not skip the gate.

### Step 6 — Draft and sign-off

Read [`../../templates/session-goal-template.md`](../../templates/session-goal-template.md). Produce `session-goals/<slug>.md` with the frontmatter populated:

- `slug`, `intent`, `success_criterion`, `stop_condition`, `anti_goals` (list), `time_budget`, `reversibility`, `status: draft`, `created_at` (now, UTC ISO-8601), `activated_at: null`, `tool` (detect — `claude-code` if running in Claude Code, otherwise ask or default to `other`).
- Body sections in canonical order: `## Intent`, `## Success criterion`, `## Stop condition`, `## Anti-goals` (list), `## Time budget`, `## Reversibility note`, `## Activation notes` (empty — owned by `activate-goal`).

Create the parent directory `session-goals/` if it does not exist (`Bash` `mkdir -p session-goals`).

**Body-length cap (3500 chars).** Per [`../_shared/goal-state.md`](../_shared/goal-state.md) §"Body-length cap", the body of `session-goals/<slug>.md` (everything after the closing `---` of the frontmatter) must not exceed 3500 characters. After writing, count with `awk 'NR==1 && $0=="---" {in_fm=1; next} in_fm && $0=="---" {in_fm=0; body=1; next} body {n+=length+1} END{print n+0}' session-goals/<slug>.md`. If over, loop back to the relevant Round and trim — a session goal that needs more than 3500 characters is usually doing too much for one sitting; consider `/goal:start` instead. The `scripts/check-goal-length.sh` gate enforces the same cap at verify time.

Surface a one-screen summary of the drafted file via `AskUserQuestion`:

- `Save without activating` (Recommended for first runs) — write the file, exit with the path and the recommended next command `/set-goal <slug>`.
- `Save and activate now` — write the file, then dispatch [`activate-goal`](../activate-goal/SKILL.md) (or hand control to the parent `/set-goal` command). Confirm with the user that they want activation in the current session.
- `Edit before saving` — free-text in "Other"; loop back to the relevant Round.
- `Discard` — exit without writing.

### Step 7 — Final summary

Print three lines:

1. **File path** — `session-goals/<slug>.md`.
2. **Status** — `draft` (saved-not-activated) or `active` (saved-and-activated via the handoff).
3. **Next recommended command** — `/set-goal <slug>` to activate (skip if already activated), `/create-goal <slug>` to amend, or `/goal:start <slug>` to graduate into a full Goal Loop iteration if the session reveals the work is bigger than one sitting.

## Outputs

One file:

- `session-goals/<slug>.md` — created from [`../../templates/session-goal-template.md`](../../templates/session-goal-template.md). Frontmatter and body sections through `## Reversibility note` are owned by this skill. The `## Activation notes` section is owned by [`activate-goal`](../activate-goal/SKILL.md) and is left empty here.

Optional side effect: when the user picks `Save and activate now`, this skill hands off to [`activate-goal`](../activate-goal/SKILL.md); the activation skill writes the tool-adapter artifact (native `/goal`, `SESSION-GOAL.md`, or `.cursor/rules/session-goal.mdc`).

## Boundaries

Generic conductor constraints: [`../_shared/loop-pattern.md`](../_shared/loop-pattern.md) §"Constraints common to all Goal Loop conductors". Specifics for this skill:

- **Never** write the `## Activation notes` section. That is `activate-goal`'s territory.
- **Never** modify any file under `goals/<slug>/`. Session goals live under `session-goals/` — a separate surface, by design.
- **Never** accept a non-falsifiable success criterion or stop condition. Loop on it; on a second failure, consult [`acceptance-criteria-helper`](../acceptance-criteria-helper/SKILL.md).
- **Never** silently overwrite an existing `session-goals/<slug>.md`. Step 1 is the gate.
- **Never** invent anti-goals the user did not name. Ask; do not infer. An empty list is valid.
- **Never** assume a tool. Detect or ask for `tool:` (`claude-code` / `codex` / `cursor` / `other`).
- **Never** activate the goal here. Hand off to [`activate-goal`](../activate-goal/SKILL.md) when the user picks `Save and activate now`.

## References

- [`../../templates/session-goal-template.md`](../../templates/session-goal-template.md) — the file shape.
- [`../../examples/session-goal-example.md`](../../examples/session-goal-example.md) — a worked example.
- [`../../docs/goal-orientation.md`](../../docs/goal-orientation.md) — falsifiability rubric and Goal Quality Checklist.
- [`../activate-goal/SKILL.md`](../activate-goal/SKILL.md) — what happens when the user picks `Save and activate now`.
- [`../set-goal/SKILL.md`](../set-goal/SKILL.md) — the Goal Loop intake skill (separate surface; do not confuse).
- [`../_shared/loop-pattern.md`](../_shared/loop-pattern.md) — shared conductor rules.
