# 05 — Risks & Critique: "LLM extracts, rules decide"

Critic review of the POC concept inside the OODA Decide quadrant. The author of the
Reddit thread is mostly right *that* deterministic post-processing helps; he is
wrong about how cheaply it scales and how clean the seam between LLM and rules
stays. This document surfaces what we will regret if we ship his framing
verbatim.

## 1. The author's blindspots

The post concedes flexibility cost ("less flexible than letting the LLM 'reason'
freely") but glosses over why teams keep shipping LLM-as-judge anyway:

- **Adaptability under distribution shift.** When the input domain moves (new
  claim type, new jargon, new attack pattern), an LLM judge degrades gradually;
  a rule engine fails silently — the schema slot is just empty, and the rule
  fires with a default. The author treats schema fit as a static property.
- **Cost & latency cut both ways.** Rules are cheap *per call*, but a two-stage
  pipeline doubles round-trips and forces the LLM call to be structured (slower,
  more tokens for JSON scaffolding, retries on schema-invalid output). At low
  QPS the deterministic layer is a tax, not a saving.
- **Maintenance asymmetry.** "Changing [weights] requires deliberate engineering
  rather than retraining" is sold as a feature. It is also a staffing
  commitment: a human owns every weight forever. LLM judges amortise that cost
  onto the model provider.
- **The schema *is* the model.** Extraction categories embed the same
  assumptions weights do — the author treats extraction as neutral and scoring
  as opinionated. Both are opinionated.

## 2. Where deterministic-on-top-of-LLM degrades

- **Schema miss → false negative laundering.** When extraction cannot represent
  a claim ("awkward outputs"), the rule engine produces a confident verdict from
  a malformed input. The audit trail looks rigorous; the input was garbage.
- **Expert-system rot.** Rule sets accumulate exceptions until no one
  understands the interaction matrix (see §4). Drools shops have lived this.
- **Weighting as a second black box.** Stakeholders accept "the LLM said so"
  *or* "the rule said so." They reject "the LLM extracted X, which the rule
  weighted 0.3, which combined with Y at 0.7 crossed threshold 0.55." The
  formalism does not earn trust; it diffuses blame.
- **Semantic drift.** The LLM prompt evolves (new few-shot examples, model
  upgrades); the rule schema does not. After 6 months the field `evidence_type:
  primary` means something subtly different than when the rules were written.
  Nothing alerts on this.

## 3. OODA orchestrator-specific risks

- **Decide becomes a bottleneck for new Observe signals.** Every new flag type
  needs a rule, a weight, and a regression test. The orchestrator's velocity
  collapses to rule-authoring velocity.
- **Rules nobody wants to own.** Rule engineering is unglamorous; it will
  silently fall to whoever lost the standup. Expect bus-factor 1.
- **False confidence from audit trails.** A Decide verdict with a 12-step trace
  *feels* defensible in retro even when the trace is post-hoc rationalisation of
  an LLM hallucination upstream.
- **Meta-rule explosion.** Once you have >50 rules you need rules about rules
  (priority, conflict resolution, suppression windows). This is exactly the
  trap RETE-era systems hit.

## 4. Historical analogies we should not re-run

- **1980s expert systems winter.** Cyc, MYCIN successors — knowledge
  acquisition bottleneck killed them, not inference performance.
- **Drools complexity creep.** Production rule bases routinely hit 10k+ rules
  with no one able to predict firing order; debugging becomes archaeology.
- **OPA/Rego adoption pain.** Even with a clean language, policy authors are
  scarce; non-trivial policies require a DSL specialist on call.
- **BPMN promised business users would model processes.** They did not. The
  same will be true of "PMs will write the rules."

## 5. POC anti-goals (do NOT do)

- **Do not ship a YAML-only DSL as the default authoring surface.** YAML lacks
  types; weight typos become silent verdict shifts. If we want declarative,
  pair it with a schema + CI validator from day one.
- **Do not conflate *verdict* with *action selection*.** "Claim is unsupported"
  and "ask user a clarifying question" are different decisions; collapsing them
  bakes in policy that should live in Act.
- **Do not allow undocumented weight changes.** Every weight change rides an
  ADR-lite note with the falsification case that motivated it. Otherwise
  weights drift into folklore within two quarters.
- **Do not hide LLM extraction confidence from the rule layer.** Rules must be
  able to refuse to fire on low-confidence extractions; otherwise §2 bullet 1
  is inevitable.
- **Do not auto-generate rules from LLM suggestions without human gate.** That
  closes the loop we built the rule engine to open.

## 6. Three riskiest assumptions — RAT designs

**RAT-1 — Extraction schema covers the real claim distribution.**
*Assumption:* The LLM can map >90% of real OODA Observe inputs into the rule
schema without the "awkward output" failure mode.
*Falsification:* Sample 50 real Observe payloads from existing logs (or
synthesise from issue history). Run extraction. **Refuted if ≥10 produce
schema-invalid output or require a free-text `notes` escape hatch to be
faithful.** This is the cheapest test and the one most likely to kill the
concept.

**RAT-2 — Deterministic verdicts are more trusted than LLM-judge verdicts by
the humans who consume them.**
*Assumption:* Stakeholders prefer rule-engine traces over LLM rationales.
*Falsification:* Show 5 reviewers the same 10 cases, half with LLM rationale,
half with rule trace. Ask which they would sign off on without further review.
**Refuted if <60% prefer the rule trace, or if rule-trace cases generate *more*
follow-up questions than LLM-rationale cases.** The author assumes the trace
sells itself; test it.

**RAT-3 — Rule authoring is sustainable at the orchestrator's evolution rate.**
*Assumption:* A non-specialist team member can add a new rule for a new signal
type in <2 hours, end-to-end, including tests.
*Falsification:* Pick two engineers who did not build the POC. Give each a
realistic new-signal scenario. Time them. **Refuted if median time >4 hours,
or if either produces a rule that fails the existing regression suite, or if
either gives up and asks the POC author for help.** If rule authoring needs a
specialist, §3 bullet 2 lands within one quarter of shipping.

---

**Recommendation:** Proceed to RAT-1 before any further engineering. If RAT-1
refutes, the rest of the POC is academic. Default verdict if RATs are skipped:
**no-go.** Discovery exists to kill bad ideas cheaply; this idea is plausible
but not yet evidenced.
