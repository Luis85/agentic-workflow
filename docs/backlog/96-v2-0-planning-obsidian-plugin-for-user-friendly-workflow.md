---
number: 96
kind: issue
type: issue
type_locked: false
title: "feat: Obsidian plugin for user-friendly workflow installation and execution"
aliases:
  - "feat: Obsidian plugin for user-friendly workflow installation and execution"
  - "v2.0 planning: Obsidian plugin for user-friendly workflow installation and execution"
state: open
state_reason: null
url: https://github.com/Luis85/agentic-workflow/issues/96
author: Luis85
labels:
  - roadmap
  - P3
  - roadmap:obsidian-plugin
milestone: null
assignees: []
created_at: 2026-05-01T09:09:03Z
updated_at: 2026-05-09T12:00:35Z
closed_at: null
comments_count: 0
events_count: 5
locked: false
feature_slug: null
stage: null
roadmap_status: planned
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
  - roadmap
  - P3
  - roadmap:obsidian-plugin
  - kind/issue
  - type/issue
  - status/planned
---

Source: https://github.com/Luis85/agentic-workflow/issues/96

## Purpose

Track and formulate the v2.0 direction before adding implementation artifacts to the repository.

## Concept

v2.0 should explore an Obsidian plugin that makes the agentic workflow template easier to install, understand, run, and maintain inside a user's Obsidian vault.

The plugin would not replace the repository workflow. Instead, it should consume released packages, versions, or published template artifacts from this repo and install them into a user's vault in a controlled, user-friendly way.

## Product Idea

Create an Obsidian plugin that:

- installs the workflow template into a user's vault without requiring manual copying or repo familiarity;
- relies on released versions of `agentic-workflow` rather than unstable working-tree content;
- supports updates or migrations between released template versions;
- provides a clear UI for starting and executing the process;
- helps users interface with agents from within Obsidian;
- lets users consume, review, and further edit generated workflow outputs in their vault;
- keeps artifacts compatible with the repository's spec-driven workflow, traceability, quality gates, and stage model.

## Initial Scope Areas

### Template installation

- Select a released `agentic-workflow` version.
- Install required folders, templates, docs, and configuration into a vault.
- Detect existing installations and avoid overwriting user work without confirmation.
- Track installed version and local customizations.

### Versioning and updates

- Use published releases/packages as the source of truth.
- Provide upgrade paths between versions.
- Surface changelogs and migration notes.
- Support dry-run/update previews before modifying vault files.

### Workflow UI

- Offer an approachable interface for the stage-based workflow.
- Show current stage, required inputs, expected outputs, and quality gates.
- Guide users through creating or editing specs, workflow state, decisions, tasks, and review artifacts.
- Make the process understandable without requiring users to read the full repository first.

### Agent interface

- Provide a user-friendly way to invoke or coordinate with agents.
- Present agent outputs inside Obsidian in editable Markdown form.
- Preserve traceability IDs, workflow-state updates, clarifications, and handoffs.
- Keep humans in control of acceptance, escalation, and state transitions.

### Artifact consumption and editing

- Make generated outputs easy to inspect, refine, link, and continue editing in Obsidian.
- Use Obsidian-native affordances where useful: notes, links, panes, commands, settings, and file navigation.
- Keep artifacts portable Markdown rather than plugin-locked data where possible.

## Open Questions

- What is the minimum useful v2.0 plugin scope: installer only, workflow runner, agent interface, or all three?
- Should the plugin install the whole template or a project-specific subset?
- What should be packaged and released by this repo for plugin consumption?
- How should vault-local customizations be preserved across updates?
- How should the plugin represent workflow state and stage transitions in the UI?
- Which agent runtimes or tools should the plugin integrate with first?
- What security and privacy constraints apply when agents read or write vault content?
- Should this plugin live in this repository, a sibling repository, or a generated package?
- What acceptance criteria define a successful v2.0 alpha?

## Candidate Milestones

1. Define v2.0 product brief and constraints.
2. Decide packaging/release model for template artifacts.
3. Specify Obsidian plugin UX and command model.
4. Prototype installer flow against a released template bundle.
5. Prototype workflow-state UI and stage navigation.
6. Prototype agent-output import/edit/review loop.
7. Define migration/update behavior.
8. Ship alpha plugin with documentation and example vault flow.

## Notes

This issue is intentionally a planning container. Implementation should wait until the v2.0 direction, scope, and acceptance criteria are formulated clearly enough to add repo artifacts through the normal workflow.
