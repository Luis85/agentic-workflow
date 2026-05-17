# 17 — HTML report UX audit

UX audit of the rendered HTML report most users will actually open. Focus: visual hierarchy, scanability, the order the eye takes through the page. Source under review: the three samples committed at `experiments/rule-engine-poc/research/sample-reports/` against the renderer at `experiments/rule-engine-poc/src/html-report.ts`. Findings here do not repeat the prior audit in [`09-user-flow.md`](09-user-flow.md) — that document covered the workflow's seams; this one is the page itself.

## First-glance narratives

**Blocked (`blocked-missing-ears.html`).** The red verdict card lands cleanly — the eye goes straight to the word "Blocked", then to "1 of 21 rules matched · 1 suggested action". The stat line under the verdict reads slightly oddly: when you are blocked, the relevant number is "which one rule blocked you", not "1 of 21". Below the fold, the Weighted-tally table and Suggested-actions list are the right size for the moment, but the alphabetical actions list is just `rewrite-non-ears-requirements` — fine here, less fine when there are five. Scrolling past the flags table the user hits a wall of twenty grey "did not match" cards. The single MATCHED card — the one that actually caused the block — is the third card in the list and visually quieter than it should be: it sits between two skipped rules and uses the same article shell, just with a red 4px left border and a `MATCHED` pill. A user skimming for "what blocked me" has to read every header to find it. The urgency the red card establishes at the top dissipates before the user reaches the cause.

**Ready (`ready-implementation.html`).** Green verdict card reads cleanly: "Ready to progress · 1 of 21 rules matched · 1 suggested action". The single matched rule (`impl-ready`) is the *last* card in the audit trail because its priority is 10. So a reader who opens the report and scrolls expecting confirmation gets twenty greyed-out skipped rules first, then the one card that says "advance to testing". The report does not feel celebratory or final — it feels indistinguishable from a partial-coverage page until you reach the bottom. The top stat reads "1 of 21" which, with no prior exposure, is easy to misread as "5 % coverage, suspicious".

**Needs attention (`needs-attention-design-risks.html`).** Yellow verdict card. The stats line ("2 of 21 rules matched · 2 suggested actions") is the most useful of the three because two matched rules genuinely is the right number to surface. The two MATCHED cards are scattered through the trail in priority order (positions 2 and ~14), which means you have to scroll the whole page to know whether you are looking at "watch out, you can still ship" or "really, slow down". The amber palette is gentler than the red one but the page itself does not communicate "you can ship, but watch out" — it communicates "here are 21 rules, two of them fired, find them". The actionable middle ground that the verdict tier represents is the least supported by the layout.

## Findings

1. **The audit trail dominates the page; the cause-of-verdict is buried.** With 21 rules and 1–2 matched, the report is roughly 95 % "did not match" content by visual area. The matched cards have an accent-coloured 4px border and a coloured pill (`html-report.ts:208–216`), but they sit in the same flow as skipped cards. Recommend: render a **"What fired"** section above the full audit trail, containing only the matched rules. The full audit trail remains below, unchanged, for replay/forensics. Cheap to build (re-filter the same `evaluations` array).

2. **"Did not match" rows are noise by default.** For a 25-rule trail with two matches, 23 cards exist solely so an auditor can prove the engine evaluated them. That is a forensic concern, not a primary-user concern. Recommend: collapse skipped rules behind a `<details>` element ("23 rules did not match — expand to inspect"). No JS needed. The audit-trail header already labels the ordering as deterministic; the collapse does not break that.

3. **Actions are alphabetically sorted; users want priority order.** `actions: sort actions alphabetically` is set in the engine (`docs/architecture.md` section 4) and the renderer just iterates (`html-report.ts:90–92`). For one or two actions this is invisible; for five it is wrong. A developer asking "what do I do first" deserves the action whose contributing rule has the highest priority first. Recommend: emit actions in *contributing-rule priority desc* order; tie-break alphabetically to keep determinism. This is a semantic improvement worth the engine-side change, not a renderer hack.

4. **The "X of Y rules matched" stat is misleading at first glance.** "1 of 21" looks like coverage; it is actually selectivity. A blocked user reads "1 of 21" and may infer the gate is barely enforced. Recommend rewording in `html-report.ts:252`: for `blocked` / `needs-attention`, lead with the cause count ("1 rule blocked progression"); for `ready-to-progress`, lead with the affirmative ("All gate rules cleared — 1 rule confirmed readiness"). Total counts can be a parenthetical.

5. **The verdict card is well-sized but visually disconnected from its cause.** The verdict card (red, 6px left border, 28px value) is the strongest element on the page; the matched-rule card that *produced* that verdict is generic. Recommend: in the matched card's `<header>`, when the rule contributes the dominant verdict, add a small "drove the verdict" badge. The data is already there (`ev.contribution.verdict === result.verdict`); the renderer just needs to surface it.

6. **Repetition between Weighted tally, Suggested actions, and matched cards' Contribution lines is real.** The same fact ("Blocked, weight 100, rewrite-non-ears-requirements") appears in: the verdict card, the tally table, the actions list, the matched rule's `contribution` paragraph. Four times for one fact. The tally table is the most expendable when only one tier has weight — recommend collapsing it to a sentence ("All 100 points landed in Blocked.") when 3 of 4 tiers are zero, and showing the full table only when at least two tiers carry weight. The Suggested actions block earns its keep because it is the *do-this* call-out; keep it.

7. **Provenance has no plain-language framing.** Three 64-char SHA-256s (`html-report.ts:285–308`) sit at the bottom with no callout. A first-time user reads "Ruleset hash: 84a35f0…" and asks "what do I do with this". Recommend a one-line preamble inside `.provenance`: "These hashes let you reproduce this report from the same inputs. If two reports share all four hashes, they are byte-for-byte equivalent (except the timestamp). See `docs/audit-trail.md`." That converts the section from cryptographic decoration to a usable replay handle. Truncating the displayed hash to the first 12 chars (as already done for `promptHash` on line 302) with a `title=` for the full value would also reduce visual weight.

8. **Non-color signals exist but lean on color anyway.** The `[+]` / `[-]` / `[?]` markers in `html-report.ts:232–234` are real text glyphs and work for the colorblind. Good. But `cond--miss` and `cond--missing` differ only by hue (red vs amber) at the marker — same shape, same position. The `cond--missing` row has the amber background (line 235) which is a strong differentiator; the `cond--miss` row has none. Recommend giving `cond--miss` a faint red wash so the *missing vs. mismatched* distinction is row-level, not just glyph-level. The semantic difference (operator/LLM problem vs. domain signal) is load-bearing per the renderer comment on lines 110–113.

9. **Typography hierarchy is doing its job — except the rule-ID `<code>` inside `<h3>`.** `h3` is 15px, same as body, which makes the rule-card title competitive with the description line right below it. Combined with the rule-ID rendered as `<code>` (15 × 0.92 ≈ 14px on a grey background), the title is weaker than the priority badge beside it. Recommend bumping `h3` to 16–17px and dropping the `<code>` wrapper on the rule ID inside the heading (keep monospace via font-family on just that element, but lose the grey pill background that fights the heading).

10. **Mobile / 375px holds up reasonably.** The 980px `max-width` + `padding: 32px 24px` collapse to side-padding only on narrow viewports. The summary grid (`grid-template-columns: 1fr 1fr` at `html-report.ts:196`) does not have a media-query fallback — at 375px the tally table and actions list compress to ~155px each, which makes the tally table's right-aligned numeric column awkwardly close to the row label. Recommend a `@media (max-width: 540px) { .summary-grid { grid-template-columns: 1fr; } }` to stack them. The audit trail's per-condition `<li>` is fine narrow because conditions are single-line text; long observed-value blobs would overflow but no current sample hits that.

11. **Header is too modest for the artifact it sits on.** "Rule engine report" + a muted subtitle gives no context for which feature / target / run the user is looking at. The HTML `<title>` carries `flagsPath` (line 159) but the visible `<h1>` does not. Recommend echoing the feature slug — already in flags as `feature_slug` — into the visible header: "Rule engine report — `auth-refresh`". Cheap, high-orientation-value.

12. **No re-run hint or "edit this and re-run" call-out.** Per finding F4 in `09-user-flow.md` the loop is supposed to be human-in-the-loop; nothing on the rendered page tells the user how to act on disagreement. Recommend a one-line footer-adjacent block: "Disagree with a verdict? Edit `extractions/<id>.json` and re-run `npm run report`." This is workflow UX, but it belongs on the page the user closes the loop on.

## Top recommendations (highest leverage)

1. **Add a "What fired" section above the audit trail** that lists only matched rules (finding 1). Single biggest readability win; renderer-only change.
2. **Collapse skipped rules behind `<details>` by default** (finding 2). Cuts visible page weight by ~90 % for typical runs; no JS.
3. **Sort suggested actions by contributing-rule priority desc** (finding 3). Requires engine-side change but converts the actions list from a glossary into a to-do.
4. **Reword the verdict-card stats line per verdict tier** (finding 4) and **add a plain-language preamble to Provenance** (finding 7). Two small copy edits, large clarity gain.
5. **Stack the summary grid below ~540px** (finding 10). One media query; restores mobile/narrow-viewport legibility.

## Requirements coverage

| Request bullet | Where addressed |
|---|---|
| First-glance test (blocked / ready / needs-attention) | "First-glance narratives" |
| Information hierarchy | Findings 1, 5, 11 |
| Repetition / redundancy | Finding 6 |
| Audit trail length | Findings 1, 2 |
| Provenance accessibility for non-experts | Finding 7 |
| Action prioritization | Finding 3 |
| Verdict-tier emotional tone | "First-glance narratives", findings 4–5 |
| Color / non-color signals | Finding 8 |
| Typography hierarchy | Finding 9 |
| Density | Findings 1, 2, 6 |
| Mobile / narrow viewport | Finding 10 |
