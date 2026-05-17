---
title: "EXAMPLE — Session goal — draft-q3-priorities"
folder: session-goals
slug: draft-q3-priorities
intent: "Draft the Q3 priorities document so it is ready to share with the team for review."
success_criterion: "docs/planning/q3-priorities.md exists, lists 3–5 priorities, and each priority names at least one risk and one stop-condition the team can verify."
stop_condition: "I have a saved docs/planning/q3-priorities.md with 3–5 priorities, each with a named risk and stop-condition, and I have read the file end-to-end once."
anti_goals:
  - "Do not open any GitHub issues. Surface candidate issues as bullets at the bottom of the document instead."
  - "Do not edit anything outside docs/planning/."
  - "Do not assign owners or dates — that happens in the next session with the team."
time_budget: "90m"
reversibility: mostly_reversible
status: draft
created_at: 2026-05-16T09:00:00Z
activated_at: null
tool: claude-code
example: true
---

# Session goal — draft-q3-priorities

> [!warning] Example only — do not consume
> Reference shape for `/create-goal` output. Used by the [`create-goal`](../skills/create-goal/SKILL.md) skill as a worked illustration; do not point `/set-goal` at this file directly. To use it, copy under `session-goals/<your-slug>.md`, strip the `example: true` frontmatter line and this body notice, and adjust to your scenario.

## Intent

Draft the Q3 priorities document so it is ready to share with the team for review tomorrow. The session is about getting a coherent first draft on disk — not building consensus, not assigning owners, and not slicing into tickets. Those happen later, with the team.

## Success criterion

`docs/planning/q3-priorities.md` exists, lists 3–5 priorities, and each priority names at least one risk and one stop-condition the team can verify. An outside reader can open the file and mark each priority as well-formed or not without consulting me.

## Stop condition

I have a saved `docs/planning/q3-priorities.md` with 3–5 priorities, each with a named risk and stop-condition, and I have read the file end-to-end once. The native `/goal` command holds the assistant in the session until this is true. `/set-goal --clear` is the manual escape hatch.

## Anti-goals

- Do not open any GitHub issues. Surface candidate issues as bullets at the bottom of the document instead.
- Do not edit anything outside `docs/planning/`.
- Do not assign owners or dates — that happens in the next session with the team.

## Time budget

`90m`. The session typically takes about ninety minutes; the assistant surfaces elapsed time at the thirty-, sixty-, and eighty-minute marks. The stop condition is authoritative — the budget is informational.

## Reversibility note

`mostly_reversible`. All work lands as local markdown edits under `docs/planning/`. No git push, no public post, no external communication. If the draft turns out to be wrong, the worst case is reverting the file and starting over.

## Activation notes

(Empty until `/set-goal draft-q3-priorities` activates this goal. After activation:)

- Activated at: `<ISO-8601>`
- Mechanism: `native-goal-command` (Claude Code) / `session-goal-md` (Codex) / `cursor-rule` (Cursor)
- Cleared at: `null` (set when `/set-goal --clear` runs)
