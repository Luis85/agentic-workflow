---
number: 179
kind: pull-request
type: pull-request
type_locked: false
title: "feat(v06): PR-E agentic security review path (T-V06-010)"
aliases:
  - "feat(v06): PR-E agentic security review path (T-V06-010)"
state: open
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/179
author: Luis85
labels:
  - roadmap:agentic-security
milestone: null
assignees: []
created_at: 2026-05-02T09:39:06Z
updated_at: 2026-05-05T21:15:39Z
closed_at: null
comments_count: 0
events_count: 4
locked: false
feature_slug: null
stage: null
roadmap_status: planned
draft: true
merged: false
merged_at: null
merge_commit_sha: e172bca95730acc3508e7ac77431e3448a4a66d9
base_ref: develop
head_ref: feat/v06-agentic-security
review_count: 0
review_comments_count: 0
commit_count: 6
changed_files: 1
additions: 95
deletions: 0
tags:
  - roadmap:agentic-security
  - kind/pull-request
  - type/pull-request
  - status/planned
---

# feat(v06): PR-E agentic security review path (T-V06-010)

Source: https://github.com/Luis85/agentic-workflow/pull/179

## Body

## Current branch context

- Base retargeted to `develop` on 2026-05-04 after Shape B became the repository default.
- Merged `origin/develop` into head branch `feat/v06-agentic-security` and pushed `cdff2c4` during this refresh.
- PR remains draft until its scope-specific CLAR and Definition of Done items are complete.

## Refs

- Tracking issue: #91
- Milestone: v0.6
- Tasks: **T-V06-010**
- Plan: [`specs/version-0-6-plan/pr-plan-e-agentic-security.md`](https://github.com/Luis85/agentic-workflow/blob/feat/v06-agentic-security/specs/version-0-6-plan/pr-plan-e-agentic-security.md)

## Scope

Add OWASP-aligned review path for risks unique to autonomous tool-using agents. Internal risk-reduction guidance only — no certification or completeness claims.

| Task | Owner role | Description |
|---|---|---|
| T-V06-010 | reviewer | Add agentic security review doc/skill/checklist with all 7 risk categories |

## ⚠ CLAR resolution required (BLOCKING)

**CLAR-V06-002** — Confirm whether the agentic security review is a new optional track, a QA checklist extension, or both. **Resolve in #91 before T-V06-010 begins.** Drives doc location + skill structure.

## Spec references

- [requirements.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/requirements.md) — REQ-V06-007, REQ-V06-008
- [design.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/design.md) — *Agentic security review model*
- [spec.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/spec.md) — SPEC-V06-005
- [tasks.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/tasks.md) — T-V06-010

## Requirements satisfied

- **REQ-V06-007** — Add agentic security review path (must)
- **REQ-V06-008** — Avoid overstated security claims (must)
- **NFR-V06-003** — Hooks/security automation start opt-in and reversible
- **NFR-V06-005** — Public claims backed by evidence
- **SPEC-V06-005** — Agentic security review

## Test scenarios

| ID | Scenario | Expected |
|---|---|---|
| TEST-V06-007 | Reviewer runs agentic security review path | Findings cover OWASP-aligned risks + human authorization boundaries |
| TEST-V06-008 | Public docs describe security controls | Claims limited to internal risk reduction; no certification language |

## Risk categories (per design.md)

- Goal and instruction hijacking
- Tool misuse, unsafe permissions, destructive operations
- Excessive agency, missing human authorization
- Memory, context, artifact poisoning
- Secrets, credentials, private data exposure
- Inter-agent handoff failures, unreviewed autonomous outputs
- Observability and audit trail for agent actions

## Files of interest

- New `docs/agentic-security-review.md`
- New `templates/agentic-security-findings.md`
- New `.claude/skills/agentic-security-review/SKILL.md` (if track/skill chosen)
- Possibly extend `docs/quality-framework.md` / `docs/quality-assurance-track.md`
- `AGENTS.md`, `CLAUDE.md` — pointer entries
- `tools/automation-registry.yml`

## Definition of Done

- [ ] CLAR-V06-002 resolved on #91
- [ ] T-V06-010 review path doc landed with all 7 risk categories
- [ ] Finding-record template landed
- [ ] Public-facing language states limits + avoids certification
- [ ] Path wired opt-in (no default-path change)
- [ ] `npm run verify` green
- [ ] PR title matches `feat(v06): ...`

## Coordination

- No file overlap with other Wave 1 PRs.
- T-V06-012 (positioning) cites this after merge — coordinate language.

## Workflow refs

- [AGENTS.md](https://github.com/Luis85/agentic-workflow/blob/develop/AGENTS.md)
- [docs/specorator.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/specorator.md)
- [docs/quality-framework.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/quality-framework.md)
- [docs/quality-assurance-track.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/quality-assurance-track.md)
- [docs/security-ci.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/security-ci.md)
- [memory/constitution.md](https://github.com/Luis85/agentic-workflow/blob/develop/memory/constitution.md) — Article IX Reversibility

## Comments
_No comments._

## Issue Events

```json
[
  {
    "id": 25189840255,
    "node_id": "LE_lADOSNUxQM8AAAABBGMnlM8AAAAF3W51fw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25189840255",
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
    "created_at": "2026-05-05T18:49:25Z",
    "label": {
      "name": "roadmap:agentic-security",
      "color": "22d3ee"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/179",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/179/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/179/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/179/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/179",
      "id": 4368574356,
      "node_id": "PR_kwDOSNUxQM7Xn-CT",
      "number": 179,
      "title": "feat(v06): PR-E agentic security review path (T-V06-010)",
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
          "id": 10872207456,
          "node_id": "LA_kwDOSNUxQM8AAAACiAi4YA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:agentic-security",
          "name": "roadmap:agentic-security",
          "color": "22d3ee",
          "default": false,
          "description": "OWASP-aligned agentic security review — hijacking, tool misuse, authorization risks"
        }
      ],
      "state": "open",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 0,
      "created_at": "2026-05-02T09:39:06Z",
      "updated_at": "2026-05-05T21:15:39Z",
      "closed_at": null,
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": true,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/179",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/179",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/179.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/179.patch",
        "merged_at": null
      },
      "body": "## Current branch context\n\n- Base retargeted to `develop` on 2026-05-04 after Shape B became the repository default.\n- Merged `origin/develop` into head branch `feat/v06-agentic-security` and pushed `cdff2c4` during this refresh.\n- PR remains draft until its scope-specific CLAR and Definition of Done items are complete.\n\n## Refs\n\n- Tracking issue: #91\n- Milestone: v0.6\n- Tasks: **T-V06-010**\n- Plan: [`specs/version-0-6-plan/pr-plan-e-agentic-security.md`](https://github.com/Luis85/agentic-workflow/blob/feat/v06-agentic-security/specs/version-0-6-plan/pr-plan-e-agentic-security.md)\n\n## Scope\n\nAdd OWASP-aligned review path for risks unique to autonomous tool-using agents. Internal risk-reduction guidance only — no certification or completeness claims.\n\n| Task | Owner role | Description |\n|---|---|---|\n| T-V06-010 | reviewer | Add agentic security review doc/skill/checklist with all 7 risk categories |\n\n## ⚠ CLAR resolution required (BLOCKING)\n\n**CLAR-V06-002** — Confirm whether the agentic security review is a new optional track, a QA checklist extension, or both. **Resolve in #91 before T-V06-010 begins.** Drives doc location + skill structure.\n\n## Spec references\n\n- [requirements.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/requirements.md) — REQ-V06-007, REQ-V06-008\n- [design.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/design.md) — *Agentic security review model*\n- [spec.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/spec.md) — SPEC-V06-005\n- [tasks.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/tasks.md) — T-V06-010\n\n## Requirements satisfied\n\n- **REQ-V06-007** — Add agentic security review path (must)\n- **REQ-V06-008** — Avoid overstated security claims (must)\n- **NFR-V06-003** — Hooks/security automation start opt-in and reversible\n- **NFR-V06-005** — Public claims backed by evidence\n- **SPEC-V06-005** — Agentic security review\n\n## Test scenarios\n\n| ID | Scenario | Expected |\n|---|---|---|\n| TEST-V06-007 | Reviewer runs agentic security review path | Findings cover OWASP-aligned risks + human authorization boundaries |\n| TEST-V06-008 | Public docs describe security controls | Claims limited to internal risk reduction; no certification language |\n\n## Risk categories (per design.md)\n\n- Goal and instruction hijacking\n- Tool misuse, unsafe permissions, destructive operations\n- Excessive agency, missing human authorization\n- Memory, context, artifact poisoning\n- Secrets, credentials, private data exposure\n- Inter-agent handoff failures, unreviewed autonomous outputs\n- Observability and audit trail for agent actions\n\n## Files of interest\n\n- New `docs/agentic-security-review.md`\n- New `templates/agentic-security-findings.md`\n- New `.claude/skills/agentic-security-review/SKILL.md` (if track/skill chosen)\n- Possibly extend `docs/quality-framework.md` / `docs/quality-assurance-track.md`\n- `AGENTS.md`, `CLAUDE.md` — pointer entries\n- `tools/automation-registry.yml`\n\n## Definition of Done\n\n- [ ] CLAR-V06-002 resolved on #91\n- [ ] T-V06-010 review path doc landed with all 7 risk categories\n- [ ] Finding-record template landed\n- [ ] Public-facing language states limits + avoids certification\n- [ ] Path wired opt-in (no default-path change)\n- [ ] `npm run verify` green\n- [ ] PR title matches `feat(v06): ...`\n\n## Coordination\n\n- No file overlap with other Wave 1 PRs.\n- T-V06-012 (positioning) cites this after merge — coordinate language.\n\n## Workflow refs\n\n- [AGENTS.md](https://github.com/Luis85/agentic-workflow/blob/develop/AGENTS.md)\n- [docs/specorator.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/specorator.md)\n- [docs/quality-framework.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/quality-framework.md)\n- [docs/quality-assurance-track.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/quality-assurance-track.md)\n- [docs/security-ci.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/security-ci.md)\n- [memory/constitution.md](https://github.com/Luis85/agentic-workflow/blob/develop/memory/constitution.md) — Article IX Reversibility",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/179/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/179/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25113482240,
    "node_id": "BRCE_lADOSNUxQM8AAAABBGMnlM8AAAAF2OFUAA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25113482240",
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
    "event": "base_ref_changed",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-05-03T22:33:14Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/179",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/179/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/179/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/179/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/179",
      "id": 4368574356,
      "node_id": "PR_kwDOSNUxQM7Xn-CT",
      "number": 179,
      "title": "feat(v06): PR-E agentic security review path (T-V06-010)",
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
          "id": 10872207456,
          "node_id": "LA_kwDOSNUxQM8AAAACiAi4YA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:agentic-security",
          "name": "roadmap:agentic-security",
          "color": "22d3ee",
          "default": false,
          "description": "OWASP-aligned agentic security review — hijacking, tool misuse, authorization risks"
        }
      ],
      "state": "open",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 0,
      "created_at": "2026-05-02T09:39:06Z",
      "updated_at": "2026-05-05T21:15:39Z",
      "closed_at": null,
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": true,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/179",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/179",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/179.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/179.patch",
        "merged_at": null
      },
      "body": "## Current branch context\n\n- Base retargeted to `develop` on 2026-05-04 after Shape B became the repository default.\n- Merged `origin/develop` into head branch `feat/v06-agentic-security` and pushed `cdff2c4` during this refresh.\n- PR remains draft until its scope-specific CLAR and Definition of Done items are complete.\n\n## Refs\n\n- Tracking issue: #91\n- Milestone: v0.6\n- Tasks: **T-V06-010**\n- Plan: [`specs/version-0-6-plan/pr-plan-e-agentic-security.md`](https://github.com/Luis85/agentic-workflow/blob/feat/v06-agentic-security/specs/version-0-6-plan/pr-plan-e-agentic-security.md)\n\n## Scope\n\nAdd OWASP-aligned review path for risks unique to autonomous tool-using agents. Internal risk-reduction guidance only — no certification or completeness claims.\n\n| Task | Owner role | Description |\n|---|---|---|\n| T-V06-010 | reviewer | Add agentic security review doc/skill/checklist with all 7 risk categories |\n\n## ⚠ CLAR resolution required (BLOCKING)\n\n**CLAR-V06-002** — Confirm whether the agentic security review is a new optional track, a QA checklist extension, or both. **Resolve in #91 before T-V06-010 begins.** Drives doc location + skill structure.\n\n## Spec references\n\n- [requirements.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/requirements.md) — REQ-V06-007, REQ-V06-008\n- [design.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/design.md) — *Agentic security review model*\n- [spec.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/spec.md) — SPEC-V06-005\n- [tasks.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/tasks.md) — T-V06-010\n\n## Requirements satisfied\n\n- **REQ-V06-007** — Add agentic security review path (must)\n- **REQ-V06-008** — Avoid overstated security claims (must)\n- **NFR-V06-003** — Hooks/security automation start opt-in and reversible\n- **NFR-V06-005** — Public claims backed by evidence\n- **SPEC-V06-005** — Agentic security review\n\n## Test scenarios\n\n| ID | Scenario | Expected |\n|---|---|---|\n| TEST-V06-007 | Reviewer runs agentic security review path | Findings cover OWASP-aligned risks + human authorization boundaries |\n| TEST-V06-008 | Public docs describe security controls | Claims limited to internal risk reduction; no certification language |\n\n## Risk categories (per design.md)\n\n- Goal and instruction hijacking\n- Tool misuse, unsafe permissions, destructive operations\n- Excessive agency, missing human authorization\n- Memory, context, artifact poisoning\n- Secrets, credentials, private data exposure\n- Inter-agent handoff failures, unreviewed autonomous outputs\n- Observability and audit trail for agent actions\n\n## Files of interest\n\n- New `docs/agentic-security-review.md`\n- New `templates/agentic-security-findings.md`\n- New `.claude/skills/agentic-security-review/SKILL.md` (if track/skill chosen)\n- Possibly extend `docs/quality-framework.md` / `docs/quality-assurance-track.md`\n- `AGENTS.md`, `CLAUDE.md` — pointer entries\n- `tools/automation-registry.yml`\n\n## Definition of Done\n\n- [ ] CLAR-V06-002 resolved on #91\n- [ ] T-V06-010 review path doc landed with all 7 risk categories\n- [ ] Finding-record template landed\n- [ ] Public-facing language states limits + avoids certification\n- [ ] Path wired opt-in (no default-path change)\n- [ ] `npm run verify` green\n- [ ] PR title matches `feat(v06): ...`\n\n## Coordination\n\n- No file overlap with other Wave 1 PRs.\n- T-V06-012 (positioning) cites this after merge — coordinate language.\n\n## Workflow refs\n\n- [AGENTS.md](https://github.com/Luis85/agentic-workflow/blob/develop/AGENTS.md)\n- [docs/specorator.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/specorator.md)\n- [docs/quality-framework.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/quality-framework.md)\n- [docs/quality-assurance-track.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/quality-assurance-track.md)\n- [docs/security-ci.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/security-ci.md)\n- [memory/constitution.md](https://github.com/Luis85/agentic-workflow/blob/develop/memory/constitution.md) — Article IX Reversibility",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/179/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/179/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25092376176,
    "node_id": "REFE_lADOSNUxQM8AAAABBGMnlM8AAAAF159GcA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25092376176",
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
    "event": "referenced",
    "commit_id": "8997bb1219ad18b077252fda412b0ac983ae5a7c",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/8997bb1219ad18b077252fda412b0ac983ae5a7c",
    "created_at": "2026-05-02T09:49:43Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/179",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/179/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/179/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/179/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/179",
      "id": 4368574356,
      "node_id": "PR_kwDOSNUxQM7Xn-CT",
      "number": 179,
      "title": "feat(v06): PR-E agentic security review path (T-V06-010)",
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
          "id": 10872207456,
          "node_id": "LA_kwDOSNUxQM8AAAACiAi4YA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:agentic-security",
          "name": "roadmap:agentic-security",
          "color": "22d3ee",
          "default": false,
          "description": "OWASP-aligned agentic security review — hijacking, tool misuse, authorization risks"
        }
      ],
      "state": "open",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 0,
      "created_at": "2026-05-02T09:39:06Z",
      "updated_at": "2026-05-05T21:15:39Z",
      "closed_at": null,
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": true,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/179",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/179",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/179.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/179.patch",
        "merged_at": null
      },
      "body": "## Current branch context\n\n- Base retargeted to `develop` on 2026-05-04 after Shape B became the repository default.\n- Merged `origin/develop` into head branch `feat/v06-agentic-security` and pushed `cdff2c4` during this refresh.\n- PR remains draft until its scope-specific CLAR and Definition of Done items are complete.\n\n## Refs\n\n- Tracking issue: #91\n- Milestone: v0.6\n- Tasks: **T-V06-010**\n- Plan: [`specs/version-0-6-plan/pr-plan-e-agentic-security.md`](https://github.com/Luis85/agentic-workflow/blob/feat/v06-agentic-security/specs/version-0-6-plan/pr-plan-e-agentic-security.md)\n\n## Scope\n\nAdd OWASP-aligned review path for risks unique to autonomous tool-using agents. Internal risk-reduction guidance only — no certification or completeness claims.\n\n| Task | Owner role | Description |\n|---|---|---|\n| T-V06-010 | reviewer | Add agentic security review doc/skill/checklist with all 7 risk categories |\n\n## ⚠ CLAR resolution required (BLOCKING)\n\n**CLAR-V06-002** — Confirm whether the agentic security review is a new optional track, a QA checklist extension, or both. **Resolve in #91 before T-V06-010 begins.** Drives doc location + skill structure.\n\n## Spec references\n\n- [requirements.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/requirements.md) — REQ-V06-007, REQ-V06-008\n- [design.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/design.md) — *Agentic security review model*\n- [spec.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/spec.md) — SPEC-V06-005\n- [tasks.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/tasks.md) — T-V06-010\n\n## Requirements satisfied\n\n- **REQ-V06-007** — Add agentic security review path (must)\n- **REQ-V06-008** — Avoid overstated security claims (must)\n- **NFR-V06-003** — Hooks/security automation start opt-in and reversible\n- **NFR-V06-005** — Public claims backed by evidence\n- **SPEC-V06-005** — Agentic security review\n\n## Test scenarios\n\n| ID | Scenario | Expected |\n|---|---|---|\n| TEST-V06-007 | Reviewer runs agentic security review path | Findings cover OWASP-aligned risks + human authorization boundaries |\n| TEST-V06-008 | Public docs describe security controls | Claims limited to internal risk reduction; no certification language |\n\n## Risk categories (per design.md)\n\n- Goal and instruction hijacking\n- Tool misuse, unsafe permissions, destructive operations\n- Excessive agency, missing human authorization\n- Memory, context, artifact poisoning\n- Secrets, credentials, private data exposure\n- Inter-agent handoff failures, unreviewed autonomous outputs\n- Observability and audit trail for agent actions\n\n## Files of interest\n\n- New `docs/agentic-security-review.md`\n- New `templates/agentic-security-findings.md`\n- New `.claude/skills/agentic-security-review/SKILL.md` (if track/skill chosen)\n- Possibly extend `docs/quality-framework.md` / `docs/quality-assurance-track.md`\n- `AGENTS.md`, `CLAUDE.md` — pointer entries\n- `tools/automation-registry.yml`\n\n## Definition of Done\n\n- [ ] CLAR-V06-002 resolved on #91\n- [ ] T-V06-010 review path doc landed with all 7 risk categories\n- [ ] Finding-record template landed\n- [ ] Public-facing language states limits + avoids certification\n- [ ] Path wired opt-in (no default-path change)\n- [ ] `npm run verify` green\n- [ ] PR title matches `feat(v06): ...`\n\n## Coordination\n\n- No file overlap with other Wave 1 PRs.\n- T-V06-012 (positioning) cites this after merge — coordinate language.\n\n## Workflow refs\n\n- [AGENTS.md](https://github.com/Luis85/agentic-workflow/blob/develop/AGENTS.md)\n- [docs/specorator.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/specorator.md)\n- [docs/quality-framework.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/quality-framework.md)\n- [docs/quality-assurance-track.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/quality-assurance-track.md)\n- [docs/security-ci.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/security-ci.md)\n- [memory/constitution.md](https://github.com/Luis85/agentic-workflow/blob/develop/memory/constitution.md) — Article IX Reversibility",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/179/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/179/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25092354342,
    "node_id": "REFE_lADOSNUxQM8AAAABBGMnlM8AAAAF157xJg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25092354342",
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
    "event": "referenced",
    "commit_id": "793bd96265fefc34812f14930715d9e944fdaf72",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/793bd96265fefc34812f14930715d9e944fdaf72",
    "created_at": "2026-05-02T09:47:09Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/179",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/179/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/179/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/179/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/179",
      "id": 4368574356,
      "node_id": "PR_kwDOSNUxQM7Xn-CT",
      "number": 179,
      "title": "feat(v06): PR-E agentic security review path (T-V06-010)",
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
          "id": 10872207456,
          "node_id": "LA_kwDOSNUxQM8AAAACiAi4YA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:agentic-security",
          "name": "roadmap:agentic-security",
          "color": "22d3ee",
          "default": false,
          "description": "OWASP-aligned agentic security review — hijacking, tool misuse, authorization risks"
        }
      ],
      "state": "open",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 0,
      "created_at": "2026-05-02T09:39:06Z",
      "updated_at": "2026-05-05T21:15:39Z",
      "closed_at": null,
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": true,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/179",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/179",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/179.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/179.patch",
        "merged_at": null
      },
      "body": "## Current branch context\n\n- Base retargeted to `develop` on 2026-05-04 after Shape B became the repository default.\n- Merged `origin/develop` into head branch `feat/v06-agentic-security` and pushed `cdff2c4` during this refresh.\n- PR remains draft until its scope-specific CLAR and Definition of Done items are complete.\n\n## Refs\n\n- Tracking issue: #91\n- Milestone: v0.6\n- Tasks: **T-V06-010**\n- Plan: [`specs/version-0-6-plan/pr-plan-e-agentic-security.md`](https://github.com/Luis85/agentic-workflow/blob/feat/v06-agentic-security/specs/version-0-6-plan/pr-plan-e-agentic-security.md)\n\n## Scope\n\nAdd OWASP-aligned review path for risks unique to autonomous tool-using agents. Internal risk-reduction guidance only — no certification or completeness claims.\n\n| Task | Owner role | Description |\n|---|---|---|\n| T-V06-010 | reviewer | Add agentic security review doc/skill/checklist with all 7 risk categories |\n\n## ⚠ CLAR resolution required (BLOCKING)\n\n**CLAR-V06-002** — Confirm whether the agentic security review is a new optional track, a QA checklist extension, or both. **Resolve in #91 before T-V06-010 begins.** Drives doc location + skill structure.\n\n## Spec references\n\n- [requirements.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/requirements.md) — REQ-V06-007, REQ-V06-008\n- [design.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/design.md) — *Agentic security review model*\n- [spec.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/spec.md) — SPEC-V06-005\n- [tasks.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/tasks.md) — T-V06-010\n\n## Requirements satisfied\n\n- **REQ-V06-007** — Add agentic security review path (must)\n- **REQ-V06-008** — Avoid overstated security claims (must)\n- **NFR-V06-003** — Hooks/security automation start opt-in and reversible\n- **NFR-V06-005** — Public claims backed by evidence\n- **SPEC-V06-005** — Agentic security review\n\n## Test scenarios\n\n| ID | Scenario | Expected |\n|---|---|---|\n| TEST-V06-007 | Reviewer runs agentic security review path | Findings cover OWASP-aligned risks + human authorization boundaries |\n| TEST-V06-008 | Public docs describe security controls | Claims limited to internal risk reduction; no certification language |\n\n## Risk categories (per design.md)\n\n- Goal and instruction hijacking\n- Tool misuse, unsafe permissions, destructive operations\n- Excessive agency, missing human authorization\n- Memory, context, artifact poisoning\n- Secrets, credentials, private data exposure\n- Inter-agent handoff failures, unreviewed autonomous outputs\n- Observability and audit trail for agent actions\n\n## Files of interest\n\n- New `docs/agentic-security-review.md`\n- New `templates/agentic-security-findings.md`\n- New `.claude/skills/agentic-security-review/SKILL.md` (if track/skill chosen)\n- Possibly extend `docs/quality-framework.md` / `docs/quality-assurance-track.md`\n- `AGENTS.md`, `CLAUDE.md` — pointer entries\n- `tools/automation-registry.yml`\n\n## Definition of Done\n\n- [ ] CLAR-V06-002 resolved on #91\n- [ ] T-V06-010 review path doc landed with all 7 risk categories\n- [ ] Finding-record template landed\n- [ ] Public-facing language states limits + avoids certification\n- [ ] Path wired opt-in (no default-path change)\n- [ ] `npm run verify` green\n- [ ] PR title matches `feat(v06): ...`\n\n## Coordination\n\n- No file overlap with other Wave 1 PRs.\n- T-V06-012 (positioning) cites this after merge — coordinate language.\n\n## Workflow refs\n\n- [AGENTS.md](https://github.com/Luis85/agentic-workflow/blob/develop/AGENTS.md)\n- [docs/specorator.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/specorator.md)\n- [docs/quality-framework.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/quality-framework.md)\n- [docs/quality-assurance-track.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/quality-assurance-track.md)\n- [docs/security-ci.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/security-ci.md)\n- [memory/constitution.md](https://github.com/Luis85/agentic-workflow/blob/develop/memory/constitution.md) — Article IX Reversibility",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/179/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/179/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  }
]
```

## Reviews
_No reviews._

## Review Comments
_No review comments._

## Raw API Payload

<details>
<summary>JSON snapshot</summary>

```json
{
  "type": "pull_request",
  "item": {
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/179",
    "id": 3617579155,
    "node_id": "PR_kwDOSNUxQM7Xn-CT",
    "html_url": "https://github.com/Luis85/agentic-workflow/pull/179",
    "diff_url": "https://github.com/Luis85/agentic-workflow/pull/179.diff",
    "patch_url": "https://github.com/Luis85/agentic-workflow/pull/179.patch",
    "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/179",
    "number": 179,
    "state": "open",
    "locked": false,
    "title": "feat(v06): PR-E agentic security review path (T-V06-010)",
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
    "body": "## Current branch context\n\n- Base retargeted to `develop` on 2026-05-04 after Shape B became the repository default.\n- Merged `origin/develop` into head branch `feat/v06-agentic-security` and pushed `cdff2c4` during this refresh.\n- PR remains draft until its scope-specific CLAR and Definition of Done items are complete.\n\n## Refs\n\n- Tracking issue: #91\n- Milestone: v0.6\n- Tasks: **T-V06-010**\n- Plan: [`specs/version-0-6-plan/pr-plan-e-agentic-security.md`](https://github.com/Luis85/agentic-workflow/blob/feat/v06-agentic-security/specs/version-0-6-plan/pr-plan-e-agentic-security.md)\n\n## Scope\n\nAdd OWASP-aligned review path for risks unique to autonomous tool-using agents. Internal risk-reduction guidance only — no certification or completeness claims.\n\n| Task | Owner role | Description |\n|---|---|---|\n| T-V06-010 | reviewer | Add agentic security review doc/skill/checklist with all 7 risk categories |\n\n## ⚠ CLAR resolution required (BLOCKING)\n\n**CLAR-V06-002** — Confirm whether the agentic security review is a new optional track, a QA checklist extension, or both. **Resolve in #91 before T-V06-010 begins.** Drives doc location + skill structure.\n\n## Spec references\n\n- [requirements.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/requirements.md) — REQ-V06-007, REQ-V06-008\n- [design.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/design.md) — *Agentic security review model*\n- [spec.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/spec.md) — SPEC-V06-005\n- [tasks.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/tasks.md) — T-V06-010\n\n## Requirements satisfied\n\n- **REQ-V06-007** — Add agentic security review path (must)\n- **REQ-V06-008** — Avoid overstated security claims (must)\n- **NFR-V06-003** — Hooks/security automation start opt-in and reversible\n- **NFR-V06-005** — Public claims backed by evidence\n- **SPEC-V06-005** — Agentic security review\n\n## Test scenarios\n\n| ID | Scenario | Expected |\n|---|---|---|\n| TEST-V06-007 | Reviewer runs agentic security review path | Findings cover OWASP-aligned risks + human authorization boundaries |\n| TEST-V06-008 | Public docs describe security controls | Claims limited to internal risk reduction; no certification language |\n\n## Risk categories (per design.md)\n\n- Goal and instruction hijacking\n- Tool misuse, unsafe permissions, destructive operations\n- Excessive agency, missing human authorization\n- Memory, context, artifact poisoning\n- Secrets, credentials, private data exposure\n- Inter-agent handoff failures, unreviewed autonomous outputs\n- Observability and audit trail for agent actions\n\n## Files of interest\n\n- New `docs/agentic-security-review.md`\n- New `templates/agentic-security-findings.md`\n- New `.claude/skills/agentic-security-review/SKILL.md` (if track/skill chosen)\n- Possibly extend `docs/quality-framework.md` / `docs/quality-assurance-track.md`\n- `AGENTS.md`, `CLAUDE.md` — pointer entries\n- `tools/automation-registry.yml`\n\n## Definition of Done\n\n- [ ] CLAR-V06-002 resolved on #91\n- [ ] T-V06-010 review path doc landed with all 7 risk categories\n- [ ] Finding-record template landed\n- [ ] Public-facing language states limits + avoids certification\n- [ ] Path wired opt-in (no default-path change)\n- [ ] `npm run verify` green\n- [ ] PR title matches `feat(v06): ...`\n\n## Coordination\n\n- No file overlap with other Wave 1 PRs.\n- T-V06-012 (positioning) cites this after merge — coordinate language.\n\n## Workflow refs\n\n- [AGENTS.md](https://github.com/Luis85/agentic-workflow/blob/develop/AGENTS.md)\n- [docs/specorator.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/specorator.md)\n- [docs/quality-framework.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/quality-framework.md)\n- [docs/quality-assurance-track.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/quality-assurance-track.md)\n- [docs/security-ci.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/security-ci.md)\n- [memory/constitution.md](https://github.com/Luis85/agentic-workflow/blob/develop/memory/constitution.md) — Article IX Reversibility",
    "created_at": "2026-05-02T09:39:06Z",
    "updated_at": "2026-05-05T21:15:39Z",
    "closed_at": null,
    "merged_at": null,
    "merge_commit_sha": "e172bca95730acc3508e7ac77431e3448a4a66d9",
    "assignees": [],
    "requested_reviewers": [],
    "requested_teams": [],
    "labels": [
      {
        "id": 10872207456,
        "node_id": "LA_kwDOSNUxQM8AAAACiAi4YA",
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:agentic-security",
        "name": "roadmap:agentic-security",
        "color": "22d3ee",
        "default": false,
        "description": "OWASP-aligned agentic security review — hijacking, tool misuse, authorization risks"
      }
    ],
    "milestone": null,
    "draft": true,
    "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/179/commits",
    "review_comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/179/comments",
    "review_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/179/comments",
    "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/5563122d37fce2233be6d43d79ec8603f021ad9d",
    "head": {
      "label": "Luis85:feat/v06-agentic-security",
      "ref": "feat/v06-agentic-security",
      "sha": "5563122d37fce2233be6d43d79ec8603f021ad9d",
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
      "repo": {
        "id": 1221931328,
        "node_id": "R_kgDOSNUxQA",
        "name": "agentic-workflow",
        "full_name": "Luis85/agentic-workflow",
        "private": false,
        "owner": {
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
        "html_url": "https://github.com/Luis85/agentic-workflow",
        "description": "Specorator Workflow - spec-driven, agentic development workflow template for Claude Code. Specs first, code second.",
        "fork": false,
        "url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "forks_url": "https://api.github.com/repos/Luis85/agentic-workflow/forks",
        "keys_url": "https://api.github.com/repos/Luis85/agentic-workflow/keys{/key_id}",
        "collaborators_url": "https://api.github.com/repos/Luis85/agentic-workflow/collaborators{/collaborator}",
        "teams_url": "https://api.github.com/repos/Luis85/agentic-workflow/teams",
        "hooks_url": "https://api.github.com/repos/Luis85/agentic-workflow/hooks",
        "issue_events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events{/number}",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/events",
        "assignees_url": "https://api.github.com/repos/Luis85/agentic-workflow/assignees{/user}",
        "branches_url": "https://api.github.com/repos/Luis85/agentic-workflow/branches{/branch}",
        "tags_url": "https://api.github.com/repos/Luis85/agentic-workflow/tags",
        "blobs_url": "https://api.github.com/repos/Luis85/agentic-workflow/git/blobs{/sha}",
        "git_tags_url": "https://api.github.com/repos/Luis85/agentic-workflow/git/tags{/sha}",
        "git_refs_url": "https://api.github.com/repos/Luis85/agentic-workflow/git/refs{/sha}",
        "trees_url": "https://api.github.com/repos/Luis85/agentic-workflow/git/trees{/sha}",
        "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/{sha}",
        "languages_url": "https://api.github.com/repos/Luis85/agentic-workflow/languages",
        "stargazers_url": "https://api.github.com/repos/Luis85/agentic-workflow/stargazers",
        "contributors_url": "https://api.github.com/repos/Luis85/agentic-workflow/contributors",
        "subscribers_url": "https://api.github.com/repos/Luis85/agentic-workflow/subscribers",
        "subscription_url": "https://api.github.com/repos/Luis85/agentic-workflow/subscription",
        "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits{/sha}",
        "git_commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/git/commits{/sha}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/comments{/number}",
        "issue_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments{/number}",
        "contents_url": "https://api.github.com/repos/Luis85/agentic-workflow/contents/{+path}",
        "compare_url": "https://api.github.com/repos/Luis85/agentic-workflow/compare/{base}...{head}",
        "merges_url": "https://api.github.com/repos/Luis85/agentic-workflow/merges",
        "archive_url": "https://api.github.com/repos/Luis85/agentic-workflow/{archive_format}{/ref}",
        "downloads_url": "https://api.github.com/repos/Luis85/agentic-workflow/downloads",
        "issues_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues{/number}",
        "pulls_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls{/number}",
        "milestones_url": "https://api.github.com/repos/Luis85/agentic-workflow/milestones{/number}",
        "notifications_url": "https://api.github.com/repos/Luis85/agentic-workflow/notifications{?since,all,participating}",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/labels{/name}",
        "releases_url": "https://api.github.com/repos/Luis85/agentic-workflow/releases{/id}",
        "deployments_url": "https://api.github.com/repos/Luis85/agentic-workflow/deployments",
        "created_at": "2026-04-26T21:29:00Z",
        "updated_at": "2026-05-08T12:38:10Z",
        "pushed_at": "2026-05-08T12:49:38Z",
        "git_url": "git://github.com/Luis85/agentic-workflow.git",
        "ssh_url": "git@github.com:Luis85/agentic-workflow.git",
        "clone_url": "https://github.com/Luis85/agentic-workflow.git",
        "svn_url": "https://github.com/Luis85/agentic-workflow",
        "homepage": "https://luis85.github.io/agentic-workflow/",
        "size": 4439,
        "stargazers_count": 0,
        "watchers_count": 0,
        "language": "TypeScript",
        "has_issues": true,
        "has_projects": false,
        "has_downloads": true,
        "has_wiki": false,
        "has_pages": true,
        "has_discussions": false,
        "forks_count": 0,
        "mirror_url": null,
        "archived": false,
        "disabled": false,
        "open_issues_count": 33,
        "license": {
          "key": "mit",
          "name": "MIT License",
          "spdx_id": "MIT",
          "url": "https://api.github.com/licenses/mit",
          "node_id": "MDc6TGljZW5zZTEz"
        },
        "allow_forking": true,
        "is_template": false,
        "web_commit_signoff_required": false,
        "has_pull_requests": true,
        "pull_request_creation_policy": "all",
        "topics": [
          "agentic-development",
          "ai-workflow",
          "claude-ai",
          "spec-driven-development",
          "workflow-template"
        ],
        "visibility": "public",
        "forks": 0,
        "open_issues": 33,
        "watchers": 0,
        "default_branch": "develop"
      }
    },
    "base": {
      "label": "Luis85:develop",
      "ref": "develop",
      "sha": "41c2c5637a780180b8d4d6640f1b3f5b16c7d92c",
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
      "repo": {
        "id": 1221931328,
        "node_id": "R_kgDOSNUxQA",
        "name": "agentic-workflow",
        "full_name": "Luis85/agentic-workflow",
        "private": false,
        "owner": {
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
        "html_url": "https://github.com/Luis85/agentic-workflow",
        "description": "Specorator Workflow - spec-driven, agentic development workflow template for Claude Code. Specs first, code second.",
        "fork": false,
        "url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "forks_url": "https://api.github.com/repos/Luis85/agentic-workflow/forks",
        "keys_url": "https://api.github.com/repos/Luis85/agentic-workflow/keys{/key_id}",
        "collaborators_url": "https://api.github.com/repos/Luis85/agentic-workflow/collaborators{/collaborator}",
        "teams_url": "https://api.github.com/repos/Luis85/agentic-workflow/teams",
        "hooks_url": "https://api.github.com/repos/Luis85/agentic-workflow/hooks",
        "issue_events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events{/number}",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/events",
        "assignees_url": "https://api.github.com/repos/Luis85/agentic-workflow/assignees{/user}",
        "branches_url": "https://api.github.com/repos/Luis85/agentic-workflow/branches{/branch}",
        "tags_url": "https://api.github.com/repos/Luis85/agentic-workflow/tags",
        "blobs_url": "https://api.github.com/repos/Luis85/agentic-workflow/git/blobs{/sha}",
        "git_tags_url": "https://api.github.com/repos/Luis85/agentic-workflow/git/tags{/sha}",
        "git_refs_url": "https://api.github.com/repos/Luis85/agentic-workflow/git/refs{/sha}",
        "trees_url": "https://api.github.com/repos/Luis85/agentic-workflow/git/trees{/sha}",
        "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/{sha}",
        "languages_url": "https://api.github.com/repos/Luis85/agentic-workflow/languages",
        "stargazers_url": "https://api.github.com/repos/Luis85/agentic-workflow/stargazers",
        "contributors_url": "https://api.github.com/repos/Luis85/agentic-workflow/contributors",
        "subscribers_url": "https://api.github.com/repos/Luis85/agentic-workflow/subscribers",
        "subscription_url": "https://api.github.com/repos/Luis85/agentic-workflow/subscription",
        "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits{/sha}",
        "git_commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/git/commits{/sha}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/comments{/number}",
        "issue_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments{/number}",
        "contents_url": "https://api.github.com/repos/Luis85/agentic-workflow/contents/{+path}",
        "compare_url": "https://api.github.com/repos/Luis85/agentic-workflow/compare/{base}...{head}",
        "merges_url": "https://api.github.com/repos/Luis85/agentic-workflow/merges",
        "archive_url": "https://api.github.com/repos/Luis85/agentic-workflow/{archive_format}{/ref}",
        "downloads_url": "https://api.github.com/repos/Luis85/agentic-workflow/downloads",
        "issues_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues{/number}",
        "pulls_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls{/number}",
        "milestones_url": "https://api.github.com/repos/Luis85/agentic-workflow/milestones{/number}",
        "notifications_url": "https://api.github.com/repos/Luis85/agentic-workflow/notifications{?since,all,participating}",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/labels{/name}",
        "releases_url": "https://api.github.com/repos/Luis85/agentic-workflow/releases{/id}",
        "deployments_url": "https://api.github.com/repos/Luis85/agentic-workflow/deployments",
        "created_at": "2026-04-26T21:29:00Z",
        "updated_at": "2026-05-08T12:38:10Z",
        "pushed_at": "2026-05-08T12:49:38Z",
        "git_url": "git://github.com/Luis85/agentic-workflow.git",
        "ssh_url": "git@github.com:Luis85/agentic-workflow.git",
        "clone_url": "https://github.com/Luis85/agentic-workflow.git",
        "svn_url": "https://github.com/Luis85/agentic-workflow",
        "homepage": "https://luis85.github.io/agentic-workflow/",
        "size": 4439,
        "stargazers_count": 0,
        "watchers_count": 0,
        "language": "TypeScript",
        "has_issues": true,
        "has_projects": false,
        "has_downloads": true,
        "has_wiki": false,
        "has_pages": true,
        "has_discussions": false,
        "forks_count": 0,
        "mirror_url": null,
        "archived": false,
        "disabled": false,
        "open_issues_count": 33,
        "license": {
          "key": "mit",
          "name": "MIT License",
          "spdx_id": "MIT",
          "url": "https://api.github.com/licenses/mit",
          "node_id": "MDc6TGljZW5zZTEz"
        },
        "allow_forking": true,
        "is_template": false,
        "web_commit_signoff_required": false,
        "has_pull_requests": true,
        "pull_request_creation_policy": "all",
        "topics": [
          "agentic-development",
          "ai-workflow",
          "claude-ai",
          "spec-driven-development",
          "workflow-template"
        ],
        "visibility": "public",
        "forks": 0,
        "open_issues": 33,
        "watchers": 0,
        "default_branch": "develop"
      }
    },
    "_links": {
      "self": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/179"
      },
      "html": {
        "href": "https://github.com/Luis85/agentic-workflow/pull/179"
      },
      "issue": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/179"
      },
      "comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/179/comments"
      },
      "review_comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/179/comments"
      },
      "review_comment": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}"
      },
      "commits": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/179/commits"
      },
      "statuses": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/5563122d37fce2233be6d43d79ec8603f021ad9d"
      }
    },
    "author_association": "OWNER",
    "auto_merge": null,
    "assignee": null,
    "active_lock_reason": null,
    "commits": 6,
    "changed_files": 1,
    "additions": 95,
    "deletions": 0
  },
  "comments": [],
  "events": [
    {
      "id": 25189840255,
      "node_id": "LE_lADOSNUxQM8AAAABBGMnlM8AAAAF3W51fw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25189840255",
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
      "created_at": "2026-05-05T18:49:25Z",
      "label": {
        "name": "roadmap:agentic-security",
        "color": "22d3ee"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/179",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/179/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/179/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/179/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/179",
        "id": 4368574356,
        "node_id": "PR_kwDOSNUxQM7Xn-CT",
        "number": 179,
        "title": "feat(v06): PR-E agentic security review path (T-V06-010)",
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
            "id": 10872207456,
            "node_id": "LA_kwDOSNUxQM8AAAACiAi4YA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:agentic-security",
            "name": "roadmap:agentic-security",
            "color": "22d3ee",
            "default": false,
            "description": "OWASP-aligned agentic security review — hijacking, tool misuse, authorization risks"
          }
        ],
        "state": "open",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 0,
        "created_at": "2026-05-02T09:39:06Z",
        "updated_at": "2026-05-05T21:15:39Z",
        "closed_at": null,
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": true,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/179",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/179",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/179.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/179.patch",
          "merged_at": null
        },
        "body": "## Current branch context\n\n- Base retargeted to `develop` on 2026-05-04 after Shape B became the repository default.\n- Merged `origin/develop` into head branch `feat/v06-agentic-security` and pushed `cdff2c4` during this refresh.\n- PR remains draft until its scope-specific CLAR and Definition of Done items are complete.\n\n## Refs\n\n- Tracking issue: #91\n- Milestone: v0.6\n- Tasks: **T-V06-010**\n- Plan: [`specs/version-0-6-plan/pr-plan-e-agentic-security.md`](https://github.com/Luis85/agentic-workflow/blob/feat/v06-agentic-security/specs/version-0-6-plan/pr-plan-e-agentic-security.md)\n\n## Scope\n\nAdd OWASP-aligned review path for risks unique to autonomous tool-using agents. Internal risk-reduction guidance only — no certification or completeness claims.\n\n| Task | Owner role | Description |\n|---|---|---|\n| T-V06-010 | reviewer | Add agentic security review doc/skill/checklist with all 7 risk categories |\n\n## ⚠ CLAR resolution required (BLOCKING)\n\n**CLAR-V06-002** — Confirm whether the agentic security review is a new optional track, a QA checklist extension, or both. **Resolve in #91 before T-V06-010 begins.** Drives doc location + skill structure.\n\n## Spec references\n\n- [requirements.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/requirements.md) — REQ-V06-007, REQ-V06-008\n- [design.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/design.md) — *Agentic security review model*\n- [spec.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/spec.md) — SPEC-V06-005\n- [tasks.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/tasks.md) — T-V06-010\n\n## Requirements satisfied\n\n- **REQ-V06-007** — Add agentic security review path (must)\n- **REQ-V06-008** — Avoid overstated security claims (must)\n- **NFR-V06-003** — Hooks/security automation start opt-in and reversible\n- **NFR-V06-005** — Public claims backed by evidence\n- **SPEC-V06-005** — Agentic security review\n\n## Test scenarios\n\n| ID | Scenario | Expected |\n|---|---|---|\n| TEST-V06-007 | Reviewer runs agentic security review path | Findings cover OWASP-aligned risks + human authorization boundaries |\n| TEST-V06-008 | Public docs describe security controls | Claims limited to internal risk reduction; no certification language |\n\n## Risk categories (per design.md)\n\n- Goal and instruction hijacking\n- Tool misuse, unsafe permissions, destructive operations\n- Excessive agency, missing human authorization\n- Memory, context, artifact poisoning\n- Secrets, credentials, private data exposure\n- Inter-agent handoff failures, unreviewed autonomous outputs\n- Observability and audit trail for agent actions\n\n## Files of interest\n\n- New `docs/agentic-security-review.md`\n- New `templates/agentic-security-findings.md`\n- New `.claude/skills/agentic-security-review/SKILL.md` (if track/skill chosen)\n- Possibly extend `docs/quality-framework.md` / `docs/quality-assurance-track.md`\n- `AGENTS.md`, `CLAUDE.md` — pointer entries\n- `tools/automation-registry.yml`\n\n## Definition of Done\n\n- [ ] CLAR-V06-002 resolved on #91\n- [ ] T-V06-010 review path doc landed with all 7 risk categories\n- [ ] Finding-record template landed\n- [ ] Public-facing language states limits + avoids certification\n- [ ] Path wired opt-in (no default-path change)\n- [ ] `npm run verify` green\n- [ ] PR title matches `feat(v06): ...`\n\n## Coordination\n\n- No file overlap with other Wave 1 PRs.\n- T-V06-012 (positioning) cites this after merge — coordinate language.\n\n## Workflow refs\n\n- [AGENTS.md](https://github.com/Luis85/agentic-workflow/blob/develop/AGENTS.md)\n- [docs/specorator.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/specorator.md)\n- [docs/quality-framework.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/quality-framework.md)\n- [docs/quality-assurance-track.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/quality-assurance-track.md)\n- [docs/security-ci.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/security-ci.md)\n- [memory/constitution.md](https://github.com/Luis85/agentic-workflow/blob/develop/memory/constitution.md) — Article IX Reversibility",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/179/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/179/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25113482240,
      "node_id": "BRCE_lADOSNUxQM8AAAABBGMnlM8AAAAF2OFUAA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25113482240",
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
      "event": "base_ref_changed",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-05-03T22:33:14Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/179",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/179/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/179/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/179/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/179",
        "id": 4368574356,
        "node_id": "PR_kwDOSNUxQM7Xn-CT",
        "number": 179,
        "title": "feat(v06): PR-E agentic security review path (T-V06-010)",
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
            "id": 10872207456,
            "node_id": "LA_kwDOSNUxQM8AAAACiAi4YA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:agentic-security",
            "name": "roadmap:agentic-security",
            "color": "22d3ee",
            "default": false,
            "description": "OWASP-aligned agentic security review — hijacking, tool misuse, authorization risks"
          }
        ],
        "state": "open",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 0,
        "created_at": "2026-05-02T09:39:06Z",
        "updated_at": "2026-05-05T21:15:39Z",
        "closed_at": null,
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": true,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/179",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/179",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/179.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/179.patch",
          "merged_at": null
        },
        "body": "## Current branch context\n\n- Base retargeted to `develop` on 2026-05-04 after Shape B became the repository default.\n- Merged `origin/develop` into head branch `feat/v06-agentic-security` and pushed `cdff2c4` during this refresh.\n- PR remains draft until its scope-specific CLAR and Definition of Done items are complete.\n\n## Refs\n\n- Tracking issue: #91\n- Milestone: v0.6\n- Tasks: **T-V06-010**\n- Plan: [`specs/version-0-6-plan/pr-plan-e-agentic-security.md`](https://github.com/Luis85/agentic-workflow/blob/feat/v06-agentic-security/specs/version-0-6-plan/pr-plan-e-agentic-security.md)\n\n## Scope\n\nAdd OWASP-aligned review path for risks unique to autonomous tool-using agents. Internal risk-reduction guidance only — no certification or completeness claims.\n\n| Task | Owner role | Description |\n|---|---|---|\n| T-V06-010 | reviewer | Add agentic security review doc/skill/checklist with all 7 risk categories |\n\n## ⚠ CLAR resolution required (BLOCKING)\n\n**CLAR-V06-002** — Confirm whether the agentic security review is a new optional track, a QA checklist extension, or both. **Resolve in #91 before T-V06-010 begins.** Drives doc location + skill structure.\n\n## Spec references\n\n- [requirements.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/requirements.md) — REQ-V06-007, REQ-V06-008\n- [design.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/design.md) — *Agentic security review model*\n- [spec.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/spec.md) — SPEC-V06-005\n- [tasks.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/tasks.md) — T-V06-010\n\n## Requirements satisfied\n\n- **REQ-V06-007** — Add agentic security review path (must)\n- **REQ-V06-008** — Avoid overstated security claims (must)\n- **NFR-V06-003** — Hooks/security automation start opt-in and reversible\n- **NFR-V06-005** — Public claims backed by evidence\n- **SPEC-V06-005** — Agentic security review\n\n## Test scenarios\n\n| ID | Scenario | Expected |\n|---|---|---|\n| TEST-V06-007 | Reviewer runs agentic security review path | Findings cover OWASP-aligned risks + human authorization boundaries |\n| TEST-V06-008 | Public docs describe security controls | Claims limited to internal risk reduction; no certification language |\n\n## Risk categories (per design.md)\n\n- Goal and instruction hijacking\n- Tool misuse, unsafe permissions, destructive operations\n- Excessive agency, missing human authorization\n- Memory, context, artifact poisoning\n- Secrets, credentials, private data exposure\n- Inter-agent handoff failures, unreviewed autonomous outputs\n- Observability and audit trail for agent actions\n\n## Files of interest\n\n- New `docs/agentic-security-review.md`\n- New `templates/agentic-security-findings.md`\n- New `.claude/skills/agentic-security-review/SKILL.md` (if track/skill chosen)\n- Possibly extend `docs/quality-framework.md` / `docs/quality-assurance-track.md`\n- `AGENTS.md`, `CLAUDE.md` — pointer entries\n- `tools/automation-registry.yml`\n\n## Definition of Done\n\n- [ ] CLAR-V06-002 resolved on #91\n- [ ] T-V06-010 review path doc landed with all 7 risk categories\n- [ ] Finding-record template landed\n- [ ] Public-facing language states limits + avoids certification\n- [ ] Path wired opt-in (no default-path change)\n- [ ] `npm run verify` green\n- [ ] PR title matches `feat(v06): ...`\n\n## Coordination\n\n- No file overlap with other Wave 1 PRs.\n- T-V06-012 (positioning) cites this after merge — coordinate language.\n\n## Workflow refs\n\n- [AGENTS.md](https://github.com/Luis85/agentic-workflow/blob/develop/AGENTS.md)\n- [docs/specorator.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/specorator.md)\n- [docs/quality-framework.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/quality-framework.md)\n- [docs/quality-assurance-track.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/quality-assurance-track.md)\n- [docs/security-ci.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/security-ci.md)\n- [memory/constitution.md](https://github.com/Luis85/agentic-workflow/blob/develop/memory/constitution.md) — Article IX Reversibility",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/179/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/179/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25092376176,
      "node_id": "REFE_lADOSNUxQM8AAAABBGMnlM8AAAAF159GcA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25092376176",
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
      "event": "referenced",
      "commit_id": "8997bb1219ad18b077252fda412b0ac983ae5a7c",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/8997bb1219ad18b077252fda412b0ac983ae5a7c",
      "created_at": "2026-05-02T09:49:43Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/179",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/179/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/179/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/179/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/179",
        "id": 4368574356,
        "node_id": "PR_kwDOSNUxQM7Xn-CT",
        "number": 179,
        "title": "feat(v06): PR-E agentic security review path (T-V06-010)",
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
            "id": 10872207456,
            "node_id": "LA_kwDOSNUxQM8AAAACiAi4YA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:agentic-security",
            "name": "roadmap:agentic-security",
            "color": "22d3ee",
            "default": false,
            "description": "OWASP-aligned agentic security review — hijacking, tool misuse, authorization risks"
          }
        ],
        "state": "open",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 0,
        "created_at": "2026-05-02T09:39:06Z",
        "updated_at": "2026-05-05T21:15:39Z",
        "closed_at": null,
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": true,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/179",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/179",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/179.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/179.patch",
          "merged_at": null
        },
        "body": "## Current branch context\n\n- Base retargeted to `develop` on 2026-05-04 after Shape B became the repository default.\n- Merged `origin/develop` into head branch `feat/v06-agentic-security` and pushed `cdff2c4` during this refresh.\n- PR remains draft until its scope-specific CLAR and Definition of Done items are complete.\n\n## Refs\n\n- Tracking issue: #91\n- Milestone: v0.6\n- Tasks: **T-V06-010**\n- Plan: [`specs/version-0-6-plan/pr-plan-e-agentic-security.md`](https://github.com/Luis85/agentic-workflow/blob/feat/v06-agentic-security/specs/version-0-6-plan/pr-plan-e-agentic-security.md)\n\n## Scope\n\nAdd OWASP-aligned review path for risks unique to autonomous tool-using agents. Internal risk-reduction guidance only — no certification or completeness claims.\n\n| Task | Owner role | Description |\n|---|---|---|\n| T-V06-010 | reviewer | Add agentic security review doc/skill/checklist with all 7 risk categories |\n\n## ⚠ CLAR resolution required (BLOCKING)\n\n**CLAR-V06-002** — Confirm whether the agentic security review is a new optional track, a QA checklist extension, or both. **Resolve in #91 before T-V06-010 begins.** Drives doc location + skill structure.\n\n## Spec references\n\n- [requirements.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/requirements.md) — REQ-V06-007, REQ-V06-008\n- [design.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/design.md) — *Agentic security review model*\n- [spec.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/spec.md) — SPEC-V06-005\n- [tasks.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/tasks.md) — T-V06-010\n\n## Requirements satisfied\n\n- **REQ-V06-007** — Add agentic security review path (must)\n- **REQ-V06-008** — Avoid overstated security claims (must)\n- **NFR-V06-003** — Hooks/security automation start opt-in and reversible\n- **NFR-V06-005** — Public claims backed by evidence\n- **SPEC-V06-005** — Agentic security review\n\n## Test scenarios\n\n| ID | Scenario | Expected |\n|---|---|---|\n| TEST-V06-007 | Reviewer runs agentic security review path | Findings cover OWASP-aligned risks + human authorization boundaries |\n| TEST-V06-008 | Public docs describe security controls | Claims limited to internal risk reduction; no certification language |\n\n## Risk categories (per design.md)\n\n- Goal and instruction hijacking\n- Tool misuse, unsafe permissions, destructive operations\n- Excessive agency, missing human authorization\n- Memory, context, artifact poisoning\n- Secrets, credentials, private data exposure\n- Inter-agent handoff failures, unreviewed autonomous outputs\n- Observability and audit trail for agent actions\n\n## Files of interest\n\n- New `docs/agentic-security-review.md`\n- New `templates/agentic-security-findings.md`\n- New `.claude/skills/agentic-security-review/SKILL.md` (if track/skill chosen)\n- Possibly extend `docs/quality-framework.md` / `docs/quality-assurance-track.md`\n- `AGENTS.md`, `CLAUDE.md` — pointer entries\n- `tools/automation-registry.yml`\n\n## Definition of Done\n\n- [ ] CLAR-V06-002 resolved on #91\n- [ ] T-V06-010 review path doc landed with all 7 risk categories\n- [ ] Finding-record template landed\n- [ ] Public-facing language states limits + avoids certification\n- [ ] Path wired opt-in (no default-path change)\n- [ ] `npm run verify` green\n- [ ] PR title matches `feat(v06): ...`\n\n## Coordination\n\n- No file overlap with other Wave 1 PRs.\n- T-V06-012 (positioning) cites this after merge — coordinate language.\n\n## Workflow refs\n\n- [AGENTS.md](https://github.com/Luis85/agentic-workflow/blob/develop/AGENTS.md)\n- [docs/specorator.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/specorator.md)\n- [docs/quality-framework.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/quality-framework.md)\n- [docs/quality-assurance-track.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/quality-assurance-track.md)\n- [docs/security-ci.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/security-ci.md)\n- [memory/constitution.md](https://github.com/Luis85/agentic-workflow/blob/develop/memory/constitution.md) — Article IX Reversibility",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/179/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/179/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25092354342,
      "node_id": "REFE_lADOSNUxQM8AAAABBGMnlM8AAAAF157xJg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25092354342",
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
      "event": "referenced",
      "commit_id": "793bd96265fefc34812f14930715d9e944fdaf72",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/793bd96265fefc34812f14930715d9e944fdaf72",
      "created_at": "2026-05-02T09:47:09Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/179",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/179/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/179/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/179/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/179",
        "id": 4368574356,
        "node_id": "PR_kwDOSNUxQM7Xn-CT",
        "number": 179,
        "title": "feat(v06): PR-E agentic security review path (T-V06-010)",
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
            "id": 10872207456,
            "node_id": "LA_kwDOSNUxQM8AAAACiAi4YA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:agentic-security",
            "name": "roadmap:agentic-security",
            "color": "22d3ee",
            "default": false,
            "description": "OWASP-aligned agentic security review — hijacking, tool misuse, authorization risks"
          }
        ],
        "state": "open",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 0,
        "created_at": "2026-05-02T09:39:06Z",
        "updated_at": "2026-05-05T21:15:39Z",
        "closed_at": null,
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": true,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/179",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/179",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/179.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/179.patch",
          "merged_at": null
        },
        "body": "## Current branch context\n\n- Base retargeted to `develop` on 2026-05-04 after Shape B became the repository default.\n- Merged `origin/develop` into head branch `feat/v06-agentic-security` and pushed `cdff2c4` during this refresh.\n- PR remains draft until its scope-specific CLAR and Definition of Done items are complete.\n\n## Refs\n\n- Tracking issue: #91\n- Milestone: v0.6\n- Tasks: **T-V06-010**\n- Plan: [`specs/version-0-6-plan/pr-plan-e-agentic-security.md`](https://github.com/Luis85/agentic-workflow/blob/feat/v06-agentic-security/specs/version-0-6-plan/pr-plan-e-agentic-security.md)\n\n## Scope\n\nAdd OWASP-aligned review path for risks unique to autonomous tool-using agents. Internal risk-reduction guidance only — no certification or completeness claims.\n\n| Task | Owner role | Description |\n|---|---|---|\n| T-V06-010 | reviewer | Add agentic security review doc/skill/checklist with all 7 risk categories |\n\n## ⚠ CLAR resolution required (BLOCKING)\n\n**CLAR-V06-002** — Confirm whether the agentic security review is a new optional track, a QA checklist extension, or both. **Resolve in #91 before T-V06-010 begins.** Drives doc location + skill structure.\n\n## Spec references\n\n- [requirements.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/requirements.md) — REQ-V06-007, REQ-V06-008\n- [design.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/design.md) — *Agentic security review model*\n- [spec.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/spec.md) — SPEC-V06-005\n- [tasks.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/tasks.md) — T-V06-010\n\n## Requirements satisfied\n\n- **REQ-V06-007** — Add agentic security review path (must)\n- **REQ-V06-008** — Avoid overstated security claims (must)\n- **NFR-V06-003** — Hooks/security automation start opt-in and reversible\n- **NFR-V06-005** — Public claims backed by evidence\n- **SPEC-V06-005** — Agentic security review\n\n## Test scenarios\n\n| ID | Scenario | Expected |\n|---|---|---|\n| TEST-V06-007 | Reviewer runs agentic security review path | Findings cover OWASP-aligned risks + human authorization boundaries |\n| TEST-V06-008 | Public docs describe security controls | Claims limited to internal risk reduction; no certification language |\n\n## Risk categories (per design.md)\n\n- Goal and instruction hijacking\n- Tool misuse, unsafe permissions, destructive operations\n- Excessive agency, missing human authorization\n- Memory, context, artifact poisoning\n- Secrets, credentials, private data exposure\n- Inter-agent handoff failures, unreviewed autonomous outputs\n- Observability and audit trail for agent actions\n\n## Files of interest\n\n- New `docs/agentic-security-review.md`\n- New `templates/agentic-security-findings.md`\n- New `.claude/skills/agentic-security-review/SKILL.md` (if track/skill chosen)\n- Possibly extend `docs/quality-framework.md` / `docs/quality-assurance-track.md`\n- `AGENTS.md`, `CLAUDE.md` — pointer entries\n- `tools/automation-registry.yml`\n\n## Definition of Done\n\n- [ ] CLAR-V06-002 resolved on #91\n- [ ] T-V06-010 review path doc landed with all 7 risk categories\n- [ ] Finding-record template landed\n- [ ] Public-facing language states limits + avoids certification\n- [ ] Path wired opt-in (no default-path change)\n- [ ] `npm run verify` green\n- [ ] PR title matches `feat(v06): ...`\n\n## Coordination\n\n- No file overlap with other Wave 1 PRs.\n- T-V06-012 (positioning) cites this after merge — coordinate language.\n\n## Workflow refs\n\n- [AGENTS.md](https://github.com/Luis85/agentic-workflow/blob/develop/AGENTS.md)\n- [docs/specorator.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/specorator.md)\n- [docs/quality-framework.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/quality-framework.md)\n- [docs/quality-assurance-track.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/quality-assurance-track.md)\n- [docs/security-ci.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/security-ci.md)\n- [memory/constitution.md](https://github.com/Luis85/agentic-workflow/blob/develop/memory/constitution.md) — Article IX Reversibility",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/179/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/179/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    }
  ],
  "reviews": [],
  "reviewComments": []
}
```

</details>
