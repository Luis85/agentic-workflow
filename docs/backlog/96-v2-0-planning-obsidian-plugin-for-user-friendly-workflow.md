---
number: 96
kind: issue
type: issue
type_locked: false
title: "v2.0 planning: Obsidian plugin for user-friendly workflow installation and execution"
aliases:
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
updated_at: 2026-05-05T18:48:39Z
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

# v2.0 planning: Obsidian plugin for user-friendly workflow installation and execution

Source: https://github.com/Luis85/agentic-workflow/issues/96

## Body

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

## Comments
_No comments._

## Issue Events

```json
[
  {
    "id": 25189816605,
    "node_id": "LE_lADOSNUxQM8AAAABBBiBWs8AAAAF3W4ZHQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25189816605",
    "actor": {
      "login": "Luis85",
      "id": 3923861,
      "node_id": "MDQ6VXNlcjM5MjM4NjE=",
      "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
      "gravatar_id": "",
      "url": "https://api.github.com/users/Luis85",
      "html_url": "https://github.com/Luis85",
      "followers_url": "https://api.github.com/users/Luis85/followers",
      "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
      "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
      "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
      "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
      "organizations_url": "https://api.github.com/users/Luis85/orgs",
      "repos_url": "https://api.github.com/users/Luis85/repos",
      "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
      "received_events_url": "https://api.github.com/users/Luis85/received_events",
      "type": "User",
      "user_view_type": "public",
      "site_admin": false
    },
    "event": "labeled",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-05-05T18:48:39Z",
    "label": {
      "name": "roadmap:obsidian-plugin",
      "color": "22d3ee"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/96",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/96/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/96/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/96/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/96",
      "id": 4363682138,
      "node_id": "I_kwDOSNUxQM8AAAABBBiBWg",
      "number": 96,
      "title": "v2.0 planning: Obsidian plugin for user-friendly workflow installation and execution",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "labels": [
        {
          "id": 10832181916,
          "node_id": "LA_kwDOSNUxQM8AAAAChaX6nA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap",
          "name": "roadmap",
          "color": "5319e7",
          "default": false,
          "description": "Roadmap epic / version-tracking issue"
        },
        {
          "id": 10845759385,
          "node_id": "LA_kwDOSNUxQM8AAAAChnUnmQ",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P3",
          "name": "P3",
          "color": "fbca04",
          "default": false,
          "description": "Medium / planned, can wait"
        },
        {
          "id": 10872208529,
          "node_id": "LA_kwDOSNUxQM8AAAACiAi8kQ",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:obsidian-plugin",
          "name": "roadmap:obsidian-plugin",
          "color": "22d3ee",
          "default": false,
          "description": "v2.0 Obsidian plugin — install and run the workflow inside a vault from released versions"
        }
      ],
      "state": "open",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 0,
      "created_at": "2026-05-01T09:09:03Z",
      "updated_at": "2026-05-05T18:48:39Z",
      "closed_at": null,
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "sub_issues_summary": {
        "total": 0,
        "completed": 0,
        "percent_completed": 0
      },
      "issue_dependencies_summary": {
        "blocked_by": 0,
        "total_blocked_by": 0,
        "blocking": 0,
        "total_blocking": 0
      },
      "body": "## Purpose\n\nTrack and formulate the v2.0 direction before adding implementation artifacts to the repository.\n\n## Concept\n\nv2.0 should explore an Obsidian plugin that makes the agentic workflow template easier to install, understand, run, and maintain inside a user's Obsidian vault.\n\nThe plugin would not replace the repository workflow. Instead, it should consume released packages, versions, or published template artifacts from this repo and install them into a user's vault in a controlled, user-friendly way.\n\n## Product Idea\n\nCreate an Obsidian plugin that:\n\n- installs the workflow template into a user's vault without requiring manual copying or repo familiarity;\n- relies on released versions of `agentic-workflow` rather than unstable working-tree content;\n- supports updates or migrations between released template versions;\n- provides a clear UI for starting and executing the process;\n- helps users interface with agents from within Obsidian;\n- lets users consume, review, and further edit generated workflow outputs in their vault;\n- keeps artifacts compatible with the repository's spec-driven workflow, traceability, quality gates, and stage model.\n\n## Initial Scope Areas\n\n### Template installation\n\n- Select a released `agentic-workflow` version.\n- Install required folders, templates, docs, and configuration into a vault.\n- Detect existing installations and avoid overwriting user work without confirmation.\n- Track installed version and local customizations.\n\n### Versioning and updates\n\n- Use published releases/packages as the source of truth.\n- Provide upgrade paths between versions.\n- Surface changelogs and migration notes.\n- Support dry-run/update previews before modifying vault files.\n\n### Workflow UI\n\n- Offer an approachable interface for the stage-based workflow.\n- Show current stage, required inputs, expected outputs, and quality gates.\n- Guide users through creating or editing specs, workflow state, decisions, tasks, and review artifacts.\n- Make the process understandable without requiring users to read the full repository first.\n\n### Agent interface\n\n- Provide a user-friendly way to invoke or coordinate with agents.\n- Present agent outputs inside Obsidian in editable Markdown form.\n- Preserve traceability IDs, workflow-state updates, clarifications, and handoffs.\n- Keep humans in control of acceptance, escalation, and state transitions.\n\n### Artifact consumption and editing\n\n- Make generated outputs easy to inspect, refine, link, and continue editing in Obsidian.\n- Use Obsidian-native affordances where useful: notes, links, panes, commands, settings, and file navigation.\n- Keep artifacts portable Markdown rather than plugin-locked data where possible.\n\n## Open Questions\n\n- What is the minimum useful v2.0 plugin scope: installer only, workflow runner, agent interface, or all three?\n- Should the plugin install the whole template or a project-specific subset?\n- What should be packaged and released by this repo for plugin consumption?\n- How should vault-local customizations be preserved across updates?\n- How should the plugin represent workflow state and stage transitions in the UI?\n- Which agent runtimes or tools should the plugin integrate with first?\n- What security and privacy constraints apply when agents read or write vault content?\n- Should this plugin live in this repository, a sibling repository, or a generated package?\n- What acceptance criteria define a successful v2.0 alpha?\n\n## Candidate Milestones\n\n1. Define v2.0 product brief and constraints.\n2. Decide packaging/release model for template artifacts.\n3. Specify Obsidian plugin UX and command model.\n4. Prototype installer flow against a released template bundle.\n5. Prototype workflow-state UI and stage navigation.\n6. Prototype agent-output import/edit/review loop.\n7. Define migration/update behavior.\n8. Ship alpha plugin with documentation and example vault flow.\n\n## Notes\n\nThis issue is intentionally a planning container. Implementation should wait until the v2.0 direction, scope, and acceptance criteria are formulated clearly enough to add repo artifacts through the normal workflow.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/96/reactions",
        "total_count": 0,
        "+1": 0,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/96/timeline",
      "performed_via_github_app": {
        "id": 1144995,
        "client_id": "Iv23liVemv8A9if9v0F2",
        "slug": "chatgpt-codex-connector",
        "node_id": "A_kwHOAOQ6Gs4AEXij",
        "owner": {
          "login": "openai",
          "id": 14957082,
          "node_id": "MDEyOk9yZ2FuaXphdGlvbjE0OTU3MDgy",
          "avatar_url": "https://avatars.githubusercontent.com/u/14957082?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/openai",
          "html_url": "https://github.com/openai",
          "followers_url": "https://api.github.com/users/openai/followers",
          "following_url": "https://api.github.com/users/openai/following{/other_user}",
          "gists_url": "https://api.github.com/users/openai/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/openai/starred{/owner}{/repo}",
          "subscriptions_url": "https://api.github.com/users/openai/subscriptions",
          "organizations_url": "https://api.github.com/users/openai/orgs",
          "repos_url": "https://api.github.com/users/openai/repos",
          "events_url": "https://api.github.com/users/openai/events{/privacy}",
          "received_events_url": "https://api.github.com/users/openai/received_events",
          "type": "Organization",
          "user_view_type": "public",
          "site_admin": false
        },
        "name": "ChatGPT Codex Connector",
        "description": "Bring ChatGPT and Codex to your GitHub repositories.",
        "external_url": "https://www.chatgpt.com",
        "html_url": "https://github.com/apps/chatgpt-codex-connector",
        "created_at": "2025-02-14T01:37:05Z",
        "updated_at": "2026-04-20T16:37:15Z",
        "permissions": {
          "actions": "write",
          "checks": "read",
          "contents": "write",
          "emails": "read",
          "issues": "write",
          "metadata": "read",
          "pull_requests": "write",
          "statuses": "read",
          "workflows": "write"
        },
        "events": [
          "check_run",
          "check_suite",
          "commit_comment",
          "issues",
          "issue_comment",
          "pull_request",
          "pull_request_review",
          "pull_request_review_comment",
          "pull_request_review_thread",
          "repository",
          "status",
          "sub_issues"
        ]
      },
      "state_reason": null,
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25113521647,
    "node_id": "LE_lADOSNUxQM8AAAABBBiBWs8AAAAF2OHt7w",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25113521647",
    "actor": {
      "login": "Luis85",
      "id": 3923861,
      "node_id": "MDQ6VXNlcjM5MjM4NjE=",
      "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
      "gravatar_id": "",
      "url": "https://api.github.com/users/Luis85",
      "html_url": "https://github.com/Luis85",
      "followers_url": "https://api.github.com/users/Luis85/followers",
      "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
      "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
      "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
      "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
      "organizations_url": "https://api.github.com/users/Luis85/orgs",
      "repos_url": "https://api.github.com/users/Luis85/repos",
      "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
      "received_events_url": "https://api.github.com/users/Luis85/received_events",
      "type": "User",
      "user_view_type": "public",
      "site_admin": false
    },
    "event": "labeled",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-05-03T22:37:29Z",
    "label": {
      "name": "roadmap",
      "color": "5319e7"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/96",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/96/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/96/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/96/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/96",
      "id": 4363682138,
      "node_id": "I_kwDOSNUxQM8AAAABBBiBWg",
      "number": 96,
      "title": "v2.0 planning: Obsidian plugin for user-friendly workflow installation and execution",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "labels": [
        {
          "id": 10832181916,
          "node_id": "LA_kwDOSNUxQM8AAAAChaX6nA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap",
          "name": "roadmap",
          "color": "5319e7",
          "default": false,
          "description": "Roadmap epic / version-tracking issue"
        },
        {
          "id": 10845759385,
          "node_id": "LA_kwDOSNUxQM8AAAAChnUnmQ",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P3",
          "name": "P3",
          "color": "fbca04",
          "default": false,
          "description": "Medium / planned, can wait"
        },
        {
          "id": 10872208529,
          "node_id": "LA_kwDOSNUxQM8AAAACiAi8kQ",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:obsidian-plugin",
          "name": "roadmap:obsidian-plugin",
          "color": "22d3ee",
          "default": false,
          "description": "v2.0 Obsidian plugin — install and run the workflow inside a vault from released versions"
        }
      ],
      "state": "open",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 0,
      "created_at": "2026-05-01T09:09:03Z",
      "updated_at": "2026-05-05T18:48:39Z",
      "closed_at": null,
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "sub_issues_summary": {
        "total": 0,
        "completed": 0,
        "percent_completed": 0
      },
      "issue_dependencies_summary": {
        "blocked_by": 0,
        "total_blocked_by": 0,
        "blocking": 0,
        "total_blocking": 0
      },
      "body": "## Purpose\n\nTrack and formulate the v2.0 direction before adding implementation artifacts to the repository.\n\n## Concept\n\nv2.0 should explore an Obsidian plugin that makes the agentic workflow template easier to install, understand, run, and maintain inside a user's Obsidian vault.\n\nThe plugin would not replace the repository workflow. Instead, it should consume released packages, versions, or published template artifacts from this repo and install them into a user's vault in a controlled, user-friendly way.\n\n## Product Idea\n\nCreate an Obsidian plugin that:\n\n- installs the workflow template into a user's vault without requiring manual copying or repo familiarity;\n- relies on released versions of `agentic-workflow` rather than unstable working-tree content;\n- supports updates or migrations between released template versions;\n- provides a clear UI for starting and executing the process;\n- helps users interface with agents from within Obsidian;\n- lets users consume, review, and further edit generated workflow outputs in their vault;\n- keeps artifacts compatible with the repository's spec-driven workflow, traceability, quality gates, and stage model.\n\n## Initial Scope Areas\n\n### Template installation\n\n- Select a released `agentic-workflow` version.\n- Install required folders, templates, docs, and configuration into a vault.\n- Detect existing installations and avoid overwriting user work without confirmation.\n- Track installed version and local customizations.\n\n### Versioning and updates\n\n- Use published releases/packages as the source of truth.\n- Provide upgrade paths between versions.\n- Surface changelogs and migration notes.\n- Support dry-run/update previews before modifying vault files.\n\n### Workflow UI\n\n- Offer an approachable interface for the stage-based workflow.\n- Show current stage, required inputs, expected outputs, and quality gates.\n- Guide users through creating or editing specs, workflow state, decisions, tasks, and review artifacts.\n- Make the process understandable without requiring users to read the full repository first.\n\n### Agent interface\n\n- Provide a user-friendly way to invoke or coordinate with agents.\n- Present agent outputs inside Obsidian in editable Markdown form.\n- Preserve traceability IDs, workflow-state updates, clarifications, and handoffs.\n- Keep humans in control of acceptance, escalation, and state transitions.\n\n### Artifact consumption and editing\n\n- Make generated outputs easy to inspect, refine, link, and continue editing in Obsidian.\n- Use Obsidian-native affordances where useful: notes, links, panes, commands, settings, and file navigation.\n- Keep artifacts portable Markdown rather than plugin-locked data where possible.\n\n## Open Questions\n\n- What is the minimum useful v2.0 plugin scope: installer only, workflow runner, agent interface, or all three?\n- Should the plugin install the whole template or a project-specific subset?\n- What should be packaged and released by this repo for plugin consumption?\n- How should vault-local customizations be preserved across updates?\n- How should the plugin represent workflow state and stage transitions in the UI?\n- Which agent runtimes or tools should the plugin integrate with first?\n- What security and privacy constraints apply when agents read or write vault content?\n- Should this plugin live in this repository, a sibling repository, or a generated package?\n- What acceptance criteria define a successful v2.0 alpha?\n\n## Candidate Milestones\n\n1. Define v2.0 product brief and constraints.\n2. Decide packaging/release model for template artifacts.\n3. Specify Obsidian plugin UX and command model.\n4. Prototype installer flow against a released template bundle.\n5. Prototype workflow-state UI and stage navigation.\n6. Prototype agent-output import/edit/review loop.\n7. Define migration/update behavior.\n8. Ship alpha plugin with documentation and example vault flow.\n\n## Notes\n\nThis issue is intentionally a planning container. Implementation should wait until the v2.0 direction, scope, and acceptance criteria are formulated clearly enough to add repo artifacts through the normal workflow.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/96/reactions",
        "total_count": 0,
        "+1": 0,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/96/timeline",
      "performed_via_github_app": {
        "id": 1144995,
        "client_id": "Iv23liVemv8A9if9v0F2",
        "slug": "chatgpt-codex-connector",
        "node_id": "A_kwHOAOQ6Gs4AEXij",
        "owner": {
          "login": "openai",
          "id": 14957082,
          "node_id": "MDEyOk9yZ2FuaXphdGlvbjE0OTU3MDgy",
          "avatar_url": "https://avatars.githubusercontent.com/u/14957082?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/openai",
          "html_url": "https://github.com/openai",
          "followers_url": "https://api.github.com/users/openai/followers",
          "following_url": "https://api.github.com/users/openai/following{/other_user}",
          "gists_url": "https://api.github.com/users/openai/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/openai/starred{/owner}{/repo}",
          "subscriptions_url": "https://api.github.com/users/openai/subscriptions",
          "organizations_url": "https://api.github.com/users/openai/orgs",
          "repos_url": "https://api.github.com/users/openai/repos",
          "events_url": "https://api.github.com/users/openai/events{/privacy}",
          "received_events_url": "https://api.github.com/users/openai/received_events",
          "type": "Organization",
          "user_view_type": "public",
          "site_admin": false
        },
        "name": "ChatGPT Codex Connector",
        "description": "Bring ChatGPT and Codex to your GitHub repositories.",
        "external_url": "https://www.chatgpt.com",
        "html_url": "https://github.com/apps/chatgpt-codex-connector",
        "created_at": "2025-02-14T01:37:05Z",
        "updated_at": "2026-04-20T16:37:15Z",
        "permissions": {
          "actions": "write",
          "checks": "read",
          "contents": "write",
          "emails": "read",
          "issues": "write",
          "metadata": "read",
          "pull_requests": "write",
          "statuses": "read",
          "workflows": "write"
        },
        "events": [
          "check_run",
          "check_suite",
          "commit_comment",
          "issues",
          "issue_comment",
          "pull_request",
          "pull_request_review",
          "pull_request_review_comment",
          "pull_request_review_thread",
          "repository",
          "status",
          "sub_issues"
        ]
      },
      "state_reason": null,
      "pinned_comment": null
    },
    "performed_via_github_app": {
      "id": 1144995,
      "client_id": "Iv23liVemv8A9if9v0F2",
      "slug": "chatgpt-codex-connector",
      "node_id": "A_kwHOAOQ6Gs4AEXij",
      "owner": {
        "login": "openai",
        "id": 14957082,
        "node_id": "MDEyOk9yZ2FuaXphdGlvbjE0OTU3MDgy",
        "avatar_url": "https://avatars.githubusercontent.com/u/14957082?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/openai",
        "html_url": "https://github.com/openai",
        "followers_url": "https://api.github.com/users/openai/followers",
        "following_url": "https://api.github.com/users/openai/following{/other_user}",
        "gists_url": "https://api.github.com/users/openai/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/openai/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/openai/subscriptions",
        "organizations_url": "https://api.github.com/users/openai/orgs",
        "repos_url": "https://api.github.com/users/openai/repos",
        "events_url": "https://api.github.com/users/openai/events{/privacy}",
        "received_events_url": "https://api.github.com/users/openai/received_events",
        "type": "Organization",
        "user_view_type": "public",
        "site_admin": false
      },
      "name": "ChatGPT Codex Connector",
      "description": "Bring ChatGPT and Codex to your GitHub repositories.",
      "external_url": "https://www.chatgpt.com",
      "html_url": "https://github.com/apps/chatgpt-codex-connector",
      "created_at": "2025-02-14T01:37:05Z",
      "updated_at": "2026-04-20T16:37:15Z",
      "permissions": {
        "actions": "write",
        "checks": "read",
        "contents": "write",
        "emails": "read",
        "issues": "write",
        "metadata": "read",
        "pull_requests": "write",
        "statuses": "read",
        "workflows": "write"
      },
      "events": [
        "check_run",
        "check_suite",
        "commit_comment",
        "issues",
        "issue_comment",
        "pull_request",
        "pull_request_review",
        "pull_request_review_comment",
        "pull_request_review_thread",
        "repository",
        "status",
        "sub_issues"
      ]
    }
  },
  {
    "id": 25113521637,
    "node_id": "LE_lADOSNUxQM8AAAABBBiBWs8AAAAF2OHt5Q",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25113521637",
    "actor": {
      "login": "Luis85",
      "id": 3923861,
      "node_id": "MDQ6VXNlcjM5MjM4NjE=",
      "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
      "gravatar_id": "",
      "url": "https://api.github.com/users/Luis85",
      "html_url": "https://github.com/Luis85",
      "followers_url": "https://api.github.com/users/Luis85/followers",
      "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
      "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
      "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
      "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
      "organizations_url": "https://api.github.com/users/Luis85/orgs",
      "repos_url": "https://api.github.com/users/Luis85/repos",
      "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
      "received_events_url": "https://api.github.com/users/Luis85/received_events",
      "type": "User",
      "user_view_type": "public",
      "site_admin": false
    },
    "event": "labeled",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-05-03T22:37:29Z",
    "label": {
      "name": "P3",
      "color": "fbca04"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/96",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/96/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/96/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/96/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/96",
      "id": 4363682138,
      "node_id": "I_kwDOSNUxQM8AAAABBBiBWg",
      "number": 96,
      "title": "v2.0 planning: Obsidian plugin for user-friendly workflow installation and execution",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "labels": [
        {
          "id": 10832181916,
          "node_id": "LA_kwDOSNUxQM8AAAAChaX6nA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap",
          "name": "roadmap",
          "color": "5319e7",
          "default": false,
          "description": "Roadmap epic / version-tracking issue"
        },
        {
          "id": 10845759385,
          "node_id": "LA_kwDOSNUxQM8AAAAChnUnmQ",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P3",
          "name": "P3",
          "color": "fbca04",
          "default": false,
          "description": "Medium / planned, can wait"
        },
        {
          "id": 10872208529,
          "node_id": "LA_kwDOSNUxQM8AAAACiAi8kQ",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:obsidian-plugin",
          "name": "roadmap:obsidian-plugin",
          "color": "22d3ee",
          "default": false,
          "description": "v2.0 Obsidian plugin — install and run the workflow inside a vault from released versions"
        }
      ],
      "state": "open",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 0,
      "created_at": "2026-05-01T09:09:03Z",
      "updated_at": "2026-05-05T18:48:39Z",
      "closed_at": null,
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "sub_issues_summary": {
        "total": 0,
        "completed": 0,
        "percent_completed": 0
      },
      "issue_dependencies_summary": {
        "blocked_by": 0,
        "total_blocked_by": 0,
        "blocking": 0,
        "total_blocking": 0
      },
      "body": "## Purpose\n\nTrack and formulate the v2.0 direction before adding implementation artifacts to the repository.\n\n## Concept\n\nv2.0 should explore an Obsidian plugin that makes the agentic workflow template easier to install, understand, run, and maintain inside a user's Obsidian vault.\n\nThe plugin would not replace the repository workflow. Instead, it should consume released packages, versions, or published template artifacts from this repo and install them into a user's vault in a controlled, user-friendly way.\n\n## Product Idea\n\nCreate an Obsidian plugin that:\n\n- installs the workflow template into a user's vault without requiring manual copying or repo familiarity;\n- relies on released versions of `agentic-workflow` rather than unstable working-tree content;\n- supports updates or migrations between released template versions;\n- provides a clear UI for starting and executing the process;\n- helps users interface with agents from within Obsidian;\n- lets users consume, review, and further edit generated workflow outputs in their vault;\n- keeps artifacts compatible with the repository's spec-driven workflow, traceability, quality gates, and stage model.\n\n## Initial Scope Areas\n\n### Template installation\n\n- Select a released `agentic-workflow` version.\n- Install required folders, templates, docs, and configuration into a vault.\n- Detect existing installations and avoid overwriting user work without confirmation.\n- Track installed version and local customizations.\n\n### Versioning and updates\n\n- Use published releases/packages as the source of truth.\n- Provide upgrade paths between versions.\n- Surface changelogs and migration notes.\n- Support dry-run/update previews before modifying vault files.\n\n### Workflow UI\n\n- Offer an approachable interface for the stage-based workflow.\n- Show current stage, required inputs, expected outputs, and quality gates.\n- Guide users through creating or editing specs, workflow state, decisions, tasks, and review artifacts.\n- Make the process understandable without requiring users to read the full repository first.\n\n### Agent interface\n\n- Provide a user-friendly way to invoke or coordinate with agents.\n- Present agent outputs inside Obsidian in editable Markdown form.\n- Preserve traceability IDs, workflow-state updates, clarifications, and handoffs.\n- Keep humans in control of acceptance, escalation, and state transitions.\n\n### Artifact consumption and editing\n\n- Make generated outputs easy to inspect, refine, link, and continue editing in Obsidian.\n- Use Obsidian-native affordances where useful: notes, links, panes, commands, settings, and file navigation.\n- Keep artifacts portable Markdown rather than plugin-locked data where possible.\n\n## Open Questions\n\n- What is the minimum useful v2.0 plugin scope: installer only, workflow runner, agent interface, or all three?\n- Should the plugin install the whole template or a project-specific subset?\n- What should be packaged and released by this repo for plugin consumption?\n- How should vault-local customizations be preserved across updates?\n- How should the plugin represent workflow state and stage transitions in the UI?\n- Which agent runtimes or tools should the plugin integrate with first?\n- What security and privacy constraints apply when agents read or write vault content?\n- Should this plugin live in this repository, a sibling repository, or a generated package?\n- What acceptance criteria define a successful v2.0 alpha?\n\n## Candidate Milestones\n\n1. Define v2.0 product brief and constraints.\n2. Decide packaging/release model for template artifacts.\n3. Specify Obsidian plugin UX and command model.\n4. Prototype installer flow against a released template bundle.\n5. Prototype workflow-state UI and stage navigation.\n6. Prototype agent-output import/edit/review loop.\n7. Define migration/update behavior.\n8. Ship alpha plugin with documentation and example vault flow.\n\n## Notes\n\nThis issue is intentionally a planning container. Implementation should wait until the v2.0 direction, scope, and acceptance criteria are formulated clearly enough to add repo artifacts through the normal workflow.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/96/reactions",
        "total_count": 0,
        "+1": 0,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/96/timeline",
      "performed_via_github_app": {
        "id": 1144995,
        "client_id": "Iv23liVemv8A9if9v0F2",
        "slug": "chatgpt-codex-connector",
        "node_id": "A_kwHOAOQ6Gs4AEXij",
        "owner": {
          "login": "openai",
          "id": 14957082,
          "node_id": "MDEyOk9yZ2FuaXphdGlvbjE0OTU3MDgy",
          "avatar_url": "https://avatars.githubusercontent.com/u/14957082?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/openai",
          "html_url": "https://github.com/openai",
          "followers_url": "https://api.github.com/users/openai/followers",
          "following_url": "https://api.github.com/users/openai/following{/other_user}",
          "gists_url": "https://api.github.com/users/openai/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/openai/starred{/owner}{/repo}",
          "subscriptions_url": "https://api.github.com/users/openai/subscriptions",
          "organizations_url": "https://api.github.com/users/openai/orgs",
          "repos_url": "https://api.github.com/users/openai/repos",
          "events_url": "https://api.github.com/users/openai/events{/privacy}",
          "received_events_url": "https://api.github.com/users/openai/received_events",
          "type": "Organization",
          "user_view_type": "public",
          "site_admin": false
        },
        "name": "ChatGPT Codex Connector",
        "description": "Bring ChatGPT and Codex to your GitHub repositories.",
        "external_url": "https://www.chatgpt.com",
        "html_url": "https://github.com/apps/chatgpt-codex-connector",
        "created_at": "2025-02-14T01:37:05Z",
        "updated_at": "2026-04-20T16:37:15Z",
        "permissions": {
          "actions": "write",
          "checks": "read",
          "contents": "write",
          "emails": "read",
          "issues": "write",
          "metadata": "read",
          "pull_requests": "write",
          "statuses": "read",
          "workflows": "write"
        },
        "events": [
          "check_run",
          "check_suite",
          "commit_comment",
          "issues",
          "issue_comment",
          "pull_request",
          "pull_request_review",
          "pull_request_review_comment",
          "pull_request_review_thread",
          "repository",
          "status",
          "sub_issues"
        ]
      },
      "state_reason": null,
      "pinned_comment": null
    },
    "performed_via_github_app": {
      "id": 1144995,
      "client_id": "Iv23liVemv8A9if9v0F2",
      "slug": "chatgpt-codex-connector",
      "node_id": "A_kwHOAOQ6Gs4AEXij",
      "owner": {
        "login": "openai",
        "id": 14957082,
        "node_id": "MDEyOk9yZ2FuaXphdGlvbjE0OTU3MDgy",
        "avatar_url": "https://avatars.githubusercontent.com/u/14957082?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/openai",
        "html_url": "https://github.com/openai",
        "followers_url": "https://api.github.com/users/openai/followers",
        "following_url": "https://api.github.com/users/openai/following{/other_user}",
        "gists_url": "https://api.github.com/users/openai/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/openai/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/openai/subscriptions",
        "organizations_url": "https://api.github.com/users/openai/orgs",
        "repos_url": "https://api.github.com/users/openai/repos",
        "events_url": "https://api.github.com/users/openai/events{/privacy}",
        "received_events_url": "https://api.github.com/users/openai/received_events",
        "type": "Organization",
        "user_view_type": "public",
        "site_admin": false
      },
      "name": "ChatGPT Codex Connector",
      "description": "Bring ChatGPT and Codex to your GitHub repositories.",
      "external_url": "https://www.chatgpt.com",
      "html_url": "https://github.com/apps/chatgpt-codex-connector",
      "created_at": "2025-02-14T01:37:05Z",
      "updated_at": "2026-04-20T16:37:15Z",
      "permissions": {
        "actions": "write",
        "checks": "read",
        "contents": "write",
        "emails": "read",
        "issues": "write",
        "metadata": "read",
        "pull_requests": "write",
        "statuses": "read",
        "workflows": "write"
      },
      "events": [
        "check_run",
        "check_suite",
        "commit_comment",
        "issues",
        "issue_comment",
        "pull_request",
        "pull_request_review",
        "pull_request_review_comment",
        "pull_request_review_thread",
        "repository",
        "status",
        "sub_issues"
      ]
    }
  },
  {
    "id": 25094342434,
    "node_id": "UNLE_lADOSNUxQM8AAAABBBiBWs8AAAAF171HIg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25094342434",
    "actor": {
      "login": "Luis85",
      "id": 3923861,
      "node_id": "MDQ6VXNlcjM5MjM4NjE=",
      "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
      "gravatar_id": "",
      "url": "https://api.github.com/users/Luis85",
      "html_url": "https://github.com/Luis85",
      "followers_url": "https://api.github.com/users/Luis85/followers",
      "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
      "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
      "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
      "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
      "organizations_url": "https://api.github.com/users/Luis85/orgs",
      "repos_url": "https://api.github.com/users/Luis85/repos",
      "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
      "received_events_url": "https://api.github.com/users/Luis85/received_events",
      "type": "User",
      "user_view_type": "public",
      "site_admin": false
    },
    "event": "unlabeled",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-05-02T13:43:50Z",
    "label": {
      "name": "P3",
      "color": "fbca04"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/96",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/96/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/96/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/96/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/96",
      "id": 4363682138,
      "node_id": "I_kwDOSNUxQM8AAAABBBiBWg",
      "number": 96,
      "title": "v2.0 planning: Obsidian plugin for user-friendly workflow installation and execution",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "labels": [
        {
          "id": 10832181916,
          "node_id": "LA_kwDOSNUxQM8AAAAChaX6nA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap",
          "name": "roadmap",
          "color": "5319e7",
          "default": false,
          "description": "Roadmap epic / version-tracking issue"
        },
        {
          "id": 10845759385,
          "node_id": "LA_kwDOSNUxQM8AAAAChnUnmQ",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P3",
          "name": "P3",
          "color": "fbca04",
          "default": false,
          "description": "Medium / planned, can wait"
        },
        {
          "id": 10872208529,
          "node_id": "LA_kwDOSNUxQM8AAAACiAi8kQ",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:obsidian-plugin",
          "name": "roadmap:obsidian-plugin",
          "color": "22d3ee",
          "default": false,
          "description": "v2.0 Obsidian plugin — install and run the workflow inside a vault from released versions"
        }
      ],
      "state": "open",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 0,
      "created_at": "2026-05-01T09:09:03Z",
      "updated_at": "2026-05-05T18:48:39Z",
      "closed_at": null,
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "sub_issues_summary": {
        "total": 0,
        "completed": 0,
        "percent_completed": 0
      },
      "issue_dependencies_summary": {
        "blocked_by": 0,
        "total_blocked_by": 0,
        "blocking": 0,
        "total_blocking": 0
      },
      "body": "## Purpose\n\nTrack and formulate the v2.0 direction before adding implementation artifacts to the repository.\n\n## Concept\n\nv2.0 should explore an Obsidian plugin that makes the agentic workflow template easier to install, understand, run, and maintain inside a user's Obsidian vault.\n\nThe plugin would not replace the repository workflow. Instead, it should consume released packages, versions, or published template artifacts from this repo and install them into a user's vault in a controlled, user-friendly way.\n\n## Product Idea\n\nCreate an Obsidian plugin that:\n\n- installs the workflow template into a user's vault without requiring manual copying or repo familiarity;\n- relies on released versions of `agentic-workflow` rather than unstable working-tree content;\n- supports updates or migrations between released template versions;\n- provides a clear UI for starting and executing the process;\n- helps users interface with agents from within Obsidian;\n- lets users consume, review, and further edit generated workflow outputs in their vault;\n- keeps artifacts compatible with the repository's spec-driven workflow, traceability, quality gates, and stage model.\n\n## Initial Scope Areas\n\n### Template installation\n\n- Select a released `agentic-workflow` version.\n- Install required folders, templates, docs, and configuration into a vault.\n- Detect existing installations and avoid overwriting user work without confirmation.\n- Track installed version and local customizations.\n\n### Versioning and updates\n\n- Use published releases/packages as the source of truth.\n- Provide upgrade paths between versions.\n- Surface changelogs and migration notes.\n- Support dry-run/update previews before modifying vault files.\n\n### Workflow UI\n\n- Offer an approachable interface for the stage-based workflow.\n- Show current stage, required inputs, expected outputs, and quality gates.\n- Guide users through creating or editing specs, workflow state, decisions, tasks, and review artifacts.\n- Make the process understandable without requiring users to read the full repository first.\n\n### Agent interface\n\n- Provide a user-friendly way to invoke or coordinate with agents.\n- Present agent outputs inside Obsidian in editable Markdown form.\n- Preserve traceability IDs, workflow-state updates, clarifications, and handoffs.\n- Keep humans in control of acceptance, escalation, and state transitions.\n\n### Artifact consumption and editing\n\n- Make generated outputs easy to inspect, refine, link, and continue editing in Obsidian.\n- Use Obsidian-native affordances where useful: notes, links, panes, commands, settings, and file navigation.\n- Keep artifacts portable Markdown rather than plugin-locked data where possible.\n\n## Open Questions\n\n- What is the minimum useful v2.0 plugin scope: installer only, workflow runner, agent interface, or all three?\n- Should the plugin install the whole template or a project-specific subset?\n- What should be packaged and released by this repo for plugin consumption?\n- How should vault-local customizations be preserved across updates?\n- How should the plugin represent workflow state and stage transitions in the UI?\n- Which agent runtimes or tools should the plugin integrate with first?\n- What security and privacy constraints apply when agents read or write vault content?\n- Should this plugin live in this repository, a sibling repository, or a generated package?\n- What acceptance criteria define a successful v2.0 alpha?\n\n## Candidate Milestones\n\n1. Define v2.0 product brief and constraints.\n2. Decide packaging/release model for template artifacts.\n3. Specify Obsidian plugin UX and command model.\n4. Prototype installer flow against a released template bundle.\n5. Prototype workflow-state UI and stage navigation.\n6. Prototype agent-output import/edit/review loop.\n7. Define migration/update behavior.\n8. Ship alpha plugin with documentation and example vault flow.\n\n## Notes\n\nThis issue is intentionally a planning container. Implementation should wait until the v2.0 direction, scope, and acceptance criteria are formulated clearly enough to add repo artifacts through the normal workflow.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/96/reactions",
        "total_count": 0,
        "+1": 0,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/96/timeline",
      "performed_via_github_app": {
        "id": 1144995,
        "client_id": "Iv23liVemv8A9if9v0F2",
        "slug": "chatgpt-codex-connector",
        "node_id": "A_kwHOAOQ6Gs4AEXij",
        "owner": {
          "login": "openai",
          "id": 14957082,
          "node_id": "MDEyOk9yZ2FuaXphdGlvbjE0OTU3MDgy",
          "avatar_url": "https://avatars.githubusercontent.com/u/14957082?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/openai",
          "html_url": "https://github.com/openai",
          "followers_url": "https://api.github.com/users/openai/followers",
          "following_url": "https://api.github.com/users/openai/following{/other_user}",
          "gists_url": "https://api.github.com/users/openai/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/openai/starred{/owner}{/repo}",
          "subscriptions_url": "https://api.github.com/users/openai/subscriptions",
          "organizations_url": "https://api.github.com/users/openai/orgs",
          "repos_url": "https://api.github.com/users/openai/repos",
          "events_url": "https://api.github.com/users/openai/events{/privacy}",
          "received_events_url": "https://api.github.com/users/openai/received_events",
          "type": "Organization",
          "user_view_type": "public",
          "site_admin": false
        },
        "name": "ChatGPT Codex Connector",
        "description": "Bring ChatGPT and Codex to your GitHub repositories.",
        "external_url": "https://www.chatgpt.com",
        "html_url": "https://github.com/apps/chatgpt-codex-connector",
        "created_at": "2025-02-14T01:37:05Z",
        "updated_at": "2026-04-20T16:37:15Z",
        "permissions": {
          "actions": "write",
          "checks": "read",
          "contents": "write",
          "emails": "read",
          "issues": "write",
          "metadata": "read",
          "pull_requests": "write",
          "statuses": "read",
          "workflows": "write"
        },
        "events": [
          "check_run",
          "check_suite",
          "commit_comment",
          "issues",
          "issue_comment",
          "pull_request",
          "pull_request_review",
          "pull_request_review_comment",
          "pull_request_review_thread",
          "repository",
          "status",
          "sub_issues"
        ]
      },
      "state_reason": null,
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25094321310,
    "node_id": "LE_lADOSNUxQM8AAAABBBiBWs8AAAAF17z0ng",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25094321310",
    "actor": {
      "login": "Luis85",
      "id": 3923861,
      "node_id": "MDQ6VXNlcjM5MjM4NjE=",
      "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
      "gravatar_id": "",
      "url": "https://api.github.com/users/Luis85",
      "html_url": "https://github.com/Luis85",
      "followers_url": "https://api.github.com/users/Luis85/followers",
      "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
      "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
      "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
      "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
      "organizations_url": "https://api.github.com/users/Luis85/orgs",
      "repos_url": "https://api.github.com/users/Luis85/repos",
      "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
      "received_events_url": "https://api.github.com/users/Luis85/received_events",
      "type": "User",
      "user_view_type": "public",
      "site_admin": false
    },
    "event": "labeled",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-05-02T13:41:39Z",
    "label": {
      "name": "P3",
      "color": "fbca04"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/96",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/96/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/96/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/96/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/96",
      "id": 4363682138,
      "node_id": "I_kwDOSNUxQM8AAAABBBiBWg",
      "number": 96,
      "title": "v2.0 planning: Obsidian plugin for user-friendly workflow installation and execution",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "labels": [
        {
          "id": 10832181916,
          "node_id": "LA_kwDOSNUxQM8AAAAChaX6nA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap",
          "name": "roadmap",
          "color": "5319e7",
          "default": false,
          "description": "Roadmap epic / version-tracking issue"
        },
        {
          "id": 10845759385,
          "node_id": "LA_kwDOSNUxQM8AAAAChnUnmQ",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P3",
          "name": "P3",
          "color": "fbca04",
          "default": false,
          "description": "Medium / planned, can wait"
        },
        {
          "id": 10872208529,
          "node_id": "LA_kwDOSNUxQM8AAAACiAi8kQ",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:obsidian-plugin",
          "name": "roadmap:obsidian-plugin",
          "color": "22d3ee",
          "default": false,
          "description": "v2.0 Obsidian plugin — install and run the workflow inside a vault from released versions"
        }
      ],
      "state": "open",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 0,
      "created_at": "2026-05-01T09:09:03Z",
      "updated_at": "2026-05-05T18:48:39Z",
      "closed_at": null,
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "sub_issues_summary": {
        "total": 0,
        "completed": 0,
        "percent_completed": 0
      },
      "issue_dependencies_summary": {
        "blocked_by": 0,
        "total_blocked_by": 0,
        "blocking": 0,
        "total_blocking": 0
      },
      "body": "## Purpose\n\nTrack and formulate the v2.0 direction before adding implementation artifacts to the repository.\n\n## Concept\n\nv2.0 should explore an Obsidian plugin that makes the agentic workflow template easier to install, understand, run, and maintain inside a user's Obsidian vault.\n\nThe plugin would not replace the repository workflow. Instead, it should consume released packages, versions, or published template artifacts from this repo and install them into a user's vault in a controlled, user-friendly way.\n\n## Product Idea\n\nCreate an Obsidian plugin that:\n\n- installs the workflow template into a user's vault without requiring manual copying or repo familiarity;\n- relies on released versions of `agentic-workflow` rather than unstable working-tree content;\n- supports updates or migrations between released template versions;\n- provides a clear UI for starting and executing the process;\n- helps users interface with agents from within Obsidian;\n- lets users consume, review, and further edit generated workflow outputs in their vault;\n- keeps artifacts compatible with the repository's spec-driven workflow, traceability, quality gates, and stage model.\n\n## Initial Scope Areas\n\n### Template installation\n\n- Select a released `agentic-workflow` version.\n- Install required folders, templates, docs, and configuration into a vault.\n- Detect existing installations and avoid overwriting user work without confirmation.\n- Track installed version and local customizations.\n\n### Versioning and updates\n\n- Use published releases/packages as the source of truth.\n- Provide upgrade paths between versions.\n- Surface changelogs and migration notes.\n- Support dry-run/update previews before modifying vault files.\n\n### Workflow UI\n\n- Offer an approachable interface for the stage-based workflow.\n- Show current stage, required inputs, expected outputs, and quality gates.\n- Guide users through creating or editing specs, workflow state, decisions, tasks, and review artifacts.\n- Make the process understandable without requiring users to read the full repository first.\n\n### Agent interface\n\n- Provide a user-friendly way to invoke or coordinate with agents.\n- Present agent outputs inside Obsidian in editable Markdown form.\n- Preserve traceability IDs, workflow-state updates, clarifications, and handoffs.\n- Keep humans in control of acceptance, escalation, and state transitions.\n\n### Artifact consumption and editing\n\n- Make generated outputs easy to inspect, refine, link, and continue editing in Obsidian.\n- Use Obsidian-native affordances where useful: notes, links, panes, commands, settings, and file navigation.\n- Keep artifacts portable Markdown rather than plugin-locked data where possible.\n\n## Open Questions\n\n- What is the minimum useful v2.0 plugin scope: installer only, workflow runner, agent interface, or all three?\n- Should the plugin install the whole template or a project-specific subset?\n- What should be packaged and released by this repo for plugin consumption?\n- How should vault-local customizations be preserved across updates?\n- How should the plugin represent workflow state and stage transitions in the UI?\n- Which agent runtimes or tools should the plugin integrate with first?\n- What security and privacy constraints apply when agents read or write vault content?\n- Should this plugin live in this repository, a sibling repository, or a generated package?\n- What acceptance criteria define a successful v2.0 alpha?\n\n## Candidate Milestones\n\n1. Define v2.0 product brief and constraints.\n2. Decide packaging/release model for template artifacts.\n3. Specify Obsidian plugin UX and command model.\n4. Prototype installer flow against a released template bundle.\n5. Prototype workflow-state UI and stage navigation.\n6. Prototype agent-output import/edit/review loop.\n7. Define migration/update behavior.\n8. Ship alpha plugin with documentation and example vault flow.\n\n## Notes\n\nThis issue is intentionally a planning container. Implementation should wait until the v2.0 direction, scope, and acceptance criteria are formulated clearly enough to add repo artifacts through the normal workflow.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/96/reactions",
        "total_count": 0,
        "+1": 0,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/96/timeline",
      "performed_via_github_app": {
        "id": 1144995,
        "client_id": "Iv23liVemv8A9if9v0F2",
        "slug": "chatgpt-codex-connector",
        "node_id": "A_kwHOAOQ6Gs4AEXij",
        "owner": {
          "login": "openai",
          "id": 14957082,
          "node_id": "MDEyOk9yZ2FuaXphdGlvbjE0OTU3MDgy",
          "avatar_url": "https://avatars.githubusercontent.com/u/14957082?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/openai",
          "html_url": "https://github.com/openai",
          "followers_url": "https://api.github.com/users/openai/followers",
          "following_url": "https://api.github.com/users/openai/following{/other_user}",
          "gists_url": "https://api.github.com/users/openai/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/openai/starred{/owner}{/repo}",
          "subscriptions_url": "https://api.github.com/users/openai/subscriptions",
          "organizations_url": "https://api.github.com/users/openai/orgs",
          "repos_url": "https://api.github.com/users/openai/repos",
          "events_url": "https://api.github.com/users/openai/events{/privacy}",
          "received_events_url": "https://api.github.com/users/openai/received_events",
          "type": "Organization",
          "user_view_type": "public",
          "site_admin": false
        },
        "name": "ChatGPT Codex Connector",
        "description": "Bring ChatGPT and Codex to your GitHub repositories.",
        "external_url": "https://www.chatgpt.com",
        "html_url": "https://github.com/apps/chatgpt-codex-connector",
        "created_at": "2025-02-14T01:37:05Z",
        "updated_at": "2026-04-20T16:37:15Z",
        "permissions": {
          "actions": "write",
          "checks": "read",
          "contents": "write",
          "emails": "read",
          "issues": "write",
          "metadata": "read",
          "pull_requests": "write",
          "statuses": "read",
          "workflows": "write"
        },
        "events": [
          "check_run",
          "check_suite",
          "commit_comment",
          "issues",
          "issue_comment",
          "pull_request",
          "pull_request_review",
          "pull_request_review_comment",
          "pull_request_review_thread",
          "repository",
          "status",
          "sub_issues"
        ]
      },
      "state_reason": null,
      "pinned_comment": null
    },
    "performed_via_github_app": null
  }
]
```

## Raw API Payload

<details>
<summary>JSON snapshot</summary>

```json
{
  "type": "issue",
  "item": {
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/96",
    "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
    "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/96/labels{/name}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/96/comments",
    "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/96/events",
    "html_url": "https://github.com/Luis85/agentic-workflow/issues/96",
    "id": 4363682138,
    "node_id": "I_kwDOSNUxQM8AAAABBBiBWg",
    "number": 96,
    "title": "v2.0 planning: Obsidian plugin for user-friendly workflow installation and execution",
    "user": {
      "login": "Luis85",
      "id": 3923861,
      "node_id": "MDQ6VXNlcjM5MjM4NjE=",
      "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
      "gravatar_id": "",
      "url": "https://api.github.com/users/Luis85",
      "html_url": "https://github.com/Luis85",
      "followers_url": "https://api.github.com/users/Luis85/followers",
      "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
      "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
      "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
      "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
      "organizations_url": "https://api.github.com/users/Luis85/orgs",
      "repos_url": "https://api.github.com/users/Luis85/repos",
      "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
      "received_events_url": "https://api.github.com/users/Luis85/received_events",
      "type": "User",
      "user_view_type": "public",
      "site_admin": false
    },
    "labels": [
      {
        "id": 10832181916,
        "node_id": "LA_kwDOSNUxQM8AAAAChaX6nA",
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap",
        "name": "roadmap",
        "color": "5319e7",
        "default": false,
        "description": "Roadmap epic / version-tracking issue"
      },
      {
        "id": 10845759385,
        "node_id": "LA_kwDOSNUxQM8AAAAChnUnmQ",
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P3",
        "name": "P3",
        "color": "fbca04",
        "default": false,
        "description": "Medium / planned, can wait"
      },
      {
        "id": 10872208529,
        "node_id": "LA_kwDOSNUxQM8AAAACiAi8kQ",
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:obsidian-plugin",
        "name": "roadmap:obsidian-plugin",
        "color": "22d3ee",
        "default": false,
        "description": "v2.0 Obsidian plugin — install and run the workflow inside a vault from released versions"
      }
    ],
    "state": "open",
    "locked": false,
    "assignees": [],
    "milestone": null,
    "comments": 0,
    "created_at": "2026-05-01T09:09:03Z",
    "updated_at": "2026-05-05T18:48:39Z",
    "closed_at": null,
    "assignee": null,
    "author_association": "OWNER",
    "active_lock_reason": null,
    "sub_issues_summary": {
      "total": 0,
      "completed": 0,
      "percent_completed": 0
    },
    "issue_dependencies_summary": {
      "blocked_by": 0,
      "total_blocked_by": 0,
      "blocking": 0,
      "total_blocking": 0
    },
    "body": "## Purpose\n\nTrack and formulate the v2.0 direction before adding implementation artifacts to the repository.\n\n## Concept\n\nv2.0 should explore an Obsidian plugin that makes the agentic workflow template easier to install, understand, run, and maintain inside a user's Obsidian vault.\n\nThe plugin would not replace the repository workflow. Instead, it should consume released packages, versions, or published template artifacts from this repo and install them into a user's vault in a controlled, user-friendly way.\n\n## Product Idea\n\nCreate an Obsidian plugin that:\n\n- installs the workflow template into a user's vault without requiring manual copying or repo familiarity;\n- relies on released versions of `agentic-workflow` rather than unstable working-tree content;\n- supports updates or migrations between released template versions;\n- provides a clear UI for starting and executing the process;\n- helps users interface with agents from within Obsidian;\n- lets users consume, review, and further edit generated workflow outputs in their vault;\n- keeps artifacts compatible with the repository's spec-driven workflow, traceability, quality gates, and stage model.\n\n## Initial Scope Areas\n\n### Template installation\n\n- Select a released `agentic-workflow` version.\n- Install required folders, templates, docs, and configuration into a vault.\n- Detect existing installations and avoid overwriting user work without confirmation.\n- Track installed version and local customizations.\n\n### Versioning and updates\n\n- Use published releases/packages as the source of truth.\n- Provide upgrade paths between versions.\n- Surface changelogs and migration notes.\n- Support dry-run/update previews before modifying vault files.\n\n### Workflow UI\n\n- Offer an approachable interface for the stage-based workflow.\n- Show current stage, required inputs, expected outputs, and quality gates.\n- Guide users through creating or editing specs, workflow state, decisions, tasks, and review artifacts.\n- Make the process understandable without requiring users to read the full repository first.\n\n### Agent interface\n\n- Provide a user-friendly way to invoke or coordinate with agents.\n- Present agent outputs inside Obsidian in editable Markdown form.\n- Preserve traceability IDs, workflow-state updates, clarifications, and handoffs.\n- Keep humans in control of acceptance, escalation, and state transitions.\n\n### Artifact consumption and editing\n\n- Make generated outputs easy to inspect, refine, link, and continue editing in Obsidian.\n- Use Obsidian-native affordances where useful: notes, links, panes, commands, settings, and file navigation.\n- Keep artifacts portable Markdown rather than plugin-locked data where possible.\n\n## Open Questions\n\n- What is the minimum useful v2.0 plugin scope: installer only, workflow runner, agent interface, or all three?\n- Should the plugin install the whole template or a project-specific subset?\n- What should be packaged and released by this repo for plugin consumption?\n- How should vault-local customizations be preserved across updates?\n- How should the plugin represent workflow state and stage transitions in the UI?\n- Which agent runtimes or tools should the plugin integrate with first?\n- What security and privacy constraints apply when agents read or write vault content?\n- Should this plugin live in this repository, a sibling repository, or a generated package?\n- What acceptance criteria define a successful v2.0 alpha?\n\n## Candidate Milestones\n\n1. Define v2.0 product brief and constraints.\n2. Decide packaging/release model for template artifacts.\n3. Specify Obsidian plugin UX and command model.\n4. Prototype installer flow against a released template bundle.\n5. Prototype workflow-state UI and stage navigation.\n6. Prototype agent-output import/edit/review loop.\n7. Define migration/update behavior.\n8. Ship alpha plugin with documentation and example vault flow.\n\n## Notes\n\nThis issue is intentionally a planning container. Implementation should wait until the v2.0 direction, scope, and acceptance criteria are formulated clearly enough to add repo artifacts through the normal workflow.",
    "closed_by": null,
    "reactions": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/96/reactions",
      "total_count": 0,
      "+1": 0,
      "-1": 0,
      "laugh": 0,
      "hooray": 0,
      "confused": 0,
      "heart": 0,
      "rocket": 0,
      "eyes": 0
    },
    "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/96/timeline",
    "performed_via_github_app": {
      "id": 1144995,
      "client_id": "Iv23liVemv8A9if9v0F2",
      "slug": "chatgpt-codex-connector",
      "node_id": "A_kwHOAOQ6Gs4AEXij",
      "owner": {
        "login": "openai",
        "id": 14957082,
        "node_id": "MDEyOk9yZ2FuaXphdGlvbjE0OTU3MDgy",
        "avatar_url": "https://avatars.githubusercontent.com/u/14957082?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/openai",
        "html_url": "https://github.com/openai",
        "followers_url": "https://api.github.com/users/openai/followers",
        "following_url": "https://api.github.com/users/openai/following{/other_user}",
        "gists_url": "https://api.github.com/users/openai/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/openai/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/openai/subscriptions",
        "organizations_url": "https://api.github.com/users/openai/orgs",
        "repos_url": "https://api.github.com/users/openai/repos",
        "events_url": "https://api.github.com/users/openai/events{/privacy}",
        "received_events_url": "https://api.github.com/users/openai/received_events",
        "type": "Organization",
        "user_view_type": "public",
        "site_admin": false
      },
      "name": "ChatGPT Codex Connector",
      "description": "Bring ChatGPT and Codex to your GitHub repositories.",
      "external_url": "https://www.chatgpt.com",
      "html_url": "https://github.com/apps/chatgpt-codex-connector",
      "created_at": "2025-02-14T01:37:05Z",
      "updated_at": "2026-04-20T16:37:15Z",
      "permissions": {
        "actions": "write",
        "checks": "read",
        "contents": "write",
        "emails": "read",
        "issues": "write",
        "metadata": "read",
        "pull_requests": "write",
        "statuses": "read",
        "workflows": "write"
      },
      "events": [
        "check_run",
        "check_suite",
        "commit_comment",
        "issues",
        "issue_comment",
        "pull_request",
        "pull_request_review",
        "pull_request_review_comment",
        "pull_request_review_thread",
        "repository",
        "status",
        "sub_issues"
      ]
    },
    "state_reason": null,
    "pinned_comment": null
  },
  "comments": [],
  "events": [
    {
      "id": 25189816605,
      "node_id": "LE_lADOSNUxQM8AAAABBBiBWs8AAAAF3W4ZHQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25189816605",
      "actor": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "event": "labeled",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-05-05T18:48:39Z",
      "label": {
        "name": "roadmap:obsidian-plugin",
        "color": "22d3ee"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/96",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/96/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/96/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/96/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/96",
        "id": 4363682138,
        "node_id": "I_kwDOSNUxQM8AAAABBBiBWg",
        "number": 96,
        "title": "v2.0 planning: Obsidian plugin for user-friendly workflow installation and execution",
        "user": {
          "login": "Luis85",
          "id": 3923861,
          "node_id": "MDQ6VXNlcjM5MjM4NjE=",
          "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/Luis85",
          "html_url": "https://github.com/Luis85",
          "followers_url": "https://api.github.com/users/Luis85/followers",
          "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
          "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
          "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
          "organizations_url": "https://api.github.com/users/Luis85/orgs",
          "repos_url": "https://api.github.com/users/Luis85/repos",
          "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
          "received_events_url": "https://api.github.com/users/Luis85/received_events",
          "type": "User",
          "user_view_type": "public",
          "site_admin": false
        },
        "labels": [
          {
            "id": 10832181916,
            "node_id": "LA_kwDOSNUxQM8AAAAChaX6nA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap",
            "name": "roadmap",
            "color": "5319e7",
            "default": false,
            "description": "Roadmap epic / version-tracking issue"
          },
          {
            "id": 10845759385,
            "node_id": "LA_kwDOSNUxQM8AAAAChnUnmQ",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P3",
            "name": "P3",
            "color": "fbca04",
            "default": false,
            "description": "Medium / planned, can wait"
          },
          {
            "id": 10872208529,
            "node_id": "LA_kwDOSNUxQM8AAAACiAi8kQ",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:obsidian-plugin",
            "name": "roadmap:obsidian-plugin",
            "color": "22d3ee",
            "default": false,
            "description": "v2.0 Obsidian plugin — install and run the workflow inside a vault from released versions"
          }
        ],
        "state": "open",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 0,
        "created_at": "2026-05-01T09:09:03Z",
        "updated_at": "2026-05-05T18:48:39Z",
        "closed_at": null,
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "sub_issues_summary": {
          "total": 0,
          "completed": 0,
          "percent_completed": 0
        },
        "issue_dependencies_summary": {
          "blocked_by": 0,
          "total_blocked_by": 0,
          "blocking": 0,
          "total_blocking": 0
        },
        "body": "## Purpose\n\nTrack and formulate the v2.0 direction before adding implementation artifacts to the repository.\n\n## Concept\n\nv2.0 should explore an Obsidian plugin that makes the agentic workflow template easier to install, understand, run, and maintain inside a user's Obsidian vault.\n\nThe plugin would not replace the repository workflow. Instead, it should consume released packages, versions, or published template artifacts from this repo and install them into a user's vault in a controlled, user-friendly way.\n\n## Product Idea\n\nCreate an Obsidian plugin that:\n\n- installs the workflow template into a user's vault without requiring manual copying or repo familiarity;\n- relies on released versions of `agentic-workflow` rather than unstable working-tree content;\n- supports updates or migrations between released template versions;\n- provides a clear UI for starting and executing the process;\n- helps users interface with agents from within Obsidian;\n- lets users consume, review, and further edit generated workflow outputs in their vault;\n- keeps artifacts compatible with the repository's spec-driven workflow, traceability, quality gates, and stage model.\n\n## Initial Scope Areas\n\n### Template installation\n\n- Select a released `agentic-workflow` version.\n- Install required folders, templates, docs, and configuration into a vault.\n- Detect existing installations and avoid overwriting user work without confirmation.\n- Track installed version and local customizations.\n\n### Versioning and updates\n\n- Use published releases/packages as the source of truth.\n- Provide upgrade paths between versions.\n- Surface changelogs and migration notes.\n- Support dry-run/update previews before modifying vault files.\n\n### Workflow UI\n\n- Offer an approachable interface for the stage-based workflow.\n- Show current stage, required inputs, expected outputs, and quality gates.\n- Guide users through creating or editing specs, workflow state, decisions, tasks, and review artifacts.\n- Make the process understandable without requiring users to read the full repository first.\n\n### Agent interface\n\n- Provide a user-friendly way to invoke or coordinate with agents.\n- Present agent outputs inside Obsidian in editable Markdown form.\n- Preserve traceability IDs, workflow-state updates, clarifications, and handoffs.\n- Keep humans in control of acceptance, escalation, and state transitions.\n\n### Artifact consumption and editing\n\n- Make generated outputs easy to inspect, refine, link, and continue editing in Obsidian.\n- Use Obsidian-native affordances where useful: notes, links, panes, commands, settings, and file navigation.\n- Keep artifacts portable Markdown rather than plugin-locked data where possible.\n\n## Open Questions\n\n- What is the minimum useful v2.0 plugin scope: installer only, workflow runner, agent interface, or all three?\n- Should the plugin install the whole template or a project-specific subset?\n- What should be packaged and released by this repo for plugin consumption?\n- How should vault-local customizations be preserved across updates?\n- How should the plugin represent workflow state and stage transitions in the UI?\n- Which agent runtimes or tools should the plugin integrate with first?\n- What security and privacy constraints apply when agents read or write vault content?\n- Should this plugin live in this repository, a sibling repository, or a generated package?\n- What acceptance criteria define a successful v2.0 alpha?\n\n## Candidate Milestones\n\n1. Define v2.0 product brief and constraints.\n2. Decide packaging/release model for template artifacts.\n3. Specify Obsidian plugin UX and command model.\n4. Prototype installer flow against a released template bundle.\n5. Prototype workflow-state UI and stage navigation.\n6. Prototype agent-output import/edit/review loop.\n7. Define migration/update behavior.\n8. Ship alpha plugin with documentation and example vault flow.\n\n## Notes\n\nThis issue is intentionally a planning container. Implementation should wait until the v2.0 direction, scope, and acceptance criteria are formulated clearly enough to add repo artifacts through the normal workflow.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/96/reactions",
          "total_count": 0,
          "+1": 0,
          "-1": 0,
          "laugh": 0,
          "hooray": 0,
          "confused": 0,
          "heart": 0,
          "rocket": 0,
          "eyes": 0
        },
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/96/timeline",
        "performed_via_github_app": {
          "id": 1144995,
          "client_id": "Iv23liVemv8A9if9v0F2",
          "slug": "chatgpt-codex-connector",
          "node_id": "A_kwHOAOQ6Gs4AEXij",
          "owner": {
            "login": "openai",
            "id": 14957082,
            "node_id": "MDEyOk9yZ2FuaXphdGlvbjE0OTU3MDgy",
            "avatar_url": "https://avatars.githubusercontent.com/u/14957082?v=4",
            "gravatar_id": "",
            "url": "https://api.github.com/users/openai",
            "html_url": "https://github.com/openai",
            "followers_url": "https://api.github.com/users/openai/followers",
            "following_url": "https://api.github.com/users/openai/following{/other_user}",
            "gists_url": "https://api.github.com/users/openai/gists{/gist_id}",
            "starred_url": "https://api.github.com/users/openai/starred{/owner}{/repo}",
            "subscriptions_url": "https://api.github.com/users/openai/subscriptions",
            "organizations_url": "https://api.github.com/users/openai/orgs",
            "repos_url": "https://api.github.com/users/openai/repos",
            "events_url": "https://api.github.com/users/openai/events{/privacy}",
            "received_events_url": "https://api.github.com/users/openai/received_events",
            "type": "Organization",
            "user_view_type": "public",
            "site_admin": false
          },
          "name": "ChatGPT Codex Connector",
          "description": "Bring ChatGPT and Codex to your GitHub repositories.",
          "external_url": "https://www.chatgpt.com",
          "html_url": "https://github.com/apps/chatgpt-codex-connector",
          "created_at": "2025-02-14T01:37:05Z",
          "updated_at": "2026-04-20T16:37:15Z",
          "permissions": {
            "actions": "write",
            "checks": "read",
            "contents": "write",
            "emails": "read",
            "issues": "write",
            "metadata": "read",
            "pull_requests": "write",
            "statuses": "read",
            "workflows": "write"
          },
          "events": [
            "check_run",
            "check_suite",
            "commit_comment",
            "issues",
            "issue_comment",
            "pull_request",
            "pull_request_review",
            "pull_request_review_comment",
            "pull_request_review_thread",
            "repository",
            "status",
            "sub_issues"
          ]
        },
        "state_reason": null,
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25113521647,
      "node_id": "LE_lADOSNUxQM8AAAABBBiBWs8AAAAF2OHt7w",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25113521647",
      "actor": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "event": "labeled",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-05-03T22:37:29Z",
      "label": {
        "name": "roadmap",
        "color": "5319e7"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/96",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/96/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/96/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/96/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/96",
        "id": 4363682138,
        "node_id": "I_kwDOSNUxQM8AAAABBBiBWg",
        "number": 96,
        "title": "v2.0 planning: Obsidian plugin for user-friendly workflow installation and execution",
        "user": {
          "login": "Luis85",
          "id": 3923861,
          "node_id": "MDQ6VXNlcjM5MjM4NjE=",
          "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/Luis85",
          "html_url": "https://github.com/Luis85",
          "followers_url": "https://api.github.com/users/Luis85/followers",
          "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
          "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
          "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
          "organizations_url": "https://api.github.com/users/Luis85/orgs",
          "repos_url": "https://api.github.com/users/Luis85/repos",
          "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
          "received_events_url": "https://api.github.com/users/Luis85/received_events",
          "type": "User",
          "user_view_type": "public",
          "site_admin": false
        },
        "labels": [
          {
            "id": 10832181916,
            "node_id": "LA_kwDOSNUxQM8AAAAChaX6nA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap",
            "name": "roadmap",
            "color": "5319e7",
            "default": false,
            "description": "Roadmap epic / version-tracking issue"
          },
          {
            "id": 10845759385,
            "node_id": "LA_kwDOSNUxQM8AAAAChnUnmQ",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P3",
            "name": "P3",
            "color": "fbca04",
            "default": false,
            "description": "Medium / planned, can wait"
          },
          {
            "id": 10872208529,
            "node_id": "LA_kwDOSNUxQM8AAAACiAi8kQ",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:obsidian-plugin",
            "name": "roadmap:obsidian-plugin",
            "color": "22d3ee",
            "default": false,
            "description": "v2.0 Obsidian plugin — install and run the workflow inside a vault from released versions"
          }
        ],
        "state": "open",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 0,
        "created_at": "2026-05-01T09:09:03Z",
        "updated_at": "2026-05-05T18:48:39Z",
        "closed_at": null,
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "sub_issues_summary": {
          "total": 0,
          "completed": 0,
          "percent_completed": 0
        },
        "issue_dependencies_summary": {
          "blocked_by": 0,
          "total_blocked_by": 0,
          "blocking": 0,
          "total_blocking": 0
        },
        "body": "## Purpose\n\nTrack and formulate the v2.0 direction before adding implementation artifacts to the repository.\n\n## Concept\n\nv2.0 should explore an Obsidian plugin that makes the agentic workflow template easier to install, understand, run, and maintain inside a user's Obsidian vault.\n\nThe plugin would not replace the repository workflow. Instead, it should consume released packages, versions, or published template artifacts from this repo and install them into a user's vault in a controlled, user-friendly way.\n\n## Product Idea\n\nCreate an Obsidian plugin that:\n\n- installs the workflow template into a user's vault without requiring manual copying or repo familiarity;\n- relies on released versions of `agentic-workflow` rather than unstable working-tree content;\n- supports updates or migrations between released template versions;\n- provides a clear UI for starting and executing the process;\n- helps users interface with agents from within Obsidian;\n- lets users consume, review, and further edit generated workflow outputs in their vault;\n- keeps artifacts compatible with the repository's spec-driven workflow, traceability, quality gates, and stage model.\n\n## Initial Scope Areas\n\n### Template installation\n\n- Select a released `agentic-workflow` version.\n- Install required folders, templates, docs, and configuration into a vault.\n- Detect existing installations and avoid overwriting user work without confirmation.\n- Track installed version and local customizations.\n\n### Versioning and updates\n\n- Use published releases/packages as the source of truth.\n- Provide upgrade paths between versions.\n- Surface changelogs and migration notes.\n- Support dry-run/update previews before modifying vault files.\n\n### Workflow UI\n\n- Offer an approachable interface for the stage-based workflow.\n- Show current stage, required inputs, expected outputs, and quality gates.\n- Guide users through creating or editing specs, workflow state, decisions, tasks, and review artifacts.\n- Make the process understandable without requiring users to read the full repository first.\n\n### Agent interface\n\n- Provide a user-friendly way to invoke or coordinate with agents.\n- Present agent outputs inside Obsidian in editable Markdown form.\n- Preserve traceability IDs, workflow-state updates, clarifications, and handoffs.\n- Keep humans in control of acceptance, escalation, and state transitions.\n\n### Artifact consumption and editing\n\n- Make generated outputs easy to inspect, refine, link, and continue editing in Obsidian.\n- Use Obsidian-native affordances where useful: notes, links, panes, commands, settings, and file navigation.\n- Keep artifacts portable Markdown rather than plugin-locked data where possible.\n\n## Open Questions\n\n- What is the minimum useful v2.0 plugin scope: installer only, workflow runner, agent interface, or all three?\n- Should the plugin install the whole template or a project-specific subset?\n- What should be packaged and released by this repo for plugin consumption?\n- How should vault-local customizations be preserved across updates?\n- How should the plugin represent workflow state and stage transitions in the UI?\n- Which agent runtimes or tools should the plugin integrate with first?\n- What security and privacy constraints apply when agents read or write vault content?\n- Should this plugin live in this repository, a sibling repository, or a generated package?\n- What acceptance criteria define a successful v2.0 alpha?\n\n## Candidate Milestones\n\n1. Define v2.0 product brief and constraints.\n2. Decide packaging/release model for template artifacts.\n3. Specify Obsidian plugin UX and command model.\n4. Prototype installer flow against a released template bundle.\n5. Prototype workflow-state UI and stage navigation.\n6. Prototype agent-output import/edit/review loop.\n7. Define migration/update behavior.\n8. Ship alpha plugin with documentation and example vault flow.\n\n## Notes\n\nThis issue is intentionally a planning container. Implementation should wait until the v2.0 direction, scope, and acceptance criteria are formulated clearly enough to add repo artifacts through the normal workflow.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/96/reactions",
          "total_count": 0,
          "+1": 0,
          "-1": 0,
          "laugh": 0,
          "hooray": 0,
          "confused": 0,
          "heart": 0,
          "rocket": 0,
          "eyes": 0
        },
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/96/timeline",
        "performed_via_github_app": {
          "id": 1144995,
          "client_id": "Iv23liVemv8A9if9v0F2",
          "slug": "chatgpt-codex-connector",
          "node_id": "A_kwHOAOQ6Gs4AEXij",
          "owner": {
            "login": "openai",
            "id": 14957082,
            "node_id": "MDEyOk9yZ2FuaXphdGlvbjE0OTU3MDgy",
            "avatar_url": "https://avatars.githubusercontent.com/u/14957082?v=4",
            "gravatar_id": "",
            "url": "https://api.github.com/users/openai",
            "html_url": "https://github.com/openai",
            "followers_url": "https://api.github.com/users/openai/followers",
            "following_url": "https://api.github.com/users/openai/following{/other_user}",
            "gists_url": "https://api.github.com/users/openai/gists{/gist_id}",
            "starred_url": "https://api.github.com/users/openai/starred{/owner}{/repo}",
            "subscriptions_url": "https://api.github.com/users/openai/subscriptions",
            "organizations_url": "https://api.github.com/users/openai/orgs",
            "repos_url": "https://api.github.com/users/openai/repos",
            "events_url": "https://api.github.com/users/openai/events{/privacy}",
            "received_events_url": "https://api.github.com/users/openai/received_events",
            "type": "Organization",
            "user_view_type": "public",
            "site_admin": false
          },
          "name": "ChatGPT Codex Connector",
          "description": "Bring ChatGPT and Codex to your GitHub repositories.",
          "external_url": "https://www.chatgpt.com",
          "html_url": "https://github.com/apps/chatgpt-codex-connector",
          "created_at": "2025-02-14T01:37:05Z",
          "updated_at": "2026-04-20T16:37:15Z",
          "permissions": {
            "actions": "write",
            "checks": "read",
            "contents": "write",
            "emails": "read",
            "issues": "write",
            "metadata": "read",
            "pull_requests": "write",
            "statuses": "read",
            "workflows": "write"
          },
          "events": [
            "check_run",
            "check_suite",
            "commit_comment",
            "issues",
            "issue_comment",
            "pull_request",
            "pull_request_review",
            "pull_request_review_comment",
            "pull_request_review_thread",
            "repository",
            "status",
            "sub_issues"
          ]
        },
        "state_reason": null,
        "pinned_comment": null
      },
      "performed_via_github_app": {
        "id": 1144995,
        "client_id": "Iv23liVemv8A9if9v0F2",
        "slug": "chatgpt-codex-connector",
        "node_id": "A_kwHOAOQ6Gs4AEXij",
        "owner": {
          "login": "openai",
          "id": 14957082,
          "node_id": "MDEyOk9yZ2FuaXphdGlvbjE0OTU3MDgy",
          "avatar_url": "https://avatars.githubusercontent.com/u/14957082?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/openai",
          "html_url": "https://github.com/openai",
          "followers_url": "https://api.github.com/users/openai/followers",
          "following_url": "https://api.github.com/users/openai/following{/other_user}",
          "gists_url": "https://api.github.com/users/openai/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/openai/starred{/owner}{/repo}",
          "subscriptions_url": "https://api.github.com/users/openai/subscriptions",
          "organizations_url": "https://api.github.com/users/openai/orgs",
          "repos_url": "https://api.github.com/users/openai/repos",
          "events_url": "https://api.github.com/users/openai/events{/privacy}",
          "received_events_url": "https://api.github.com/users/openai/received_events",
          "type": "Organization",
          "user_view_type": "public",
          "site_admin": false
        },
        "name": "ChatGPT Codex Connector",
        "description": "Bring ChatGPT and Codex to your GitHub repositories.",
        "external_url": "https://www.chatgpt.com",
        "html_url": "https://github.com/apps/chatgpt-codex-connector",
        "created_at": "2025-02-14T01:37:05Z",
        "updated_at": "2026-04-20T16:37:15Z",
        "permissions": {
          "actions": "write",
          "checks": "read",
          "contents": "write",
          "emails": "read",
          "issues": "write",
          "metadata": "read",
          "pull_requests": "write",
          "statuses": "read",
          "workflows": "write"
        },
        "events": [
          "check_run",
          "check_suite",
          "commit_comment",
          "issues",
          "issue_comment",
          "pull_request",
          "pull_request_review",
          "pull_request_review_comment",
          "pull_request_review_thread",
          "repository",
          "status",
          "sub_issues"
        ]
      }
    },
    {
      "id": 25113521637,
      "node_id": "LE_lADOSNUxQM8AAAABBBiBWs8AAAAF2OHt5Q",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25113521637",
      "actor": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "event": "labeled",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-05-03T22:37:29Z",
      "label": {
        "name": "P3",
        "color": "fbca04"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/96",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/96/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/96/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/96/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/96",
        "id": 4363682138,
        "node_id": "I_kwDOSNUxQM8AAAABBBiBWg",
        "number": 96,
        "title": "v2.0 planning: Obsidian plugin for user-friendly workflow installation and execution",
        "user": {
          "login": "Luis85",
          "id": 3923861,
          "node_id": "MDQ6VXNlcjM5MjM4NjE=",
          "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/Luis85",
          "html_url": "https://github.com/Luis85",
          "followers_url": "https://api.github.com/users/Luis85/followers",
          "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
          "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
          "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
          "organizations_url": "https://api.github.com/users/Luis85/orgs",
          "repos_url": "https://api.github.com/users/Luis85/repos",
          "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
          "received_events_url": "https://api.github.com/users/Luis85/received_events",
          "type": "User",
          "user_view_type": "public",
          "site_admin": false
        },
        "labels": [
          {
            "id": 10832181916,
            "node_id": "LA_kwDOSNUxQM8AAAAChaX6nA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap",
            "name": "roadmap",
            "color": "5319e7",
            "default": false,
            "description": "Roadmap epic / version-tracking issue"
          },
          {
            "id": 10845759385,
            "node_id": "LA_kwDOSNUxQM8AAAAChnUnmQ",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P3",
            "name": "P3",
            "color": "fbca04",
            "default": false,
            "description": "Medium / planned, can wait"
          },
          {
            "id": 10872208529,
            "node_id": "LA_kwDOSNUxQM8AAAACiAi8kQ",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:obsidian-plugin",
            "name": "roadmap:obsidian-plugin",
            "color": "22d3ee",
            "default": false,
            "description": "v2.0 Obsidian plugin — install and run the workflow inside a vault from released versions"
          }
        ],
        "state": "open",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 0,
        "created_at": "2026-05-01T09:09:03Z",
        "updated_at": "2026-05-05T18:48:39Z",
        "closed_at": null,
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "sub_issues_summary": {
          "total": 0,
          "completed": 0,
          "percent_completed": 0
        },
        "issue_dependencies_summary": {
          "blocked_by": 0,
          "total_blocked_by": 0,
          "blocking": 0,
          "total_blocking": 0
        },
        "body": "## Purpose\n\nTrack and formulate the v2.0 direction before adding implementation artifacts to the repository.\n\n## Concept\n\nv2.0 should explore an Obsidian plugin that makes the agentic workflow template easier to install, understand, run, and maintain inside a user's Obsidian vault.\n\nThe plugin would not replace the repository workflow. Instead, it should consume released packages, versions, or published template artifacts from this repo and install them into a user's vault in a controlled, user-friendly way.\n\n## Product Idea\n\nCreate an Obsidian plugin that:\n\n- installs the workflow template into a user's vault without requiring manual copying or repo familiarity;\n- relies on released versions of `agentic-workflow` rather than unstable working-tree content;\n- supports updates or migrations between released template versions;\n- provides a clear UI for starting and executing the process;\n- helps users interface with agents from within Obsidian;\n- lets users consume, review, and further edit generated workflow outputs in their vault;\n- keeps artifacts compatible with the repository's spec-driven workflow, traceability, quality gates, and stage model.\n\n## Initial Scope Areas\n\n### Template installation\n\n- Select a released `agentic-workflow` version.\n- Install required folders, templates, docs, and configuration into a vault.\n- Detect existing installations and avoid overwriting user work without confirmation.\n- Track installed version and local customizations.\n\n### Versioning and updates\n\n- Use published releases/packages as the source of truth.\n- Provide upgrade paths between versions.\n- Surface changelogs and migration notes.\n- Support dry-run/update previews before modifying vault files.\n\n### Workflow UI\n\n- Offer an approachable interface for the stage-based workflow.\n- Show current stage, required inputs, expected outputs, and quality gates.\n- Guide users through creating or editing specs, workflow state, decisions, tasks, and review artifacts.\n- Make the process understandable without requiring users to read the full repository first.\n\n### Agent interface\n\n- Provide a user-friendly way to invoke or coordinate with agents.\n- Present agent outputs inside Obsidian in editable Markdown form.\n- Preserve traceability IDs, workflow-state updates, clarifications, and handoffs.\n- Keep humans in control of acceptance, escalation, and state transitions.\n\n### Artifact consumption and editing\n\n- Make generated outputs easy to inspect, refine, link, and continue editing in Obsidian.\n- Use Obsidian-native affordances where useful: notes, links, panes, commands, settings, and file navigation.\n- Keep artifacts portable Markdown rather than plugin-locked data where possible.\n\n## Open Questions\n\n- What is the minimum useful v2.0 plugin scope: installer only, workflow runner, agent interface, or all three?\n- Should the plugin install the whole template or a project-specific subset?\n- What should be packaged and released by this repo for plugin consumption?\n- How should vault-local customizations be preserved across updates?\n- How should the plugin represent workflow state and stage transitions in the UI?\n- Which agent runtimes or tools should the plugin integrate with first?\n- What security and privacy constraints apply when agents read or write vault content?\n- Should this plugin live in this repository, a sibling repository, or a generated package?\n- What acceptance criteria define a successful v2.0 alpha?\n\n## Candidate Milestones\n\n1. Define v2.0 product brief and constraints.\n2. Decide packaging/release model for template artifacts.\n3. Specify Obsidian plugin UX and command model.\n4. Prototype installer flow against a released template bundle.\n5. Prototype workflow-state UI and stage navigation.\n6. Prototype agent-output import/edit/review loop.\n7. Define migration/update behavior.\n8. Ship alpha plugin with documentation and example vault flow.\n\n## Notes\n\nThis issue is intentionally a planning container. Implementation should wait until the v2.0 direction, scope, and acceptance criteria are formulated clearly enough to add repo artifacts through the normal workflow.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/96/reactions",
          "total_count": 0,
          "+1": 0,
          "-1": 0,
          "laugh": 0,
          "hooray": 0,
          "confused": 0,
          "heart": 0,
          "rocket": 0,
          "eyes": 0
        },
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/96/timeline",
        "performed_via_github_app": {
          "id": 1144995,
          "client_id": "Iv23liVemv8A9if9v0F2",
          "slug": "chatgpt-codex-connector",
          "node_id": "A_kwHOAOQ6Gs4AEXij",
          "owner": {
            "login": "openai",
            "id": 14957082,
            "node_id": "MDEyOk9yZ2FuaXphdGlvbjE0OTU3MDgy",
            "avatar_url": "https://avatars.githubusercontent.com/u/14957082?v=4",
            "gravatar_id": "",
            "url": "https://api.github.com/users/openai",
            "html_url": "https://github.com/openai",
            "followers_url": "https://api.github.com/users/openai/followers",
            "following_url": "https://api.github.com/users/openai/following{/other_user}",
            "gists_url": "https://api.github.com/users/openai/gists{/gist_id}",
            "starred_url": "https://api.github.com/users/openai/starred{/owner}{/repo}",
            "subscriptions_url": "https://api.github.com/users/openai/subscriptions",
            "organizations_url": "https://api.github.com/users/openai/orgs",
            "repos_url": "https://api.github.com/users/openai/repos",
            "events_url": "https://api.github.com/users/openai/events{/privacy}",
            "received_events_url": "https://api.github.com/users/openai/received_events",
            "type": "Organization",
            "user_view_type": "public",
            "site_admin": false
          },
          "name": "ChatGPT Codex Connector",
          "description": "Bring ChatGPT and Codex to your GitHub repositories.",
          "external_url": "https://www.chatgpt.com",
          "html_url": "https://github.com/apps/chatgpt-codex-connector",
          "created_at": "2025-02-14T01:37:05Z",
          "updated_at": "2026-04-20T16:37:15Z",
          "permissions": {
            "actions": "write",
            "checks": "read",
            "contents": "write",
            "emails": "read",
            "issues": "write",
            "metadata": "read",
            "pull_requests": "write",
            "statuses": "read",
            "workflows": "write"
          },
          "events": [
            "check_run",
            "check_suite",
            "commit_comment",
            "issues",
            "issue_comment",
            "pull_request",
            "pull_request_review",
            "pull_request_review_comment",
            "pull_request_review_thread",
            "repository",
            "status",
            "sub_issues"
          ]
        },
        "state_reason": null,
        "pinned_comment": null
      },
      "performed_via_github_app": {
        "id": 1144995,
        "client_id": "Iv23liVemv8A9if9v0F2",
        "slug": "chatgpt-codex-connector",
        "node_id": "A_kwHOAOQ6Gs4AEXij",
        "owner": {
          "login": "openai",
          "id": 14957082,
          "node_id": "MDEyOk9yZ2FuaXphdGlvbjE0OTU3MDgy",
          "avatar_url": "https://avatars.githubusercontent.com/u/14957082?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/openai",
          "html_url": "https://github.com/openai",
          "followers_url": "https://api.github.com/users/openai/followers",
          "following_url": "https://api.github.com/users/openai/following{/other_user}",
          "gists_url": "https://api.github.com/users/openai/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/openai/starred{/owner}{/repo}",
          "subscriptions_url": "https://api.github.com/users/openai/subscriptions",
          "organizations_url": "https://api.github.com/users/openai/orgs",
          "repos_url": "https://api.github.com/users/openai/repos",
          "events_url": "https://api.github.com/users/openai/events{/privacy}",
          "received_events_url": "https://api.github.com/users/openai/received_events",
          "type": "Organization",
          "user_view_type": "public",
          "site_admin": false
        },
        "name": "ChatGPT Codex Connector",
        "description": "Bring ChatGPT and Codex to your GitHub repositories.",
        "external_url": "https://www.chatgpt.com",
        "html_url": "https://github.com/apps/chatgpt-codex-connector",
        "created_at": "2025-02-14T01:37:05Z",
        "updated_at": "2026-04-20T16:37:15Z",
        "permissions": {
          "actions": "write",
          "checks": "read",
          "contents": "write",
          "emails": "read",
          "issues": "write",
          "metadata": "read",
          "pull_requests": "write",
          "statuses": "read",
          "workflows": "write"
        },
        "events": [
          "check_run",
          "check_suite",
          "commit_comment",
          "issues",
          "issue_comment",
          "pull_request",
          "pull_request_review",
          "pull_request_review_comment",
          "pull_request_review_thread",
          "repository",
          "status",
          "sub_issues"
        ]
      }
    },
    {
      "id": 25094342434,
      "node_id": "UNLE_lADOSNUxQM8AAAABBBiBWs8AAAAF171HIg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25094342434",
      "actor": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "event": "unlabeled",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-05-02T13:43:50Z",
      "label": {
        "name": "P3",
        "color": "fbca04"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/96",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/96/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/96/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/96/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/96",
        "id": 4363682138,
        "node_id": "I_kwDOSNUxQM8AAAABBBiBWg",
        "number": 96,
        "title": "v2.0 planning: Obsidian plugin for user-friendly workflow installation and execution",
        "user": {
          "login": "Luis85",
          "id": 3923861,
          "node_id": "MDQ6VXNlcjM5MjM4NjE=",
          "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/Luis85",
          "html_url": "https://github.com/Luis85",
          "followers_url": "https://api.github.com/users/Luis85/followers",
          "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
          "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
          "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
          "organizations_url": "https://api.github.com/users/Luis85/orgs",
          "repos_url": "https://api.github.com/users/Luis85/repos",
          "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
          "received_events_url": "https://api.github.com/users/Luis85/received_events",
          "type": "User",
          "user_view_type": "public",
          "site_admin": false
        },
        "labels": [
          {
            "id": 10832181916,
            "node_id": "LA_kwDOSNUxQM8AAAAChaX6nA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap",
            "name": "roadmap",
            "color": "5319e7",
            "default": false,
            "description": "Roadmap epic / version-tracking issue"
          },
          {
            "id": 10845759385,
            "node_id": "LA_kwDOSNUxQM8AAAAChnUnmQ",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P3",
            "name": "P3",
            "color": "fbca04",
            "default": false,
            "description": "Medium / planned, can wait"
          },
          {
            "id": 10872208529,
            "node_id": "LA_kwDOSNUxQM8AAAACiAi8kQ",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:obsidian-plugin",
            "name": "roadmap:obsidian-plugin",
            "color": "22d3ee",
            "default": false,
            "description": "v2.0 Obsidian plugin — install and run the workflow inside a vault from released versions"
          }
        ],
        "state": "open",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 0,
        "created_at": "2026-05-01T09:09:03Z",
        "updated_at": "2026-05-05T18:48:39Z",
        "closed_at": null,
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "sub_issues_summary": {
          "total": 0,
          "completed": 0,
          "percent_completed": 0
        },
        "issue_dependencies_summary": {
          "blocked_by": 0,
          "total_blocked_by": 0,
          "blocking": 0,
          "total_blocking": 0
        },
        "body": "## Purpose\n\nTrack and formulate the v2.0 direction before adding implementation artifacts to the repository.\n\n## Concept\n\nv2.0 should explore an Obsidian plugin that makes the agentic workflow template easier to install, understand, run, and maintain inside a user's Obsidian vault.\n\nThe plugin would not replace the repository workflow. Instead, it should consume released packages, versions, or published template artifacts from this repo and install them into a user's vault in a controlled, user-friendly way.\n\n## Product Idea\n\nCreate an Obsidian plugin that:\n\n- installs the workflow template into a user's vault without requiring manual copying or repo familiarity;\n- relies on released versions of `agentic-workflow` rather than unstable working-tree content;\n- supports updates or migrations between released template versions;\n- provides a clear UI for starting and executing the process;\n- helps users interface with agents from within Obsidian;\n- lets users consume, review, and further edit generated workflow outputs in their vault;\n- keeps artifacts compatible with the repository's spec-driven workflow, traceability, quality gates, and stage model.\n\n## Initial Scope Areas\n\n### Template installation\n\n- Select a released `agentic-workflow` version.\n- Install required folders, templates, docs, and configuration into a vault.\n- Detect existing installations and avoid overwriting user work without confirmation.\n- Track installed version and local customizations.\n\n### Versioning and updates\n\n- Use published releases/packages as the source of truth.\n- Provide upgrade paths between versions.\n- Surface changelogs and migration notes.\n- Support dry-run/update previews before modifying vault files.\n\n### Workflow UI\n\n- Offer an approachable interface for the stage-based workflow.\n- Show current stage, required inputs, expected outputs, and quality gates.\n- Guide users through creating or editing specs, workflow state, decisions, tasks, and review artifacts.\n- Make the process understandable without requiring users to read the full repository first.\n\n### Agent interface\n\n- Provide a user-friendly way to invoke or coordinate with agents.\n- Present agent outputs inside Obsidian in editable Markdown form.\n- Preserve traceability IDs, workflow-state updates, clarifications, and handoffs.\n- Keep humans in control of acceptance, escalation, and state transitions.\n\n### Artifact consumption and editing\n\n- Make generated outputs easy to inspect, refine, link, and continue editing in Obsidian.\n- Use Obsidian-native affordances where useful: notes, links, panes, commands, settings, and file navigation.\n- Keep artifacts portable Markdown rather than plugin-locked data where possible.\n\n## Open Questions\n\n- What is the minimum useful v2.0 plugin scope: installer only, workflow runner, agent interface, or all three?\n- Should the plugin install the whole template or a project-specific subset?\n- What should be packaged and released by this repo for plugin consumption?\n- How should vault-local customizations be preserved across updates?\n- How should the plugin represent workflow state and stage transitions in the UI?\n- Which agent runtimes or tools should the plugin integrate with first?\n- What security and privacy constraints apply when agents read or write vault content?\n- Should this plugin live in this repository, a sibling repository, or a generated package?\n- What acceptance criteria define a successful v2.0 alpha?\n\n## Candidate Milestones\n\n1. Define v2.0 product brief and constraints.\n2. Decide packaging/release model for template artifacts.\n3. Specify Obsidian plugin UX and command model.\n4. Prototype installer flow against a released template bundle.\n5. Prototype workflow-state UI and stage navigation.\n6. Prototype agent-output import/edit/review loop.\n7. Define migration/update behavior.\n8. Ship alpha plugin with documentation and example vault flow.\n\n## Notes\n\nThis issue is intentionally a planning container. Implementation should wait until the v2.0 direction, scope, and acceptance criteria are formulated clearly enough to add repo artifacts through the normal workflow.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/96/reactions",
          "total_count": 0,
          "+1": 0,
          "-1": 0,
          "laugh": 0,
          "hooray": 0,
          "confused": 0,
          "heart": 0,
          "rocket": 0,
          "eyes": 0
        },
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/96/timeline",
        "performed_via_github_app": {
          "id": 1144995,
          "client_id": "Iv23liVemv8A9if9v0F2",
          "slug": "chatgpt-codex-connector",
          "node_id": "A_kwHOAOQ6Gs4AEXij",
          "owner": {
            "login": "openai",
            "id": 14957082,
            "node_id": "MDEyOk9yZ2FuaXphdGlvbjE0OTU3MDgy",
            "avatar_url": "https://avatars.githubusercontent.com/u/14957082?v=4",
            "gravatar_id": "",
            "url": "https://api.github.com/users/openai",
            "html_url": "https://github.com/openai",
            "followers_url": "https://api.github.com/users/openai/followers",
            "following_url": "https://api.github.com/users/openai/following{/other_user}",
            "gists_url": "https://api.github.com/users/openai/gists{/gist_id}",
            "starred_url": "https://api.github.com/users/openai/starred{/owner}{/repo}",
            "subscriptions_url": "https://api.github.com/users/openai/subscriptions",
            "organizations_url": "https://api.github.com/users/openai/orgs",
            "repos_url": "https://api.github.com/users/openai/repos",
            "events_url": "https://api.github.com/users/openai/events{/privacy}",
            "received_events_url": "https://api.github.com/users/openai/received_events",
            "type": "Organization",
            "user_view_type": "public",
            "site_admin": false
          },
          "name": "ChatGPT Codex Connector",
          "description": "Bring ChatGPT and Codex to your GitHub repositories.",
          "external_url": "https://www.chatgpt.com",
          "html_url": "https://github.com/apps/chatgpt-codex-connector",
          "created_at": "2025-02-14T01:37:05Z",
          "updated_at": "2026-04-20T16:37:15Z",
          "permissions": {
            "actions": "write",
            "checks": "read",
            "contents": "write",
            "emails": "read",
            "issues": "write",
            "metadata": "read",
            "pull_requests": "write",
            "statuses": "read",
            "workflows": "write"
          },
          "events": [
            "check_run",
            "check_suite",
            "commit_comment",
            "issues",
            "issue_comment",
            "pull_request",
            "pull_request_review",
            "pull_request_review_comment",
            "pull_request_review_thread",
            "repository",
            "status",
            "sub_issues"
          ]
        },
        "state_reason": null,
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25094321310,
      "node_id": "LE_lADOSNUxQM8AAAABBBiBWs8AAAAF17z0ng",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25094321310",
      "actor": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "event": "labeled",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-05-02T13:41:39Z",
      "label": {
        "name": "P3",
        "color": "fbca04"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/96",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/96/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/96/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/96/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/96",
        "id": 4363682138,
        "node_id": "I_kwDOSNUxQM8AAAABBBiBWg",
        "number": 96,
        "title": "v2.0 planning: Obsidian plugin for user-friendly workflow installation and execution",
        "user": {
          "login": "Luis85",
          "id": 3923861,
          "node_id": "MDQ6VXNlcjM5MjM4NjE=",
          "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/Luis85",
          "html_url": "https://github.com/Luis85",
          "followers_url": "https://api.github.com/users/Luis85/followers",
          "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
          "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
          "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
          "organizations_url": "https://api.github.com/users/Luis85/orgs",
          "repos_url": "https://api.github.com/users/Luis85/repos",
          "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
          "received_events_url": "https://api.github.com/users/Luis85/received_events",
          "type": "User",
          "user_view_type": "public",
          "site_admin": false
        },
        "labels": [
          {
            "id": 10832181916,
            "node_id": "LA_kwDOSNUxQM8AAAAChaX6nA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap",
            "name": "roadmap",
            "color": "5319e7",
            "default": false,
            "description": "Roadmap epic / version-tracking issue"
          },
          {
            "id": 10845759385,
            "node_id": "LA_kwDOSNUxQM8AAAAChnUnmQ",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P3",
            "name": "P3",
            "color": "fbca04",
            "default": false,
            "description": "Medium / planned, can wait"
          },
          {
            "id": 10872208529,
            "node_id": "LA_kwDOSNUxQM8AAAACiAi8kQ",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:obsidian-plugin",
            "name": "roadmap:obsidian-plugin",
            "color": "22d3ee",
            "default": false,
            "description": "v2.0 Obsidian plugin — install and run the workflow inside a vault from released versions"
          }
        ],
        "state": "open",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 0,
        "created_at": "2026-05-01T09:09:03Z",
        "updated_at": "2026-05-05T18:48:39Z",
        "closed_at": null,
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "sub_issues_summary": {
          "total": 0,
          "completed": 0,
          "percent_completed": 0
        },
        "issue_dependencies_summary": {
          "blocked_by": 0,
          "total_blocked_by": 0,
          "blocking": 0,
          "total_blocking": 0
        },
        "body": "## Purpose\n\nTrack and formulate the v2.0 direction before adding implementation artifacts to the repository.\n\n## Concept\n\nv2.0 should explore an Obsidian plugin that makes the agentic workflow template easier to install, understand, run, and maintain inside a user's Obsidian vault.\n\nThe plugin would not replace the repository workflow. Instead, it should consume released packages, versions, or published template artifacts from this repo and install them into a user's vault in a controlled, user-friendly way.\n\n## Product Idea\n\nCreate an Obsidian plugin that:\n\n- installs the workflow template into a user's vault without requiring manual copying or repo familiarity;\n- relies on released versions of `agentic-workflow` rather than unstable working-tree content;\n- supports updates or migrations between released template versions;\n- provides a clear UI for starting and executing the process;\n- helps users interface with agents from within Obsidian;\n- lets users consume, review, and further edit generated workflow outputs in their vault;\n- keeps artifacts compatible with the repository's spec-driven workflow, traceability, quality gates, and stage model.\n\n## Initial Scope Areas\n\n### Template installation\n\n- Select a released `agentic-workflow` version.\n- Install required folders, templates, docs, and configuration into a vault.\n- Detect existing installations and avoid overwriting user work without confirmation.\n- Track installed version and local customizations.\n\n### Versioning and updates\n\n- Use published releases/packages as the source of truth.\n- Provide upgrade paths between versions.\n- Surface changelogs and migration notes.\n- Support dry-run/update previews before modifying vault files.\n\n### Workflow UI\n\n- Offer an approachable interface for the stage-based workflow.\n- Show current stage, required inputs, expected outputs, and quality gates.\n- Guide users through creating or editing specs, workflow state, decisions, tasks, and review artifacts.\n- Make the process understandable without requiring users to read the full repository first.\n\n### Agent interface\n\n- Provide a user-friendly way to invoke or coordinate with agents.\n- Present agent outputs inside Obsidian in editable Markdown form.\n- Preserve traceability IDs, workflow-state updates, clarifications, and handoffs.\n- Keep humans in control of acceptance, escalation, and state transitions.\n\n### Artifact consumption and editing\n\n- Make generated outputs easy to inspect, refine, link, and continue editing in Obsidian.\n- Use Obsidian-native affordances where useful: notes, links, panes, commands, settings, and file navigation.\n- Keep artifacts portable Markdown rather than plugin-locked data where possible.\n\n## Open Questions\n\n- What is the minimum useful v2.0 plugin scope: installer only, workflow runner, agent interface, or all three?\n- Should the plugin install the whole template or a project-specific subset?\n- What should be packaged and released by this repo for plugin consumption?\n- How should vault-local customizations be preserved across updates?\n- How should the plugin represent workflow state and stage transitions in the UI?\n- Which agent runtimes or tools should the plugin integrate with first?\n- What security and privacy constraints apply when agents read or write vault content?\n- Should this plugin live in this repository, a sibling repository, or a generated package?\n- What acceptance criteria define a successful v2.0 alpha?\n\n## Candidate Milestones\n\n1. Define v2.0 product brief and constraints.\n2. Decide packaging/release model for template artifacts.\n3. Specify Obsidian plugin UX and command model.\n4. Prototype installer flow against a released template bundle.\n5. Prototype workflow-state UI and stage navigation.\n6. Prototype agent-output import/edit/review loop.\n7. Define migration/update behavior.\n8. Ship alpha plugin with documentation and example vault flow.\n\n## Notes\n\nThis issue is intentionally a planning container. Implementation should wait until the v2.0 direction, scope, and acceptance criteria are formulated clearly enough to add repo artifacts through the normal workflow.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/96/reactions",
          "total_count": 0,
          "+1": 0,
          "-1": 0,
          "laugh": 0,
          "hooray": 0,
          "confused": 0,
          "heart": 0,
          "rocket": 0,
          "eyes": 0
        },
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/96/timeline",
        "performed_via_github_app": {
          "id": 1144995,
          "client_id": "Iv23liVemv8A9if9v0F2",
          "slug": "chatgpt-codex-connector",
          "node_id": "A_kwHOAOQ6Gs4AEXij",
          "owner": {
            "login": "openai",
            "id": 14957082,
            "node_id": "MDEyOk9yZ2FuaXphdGlvbjE0OTU3MDgy",
            "avatar_url": "https://avatars.githubusercontent.com/u/14957082?v=4",
            "gravatar_id": "",
            "url": "https://api.github.com/users/openai",
            "html_url": "https://github.com/openai",
            "followers_url": "https://api.github.com/users/openai/followers",
            "following_url": "https://api.github.com/users/openai/following{/other_user}",
            "gists_url": "https://api.github.com/users/openai/gists{/gist_id}",
            "starred_url": "https://api.github.com/users/openai/starred{/owner}{/repo}",
            "subscriptions_url": "https://api.github.com/users/openai/subscriptions",
            "organizations_url": "https://api.github.com/users/openai/orgs",
            "repos_url": "https://api.github.com/users/openai/repos",
            "events_url": "https://api.github.com/users/openai/events{/privacy}",
            "received_events_url": "https://api.github.com/users/openai/received_events",
            "type": "Organization",
            "user_view_type": "public",
            "site_admin": false
          },
          "name": "ChatGPT Codex Connector",
          "description": "Bring ChatGPT and Codex to your GitHub repositories.",
          "external_url": "https://www.chatgpt.com",
          "html_url": "https://github.com/apps/chatgpt-codex-connector",
          "created_at": "2025-02-14T01:37:05Z",
          "updated_at": "2026-04-20T16:37:15Z",
          "permissions": {
            "actions": "write",
            "checks": "read",
            "contents": "write",
            "emails": "read",
            "issues": "write",
            "metadata": "read",
            "pull_requests": "write",
            "statuses": "read",
            "workflows": "write"
          },
          "events": [
            "check_run",
            "check_suite",
            "commit_comment",
            "issues",
            "issue_comment",
            "pull_request",
            "pull_request_review",
            "pull_request_review_comment",
            "pull_request_review_thread",
            "repository",
            "status",
            "sub_issues"
          ]
        },
        "state_reason": null,
        "pinned_comment": null
      },
      "performed_via_github_app": null
    }
  ]
}
```

</details>
