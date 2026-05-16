---
title: Constitution v1.0 — Graduation criteria
folder: plugin-v2/docs
description: When and how the Goal Loop constitution graduates from v0.1 (Foundation) to v1.0. Lays out the three criteria, the current status, and what's holding each one back.
entry_point: false
---

# Constitution v1.0 — Graduation criteria

The Goal Loop constitution is at v0.1 (`Foundation`) — see [`../memory/constitution.md`](../memory/constitution.md). **v1.0 is the bar at which the method is considered stable enough for regulated adoption** without the "v0.1" caveat dragging compliance reviewers into a moratorium argument. v0.1 is not "unfinished"; it is "still mutable" — amendments are expected, especially to Articles I–III, where lived experience may still adjust load-bearing wording. This doc tracks when v1.0 becomes justified, why each criterion matters, and what gap each one is currently sitting on.

The three criteria below are stated as cumulative — all three must be true at the same release for the bump to fire. Hitting one and waiting on the others is the expected operating mode, not a failure state.

## The three criteria

### 1. No Article I–III amendments for two release cycles

Articles I (Goal Primacy), II (Phase Isolation), and III (Human Gates) are the load-bearing spine of the method. The whole point of v0.1 is to leave them mutable while real loops shake out edge cases. Once they survive two consecutive minor (or major) releases without amendment, that is empirical evidence that the spine is stable enough to bind. Wording-only edits inside an article do **not** count as amendments for this criterion; structural change to an article's principles does.

The release cycle is defined in [`maintenance.md`](maintenance.md) — quarterly MINOR / annual MAJOR is the suggested cadence; in practice a "release cycle" is one MINOR or one MAJOR, whichever comes next. Two cycles ≈ six months of real adopter exposure.

**Why this matters.** A constitution amended every release is not stable enough to cite in compliance documentation. An auditor reading "the act gate is non-negotiable" wants the same wording to be true in six months. Two release cycles without an Article I–III amendment is the cheapest credible signal we can offer.

**Current status (this release: v2.1.0).** v2.0.0 introduced Articles I–X in their current form. v2.1.0 is additive — no Article I–III amendment. **Counter: 1 of 2 cycles.** The next release without an Article I–III amendment graduates this criterion.

### 2. Five adopters running the loop in production

Five distinct projects, each with at least one completed goal closure (`outcome: close-met` or `outcome: close-abandon` recorded in `goal-state.md`'s `## History` and rolled to a `lessons.md`). "Production" is defined as: not the plugin maintainer's own project (the plugin's `examples/` and the maintainer's tutorial runs do not count); not a tutorial run executed once and discarded; not a demo recorded for a video. A real adopter project has its own goals, its own act-gate approvals, and its own evidence trail.

**Why this matters.** The method has to survive adopter pressure, not maintainer pressure. Five is the smallest number that distinguishes "one adopter's specific need" from "a pattern that recurs". Below five, the maintainer cannot tell whether the method generalises; at five, the per-adopter variance is visible enough to inform amendment decisions in v1.x and beyond.

**Current status.** Unknown — the plugin emits no telemetry by design (see [`improvement-strategy.md` §"Anti-patterns"](improvement-strategy.md#anti-patterns) — "an observability platform" is on the never-list). Adopter counts are self-reported via the [`bugs.url`](../.claude-plugin/plugin.json) channel or voluntary write-ups. **Counter: unknown of 5.** The maintainer should solicit reports in the changelog and in any "State of the Loop" writeup that pre-dates v1.0.

### 3. All five canonical use-case patterns have shipped worked examples

The five canonical patterns are defined in [`usage-patterns.md`](usage-patterns.md):

- **Issue resolution** — one-shot, bounded.
- **Daily brief** — recurring, awareness.
- **Incident triage** — rapid, time-critical.
- **Release readiness** — checklist, gated.
- **Continuous awareness** — perpetual.

A canonical pattern has a worked example when an artifact set lives under [`../examples/<pattern-slug>/`](../examples/) (or the doc-side narrative at [`examples/<pattern-slug>.md`](examples/)) containing at least one full iteration's `goal-state.md`, observations, orientation, decisions, actions, and reviews — runnable, traceable, and current with the schema. A narrative-only example does **not** count.

**Why this matters.** v1.0 implies the method works across the published pattern space. Shipping only the patterns the maintainer's home turf produces is exactly the domain-neutrality failure Article VII forbids. Five worked examples force the maintainer to test the method against scenarios that *aren't* the maintainer's daily work.

**Current status.**

| Pattern | Narrative | Artifact set | Counts toward v1.0? |
|---|---|---|---|
| Issue resolution | shipped | shipped | yes |
| Daily brief | shipped | shipped | yes |
| Incident triage | narrative only | missing — needs `examples/incident-triage/` artifact set | no |
| Release readiness | narrative only | missing — needs `examples/release-readiness/` artifact set | no |
| Continuous awareness | narrative only | missing — needs `examples/continuous-awareness/` artifact set | no |
| Policy consultation *(bonus, non-software)* | shipped | shipped | bonus — does not substitute for any canonical pattern |

**Counter: 2 of 5 canonical artifact sets** (plus 1 bonus non-software set). Three patterns need their artifact sets to clear this criterion.

## Current status

| Criterion | Current | Target | Gap |
|---|---|---|---|
| No Article I–III amendments for two release cycles | 1 of 2 | 2 of 2 | 1 more release without an Article I–III amendment |
| Five adopters with one completed goal closure each | unknown | 5 | self-report channel needs activation; counter must be observable |
| All five canonical worked examples shipped | 2 of 5 (+1 bonus) | 5 of 5 | artifact sets for incident-triage, release-readiness, continuous-awareness |

## What v1.0 unlocks

v1.0 is not a feature release. It is a **maturity signal**. Three concrete unlocks:

- **Regulated-environment adoption.** Compliance reviewers reading a v0.1 constitution have to flag it; the same constitution at v1.0 reads as a stable contract the adopter can cite in their controls register. The wording does not change between v0.x and v1.0; the *trust profile* does.
- **Stable plugin manifest for any future MCP server.** If the plugin ever exposes an MCP surface (currently on the never-list per [`improvement-strategy.md` §"Anti-patterns"](improvement-strategy.md#anti-patterns), but the door is not bolted), an MCP manifest that pins to a v1.0 constitution has a longer shelf life than one pinned to v0.1.
- **Citation in compliance audits without a caveat.** Adopters in regulated environments — ISO 9001, SOC 2, GDPR DPIA, healthcare, financial services — cite the constitution articles in their control documentation. A v1.0 cite holds; a v0.1 cite invites a "what changes when this matures?" follow-up that the adopter would rather not field.

## What v1.0 does NOT do

Graduating to v1.0 does **not** freeze the constitution. Amendments still flow through the [Amendment Process](../memory/constitution.md#amendment-process). The bar for Articles I–III stays the same as it always was — highest scrutiny, structured amendment record, named approver. The difference is the **default disposition**: at v0.1, an amendment to Article II is a normal occurrence; at v1.0, it is an exceptional one with a heavier burden of evidence. v1.0 is a *posture*, not a moratorium.

v1.0 also does not lock the plugin's surface (agents, skills, commands, templates). Those evolve under SemVer regardless of the constitution's version. The plugin's `2.x` or `3.x` line and the constitution's `v1.0` are independent versioning streams — see [`maintenance.md` §"Versioning"](maintenance.md) for the plugin's SemVer rules.

## Open questions

The maintainer should resolve these before declaring v1.0. None are blockers individually; together they shape what the v1.0 announcement says and what it does not promise.

- **Should there be a v0.2 / v0.3 intermediate, or jump straight to v1.0 once the criteria are met?** Intermediate versions absorb wording-level cleanup without spending the v1.0 signal; the cost is more version-fatigue for adopters tracking the constitution. Default lean: jump straight, but reserve v0.2/v0.3 for amendments that need to ship before all three criteria are met.
- **Does the five-adopter criterion need a stricter "from outside the plugin maintainer's network" rule?** Five adopters who all heard about the plugin from the maintainer at the same conference is not the same evidence as five independent discoveries. The rule could read "at least three of the five outside the maintainer's immediate network", but verifying that is hard without surveillance the plugin will not do. Default lean: trust the self-reports; document the caveat.
- **Should `outcome: close-abandon` count toward the "completed goal closure" criterion, or only `outcome: close-met`?** Closure honesty (Article X) treats both as equally valid closures. Counting only `close-met` biases toward the loops that succeed and hides the equally-informative loops that closed because the goal was reframed. Default lean: both count; the criterion measures *completion*, not *success*.
- **Does v1.0 require a security audit that v0.1 did not?** The quarterly agentic-security review described in [`maintenance.md` §"Security review"](maintenance.md) is the current floor. v1.0 could add a pre-graduation external audit. Default lean: no, but a maintainer-led OWASP pass against the v1.0 candidate is recommended and should be cited in the v1.0 announcement.
- **How does graduation interact with the plugin's own SemVer?** A constitution v1.0 announcement that lands inside a plugin MINOR is mechanically possible (the constitution version is a frontmatter value, not a plugin-level field). But it might warrant a plugin MAJOR for visibility. Default lean: announce inside the next plugin MINOR; cross-link it in the MAJOR's release notes when one fires.

## See also

- [`../memory/constitution.md`](../memory/constitution.md) — the v0.1 document this graduation targets.
- [`../templates/constitution-amendment-template.md`](../templates/constitution-amendment-template.md) — the structured form every amendment must use; counts against criterion 1 when an Article I–III amendment fires.
- [`maintenance.md`](maintenance.md) — the release-cycle definition criterion 1 references.
- [`usage-patterns.md`](usage-patterns.md) — the five canonical patterns criterion 3 lists.
- [`improvement-strategy.md`](improvement-strategy.md) — the strategic context the v1.0 declaration sits inside.
- [`release-checklist.md`](release-checklist.md) — the gate every release passes; the release that graduates the constitution clears it like any other.
