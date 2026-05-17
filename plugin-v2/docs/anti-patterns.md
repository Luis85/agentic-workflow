---
title: Goal Loop — Anti-patterns catalogue
folder: plugin-v2/docs
description: Patterns the plugin maintainer has seen go wrong, what causes them, and how the plugin's contract resists them. Distilled from review feedback during plugin-v2 development.
entry_point: false
---

# Goal Loop — Anti-patterns catalogue

> Companion to [`improvement-strategy.md`](improvement-strategy.md) (the strategic *don't go theres*) and [`maintenance.md`](maintenance.md) (the defensive contract). This file is the **tactical** catalogue — concrete patterns that already drifted at least once during plugin-v2 development, the file or check that resists each one, and the grep query that catches a regression. Read it before adding a new agent, skill, command, template, or doc. Read it again before reviewing one.

Things in this catalogue **look right**. They read fluently. They pass a casual review. They cause drift over a release cycle because each one feels like a small, locally reasonable choice that quietly undermines a contract elsewhere. The pattern is always the same: the local edit makes the local thing easier; the system-wide cost is invisible until two or three of these have accumulated and the schema, the vocabulary, or the gate model has decayed. The fix is never "be more careful". The fix is a check, a contract, or a convention that flags the regression at the next commit.

Each entry below names a real drift caught during plugin-v2 development, names the file or check that exists to resist it, and gives a grep query a maintainer or reviewer can run to spot a regression. Where possible the citation is to a script under [`../scripts/`](../scripts/) so the resistance is machine-checkable; where the resistance is convention-only, the convention's home doc is cited.

## Catalogue

### 1. Enum drift on closure outcome

- **Where it shows up.** Skill prose under `skills/review-loop/`, agent prose under `agents/loop-reviewer.md`, the History row in `goal-state.md` template, decider-side comments invented by an author who half-remembered the schema.
- **Why it's wrong.** The canonical enums are *two distinct rosters*: the goal `status` enum is `draft | active | paused | blocked | done | cancelled`; the History-row `outcome` enum at loop closure is `continue | close-met | close-abandon | amend`. Inventing a third roster like `outcome: done | skipped | failed` produces artifacts that cannot be read by `loop-reviewer`, `trace-loop`, or any downstream Dataview query, and contradicts every other artifact in the same goal folder.
- **What we did about it.** Locked the vocabulary in [`method.md` §"Naming reference"](method.md#naming-reference-locked-vocabulary). Pinned the ownership of `status` and `outcome` in the schema contract at [`skills/_shared/goal-state.md`](../skills/_shared/goal-state.md). Added a forbidden-token sweep in [`scripts/check-vocabulary.sh`](../scripts/check-vocabulary.sh) covering `outcome: done`, `outcome: failed`, `outcome: skipped`.
- **How to spot regression.** Run `bash scripts/check-vocabulary.sh` from `plugin-v2/`. Or grep `grep -rn "outcome:" agents/ skills/ templates/ examples/` and confirm every match is one of the four canonical closure values or free text for in-iteration phase transitions.

### 2. Ghost frontmatter fields

- **Where it shows up.** Skill procedures and agent procedures that claim to read or write a frontmatter field that never appears in the schema — `pending_actions`, `act_approval`, `closed_at` on a `goal-state.md` (legal on `lessons.md`, illegal here), `current_phase: goal` (the canonical pre-iteration value is `scope`, not `goal`).
- **Why it's wrong.** Ghost fields propagate by copy-paste. One skill claims to write `pending_actions`; another skill claims to read it; the `goal-orchestrator` never produces it, so every downstream consumer is reading nothing. Worse: the prose looks coherent, so reviewers don't catch it.
- **What we did about it.** The ownership matrix at [`skills/_shared/goal-state.md` §"Ownership matrix"](../skills/_shared/goal-state.md) is the authoritative roster — anything not in the matrix does not exist. The forbidden-token sweep in [`scripts/check-vocabulary.sh`](../scripts/check-vocabulary.sh) names each ghost field explicitly. `lessons-template.md` is excepted for `closed_at:` because its closure timestamp is owned by the lessons artifact.
- **How to spot regression.** `grep -rn "pending_actions\|act_approval\|current_phase: goal" agents/ skills/ commands/ templates/`. Also run the vocabulary check; it flags these by name.

### 3. Phase-isolation leaks

- **Where it shows up.** A phase agent's procedure claims to write into another phase's artifact. Common temptations: the `decider` "appending a note to `orientation.md`", the `actor` "fixing the latest decision row", a skill "patching the History row mid-iteration".
- **Why it's wrong.** [Constitution Article II](../memory/constitution.md) is the spine of the method — one phase, one writer. Cross-writes break `trace-loop`'s reconstruction, break adopter audit assumptions, and break the agent tool-list discipline that ensures phase agents only have the file-handles they need.
- **What we did about it.** The ownership matrix at [`skills/_shared/goal-state.md`](../skills/_shared/goal-state.md). The agent tool-list pin at [`scripts/check-tool-lists.sh`](../scripts/check-tool-lists.sh) so phase agents cannot be silently broadened to write outside their phase. The `goal-orchestrator` is the only writer of `goal-state.md` (its `tools:` list is `Read, Grep, Edit, Write`; everyone else has narrower writes against their own artifacts).
- **How to spot regression.** `bash scripts/check-tool-lists.sh` flags any agent whose `tools:` list drifts from the canonical roster. Manual: grep agent and skill files for the strings `orientation.md`, `decisions.md`, `goal-state.md` and confirm the only agent writing each is the one named in the ownership matrix.

### 4. History row written by the wrong actor

- **Where it shows up.** The `set-goal` skill being told to "append a row to `## History`" during an amend, even though `set-goal` owns body sections and the orchestrator owns `## History`. The `/goal:amend` and `/goal:start` amend paths both have to dispatch `goal-orchestrator` explicitly so the History row is written by the correct actor.
- **Why it's wrong.** `## History` is append-only by [`skills/_shared/goal-state.md` §"Ownership matrix"](../skills/_shared/goal-state.md) — owned exclusively by `goal-orchestrator`. If `set-goal` rewrites a row, auditability breaks: the same actor that mutates body sections also rewrites the change log, and the chain of custody is no longer trustworthy.
- **What we did about it.** Ownership matrix is unambiguous: `set-goal` owns body sections and creation-time frontmatter; `goal-orchestrator` owns `## History` and post-sign-off frontmatter. The amend commands (`/goal:amend`, `/goal:start <existing-slug>`) dispatch `goal-orchestrator` to record the amend row after `set-goal` finishes editing bodies.
- **How to spot regression.** `grep -rn "History\|## History" skills/set-goal/ commands/goal/amend.md commands/goal/start.md`. The only legitimate `## History` mentions in `set-goal` should be "preserves verbatim" or equivalent read-only language. Run `bash scripts/check-tool-lists.sh` to confirm `set-goal` has not silently been granted `Write` on the History section.

### 5. Trigger phrase collision

- **Where it shows up.** Two skills or commands claiming the same natural-language trigger. The hardest collision so far: `"set goal"` was simultaneously a Goal Loop intake trigger (for `set-goal`, the iteration-goal skill) and a session-goal activation trigger (for `activate-goal`, exposed as `/set-goal`).
- **Why it's wrong.** Triggers are how natural-language requests reach the right conductor. Collisions produce non-deterministic dispatch: the same phrase invokes different skills in different contexts. The user cannot debug it because the trigger phrase looks fine in the SKILL.md frontmatter.
- **What we did about it.** Broad triggers were trimmed in favour of specific ones — `set-goal` (the Goal Loop skill) triggers on `"set up a goal loop"`, `"start a goal loop"`, `"/goal:start"`; `activate-goal` (the session-goal skill) triggers on `"/set-goal"`, `"activate session goal"`. The user-visible `/set-goal` slash command maps unambiguously to the session-goal skill, with the rename rationale documented in [`AGENTS.md`](../AGENTS.md) §"Slash-command roster".
- **How to spot regression.** Diff the `description:` and trigger phrases across every `SKILL.md`: `grep -rn "description:" skills/*/SKILL.md`. Any phrase that appears in two descriptions is a candidate for collision; tighten both.

### 6. Path-rooted citations to overwritten files

- **Where it shows up.** Skill procedures that cite `orientation.md` as a History-row artifact path, agent prose that links to `orientation.md` from review files. The trap: `orientation.md` is overwritten each iteration; the previous content is rolled to `archive/orientation-<iso-timestamp>.md`. A citation that only names `orientation.md` cannot reconstruct earlier iterations.
- **Why it's wrong.** The audit trail's value is reconstructability. `trace-loop` walks History to reconstruct iteration N's reasoning. If iteration 3's History row points at `orientation.md` and the loop is now on iteration 7, the cited file is iteration 7's orientation, not iteration 3's. The trace is silently wrong.
- **What we did about it.** [`skills/orient/SKILL.md`](../skills/orient/SKILL.md) §"Update History" mandates that the History row cite **both** the current pointer (`orientation.md`) *and* the iteration-specific archive path (`archive/orientation-<iso-timestamp>.md`). The archive path is what `trace-loop` resolves when reconstructing past iterations. The `orient` skill enforces the archive-before-overwrite rule.
- **How to spot regression.** `grep -rn "orientation.md" goals/*/goal-state.md` (in adopter projects, conceptually) — every History row referencing orientation should cite an archive path alongside. In plugin docs: `grep -rn "archive/orientation" skills/ docs/` should show the convention reinforced wherever orientation is discussed.

### 7. Auto-loop in conductors

- **Where it shows up.** The `goal-loop` conductor skill or `/goal:run` slash command being tempted to dispatch the next iteration automatically when the current iteration's review records `outcome: continue`. The pull is strong because "continue" is the *most common* outcome, and avoiding a round-trip feels like a UX improvement.
- **Why it's wrong.** Auto-loop strips the human's tempo control. The user invokes `/goal:run`; they get one iteration with one set of human gates (goal-gate already signed, act-gate per iteration). If the conductor auto-loops, the human is now committed to N iterations without re-entry. That breaks [Article III](../memory/constitution.md) (Human Gates) in spirit — the gates fire, but the user has no breath between them to abandon.
- **What we did about it.** [`commands/goal/run.md`](../commands/goal/run.md) and [`skills/goal-loop/SKILL.md`](../skills/goal-loop/SKILL.md) are explicit: one iteration per invocation. The conductor reports the review outcome and **stops**. The user re-invokes for the next iteration. Documented as the "stop and hand back" rule in the conductor skill.
- **How to spot regression.** `grep -rn "dispatch.*observe\|next iteration\|auto.*loop" skills/goal-loop/ commands/goal/run.md`. Any wording suggesting the conductor self-dispatches after a `continue` outcome is the regression.

### 8. Boolean reversibility

- **Where it shows up.** Decision-template fields, decider prose, risk-scout commentary. A draft slipped in `reversible: true` / `reversible: false` despite the canonical encoding being `Y|N` (per the decision-template enum).
- **Why it's wrong.** `true|false` is a YAML boolean; `Y|N` is a single-character string. Downstream readers built against `Y|N` (the decision-template, the act-gate routing, the trace) silently fail or treat `true` as a truthy string rather than the boolean the author meant. Worse: the two encodings co-exist in two artifacts in the same goal folder and no human notices until a trace pass fails.
- **What we did about it.** Decision-template enum is `Y|N`. Forbidden-token sweep in [`scripts/check-vocabulary.sh`](../scripts/check-vocabulary.sh) flags `reversible: true` and `reversible: false` across `agents/`, `skills/`, `commands/`, `templates/`, `examples/`, `memory/`.
- **How to spot regression.** Run `bash scripts/check-vocabulary.sh`. Or grep `grep -rn "reversible:" agents/ skills/ templates/ examples/`; every match should be `Y` or `N`.

### 9. Plain-text artifact citations

- **Where it shows up.** Orientation files citing an observation as `observations/2026-05-16T10-00-00.md` in body prose rather than `[2026-05-16T10:00:00 observation](observations/2026-05-16T10-00-00.md)`. Review files citing decisions in plain text instead of Markdown links.
- **Why it's wrong.** Obsidian's graph view depends on backlinks; backlinks depend on `[link](path)` or `[[wikilink]]` form. Plain-text mentions are invisible to the graph, breaking the per-goal sub-graph that adopters rely on for navigation.
- **What we did about it.** [`docs/obsidian-compatibility.md`](obsidian-compatibility.md) pins the link-form contract. The check `scripts/check-obsidian.sh` covers the structural rules around link form, frontmatter, and tags. Artifact templates (`orientation-template.md`, `review-template.md`, `decision-template.md`) demonstrate Markdown links in their example bodies.
- **How to spot regression.** `bash scripts/check-obsidian.sh` from `plugin-v2/`. For a manual sweep: grep `grep -rn "observations/20" templates/ examples/` and confirm every match sits inside `[...](...)` brackets.

### 10. Pipe-in-cell tables

- **Where it shows up.** Agent or skill prose using a table cell like `| Verdict | <met | partial | unmet | blocked> |` — a literal pipe inside a cell, used to express an enum.
- **Why it's wrong.** Markdown tables treat `|` as a column separator. Obsidian's Reading View (and GitHub's renderer) break the row at the unescaped pipe — the table renders with one extra column per inner pipe, mangling alignment and silently truncating the row's visible content. The author sees the source rendering fine and the reader sees a wreck.
- **What we did about it.** Convention: enum values inside table cells use either an escape (`\|`) or a definition-list pattern instead of an inline pipe. Templates that show enums avoid pipe-in-cell. The pattern is reinforced in [`docs/obsidian-compatibility.md`](obsidian-compatibility.md) §"Authoring rules".
- **How to spot regression.** `grep -rn " | " templates/ skills/ agents/ docs/` is too noisy; instead, render the doc set in Obsidian Reading View as part of the release checklist (see [`release-checklist.md` §"Compatibility"](release-checklist.md)) and visually scan for broken tables. The structural Obsidian check `scripts/check-obsidian.sh` covers some cases but not all.

### 11. Dash-form datetimes in frontmatter

- **Where it shows up.** Frontmatter timestamps written as `created_at: 2026-05-16T10-00-00` (dashes between time components) instead of `created_at: 2026-05-16T10:00:00` (colons).
- **Why it's wrong.** Obsidian's Date & Time property type binds to ISO-8601 datetimes with `:` separators. Dash-form values are rendered as plain text, not parsed as datetimes, so Dataview queries like `WHERE updated_at < date(today)` silently exclude them. Filenames *do* use dashes (because `:` is illegal in many file systems); the divergence between filename and frontmatter is the source of confusion.
- **What we did about it.** [`docs/obsidian-compatibility.md`](obsidian-compatibility.md) §"Property type mapping" pins the rule: filenames use dashes, frontmatter uses colons. The schema at [`skills/_shared/goal-state.md`](../skills/_shared/goal-state.md) labels every timestamp `ISO-8601 timestamp` so the contract is explicit. `scripts/check-obsidian.sh` covers the frontmatter form.
- **How to spot regression.** Run `bash scripts/check-obsidian.sh`. Manual: `grep -rEn "created_at: [0-9]{4}-[0-9]{2}-[0-9]{2}T[0-9]{2}-" templates/ examples/` should return zero hits.

### 12. Skill-name collisions

- **Where it shows up.** Adding a new skill called `set-goal` when one already exists with that name. The plugin-v2 history caught this when the session-goal feature wanted a `set-goal` activation skill while the iteration-goal intake skill `set-goal` already existed.
- **Why it's wrong.** Skill folders under `skills/` are looked up by name. Two folders with the same name is a filesystem impossibility; near-collisions (one called `set-goal`, another called `setgoal`) are worse because they parse but route ambiguously.
- **What we did about it.** Renamed the session-goal skill to `activate-goal` (folder + frontmatter). The user-visible slash command stays `/set-goal`; only the backing skill folder is disambiguated. The rationale is recorded in [`AGENTS.md`](../AGENTS.md) §"Slash-command roster" and in the changelog entry that introduced the rename.
- **How to spot regression.** `ls skills/` and confirm every folder name is unique and distinct from any phase-skill name. When introducing a new skill, search `grep -rn "<new-skill-name>" skills/ commands/ agents/ docs/` for prior uses of the name. Renames are a MAJOR-bump concern (per [`maintenance.md` §"What counts as a breaking change"](maintenance.md)) — collide-then-rename is much costlier after release than before.

### 13. Forbidden command paths

- **Where it shows up.** Adapter docs or skill prose referencing slash commands that don't exist — `/goal:set` (correct: `/goal:start`), `/goal:show` (no such command). Sometimes copied from an earlier draft or from a sibling plugin's namespace.
- **Why it's wrong.** Users follow the doc, hit the broken command, lose trust in the doc set. Adapters (Codex, Cursor) cannot expose commands that don't exist in the source — the parity check fails silently because adapter readers cannot grep the plugin manifest from inside the adapter.
- **What we did about it.** [`scripts/check-vocabulary.sh`](../scripts/check-vocabulary.sh) flags `/goal:set` explicitly. The slash-command roster in [`AGENTS.md`](../AGENTS.md) §"Slash-command roster" is the single source of truth; adapter docs cite it rather than re-list. The plugin manifest at [`.claude-plugin/plugin.json`](../.claude-plugin/plugin.json) is the machine-readable register.
- **How to spot regression.** Run `bash scripts/check-vocabulary.sh`. Manual: `grep -rn "/goal:" docs/ .codex/ .cursor/` and reconcile every match against the manifest's `commands` list.

### 14. Constitutional restatement in prose

- **Where it shows up.** A new skill or agent that re-states an Article ("the act gate is non-negotiable; the human must approve every irreversible action; …") in its own words rather than citing the article by reference.
- **Why it's wrong.** Restatement drifts. Six months later, the constitution is amended; the restatement is not. Adopters reading the agent file see the stale paraphrase and follow it instead of the amended source. By [`maintenance.md` §"What counts as a breaking change"](maintenance.md), wording changes inside Articles I–III, VIII, and X are MAJOR-bumping precisely because adopters audit their fork against the constitution — but only the constitution; nobody audits paraphrases.
- **What we did about it.** Convention: skill and agent files **cite** the constitution by article number and link to [`memory/constitution.md`](../memory/constitution.md). They do not re-state. The improvement-strategy doc reinforces this in [`improvement-strategy.md` §"Accepting a new skill"](improvement-strategy.md#accepting-a-new-skill) — "Does the skill avoid re-implementing the constitution or the method in prose? (Reference, don't restate.)"
- **How to spot regression.** `grep -rn "non-negotiable\|Article" agents/ skills/` — every match should be a citation to the constitution, not a fresh paraphrase. If a paraphrase is necessary for context, the citation must be in the same paragraph.

---

## How this catalogue is maintained

Add a new entry every time a review catches drift that wasn't covered above. The entry must name: the file or surface where it showed up, the contract or check that resists it, and the grep query or script that catches a regression. Entries are append-only — never delete or renumber. A retired anti-pattern (one whose resistance is now structural enough that regression is impossible) gets a `> **Retired in v<X>.<Y>.<Z>.**` note at the top of its entry; the entry stays for adopters on older versions who still see the failure mode.

## See also

- [`improvement-strategy.md`](improvement-strategy.md) — the strategic anti-patterns (auto-merge, scheduler daemon, SaaS, etc.). This file covers the tactical ones.
- [`maintenance.md`](maintenance.md) — the defensive contract that some of these checks gate.
- [`skills/_shared/goal-state.md`](../skills/_shared/goal-state.md) — the schema and ownership matrix many entries cite.
- [`method.md`](method.md) §"Naming reference" — the locked vocabulary.
- [`memory/constitution.md`](../memory/constitution.md) — the articles every regression eventually traces back to.
- [`scripts/check-vocabulary.sh`](../scripts/check-vocabulary.sh), [`scripts/check-tool-lists.sh`](../scripts/check-tool-lists.sh), [`scripts/check-obsidian.sh`](../scripts/check-obsidian.sh), [`scripts/check-frontmatter.sh`](../scripts/check-frontmatter.sh) — the machine-checkable resistance layer.
