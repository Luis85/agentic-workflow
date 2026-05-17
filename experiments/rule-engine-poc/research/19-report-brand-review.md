# 19 — HTML report brand review

> **Brand fit: pass-with-findings.** The renderer at `src/html-report.ts` is restrained, icon-free, emoji-free, gradient-free, and uses no en-dashes — it shares the editorial-document temperament Specorator's design system codifies. It is *not* yet using any Specorator token, copy convention, or type stack, so it reads as a generic-but-tasteful audit log rather than as a Specorator surface. Closing the gap is mechanical, not redesign-scale.

## Scope

- POC is sandbox-scoped under `experiments/rule-engine-poc/` and not imported by the public site. By Stage-9 brand-reviewer rules it is **not-applicable today** — the trigger surface is `sites/**` and `.claude/skills/specorator-design/**`.
- `research/13-strategy-v2.md` recommends eventual packaging as a Specorator skill. The moment the renderer lands under `.claude/skills/<rule-engine>/` or emits HTML the public site links to, every blocker in `templates/brand-review-checklist.md` applies retroactively. Tightening now is cheap; retrofitting later is the same edits plus an audit.
- Specorator **does** have a formal brand spec — `.claude/skills/specorator-design/colors_and_type.css` (canonical tokens) and `…/README.md` (voice, iconography, density). So this is "adopt the brand that already exists", not "anticipate a brand".

## S1 — Blocking if packaged as a skill (must fix at promotion)

1. **Every color is a literal hex; zero tokens are used.** The `VERDICT_PALETTE` (lines 18–46) and the embedded `<style>` block (lines 161–240) hold **18 distinct hex literals**. Mapping table:

| Current literal | Where | Specorator token to use |
|---|---|---|
| `#fdfdfc` (`--bg`, page) | line 162 | `var(--paper)` (`#fbfcf8`) — non-negotiable |
| `#1d1f23` (`--fg`) | line 163 | `var(--ink)` (`#17201b`) |
| `#6b7280` (`--muted`) | line 164 | `var(--muted)` (`#59645e`) |
| `#e3e5ea` (`--border`) | line 165 | `var(--line)` (`#d8ded3`) |
| `#f4f5f7` (`--code-bg`) | line 166 | `rgba(23,32,27,0.06)` (the `.code-chip` background) |
| `#fdecea` / `#d8281b` / `#7a160d` (`blocked`) | lines 23–25 | **no exact brand token — see open Q1** |
| `#fff4e0` / `#d18900` / `#6c4400` (`needs-attention`) | lines 29–31 | `var(--soft-yellow)` + `var(--lane-ship)` + `var(--lane-ship-text)` |
| `#e6f6ec` / `#1f8a4c` / `#114a29` (`ready-to-progress`) | lines 35–37 | `var(--soft-green)` + `var(--lane-define)` + `var(--lane-define-text)` |
| `#eef0f3` / `#737884` / `#3a3d44` (`unknown`) | lines 41–43 | `var(--surface-2)` + `var(--muted)` + `var(--ink)` |
| `#fcfcfb` (matched-rule fill) | line 209 | `var(--surface)` or `var(--surface-2)` |
| `#eef4fb` / `#234e7a` (tag badge) | line 223 | `var(--soft-blue)` + `var(--lane-build-text)` |
| `#e6f6ec` / `#114a29` (verified badge) | line 225 | `var(--soft-green)` + `var(--lane-define-text)` |
| `#1f8a4c` (cond-ok) | line 232 | `var(--lane-define)` |
| `#d8281b` (cond-miss) | line 233 | needs a brand red, or fall back to `var(--ink)` |
| `#d18900` (cond-missing, ×2) | lines 234–235 | `var(--lane-ship)` |

2. **Page background is `#fdfdfc`, not `var(--paper)`.** Checklist item #4. White is reserved for cards; the page is cream. Move the verdict-card + rule-article fills to `--surface`; the body to `--paper`.

3. **Font stacks are literal.** Lines 174 (`-apple-system, BlinkMacSystemFont, …`) and 179, 224, 230 (`"SFMono-Regular", Consolas, …`). Checklist item #5 requires `var(--font-sans)` / `var(--font-mono)`. Specorator also pulls Inter + JetBrains Mono via the `@import` in `colors_and_type.css` — without those, the report reads as system-UI, not Specorator.

4. **Section headers violate voice rules.** Specorator headlines are **sentence case ending with a period** (README §"Casing"). The report uses bare labels: `Verdict`, `Weighted tally`, `Suggested actions`, `Extraction flags`, `Audit trail`, `Provenance`. Add the period and keep sentence-case. H1 `Rule engine report` → `Rule engine report.`

5. **All-caps `VERDICT` / `MATCHED` pills do not match `.status-pill`.** The canonical pill (`colors_and_type.css` line 233) is `--fs-micro` 11px, tracking `0.08em`, weight `--fw-x` (800), with a leading 6×6 colored dot. The renderer's pill is structurally similar but lacks the dot, uses gray + `#fcfcfb`, and uses tighter tracking. Reuse `--soft-green` / `--accent-strong` + the `::before` dot for the matched state.

## S2 — Warnings if promoted (fixable in a follow-up)

6. **Lane chips are by-coincidence, not by-intent.** The "tag" badge (line 223) is the same blue as `--lane-build`; the "verified" badge is the green of `--lane-define`. If those read as lane chips, they break the Define = green / Build = blue / Ship = gold mapping (checklist #11). Either treat them as neutral chips (`var(--code-chip)` bg) or commit to a deliberate lane.

7. **`[+]` / `[-]` / `[?]` ASCII condition markers are on-brand.** They are monospace-as-iconography, the load-bearing pattern in README §Iconography. Keep them. If a Lucide-style icon set is ever tempting, the README requires flagging it to the user first.

8. **Voice: "Suggested actions" is mealy.** Specorator's voice is imperative, second-person (`Get started`, `Read the workflow`). `Next moves.` or `What to do next.` reads closer. `Audit trail`, `Provenance`, `Weighted tally` all sit fine.

9. **Density is on-brand; rule-card hierarchy is flat.** The 980px max-width and 32px page padding match `--gutter-page`. The 20+ rule-card stack in `blocked-missing-ears.html` is hard to scan. A nit — but Specorator's "clear rows" temperament suggests alternating `--surface` / `--surface-2` bands every five evaluations, or a matched-first sort.

## S3 — Polish

- Radius drift: renderer uses 3px / 4px throughout. Brand rhythm is 6 / 8 / 12 / 14. Move pills to `--r-pill`, verdict-card to `--r-md`, rule cards to `--r-md` or `--r-lg`.
- H1 at 24px is fine for a sandbox report; on promotion lift to `var(--fs-h2-panel)`.
- `&mdash;`, `&middot;`, `&rarr;` are all in brand vocabulary. Keep.

## Open questions

1. **Red token.** Specorator has no red. `blocked` verdicts need one. Three paths: (a) add `--lane-block` to `colors_and_type.css` via an ADR; (b) reuse `--soft-orange` + `--diff-add-text` and rename the tier `at-risk`; (c) leave the literal `#d8281b` until graduation. Which?
2. **Cream vs print-white.** `#fdfdfc` was likely picked for print contrast. Confirm `--paper` (`#fbfcf8`) is the right page background even when the report is PDFed.
3. **Skill-packaging timing.** If `research/13` is "maybe", stay token-literal and drop a TODO at the top of `html-report.ts`. If it's "yes", swap tokens in this PR.

## Three-bullet summary

- The renderer is **on-temperament** (no emoji, gradients, icons, en-dashes; restrained density; monospace-as-iconography) but **off-token**: 18 literal hex values, literal font stacks, and a near-white page background instead of the cream `--paper`.
- Voice is close — `Audit trail`, `Provenance`, `Weighted tally`, `&mdash;`, `&rarr;` all match — but section headers are bare labels rather than sentence-case-with-period declaratives, and `Suggested actions` is passive.
- Specorator has no red, which the verdict palette currently needs; flag this as a decision before the renderer is promoted to a skill, and consider extending `colors_and_type.css` rather than letting `#d8281b` proliferate.
