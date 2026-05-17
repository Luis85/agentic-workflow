# 07 — Workflow Risks: the manual paste-loop

Critic review of the planned user-facing flow for the rule-engine POC. The
engine, loader, and HTML reporter exist; this critique is about the seam
between them and the human. Earlier critic round (`research/05-risks-critique.md`)
covered schema-miss laundering, expert-systems-winter dynamics, and false
confidence from formal audit trails. This document extends the analysis to
the `plan -> paste -> extract -> save -> report` workflow specifically.

## 1. Friction in the human-in-the-loop step

Step 3 ("paste the prompt into an AI tool, get back JSON") looks like one
sentence and is actually four chores: open tool, paste, wait, copy-clean-save.
At realistic repo scale (10 feature folders × weekly cadence) this is 40
context-switches per month per user. Predictable consequences:

- **Copy/paste fatigue.** Users will batch — running `plan` once, pasting
  the easiest targets, deferring the long ones. The long ones are where the
  signal lives. The verdict surface area silently biases toward small folders.
- **LLM not following schema.** Even with the schema in the prompt, model
  outputs will drift: extra commentary before the JSON, markdown fences,
  trailing prose, `null` vs missing fields, occasional invented flag names.
  The POC has no validator at the paste boundary, so step 4 ("save the JSON
  to `extractions/<target-id>.json`") becomes the validator — silently.
- **Manual JSON editing.** When the LLM gets one field wrong, users will fix
  it by hand in the JSON. That is the worst failure: it looks like extraction
  output, it has no provenance, and it cannot be replayed. The audit trail
  now contains forged evidence and nothing on the surface says so.
- **Context-window cliff.** Step 2 "bundles file contents" — for a feature
  folder with `idea.md` + `research.md` + `design.md` + `spec.md` + `tasks.md`
  this is easily 30-50k tokens. Free Claude.ai / ChatGPT will truncate
  silently or refuse. Users will respond by deleting "the boring files"
  before pasting. The rules will then fire on a partial view of the world
  and emit a confident verdict.

## 2. Failure modes unique to manual extraction

- **Schema drift between prompt and rules.** Step 2 writes the prompt from
  today's `flag-schema.yaml`; the user saves extraction Tuesday; the rules
  change Wednesday; `npm run report` runs Thursday against a schema the
  extraction never saw. There is no `schemaHash` carried on the saved JSON,
  so the engine cannot detect this and will simply fail flags with "missing"
  or — worse — score them as present-but-default.
- **LLM hallucinating flag values.** The model will helpfully output
  `ears_coverage: 0.85` because the prompt asked for a number and 0.85 sounds
  reasonable. The deterministic layer launders the hallucination into a
  cited, hashed, replayable verdict. This is exactly the §2-bullet-1 failure
  from research/05, but now with a paste-shaped trigger.
- **Re-running `plan` after extraction.** Step 2 writes
  `prompts/<target-id>.md`. If `plan` also touches `extractions/` or if a
  user re-runs `plan` thinking it is idempotent and it clobbers their saved
  JSON, hours of paste-work vanish. The POC must (a) never write under
  `extractions/`, (b) refuse to overwrite a prompt whose content hash
  differs without `--force`, (c) warn when an extraction's source-content
  hash no longer matches the current target files.
- **Stale extractions.** Content evolves; extractions do not. After a
  `tasks.md` edit, the saved JSON is a verdict on the prior state of the
  world. Without a content-hash check, the HTML report will display a
  confident verdict on stale evidence. This is the silent-failure mode that
  kills the "audit trail = trust" claim.

## 3. Trust calibration

The HTML report is the artifact users will internalise. The first 5-10
runs, they will read the audit trail; by run 20 they will read only the
verdict tile at the top. That transition is the actual product moment, and
the failure mode is brutal: a stale or hallucinated extraction produces a
green `ready-to-progress` badge that no one looks behind. The constitution
(Article IV) demands two-layer validation; this workflow has one layer (the
deterministic rule eval) and a pretend second layer (the unread trail).

Mitigation the POC should adopt before any user touches it: the verdict
tile must surface the staleness signal (extraction age, source-content hash
mismatch, schema hash mismatch) at the same visual weight as the verdict
itself. If the trail is the trust mechanism, the trail's freshness must
appear above the fold.

## 4. Adoption risks: temporary expedient vs permanent fixture

The paste step is currently framed as expedient. It will become permanent
unless something forces automation. Forcing functions:

- More than one human in the loop (paste does not scale past 1 user).
- Cadence faster than weekly (paste does not survive daily).
- A second consumer of extractions (CI gate, dashboard).

When automation arrives — Claude API, structured-output mode — the design
changes shape: schema validation moves into the call site, retries become
the norm, cost becomes a budget line, and the "user edits the JSON" escape
hatch disappears. **The POC should be designed as if that day is six weeks
away**, not as if paste is the destination. Concretely: treat
`extractions/<target-id>.json` as a black-box artifact with a provenance
envelope (source hash, schema hash, model id, timestamp, "produced by:
manual-paste | api-call"), so the API-call replacement is a producer swap
not a schema migration.

## 5. Three riskiest assumptions — RAT designs

**RAT-A — The paste loop is tolerable for one user, one week.**
*Assumption:* A single user will complete the full `plan -> paste -> save -> report`
loop for 5 targets without giving up or batching.
*Falsification:* Instrument the POC to log prompt-generation timestamps and
extraction-save timestamps. **Refuted if median elapsed time per target
>10 min, or if >1 of 5 targets is skipped, or if any extraction is
hand-edited after save (detectable by re-hashing).** Cheapest test. Run it
on the POC author first; if *they* batch, no one else will tolerate it.

**RAT-B — LLM output conforms to the schema without hand-fixing.**
*Assumption:* >80% of paste-back JSON validates against `flag-schema.yaml`
on first try across Claude.ai, ChatGPT, and Claude Code.
*Falsification:* 10 targets × 3 tools = 30 paste cycles. **Refuted if <24
of 30 validate first-try, or if any tool consistently emits markdown fences
or prose preamble.** This determines whether step 4 needs a validator
(it does) and whether the prompt template needs per-tool variants (likely).

**RAT-C — Users notice when an extraction goes stale.**
*Assumption:* Without explicit warnings, users will spot that a report is
based on stale evidence within 1 working day of the underlying content
changing.
*Falsification:* Give 3 users a fresh report. 24 hours later, edit one
source file under the target. Ask them to re-run `report` (not `plan`).
**Refuted if any of 3 fails to notice the staleness before accepting the
verdict.** This is the trust-calibration test. If refuted, the staleness
signal must be a hard block (refuse to render), not a soft warning.

## 6. What the POC should deliberately NOT do

- **Do not silently discard non-conforming LLM output.** If the saved JSON
  fails schema validation, fail loud with the offending field — never coerce,
  never default. Silent coercion is the schema-miss laundering pipe.
- **Do not auto-open the browser on `npm run report` when the extraction is
  stale or schema-mismatched.** Render a refusal page; force the user to
  re-extract. Browser auto-open on a stale report is a trust accelerant in
  the wrong direction.
- **Do not let `plan` write anywhere under `extractions/`.** Plan is
  read-only with respect to the human's work product. Enforce in code.
- **Do not version the prompt and the schema separately.** Prompt content
  must embed the schema hash it was generated from, and the saved extraction
  must carry both. Three artifacts, one chain.
- **Do not add a "fix this JSON for me" affordance.** The first time the
  tool offers to repair LLM output, the audit trail dies. Refuse loudly,
  ask the user to re-extract. Friction here is the feature.
- **Do not ship a "trust score" on the verdict.** A numeric confidence on
  the verdict tile will be read as "the tool is sure" and will accelerate
  the trail-skipping failure in §3. Verdict is categorical; staleness and
  schema-match are categorical; keep it so.
- **Do not let the HTML report be shareable without its provenance
  envelope.** A screenshot of a green badge will circulate in Slack within
  a week of release; the envelope must be in the screenshot or the badge
  must not exist.

---

**Recommendation:** Run RAT-A and RAT-B before any further engineering on
the user-facing flow. RAT-A is one afternoon with the POC author. RAT-B is
one afternoon with three browser tabs. If either refutes, the paste-loop
framing is wrong and the POC should jump straight to a structured-output
API call (and accept the cost / key-management consequences). Default
verdict if RATs are skipped: **no-go on the manual flow.** The earlier
critic round's default no-go stands; this round does not lift it.
