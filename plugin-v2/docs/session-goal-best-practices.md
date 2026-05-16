---
title: Goal Loop — Session-goal best-practices
folder: plugin-v2/docs
description: How to formulate a high-quality session goal — falsifiable, bounded, single-outcome, with a clear stop condition. Pairs with the /create-goal and /set-goal commands; complements but does not replace the Goal Loop's iteration-scoped goal-state.md.
entry_point: false
---

# Session-goal best-practices

> Session goals are session-scoped intent. They keep an agentic tool aligned with what you want this sitting to produce. They are not Goal Loop iterations — see [Relationship to Goal Loop goals](#relationship-to-goal-loop-goals).

## What this is for

A **session goal** is a one-sentence contract for one working sitting with an agentic tool. It declares the outcome you want by the end of this session, the falsifiable stop condition that ends it, and a short list of anti-goals that bound the session's blast radius. It expires when the session ends or when you clear it. It does not persist iterations, gates, or audit trail — that is what the Goal Loop's `goals/<slug>/goal-state.md` is for.

A session goal exists because *implicit* session intent fails the same way implicit project intent fails (see [`goal-orientation.md`](goal-orientation.md) §"Implicit goals fail quietly"): the assistant drifts, the human cannot say "we're done", and small contradictions go unsurfaced. The cure is the same — explicit intent, falsifiable success — applied at a smaller scope. In Claude Code, the native [`/goal` command](#claude-codes-native-goal-integration) makes this enforceable by holding the assistant against the stop condition every turn. In Codex, Cursor, and Aider, the plugin's `/set-goal` writes a [session-goal file](#relationship-to-goal-loop-goals) and instructs the agent to load it as its current contract for the sitting.

## The frameworks (and what we take from each)

| Framework | What we keep for session goals | What we drop |
|---|---|---|
| **SMART** (Doran, "There's a S.M.A.R.T. way to write management's goals and objectives", 1981) | *Specific*, *Measurable*, *Time-bound* survive verbatim. A session goal must name a concrete outcome with an observable signal and a rough time budget. | *Achievable* and *Realistic* are author-checked, not observer-checked — they fail the falsifiability rubric of the Goal Loop. Drop them as gating criteria; surface them as risks. (Doran himself never grounded SMART in goal-setting theory — see the *Psyche* critique by Bri Williams, *So-called 'SMART goals' are a case of style over substance*.) |
| **OKRs** (John Doerr, *Measure What Matters*; Andy Grove origins) | *Objective + Key Result* is the right shape: a one-sentence outcome plus an observable measurable. Session goals borrow this 1:1. | OKR cadence is quarterly. Do not import KR scoring (0.0–1.0), confidence shading, or stretch grading — those are over-engineered for one sitting. |
| **Jobs To Be Done** (Christensen origins; Anthony Ulwick, *What Customers Want*; Alan Klement, "job story" format) | The *job story* — "When [situation], I want to [motivation], so I can [outcome]" — is an excellent way to phrase a session-goal Intent when the situation is non-trivial. | JTBD is product-discovery framing. Do not require it for routine sessions; allow a plain Intent sentence. |
| **INVEST** (Bill Wake, 2003) | *Small* and *Testable* apply directly. A session goal that is not small enough to finish in one sitting, or not testable by an outside observer, is not a session goal — it is a Goal Loop goal in disguise. | *Independent*, *Negotiable*, *Valuable*, *Estimable* are story-backlog concerns; session goals do not stand in a backlog. |
| **Pre-mortem** (Gary Klein, "Performing a Project Premortem", *HBR* 2007) | Run a 30-second pre-mortem when drafting Anti-goals: "imagine this session failed — what would the assistant have done that I didn't want?" Klein's mechanism (prospective hindsight) raised risk-naming accuracy by ~30% in the source study. | The full team-based pre-mortem ceremony is too heavy for a one-person session; condense to one prompt. |
| **Stop-condition framing** (Claude Code `/goal` docs; see [Claude Code's native `/goal` integration](#claude-codes-native-goal-integration)) | The goal *is* the stop condition. Phrase it so a separate evaluator can answer yes/no every turn from the transcript alone. | Don't let the goal blob include unverifiable context (mood, "thoroughness"). The evaluator sees only the transcript — anything an evaluator cannot judge is decorative. |
| **Plain falsifiability** (Goal Loop, [`goal-orientation.md`](goal-orientation.md) §"What 'falsifiable' means here") | The simplest contract: an outside observer can mark met or unmet without consulting the author. Inherited unchanged. | Nothing — this is the floor every other framework must meet. |

## The session-goal rubric

Every session goal — whether authored interactively by `/create-goal` or hand-drafted into `session-goals/<slug>.md` — must pass these seven items. They extend the Goal Loop's Goal Quality Checklist (see [`goal-orientation.md`](goal-orientation.md#goal-quality-checklist)); they do not replace it.

1. **Falsifiable success criterion.**
   What it checks — an outside reader, given only the session's outputs, can mark the goal met or unmet without asking the author.
   - pass: "`docs/prd.md` exists, has the eight required sections from the PRD template, and no section is empty."
   - fail: "The PRD is in better shape."

2. **Bounded scope.**
   What it checks — the goal applies to this session only, not to the whole project. A session-scope phrase is in the Intent.
   - pass: "By the end of this sitting, the redirect-fix PR is open and CI is green on it."
   - fail: "Improve the auth subsystem." (Project-scoped — belongs in a Goal Loop or a spec.)

3. **Single primary outcome.**
   What it checks — exactly one outcome. Compound outcomes joined by "and" split into two sessions.
   - pass: "The failing test in `tests/foo.test.ts` passes locally."
   - fail: "Fix the failing test AND add coverage for the edge cases AND update the changelog."

4. **Concrete stop condition.**
   What it checks — a single string an external evaluator (or you, or a Claude Code stop hook) can answer yes/no to from the session transcript alone.
   - pass: "I have a saved `docs/policy-v3.md`, the diff against v2 is in the chat, and I have answered Approve or Reject in the chat."
   - fail: "Until the policy is good enough."

5. **Reversibility-aware.**
   What it checks — irreversible actions (sends, deploys, publishes, deletes, money movement; see [glossary `## Irreversible action`](glossary.md#irreversible-action)) are either explicitly authorised in the Intent, or moved to a draft step.
   - pass: "Draft the customer email in `outbox/draft.md`; do not send."
   - fail: "Send the apology email to the affected users." (Irreversible inside a session contract without rollback — promote to a Goal Loop with an act gate.)

6. **Time-budget hint.**
   What it checks — a rough budget (15m, 90m, half-day) so you have a circuit-breaker if the assistant is grinding. Soft, not enforced.
   - pass: "≈ 2 hours; if not green by then, stop and re-scope."
   - fail: silent. (A goal without any budget invites runaway loops; the Claude Code `/goal` docs recommend a turn cap for the same reason.)

7. **Anti-goal list.**
   What it checks — at least one *don't*. A pre-mortem prompt: "what would the assistant do in this session that I would resent?" Lock that out.
   - pass: "Do not open GitHub issues; do not edit anything outside `docs/planning/`."
   - fail: no anti-goals. (The assistant fills the gap with plausible-looking work you did not ask for.)

A goal that fails any item is sent back to `/create-goal` before activation.

## Worked examples

Each example shows Intent → Success criterion → Stop condition → Anti-goals → Time budget → Reversibility. The same shape as [`templates/session-goal-template.md`](../templates/session-goal-template.md).

### 1. Software bugfix session

- **Intent:** Ship the redirect-fix PR for issue #482.
- **Success criterion:** PR #N is open against `main`, CI is green, and the PR description references issue #482.
- **Stop condition:** "PR #N is open with CI green and references #482, OR I have decided the fix is not feasible today and recorded why in `notes/redirect-fix.md`."
- **Anti-goals:** No changes outside `src/routing/`; no `git push --force`; no dependency upgrades.
- **Time budget:** 2 hours.
- **Reversibility:** mostly_reversible (PR is reviewable before merge).

Commentary: the OR-branch in the stop condition is critical — without it, the assistant either flounders or fakes green CI to satisfy the goal.

### 2. Content review session

- **Intent:** Approve or reject the v3 draft of the privacy policy.
- **Success criterion:** A verdict (`Approve` or `Reject`) is written to `reviews/privacy-v3.md` with at least three cited reasons, and (if Reject) a list of specific changes the author must apply.
- **Stop condition:** "`reviews/privacy-v3.md` contains a verdict line `Verdict: Approve` or `Verdict: Reject` and the three required body sections are filled."
- **Anti-goals:** Do not edit `policy/privacy-v3.md` directly. Do not contact the author. Do not file GitHub issues.
- **Time budget:** 45m.
- **Reversibility:** mostly_reversible.

### 3. Research session

- **Intent:** Compile a one-page brief on Regulation X for the leadership read-out tomorrow.
- **Success criterion:** `docs/briefs/regulation-x.md` exists, fits on one printed page, cites at least four primary sources, names three implications for our product, and flags one open question.
- **Stop condition:** "`docs/briefs/regulation-x.md` is on disk, ≤ 1 printed page, with 4+ citations, 3 named implications, and 1 open question."
- **Anti-goals:** Do not draft a position. Do not contact regulators. Do not paraphrase paywalled content beyond fair use.
- **Time budget:** 90m.
- **Reversibility:** mostly_reversible.

### 4. Operations session

- **Intent:** Triage incident-2026-05-16 — restore service or escalate within 30 minutes.
- **Success criterion:** Either the affected service's health check is green for ≥ 5 minutes, or an escalation has been sent to the on-call manager with a triage summary attached.
- **Stop condition:** "Health endpoint reports green for ≥ 5 minutes, OR escalation message is sent to `#oncall-managers` with link to `incidents/2026-05-16/triage.md`."
- **Anti-goals:** No production data deletes. No customer comms without manager sign-off. No rollback past last green deploy without a recorded rationale.
- **Time budget:** 30m.
- **Reversibility:** irreversible_actions_present (escalation, deploys) — gate stays human-in-the-loop.

Commentary: compressed-tempo session. Note the explicit escape valve — escalation counts as success — to avoid the "keep going past the budget" failure mode.

### 5. Strategy session

- **Intent:** Draft the Q3 priorities for review with the team tomorrow.
- **Success criterion:** `docs/planning/q3-priorities.md` lists 3–5 priorities; each priority names at least one risk and one stop condition the team can verify.
- **Stop condition:** "`docs/planning/q3-priorities.md` saved, 3–5 priorities listed, each with a named risk and stop condition, and I have read the file end-to-end once."
- **Anti-goals:** No issues opened. No edits outside `docs/planning/`. No owner or date assignments.
- **Time budget:** 90m.
- **Reversibility:** mostly_reversible.

(See also the worked example at [`examples/session-goal-example.md`](../examples/session-goal-example.md).)

## Common failure modes

| Failure | Smell | Fix |
|---|---|---|
| **Goal too broad** | "Improve the codebase." "Make the docs better." Stop condition cannot be evaluated from one session's transcript. | Re-scope to one artifact, one verifiable change. If you cannot, you have a Goal Loop goal, not a session goal — run `/goal:start` instead. |
| **Goal not falsifiable** | Verbs like "improve", "polish", "tighten" with no measure. The evaluator cannot answer yes/no. | Invoke `/acceptance-criteria-helper` on the success criterion. Same five-item rubric, same fix loop. |
| **Self-contradicting goal** | "Be thorough but ship in 30 minutes." "Cover every edge case but only touch one file." | Pick one. Move the loser to an anti-goal or a follow-up session. The Claude Code `/goal` evaluator will oscillate on contradictions and waste tokens. |
| **Goal-tool mismatch** | Goal requires irreversible actions (sends, deploys, deletes) but the session has no act gate. | Either authorise the action explicitly in Intent with a rollback note, or downgrade to a *draft-only* goal and route execution through a Goal Loop with `act_gate: always`. See [glossary `## Act gate`](glossary.md#act-gate). |
| **Goal drift mid-session** | The assistant proposes work that exceeds Anti-goals, or new information makes the success criterion stale. | Stop. Choose one: (a) `/set-goal --clear` and re-run `/create-goal` if intent has genuinely changed; (b) amend the Anti-goals list and continue; (c) close the session and open a Goal Loop iteration. Do not silently rewrite the goal — that is the same drift failure as ad-hoc goal redefinition in [Article I](../memory/constitution.md). |

## Claude Code's native `/goal` integration

Claude Code ships a native `/goal <condition>` command — a session-scoped, prompt-based Stop hook into a session-level shortcut (see [Claude Code Hooks reference](https://code.claude.com/docs/en/hooks); FindSkill.ai, "Claude Code /goal: Set a Finish Line, Walk Away"). Key contract points the plugin's `/set-goal` relies on:

- **Argument shape.** One free-text condition string after `/goal`. No flags. Up to ~4 000 characters per the apiyi.com walkthrough ("Introduction to Claude Code goal mode"). The native command does not parse structured fields — it takes the string verbatim and hands it to the evaluator.
- **Evaluator behaviour.** After every assistant turn, a small model (Haiku by default) reads the transcript and answers "is the condition met?". A `no` returns control to the main model with the evaluator's reason as guidance; a `yes` clears the goal. The evaluator cannot run commands — it sees only what Claude surfaced in the transcript.
- **Auto-clear.** The goal clears on success, on `/goal clear` (aliases `stop`, `off`, `reset`, `none`, `cancel`), or on Ctrl+C. It persists across `--resume` / `--continue`, but timers and token baselines reset.
- **Recommended length.** Tight conditions of 1–3 short sentences land best (FindSkill.ai). The plugin's `success_criterion` + `stop_condition` lines concatenate into one such string. Always include a turn cap inside the goal string (e.g. "or stop after 40 turns") — the `/goal` docs flag this as the standard runaway guard.
- **Hook surface.** `/goal` is *itself* a prompt-based Stop hook, blocked when `disableAllHooks` or `allowManagedHooksOnly` is set in `settings.json`. It does not interact with `SessionStart` or `UserPromptSubmit` hooks directly. If you want a session goal to survive across `claude --continue`, persist it in `session-goals/<slug>.md` and re-run `/set-goal <slug>` at the top of the next session — the native `/goal` itself is per-process.
- **Composition with `/create-goal` and `/set-goal`.** In Claude Code, `/set-goal <slug>` reads `session-goals/<slug>.md`, composes the native `/goal` string from `success_criterion` + `stop_condition` + an "or stop after N turns" cap, and invokes the native `/goal` command. `/create-goal` is the authoring affordance that produces the file; `/set-goal` is the activation affordance.

## Cross-tool considerations

The native Claude Code `/goal` has no exact peer in other agentic tools. The plugin substitutes via the lowest-common-denominator artifact — `session-goals/<slug>.md` with a small frontmatter contract — and a tool-specific instruction the activation skill emits.

| Tool | Native facility | What `/set-goal` does there | Citation |
|---|---|---|---|
| **Claude Code** | Native `/goal <condition>` | Composes the condition string from `session-goals/<slug>.md` and invokes the native `/goal`. The session-goal file is the source of truth; the native goal is the live enforcement. | [Claude Code Hooks](https://code.claude.com/docs/en/hooks); FindSkill.ai, "Claude Code /goal: Set a Finish Line, Walk Away". |
| **Codex (OpenAI)** | No native turn-evaluator. `AGENTS.md` is project-level system-prompt context that loads every session (OpenAI Developers, "Custom instructions with AGENTS.md"). | Writes `session-goals/<slug>.md`, then emits a one-line instruction the user pastes into the Codex prompt: *"Your active session goal is defined in `session-goals/<slug>.md`. Hold to its success criterion and anti-goals until stop condition is met or I clear the goal."* The agent treats the file as transient, session-scoped context — distinct from durable `AGENTS.md` guidance. | OpenAI Developers, "Custom instructions with AGENTS.md", https://developers.openai.com/codex/guides/agents-md |
| **Cursor** | `.cursor/rules/*.mdc` with frontmatter (`description`, `globs`, `alwaysApply`). User rules are global; project rules version with the repo (Cursor Docs, "Rules"). | The plugin does *not* write an `alwaysApply: true` `.mdc` — that would leak the session goal into every future session and burn tokens (a 500-word always-apply rule costs ≈ 700 tokens per turn — Vibecodingacademy.ai, "Cursor Rules: Complete .mdc Guide"). Instead, `/set-goal` opens `session-goals/<slug>.md` and prompts the user to paste a one-line activation prompt into the Cursor chat. The file is the contract; the chat message is the instruction. | [Cursor Docs — Rules](https://cursor.com/docs/rules); Vibecodingacademy.ai, "Cursor Rules: Complete .mdc Guide & 15 Templates (2026)". |
| **Aider** | `.aider.conf.yml` config; `.aider.chat.history.md` chat-history transcript (Aider Docs, "YAML config file"). No goal facility; conventions file at `CONVENTIONS.md` is project-scoped. | Same pattern as Codex — write `session-goals/<slug>.md`, then emit an `/ask` or in-chat instruction directing Aider to treat the file as the session contract. | [Aider Docs — YAML config](https://aider.chat/docs/config/aider_conf.html). |
| **GitHub Copilot Chat** | `.github/copilot-instructions.md` is repository-wide and always-applied (GitHub Docs, "Adding repository custom instructions for GitHub Copilot"). Path-specific `.instructions.md` files exist but are also durable. | Treat as Codex/Aider: do not edit `copilot-instructions.md` for a session goal (it is persistent context). Write `session-goals/<slug>.md` and paste a one-line activation into the chat. | [GitHub Docs — Adding repository custom instructions](https://docs.github.com/copilot/customizing-copilot/adding-custom-instructions-for-github-copilot). |

The lowest-common-denominator contract: **a Markdown file at `session-goals/<slug>.md` with `intent`, `success_criterion`, `stop_condition`, `anti_goals`, `time_budget`, `reversibility`, `status`, `tool` frontmatter, plus a body that any agent can read aloud**. Every tool's activation differs; the file shape does not.

## Relationship to Goal Loop goals

Session goals and Goal Loop goals share the falsifiability rubric but solve different problems. They can be used alone, or composed.

| Dimension | Session goal | Goal Loop goal |
|---|---|---|
| Scope | One session / sitting | One outcome over N iterations |
| Lifetime | Session-bounded (minutes to a day) | Iteration-bounded (hours to weeks) |
| State file | `session-goals/<slug>.md` (flat) | `goals/<slug>/goal-state.md` (folder with history, observations, decisions, actions, reviews) |
| Phases | None — one continuous session | Observe → Orient → Decide → Act → Review |
| Gates | Stop condition only | Goal gate + act gate + opt-in others ([Article III](../memory/constitution.md)) |
| Amendment | Re-run `/create-goal`, or close + reopen | Structured amendment via `/goal:amend` |
| Audit trail | Native chat transcript + the file | Full per-phase artifacts under `goals/<slug>/` |
| Authoring skill | `create-goal` | `set-goal` |
| Activation skill | `activate-goal` (writes `activated_at`, invokes native `/goal` in Claude Code) | `goal-orchestrator` (drives phases) |

### When to use which

- **Session goal alone** — single-session work with a clear artifact-shaped outcome (bugfix PR, content review, one-page brief, incident triage, strategy draft). No need for iterations or per-phase audit.
- **Goal Loop alone** — multi-iteration work where Observe/Orient cycles are valuable (daily brief, release readiness, recurring monitoring, multi-day delivery with gates).
- **Both, composed** — a long-running Goal Loop where today's sitting is one iteration. Set a session goal that scopes "today's Observe + Orient + Decide for goal `<slug>`", referencing the Goal Loop slug in `intent`. The session goal expires when today ends; the Goal Loop continues.

### Naming and path disambiguation

- Goal Loop state: **`goals/<slug>/goal-state.md`** — folder, multi-file, persistent.
- Session goal state: **`session-goals/<slug>.md`** — flat, single-file, ephemeral. Established by [`templates/session-goal-template.md`](../templates/session-goal-template.md) and [`examples/session-goal-example.md`](../examples/session-goal-example.md). Use this rather than `SESSION-GOAL.md` at the repo root (which collides with one-at-a-time goals and is hard to git-ignore selectively) or `goals/<slug>/session-goal.md` (which conflates the two state models). The two folders sit side-by-side under the project root with no name collision.

Slugs are not shared. A session goal with slug `q3-priorities-draft` does not implicitly link to a Goal Loop goal `q3-priorities`. If you want composition, name the linkage in the session goal's Intent body, not by slug overlap.

## Open questions

Routed to the implementer of `/create-goal` and `/set-goal`:

1. **Turn-cap default.** The Claude Code `/goal` docs recommend a turn cap inside the goal string. What number does `/set-goal` default to when the user has not specified one? Suggested: 40 turns, configurable per goal via a `turn_cap:` frontmatter field. Confirm before shipping.
2. **`activate-goal` vs. `/set-goal` naming.** The template references an `activate-goal` skill; the conversation specifies `/set-goal` as the command. Align on one name across the skill file, the command file, and the template's body prose before merge.
3. **Single-active-session-goal contract.** Claude Code's native `/goal` supports one active goal per session. Should `/set-goal <new-slug>` refuse when another session goal is active, or auto-clear the previous one? Suggested: refuse with a one-line diff and require explicit `--replace` to swap.
4. **Cursor and Codex activation prompt.** The exact one-line instruction `/set-goal` emits for non-Claude tools is unspecified. Worth a short A/B before locking — candidates in the Cross-tool table above.
5. **Promotion to Goal Loop.** When a session goal repeatedly misses its stop condition across sessions, the plugin should offer to promote it to a Goal Loop goal. Define the trigger (count? user opt-in?) and the path that copies `intent` + `success_criterion` into a fresh `goals/<slug>/goal-state.md` via `set-goal`.
6. **Memory hygiene.** The Codex AGENTS.md research warns LLM-generated context files can degrade success rates in 5/8 settings (Augment Code, "How to Build Your AGENTS.md (2026)"). `/create-goal` is interactive, so the file is human-authored — but the auto-emitted activation prompt for Cursor/Codex should still be reviewable before paste. Confirm `/set-goal` shows the prompt before sending.

## References

Cited inline above. Consolidated:

- George T. Doran, "There's a S.M.A.R.T. way to write management's goals and objectives", *Management Review*, 1981. https://www.scirp.org/reference/referencespapers?referenceid=2982408
- Bri Williams, "So-called 'SMART goals' are a case of style over substance", *Psyche*. https://psyche.co/ideas/so-called-smart-goals-are-a-case-of-style-over-substance
- John Doerr, *Measure What Matters*. (Origin of OKR practice; Andy Grove origins at Intel.)
- Anthony Ulwick, *What Customers Want*. (Outcome-Driven Innovation; JTBD lineage.)
- Alan Klement, job-story format ("When [situation] I want to [motivation] so I can [outcome]"). Discussion at https://jtbd.info/.
- Bill Wake, "INVEST in Good Stories, and SMART Tasks", XP123, 2003. https://xp123.com/articles/invest-in-good-stories-and-smart-tasks/ — see also [Wikipedia: INVEST (mnemonic)](https://en.wikipedia.org/wiki/INVEST_(mnemonic)).
- Gary Klein, "Performing a Project Premortem", *Harvard Business Review*, 2007. https://hbr.org/2007/09/performing-a-project-premortem — author page: https://www.gary-klein.com/premortem.
- Anthropic, Claude Code Hooks reference. https://code.claude.com/docs/en/hooks
- FindSkill.ai, "Claude Code /goal: Set a Finish Line, Walk Away". https://findskill.ai/blog/claude-code-goal-command/
- Apiyi.com, "Introduction to Claude Code goal mode — 6 key points". https://help.apiyi.com/en/claude-code-goal-mode-keep-working-until-done-guide-en.html
- Jessy T., "Claude Code Stops Pausing Every Turn: /goal, /loop, /batch, /background", DEV Community. https://dev.to/jessyt/claude-code-stops-pausing-every-turn-goal-loop-batch-background-24nb
- OpenAI Developers, "Custom instructions with AGENTS.md". https://developers.openai.com/codex/guides/agents-md
- Augment Code, "How to Build Your AGENTS.md (2026)". https://www.augmentcode.com/guides/how-to-build-agents-md
- Cursor Docs, "Rules". https://cursor.com/docs/rules
- Vibecodingacademy.ai, "Cursor Rules: Complete .mdc Guide & 15 Templates (2026)". https://www.vibecodingacademy.ai/blog/cursor-rules-complete-guide
- Aider Docs, "YAML config file". https://aider.chat/docs/config/aider_conf.html
- GitHub Docs, "Adding repository custom instructions for GitHub Copilot". https://docs.github.com/copilot/customizing-copilot/adding-custom-instructions-for-github-copilot
- Cross-references inside this plugin: [`goal-orientation.md`](goal-orientation.md), [`glossary.md`](glossary.md), [`method.md`](method.md), [`skills/set-goal/SKILL.md`](../skills/set-goal/SKILL.md), [`skills/acceptance-criteria-helper/SKILL.md`](../skills/acceptance-criteria-helper/SKILL.md), [`templates/session-goal-template.md`](../templates/session-goal-template.md), [`examples/session-goal-example.md`](../examples/session-goal-example.md), [`memory/constitution.md`](../memory/constitution.md).
