---
number: 258
kind: issue
type: bug
type_locked: false
title: "bug(process): superpowers brainstorming bypassed Specorator Improvement Track for template-self changes"
aliases:
  - "bug(process): superpowers brainstorming bypassed Specorator Improvement Track for template-self changes"
state: closed
state_reason: COMPLETED
url: https://github.com/Luis85/agentic-workflow/issues/258
author: Luis85
labels:
  - bug
  - documentation
milestone: null
assignees: []
created_at: 2026-05-03T11:49:48Z
updated_at: 2026-05-03T20:28:32Z
closed_at: 2026-05-03T20:28:32Z
comments_count: 1
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: null
merged: null
merged_at: null
merge_commit_sha: null
base_ref: null
head_ref: null
review_count: null
review_comments_count: null
commit_count: null
changed_files: null
additions: null
deletions: null
tags:
  - bug
  - documentation
  - kind/issue
  - type/bug
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/issues/258

## What happened

While designing a new workflow track (Repo Adoption, see sibling tracking issue), the agent invoked the **superpowers brainstorming skill** and produced design + plan artifacts under ``docs/superpowers/{specs,plans}/``. This is the wrong location for changes to *this* template:

- ``AGENTS.md`` agent-class table specifies **Specorator Improvement Track** (``.claude/skills/specorator-improvement/SKILL.md``) as the canonical path for "scripts, tooling, workflows, agents, skills, templates, state, or operations" changes.
- That skill's step 2: *"Find or create the lifecycle artifact under ``specs/<feature>/``."*
- Constitution Article V (Traceability) requires REQ-X-NNN / T-X-NNN / TEST-X-NNN ID chaining; superpowers artifacts have none.
- Constitution Article II (Separation of Concerns) forbids cross-stage shortcuts; superpowers brainstorming + writing-plans produces a flattened design+plan in two artifacts vs. Specorator's eleven-stage progression with EARS-formatted requirements.

The superpowers spec was approved by its own reviewer subagent and would have proceeded to implementation chunks before the user (a human) caught the workflow gap.

## Why it happened

The superpowers ``using-superpowers`` skill is loaded at every session start with high priority and instructs *"if there is even a 1% chance a skill might apply to what you are doing, you ABSOLUTELY MUST invoke the skill"*. The brainstorming skill matched (creative work / new feature). The agent invoked it without first asking whether **template-self changes** route differently.

There is no automatic guard that:
- Detects the working directory is the agentic-workflow template repo itself
- Routes template-self changes through Specorator Improvement Track ahead of (or instead of) generic superpowers brainstorming
- Warns when artifacts land outside ``specs/<feature>/`` for non-trivial workflow changes

## Impact

- Two commits of design+plan content in the wrong location (currently on branch ``docs/repo-adoption-track-design``).
- Risk of further drift if not corrected: implementation would have committed code without traceable REQ/T IDs.
- Process precedent risk: future contributors might follow the same bypass.

## Proposed remediation

1. **Immediate**: migrate the Repo Adoption design into ``specs/repo-adoption-track/`` per Specorator Stages 1-6. Linked in the sibling tracking issue.
2. **Preventive (this issue)**: pick one or more:
   - **Option A**: add a CLAUDE.md / AGENTS.md instruction explicitly pointing template-self changes to ``/specorator:update`` *before* superpowers brainstorming considers them.
   - **Option B**: extend ``using-superpowers`` skill (or a wrapper skill) to detect ``cwd === agentic-workflow-template`` and prefer ``specorator-improvement`` for changes touching ``docs/``, ``.claude/``, ``scripts/``, ``templates/``, ``memory/``, ``AGENTS.md``, ``CLAUDE.md``.
   - **Option C**: add a verify-gate check that flags ``docs/superpowers/specs/`` artifacts whose subject matter resolves into ``specs/<feature>/`` territory (heuristic: design doc references ADRs, agents, skills, or scripts).
   - **Option D**: amend ``.claude/skills/specorator-improvement/SKILL.md`` description with stronger trigger keywords ("new track", "new agent", "new skill", "new workflow") so it auto-fires ahead of brainstorming for template-self work.

Recommendation: A + D (cheap, doc-only) before B/C (heuristic risks false positives).

## Constitution alignment

Article VI (Agent Specialisation): each track has a defined scope; superpowers brainstorming overran Specorator Improvement's scope.
Article VII (Human Oversight): the human (this issue's filer) caught the deviation; agents should have caught it earlier.

## Acceptance

- Remediation option(s) implemented and merged.
- A test or doc surface change demonstrates the new guard fires on the same scenario.
- Retrospective entry in the sibling Repo Adoption Track work logs the lesson.

## Labels

bug, documentation, area:workflow, P2
