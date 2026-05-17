---
title: Goal Loop — Death-spiral diagnostic catalogue
folder: plugin-v2/docs
description: The three canonical death-spiral shapes the hard-stop caps prevent, with diagnostic patterns and intervention recipes. Pairs with the hard-stop caps in method.md and the orchestrator's gate evaluation.
entry_point: false
---

# Goal Loop — Death-spiral diagnostic catalogue

> Companion to [`method.md`](method.md) §"Hard-stop gates" (the caps), [`agents/goal-orchestrator.md`](../agents/goal-orchestrator.md) §"Hard-stop gate evaluation" (the runtime), and [`research-goal-oriented-ai.md`](research-goal-oriented-ai.md) §H-3 (the literature). This doc names the three failure modes a Goal Loop can fall into without bounded caps, gives diagnostic signatures the human can spot in `goal-state.md`, and lists concrete intervention recipes to run **before** a cap fires at 100%. The point is not to celebrate the cap when it triggers — it is to read the loop's body language early enough that the cap never has to fire.

Death spirals are the three failure modes a Goal Loop can fall into without bounded caps. Each has a distinct signature visible in `goal-state.md` `## History`, `## Health`, and the artifact tree; each maps 1:1 to one of the three caps; each has a recipe for early intervention. Recognising the shape is the operator's main job once a loop has been running for more than a few iterations.

## The three shapes

### Time spiral — the loop runs without converging

- **What it looks like.**
  - `## History` shows ≥ 5 iterations with no acceptance-criterion verdict moving from `unmet` → `met`.
  - The same Open Question recurs across three or more orientation files.
  - `loop-reviewer` keeps returning `outcome: continue` with a fresh "next observation focus" that mirrors a focus from two iterations back.
  - The user starts re-reading earlier iterations to re-orient before each session — Czerwinski-style re-entry cost (see [`research-goal-oriented-ai.md`](research-goal-oriented-ai.md) §1).
  - `## Health` shows `Iteration count` climbing while `Failed acts` and `Consecutive rejects` stay at zero — the loop is *busy*, not *broken*.

- **What it usually means.** The acceptance criteria are not falsifiable enough to ever read `met`. The goal may be aspirational ("understand our customers better") rather than verifiable ("complete five customer interviews and extract three recurring themes"). Alternatively the observe-source set is too broad — every iteration scans too much and synthesises too thinly.

- **The cap that prevents it.** [`max_iterations`](method.md#hard-stop-gates) — default `25`. The orchestrator raises `approaching-cap` at 80% (iteration 20) and `at-cap` at 100% (iteration 25); the loop stops dispatching the next phase at 100%. Recurring goals can raise this; one-shot goals rarely need more than 5.

- **Intervention recipes (run before 80%).**
  - Run `/goal:amend <slug>` to tighten the acceptance criteria — replace fuzzy verbs ("understand", "improve") with falsifiable surfaces ("recorded in", "produced", "verified by"). The [`acceptance-criteria-helper`](../skills/acceptance-criteria-helper/SKILL.md) skill walks this.
  - Narrow the observe-sources to the two or three with the highest signal-to-noise. A spiralling Time loop with eight sources almost always over-scans; drop the long-tail sources for one iteration and see if orientation sharpens.
  - Split the goal into smaller, sequentially closable goals — if the intent is genuinely multi-outcome, the goal is the wrong shape (per [`anti-patterns.md`](anti-patterns.md) discipline on single-intent goals).
  - If the criteria are correct and the loop is still spiralling, the honest move is `/goal:close <slug> close-abandon` with a rationale that captures what was learned. Article X (Closure Honesty) treats abandonment as a valid closure.

### Decision spiral — the decider keeps proposing acts the human keeps rejecting

- **What it looks like.**
  - Three or more consecutive `decisions/<iso>.md` files where the decider's top-ranked option was rejected at the act gate.
  - The rejection rationale is the same across rejections ("scope creep", "not what I asked for", "wrong target system") — the decider is not learning from the previous rejection.
  - `orientation.md` Open Questions count rises across iterations but no Open Question gets resolved into a constraint.
  - `Recommendation` blocks in `decisions.md` start arriving empty or marked "no confident option available" — the decider has stopped sharpening.

- **What it usually means.** Almost always a goal that has been scoped wrong, not a tactical decider failure. The decider is honestly proposing options the goal contract justifies; the human is honestly rejecting them because the *real* constraint lives outside the contract. The spiral is the signal that the goal needs amendment, not that the decider needs prompting differently.

- **The cap that prevents it.** [`max_consecutive_rejects`](method.md#hard-stop-gates) — default `3`. Resets when any decision is approved. The orchestrator surfaces `approaching-cap` after 2 rejects (66%; below the 80% threshold for this cap because the absolute number is so small) and `at-cap` after 3.

- **Intervention recipes (run before the third reject).**
  - Invoke [`risk-scout`](../agents/risk-scout.md) before the next Decide phase. Risk-scout's job is to surface unstated risks the orientation missed; a spiralling Decision loop usually has one such risk sitting unstated in the user's head.
  - Revisit the goal definition. Run `/goal:amend <slug>` and walk the human through "what is the real constraint here?" — Klein's pre-mortem prompt (see [`research-goal-oriented-ai.md`](research-goal-oriented-ai.md) §1) is the operative move: "name one piece of evidence that, if absent, would force you to mark this criterion unmet".
  - Only after the goal is amended should the cap itself be raised. Raising the cap on an un-amended goal turns a Decision spiral into a Time spiral.
  - If amendment surfaces a constraint the loop genuinely cannot satisfy (out-of-scope tool, missing authority, unavailable signal), `/goal:close <slug> close-abandon` with rationale is the correct close.

### Act spiral — actors keep returning `status: failed`

- **What it looks like.**
  - Lifetime `Failed acts` counter climbs past 3 with no `Done` between failures.
  - The same action shape (same tool, same target) appears across the failures — the actor is retrying a structurally broken action, not encountering bad luck.
  - The action-log `## What changed` blocks are empty or list rollback-only entries — every act has been undone.
  - The orienter's claims that motivated the failing acts may not cite observations (Article IV — Evidence-Based Orientation, violated upstream).

- **What it usually means.** The problem is rarely in the actor. The actor is faithfully executing a decision built on a faulty orientation, or built on a sound orientation but the wrong shape of action. An Act spiral is almost always a defect that lives one or two phases upstream.

- **The cap that prevents it.** [`max_failed_acts`](method.md#hard-stop-gates) — default `5`, counted across the goal's lifetime (not reset per iteration). Surfaces `approaching-cap` at 4 failed acts (80%) and `at-cap` at 5.

- **Intervention recipes (run before the fourth failure).**
  - Review the action spec quality against the next iteration's criteria. Run [`acceptance-criteria-helper`](../skills/acceptance-criteria-helper/SKILL.md) over the most recent failed action's criteria and see whether the criteria themselves are observably checkable. If they are not, the action is shaped wrong.
  - Audit the orienter's claims that fed the failing decision. Every claim in `orientation.md` is supposed to cite an observation by file and signal index (Article IV); a spiralling Act loop often has uncited claims that the decider treated as ground truth.
  - Consider that the action shape is wrong, not the action target. If three "edit file X" actions failed, the answer may not be a fourth edit but a different tool entirely (write, append, regenerate) or a different target (an upstream config, not the artifact).
  - If the orientation and decision look correct and the action keeps failing, the system being acted on may be the wrong system. `/goal:amend <slug>` to narrow scope, or `/goal:close <slug> close-abandon` if the target is genuinely unreachable.

## Spotting a spiral early

Before the 80% gate fires, the loop usually telegraphs the shape. Treat any of these signals as a "look at the spiral catalogue now" prompt rather than a "we'll address it next iteration" deferral:

- Two consecutive `partial` action verdicts on the same criterion — Time spiral starting.
- The same orientation contradiction surviving across iterations without being resolved or escalated — Time spiral with Decision-spiral risk.
- Decision-set `Recommendation` block consistently empty across two consecutive Decide phases — Decision spiral; decider has run out of options inside the current goal frame.
- User pasting the same act-gate exclusion ("don't touch X again") three times in a row — Decision spiral; the human is enforcing a constraint that should be in the goal contract.
- The orienter producing one-line entries instead of synthesised paragraphs — observer signal has dried up; Time spiral on the way unless observe sources are revisited.

## What hitting 100% means

The orchestrator stops the loop. At `at-cap` it does **not** dispatch the next phase, regardless of the human's preference. This is a constitutional gate, not a stylistic preference — [Article VI Loop Discipline](../memory/constitution.md) forbids the orchestrator from iterating past a declared cap without a recorded amendment.

The only two legal escapes are:

- **`/goal:amend <slug>`** — raises the cap (with a `## History` row recording why the amendment was necessary). The amendment is the audit trail that closes the loop on the spiral honestly: the human has named the spiral, accepted that the next N iterations have a real budget, and signed for it.
- **`/goal:close <slug> close-abandon`** — closes the goal with rationale (positional outcome syntax per [`commands/goal/close.md`](../commands/goal/close.md) — no `--abandon` flag). The rationale becomes part of the audit trail; the goal-state file rolls to `status: cancelled`; a `lessons.md` captures what the spiral taught.

Bypassing the gate without amendment or close is impossible by construction — the orchestrator does not have a "force-continue" code path. This is the design ([ADR-0008](https://github.com/Luis85/agentic-workflow/issues) — see plugin maintenance log) and it is the point: an unforced loop is an audited loop.

## See also

- [`method.md`](method.md) §"Hard-stop gates" — the canonical cap definitions and threshold behaviour.
- [`agents/goal-orchestrator.md`](../agents/goal-orchestrator.md) §"Hard-stop gate evaluation" — the orchestrator's gate-evaluation procedure.
- [`templates/goal-state-template.md`](../templates/goal-state-template.md) §Health — the `## Health` block that surfaces the counters.
- [`templates/health-template.md`](../templates/health-template.md) — the separate per-goal `health.md` rolling snapshot.
- [`research-goal-oriented-ai.md`](research-goal-oriented-ai.md) §H-3 — the literature grounding for runaway-loop gates.
- [`anti-patterns.md`](anti-patterns.md) — drift catalogue; spirals are run-time failures, anti-patterns are author-time failures.
- [`troubleshooting.md`](troubleshooting.md) — problem → cause → fix for blockers that have not yet shaped into a spiral.
