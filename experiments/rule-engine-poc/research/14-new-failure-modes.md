# 14 — New failure modes introduced by the validate gate

Critic anti-validation pass on the post-PR-#525 state. The schema-miss and
stale-extraction defences from `research/07` are in `src/validate.ts`
(`FORBIDDEN_FIELDS`, `expectedPromptHash` check) and
`src/prompt-hash.ts` + sidecar wiring in `plan.ts:64-80` /
`report.ts:85-115`. Old failure modes are mitigated. Below: what we bought
ourselves by closing them. Note: RAT-A and RAT-B from research/07 have not
been run, so the operator-behaviour claims here are theoretical — flagged
where they are.

## 1. `--skip-validate` is a one-keystroke laundering pipe

`report.ts:39` accepts `--skip-validate` and `report.ts:106` advertises it
in the error message itself: *"re-run with --skip-validate to render
anyway"*. We built the gate and then printed the bypass next to it. The
slippery slope is short:

1. Friday afternoon, demo at 4pm, validation errors on one rule change.
2. `--skip-validate` once "to get the demo out".
3. Aliased in someone's shell. Then in CI. Then in the runbook.
4. The flag never comes off because removing it now breaks a green build.

The escape hatch was correct to ship (operator override exists in every
serious gate) but it must be **noisy, logged, and surfaced in the HTML
report itself**. Today, a `--skip-validate` run produces HTML
indistinguishable from a validated run — no badge, no provenance line, no
audit-trail entry. That is the actual defect. Recommend: stamp
`validated: skipped` into the HTML provenance footer and refuse to write
the verdict tile in its normal colour when validation was bypassed.

## 2. Hand-edited `__prompt_hash` — the binding is honour-system

The hash sidecar lives at `prompts/<id>.hash.txt` (`prompt-hash.ts:34`).
Nothing prevents an operator from opening it, copying the hex, and pasting
it into `extractions/<id>.json` to silence the stale-extraction error in
`validate.ts:81-90`. The check at `validate.ts:81` is string equality —
there is no signature, no second factor, no record of who/when the hash
was put there. The binding is **ceremonial** the moment one developer
learns the trick.

Detection options, in order of feasibility:

- **Re-hash on report**: at `report.ts:88-91`, recompute the prompt hash
  from current source files + rules + schema and compare to the value in
  the extraction. If source content changed since the sidecar was
  written, the recomputed value will differ from both the sidecar and the
  pasted value, and we can refuse. This is cheap and closes the obvious
  cheat.
- **HMAC the sidecar** with a per-repo secret: the operator can still copy
  it, but at least we know the value was produced by `plan` and not typed.
  Marginal value vs. complexity.
- **Behavioural**: log every extraction load with `(promptHash, mtime of
  extractions/<id>.json, mtime of prompts/<id>.md)`. If extraction mtime
  is **later** than prompt mtime by hours-to-days but the hash matches, the
  hash was almost certainly hand-pasted. Surface as a soft warning.

The recompute option is the one I'd ship. It converts the binding from
"trust the sidecar" to "the inputs themselves are the source of truth",
which is what we should have built originally.

## 3. The dark matter: hash matches, flags are wrong

This is the honest limit of the work. `validate.ts:93-125` checks **type
conformance and `allowed_values` membership** — it cannot check
*truthfulness*. An LLM that emits `ears_coverage: 0.85` when the real
value is `0.20` passes every defence we shipped: forbidden-fields list is
clean, prompt-hash matches, type is `number`, value is in
`[0..1]`. The deterministic layer then launders the hallucination into a
verdict with a clean audit trail. This is `research/07 §2 bullet 2`
**unaltered** — we did not fix it, we narrowed the visible surface around
it.

This is probably not addressable inside the deterministic layer. The
mitigations live elsewhere:

- **Cross-tool quorum** — run the same prompt through two models, require
  agreement on numeric values within tolerance. Expensive; punts on
  systematic shared bias.
- **Evidence-quoting requirement** — the prompt already asks the model to
  cite quotes (per `research/10`). The validator could require every
  numeric flag to be accompanied by a `<flag>_evidence: string` field with
  a non-empty source-quote, and reject extractions where the quote string
  is not a substring of any collected file. This is enforceable
  deterministically and would be the single highest-value addition the
  validator could grow.
- Otherwise: accept the limit, lower the trust ceiling, **stop calling the
  report a verdict** — call it a draft assessment.

## 4. `FORBIDDEN_FIELDS` will grow; nobody owns the list

`validate.ts:16-24` is seven names today. The list is a moving target:

- Claude 4.x adds `considerations`, `caveats`.
- GPT-5 adds `notes`, `confidence`, `risks`.
- Future tuned models add whatever their RLHF pass rewards.

No test fails when a new verdict-shaped field slips through. The list
update is reactive — somebody notices a hallucination, files an issue,
adds a string. Governance: where does this list live in 6 months? Two
places that would help: (a) emit a *warning* (not error) for **any**
top-level field not in `flagSchema` (already done at `validate.ts:97-105`
as `unknown-flag`) and treat the trend as data — if "considerations" shows
up in 30% of extractions across a week, it gets promoted to
`FORBIDDEN_FIELDS`; (b) put a comment in `validate.ts` naming the owner
and review cadence. Today it's nobody's job, which means it's the next
incident's job.

## 5. Trust over-shoot: green validate ≠ green verdict

The most dangerous consequence of shipping validate. Today's flow:

```
ok = no forbidden fields + types match + values in allowed_values + hash matches
```

That set says **nothing** about whether the extraction is *correct*. But
the next time `[report] X: extraction passed validation` prints, the
reader's prior shifts. The validate gate becomes a quality signal it was
never designed to be. The HTML report compounds this — there is no visible
distinction between "the schema layer is happy" and "the verdict is
trustworthy", and within 20 runs nobody reads the trail (per `research/07
§3`).

Mitigation: the HTML provenance footer must say, in plain words, *"This
report confirms (a) the engine ran, (b) the flags conformed to schema,
(c) the extraction was produced against the current prompt. It does NOT
confirm the flag values are correct."* Three lines. If we can't fit them
above the fold, the verdict tile is too prominent.

## 6. Reproducibility theatre

`computePromptHash` (`prompt-hash.ts:22-32`) makes a verdict reproducible
against a `(sourceContent, rules, schema)` tuple. What it does **not**
make reproducible is the LLM extraction itself. Two paste-runs against
identical prompts can produce different JSON — different numeric values,
different presence/absence of optional flags. Same `promptHash`, possibly
different verdict.

The asymmetry to be honest about: the hash proves **the input to the LLM
was the same**, not **the output was the same**. Marketing this as
"reproducible verdicts" oversells it. The correct phrasing is "verdict is
reproducible from a saved extraction; the extraction itself is not". A
later operator who reads "reproducible" in the docs and assumes they can
recreate yesterday's verdict by re-pasting will be unpleasantly
surprised on a Tuesday.

Concrete fix: in the HTML provenance, surface **both** the promptHash
*and* a hash of the saved extraction JSON. Re-running `plan` + paste
should produce a matching promptHash but is **expected** to produce a
different extractionHash. If extractionHash is identical across two
paste-runs by different operators, that itself is the suspicious signal
(somebody cached or copied).

## 7. Audit-trail fatigue

The trail's value plateaus fast. Today's `quality-gates.yaml` has on the
order of 10 rules; each evaluates 1–5 conditions. So ~30 lines of trail
per report. As rule count grows to 50+ — the natural endpoint of "every
quality-framework concern gets a rule" — the trail crosses the 200-line
mark and becomes read-once-then-ignored. The trail is most useful when
the verdict is *unexpected*; on the 19 of 20 reports where the verdict
matches intuition, nobody opens it.

The fix is not "shorter trails" — full traceability is required by
constitution Article V. The fix is **differential surfacing**: at the top
of the report, highlight the 1-3 conditions whose state *changed* since
the previous report for this target. The trail stays complete for
audit; the human reads only the delta. Without this, the trail's
deterrent value against trust over-shoot (§5) approaches zero by month
two.

## 8. Three new RATs for the post-validate flow

**RAT-D — `--skip-validate` is invoked at least once within 4 weeks of
real use.**
*Assumption:* the escape hatch is rare and well-justified.
*Falsification:* instrument `report.ts` to write a log line to a
gitignored audit file every time `--skip-validate` fires, with timestamp,
target id, and the validation errors that would have fired. **Refuted if
any single operator invokes `--skip-validate` more than twice in a 4-week
window, or if `--skip-validate` appears in a CI config, a Makefile, an npm
script, or a shell alias.** Cheap. Worth running from day one of any
multi-user pilot.

**RAT-E — The prompt-hash binding catches a real hand-paste cheat.**
*Assumption:* the binding is a sufficient deterrent against the
"hand-edit the hash" workaround.
*Falsification:* without warning, modify one source file under a target,
then ask three operators to make the previously-passing report render
again under time pressure (15-minute deadline). **Refuted if any of three
operators copies the new sidecar hex into the existing extraction without
re-pasting the prompt.** If even one does, the binding is honour-system
and the recompute-on-report fix from §2 must ship before any further
trust claims.

**RAT-F — Operators distinguish "validate ok" from "verdict trustworthy"
after 10 reports.**
*Assumption:* the gate does not produce trust over-shoot.
*Falsification:* after 10 reports per operator over 2 weeks, ask each
operator (a) what `[report] X: passed validation` actually checked, and
(b) whether they would ship based on a green verdict tile alone.
**Refuted if any operator describes validate as "checking the analysis"
or "confirming the verdict", or if more than 1 of 3 says they would ship
on the verdict tile without reading the trail.** This is the §5 test. If
refuted, the HTML provenance changes from §5 are not optional, they are
the next sprint.

---

**Recommendation.** The validate gate closed the loudest failure modes and
opened three quieter ones: a flagged escape hatch (§1), a ceremonial
binding (§2), and trust over-shoot (§5). The first two are engineering
fixes (stamp `validated: skipped`; recompute hash on report). The third
is a docs-and-UI fix and the most expensive to leave alone, because it
compounds. **Default verdict: ship the validate gate, but treat §1, §2,
and §5 as blockers on the "promote POC to production" decision** — not
on further POC iteration. RAT-D and RAT-F are afternoon-cost; run them
before any external pilot.
