---
number: 446
kind: issue
type: issue
type_locked: false
title: "improvement: add disable-model-invocation to all 13 conductor skills"
aliases:
  - "improvement: add disable-model-invocation to all 13 conductor skills"
state: open
state_reason: null
url: https://github.com/Luis85/agentic-workflow/issues/446
author: Luis85
labels:
  - enhancement
  - good first issue
  - P2
  - track:specorator-improvement
  - roadmap:automation-hardening
milestone: null
assignees: []
created_at: 2026-05-09T22:59:20Z
updated_at: 2026-05-10T11:27:40Z
closed_at: null
comments_count: 0
events_count: 0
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
  - enhancement
  - good first issue
  - P2
  - track:specorator-improvement
  - roadmap:automation-hardening
  - kind/issue
  - type/issue
  - status/planned
---

Source: https://github.com/Luis85/agentic-workflow/issues/446

## Context

Part of the plugin audit in [[444-research-claude-plugin-developer-best-practices-audit-gaps]] (§4, R3). Zero of 37 skills currently declare `disable-model-invocation: true`. The 13 conductor skills are always invoked explicitly (e.g. `/orchestrate`, `/issue:tackle`) — they should never auto-trigger on casual keyword matches. Adding this flag also recovers each skill's description-budget slot (~100 tokens each × 13 = ~1,300 chars freed for other skills).

## Affected skills (13)

`discovery-sprint`, `orchestrate`, `sales-cycle`, `stock-taking`, `project-run`, `project-scaffolding`, `portfolio-track`, `roadmap-management`, `issue-breakdown`, `issue-draft`, `tackle-issue`, `project-review`, `quality-assurance`

## Change

Add one line to each skill's YAML frontmatter:

```yaml
disable-model-invocation: true
```

## Definition of Done

- [ ] All 13 conductor skills have `disable-model-invocation: true` in frontmatter
- [ ] No non-conductor skills are affected
- [ ] Verify gate green

## References

- Parent audit: [[444-research-claude-plugin-developer-best-practices-audit-gaps]] §4
- Official docs: https://code.claude.com/docs/en/skills
