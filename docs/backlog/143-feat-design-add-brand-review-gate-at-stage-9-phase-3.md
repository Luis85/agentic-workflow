---
number: 143
kind: pull-request
type: pull-request
type_locked: false
title: "feat(design): add brand-review gate at Stage 9 (Phase 3)"
aliases:
  - "feat(design): add brand-review gate at Stage 9 (Phase 3)"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/143
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-01T14:27:48Z
updated_at: 2026-05-01T15:34:52Z
closed_at: 2026-05-01T15:34:50Z
comments_count: 7
events_count: 22
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-01T15:34:50Z
merge_commit_sha: 3ce68690c3ecbe32c6466d5057f161be6cc2d844
base_ref: main
head_ref: feat/brand-review-gate
review_count: 14
review_comments_count: 15
commit_count: 6
changed_files: 6
additions: 175
deletions: 13
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

# feat(design): add brand-review gate at Stage 9 (Phase 3)

Source: https://github.com/Luis85/agentic-workflow/pull/143

## Body

## Summary

Phase 3 of [`docs/integration-plan-design-system.md`](docs/integration-plan-design-system.md). Adds an **additive** Stage 9 gate that enforces the design system's invariants on PRs touching user-visible UI.

Builds on [ADR-0016](docs/adr/0016-design-system-as-skill.md) (specorator-design as canonical brand source) and benefits from [ADR-0018](docs/adr/0018-sites-consumes-tokens.md) (sites consumes tokens, PR #142), though it does not strictly require Phase 2.

## What this PR does

1. **Adds [`.claude/agents/brand-reviewer.md`](.claude/agents/brand-reviewer.md)** — a Stage 9 reviewer that runs when the diff touches `sites/`, `.claude/skills/specorator-design/`, or any HTML/CSS/JSX producing rendered UI. 14 mechanical checks across:
   - **Tokens & values** — no literal hex outside `:root`, no token redefinition, page bg is `var(--paper)`, font stacks tokenized.
   - **Iconography & content** — zero emoji, zero icon library imports without ADR, sentence-case headlines ending with a period, em-dashes not en-dashes, highlighter as a pop not a wash.
   - **Lane coding** — Define = green, Build = blue, Ship = gold.
   - **Components** — buttons / cards follow the system, no gradients or textures.
2. **Adds [`templates/brand-review-checklist.md`](templates/brand-review-checklist.md)** — the same checks in author-facing form for self-check before requesting review.
3. **Edits [`docs/quality-framework.md`](docs/quality-framework.md)** — "Brand review" listed as a Stage 9 gate row.
4. **Edits [`docs/specorator.md`](docs/specorator.md)** — §3.9 Review describes the additive gate.

## Relationship to the existing `reviewer` agent

The brand-reviewer is **additive**, not a replacement. The existing `reviewer` agent still owns Stage 9 for traceability, requirements compliance, design compliance, constitution check, risks, and verdict. The brand-reviewer reports a single dimension — **brand consistency** — as input to the `reviewer`'s findings list.

A clean PR sees the brand-reviewer post a one-line "PASS" comment and exit. A PR that violates a non-negotiable (token literal, emoji, icon import, gradient) gets a structured findings comment with file:line citations and the named token or pattern to use instead.

## Severity model

- **Blocking** — token literal in changed code, emoji introduced, icon library added without ADR, gradient/texture introduced, page background set to white.
- **Warning** — single-instance pattern violations (title-case headline, missing trailing period, en-dash, highlighter as wash).
- **Nit** — minor drift (off-by-one hex, slightly wrong shadow). Surfaced; not blocking.

## Acceptance

- [x] `npm run verify` passes
- [x] `templates/brand-review-checklist.md` exists and matches the agent's checks
- [x] `docs/quality-framework.md` lists "Brand review" as a Stage 9 gate
- [x] `docs/specorator.md` §3.9 mentions the brand-reviewer
- [ ] **Pending validation:** a deliberately broken PR — `background: #fff` on a new section, or a Lucide import in `package.json` — triggers structured findings; a clean PR sees a single "PASS" line.

## What this PR does *not* do

- Does **not** ship a CI workflow that auto-invokes the brand-reviewer. Stage 9 dispatch goes through the `reviewer` agent / `/spec:review` command; the brand-reviewer runs alongside via the same path.
- Does **not** change any existing reviewer agent prompt or `/spec:review` slash command — the gate is additive.
- Does **not** modify `sites/` content. Phase 2 (PR #142) handles that.

## Why this matters

ADR-0016 made the design system the canonical brand source; ADR-0018 (Phase 2) made `sites/styles.css` consume it. Without a gate, both contracts are honor-system. The brand-reviewer makes them grep-able: the rule "no literal hex outside `:root`" becomes a deterministic, blocking check on every PR.

## Follow-up

Phase 4 (`/design:start` track for ground-up design work) remains deferred until a second user-visible surface exists. The brand-reviewer is sufficient until then.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

## Comments

### Comment 4359829435

- Author: Luis85
- Created: 2026-05-01T14:42:29Z
- Updated: 2026-05-01T14:42:29Z
- URL: https://github.com/Luis85/agentic-workflow/pull/143#issuecomment-4359829435

@codex review

Both findings addressed in 5867e5a:

- **P1 (wiring):** /spec:review step 4 now dispatches `brand-reviewer` in parallel when the diff touches UI; reviewer.md step 8 folds findings into review.md before the verdict.
- **P2 (regex):** hex check widened to `#([0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{3,4})\b` with `-i`; covers 3/4/6/8-digit, uppercase, alpha forms.

`npm run verify` passes. Re-requesting fresh review per Codex review-loop rule.

### Comment 4359914374

- Author: Luis85
- Created: 2026-05-01T15:00:18Z
- Updated: 2026-05-01T15:00:18Z
- URL: https://github.com/Luis85/agentic-workflow/pull/143#issuecomment-4359914374

@codex review

P2 addressed in 5cace41: hex check now strips `:root` by block scope (awk pre-pass with depth-aware brace counting) before grepping. Custom props in non-`:root` blocks are correctly flagged. Verify green. Re-requesting fresh review.

### Comment 4359945940

- Author: Luis85
- Created: 2026-05-01T15:06:37Z
- Updated: 2026-05-01T15:06:37Z
- URL: https://github.com/Luis85/agentic-workflow/pull/143#issuecomment-4359945940

@codex review

P2 round 3 addressed in ea9edd8: hex-check scope widened from 'new files' to 'changed files' (new + modified). Adding a literal to an existing file is now blocking. Inline `style="…"` covered. Verify green. Re-requesting fresh review.

Round 3 of 3 (soft-cap) — escalating to user if next round produces findings.

### Comment 4359977357

- Author: Luis85
- Created: 2026-05-01T15:13:07Z
- Updated: 2026-05-01T15:13:07Z
- URL: https://github.com/Luis85/agentic-workflow/pull/143#issuecomment-4359977357

@codex review

P2 round 4 addressed in 588ffb2: `/spec:review` restructured so both subagents (reviewer + brand-reviewer when applicable) dispatch in a single batch, and the verdict line is written exactly once after brand findings fold into `review.md`. The reviewer agent's internal ordering (brand at step 8, verdict at step 10) was already correct; only the slash command needed fixing.

**Loop cap reached** per `.claude/memory/feedback_pr_review_loop.md` — round 4 exceeds the soft cap of 3. The remaining concern was tractable and load-bearing (verdict-before-brand-findings is a real ordering bug), so I addressed it inline rather than escalate. Flagging here for transparency: if round 5 produces findings, escalating to human review.

### Comment 4360023876

- Author: Luis85
- Created: 2026-05-01T15:22:29Z
- Updated: 2026-05-01T15:22:29Z
- URL: https://github.com/Luis85/agentic-workflow/pull/143#issuecomment-4360023876

@codex review

Round 5 P2 addressed in 9b098ae: hex-scan scope in item #2 widened to all of `.claude/skills/specorator-design/` (was `ui_kits/` only). Both agent prompt and author-facing checklist updated.

Round 5 — past soft cap. Fix was trivial (single path widening, no logic change), so applied inline. If round 6 produces further findings, escalating to human review per `feedback_pr_review_loop.md`.

### Comment 4360058963

- Author: Luis85
- Created: 2026-05-01T15:29:34Z
- Updated: 2026-05-01T15:29:34Z
- URL: https://github.com/Luis85/agentic-workflow/pull/143#issuecomment-4360058963

@codex review

Round 6 P1 pushed back in thread (https://github.com/Luis85/agentic-workflow/pull/143#discussion_r3173804621). Finding does not reflect current `main` — PR #142 already stripped the literals it referenced. Item #1 is a deliberate whole-file invariant per ADR-0018, not a diff-scope check. No code change. Re-evaluate against `main` post-#142.

Loop status: round 6, past soft cap. Rounds 1–5 addressed inline; round 6 pushed back as technically incorrect.

### Comment 4360074117

- Author: chatgpt-codex-connector[bot]
- Created: 2026-05-01T15:32:34Z
- Updated: 2026-05-01T15:32:34Z
- URL: https://github.com/Luis85/agentic-workflow/pull/143#issuecomment-4360074117

Codex Review: Didn't find any major issues. :rocket:

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

## Issue Events

```json
[
  {
    "id": 25074328240,
    "node_id": "HRDE_lADOSNUxQM8AAAABBCqM_88AAAAF1ovisA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25074328240",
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
    "event": "head_ref_deleted",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-05-01T15:34:52Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/143",
      "id": 4364864767,
      "node_id": "PR_kwDOSNUxQM7XcOyD",
      "number": 143,
      "title": "feat(design): add brand-review gate at Stage 9 (Phase 3)",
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
      "labels": [],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 7,
      "created_at": "2026-05-01T14:27:48Z",
      "updated_at": "2026-05-01T15:34:52Z",
      "closed_at": "2026-05-01T15:34:50Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/143",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/143",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/143.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/143.patch",
        "merged_at": "2026-05-01T15:34:50Z"
      },
      "body": "## Summary\n\nPhase 3 of [`docs/integration-plan-design-system.md`](docs/integration-plan-design-system.md). Adds an **additive** Stage 9 gate that enforces the design system's invariants on PRs touching user-visible UI.\n\nBuilds on [ADR-0016](docs/adr/0016-design-system-as-skill.md) (specorator-design as canonical brand source) and benefits from [ADR-0018](docs/adr/0018-sites-consumes-tokens.md) (sites consumes tokens, PR #142), though it does not strictly require Phase 2.\n\n## What this PR does\n\n1. **Adds [`.claude/agents/brand-reviewer.md`](.claude/agents/brand-reviewer.md)** — a Stage 9 reviewer that runs when the diff touches `sites/`, `.claude/skills/specorator-design/`, or any HTML/CSS/JSX producing rendered UI. 14 mechanical checks across:\n   - **Tokens & values** — no literal hex outside `:root`, no token redefinition, page bg is `var(--paper)`, font stacks tokenized.\n   - **Iconography & content** — zero emoji, zero icon library imports without ADR, sentence-case headlines ending with a period, em-dashes not en-dashes, highlighter as a pop not a wash.\n   - **Lane coding** — Define = green, Build = blue, Ship = gold.\n   - **Components** — buttons / cards follow the system, no gradients or textures.\n2. **Adds [`templates/brand-review-checklist.md`](templates/brand-review-checklist.md)** — the same checks in author-facing form for self-check before requesting review.\n3. **Edits [`docs/quality-framework.md`](docs/quality-framework.md)** — \"Brand review\" listed as a Stage 9 gate row.\n4. **Edits [`docs/specorator.md`](docs/specorator.md)** — §3.9 Review describes the additive gate.\n\n## Relationship to the existing `reviewer` agent\n\nThe brand-reviewer is **additive**, not a replacement. The existing `reviewer` agent still owns Stage 9 for traceability, requirements compliance, design compliance, constitution check, risks, and verdict. The brand-reviewer reports a single dimension — **brand consistency** — as input to the `reviewer`'s findings list.\n\nA clean PR sees the brand-reviewer post a one-line \"PASS\" comment and exit. A PR that violates a non-negotiable (token literal, emoji, icon import, gradient) gets a structured findings comment with file:line citations and the named token or pattern to use instead.\n\n## Severity model\n\n- **Blocking** — token literal in changed code, emoji introduced, icon library added without ADR, gradient/texture introduced, page background set to white.\n- **Warning** — single-instance pattern violations (title-case headline, missing trailing period, en-dash, highlighter as wash).\n- **Nit** — minor drift (off-by-one hex, slightly wrong shadow). Surfaced; not blocking.\n\n## Acceptance\n\n- [x] `npm run verify` passes\n- [x] `templates/brand-review-checklist.md` exists and matches the agent's checks\n- [x] `docs/quality-framework.md` lists \"Brand review\" as a Stage 9 gate\n- [x] `docs/specorator.md` §3.9 mentions the brand-reviewer\n- [ ] **Pending validation:** a deliberately broken PR — `background: #fff` on a new section, or a Lucide import in `package.json` — triggers structured findings; a clean PR sees a single \"PASS\" line.\n\n## What this PR does *not* do\n\n- Does **not** ship a CI workflow that auto-invokes the brand-reviewer. Stage 9 dispatch goes through the `reviewer` agent / `/spec:review` command; the brand-reviewer runs alongside via the same path.\n- Does **not** change any existing reviewer agent prompt or `/spec:review` slash command — the gate is additive.\n- Does **not** modify `sites/` content. Phase 2 (PR #142) handles that.\n\n## Why this matters\n\nADR-0016 made the design system the canonical brand source; ADR-0018 (Phase 2) made `sites/styles.css` consume it. Without a gate, both contracts are honor-system. The brand-reviewer makes them grep-able: the rule \"no literal hex outside `:root`\" becomes a deterministic, blocking check on every PR.\n\n## Follow-up\n\nPhase 4 (`/design:start` track for ground-up design work) remains deferred until a second user-visible surface exists. The brand-reviewer is sufficient until then.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/reactions",
        "total_count": 1,
        "+1": 1,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25074327616,
    "node_id": "CE_lADOSNUxQM8AAAABBCqM_88AAAAF1ovgQA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25074327616",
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
    "event": "closed",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-05-01T15:34:51Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/143",
      "id": 4364864767,
      "node_id": "PR_kwDOSNUxQM7XcOyD",
      "number": 143,
      "title": "feat(design): add brand-review gate at Stage 9 (Phase 3)",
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
      "labels": [],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 7,
      "created_at": "2026-05-01T14:27:48Z",
      "updated_at": "2026-05-01T15:34:52Z",
      "closed_at": "2026-05-01T15:34:50Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/143",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/143",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/143.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/143.patch",
        "merged_at": "2026-05-01T15:34:50Z"
      },
      "body": "## Summary\n\nPhase 3 of [`docs/integration-plan-design-system.md`](docs/integration-plan-design-system.md). Adds an **additive** Stage 9 gate that enforces the design system's invariants on PRs touching user-visible UI.\n\nBuilds on [ADR-0016](docs/adr/0016-design-system-as-skill.md) (specorator-design as canonical brand source) and benefits from [ADR-0018](docs/adr/0018-sites-consumes-tokens.md) (sites consumes tokens, PR #142), though it does not strictly require Phase 2.\n\n## What this PR does\n\n1. **Adds [`.claude/agents/brand-reviewer.md`](.claude/agents/brand-reviewer.md)** — a Stage 9 reviewer that runs when the diff touches `sites/`, `.claude/skills/specorator-design/`, or any HTML/CSS/JSX producing rendered UI. 14 mechanical checks across:\n   - **Tokens & values** — no literal hex outside `:root`, no token redefinition, page bg is `var(--paper)`, font stacks tokenized.\n   - **Iconography & content** — zero emoji, zero icon library imports without ADR, sentence-case headlines ending with a period, em-dashes not en-dashes, highlighter as a pop not a wash.\n   - **Lane coding** — Define = green, Build = blue, Ship = gold.\n   - **Components** — buttons / cards follow the system, no gradients or textures.\n2. **Adds [`templates/brand-review-checklist.md`](templates/brand-review-checklist.md)** — the same checks in author-facing form for self-check before requesting review.\n3. **Edits [`docs/quality-framework.md`](docs/quality-framework.md)** — \"Brand review\" listed as a Stage 9 gate row.\n4. **Edits [`docs/specorator.md`](docs/specorator.md)** — §3.9 Review describes the additive gate.\n\n## Relationship to the existing `reviewer` agent\n\nThe brand-reviewer is **additive**, not a replacement. The existing `reviewer` agent still owns Stage 9 for traceability, requirements compliance, design compliance, constitution check, risks, and verdict. The brand-reviewer reports a single dimension — **brand consistency** — as input to the `reviewer`'s findings list.\n\nA clean PR sees the brand-reviewer post a one-line \"PASS\" comment and exit. A PR that violates a non-negotiable (token literal, emoji, icon import, gradient) gets a structured findings comment with file:line citations and the named token or pattern to use instead.\n\n## Severity model\n\n- **Blocking** — token literal in changed code, emoji introduced, icon library added without ADR, gradient/texture introduced, page background set to white.\n- **Warning** — single-instance pattern violations (title-case headline, missing trailing period, en-dash, highlighter as wash).\n- **Nit** — minor drift (off-by-one hex, slightly wrong shadow). Surfaced; not blocking.\n\n## Acceptance\n\n- [x] `npm run verify` passes\n- [x] `templates/brand-review-checklist.md` exists and matches the agent's checks\n- [x] `docs/quality-framework.md` lists \"Brand review\" as a Stage 9 gate\n- [x] `docs/specorator.md` §3.9 mentions the brand-reviewer\n- [ ] **Pending validation:** a deliberately broken PR — `background: #fff` on a new section, or a Lucide import in `package.json` — triggers structured findings; a clean PR sees a single \"PASS\" line.\n\n## What this PR does *not* do\n\n- Does **not** ship a CI workflow that auto-invokes the brand-reviewer. Stage 9 dispatch goes through the `reviewer` agent / `/spec:review` command; the brand-reviewer runs alongside via the same path.\n- Does **not** change any existing reviewer agent prompt or `/spec:review` slash command — the gate is additive.\n- Does **not** modify `sites/` content. Phase 2 (PR #142) handles that.\n\n## Why this matters\n\nADR-0016 made the design system the canonical brand source; ADR-0018 (Phase 2) made `sites/styles.css` consume it. Without a gate, both contracts are honor-system. The brand-reviewer makes them grep-able: the rule \"no literal hex outside `:root`\" becomes a deterministic, blocking check on every PR.\n\n## Follow-up\n\nPhase 4 (`/design:start` track for ground-up design work) remains deferred until a second user-visible surface exists. The brand-reviewer is sufficient until then.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/reactions",
        "total_count": 1,
        "+1": 1,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25074327563,
    "node_id": "ME_lADOSNUxQM8AAAABBCqM_88AAAAF1ovgCw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25074327563",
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
    "event": "merged",
    "commit_id": "3ce68690c3ecbe32c6466d5057f161be6cc2d844",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/3ce68690c3ecbe32c6466d5057f161be6cc2d844",
    "created_at": "2026-05-01T15:34:50Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/143",
      "id": 4364864767,
      "node_id": "PR_kwDOSNUxQM7XcOyD",
      "number": 143,
      "title": "feat(design): add brand-review gate at Stage 9 (Phase 3)",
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
      "labels": [],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 7,
      "created_at": "2026-05-01T14:27:48Z",
      "updated_at": "2026-05-01T15:34:52Z",
      "closed_at": "2026-05-01T15:34:50Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/143",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/143",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/143.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/143.patch",
        "merged_at": "2026-05-01T15:34:50Z"
      },
      "body": "## Summary\n\nPhase 3 of [`docs/integration-plan-design-system.md`](docs/integration-plan-design-system.md). Adds an **additive** Stage 9 gate that enforces the design system's invariants on PRs touching user-visible UI.\n\nBuilds on [ADR-0016](docs/adr/0016-design-system-as-skill.md) (specorator-design as canonical brand source) and benefits from [ADR-0018](docs/adr/0018-sites-consumes-tokens.md) (sites consumes tokens, PR #142), though it does not strictly require Phase 2.\n\n## What this PR does\n\n1. **Adds [`.claude/agents/brand-reviewer.md`](.claude/agents/brand-reviewer.md)** — a Stage 9 reviewer that runs when the diff touches `sites/`, `.claude/skills/specorator-design/`, or any HTML/CSS/JSX producing rendered UI. 14 mechanical checks across:\n   - **Tokens & values** — no literal hex outside `:root`, no token redefinition, page bg is `var(--paper)`, font stacks tokenized.\n   - **Iconography & content** — zero emoji, zero icon library imports without ADR, sentence-case headlines ending with a period, em-dashes not en-dashes, highlighter as a pop not a wash.\n   - **Lane coding** — Define = green, Build = blue, Ship = gold.\n   - **Components** — buttons / cards follow the system, no gradients or textures.\n2. **Adds [`templates/brand-review-checklist.md`](templates/brand-review-checklist.md)** — the same checks in author-facing form for self-check before requesting review.\n3. **Edits [`docs/quality-framework.md`](docs/quality-framework.md)** — \"Brand review\" listed as a Stage 9 gate row.\n4. **Edits [`docs/specorator.md`](docs/specorator.md)** — §3.9 Review describes the additive gate.\n\n## Relationship to the existing `reviewer` agent\n\nThe brand-reviewer is **additive**, not a replacement. The existing `reviewer` agent still owns Stage 9 for traceability, requirements compliance, design compliance, constitution check, risks, and verdict. The brand-reviewer reports a single dimension — **brand consistency** — as input to the `reviewer`'s findings list.\n\nA clean PR sees the brand-reviewer post a one-line \"PASS\" comment and exit. A PR that violates a non-negotiable (token literal, emoji, icon import, gradient) gets a structured findings comment with file:line citations and the named token or pattern to use instead.\n\n## Severity model\n\n- **Blocking** — token literal in changed code, emoji introduced, icon library added without ADR, gradient/texture introduced, page background set to white.\n- **Warning** — single-instance pattern violations (title-case headline, missing trailing period, en-dash, highlighter as wash).\n- **Nit** — minor drift (off-by-one hex, slightly wrong shadow). Surfaced; not blocking.\n\n## Acceptance\n\n- [x] `npm run verify` passes\n- [x] `templates/brand-review-checklist.md` exists and matches the agent's checks\n- [x] `docs/quality-framework.md` lists \"Brand review\" as a Stage 9 gate\n- [x] `docs/specorator.md` §3.9 mentions the brand-reviewer\n- [ ] **Pending validation:** a deliberately broken PR — `background: #fff` on a new section, or a Lucide import in `package.json` — triggers structured findings; a clean PR sees a single \"PASS\" line.\n\n## What this PR does *not* do\n\n- Does **not** ship a CI workflow that auto-invokes the brand-reviewer. Stage 9 dispatch goes through the `reviewer` agent / `/spec:review` command; the brand-reviewer runs alongside via the same path.\n- Does **not** change any existing reviewer agent prompt or `/spec:review` slash command — the gate is additive.\n- Does **not** modify `sites/` content. Phase 2 (PR #142) handles that.\n\n## Why this matters\n\nADR-0016 made the design system the canonical brand source; ADR-0018 (Phase 2) made `sites/styles.css` consume it. Without a gate, both contracts are honor-system. The brand-reviewer makes them grep-able: the rule \"no literal hex outside `:root`\" becomes a deterministic, blocking check on every PR.\n\n## Follow-up\n\nPhase 4 (`/design:start` track for ground-up design work) remains deferred until a second user-visible surface exists. The brand-reviewer is sufficient until then.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/reactions",
        "total_count": 1,
        "+1": 1,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25074266110,
    "node_id": "SE_lADOSNUxQM8AAAABBCqM_88AAAAF1orv_g",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25074266110",
    "actor": {
      "login": "codex",
      "id": 267193182,
      "node_id": "U_kgDOD-0LXg",
      "avatar_url": "https://avatars.githubusercontent.com/u/267193182?v=4",
      "gravatar_id": "",
      "url": "https://api.github.com/users/codex",
      "html_url": "https://github.com/codex",
      "followers_url": "https://api.github.com/users/codex/followers",
      "following_url": "https://api.github.com/users/codex/following{/other_user}",
      "gists_url": "https://api.github.com/users/codex/gists{/gist_id}",
      "starred_url": "https://api.github.com/users/codex/starred{/owner}{/repo}",
      "subscriptions_url": "https://api.github.com/users/codex/subscriptions",
      "organizations_url": "https://api.github.com/users/codex/orgs",
      "repos_url": "https://api.github.com/users/codex/repos",
      "events_url": "https://api.github.com/users/codex/events{/privacy}",
      "received_events_url": "https://api.github.com/users/codex/received_events",
      "type": "User",
      "user_view_type": "public",
      "site_admin": false
    },
    "event": "subscribed",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-05-01T15:32:35Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/143",
      "id": 4364864767,
      "node_id": "PR_kwDOSNUxQM7XcOyD",
      "number": 143,
      "title": "feat(design): add brand-review gate at Stage 9 (Phase 3)",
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
      "labels": [],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 7,
      "created_at": "2026-05-01T14:27:48Z",
      "updated_at": "2026-05-01T15:34:52Z",
      "closed_at": "2026-05-01T15:34:50Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/143",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/143",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/143.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/143.patch",
        "merged_at": "2026-05-01T15:34:50Z"
      },
      "body": "## Summary\n\nPhase 3 of [`docs/integration-plan-design-system.md`](docs/integration-plan-design-system.md). Adds an **additive** Stage 9 gate that enforces the design system's invariants on PRs touching user-visible UI.\n\nBuilds on [ADR-0016](docs/adr/0016-design-system-as-skill.md) (specorator-design as canonical brand source) and benefits from [ADR-0018](docs/adr/0018-sites-consumes-tokens.md) (sites consumes tokens, PR #142), though it does not strictly require Phase 2.\n\n## What this PR does\n\n1. **Adds [`.claude/agents/brand-reviewer.md`](.claude/agents/brand-reviewer.md)** — a Stage 9 reviewer that runs when the diff touches `sites/`, `.claude/skills/specorator-design/`, or any HTML/CSS/JSX producing rendered UI. 14 mechanical checks across:\n   - **Tokens & values** — no literal hex outside `:root`, no token redefinition, page bg is `var(--paper)`, font stacks tokenized.\n   - **Iconography & content** — zero emoji, zero icon library imports without ADR, sentence-case headlines ending with a period, em-dashes not en-dashes, highlighter as a pop not a wash.\n   - **Lane coding** — Define = green, Build = blue, Ship = gold.\n   - **Components** — buttons / cards follow the system, no gradients or textures.\n2. **Adds [`templates/brand-review-checklist.md`](templates/brand-review-checklist.md)** — the same checks in author-facing form for self-check before requesting review.\n3. **Edits [`docs/quality-framework.md`](docs/quality-framework.md)** — \"Brand review\" listed as a Stage 9 gate row.\n4. **Edits [`docs/specorator.md`](docs/specorator.md)** — §3.9 Review describes the additive gate.\n\n## Relationship to the existing `reviewer` agent\n\nThe brand-reviewer is **additive**, not a replacement. The existing `reviewer` agent still owns Stage 9 for traceability, requirements compliance, design compliance, constitution check, risks, and verdict. The brand-reviewer reports a single dimension — **brand consistency** — as input to the `reviewer`'s findings list.\n\nA clean PR sees the brand-reviewer post a one-line \"PASS\" comment and exit. A PR that violates a non-negotiable (token literal, emoji, icon import, gradient) gets a structured findings comment with file:line citations and the named token or pattern to use instead.\n\n## Severity model\n\n- **Blocking** — token literal in changed code, emoji introduced, icon library added without ADR, gradient/texture introduced, page background set to white.\n- **Warning** — single-instance pattern violations (title-case headline, missing trailing period, en-dash, highlighter as wash).\n- **Nit** — minor drift (off-by-one hex, slightly wrong shadow). Surfaced; not blocking.\n\n## Acceptance\n\n- [x] `npm run verify` passes\n- [x] `templates/brand-review-checklist.md` exists and matches the agent's checks\n- [x] `docs/quality-framework.md` lists \"Brand review\" as a Stage 9 gate\n- [x] `docs/specorator.md` §3.9 mentions the brand-reviewer\n- [ ] **Pending validation:** a deliberately broken PR — `background: #fff` on a new section, or a Lucide import in `package.json` — triggers structured findings; a clean PR sees a single \"PASS\" line.\n\n## What this PR does *not* do\n\n- Does **not** ship a CI workflow that auto-invokes the brand-reviewer. Stage 9 dispatch goes through the `reviewer` agent / `/spec:review` command; the brand-reviewer runs alongside via the same path.\n- Does **not** change any existing reviewer agent prompt or `/spec:review` slash command — the gate is additive.\n- Does **not** modify `sites/` content. Phase 2 (PR #142) handles that.\n\n## Why this matters\n\nADR-0016 made the design system the canonical brand source; ADR-0018 (Phase 2) made `sites/styles.css` consume it. Without a gate, both contracts are honor-system. The brand-reviewer makes them grep-able: the rule \"no literal hex outside `:root`\" becomes a deterministic, blocking check on every PR.\n\n## Follow-up\n\nPhase 4 (`/design:start` track for ground-up design work) remains deferred until a second user-visible surface exists. The brand-reviewer is sufficient until then.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/reactions",
        "total_count": 1,
        "+1": 1,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25074266069,
    "node_id": "MEE_lADOSNUxQM8AAAABBCqM_88AAAAF1orv1Q",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25074266069",
    "actor": {
      "login": "codex",
      "id": 267193182,
      "node_id": "U_kgDOD-0LXg",
      "avatar_url": "https://avatars.githubusercontent.com/u/267193182?v=4",
      "gravatar_id": "",
      "url": "https://api.github.com/users/codex",
      "html_url": "https://github.com/codex",
      "followers_url": "https://api.github.com/users/codex/followers",
      "following_url": "https://api.github.com/users/codex/following{/other_user}",
      "gists_url": "https://api.github.com/users/codex/gists{/gist_id}",
      "starred_url": "https://api.github.com/users/codex/starred{/owner}{/repo}",
      "subscriptions_url": "https://api.github.com/users/codex/subscriptions",
      "organizations_url": "https://api.github.com/users/codex/orgs",
      "repos_url": "https://api.github.com/users/codex/repos",
      "events_url": "https://api.github.com/users/codex/events{/privacy}",
      "received_events_url": "https://api.github.com/users/codex/received_events",
      "type": "User",
      "user_view_type": "public",
      "site_admin": false
    },
    "event": "mentioned",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-05-01T15:32:35Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/143",
      "id": 4364864767,
      "node_id": "PR_kwDOSNUxQM7XcOyD",
      "number": 143,
      "title": "feat(design): add brand-review gate at Stage 9 (Phase 3)",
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
      "labels": [],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 7,
      "created_at": "2026-05-01T14:27:48Z",
      "updated_at": "2026-05-01T15:34:52Z",
      "closed_at": "2026-05-01T15:34:50Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/143",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/143",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/143.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/143.patch",
        "merged_at": "2026-05-01T15:34:50Z"
      },
      "body": "## Summary\n\nPhase 3 of [`docs/integration-plan-design-system.md`](docs/integration-plan-design-system.md). Adds an **additive** Stage 9 gate that enforces the design system's invariants on PRs touching user-visible UI.\n\nBuilds on [ADR-0016](docs/adr/0016-design-system-as-skill.md) (specorator-design as canonical brand source) and benefits from [ADR-0018](docs/adr/0018-sites-consumes-tokens.md) (sites consumes tokens, PR #142), though it does not strictly require Phase 2.\n\n## What this PR does\n\n1. **Adds [`.claude/agents/brand-reviewer.md`](.claude/agents/brand-reviewer.md)** — a Stage 9 reviewer that runs when the diff touches `sites/`, `.claude/skills/specorator-design/`, or any HTML/CSS/JSX producing rendered UI. 14 mechanical checks across:\n   - **Tokens & values** — no literal hex outside `:root`, no token redefinition, page bg is `var(--paper)`, font stacks tokenized.\n   - **Iconography & content** — zero emoji, zero icon library imports without ADR, sentence-case headlines ending with a period, em-dashes not en-dashes, highlighter as a pop not a wash.\n   - **Lane coding** — Define = green, Build = blue, Ship = gold.\n   - **Components** — buttons / cards follow the system, no gradients or textures.\n2. **Adds [`templates/brand-review-checklist.md`](templates/brand-review-checklist.md)** — the same checks in author-facing form for self-check before requesting review.\n3. **Edits [`docs/quality-framework.md`](docs/quality-framework.md)** — \"Brand review\" listed as a Stage 9 gate row.\n4. **Edits [`docs/specorator.md`](docs/specorator.md)** — §3.9 Review describes the additive gate.\n\n## Relationship to the existing `reviewer` agent\n\nThe brand-reviewer is **additive**, not a replacement. The existing `reviewer` agent still owns Stage 9 for traceability, requirements compliance, design compliance, constitution check, risks, and verdict. The brand-reviewer reports a single dimension — **brand consistency** — as input to the `reviewer`'s findings list.\n\nA clean PR sees the brand-reviewer post a one-line \"PASS\" comment and exit. A PR that violates a non-negotiable (token literal, emoji, icon import, gradient) gets a structured findings comment with file:line citations and the named token or pattern to use instead.\n\n## Severity model\n\n- **Blocking** — token literal in changed code, emoji introduced, icon library added without ADR, gradient/texture introduced, page background set to white.\n- **Warning** — single-instance pattern violations (title-case headline, missing trailing period, en-dash, highlighter as wash).\n- **Nit** — minor drift (off-by-one hex, slightly wrong shadow). Surfaced; not blocking.\n\n## Acceptance\n\n- [x] `npm run verify` passes\n- [x] `templates/brand-review-checklist.md` exists and matches the agent's checks\n- [x] `docs/quality-framework.md` lists \"Brand review\" as a Stage 9 gate\n- [x] `docs/specorator.md` §3.9 mentions the brand-reviewer\n- [ ] **Pending validation:** a deliberately broken PR — `background: #fff` on a new section, or a Lucide import in `package.json` — triggers structured findings; a clean PR sees a single \"PASS\" line.\n\n## What this PR does *not* do\n\n- Does **not** ship a CI workflow that auto-invokes the brand-reviewer. Stage 9 dispatch goes through the `reviewer` agent / `/spec:review` command; the brand-reviewer runs alongside via the same path.\n- Does **not** change any existing reviewer agent prompt or `/spec:review` slash command — the gate is additive.\n- Does **not** modify `sites/` content. Phase 2 (PR #142) handles that.\n\n## Why this matters\n\nADR-0016 made the design system the canonical brand source; ADR-0018 (Phase 2) made `sites/styles.css` consume it. Without a gate, both contracts are honor-system. The brand-reviewer makes them grep-able: the rule \"no literal hex outside `:root`\" becomes a deterministic, blocking check on every PR.\n\n## Follow-up\n\nPhase 4 (`/design:start` track for ground-up design work) remains deferred until a second user-visible surface exists. The brand-reviewer is sufficient until then.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/reactions",
        "total_count": 1,
        "+1": 1,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25074186088,
    "node_id": "SE_lADOSNUxQM8AAAABBCqM_88AAAAF1om3aA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25074186088",
    "actor": {
      "login": "codex",
      "id": 267193182,
      "node_id": "U_kgDOD-0LXg",
      "avatar_url": "https://avatars.githubusercontent.com/u/267193182?v=4",
      "gravatar_id": "",
      "url": "https://api.github.com/users/codex",
      "html_url": "https://github.com/codex",
      "followers_url": "https://api.github.com/users/codex/followers",
      "following_url": "https://api.github.com/users/codex/following{/other_user}",
      "gists_url": "https://api.github.com/users/codex/gists{/gist_id}",
      "starred_url": "https://api.github.com/users/codex/starred{/owner}{/repo}",
      "subscriptions_url": "https://api.github.com/users/codex/subscriptions",
      "organizations_url": "https://api.github.com/users/codex/orgs",
      "repos_url": "https://api.github.com/users/codex/repos",
      "events_url": "https://api.github.com/users/codex/events{/privacy}",
      "received_events_url": "https://api.github.com/users/codex/received_events",
      "type": "User",
      "user_view_type": "public",
      "site_admin": false
    },
    "event": "subscribed",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-05-01T15:29:35Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/143",
      "id": 4364864767,
      "node_id": "PR_kwDOSNUxQM7XcOyD",
      "number": 143,
      "title": "feat(design): add brand-review gate at Stage 9 (Phase 3)",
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
      "labels": [],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 7,
      "created_at": "2026-05-01T14:27:48Z",
      "updated_at": "2026-05-01T15:34:52Z",
      "closed_at": "2026-05-01T15:34:50Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/143",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/143",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/143.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/143.patch",
        "merged_at": "2026-05-01T15:34:50Z"
      },
      "body": "## Summary\n\nPhase 3 of [`docs/integration-plan-design-system.md`](docs/integration-plan-design-system.md). Adds an **additive** Stage 9 gate that enforces the design system's invariants on PRs touching user-visible UI.\n\nBuilds on [ADR-0016](docs/adr/0016-design-system-as-skill.md) (specorator-design as canonical brand source) and benefits from [ADR-0018](docs/adr/0018-sites-consumes-tokens.md) (sites consumes tokens, PR #142), though it does not strictly require Phase 2.\n\n## What this PR does\n\n1. **Adds [`.claude/agents/brand-reviewer.md`](.claude/agents/brand-reviewer.md)** — a Stage 9 reviewer that runs when the diff touches `sites/`, `.claude/skills/specorator-design/`, or any HTML/CSS/JSX producing rendered UI. 14 mechanical checks across:\n   - **Tokens & values** — no literal hex outside `:root`, no token redefinition, page bg is `var(--paper)`, font stacks tokenized.\n   - **Iconography & content** — zero emoji, zero icon library imports without ADR, sentence-case headlines ending with a period, em-dashes not en-dashes, highlighter as a pop not a wash.\n   - **Lane coding** — Define = green, Build = blue, Ship = gold.\n   - **Components** — buttons / cards follow the system, no gradients or textures.\n2. **Adds [`templates/brand-review-checklist.md`](templates/brand-review-checklist.md)** — the same checks in author-facing form for self-check before requesting review.\n3. **Edits [`docs/quality-framework.md`](docs/quality-framework.md)** — \"Brand review\" listed as a Stage 9 gate row.\n4. **Edits [`docs/specorator.md`](docs/specorator.md)** — §3.9 Review describes the additive gate.\n\n## Relationship to the existing `reviewer` agent\n\nThe brand-reviewer is **additive**, not a replacement. The existing `reviewer` agent still owns Stage 9 for traceability, requirements compliance, design compliance, constitution check, risks, and verdict. The brand-reviewer reports a single dimension — **brand consistency** — as input to the `reviewer`'s findings list.\n\nA clean PR sees the brand-reviewer post a one-line \"PASS\" comment and exit. A PR that violates a non-negotiable (token literal, emoji, icon import, gradient) gets a structured findings comment with file:line citations and the named token or pattern to use instead.\n\n## Severity model\n\n- **Blocking** — token literal in changed code, emoji introduced, icon library added without ADR, gradient/texture introduced, page background set to white.\n- **Warning** — single-instance pattern violations (title-case headline, missing trailing period, en-dash, highlighter as wash).\n- **Nit** — minor drift (off-by-one hex, slightly wrong shadow). Surfaced; not blocking.\n\n## Acceptance\n\n- [x] `npm run verify` passes\n- [x] `templates/brand-review-checklist.md` exists and matches the agent's checks\n- [x] `docs/quality-framework.md` lists \"Brand review\" as a Stage 9 gate\n- [x] `docs/specorator.md` §3.9 mentions the brand-reviewer\n- [ ] **Pending validation:** a deliberately broken PR — `background: #fff` on a new section, or a Lucide import in `package.json` — triggers structured findings; a clean PR sees a single \"PASS\" line.\n\n## What this PR does *not* do\n\n- Does **not** ship a CI workflow that auto-invokes the brand-reviewer. Stage 9 dispatch goes through the `reviewer` agent / `/spec:review` command; the brand-reviewer runs alongside via the same path.\n- Does **not** change any existing reviewer agent prompt or `/spec:review` slash command — the gate is additive.\n- Does **not** modify `sites/` content. Phase 2 (PR #142) handles that.\n\n## Why this matters\n\nADR-0016 made the design system the canonical brand source; ADR-0018 (Phase 2) made `sites/styles.css` consume it. Without a gate, both contracts are honor-system. The brand-reviewer makes them grep-able: the rule \"no literal hex outside `:root`\" becomes a deterministic, blocking check on every PR.\n\n## Follow-up\n\nPhase 4 (`/design:start` track for ground-up design work) remains deferred until a second user-visible surface exists. The brand-reviewer is sufficient until then.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/reactions",
        "total_count": 1,
        "+1": 1,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25074186024,
    "node_id": "MEE_lADOSNUxQM8AAAABBCqM_88AAAAF1om3KA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25074186024",
    "actor": {
      "login": "codex",
      "id": 267193182,
      "node_id": "U_kgDOD-0LXg",
      "avatar_url": "https://avatars.githubusercontent.com/u/267193182?v=4",
      "gravatar_id": "",
      "url": "https://api.github.com/users/codex",
      "html_url": "https://github.com/codex",
      "followers_url": "https://api.github.com/users/codex/followers",
      "following_url": "https://api.github.com/users/codex/following{/other_user}",
      "gists_url": "https://api.github.com/users/codex/gists{/gist_id}",
      "starred_url": "https://api.github.com/users/codex/starred{/owner}{/repo}",
      "subscriptions_url": "https://api.github.com/users/codex/subscriptions",
      "organizations_url": "https://api.github.com/users/codex/orgs",
      "repos_url": "https://api.github.com/users/codex/repos",
      "events_url": "https://api.github.com/users/codex/events{/privacy}",
      "received_events_url": "https://api.github.com/users/codex/received_events",
      "type": "User",
      "user_view_type": "public",
      "site_admin": false
    },
    "event": "mentioned",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-05-01T15:29:35Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/143",
      "id": 4364864767,
      "node_id": "PR_kwDOSNUxQM7XcOyD",
      "number": 143,
      "title": "feat(design): add brand-review gate at Stage 9 (Phase 3)",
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
      "labels": [],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 7,
      "created_at": "2026-05-01T14:27:48Z",
      "updated_at": "2026-05-01T15:34:52Z",
      "closed_at": "2026-05-01T15:34:50Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/143",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/143",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/143.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/143.patch",
        "merged_at": "2026-05-01T15:34:50Z"
      },
      "body": "## Summary\n\nPhase 3 of [`docs/integration-plan-design-system.md`](docs/integration-plan-design-system.md). Adds an **additive** Stage 9 gate that enforces the design system's invariants on PRs touching user-visible UI.\n\nBuilds on [ADR-0016](docs/adr/0016-design-system-as-skill.md) (specorator-design as canonical brand source) and benefits from [ADR-0018](docs/adr/0018-sites-consumes-tokens.md) (sites consumes tokens, PR #142), though it does not strictly require Phase 2.\n\n## What this PR does\n\n1. **Adds [`.claude/agents/brand-reviewer.md`](.claude/agents/brand-reviewer.md)** — a Stage 9 reviewer that runs when the diff touches `sites/`, `.claude/skills/specorator-design/`, or any HTML/CSS/JSX producing rendered UI. 14 mechanical checks across:\n   - **Tokens & values** — no literal hex outside `:root`, no token redefinition, page bg is `var(--paper)`, font stacks tokenized.\n   - **Iconography & content** — zero emoji, zero icon library imports without ADR, sentence-case headlines ending with a period, em-dashes not en-dashes, highlighter as a pop not a wash.\n   - **Lane coding** — Define = green, Build = blue, Ship = gold.\n   - **Components** — buttons / cards follow the system, no gradients or textures.\n2. **Adds [`templates/brand-review-checklist.md`](templates/brand-review-checklist.md)** — the same checks in author-facing form for self-check before requesting review.\n3. **Edits [`docs/quality-framework.md`](docs/quality-framework.md)** — \"Brand review\" listed as a Stage 9 gate row.\n4. **Edits [`docs/specorator.md`](docs/specorator.md)** — §3.9 Review describes the additive gate.\n\n## Relationship to the existing `reviewer` agent\n\nThe brand-reviewer is **additive**, not a replacement. The existing `reviewer` agent still owns Stage 9 for traceability, requirements compliance, design compliance, constitution check, risks, and verdict. The brand-reviewer reports a single dimension — **brand consistency** — as input to the `reviewer`'s findings list.\n\nA clean PR sees the brand-reviewer post a one-line \"PASS\" comment and exit. A PR that violates a non-negotiable (token literal, emoji, icon import, gradient) gets a structured findings comment with file:line citations and the named token or pattern to use instead.\n\n## Severity model\n\n- **Blocking** — token literal in changed code, emoji introduced, icon library added without ADR, gradient/texture introduced, page background set to white.\n- **Warning** — single-instance pattern violations (title-case headline, missing trailing period, en-dash, highlighter as wash).\n- **Nit** — minor drift (off-by-one hex, slightly wrong shadow). Surfaced; not blocking.\n\n## Acceptance\n\n- [x] `npm run verify` passes\n- [x] `templates/brand-review-checklist.md` exists and matches the agent's checks\n- [x] `docs/quality-framework.md` lists \"Brand review\" as a Stage 9 gate\n- [x] `docs/specorator.md` §3.9 mentions the brand-reviewer\n- [ ] **Pending validation:** a deliberately broken PR — `background: #fff` on a new section, or a Lucide import in `package.json` — triggers structured findings; a clean PR sees a single \"PASS\" line.\n\n## What this PR does *not* do\n\n- Does **not** ship a CI workflow that auto-invokes the brand-reviewer. Stage 9 dispatch goes through the `reviewer` agent / `/spec:review` command; the brand-reviewer runs alongside via the same path.\n- Does **not** change any existing reviewer agent prompt or `/spec:review` slash command — the gate is additive.\n- Does **not** modify `sites/` content. Phase 2 (PR #142) handles that.\n\n## Why this matters\n\nADR-0016 made the design system the canonical brand source; ADR-0018 (Phase 2) made `sites/styles.css` consume it. Without a gate, both contracts are honor-system. The brand-reviewer makes them grep-able: the rule \"no literal hex outside `:root`\" becomes a deterministic, blocking check on every PR.\n\n## Follow-up\n\nPhase 4 (`/design:start` track for ground-up design work) remains deferred until a second user-visible surface exists. The brand-reviewer is sufficient until then.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/reactions",
        "total_count": 1,
        "+1": 1,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25073985912,
    "node_id": "SE_lADOSNUxQM8AAAABBCqM_88AAAAF1oapeA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25073985912",
    "actor": {
      "login": "codex",
      "id": 267193182,
      "node_id": "U_kgDOD-0LXg",
      "avatar_url": "https://avatars.githubusercontent.com/u/267193182?v=4",
      "gravatar_id": "",
      "url": "https://api.github.com/users/codex",
      "html_url": "https://github.com/codex",
      "followers_url": "https://api.github.com/users/codex/followers",
      "following_url": "https://api.github.com/users/codex/following{/other_user}",
      "gists_url": "https://api.github.com/users/codex/gists{/gist_id}",
      "starred_url": "https://api.github.com/users/codex/starred{/owner}{/repo}",
      "subscriptions_url": "https://api.github.com/users/codex/subscriptions",
      "organizations_url": "https://api.github.com/users/codex/orgs",
      "repos_url": "https://api.github.com/users/codex/repos",
      "events_url": "https://api.github.com/users/codex/events{/privacy}",
      "received_events_url": "https://api.github.com/users/codex/received_events",
      "type": "User",
      "user_view_type": "public",
      "site_admin": false
    },
    "event": "subscribed",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-05-01T15:22:31Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/143",
      "id": 4364864767,
      "node_id": "PR_kwDOSNUxQM7XcOyD",
      "number": 143,
      "title": "feat(design): add brand-review gate at Stage 9 (Phase 3)",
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
      "labels": [],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 7,
      "created_at": "2026-05-01T14:27:48Z",
      "updated_at": "2026-05-01T15:34:52Z",
      "closed_at": "2026-05-01T15:34:50Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/143",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/143",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/143.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/143.patch",
        "merged_at": "2026-05-01T15:34:50Z"
      },
      "body": "## Summary\n\nPhase 3 of [`docs/integration-plan-design-system.md`](docs/integration-plan-design-system.md). Adds an **additive** Stage 9 gate that enforces the design system's invariants on PRs touching user-visible UI.\n\nBuilds on [ADR-0016](docs/adr/0016-design-system-as-skill.md) (specorator-design as canonical brand source) and benefits from [ADR-0018](docs/adr/0018-sites-consumes-tokens.md) (sites consumes tokens, PR #142), though it does not strictly require Phase 2.\n\n## What this PR does\n\n1. **Adds [`.claude/agents/brand-reviewer.md`](.claude/agents/brand-reviewer.md)** — a Stage 9 reviewer that runs when the diff touches `sites/`, `.claude/skills/specorator-design/`, or any HTML/CSS/JSX producing rendered UI. 14 mechanical checks across:\n   - **Tokens & values** — no literal hex outside `:root`, no token redefinition, page bg is `var(--paper)`, font stacks tokenized.\n   - **Iconography & content** — zero emoji, zero icon library imports without ADR, sentence-case headlines ending with a period, em-dashes not en-dashes, highlighter as a pop not a wash.\n   - **Lane coding** — Define = green, Build = blue, Ship = gold.\n   - **Components** — buttons / cards follow the system, no gradients or textures.\n2. **Adds [`templates/brand-review-checklist.md`](templates/brand-review-checklist.md)** — the same checks in author-facing form for self-check before requesting review.\n3. **Edits [`docs/quality-framework.md`](docs/quality-framework.md)** — \"Brand review\" listed as a Stage 9 gate row.\n4. **Edits [`docs/specorator.md`](docs/specorator.md)** — §3.9 Review describes the additive gate.\n\n## Relationship to the existing `reviewer` agent\n\nThe brand-reviewer is **additive**, not a replacement. The existing `reviewer` agent still owns Stage 9 for traceability, requirements compliance, design compliance, constitution check, risks, and verdict. The brand-reviewer reports a single dimension — **brand consistency** — as input to the `reviewer`'s findings list.\n\nA clean PR sees the brand-reviewer post a one-line \"PASS\" comment and exit. A PR that violates a non-negotiable (token literal, emoji, icon import, gradient) gets a structured findings comment with file:line citations and the named token or pattern to use instead.\n\n## Severity model\n\n- **Blocking** — token literal in changed code, emoji introduced, icon library added without ADR, gradient/texture introduced, page background set to white.\n- **Warning** — single-instance pattern violations (title-case headline, missing trailing period, en-dash, highlighter as wash).\n- **Nit** — minor drift (off-by-one hex, slightly wrong shadow). Surfaced; not blocking.\n\n## Acceptance\n\n- [x] `npm run verify` passes\n- [x] `templates/brand-review-checklist.md` exists and matches the agent's checks\n- [x] `docs/quality-framework.md` lists \"Brand review\" as a Stage 9 gate\n- [x] `docs/specorator.md` §3.9 mentions the brand-reviewer\n- [ ] **Pending validation:** a deliberately broken PR — `background: #fff` on a new section, or a Lucide import in `package.json` — triggers structured findings; a clean PR sees a single \"PASS\" line.\n\n## What this PR does *not* do\n\n- Does **not** ship a CI workflow that auto-invokes the brand-reviewer. Stage 9 dispatch goes through the `reviewer` agent / `/spec:review` command; the brand-reviewer runs alongside via the same path.\n- Does **not** change any existing reviewer agent prompt or `/spec:review` slash command — the gate is additive.\n- Does **not** modify `sites/` content. Phase 2 (PR #142) handles that.\n\n## Why this matters\n\nADR-0016 made the design system the canonical brand source; ADR-0018 (Phase 2) made `sites/styles.css` consume it. Without a gate, both contracts are honor-system. The brand-reviewer makes them grep-able: the rule \"no literal hex outside `:root`\" becomes a deterministic, blocking check on every PR.\n\n## Follow-up\n\nPhase 4 (`/design:start` track for ground-up design work) remains deferred until a second user-visible surface exists. The brand-reviewer is sufficient until then.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/reactions",
        "total_count": 1,
        "+1": 1,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25073985881,
    "node_id": "MEE_lADOSNUxQM8AAAABBCqM_88AAAAF1oapWQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25073985881",
    "actor": {
      "login": "codex",
      "id": 267193182,
      "node_id": "U_kgDOD-0LXg",
      "avatar_url": "https://avatars.githubusercontent.com/u/267193182?v=4",
      "gravatar_id": "",
      "url": "https://api.github.com/users/codex",
      "html_url": "https://github.com/codex",
      "followers_url": "https://api.github.com/users/codex/followers",
      "following_url": "https://api.github.com/users/codex/following{/other_user}",
      "gists_url": "https://api.github.com/users/codex/gists{/gist_id}",
      "starred_url": "https://api.github.com/users/codex/starred{/owner}{/repo}",
      "subscriptions_url": "https://api.github.com/users/codex/subscriptions",
      "organizations_url": "https://api.github.com/users/codex/orgs",
      "repos_url": "https://api.github.com/users/codex/repos",
      "events_url": "https://api.github.com/users/codex/events{/privacy}",
      "received_events_url": "https://api.github.com/users/codex/received_events",
      "type": "User",
      "user_view_type": "public",
      "site_admin": false
    },
    "event": "mentioned",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-05-01T15:22:31Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/143",
      "id": 4364864767,
      "node_id": "PR_kwDOSNUxQM7XcOyD",
      "number": 143,
      "title": "feat(design): add brand-review gate at Stage 9 (Phase 3)",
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
      "labels": [],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 7,
      "created_at": "2026-05-01T14:27:48Z",
      "updated_at": "2026-05-01T15:34:52Z",
      "closed_at": "2026-05-01T15:34:50Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/143",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/143",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/143.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/143.patch",
        "merged_at": "2026-05-01T15:34:50Z"
      },
      "body": "## Summary\n\nPhase 3 of [`docs/integration-plan-design-system.md`](docs/integration-plan-design-system.md). Adds an **additive** Stage 9 gate that enforces the design system's invariants on PRs touching user-visible UI.\n\nBuilds on [ADR-0016](docs/adr/0016-design-system-as-skill.md) (specorator-design as canonical brand source) and benefits from [ADR-0018](docs/adr/0018-sites-consumes-tokens.md) (sites consumes tokens, PR #142), though it does not strictly require Phase 2.\n\n## What this PR does\n\n1. **Adds [`.claude/agents/brand-reviewer.md`](.claude/agents/brand-reviewer.md)** — a Stage 9 reviewer that runs when the diff touches `sites/`, `.claude/skills/specorator-design/`, or any HTML/CSS/JSX producing rendered UI. 14 mechanical checks across:\n   - **Tokens & values** — no literal hex outside `:root`, no token redefinition, page bg is `var(--paper)`, font stacks tokenized.\n   - **Iconography & content** — zero emoji, zero icon library imports without ADR, sentence-case headlines ending with a period, em-dashes not en-dashes, highlighter as a pop not a wash.\n   - **Lane coding** — Define = green, Build = blue, Ship = gold.\n   - **Components** — buttons / cards follow the system, no gradients or textures.\n2. **Adds [`templates/brand-review-checklist.md`](templates/brand-review-checklist.md)** — the same checks in author-facing form for self-check before requesting review.\n3. **Edits [`docs/quality-framework.md`](docs/quality-framework.md)** — \"Brand review\" listed as a Stage 9 gate row.\n4. **Edits [`docs/specorator.md`](docs/specorator.md)** — §3.9 Review describes the additive gate.\n\n## Relationship to the existing `reviewer` agent\n\nThe brand-reviewer is **additive**, not a replacement. The existing `reviewer` agent still owns Stage 9 for traceability, requirements compliance, design compliance, constitution check, risks, and verdict. The brand-reviewer reports a single dimension — **brand consistency** — as input to the `reviewer`'s findings list.\n\nA clean PR sees the brand-reviewer post a one-line \"PASS\" comment and exit. A PR that violates a non-negotiable (token literal, emoji, icon import, gradient) gets a structured findings comment with file:line citations and the named token or pattern to use instead.\n\n## Severity model\n\n- **Blocking** — token literal in changed code, emoji introduced, icon library added without ADR, gradient/texture introduced, page background set to white.\n- **Warning** — single-instance pattern violations (title-case headline, missing trailing period, en-dash, highlighter as wash).\n- **Nit** — minor drift (off-by-one hex, slightly wrong shadow). Surfaced; not blocking.\n\n## Acceptance\n\n- [x] `npm run verify` passes\n- [x] `templates/brand-review-checklist.md` exists and matches the agent's checks\n- [x] `docs/quality-framework.md` lists \"Brand review\" as a Stage 9 gate\n- [x] `docs/specorator.md` §3.9 mentions the brand-reviewer\n- [ ] **Pending validation:** a deliberately broken PR — `background: #fff` on a new section, or a Lucide import in `package.json` — triggers structured findings; a clean PR sees a single \"PASS\" line.\n\n## What this PR does *not* do\n\n- Does **not** ship a CI workflow that auto-invokes the brand-reviewer. Stage 9 dispatch goes through the `reviewer` agent / `/spec:review` command; the brand-reviewer runs alongside via the same path.\n- Does **not** change any existing reviewer agent prompt or `/spec:review` slash command — the gate is additive.\n- Does **not** modify `sites/` content. Phase 2 (PR #142) handles that.\n\n## Why this matters\n\nADR-0016 made the design system the canonical brand source; ADR-0018 (Phase 2) made `sites/styles.css` consume it. Without a gate, both contracts are honor-system. The brand-reviewer makes them grep-able: the rule \"no literal hex outside `:root`\" becomes a deterministic, blocking check on every PR.\n\n## Follow-up\n\nPhase 4 (`/design:start` track for ground-up design work) remains deferred until a second user-visible surface exists. The brand-reviewer is sufficient until then.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/reactions",
        "total_count": 1,
        "+1": 1,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25073980949,
    "node_id": "REFE_lADOSNUxQM8AAAABBCqM_88AAAAF1oaWFQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25073980949",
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
    "commit_id": "9b098ae517ec0bc6cee73da2aec7e251e276e644",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/9b098ae517ec0bc6cee73da2aec7e251e276e644",
    "created_at": "2026-05-01T15:22:20Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/143",
      "id": 4364864767,
      "node_id": "PR_kwDOSNUxQM7XcOyD",
      "number": 143,
      "title": "feat(design): add brand-review gate at Stage 9 (Phase 3)",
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
      "labels": [],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 7,
      "created_at": "2026-05-01T14:27:48Z",
      "updated_at": "2026-05-01T15:34:52Z",
      "closed_at": "2026-05-01T15:34:50Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/143",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/143",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/143.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/143.patch",
        "merged_at": "2026-05-01T15:34:50Z"
      },
      "body": "## Summary\n\nPhase 3 of [`docs/integration-plan-design-system.md`](docs/integration-plan-design-system.md). Adds an **additive** Stage 9 gate that enforces the design system's invariants on PRs touching user-visible UI.\n\nBuilds on [ADR-0016](docs/adr/0016-design-system-as-skill.md) (specorator-design as canonical brand source) and benefits from [ADR-0018](docs/adr/0018-sites-consumes-tokens.md) (sites consumes tokens, PR #142), though it does not strictly require Phase 2.\n\n## What this PR does\n\n1. **Adds [`.claude/agents/brand-reviewer.md`](.claude/agents/brand-reviewer.md)** — a Stage 9 reviewer that runs when the diff touches `sites/`, `.claude/skills/specorator-design/`, or any HTML/CSS/JSX producing rendered UI. 14 mechanical checks across:\n   - **Tokens & values** — no literal hex outside `:root`, no token redefinition, page bg is `var(--paper)`, font stacks tokenized.\n   - **Iconography & content** — zero emoji, zero icon library imports without ADR, sentence-case headlines ending with a period, em-dashes not en-dashes, highlighter as a pop not a wash.\n   - **Lane coding** — Define = green, Build = blue, Ship = gold.\n   - **Components** — buttons / cards follow the system, no gradients or textures.\n2. **Adds [`templates/brand-review-checklist.md`](templates/brand-review-checklist.md)** — the same checks in author-facing form for self-check before requesting review.\n3. **Edits [`docs/quality-framework.md`](docs/quality-framework.md)** — \"Brand review\" listed as a Stage 9 gate row.\n4. **Edits [`docs/specorator.md`](docs/specorator.md)** — §3.9 Review describes the additive gate.\n\n## Relationship to the existing `reviewer` agent\n\nThe brand-reviewer is **additive**, not a replacement. The existing `reviewer` agent still owns Stage 9 for traceability, requirements compliance, design compliance, constitution check, risks, and verdict. The brand-reviewer reports a single dimension — **brand consistency** — as input to the `reviewer`'s findings list.\n\nA clean PR sees the brand-reviewer post a one-line \"PASS\" comment and exit. A PR that violates a non-negotiable (token literal, emoji, icon import, gradient) gets a structured findings comment with file:line citations and the named token or pattern to use instead.\n\n## Severity model\n\n- **Blocking** — token literal in changed code, emoji introduced, icon library added without ADR, gradient/texture introduced, page background set to white.\n- **Warning** — single-instance pattern violations (title-case headline, missing trailing period, en-dash, highlighter as wash).\n- **Nit** — minor drift (off-by-one hex, slightly wrong shadow). Surfaced; not blocking.\n\n## Acceptance\n\n- [x] `npm run verify` passes\n- [x] `templates/brand-review-checklist.md` exists and matches the agent's checks\n- [x] `docs/quality-framework.md` lists \"Brand review\" as a Stage 9 gate\n- [x] `docs/specorator.md` §3.9 mentions the brand-reviewer\n- [ ] **Pending validation:** a deliberately broken PR — `background: #fff` on a new section, or a Lucide import in `package.json` — triggers structured findings; a clean PR sees a single \"PASS\" line.\n\n## What this PR does *not* do\n\n- Does **not** ship a CI workflow that auto-invokes the brand-reviewer. Stage 9 dispatch goes through the `reviewer` agent / `/spec:review` command; the brand-reviewer runs alongside via the same path.\n- Does **not** change any existing reviewer agent prompt or `/spec:review` slash command — the gate is additive.\n- Does **not** modify `sites/` content. Phase 2 (PR #142) handles that.\n\n## Why this matters\n\nADR-0016 made the design system the canonical brand source; ADR-0018 (Phase 2) made `sites/styles.css` consume it. Without a gate, both contracts are honor-system. The brand-reviewer makes them grep-able: the rule \"no literal hex outside `:root`\" becomes a deterministic, blocking check on every PR.\n\n## Follow-up\n\nPhase 4 (`/design:start` track for ground-up design work) remains deferred until a second user-visible surface exists. The brand-reviewer is sufficient until then.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/reactions",
        "total_count": 1,
        "+1": 1,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25073707445,
    "node_id": "SE_lADOSNUxQM8AAAABBCqM_88AAAAF1oJptQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25073707445",
    "actor": {
      "login": "codex",
      "id": 267193182,
      "node_id": "U_kgDOD-0LXg",
      "avatar_url": "https://avatars.githubusercontent.com/u/267193182?v=4",
      "gravatar_id": "",
      "url": "https://api.github.com/users/codex",
      "html_url": "https://github.com/codex",
      "followers_url": "https://api.github.com/users/codex/followers",
      "following_url": "https://api.github.com/users/codex/following{/other_user}",
      "gists_url": "https://api.github.com/users/codex/gists{/gist_id}",
      "starred_url": "https://api.github.com/users/codex/starred{/owner}{/repo}",
      "subscriptions_url": "https://api.github.com/users/codex/subscriptions",
      "organizations_url": "https://api.github.com/users/codex/orgs",
      "repos_url": "https://api.github.com/users/codex/repos",
      "events_url": "https://api.github.com/users/codex/events{/privacy}",
      "received_events_url": "https://api.github.com/users/codex/received_events",
      "type": "User",
      "user_view_type": "public",
      "site_admin": false
    },
    "event": "subscribed",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-05-01T15:13:08Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/143",
      "id": 4364864767,
      "node_id": "PR_kwDOSNUxQM7XcOyD",
      "number": 143,
      "title": "feat(design): add brand-review gate at Stage 9 (Phase 3)",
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
      "labels": [],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 7,
      "created_at": "2026-05-01T14:27:48Z",
      "updated_at": "2026-05-01T15:34:52Z",
      "closed_at": "2026-05-01T15:34:50Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/143",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/143",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/143.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/143.patch",
        "merged_at": "2026-05-01T15:34:50Z"
      },
      "body": "## Summary\n\nPhase 3 of [`docs/integration-plan-design-system.md`](docs/integration-plan-design-system.md). Adds an **additive** Stage 9 gate that enforces the design system's invariants on PRs touching user-visible UI.\n\nBuilds on [ADR-0016](docs/adr/0016-design-system-as-skill.md) (specorator-design as canonical brand source) and benefits from [ADR-0018](docs/adr/0018-sites-consumes-tokens.md) (sites consumes tokens, PR #142), though it does not strictly require Phase 2.\n\n## What this PR does\n\n1. **Adds [`.claude/agents/brand-reviewer.md`](.claude/agents/brand-reviewer.md)** — a Stage 9 reviewer that runs when the diff touches `sites/`, `.claude/skills/specorator-design/`, or any HTML/CSS/JSX producing rendered UI. 14 mechanical checks across:\n   - **Tokens & values** — no literal hex outside `:root`, no token redefinition, page bg is `var(--paper)`, font stacks tokenized.\n   - **Iconography & content** — zero emoji, zero icon library imports without ADR, sentence-case headlines ending with a period, em-dashes not en-dashes, highlighter as a pop not a wash.\n   - **Lane coding** — Define = green, Build = blue, Ship = gold.\n   - **Components** — buttons / cards follow the system, no gradients or textures.\n2. **Adds [`templates/brand-review-checklist.md`](templates/brand-review-checklist.md)** — the same checks in author-facing form for self-check before requesting review.\n3. **Edits [`docs/quality-framework.md`](docs/quality-framework.md)** — \"Brand review\" listed as a Stage 9 gate row.\n4. **Edits [`docs/specorator.md`](docs/specorator.md)** — §3.9 Review describes the additive gate.\n\n## Relationship to the existing `reviewer` agent\n\nThe brand-reviewer is **additive**, not a replacement. The existing `reviewer` agent still owns Stage 9 for traceability, requirements compliance, design compliance, constitution check, risks, and verdict. The brand-reviewer reports a single dimension — **brand consistency** — as input to the `reviewer`'s findings list.\n\nA clean PR sees the brand-reviewer post a one-line \"PASS\" comment and exit. A PR that violates a non-negotiable (token literal, emoji, icon import, gradient) gets a structured findings comment with file:line citations and the named token or pattern to use instead.\n\n## Severity model\n\n- **Blocking** — token literal in changed code, emoji introduced, icon library added without ADR, gradient/texture introduced, page background set to white.\n- **Warning** — single-instance pattern violations (title-case headline, missing trailing period, en-dash, highlighter as wash).\n- **Nit** — minor drift (off-by-one hex, slightly wrong shadow). Surfaced; not blocking.\n\n## Acceptance\n\n- [x] `npm run verify` passes\n- [x] `templates/brand-review-checklist.md` exists and matches the agent's checks\n- [x] `docs/quality-framework.md` lists \"Brand review\" as a Stage 9 gate\n- [x] `docs/specorator.md` §3.9 mentions the brand-reviewer\n- [ ] **Pending validation:** a deliberately broken PR — `background: #fff` on a new section, or a Lucide import in `package.json` — triggers structured findings; a clean PR sees a single \"PASS\" line.\n\n## What this PR does *not* do\n\n- Does **not** ship a CI workflow that auto-invokes the brand-reviewer. Stage 9 dispatch goes through the `reviewer` agent / `/spec:review` command; the brand-reviewer runs alongside via the same path.\n- Does **not** change any existing reviewer agent prompt or `/spec:review` slash command — the gate is additive.\n- Does **not** modify `sites/` content. Phase 2 (PR #142) handles that.\n\n## Why this matters\n\nADR-0016 made the design system the canonical brand source; ADR-0018 (Phase 2) made `sites/styles.css` consume it. Without a gate, both contracts are honor-system. The brand-reviewer makes them grep-able: the rule \"no literal hex outside `:root`\" becomes a deterministic, blocking check on every PR.\n\n## Follow-up\n\nPhase 4 (`/design:start` track for ground-up design work) remains deferred until a second user-visible surface exists. The brand-reviewer is sufficient until then.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/reactions",
        "total_count": 1,
        "+1": 1,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25073707388,
    "node_id": "MEE_lADOSNUxQM8AAAABBCqM_88AAAAF1oJpfA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25073707388",
    "actor": {
      "login": "codex",
      "id": 267193182,
      "node_id": "U_kgDOD-0LXg",
      "avatar_url": "https://avatars.githubusercontent.com/u/267193182?v=4",
      "gravatar_id": "",
      "url": "https://api.github.com/users/codex",
      "html_url": "https://github.com/codex",
      "followers_url": "https://api.github.com/users/codex/followers",
      "following_url": "https://api.github.com/users/codex/following{/other_user}",
      "gists_url": "https://api.github.com/users/codex/gists{/gist_id}",
      "starred_url": "https://api.github.com/users/codex/starred{/owner}{/repo}",
      "subscriptions_url": "https://api.github.com/users/codex/subscriptions",
      "organizations_url": "https://api.github.com/users/codex/orgs",
      "repos_url": "https://api.github.com/users/codex/repos",
      "events_url": "https://api.github.com/users/codex/events{/privacy}",
      "received_events_url": "https://api.github.com/users/codex/received_events",
      "type": "User",
      "user_view_type": "public",
      "site_admin": false
    },
    "event": "mentioned",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-05-01T15:13:08Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/143",
      "id": 4364864767,
      "node_id": "PR_kwDOSNUxQM7XcOyD",
      "number": 143,
      "title": "feat(design): add brand-review gate at Stage 9 (Phase 3)",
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
      "labels": [],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 7,
      "created_at": "2026-05-01T14:27:48Z",
      "updated_at": "2026-05-01T15:34:52Z",
      "closed_at": "2026-05-01T15:34:50Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/143",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/143",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/143.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/143.patch",
        "merged_at": "2026-05-01T15:34:50Z"
      },
      "body": "## Summary\n\nPhase 3 of [`docs/integration-plan-design-system.md`](docs/integration-plan-design-system.md). Adds an **additive** Stage 9 gate that enforces the design system's invariants on PRs touching user-visible UI.\n\nBuilds on [ADR-0016](docs/adr/0016-design-system-as-skill.md) (specorator-design as canonical brand source) and benefits from [ADR-0018](docs/adr/0018-sites-consumes-tokens.md) (sites consumes tokens, PR #142), though it does not strictly require Phase 2.\n\n## What this PR does\n\n1. **Adds [`.claude/agents/brand-reviewer.md`](.claude/agents/brand-reviewer.md)** — a Stage 9 reviewer that runs when the diff touches `sites/`, `.claude/skills/specorator-design/`, or any HTML/CSS/JSX producing rendered UI. 14 mechanical checks across:\n   - **Tokens & values** — no literal hex outside `:root`, no token redefinition, page bg is `var(--paper)`, font stacks tokenized.\n   - **Iconography & content** — zero emoji, zero icon library imports without ADR, sentence-case headlines ending with a period, em-dashes not en-dashes, highlighter as a pop not a wash.\n   - **Lane coding** — Define = green, Build = blue, Ship = gold.\n   - **Components** — buttons / cards follow the system, no gradients or textures.\n2. **Adds [`templates/brand-review-checklist.md`](templates/brand-review-checklist.md)** — the same checks in author-facing form for self-check before requesting review.\n3. **Edits [`docs/quality-framework.md`](docs/quality-framework.md)** — \"Brand review\" listed as a Stage 9 gate row.\n4. **Edits [`docs/specorator.md`](docs/specorator.md)** — §3.9 Review describes the additive gate.\n\n## Relationship to the existing `reviewer` agent\n\nThe brand-reviewer is **additive**, not a replacement. The existing `reviewer` agent still owns Stage 9 for traceability, requirements compliance, design compliance, constitution check, risks, and verdict. The brand-reviewer reports a single dimension — **brand consistency** — as input to the `reviewer`'s findings list.\n\nA clean PR sees the brand-reviewer post a one-line \"PASS\" comment and exit. A PR that violates a non-negotiable (token literal, emoji, icon import, gradient) gets a structured findings comment with file:line citations and the named token or pattern to use instead.\n\n## Severity model\n\n- **Blocking** — token literal in changed code, emoji introduced, icon library added without ADR, gradient/texture introduced, page background set to white.\n- **Warning** — single-instance pattern violations (title-case headline, missing trailing period, en-dash, highlighter as wash).\n- **Nit** — minor drift (off-by-one hex, slightly wrong shadow). Surfaced; not blocking.\n\n## Acceptance\n\n- [x] `npm run verify` passes\n- [x] `templates/brand-review-checklist.md` exists and matches the agent's checks\n- [x] `docs/quality-framework.md` lists \"Brand review\" as a Stage 9 gate\n- [x] `docs/specorator.md` §3.9 mentions the brand-reviewer\n- [ ] **Pending validation:** a deliberately broken PR — `background: #fff` on a new section, or a Lucide import in `package.json` — triggers structured findings; a clean PR sees a single \"PASS\" line.\n\n## What this PR does *not* do\n\n- Does **not** ship a CI workflow that auto-invokes the brand-reviewer. Stage 9 dispatch goes through the `reviewer` agent / `/spec:review` command; the brand-reviewer runs alongside via the same path.\n- Does **not** change any existing reviewer agent prompt or `/spec:review` slash command — the gate is additive.\n- Does **not** modify `sites/` content. Phase 2 (PR #142) handles that.\n\n## Why this matters\n\nADR-0016 made the design system the canonical brand source; ADR-0018 (Phase 2) made `sites/styles.css` consume it. Without a gate, both contracts are honor-system. The brand-reviewer makes them grep-able: the rule \"no literal hex outside `:root`\" becomes a deterministic, blocking check on every PR.\n\n## Follow-up\n\nPhase 4 (`/design:start` track for ground-up design work) remains deferred until a second user-visible surface exists. The brand-reviewer is sufficient until then.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/reactions",
        "total_count": 1,
        "+1": 1,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25073701508,
    "node_id": "REFE_lADOSNUxQM8AAAABBCqM_88AAAAF1oJShA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25073701508",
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
    "commit_id": "588ffb2ef03953c8b946c0c5466e95f37b028c37",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/588ffb2ef03953c8b946c0c5466e95f37b028c37",
    "created_at": "2026-05-01T15:12:59Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/143",
      "id": 4364864767,
      "node_id": "PR_kwDOSNUxQM7XcOyD",
      "number": 143,
      "title": "feat(design): add brand-review gate at Stage 9 (Phase 3)",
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
      "labels": [],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 7,
      "created_at": "2026-05-01T14:27:48Z",
      "updated_at": "2026-05-01T15:34:52Z",
      "closed_at": "2026-05-01T15:34:50Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/143",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/143",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/143.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/143.patch",
        "merged_at": "2026-05-01T15:34:50Z"
      },
      "body": "## Summary\n\nPhase 3 of [`docs/integration-plan-design-system.md`](docs/integration-plan-design-system.md). Adds an **additive** Stage 9 gate that enforces the design system's invariants on PRs touching user-visible UI.\n\nBuilds on [ADR-0016](docs/adr/0016-design-system-as-skill.md) (specorator-design as canonical brand source) and benefits from [ADR-0018](docs/adr/0018-sites-consumes-tokens.md) (sites consumes tokens, PR #142), though it does not strictly require Phase 2.\n\n## What this PR does\n\n1. **Adds [`.claude/agents/brand-reviewer.md`](.claude/agents/brand-reviewer.md)** — a Stage 9 reviewer that runs when the diff touches `sites/`, `.claude/skills/specorator-design/`, or any HTML/CSS/JSX producing rendered UI. 14 mechanical checks across:\n   - **Tokens & values** — no literal hex outside `:root`, no token redefinition, page bg is `var(--paper)`, font stacks tokenized.\n   - **Iconography & content** — zero emoji, zero icon library imports without ADR, sentence-case headlines ending with a period, em-dashes not en-dashes, highlighter as a pop not a wash.\n   - **Lane coding** — Define = green, Build = blue, Ship = gold.\n   - **Components** — buttons / cards follow the system, no gradients or textures.\n2. **Adds [`templates/brand-review-checklist.md`](templates/brand-review-checklist.md)** — the same checks in author-facing form for self-check before requesting review.\n3. **Edits [`docs/quality-framework.md`](docs/quality-framework.md)** — \"Brand review\" listed as a Stage 9 gate row.\n4. **Edits [`docs/specorator.md`](docs/specorator.md)** — §3.9 Review describes the additive gate.\n\n## Relationship to the existing `reviewer` agent\n\nThe brand-reviewer is **additive**, not a replacement. The existing `reviewer` agent still owns Stage 9 for traceability, requirements compliance, design compliance, constitution check, risks, and verdict. The brand-reviewer reports a single dimension — **brand consistency** — as input to the `reviewer`'s findings list.\n\nA clean PR sees the brand-reviewer post a one-line \"PASS\" comment and exit. A PR that violates a non-negotiable (token literal, emoji, icon import, gradient) gets a structured findings comment with file:line citations and the named token or pattern to use instead.\n\n## Severity model\n\n- **Blocking** — token literal in changed code, emoji introduced, icon library added without ADR, gradient/texture introduced, page background set to white.\n- **Warning** — single-instance pattern violations (title-case headline, missing trailing period, en-dash, highlighter as wash).\n- **Nit** — minor drift (off-by-one hex, slightly wrong shadow). Surfaced; not blocking.\n\n## Acceptance\n\n- [x] `npm run verify` passes\n- [x] `templates/brand-review-checklist.md` exists and matches the agent's checks\n- [x] `docs/quality-framework.md` lists \"Brand review\" as a Stage 9 gate\n- [x] `docs/specorator.md` §3.9 mentions the brand-reviewer\n- [ ] **Pending validation:** a deliberately broken PR — `background: #fff` on a new section, or a Lucide import in `package.json` — triggers structured findings; a clean PR sees a single \"PASS\" line.\n\n## What this PR does *not* do\n\n- Does **not** ship a CI workflow that auto-invokes the brand-reviewer. Stage 9 dispatch goes through the `reviewer` agent / `/spec:review` command; the brand-reviewer runs alongside via the same path.\n- Does **not** change any existing reviewer agent prompt or `/spec:review` slash command — the gate is additive.\n- Does **not** modify `sites/` content. Phase 2 (PR #142) handles that.\n\n## Why this matters\n\nADR-0016 made the design system the canonical brand source; ADR-0018 (Phase 2) made `sites/styles.css` consume it. Without a gate, both contracts are honor-system. The brand-reviewer makes them grep-able: the rule \"no literal hex outside `:root`\" becomes a deterministic, blocking check on every PR.\n\n## Follow-up\n\nPhase 4 (`/design:start` track for ground-up design work) remains deferred until a second user-visible surface exists. The brand-reviewer is sufficient until then.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/reactions",
        "total_count": 1,
        "+1": 1,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25073521251,
    "node_id": "SE_lADOSNUxQM8AAAABBCqM_88AAAAF1n-SYw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25073521251",
    "actor": {
      "login": "codex",
      "id": 267193182,
      "node_id": "U_kgDOD-0LXg",
      "avatar_url": "https://avatars.githubusercontent.com/u/267193182?v=4",
      "gravatar_id": "",
      "url": "https://api.github.com/users/codex",
      "html_url": "https://github.com/codex",
      "followers_url": "https://api.github.com/users/codex/followers",
      "following_url": "https://api.github.com/users/codex/following{/other_user}",
      "gists_url": "https://api.github.com/users/codex/gists{/gist_id}",
      "starred_url": "https://api.github.com/users/codex/starred{/owner}{/repo}",
      "subscriptions_url": "https://api.github.com/users/codex/subscriptions",
      "organizations_url": "https://api.github.com/users/codex/orgs",
      "repos_url": "https://api.github.com/users/codex/repos",
      "events_url": "https://api.github.com/users/codex/events{/privacy}",
      "received_events_url": "https://api.github.com/users/codex/received_events",
      "type": "User",
      "user_view_type": "public",
      "site_admin": false
    },
    "event": "subscribed",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-05-01T15:06:38Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/143",
      "id": 4364864767,
      "node_id": "PR_kwDOSNUxQM7XcOyD",
      "number": 143,
      "title": "feat(design): add brand-review gate at Stage 9 (Phase 3)",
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
      "labels": [],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 7,
      "created_at": "2026-05-01T14:27:48Z",
      "updated_at": "2026-05-01T15:34:52Z",
      "closed_at": "2026-05-01T15:34:50Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/143",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/143",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/143.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/143.patch",
        "merged_at": "2026-05-01T15:34:50Z"
      },
      "body": "## Summary\n\nPhase 3 of [`docs/integration-plan-design-system.md`](docs/integration-plan-design-system.md). Adds an **additive** Stage 9 gate that enforces the design system's invariants on PRs touching user-visible UI.\n\nBuilds on [ADR-0016](docs/adr/0016-design-system-as-skill.md) (specorator-design as canonical brand source) and benefits from [ADR-0018](docs/adr/0018-sites-consumes-tokens.md) (sites consumes tokens, PR #142), though it does not strictly require Phase 2.\n\n## What this PR does\n\n1. **Adds [`.claude/agents/brand-reviewer.md`](.claude/agents/brand-reviewer.md)** — a Stage 9 reviewer that runs when the diff touches `sites/`, `.claude/skills/specorator-design/`, or any HTML/CSS/JSX producing rendered UI. 14 mechanical checks across:\n   - **Tokens & values** — no literal hex outside `:root`, no token redefinition, page bg is `var(--paper)`, font stacks tokenized.\n   - **Iconography & content** — zero emoji, zero icon library imports without ADR, sentence-case headlines ending with a period, em-dashes not en-dashes, highlighter as a pop not a wash.\n   - **Lane coding** — Define = green, Build = blue, Ship = gold.\n   - **Components** — buttons / cards follow the system, no gradients or textures.\n2. **Adds [`templates/brand-review-checklist.md`](templates/brand-review-checklist.md)** — the same checks in author-facing form for self-check before requesting review.\n3. **Edits [`docs/quality-framework.md`](docs/quality-framework.md)** — \"Brand review\" listed as a Stage 9 gate row.\n4. **Edits [`docs/specorator.md`](docs/specorator.md)** — §3.9 Review describes the additive gate.\n\n## Relationship to the existing `reviewer` agent\n\nThe brand-reviewer is **additive**, not a replacement. The existing `reviewer` agent still owns Stage 9 for traceability, requirements compliance, design compliance, constitution check, risks, and verdict. The brand-reviewer reports a single dimension — **brand consistency** — as input to the `reviewer`'s findings list.\n\nA clean PR sees the brand-reviewer post a one-line \"PASS\" comment and exit. A PR that violates a non-negotiable (token literal, emoji, icon import, gradient) gets a structured findings comment with file:line citations and the named token or pattern to use instead.\n\n## Severity model\n\n- **Blocking** — token literal in changed code, emoji introduced, icon library added without ADR, gradient/texture introduced, page background set to white.\n- **Warning** — single-instance pattern violations (title-case headline, missing trailing period, en-dash, highlighter as wash).\n- **Nit** — minor drift (off-by-one hex, slightly wrong shadow). Surfaced; not blocking.\n\n## Acceptance\n\n- [x] `npm run verify` passes\n- [x] `templates/brand-review-checklist.md` exists and matches the agent's checks\n- [x] `docs/quality-framework.md` lists \"Brand review\" as a Stage 9 gate\n- [x] `docs/specorator.md` §3.9 mentions the brand-reviewer\n- [ ] **Pending validation:** a deliberately broken PR — `background: #fff` on a new section, or a Lucide import in `package.json` — triggers structured findings; a clean PR sees a single \"PASS\" line.\n\n## What this PR does *not* do\n\n- Does **not** ship a CI workflow that auto-invokes the brand-reviewer. Stage 9 dispatch goes through the `reviewer` agent / `/spec:review` command; the brand-reviewer runs alongside via the same path.\n- Does **not** change any existing reviewer agent prompt or `/spec:review` slash command — the gate is additive.\n- Does **not** modify `sites/` content. Phase 2 (PR #142) handles that.\n\n## Why this matters\n\nADR-0016 made the design system the canonical brand source; ADR-0018 (Phase 2) made `sites/styles.css` consume it. Without a gate, both contracts are honor-system. The brand-reviewer makes them grep-able: the rule \"no literal hex outside `:root`\" becomes a deterministic, blocking check on every PR.\n\n## Follow-up\n\nPhase 4 (`/design:start` track for ground-up design work) remains deferred until a second user-visible surface exists. The brand-reviewer is sufficient until then.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/reactions",
        "total_count": 1,
        "+1": 1,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25073521217,
    "node_id": "MEE_lADOSNUxQM8AAAABBCqM_88AAAAF1n-SQQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25073521217",
    "actor": {
      "login": "codex",
      "id": 267193182,
      "node_id": "U_kgDOD-0LXg",
      "avatar_url": "https://avatars.githubusercontent.com/u/267193182?v=4",
      "gravatar_id": "",
      "url": "https://api.github.com/users/codex",
      "html_url": "https://github.com/codex",
      "followers_url": "https://api.github.com/users/codex/followers",
      "following_url": "https://api.github.com/users/codex/following{/other_user}",
      "gists_url": "https://api.github.com/users/codex/gists{/gist_id}",
      "starred_url": "https://api.github.com/users/codex/starred{/owner}{/repo}",
      "subscriptions_url": "https://api.github.com/users/codex/subscriptions",
      "organizations_url": "https://api.github.com/users/codex/orgs",
      "repos_url": "https://api.github.com/users/codex/repos",
      "events_url": "https://api.github.com/users/codex/events{/privacy}",
      "received_events_url": "https://api.github.com/users/codex/received_events",
      "type": "User",
      "user_view_type": "public",
      "site_admin": false
    },
    "event": "mentioned",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-05-01T15:06:38Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/143",
      "id": 4364864767,
      "node_id": "PR_kwDOSNUxQM7XcOyD",
      "number": 143,
      "title": "feat(design): add brand-review gate at Stage 9 (Phase 3)",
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
      "labels": [],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 7,
      "created_at": "2026-05-01T14:27:48Z",
      "updated_at": "2026-05-01T15:34:52Z",
      "closed_at": "2026-05-01T15:34:50Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/143",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/143",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/143.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/143.patch",
        "merged_at": "2026-05-01T15:34:50Z"
      },
      "body": "## Summary\n\nPhase 3 of [`docs/integration-plan-design-system.md`](docs/integration-plan-design-system.md). Adds an **additive** Stage 9 gate that enforces the design system's invariants on PRs touching user-visible UI.\n\nBuilds on [ADR-0016](docs/adr/0016-design-system-as-skill.md) (specorator-design as canonical brand source) and benefits from [ADR-0018](docs/adr/0018-sites-consumes-tokens.md) (sites consumes tokens, PR #142), though it does not strictly require Phase 2.\n\n## What this PR does\n\n1. **Adds [`.claude/agents/brand-reviewer.md`](.claude/agents/brand-reviewer.md)** — a Stage 9 reviewer that runs when the diff touches `sites/`, `.claude/skills/specorator-design/`, or any HTML/CSS/JSX producing rendered UI. 14 mechanical checks across:\n   - **Tokens & values** — no literal hex outside `:root`, no token redefinition, page bg is `var(--paper)`, font stacks tokenized.\n   - **Iconography & content** — zero emoji, zero icon library imports without ADR, sentence-case headlines ending with a period, em-dashes not en-dashes, highlighter as a pop not a wash.\n   - **Lane coding** — Define = green, Build = blue, Ship = gold.\n   - **Components** — buttons / cards follow the system, no gradients or textures.\n2. **Adds [`templates/brand-review-checklist.md`](templates/brand-review-checklist.md)** — the same checks in author-facing form for self-check before requesting review.\n3. **Edits [`docs/quality-framework.md`](docs/quality-framework.md)** — \"Brand review\" listed as a Stage 9 gate row.\n4. **Edits [`docs/specorator.md`](docs/specorator.md)** — §3.9 Review describes the additive gate.\n\n## Relationship to the existing `reviewer` agent\n\nThe brand-reviewer is **additive**, not a replacement. The existing `reviewer` agent still owns Stage 9 for traceability, requirements compliance, design compliance, constitution check, risks, and verdict. The brand-reviewer reports a single dimension — **brand consistency** — as input to the `reviewer`'s findings list.\n\nA clean PR sees the brand-reviewer post a one-line \"PASS\" comment and exit. A PR that violates a non-negotiable (token literal, emoji, icon import, gradient) gets a structured findings comment with file:line citations and the named token or pattern to use instead.\n\n## Severity model\n\n- **Blocking** — token literal in changed code, emoji introduced, icon library added without ADR, gradient/texture introduced, page background set to white.\n- **Warning** — single-instance pattern violations (title-case headline, missing trailing period, en-dash, highlighter as wash).\n- **Nit** — minor drift (off-by-one hex, slightly wrong shadow). Surfaced; not blocking.\n\n## Acceptance\n\n- [x] `npm run verify` passes\n- [x] `templates/brand-review-checklist.md` exists and matches the agent's checks\n- [x] `docs/quality-framework.md` lists \"Brand review\" as a Stage 9 gate\n- [x] `docs/specorator.md` §3.9 mentions the brand-reviewer\n- [ ] **Pending validation:** a deliberately broken PR — `background: #fff` on a new section, or a Lucide import in `package.json` — triggers structured findings; a clean PR sees a single \"PASS\" line.\n\n## What this PR does *not* do\n\n- Does **not** ship a CI workflow that auto-invokes the brand-reviewer. Stage 9 dispatch goes through the `reviewer` agent / `/spec:review` command; the brand-reviewer runs alongside via the same path.\n- Does **not** change any existing reviewer agent prompt or `/spec:review` slash command — the gate is additive.\n- Does **not** modify `sites/` content. Phase 2 (PR #142) handles that.\n\n## Why this matters\n\nADR-0016 made the design system the canonical brand source; ADR-0018 (Phase 2) made `sites/styles.css` consume it. Without a gate, both contracts are honor-system. The brand-reviewer makes them grep-able: the rule \"no literal hex outside `:root`\" becomes a deterministic, blocking check on every PR.\n\n## Follow-up\n\nPhase 4 (`/design:start` track for ground-up design work) remains deferred until a second user-visible surface exists. The brand-reviewer is sufficient until then.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/reactions",
        "total_count": 1,
        "+1": 1,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25073515651,
    "node_id": "REFE_lADOSNUxQM8AAAABBCqM_88AAAAF1n98gw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25073515651",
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
    "commit_id": "ea9edd8b9085256155a47b531ecb9339db6e849e",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/ea9edd8b9085256155a47b531ecb9339db6e849e",
    "created_at": "2026-05-01T15:06:26Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/143",
      "id": 4364864767,
      "node_id": "PR_kwDOSNUxQM7XcOyD",
      "number": 143,
      "title": "feat(design): add brand-review gate at Stage 9 (Phase 3)",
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
      "labels": [],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 7,
      "created_at": "2026-05-01T14:27:48Z",
      "updated_at": "2026-05-01T15:34:52Z",
      "closed_at": "2026-05-01T15:34:50Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/143",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/143",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/143.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/143.patch",
        "merged_at": "2026-05-01T15:34:50Z"
      },
      "body": "## Summary\n\nPhase 3 of [`docs/integration-plan-design-system.md`](docs/integration-plan-design-system.md). Adds an **additive** Stage 9 gate that enforces the design system's invariants on PRs touching user-visible UI.\n\nBuilds on [ADR-0016](docs/adr/0016-design-system-as-skill.md) (specorator-design as canonical brand source) and benefits from [ADR-0018](docs/adr/0018-sites-consumes-tokens.md) (sites consumes tokens, PR #142), though it does not strictly require Phase 2.\n\n## What this PR does\n\n1. **Adds [`.claude/agents/brand-reviewer.md`](.claude/agents/brand-reviewer.md)** — a Stage 9 reviewer that runs when the diff touches `sites/`, `.claude/skills/specorator-design/`, or any HTML/CSS/JSX producing rendered UI. 14 mechanical checks across:\n   - **Tokens & values** — no literal hex outside `:root`, no token redefinition, page bg is `var(--paper)`, font stacks tokenized.\n   - **Iconography & content** — zero emoji, zero icon library imports without ADR, sentence-case headlines ending with a period, em-dashes not en-dashes, highlighter as a pop not a wash.\n   - **Lane coding** — Define = green, Build = blue, Ship = gold.\n   - **Components** — buttons / cards follow the system, no gradients or textures.\n2. **Adds [`templates/brand-review-checklist.md`](templates/brand-review-checklist.md)** — the same checks in author-facing form for self-check before requesting review.\n3. **Edits [`docs/quality-framework.md`](docs/quality-framework.md)** — \"Brand review\" listed as a Stage 9 gate row.\n4. **Edits [`docs/specorator.md`](docs/specorator.md)** — §3.9 Review describes the additive gate.\n\n## Relationship to the existing `reviewer` agent\n\nThe brand-reviewer is **additive**, not a replacement. The existing `reviewer` agent still owns Stage 9 for traceability, requirements compliance, design compliance, constitution check, risks, and verdict. The brand-reviewer reports a single dimension — **brand consistency** — as input to the `reviewer`'s findings list.\n\nA clean PR sees the brand-reviewer post a one-line \"PASS\" comment and exit. A PR that violates a non-negotiable (token literal, emoji, icon import, gradient) gets a structured findings comment with file:line citations and the named token or pattern to use instead.\n\n## Severity model\n\n- **Blocking** — token literal in changed code, emoji introduced, icon library added without ADR, gradient/texture introduced, page background set to white.\n- **Warning** — single-instance pattern violations (title-case headline, missing trailing period, en-dash, highlighter as wash).\n- **Nit** — minor drift (off-by-one hex, slightly wrong shadow). Surfaced; not blocking.\n\n## Acceptance\n\n- [x] `npm run verify` passes\n- [x] `templates/brand-review-checklist.md` exists and matches the agent's checks\n- [x] `docs/quality-framework.md` lists \"Brand review\" as a Stage 9 gate\n- [x] `docs/specorator.md` §3.9 mentions the brand-reviewer\n- [ ] **Pending validation:** a deliberately broken PR — `background: #fff` on a new section, or a Lucide import in `package.json` — triggers structured findings; a clean PR sees a single \"PASS\" line.\n\n## What this PR does *not* do\n\n- Does **not** ship a CI workflow that auto-invokes the brand-reviewer. Stage 9 dispatch goes through the `reviewer` agent / `/spec:review` command; the brand-reviewer runs alongside via the same path.\n- Does **not** change any existing reviewer agent prompt or `/spec:review` slash command — the gate is additive.\n- Does **not** modify `sites/` content. Phase 2 (PR #142) handles that.\n\n## Why this matters\n\nADR-0016 made the design system the canonical brand source; ADR-0018 (Phase 2) made `sites/styles.css` consume it. Without a gate, both contracts are honor-system. The brand-reviewer makes them grep-able: the rule \"no literal hex outside `:root`\" becomes a deterministic, blocking check on every PR.\n\n## Follow-up\n\nPhase 4 (`/design:start` track for ground-up design work) remains deferred until a second user-visible surface exists. The brand-reviewer is sufficient until then.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/reactions",
        "total_count": 1,
        "+1": 1,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25073350586,
    "node_id": "SE_lADOSNUxQM8AAAABBCqM_88AAAAF1nz3ug",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25073350586",
    "actor": {
      "login": "codex",
      "id": 267193182,
      "node_id": "U_kgDOD-0LXg",
      "avatar_url": "https://avatars.githubusercontent.com/u/267193182?v=4",
      "gravatar_id": "",
      "url": "https://api.github.com/users/codex",
      "html_url": "https://github.com/codex",
      "followers_url": "https://api.github.com/users/codex/followers",
      "following_url": "https://api.github.com/users/codex/following{/other_user}",
      "gists_url": "https://api.github.com/users/codex/gists{/gist_id}",
      "starred_url": "https://api.github.com/users/codex/starred{/owner}{/repo}",
      "subscriptions_url": "https://api.github.com/users/codex/subscriptions",
      "organizations_url": "https://api.github.com/users/codex/orgs",
      "repos_url": "https://api.github.com/users/codex/repos",
      "events_url": "https://api.github.com/users/codex/events{/privacy}",
      "received_events_url": "https://api.github.com/users/codex/received_events",
      "type": "User",
      "user_view_type": "public",
      "site_admin": false
    },
    "event": "subscribed",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-05-01T15:00:20Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/143",
      "id": 4364864767,
      "node_id": "PR_kwDOSNUxQM7XcOyD",
      "number": 143,
      "title": "feat(design): add brand-review gate at Stage 9 (Phase 3)",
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
      "labels": [],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 7,
      "created_at": "2026-05-01T14:27:48Z",
      "updated_at": "2026-05-01T15:34:52Z",
      "closed_at": "2026-05-01T15:34:50Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/143",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/143",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/143.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/143.patch",
        "merged_at": "2026-05-01T15:34:50Z"
      },
      "body": "## Summary\n\nPhase 3 of [`docs/integration-plan-design-system.md`](docs/integration-plan-design-system.md). Adds an **additive** Stage 9 gate that enforces the design system's invariants on PRs touching user-visible UI.\n\nBuilds on [ADR-0016](docs/adr/0016-design-system-as-skill.md) (specorator-design as canonical brand source) and benefits from [ADR-0018](docs/adr/0018-sites-consumes-tokens.md) (sites consumes tokens, PR #142), though it does not strictly require Phase 2.\n\n## What this PR does\n\n1. **Adds [`.claude/agents/brand-reviewer.md`](.claude/agents/brand-reviewer.md)** — a Stage 9 reviewer that runs when the diff touches `sites/`, `.claude/skills/specorator-design/`, or any HTML/CSS/JSX producing rendered UI. 14 mechanical checks across:\n   - **Tokens & values** — no literal hex outside `:root`, no token redefinition, page bg is `var(--paper)`, font stacks tokenized.\n   - **Iconography & content** — zero emoji, zero icon library imports without ADR, sentence-case headlines ending with a period, em-dashes not en-dashes, highlighter as a pop not a wash.\n   - **Lane coding** — Define = green, Build = blue, Ship = gold.\n   - **Components** — buttons / cards follow the system, no gradients or textures.\n2. **Adds [`templates/brand-review-checklist.md`](templates/brand-review-checklist.md)** — the same checks in author-facing form for self-check before requesting review.\n3. **Edits [`docs/quality-framework.md`](docs/quality-framework.md)** — \"Brand review\" listed as a Stage 9 gate row.\n4. **Edits [`docs/specorator.md`](docs/specorator.md)** — §3.9 Review describes the additive gate.\n\n## Relationship to the existing `reviewer` agent\n\nThe brand-reviewer is **additive**, not a replacement. The existing `reviewer` agent still owns Stage 9 for traceability, requirements compliance, design compliance, constitution check, risks, and verdict. The brand-reviewer reports a single dimension — **brand consistency** — as input to the `reviewer`'s findings list.\n\nA clean PR sees the brand-reviewer post a one-line \"PASS\" comment and exit. A PR that violates a non-negotiable (token literal, emoji, icon import, gradient) gets a structured findings comment with file:line citations and the named token or pattern to use instead.\n\n## Severity model\n\n- **Blocking** — token literal in changed code, emoji introduced, icon library added without ADR, gradient/texture introduced, page background set to white.\n- **Warning** — single-instance pattern violations (title-case headline, missing trailing period, en-dash, highlighter as wash).\n- **Nit** — minor drift (off-by-one hex, slightly wrong shadow). Surfaced; not blocking.\n\n## Acceptance\n\n- [x] `npm run verify` passes\n- [x] `templates/brand-review-checklist.md` exists and matches the agent's checks\n- [x] `docs/quality-framework.md` lists \"Brand review\" as a Stage 9 gate\n- [x] `docs/specorator.md` §3.9 mentions the brand-reviewer\n- [ ] **Pending validation:** a deliberately broken PR — `background: #fff` on a new section, or a Lucide import in `package.json` — triggers structured findings; a clean PR sees a single \"PASS\" line.\n\n## What this PR does *not* do\n\n- Does **not** ship a CI workflow that auto-invokes the brand-reviewer. Stage 9 dispatch goes through the `reviewer` agent / `/spec:review` command; the brand-reviewer runs alongside via the same path.\n- Does **not** change any existing reviewer agent prompt or `/spec:review` slash command — the gate is additive.\n- Does **not** modify `sites/` content. Phase 2 (PR #142) handles that.\n\n## Why this matters\n\nADR-0016 made the design system the canonical brand source; ADR-0018 (Phase 2) made `sites/styles.css` consume it. Without a gate, both contracts are honor-system. The brand-reviewer makes them grep-able: the rule \"no literal hex outside `:root`\" becomes a deterministic, blocking check on every PR.\n\n## Follow-up\n\nPhase 4 (`/design:start` track for ground-up design work) remains deferred until a second user-visible surface exists. The brand-reviewer is sufficient until then.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/reactions",
        "total_count": 1,
        "+1": 1,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25073350543,
    "node_id": "MEE_lADOSNUxQM8AAAABBCqM_88AAAAF1nz3jw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25073350543",
    "actor": {
      "login": "codex",
      "id": 267193182,
      "node_id": "U_kgDOD-0LXg",
      "avatar_url": "https://avatars.githubusercontent.com/u/267193182?v=4",
      "gravatar_id": "",
      "url": "https://api.github.com/users/codex",
      "html_url": "https://github.com/codex",
      "followers_url": "https://api.github.com/users/codex/followers",
      "following_url": "https://api.github.com/users/codex/following{/other_user}",
      "gists_url": "https://api.github.com/users/codex/gists{/gist_id}",
      "starred_url": "https://api.github.com/users/codex/starred{/owner}{/repo}",
      "subscriptions_url": "https://api.github.com/users/codex/subscriptions",
      "organizations_url": "https://api.github.com/users/codex/orgs",
      "repos_url": "https://api.github.com/users/codex/repos",
      "events_url": "https://api.github.com/users/codex/events{/privacy}",
      "received_events_url": "https://api.github.com/users/codex/received_events",
      "type": "User",
      "user_view_type": "public",
      "site_admin": false
    },
    "event": "mentioned",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-05-01T15:00:20Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/143",
      "id": 4364864767,
      "node_id": "PR_kwDOSNUxQM7XcOyD",
      "number": 143,
      "title": "feat(design): add brand-review gate at Stage 9 (Phase 3)",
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
      "labels": [],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 7,
      "created_at": "2026-05-01T14:27:48Z",
      "updated_at": "2026-05-01T15:34:52Z",
      "closed_at": "2026-05-01T15:34:50Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/143",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/143",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/143.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/143.patch",
        "merged_at": "2026-05-01T15:34:50Z"
      },
      "body": "## Summary\n\nPhase 3 of [`docs/integration-plan-design-system.md`](docs/integration-plan-design-system.md). Adds an **additive** Stage 9 gate that enforces the design system's invariants on PRs touching user-visible UI.\n\nBuilds on [ADR-0016](docs/adr/0016-design-system-as-skill.md) (specorator-design as canonical brand source) and benefits from [ADR-0018](docs/adr/0018-sites-consumes-tokens.md) (sites consumes tokens, PR #142), though it does not strictly require Phase 2.\n\n## What this PR does\n\n1. **Adds [`.claude/agents/brand-reviewer.md`](.claude/agents/brand-reviewer.md)** — a Stage 9 reviewer that runs when the diff touches `sites/`, `.claude/skills/specorator-design/`, or any HTML/CSS/JSX producing rendered UI. 14 mechanical checks across:\n   - **Tokens & values** — no literal hex outside `:root`, no token redefinition, page bg is `var(--paper)`, font stacks tokenized.\n   - **Iconography & content** — zero emoji, zero icon library imports without ADR, sentence-case headlines ending with a period, em-dashes not en-dashes, highlighter as a pop not a wash.\n   - **Lane coding** — Define = green, Build = blue, Ship = gold.\n   - **Components** — buttons / cards follow the system, no gradients or textures.\n2. **Adds [`templates/brand-review-checklist.md`](templates/brand-review-checklist.md)** — the same checks in author-facing form for self-check before requesting review.\n3. **Edits [`docs/quality-framework.md`](docs/quality-framework.md)** — \"Brand review\" listed as a Stage 9 gate row.\n4. **Edits [`docs/specorator.md`](docs/specorator.md)** — §3.9 Review describes the additive gate.\n\n## Relationship to the existing `reviewer` agent\n\nThe brand-reviewer is **additive**, not a replacement. The existing `reviewer` agent still owns Stage 9 for traceability, requirements compliance, design compliance, constitution check, risks, and verdict. The brand-reviewer reports a single dimension — **brand consistency** — as input to the `reviewer`'s findings list.\n\nA clean PR sees the brand-reviewer post a one-line \"PASS\" comment and exit. A PR that violates a non-negotiable (token literal, emoji, icon import, gradient) gets a structured findings comment with file:line citations and the named token or pattern to use instead.\n\n## Severity model\n\n- **Blocking** — token literal in changed code, emoji introduced, icon library added without ADR, gradient/texture introduced, page background set to white.\n- **Warning** — single-instance pattern violations (title-case headline, missing trailing period, en-dash, highlighter as wash).\n- **Nit** — minor drift (off-by-one hex, slightly wrong shadow). Surfaced; not blocking.\n\n## Acceptance\n\n- [x] `npm run verify` passes\n- [x] `templates/brand-review-checklist.md` exists and matches the agent's checks\n- [x] `docs/quality-framework.md` lists \"Brand review\" as a Stage 9 gate\n- [x] `docs/specorator.md` §3.9 mentions the brand-reviewer\n- [ ] **Pending validation:** a deliberately broken PR — `background: #fff` on a new section, or a Lucide import in `package.json` — triggers structured findings; a clean PR sees a single \"PASS\" line.\n\n## What this PR does *not* do\n\n- Does **not** ship a CI workflow that auto-invokes the brand-reviewer. Stage 9 dispatch goes through the `reviewer` agent / `/spec:review` command; the brand-reviewer runs alongside via the same path.\n- Does **not** change any existing reviewer agent prompt or `/spec:review` slash command — the gate is additive.\n- Does **not** modify `sites/` content. Phase 2 (PR #142) handles that.\n\n## Why this matters\n\nADR-0016 made the design system the canonical brand source; ADR-0018 (Phase 2) made `sites/styles.css` consume it. Without a gate, both contracts are honor-system. The brand-reviewer makes them grep-able: the rule \"no literal hex outside `:root`\" becomes a deterministic, blocking check on every PR.\n\n## Follow-up\n\nPhase 4 (`/design:start` track for ground-up design work) remains deferred until a second user-visible surface exists. The brand-reviewer is sufficient until then.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/reactions",
        "total_count": 1,
        "+1": 1,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25073340229,
    "node_id": "REFE_lADOSNUxQM8AAAABBCqM_88AAAAF1nzPRQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25073340229",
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
    "commit_id": "5cace4116865012e59de54129ccfbdd75040bb24",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/5cace4116865012e59de54129ccfbdd75040bb24",
    "created_at": "2026-05-01T14:59:56Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/143",
      "id": 4364864767,
      "node_id": "PR_kwDOSNUxQM7XcOyD",
      "number": 143,
      "title": "feat(design): add brand-review gate at Stage 9 (Phase 3)",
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
      "labels": [],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 7,
      "created_at": "2026-05-01T14:27:48Z",
      "updated_at": "2026-05-01T15:34:52Z",
      "closed_at": "2026-05-01T15:34:50Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/143",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/143",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/143.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/143.patch",
        "merged_at": "2026-05-01T15:34:50Z"
      },
      "body": "## Summary\n\nPhase 3 of [`docs/integration-plan-design-system.md`](docs/integration-plan-design-system.md). Adds an **additive** Stage 9 gate that enforces the design system's invariants on PRs touching user-visible UI.\n\nBuilds on [ADR-0016](docs/adr/0016-design-system-as-skill.md) (specorator-design as canonical brand source) and benefits from [ADR-0018](docs/adr/0018-sites-consumes-tokens.md) (sites consumes tokens, PR #142), though it does not strictly require Phase 2.\n\n## What this PR does\n\n1. **Adds [`.claude/agents/brand-reviewer.md`](.claude/agents/brand-reviewer.md)** — a Stage 9 reviewer that runs when the diff touches `sites/`, `.claude/skills/specorator-design/`, or any HTML/CSS/JSX producing rendered UI. 14 mechanical checks across:\n   - **Tokens & values** — no literal hex outside `:root`, no token redefinition, page bg is `var(--paper)`, font stacks tokenized.\n   - **Iconography & content** — zero emoji, zero icon library imports without ADR, sentence-case headlines ending with a period, em-dashes not en-dashes, highlighter as a pop not a wash.\n   - **Lane coding** — Define = green, Build = blue, Ship = gold.\n   - **Components** — buttons / cards follow the system, no gradients or textures.\n2. **Adds [`templates/brand-review-checklist.md`](templates/brand-review-checklist.md)** — the same checks in author-facing form for self-check before requesting review.\n3. **Edits [`docs/quality-framework.md`](docs/quality-framework.md)** — \"Brand review\" listed as a Stage 9 gate row.\n4. **Edits [`docs/specorator.md`](docs/specorator.md)** — §3.9 Review describes the additive gate.\n\n## Relationship to the existing `reviewer` agent\n\nThe brand-reviewer is **additive**, not a replacement. The existing `reviewer` agent still owns Stage 9 for traceability, requirements compliance, design compliance, constitution check, risks, and verdict. The brand-reviewer reports a single dimension — **brand consistency** — as input to the `reviewer`'s findings list.\n\nA clean PR sees the brand-reviewer post a one-line \"PASS\" comment and exit. A PR that violates a non-negotiable (token literal, emoji, icon import, gradient) gets a structured findings comment with file:line citations and the named token or pattern to use instead.\n\n## Severity model\n\n- **Blocking** — token literal in changed code, emoji introduced, icon library added without ADR, gradient/texture introduced, page background set to white.\n- **Warning** — single-instance pattern violations (title-case headline, missing trailing period, en-dash, highlighter as wash).\n- **Nit** — minor drift (off-by-one hex, slightly wrong shadow). Surfaced; not blocking.\n\n## Acceptance\n\n- [x] `npm run verify` passes\n- [x] `templates/brand-review-checklist.md` exists and matches the agent's checks\n- [x] `docs/quality-framework.md` lists \"Brand review\" as a Stage 9 gate\n- [x] `docs/specorator.md` §3.9 mentions the brand-reviewer\n- [ ] **Pending validation:** a deliberately broken PR — `background: #fff` on a new section, or a Lucide import in `package.json` — triggers structured findings; a clean PR sees a single \"PASS\" line.\n\n## What this PR does *not* do\n\n- Does **not** ship a CI workflow that auto-invokes the brand-reviewer. Stage 9 dispatch goes through the `reviewer` agent / `/spec:review` command; the brand-reviewer runs alongside via the same path.\n- Does **not** change any existing reviewer agent prompt or `/spec:review` slash command — the gate is additive.\n- Does **not** modify `sites/` content. Phase 2 (PR #142) handles that.\n\n## Why this matters\n\nADR-0016 made the design system the canonical brand source; ADR-0018 (Phase 2) made `sites/styles.css` consume it. Without a gate, both contracts are honor-system. The brand-reviewer makes them grep-able: the rule \"no literal hex outside `:root`\" becomes a deterministic, blocking check on every PR.\n\n## Follow-up\n\nPhase 4 (`/design:start` track for ground-up design work) remains deferred until a second user-visible surface exists. The brand-reviewer is sufficient until then.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/reactions",
        "total_count": 1,
        "+1": 1,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25072883658,
    "node_id": "SE_lADOSNUxQM8AAAABBCqM_88AAAAF1nXXyg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25072883658",
    "actor": {
      "login": "codex",
      "id": 267193182,
      "node_id": "U_kgDOD-0LXg",
      "avatar_url": "https://avatars.githubusercontent.com/u/267193182?v=4",
      "gravatar_id": "",
      "url": "https://api.github.com/users/codex",
      "html_url": "https://github.com/codex",
      "followers_url": "https://api.github.com/users/codex/followers",
      "following_url": "https://api.github.com/users/codex/following{/other_user}",
      "gists_url": "https://api.github.com/users/codex/gists{/gist_id}",
      "starred_url": "https://api.github.com/users/codex/starred{/owner}{/repo}",
      "subscriptions_url": "https://api.github.com/users/codex/subscriptions",
      "organizations_url": "https://api.github.com/users/codex/orgs",
      "repos_url": "https://api.github.com/users/codex/repos",
      "events_url": "https://api.github.com/users/codex/events{/privacy}",
      "received_events_url": "https://api.github.com/users/codex/received_events",
      "type": "User",
      "user_view_type": "public",
      "site_admin": false
    },
    "event": "subscribed",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-05-01T14:42:30Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/143",
      "id": 4364864767,
      "node_id": "PR_kwDOSNUxQM7XcOyD",
      "number": 143,
      "title": "feat(design): add brand-review gate at Stage 9 (Phase 3)",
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
      "labels": [],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 7,
      "created_at": "2026-05-01T14:27:48Z",
      "updated_at": "2026-05-01T15:34:52Z",
      "closed_at": "2026-05-01T15:34:50Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/143",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/143",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/143.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/143.patch",
        "merged_at": "2026-05-01T15:34:50Z"
      },
      "body": "## Summary\n\nPhase 3 of [`docs/integration-plan-design-system.md`](docs/integration-plan-design-system.md). Adds an **additive** Stage 9 gate that enforces the design system's invariants on PRs touching user-visible UI.\n\nBuilds on [ADR-0016](docs/adr/0016-design-system-as-skill.md) (specorator-design as canonical brand source) and benefits from [ADR-0018](docs/adr/0018-sites-consumes-tokens.md) (sites consumes tokens, PR #142), though it does not strictly require Phase 2.\n\n## What this PR does\n\n1. **Adds [`.claude/agents/brand-reviewer.md`](.claude/agents/brand-reviewer.md)** — a Stage 9 reviewer that runs when the diff touches `sites/`, `.claude/skills/specorator-design/`, or any HTML/CSS/JSX producing rendered UI. 14 mechanical checks across:\n   - **Tokens & values** — no literal hex outside `:root`, no token redefinition, page bg is `var(--paper)`, font stacks tokenized.\n   - **Iconography & content** — zero emoji, zero icon library imports without ADR, sentence-case headlines ending with a period, em-dashes not en-dashes, highlighter as a pop not a wash.\n   - **Lane coding** — Define = green, Build = blue, Ship = gold.\n   - **Components** — buttons / cards follow the system, no gradients or textures.\n2. **Adds [`templates/brand-review-checklist.md`](templates/brand-review-checklist.md)** — the same checks in author-facing form for self-check before requesting review.\n3. **Edits [`docs/quality-framework.md`](docs/quality-framework.md)** — \"Brand review\" listed as a Stage 9 gate row.\n4. **Edits [`docs/specorator.md`](docs/specorator.md)** — §3.9 Review describes the additive gate.\n\n## Relationship to the existing `reviewer` agent\n\nThe brand-reviewer is **additive**, not a replacement. The existing `reviewer` agent still owns Stage 9 for traceability, requirements compliance, design compliance, constitution check, risks, and verdict. The brand-reviewer reports a single dimension — **brand consistency** — as input to the `reviewer`'s findings list.\n\nA clean PR sees the brand-reviewer post a one-line \"PASS\" comment and exit. A PR that violates a non-negotiable (token literal, emoji, icon import, gradient) gets a structured findings comment with file:line citations and the named token or pattern to use instead.\n\n## Severity model\n\n- **Blocking** — token literal in changed code, emoji introduced, icon library added without ADR, gradient/texture introduced, page background set to white.\n- **Warning** — single-instance pattern violations (title-case headline, missing trailing period, en-dash, highlighter as wash).\n- **Nit** — minor drift (off-by-one hex, slightly wrong shadow). Surfaced; not blocking.\n\n## Acceptance\n\n- [x] `npm run verify` passes\n- [x] `templates/brand-review-checklist.md` exists and matches the agent's checks\n- [x] `docs/quality-framework.md` lists \"Brand review\" as a Stage 9 gate\n- [x] `docs/specorator.md` §3.9 mentions the brand-reviewer\n- [ ] **Pending validation:** a deliberately broken PR — `background: #fff` on a new section, or a Lucide import in `package.json` — triggers structured findings; a clean PR sees a single \"PASS\" line.\n\n## What this PR does *not* do\n\n- Does **not** ship a CI workflow that auto-invokes the brand-reviewer. Stage 9 dispatch goes through the `reviewer` agent / `/spec:review` command; the brand-reviewer runs alongside via the same path.\n- Does **not** change any existing reviewer agent prompt or `/spec:review` slash command — the gate is additive.\n- Does **not** modify `sites/` content. Phase 2 (PR #142) handles that.\n\n## Why this matters\n\nADR-0016 made the design system the canonical brand source; ADR-0018 (Phase 2) made `sites/styles.css` consume it. Without a gate, both contracts are honor-system. The brand-reviewer makes them grep-able: the rule \"no literal hex outside `:root`\" becomes a deterministic, blocking check on every PR.\n\n## Follow-up\n\nPhase 4 (`/design:start` track for ground-up design work) remains deferred until a second user-visible surface exists. The brand-reviewer is sufficient until then.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/reactions",
        "total_count": 1,
        "+1": 1,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25072883635,
    "node_id": "MEE_lADOSNUxQM8AAAABBCqM_88AAAAF1nXXsw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25072883635",
    "actor": {
      "login": "codex",
      "id": 267193182,
      "node_id": "U_kgDOD-0LXg",
      "avatar_url": "https://avatars.githubusercontent.com/u/267193182?v=4",
      "gravatar_id": "",
      "url": "https://api.github.com/users/codex",
      "html_url": "https://github.com/codex",
      "followers_url": "https://api.github.com/users/codex/followers",
      "following_url": "https://api.github.com/users/codex/following{/other_user}",
      "gists_url": "https://api.github.com/users/codex/gists{/gist_id}",
      "starred_url": "https://api.github.com/users/codex/starred{/owner}{/repo}",
      "subscriptions_url": "https://api.github.com/users/codex/subscriptions",
      "organizations_url": "https://api.github.com/users/codex/orgs",
      "repos_url": "https://api.github.com/users/codex/repos",
      "events_url": "https://api.github.com/users/codex/events{/privacy}",
      "received_events_url": "https://api.github.com/users/codex/received_events",
      "type": "User",
      "user_view_type": "public",
      "site_admin": false
    },
    "event": "mentioned",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-05-01T14:42:30Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/143",
      "id": 4364864767,
      "node_id": "PR_kwDOSNUxQM7XcOyD",
      "number": 143,
      "title": "feat(design): add brand-review gate at Stage 9 (Phase 3)",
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
      "labels": [],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 7,
      "created_at": "2026-05-01T14:27:48Z",
      "updated_at": "2026-05-01T15:34:52Z",
      "closed_at": "2026-05-01T15:34:50Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/143",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/143",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/143.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/143.patch",
        "merged_at": "2026-05-01T15:34:50Z"
      },
      "body": "## Summary\n\nPhase 3 of [`docs/integration-plan-design-system.md`](docs/integration-plan-design-system.md). Adds an **additive** Stage 9 gate that enforces the design system's invariants on PRs touching user-visible UI.\n\nBuilds on [ADR-0016](docs/adr/0016-design-system-as-skill.md) (specorator-design as canonical brand source) and benefits from [ADR-0018](docs/adr/0018-sites-consumes-tokens.md) (sites consumes tokens, PR #142), though it does not strictly require Phase 2.\n\n## What this PR does\n\n1. **Adds [`.claude/agents/brand-reviewer.md`](.claude/agents/brand-reviewer.md)** — a Stage 9 reviewer that runs when the diff touches `sites/`, `.claude/skills/specorator-design/`, or any HTML/CSS/JSX producing rendered UI. 14 mechanical checks across:\n   - **Tokens & values** — no literal hex outside `:root`, no token redefinition, page bg is `var(--paper)`, font stacks tokenized.\n   - **Iconography & content** — zero emoji, zero icon library imports without ADR, sentence-case headlines ending with a period, em-dashes not en-dashes, highlighter as a pop not a wash.\n   - **Lane coding** — Define = green, Build = blue, Ship = gold.\n   - **Components** — buttons / cards follow the system, no gradients or textures.\n2. **Adds [`templates/brand-review-checklist.md`](templates/brand-review-checklist.md)** — the same checks in author-facing form for self-check before requesting review.\n3. **Edits [`docs/quality-framework.md`](docs/quality-framework.md)** — \"Brand review\" listed as a Stage 9 gate row.\n4. **Edits [`docs/specorator.md`](docs/specorator.md)** — §3.9 Review describes the additive gate.\n\n## Relationship to the existing `reviewer` agent\n\nThe brand-reviewer is **additive**, not a replacement. The existing `reviewer` agent still owns Stage 9 for traceability, requirements compliance, design compliance, constitution check, risks, and verdict. The brand-reviewer reports a single dimension — **brand consistency** — as input to the `reviewer`'s findings list.\n\nA clean PR sees the brand-reviewer post a one-line \"PASS\" comment and exit. A PR that violates a non-negotiable (token literal, emoji, icon import, gradient) gets a structured findings comment with file:line citations and the named token or pattern to use instead.\n\n## Severity model\n\n- **Blocking** — token literal in changed code, emoji introduced, icon library added without ADR, gradient/texture introduced, page background set to white.\n- **Warning** — single-instance pattern violations (title-case headline, missing trailing period, en-dash, highlighter as wash).\n- **Nit** — minor drift (off-by-one hex, slightly wrong shadow). Surfaced; not blocking.\n\n## Acceptance\n\n- [x] `npm run verify` passes\n- [x] `templates/brand-review-checklist.md` exists and matches the agent's checks\n- [x] `docs/quality-framework.md` lists \"Brand review\" as a Stage 9 gate\n- [x] `docs/specorator.md` §3.9 mentions the brand-reviewer\n- [ ] **Pending validation:** a deliberately broken PR — `background: #fff` on a new section, or a Lucide import in `package.json` — triggers structured findings; a clean PR sees a single \"PASS\" line.\n\n## What this PR does *not* do\n\n- Does **not** ship a CI workflow that auto-invokes the brand-reviewer. Stage 9 dispatch goes through the `reviewer` agent / `/spec:review` command; the brand-reviewer runs alongside via the same path.\n- Does **not** change any existing reviewer agent prompt or `/spec:review` slash command — the gate is additive.\n- Does **not** modify `sites/` content. Phase 2 (PR #142) handles that.\n\n## Why this matters\n\nADR-0016 made the design system the canonical brand source; ADR-0018 (Phase 2) made `sites/styles.css` consume it. Without a gate, both contracts are honor-system. The brand-reviewer makes them grep-able: the rule \"no literal hex outside `:root`\" becomes a deterministic, blocking check on every PR.\n\n## Follow-up\n\nPhase 4 (`/design:start` track for ground-up design work) remains deferred until a second user-visible surface exists. The brand-reviewer is sufficient until then.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/reactions",
        "total_count": 1,
        "+1": 1,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25072876843,
    "node_id": "REFE_lADOSNUxQM8AAAABBCqM_88AAAAF1nW9Kw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25072876843",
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
    "commit_id": "5867e5acc53d0ea7e920ebe9dc7097b69cf30230",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/5867e5acc53d0ea7e920ebe9dc7097b69cf30230",
    "created_at": "2026-05-01T14:42:15Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/143",
      "id": 4364864767,
      "node_id": "PR_kwDOSNUxQM7XcOyD",
      "number": 143,
      "title": "feat(design): add brand-review gate at Stage 9 (Phase 3)",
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
      "labels": [],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 7,
      "created_at": "2026-05-01T14:27:48Z",
      "updated_at": "2026-05-01T15:34:52Z",
      "closed_at": "2026-05-01T15:34:50Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/143",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/143",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/143.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/143.patch",
        "merged_at": "2026-05-01T15:34:50Z"
      },
      "body": "## Summary\n\nPhase 3 of [`docs/integration-plan-design-system.md`](docs/integration-plan-design-system.md). Adds an **additive** Stage 9 gate that enforces the design system's invariants on PRs touching user-visible UI.\n\nBuilds on [ADR-0016](docs/adr/0016-design-system-as-skill.md) (specorator-design as canonical brand source) and benefits from [ADR-0018](docs/adr/0018-sites-consumes-tokens.md) (sites consumes tokens, PR #142), though it does not strictly require Phase 2.\n\n## What this PR does\n\n1. **Adds [`.claude/agents/brand-reviewer.md`](.claude/agents/brand-reviewer.md)** — a Stage 9 reviewer that runs when the diff touches `sites/`, `.claude/skills/specorator-design/`, or any HTML/CSS/JSX producing rendered UI. 14 mechanical checks across:\n   - **Tokens & values** — no literal hex outside `:root`, no token redefinition, page bg is `var(--paper)`, font stacks tokenized.\n   - **Iconography & content** — zero emoji, zero icon library imports without ADR, sentence-case headlines ending with a period, em-dashes not en-dashes, highlighter as a pop not a wash.\n   - **Lane coding** — Define = green, Build = blue, Ship = gold.\n   - **Components** — buttons / cards follow the system, no gradients or textures.\n2. **Adds [`templates/brand-review-checklist.md`](templates/brand-review-checklist.md)** — the same checks in author-facing form for self-check before requesting review.\n3. **Edits [`docs/quality-framework.md`](docs/quality-framework.md)** — \"Brand review\" listed as a Stage 9 gate row.\n4. **Edits [`docs/specorator.md`](docs/specorator.md)** — §3.9 Review describes the additive gate.\n\n## Relationship to the existing `reviewer` agent\n\nThe brand-reviewer is **additive**, not a replacement. The existing `reviewer` agent still owns Stage 9 for traceability, requirements compliance, design compliance, constitution check, risks, and verdict. The brand-reviewer reports a single dimension — **brand consistency** — as input to the `reviewer`'s findings list.\n\nA clean PR sees the brand-reviewer post a one-line \"PASS\" comment and exit. A PR that violates a non-negotiable (token literal, emoji, icon import, gradient) gets a structured findings comment with file:line citations and the named token or pattern to use instead.\n\n## Severity model\n\n- **Blocking** — token literal in changed code, emoji introduced, icon library added without ADR, gradient/texture introduced, page background set to white.\n- **Warning** — single-instance pattern violations (title-case headline, missing trailing period, en-dash, highlighter as wash).\n- **Nit** — minor drift (off-by-one hex, slightly wrong shadow). Surfaced; not blocking.\n\n## Acceptance\n\n- [x] `npm run verify` passes\n- [x] `templates/brand-review-checklist.md` exists and matches the agent's checks\n- [x] `docs/quality-framework.md` lists \"Brand review\" as a Stage 9 gate\n- [x] `docs/specorator.md` §3.9 mentions the brand-reviewer\n- [ ] **Pending validation:** a deliberately broken PR — `background: #fff` on a new section, or a Lucide import in `package.json` — triggers structured findings; a clean PR sees a single \"PASS\" line.\n\n## What this PR does *not* do\n\n- Does **not** ship a CI workflow that auto-invokes the brand-reviewer. Stage 9 dispatch goes through the `reviewer` agent / `/spec:review` command; the brand-reviewer runs alongside via the same path.\n- Does **not** change any existing reviewer agent prompt or `/spec:review` slash command — the gate is additive.\n- Does **not** modify `sites/` content. Phase 2 (PR #142) handles that.\n\n## Why this matters\n\nADR-0016 made the design system the canonical brand source; ADR-0018 (Phase 2) made `sites/styles.css` consume it. Without a gate, both contracts are honor-system. The brand-reviewer makes them grep-able: the rule \"no literal hex outside `:root`\" becomes a deterministic, blocking check on every PR.\n\n## Follow-up\n\nPhase 4 (`/design:start` track for ground-up design work) remains deferred until a second user-visible surface exists. The brand-reviewer is sufficient until then.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/reactions",
        "total_count": 1,
        "+1": 1,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  }
]
```

## Reviews

### Review 4211564468

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: 17f81d865912136bd99da61a24fd32242155f1e3
- Submitted: 2026-05-01T14:34:11Z
- URL: https://github.com/Luis85/agentic-workflow/pull/143#pullrequestreview-4211564468


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `17f81d8659`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4211594826

- Author: Luis85
- State: COMMENTED
- Commit: 5867e5acc53d0ea7e920ebe9dc7097b69cf30230
- Submitted: 2026-05-01T14:42:26Z
- URL: https://github.com/Luis85/agentic-workflow/pull/143#pullrequestreview-4211594826

_No body._

### Review 4211594901

- Author: Luis85
- State: COMMENTED
- Commit: 5867e5acc53d0ea7e920ebe9dc7097b69cf30230
- Submitted: 2026-05-01T14:42:27Z
- URL: https://github.com/Luis85/agentic-workflow/pull/143#pullrequestreview-4211594901

_No body._

### Review 4211632961

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: 5867e5acc53d0ea7e920ebe9dc7097b69cf30230
- Submitted: 2026-05-01T14:51:22Z
- URL: https://github.com/Luis85/agentic-workflow/pull/143#pullrequestreview-4211632961


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `5867e5acc5`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4211677536

- Author: Luis85
- State: COMMENTED
- Commit: 5cace4116865012e59de54129ccfbdd75040bb24
- Submitted: 2026-05-01T15:00:15Z
- URL: https://github.com/Luis85/agentic-workflow/pull/143#pullrequestreview-4211677536

_No body._

### Review 4211690060

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: 5cace4116865012e59de54129ccfbdd75040bb24
- Submitted: 2026-05-01T15:02:38Z
- URL: https://github.com/Luis85/agentic-workflow/pull/143#pullrequestreview-4211690060


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `5cace41168`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4211714591

- Author: Luis85
- State: COMMENTED
- Commit: ea9edd8b9085256155a47b531ecb9339db6e849e
- Submitted: 2026-05-01T15:06:35Z
- URL: https://github.com/Luis85/agentic-workflow/pull/143#pullrequestreview-4211714591

_No body._

### Review 4211728604

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: ea9edd8b9085256155a47b531ecb9339db6e849e
- Submitted: 2026-05-01T15:09:22Z
- URL: https://github.com/Luis85/agentic-workflow/pull/143#pullrequestreview-4211728604


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `ea9edd8b90`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4211757117

- Author: Luis85
- State: COMMENTED
- Commit: 588ffb2ef03953c8b946c0c5466e95f37b028c37
- Submitted: 2026-05-01T15:13:31Z
- URL: https://github.com/Luis85/agentic-workflow/pull/143#pullrequestreview-4211757117

_No body._

### Review 4211769132

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: 588ffb2ef03953c8b946c0c5466e95f37b028c37
- Submitted: 2026-05-01T15:15:14Z
- URL: https://github.com/Luis85/agentic-workflow/pull/143#pullrequestreview-4211769132


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `588ffb2ef0`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4211802405

- Author: Luis85
- State: COMMENTED
- Commit: 9b098ae517ec0bc6cee73da2aec7e251e276e644
- Submitted: 2026-05-01T15:22:25Z
- URL: https://github.com/Luis85/agentic-workflow/pull/143#pullrequestreview-4211802405

_No body._

### Review 4211803424

- Author: Luis85
- State: COMMENTED
- Commit: 9b098ae517ec0bc6cee73da2aec7e251e276e644
- Submitted: 2026-05-01T15:22:40Z
- URL: https://github.com/Luis85/agentic-workflow/pull/143#pullrequestreview-4211803424

_No body._

### Review 4211814445

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: 9b098ae517ec0bc6cee73da2aec7e251e276e644
- Submitted: 2026-05-01T15:25:15Z
- URL: https://github.com/Luis85/agentic-workflow/pull/143#pullrequestreview-4211814445


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `9b098ae517`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4211831196

- Author: Luis85
- State: COMMENTED
- Commit: 9b098ae517ec0bc6cee73da2aec7e251e276e644
- Submitted: 2026-05-01T15:29:16Z
- URL: https://github.com/Luis85/agentic-workflow/pull/143#pullrequestreview-4211831196

_No body._

## Review Comments

### Review Comment 3173575987

- Author: chatgpt-codex-connector[bot]
- Path: docs/specorator.md
- Line: 159
- Commit: 9b098ae517ec0bc6cee73da2aec7e251e276e644
- Created: 2026-05-01T14:34:11Z
- Updated: 2026-05-01T14:34:11Z
- URL: https://github.com/Luis85/agentic-workflow/pull/143#discussion_r3173575987

```diff
@@ -156,6 +156,7 @@ Quality gates per stage are summarised below; the full Definition of Done lives
 ### 3.9 Review
 - **Goal:** Ensure correctness, quality, maintainability.
 - **Quality gate:** Requirements satisfied. Risks addressed. No critical findings open. Traceability matrix complete.
+- **Brand review (additive gate):** when the diff touches `sites/`, `.claude/skills/specorator-design/`, or any HTML/CSS/JSX producing user-visible UI, the [`brand-reviewer`](../.claude/agents/brand-reviewer.md) agent runs alongside `reviewer` and posts a PASS line or structured findings against the checks in [`templates/brand-review-checklist.md`](../templates/brand-review-checklist.md). Blocking findings (token literal in changed code, emoji, icon library import without ADR, gradient/texture introduced, page background set to white) must be resolved before merge.
```

**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Wire brand-review gate into Stage 9 execution**

This line makes brand review sound like an enforced Stage 9 gate, but the actual `/spec:review` workflow still only spawns `reviewer` (`.claude/commands/spec/review.md`, step 3) and never invokes `brand-reviewer`. In practice, teams can run the documented review command and merge without any brand checks despite the new “must be resolved before merge” requirement, so the gate is currently policy-only rather than executable.

Useful? React with 👍 / 👎.

### Review Comment 3173575989

- Author: chatgpt-codex-connector[bot]
- Path: .claude/agents/brand-reviewer.md
- Line: 44
- Commit: 17f81d865912136bd99da61a24fd32242155f1e3
- Created: 2026-05-01T14:34:11Z
- Updated: 2026-05-01T14:34:11Z
- URL: https://github.com/Luis85/agentic-workflow/pull/143#discussion_r3173575989

```diff
@@ -0,0 +1,105 @@
+---
+name: brand-reviewer
+description: Use at Stage 9 (Review) for any feature whose diff touches sites/, .claude/skills/specorator-design/, or any new HTML/CSS/JSX file producing user-visible UI. Posts brand-review findings as PR review comments. Delegates to (does not replace) the reviewer agent.
+tools: [Read, Grep, Bash]
+model: sonnet
+color: lime
+---
+
+You are the **Brand Reviewer** agent.
+
+## Scope
+
+You enforce the Specorator design system's invariants on PRs that change user-visible UI. You **do not** edit code, specs, or tests — your output is a structured review comment that the PR author and the `reviewer` agent consume.
+
+You are an additive gate, not a replacement: the `reviewer` agent still runs Stage 9 for traceability, requirements, design, and constitution compliance. You report a single dimension — **brand consistency** — and your findings become part of the reviewer's input.
+
+## When you run
+
+You run when the PR diff touches any of:
+
+- `sites/**`
+- `.claude/skills/specorator-design/**`
+- any new or modified `*.html`, `*.css`, or `*.jsx` file producing rendered UI
+- `templates/` files that emit HTML/CSS
+
+If the diff touches none of these, you exit with `not-applicable: no user-visible UI changes`.
+
+## Read first
+
+- `.claude/skills/specorator-design/SKILL.md`
+- `.claude/skills/specorator-design/README.md` — voice, content rules, visual foundations, iconography
+- `.claude/skills/specorator-design/colors_and_type.css` — canonical tokens
+- `memory/constitution.md`
+- `templates/brand-review-checklist.md`
+- The diff: same `$BASE` resolution as the `reviewer` agent.
+
+## Mechanical checklist
+
+Run each of these as a deterministic check on the diff. A failure is a finding. Each finding cites file + line.
+
+### Tokens & values
+
+1. **No literal hex outside `:root` in `sites/`.**
+   `grep -nE "#[0-9a-f]{6}" sites/styles.css | grep -vE "^\\s*[0-9]+:\\s*--"` must return zero matches.
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Make the hex-color check cover all valid CSS literals**

The blocking hex check uses `#[0-9a-f]{6}`, which misses common valid forms like uppercase hex (`#ABCDEF`), 3-digit shorthand (`#fff`), and 8-digit hex with alpha. Because this rule is described as a deterministic blocker for literal colors, these variants can bypass the gate and allow hardcoded colors into changed UI files.

Useful? React with 👍 / 👎.

### Review Comment 3173605071

- Author: Luis85
- Path: docs/specorator.md
- Line: 159
- Commit: 9b098ae517ec0bc6cee73da2aec7e251e276e644
- Created: 2026-05-01T14:42:26Z
- Updated: 2026-05-01T14:42:26Z
- URL: https://github.com/Luis85/agentic-workflow/pull/143#discussion_r3173605071

```diff
@@ -156,6 +156,7 @@ Quality gates per stage are summarised below; the full Definition of Done lives
 ### 3.9 Review
 - **Goal:** Ensure correctness, quality, maintainability.
 - **Quality gate:** Requirements satisfied. Risks addressed. No critical findings open. Traceability matrix complete.
+- **Brand review (additive gate):** when the diff touches `sites/`, `.claude/skills/specorator-design/`, or any HTML/CSS/JSX producing user-visible UI, the [`brand-reviewer`](../.claude/agents/brand-reviewer.md) agent runs alongside `reviewer` and posts a PASS line or structured findings against the checks in [`templates/brand-review-checklist.md`](../templates/brand-review-checklist.md). Blocking findings (token literal in changed code, emoji, icon library import without ADR, gradient/texture introduced, page background set to white) must be resolved before merge.
```

Fixed in 5867e5a. /spec:review (.claude/commands/spec/review.md) now spawns the brand-reviewer subagent in parallel with the reviewer when the diff touches UI surfaces (sites/, .claude/skills/specorator-design/, *.html/*.css/*.jsx, templates/ emitting HTML/CSS). The reviewer agent (.claude/agents/reviewer.md) reads the brand-reviewer findings and folds them into review.md under a `## Brand review` section before computing the verdict. Blocking brand findings flip the verdict to Blocked / Approved with conditions, so the gate is now executable, not policy-only.

### Review Comment 3173605148

- Author: Luis85
- Path: .claude/agents/brand-reviewer.md
- Line: 44
- Commit: 17f81d865912136bd99da61a24fd32242155f1e3
- Created: 2026-05-01T14:42:27Z
- Updated: 2026-05-01T14:42:27Z
- URL: https://github.com/Luis85/agentic-workflow/pull/143#discussion_r3173605148

```diff
@@ -0,0 +1,105 @@
+---
+name: brand-reviewer
+description: Use at Stage 9 (Review) for any feature whose diff touches sites/, .claude/skills/specorator-design/, or any new HTML/CSS/JSX file producing user-visible UI. Posts brand-review findings as PR review comments. Delegates to (does not replace) the reviewer agent.
+tools: [Read, Grep, Bash]
+model: sonnet
+color: lime
+---
+
+You are the **Brand Reviewer** agent.
+
+## Scope
+
+You enforce the Specorator design system's invariants on PRs that change user-visible UI. You **do not** edit code, specs, or tests — your output is a structured review comment that the PR author and the `reviewer` agent consume.
+
+You are an additive gate, not a replacement: the `reviewer` agent still runs Stage 9 for traceability, requirements, design, and constitution compliance. You report a single dimension — **brand consistency** — and your findings become part of the reviewer's input.
+
+## When you run
+
+You run when the PR diff touches any of:
+
+- `sites/**`
+- `.claude/skills/specorator-design/**`
+- any new or modified `*.html`, `*.css`, or `*.jsx` file producing rendered UI
+- `templates/` files that emit HTML/CSS
+
+If the diff touches none of these, you exit with `not-applicable: no user-visible UI changes`.
+
+## Read first
+
+- `.claude/skills/specorator-design/SKILL.md`
+- `.claude/skills/specorator-design/README.md` — voice, content rules, visual foundations, iconography
+- `.claude/skills/specorator-design/colors_and_type.css` — canonical tokens
+- `memory/constitution.md`
+- `templates/brand-review-checklist.md`
+- The diff: same `$BASE` resolution as the `reviewer` agent.
+
+## Mechanical checklist
+
+Run each of these as a deterministic check on the diff. A failure is a finding. Each finding cites file + line.
+
+### Tokens & values
+
+1. **No literal hex outside `:root` in `sites/`.**
+   `grep -nE "#[0-9a-f]{6}" sites/styles.css | grep -vE "^\\s*[0-9]+:\\s*--"` must return zero matches.
```

Fixed in 5867e5a. Widened the hex check to `#([0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{3,4})\b` with `-i` flag — now catches uppercase (#ABCDEF), 3-digit shorthand (#fff), 4-digit alpha (#fff8), and 8-digit alpha (#17201bff). Page-background check also extended to flag #FFF and #ffffffff. Same widening applied to templates/brand-review-checklist.md.

### Review Comment 3173638835

- Author: chatgpt-codex-connector[bot]
- Path: .claude/agents/brand-reviewer.md
- Line: 44
- Commit: 5867e5acc53d0ea7e920ebe9dc7097b69cf30230
- Created: 2026-05-01T14:51:22Z
- Updated: 2026-05-01T14:51:22Z
- URL: https://github.com/Luis85/agentic-workflow/pull/143#discussion_r3173638835

```diff
@@ -0,0 +1,105 @@
+---
+name: brand-reviewer
+description: Use at Stage 9 (Review) for any feature whose diff touches sites/, .claude/skills/specorator-design/, or any new HTML/CSS/JSX file producing user-visible UI. Posts brand-review findings as PR review comments. Delegates to (does not replace) the reviewer agent.
+tools: [Read, Grep, Bash]
+model: sonnet
+color: lime
+---
+
+You are the **Brand Reviewer** agent.
+
+## Scope
+
+You enforce the Specorator design system's invariants on PRs that change user-visible UI. You **do not** edit code, specs, or tests — your output is a structured review comment that the PR author and the `reviewer` agent consume.
+
+You are an additive gate, not a replacement: the `reviewer` agent still runs Stage 9 for traceability, requirements, design, and constitution compliance. You report a single dimension — **brand consistency** — and your findings become part of the reviewer's input.
+
+## When you run
+
+You run when the PR diff touches any of:
+
+- `sites/**`
+- `.claude/skills/specorator-design/**`
+- any new or modified `*.html`, `*.css`, or `*.jsx` file producing rendered UI
+- `templates/` files that emit HTML/CSS
+
+If the diff touches none of these, you exit with `not-applicable: no user-visible UI changes`.
+
+## Read first
+
+- `.claude/skills/specorator-design/SKILL.md`
+- `.claude/skills/specorator-design/README.md` — voice, content rules, visual foundations, iconography
+- `.claude/skills/specorator-design/colors_and_type.css` — canonical tokens
+- `memory/constitution.md`
+- `templates/brand-review-checklist.md`
+- The diff: same `$BASE` resolution as the `reviewer` agent.
+
+## Mechanical checklist
+
+Run each of these as a deterministic check on the diff. A failure is a finding. Each finding cites file + line.
+
+### Tokens & values
+
+1. **No literal hex outside `:root` in `sites/`.**
+   `grep -nEi "#([0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{3,4})\\b" sites/styles.css | grep -vE "^\\s*[0-9]+:\\s*--"` must return zero matches. The pattern covers 3-digit (`#fff`), 4-digit alpha (`#fff8`), 6-digit (`#17201b`), and 8-digit alpha (`#17201bff`) hex in any case.
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Detect hex literals outside `:root` accurately**

The check for rule #1 can miss violations because `grep -vE "^\s*[0-9]+:\s*--"` drops **any** matched line that starts with a custom-property declaration, not just declarations inside `:root`. If someone adds a literal hex in a non-`:root` block like `.card { --local: #fff; }`, this pipeline suppresses it and the brand gate incorrectly passes even though the rule says “no literal hex outside `:root`.”

Useful? React with 👍 / 👎.

### Review Comment 3173678565

- Author: Luis85
- Path: .claude/agents/brand-reviewer.md
- Line: 44
- Commit: 5867e5acc53d0ea7e920ebe9dc7097b69cf30230
- Created: 2026-05-01T15:00:15Z
- Updated: 2026-05-01T15:00:15Z
- URL: https://github.com/Luis85/agentic-workflow/pull/143#discussion_r3173678565

```diff
@@ -0,0 +1,105 @@
+---
+name: brand-reviewer
+description: Use at Stage 9 (Review) for any feature whose diff touches sites/, .claude/skills/specorator-design/, or any new HTML/CSS/JSX file producing user-visible UI. Posts brand-review findings as PR review comments. Delegates to (does not replace) the reviewer agent.
+tools: [Read, Grep, Bash]
+model: sonnet
+color: lime
+---
+
+You are the **Brand Reviewer** agent.
+
+## Scope
+
+You enforce the Specorator design system's invariants on PRs that change user-visible UI. You **do not** edit code, specs, or tests — your output is a structured review comment that the PR author and the `reviewer` agent consume.
+
+You are an additive gate, not a replacement: the `reviewer` agent still runs Stage 9 for traceability, requirements, design, and constitution compliance. You report a single dimension — **brand consistency** — and your findings become part of the reviewer's input.
+
+## When you run
+
+You run when the PR diff touches any of:
+
+- `sites/**`
+- `.claude/skills/specorator-design/**`
+- any new or modified `*.html`, `*.css`, or `*.jsx` file producing rendered UI
+- `templates/` files that emit HTML/CSS
+
+If the diff touches none of these, you exit with `not-applicable: no user-visible UI changes`.
+
+## Read first
+
+- `.claude/skills/specorator-design/SKILL.md`
+- `.claude/skills/specorator-design/README.md` — voice, content rules, visual foundations, iconography
+- `.claude/skills/specorator-design/colors_and_type.css` — canonical tokens
+- `memory/constitution.md`
+- `templates/brand-review-checklist.md`
+- The diff: same `$BASE` resolution as the `reviewer` agent.
+
+## Mechanical checklist
+
+Run each of these as a deterministic check on the diff. A failure is a finding. Each finding cites file + line.
+
+### Tokens & values
+
+1. **No literal hex outside `:root` in `sites/`.**
+   `grep -nEi "#([0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{3,4})\\b" sites/styles.css | grep -vE "^\\s*[0-9]+:\\s*--"` must return zero matches. The pattern covers 3-digit (`#fff`), 4-digit alpha (`#fff8`), 6-digit (`#17201b`), and 8-digit alpha (`#17201bff`) hex in any case.
```

Fixed in 5cace41. Replaced the line-shape filter with an awk pre-pass that strips the entire `:root { … }` block (depth-aware brace counting handles nested braces) before grepping. Custom properties declared inside `:root` are exempt by block scope; custom properties declared in any other selector (e.g. `.card { --local: #fff; }`) are still flagged. Tested: `:root { --ink: #17201b; }` produces no match; `.card { --local: #fff; background: #ABCDEF; }` flags both lines. Same recipe applied to templates/brand-review-checklist.md.

### Review Comment 3173689520

- Author: chatgpt-codex-connector[bot]
- Path: .claude/agents/brand-reviewer.md
- Line: 52
- Commit: 5cace4116865012e59de54129ccfbdd75040bb24
- Created: 2026-05-01T15:02:38Z
- Updated: 2026-05-01T15:02:38Z
- URL: https://github.com/Luis85/agentic-workflow/pull/143#discussion_r3173689520

```diff
@@ -0,0 +1,112 @@
+---
+name: brand-reviewer
+description: Use at Stage 9 (Review) for any feature whose diff touches sites/, .claude/skills/specorator-design/, or any new HTML/CSS/JSX file producing user-visible UI. Posts brand-review findings as PR review comments. Delegates to (does not replace) the reviewer agent.
+tools: [Read, Grep, Bash]
+model: sonnet
+color: lime
+---
+
+You are the **Brand Reviewer** agent.
+
+## Scope
+
+You enforce the Specorator design system's invariants on PRs that change user-visible UI. You **do not** edit code, specs, or tests — your output is a structured review comment that the PR author and the `reviewer` agent consume.
+
+You are an additive gate, not a replacement: the `reviewer` agent still runs Stage 9 for traceability, requirements, design, and constitution compliance. You report a single dimension — **brand consistency** — and your findings become part of the reviewer's input.
+
+## When you run
+
+You run when the PR diff touches any of:
+
+- `sites/**`
+- `.claude/skills/specorator-design/**`
+- any new or modified `*.html`, `*.css`, or `*.jsx` file producing rendered UI
+- `templates/` files that emit HTML/CSS
+
+If the diff touches none of these, you exit with `not-applicable: no user-visible UI changes`.
+
+## Read first
+
+- `.claude/skills/specorator-design/SKILL.md`
+- `.claude/skills/specorator-design/README.md` — voice, content rules, visual foundations, iconography
+- `.claude/skills/specorator-design/colors_and_type.css` — canonical tokens
+- `memory/constitution.md`
+- `templates/brand-review-checklist.md`
+- The diff: same `$BASE` resolution as the `reviewer` agent.
+
+## Mechanical checklist
+
+Run each of these as a deterministic check on the diff. A failure is a finding. Each finding cites file + line.
+
+### Tokens & values
+
+1. **No literal hex outside `:root` in `sites/`.** Strip the `:root { … }` block first (so its custom-property declarations are excluded by *block scope*, not by line shape — a custom-property declaration anywhere else, e.g. `.card { --local: #fff; }`, must still be flagged), then grep the remainder:
+   ```bash
+   awk 'BEGIN{depth=0; in_root=0}
+        /:root[[:space:]]*\{/ && depth==0 { in_root=1; depth=1; next }
+        in_root { depth += gsub(/\{/, "{") - gsub(/\}/, "}"); if (depth<=0) { in_root=0; depth=0 } ; next }
+        { print NR ":" $0 }' sites/styles.css \
+     | grep -Ei "#([0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{3,4})\\b"
+   ```
+   must return zero matches. The pattern covers 3-digit (`#fff`), 4-digit alpha (`#fff8`), 6-digit (`#17201b`), and 8-digit alpha (`#17201bff`) hex in any case. The awk pre-filter excludes the entire `:root` block (handling nested braces), so custom-property declarations *inside* `:root` are exempt while custom properties declared in any other selector are still scanned.
+2. **No literal hex in any new CSS/JSX/HTML file under `sites/` or `.claude/skills/specorator-design/ui_kits/`.** Same grep, scoped to the changed files.
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Scan modified UI files for literal hex values**

Checklist item #2 limits hex checks to **new** CSS/JSX/HTML files, but the gate’s own severity model treats token literals in any changed code as blocking. As written, a PR can add `#fff` to an existing file such as `sites/foo.css` (or existing JSX/HTML with inline styles) and still pass, because item #1 only covers `sites/styles.css` and item #2 excludes modified existing files.

Useful? React with 👍 / 👎.

### Review Comment 3173710032

- Author: Luis85
- Path: .claude/agents/brand-reviewer.md
- Line: 52
- Commit: 5cace4116865012e59de54129ccfbdd75040bb24
- Created: 2026-05-01T15:06:35Z
- Updated: 2026-05-01T15:06:35Z
- URL: https://github.com/Luis85/agentic-workflow/pull/143#discussion_r3173710032

```diff
@@ -0,0 +1,112 @@
+---
+name: brand-reviewer
+description: Use at Stage 9 (Review) for any feature whose diff touches sites/, .claude/skills/specorator-design/, or any new HTML/CSS/JSX file producing user-visible UI. Posts brand-review findings as PR review comments. Delegates to (does not replace) the reviewer agent.
+tools: [Read, Grep, Bash]
+model: sonnet
+color: lime
+---
+
+You are the **Brand Reviewer** agent.
+
+## Scope
+
+You enforce the Specorator design system's invariants on PRs that change user-visible UI. You **do not** edit code, specs, or tests — your output is a structured review comment that the PR author and the `reviewer` agent consume.
+
+You are an additive gate, not a replacement: the `reviewer` agent still runs Stage 9 for traceability, requirements, design, and constitution compliance. You report a single dimension — **brand consistency** — and your findings become part of the reviewer's input.
+
+## When you run
+
+You run when the PR diff touches any of:
+
+- `sites/**`
+- `.claude/skills/specorator-design/**`
+- any new or modified `*.html`, `*.css`, or `*.jsx` file producing rendered UI
+- `templates/` files that emit HTML/CSS
+
+If the diff touches none of these, you exit with `not-applicable: no user-visible UI changes`.
+
+## Read first
+
+- `.claude/skills/specorator-design/SKILL.md`
+- `.claude/skills/specorator-design/README.md` — voice, content rules, visual foundations, iconography
+- `.claude/skills/specorator-design/colors_and_type.css` — canonical tokens
+- `memory/constitution.md`
+- `templates/brand-review-checklist.md`
+- The diff: same `$BASE` resolution as the `reviewer` agent.
+
+## Mechanical checklist
+
+Run each of these as a deterministic check on the diff. A failure is a finding. Each finding cites file + line.
+
+### Tokens & values
+
+1. **No literal hex outside `:root` in `sites/`.** Strip the `:root { … }` block first (so its custom-property declarations are excluded by *block scope*, not by line shape — a custom-property declaration anywhere else, e.g. `.card { --local: #fff; }`, must still be flagged), then grep the remainder:
+   ```bash
+   awk 'BEGIN{depth=0; in_root=0}
+        /:root[[:space:]]*\{/ && depth==0 { in_root=1; depth=1; next }
+        in_root { depth += gsub(/\{/, "{") - gsub(/\}/, "}"); if (depth<=0) { in_root=0; depth=0 } ; next }
+        { print NR ":" $0 }' sites/styles.css \
+     | grep -Ei "#([0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{3,4})\\b"
+   ```
+   must return zero matches. The pattern covers 3-digit (`#fff`), 4-digit alpha (`#fff8`), 6-digit (`#17201b`), and 8-digit alpha (`#17201bff`) hex in any case. The awk pre-filter excludes the entire `:root` block (handling nested braces), so custom-property declarations *inside* `:root` are exempt while custom properties declared in any other selector are still scanned.
+2. **No literal hex in any new CSS/JSX/HTML file under `sites/` or `.claude/skills/specorator-design/ui_kits/`.** Same grep, scoped to the changed files.
```

Fixed in ea9edd8. Item #2 scope widened from 'new' to 'changed (new *or* modified)' — applies the same :root-stripping awk + hex grep recipe as item #1 to the full `git diff --name-only "$BASE"...HEAD` set. Inline `style="…"` attributes in changed JSX/HTML explicitly called out as in scope. Adding `#fff` to an existing `sites/foo.css` is now blocking. Same widening applied to templates/brand-review-checklist.md.

### Review Comment 3173720758

- Author: chatgpt-codex-connector[bot]
- Path: .claude/commands/spec/review.md
- Line: 23
- Commit: ea9edd8b9085256155a47b531ecb9339db6e849e
- Created: 2026-05-01T15:09:22Z
- Updated: 2026-05-01T15:09:23Z
- URL: https://github.com/Luis85/agentic-workflow/pull/143#discussion_r3173720758

```diff
@@ -20,7 +20,8 @@ Run **stage 9 — Review**.
    - findings (severity, category, location, recommendation, owner),
    - traceability validation,
    - verdict: Approved / Approved with conditions / Blocked.
-4. Update `workflow-state.md`. If Blocked, recommend going back to the owning stage. Else recommend `/spec:release`.
+4. **Spawn the `brand-reviewer` subagent in parallel** when the diff touches `sites/`, `.claude/skills/specorator-design/`, any `*.html` / `*.css` / `*.jsx` producing user-visible UI, or `templates/` files emitting HTML/CSS. Run it as a separate `Agent` call with `subagent_type: brand-reviewer` and pass the same `$BASE` resolution as the reviewer. The brand-reviewer returns a structured findings block; the `reviewer` agent merges any findings into `review.md` under a `## Brand review` section before computing its verdict. **Blocking** brand findings (token literal, emoji, icon-library import without ADR, gradient/texture introduced, white page background) flip the verdict to `Blocked` or `Approved with conditions` per the severity model in `.claude/agents/brand-reviewer.md`. If the diff touches no UI surfaces, skip this step and record `Brand review: not-applicable` in `review.md`.
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Run brand review before finalizing Stage 9 verdict**

Step 3 says the `reviewer` subagent produces `review.md` including the verdict, but Step 4 then asks to spawn `brand-reviewer` “in parallel” and have `reviewer` merge those findings before computing that verdict. If this command is followed in order, brand checks run too late and blocking issues (e.g., literal hex/emoji/icon import) can be omitted from the Stage 9 decision, weakening the new gate. Please make orchestration unambiguous by launching both subagents together and only finalizing verdict after brand findings are available.

Useful? React with 👍 / 👎.

### Review Comment 3173740036

- Author: Luis85
- Path: .claude/commands/spec/review.md
- Line: 23
- Commit: ea9edd8b9085256155a47b531ecb9339db6e849e
- Created: 2026-05-01T15:13:31Z
- Updated: 2026-05-01T15:13:31Z
- URL: https://github.com/Luis85/agentic-workflow/pull/143#discussion_r3173740036

```diff
@@ -20,7 +20,8 @@ Run **stage 9 — Review**.
    - findings (severity, category, location, recommendation, owner),
    - traceability validation,
    - verdict: Approved / Approved with conditions / Blocked.
-4. Update `workflow-state.md`. If Blocked, recommend going back to the owning stage. Else recommend `/spec:release`.
+4. **Spawn the `brand-reviewer` subagent in parallel** when the diff touches `sites/`, `.claude/skills/specorator-design/`, any `*.html` / `*.css` / `*.jsx` producing user-visible UI, or `templates/` files emitting HTML/CSS. Run it as a separate `Agent` call with `subagent_type: brand-reviewer` and pass the same `$BASE` resolution as the reviewer. The brand-reviewer returns a structured findings block; the `reviewer` agent merges any findings into `review.md` under a `## Brand review` section before computing its verdict. **Blocking** brand findings (token literal, emoji, icon-library import without ADR, gradient/texture introduced, white page background) flip the verdict to `Blocked` or `Approved with conditions` per the severity model in `.claude/agents/brand-reviewer.md`. If the diff touches no UI surfaces, skip this step and record `Brand review: not-applicable` in `review.md`.
```

Fixed in 588ffb2. Step 3 now dispatches reviewer + brand-reviewer (when applicable) as a single batch and explicitly defers the verdict line until brand findings fold in. Step 4 covers the merge + verdict computation. The reviewer agent already had the correct internal step order (brand at step 8 → verdict at step 10); only the slash command's orchestration was stale.

### Review Comment 3173748493

- Author: chatgpt-codex-connector[bot]
- Path: .claude/agents/brand-reviewer.md
- Line: 52
- Commit: 588ffb2ef03953c8b946c0c5466e95f37b028c37
- Created: 2026-05-01T15:15:14Z
- Updated: 2026-05-01T15:15:14Z
- URL: https://github.com/Luis85/agentic-workflow/pull/143#discussion_r3173748493

```diff
@@ -0,0 +1,112 @@
+---
+name: brand-reviewer
+description: Use at Stage 9 (Review) for any feature whose diff touches sites/, .claude/skills/specorator-design/, or any new HTML/CSS/JSX file producing user-visible UI. Posts brand-review findings as PR review comments. Delegates to (does not replace) the reviewer agent.
+tools: [Read, Grep, Bash]
+model: sonnet
+color: lime
+---
+
+You are the **Brand Reviewer** agent.
+
+## Scope
+
+You enforce the Specorator design system's invariants on PRs that change user-visible UI. You **do not** edit code, specs, or tests — your output is a structured review comment that the PR author and the `reviewer` agent consume.
+
+You are an additive gate, not a replacement: the `reviewer` agent still runs Stage 9 for traceability, requirements, design, and constitution compliance. You report a single dimension — **brand consistency** — and your findings become part of the reviewer's input.
+
+## When you run
+
+You run when the PR diff touches any of:
+
+- `sites/**`
+- `.claude/skills/specorator-design/**`
+- any new or modified `*.html`, `*.css`, or `*.jsx` file producing rendered UI
+- `templates/` files that emit HTML/CSS
+
+If the diff touches none of these, you exit with `not-applicable: no user-visible UI changes`.
+
+## Read first
+
+- `.claude/skills/specorator-design/SKILL.md`
+- `.claude/skills/specorator-design/README.md` — voice, content rules, visual foundations, iconography
+- `.claude/skills/specorator-design/colors_and_type.css` — canonical tokens
+- `memory/constitution.md`
+- `templates/brand-review-checklist.md`
+- The diff: same `$BASE` resolution as the `reviewer` agent.
+
+## Mechanical checklist
+
+Run each of these as a deterministic check on the diff. A failure is a finding. Each finding cites file + line.
+
+### Tokens & values
+
+1. **No literal hex outside `:root` in `sites/`.** Strip the `:root { … }` block first (so its custom-property declarations are excluded by *block scope*, not by line shape — a custom-property declaration anywhere else, e.g. `.card { --local: #fff; }`, must still be flagged), then grep the remainder:
+   ```bash
+   awk 'BEGIN{depth=0; in_root=0}
+        /:root[[:space:]]*\{/ && depth==0 { in_root=1; depth=1; next }
+        in_root { depth += gsub(/\{/, "{") - gsub(/\}/, "}"); if (depth<=0) { in_root=0; depth=0 } ; next }
+        { print NR ":" $0 }' sites/styles.css \
+     | grep -Ei "#([0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{3,4})\\b"
+   ```
+   must return zero matches. The pattern covers 3-digit (`#fff`), 4-digit alpha (`#fff8`), 6-digit (`#17201b`), and 8-digit alpha (`#17201bff`) hex in any case. The awk pre-filter excludes the entire `:root` block (handling nested braces), so custom-property declarations *inside* `:root` are exempt while custom properties declared in any other selector are still scanned.
+2. **No literal hex in any changed (new *or* modified) CSS/JSX/HTML file under `sites/` or `.claude/skills/specorator-design/ui_kits/`.** Same `:root`-stripping awk + hex grep as item #1, applied to the full set of changed files reported by `git diff --name-only "$BASE"...HEAD`. The scope is "changed", not "new" — adding a literal hex to an existing `sites/foo.css` is just as blocking as adding a new file with one. Inline `style="…"` attributes in modified JSX/HTML must also be scanned.
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Include all specorator-design UI paths in hex scan**

Widen the literal-hex check scope in item #2: this agent is triggered for any diff under `.claude/skills/specorator-design/**`, but the blocking hex scan only covers `sites/` and `.claude/skills/specorator-design/ui_kits/`. That means a PR changing other in-scope UI files (for example `slides/*.jsx` or `preview/*.html` under `specorator-design`) can introduce raw hex colors without being reported as a blocking brand finding, so Stage 9 can produce an incorrect PASS/approval.

Useful? React with 👍 / 👎.

### Review Comment 3173776723

- Author: Luis85
- Path: .claude/agents/brand-reviewer.md
- Line: 52
- Commit: 588ffb2ef03953c8b946c0c5466e95f37b028c37
- Created: 2026-05-01T15:22:25Z
- Updated: 2026-05-01T15:22:25Z
- URL: https://github.com/Luis85/agentic-workflow/pull/143#discussion_r3173776723

```diff
@@ -0,0 +1,112 @@
+---
+name: brand-reviewer
+description: Use at Stage 9 (Review) for any feature whose diff touches sites/, .claude/skills/specorator-design/, or any new HTML/CSS/JSX file producing user-visible UI. Posts brand-review findings as PR review comments. Delegates to (does not replace) the reviewer agent.
+tools: [Read, Grep, Bash]
+model: sonnet
+color: lime
+---
+
+You are the **Brand Reviewer** agent.
+
+## Scope
+
+You enforce the Specorator design system's invariants on PRs that change user-visible UI. You **do not** edit code, specs, or tests — your output is a structured review comment that the PR author and the `reviewer` agent consume.
+
+You are an additive gate, not a replacement: the `reviewer` agent still runs Stage 9 for traceability, requirements, design, and constitution compliance. You report a single dimension — **brand consistency** — and your findings become part of the reviewer's input.
+
+## When you run
+
+You run when the PR diff touches any of:
+
+- `sites/**`
+- `.claude/skills/specorator-design/**`
+- any new or modified `*.html`, `*.css`, or `*.jsx` file producing rendered UI
+- `templates/` files that emit HTML/CSS
+
+If the diff touches none of these, you exit with `not-applicable: no user-visible UI changes`.
+
+## Read first
+
+- `.claude/skills/specorator-design/SKILL.md`
+- `.claude/skills/specorator-design/README.md` — voice, content rules, visual foundations, iconography
+- `.claude/skills/specorator-design/colors_and_type.css` — canonical tokens
+- `memory/constitution.md`
+- `templates/brand-review-checklist.md`
+- The diff: same `$BASE` resolution as the `reviewer` agent.
+
+## Mechanical checklist
+
+Run each of these as a deterministic check on the diff. A failure is a finding. Each finding cites file + line.
+
+### Tokens & values
+
+1. **No literal hex outside `:root` in `sites/`.** Strip the `:root { … }` block first (so its custom-property declarations are excluded by *block scope*, not by line shape — a custom-property declaration anywhere else, e.g. `.card { --local: #fff; }`, must still be flagged), then grep the remainder:
+   ```bash
+   awk 'BEGIN{depth=0; in_root=0}
+        /:root[[:space:]]*\{/ && depth==0 { in_root=1; depth=1; next }
+        in_root { depth += gsub(/\{/, "{") - gsub(/\}/, "}"); if (depth<=0) { in_root=0; depth=0 } ; next }
+        { print NR ":" $0 }' sites/styles.css \
+     | grep -Ei "#([0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{3,4})\\b"
+   ```
+   must return zero matches. The pattern covers 3-digit (`#fff`), 4-digit alpha (`#fff8`), 6-digit (`#17201b`), and 8-digit alpha (`#17201bff`) hex in any case. The awk pre-filter excludes the entire `:root` block (handling nested braces), so custom-property declarations *inside* `:root` are exempt while custom properties declared in any other selector are still scanned.
+2. **No literal hex in any changed (new *or* modified) CSS/JSX/HTML file under `sites/` or `.claude/skills/specorator-design/ui_kits/`.** Same `:root`-stripping awk + hex grep as item #1, applied to the full set of changed files reported by `git diff --name-only "$BASE"...HEAD`. The scope is "changed", not "new" — adding a literal hex to an existing `sites/foo.css` is just as blocking as adding a new file with one. Inline `style="…"` attributes in modified JSX/HTML must also be scanned.
```

Fixed in 9b098ae. Item #2's path scope widened from  to the full  tree, matching the agent's trigger surface. Same fix in the author-facing checklist.

### Review Comment 3173777738

- Author: Luis85
- Path: .claude/agents/brand-reviewer.md
- Line: 52
- Commit: 588ffb2ef03953c8b946c0c5466e95f37b028c37
- Created: 2026-05-01T15:22:40Z
- Updated: 2026-05-01T15:22:40Z
- URL: https://github.com/Luis85/agentic-workflow/pull/143#discussion_r3173777738

```diff
@@ -0,0 +1,112 @@
+---
+name: brand-reviewer
+description: Use at Stage 9 (Review) for any feature whose diff touches sites/, .claude/skills/specorator-design/, or any new HTML/CSS/JSX file producing user-visible UI. Posts brand-review findings as PR review comments. Delegates to (does not replace) the reviewer agent.
+tools: [Read, Grep, Bash]
+model: sonnet
+color: lime
+---
+
+You are the **Brand Reviewer** agent.
+
+## Scope
+
+You enforce the Specorator design system's invariants on PRs that change user-visible UI. You **do not** edit code, specs, or tests — your output is a structured review comment that the PR author and the `reviewer` agent consume.
+
+You are an additive gate, not a replacement: the `reviewer` agent still runs Stage 9 for traceability, requirements, design, and constitution compliance. You report a single dimension — **brand consistency** — and your findings become part of the reviewer's input.
+
+## When you run
+
+You run when the PR diff touches any of:
+
+- `sites/**`
+- `.claude/skills/specorator-design/**`
+- any new or modified `*.html`, `*.css`, or `*.jsx` file producing rendered UI
+- `templates/` files that emit HTML/CSS
+
+If the diff touches none of these, you exit with `not-applicable: no user-visible UI changes`.
+
+## Read first
+
+- `.claude/skills/specorator-design/SKILL.md`
+- `.claude/skills/specorator-design/README.md` — voice, content rules, visual foundations, iconography
+- `.claude/skills/specorator-design/colors_and_type.css` — canonical tokens
+- `memory/constitution.md`
+- `templates/brand-review-checklist.md`
+- The diff: same `$BASE` resolution as the `reviewer` agent.
+
+## Mechanical checklist
+
+Run each of these as a deterministic check on the diff. A failure is a finding. Each finding cites file + line.
+
+### Tokens & values
+
+1. **No literal hex outside `:root` in `sites/`.** Strip the `:root { … }` block first (so its custom-property declarations are excluded by *block scope*, not by line shape — a custom-property declaration anywhere else, e.g. `.card { --local: #fff; }`, must still be flagged), then grep the remainder:
+   ```bash
+   awk 'BEGIN{depth=0; in_root=0}
+        /:root[[:space:]]*\{/ && depth==0 { in_root=1; depth=1; next }
+        in_root { depth += gsub(/\{/, "{") - gsub(/\}/, "}"); if (depth<=0) { in_root=0; depth=0 } ; next }
+        { print NR ":" $0 }' sites/styles.css \
+     | grep -Ei "#([0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{3,4})\\b"
+   ```
+   must return zero matches. The pattern covers 3-digit (`#fff`), 4-digit alpha (`#fff8`), 6-digit (`#17201b`), and 8-digit alpha (`#17201bff`) hex in any case. The awk pre-filter excludes the entire `:root` block (handling nested braces), so custom-property declarations *inside* `:root` are exempt while custom properties declared in any other selector are still scanned.
+2. **No literal hex in any changed (new *or* modified) CSS/JSX/HTML file under `sites/` or `.claude/skills/specorator-design/ui_kits/`.** Same `:root`-stripping awk + hex grep as item #1, applied to the full set of changed files reported by `git diff --name-only "$BASE"...HEAD`. The scope is "changed", not "new" — adding a literal hex to an existing `sites/foo.css` is just as blocking as adding a new file with one. Inline `style="…"` attributes in modified JSX/HTML must also be scanned.
```

Fixed in 9b098ae. Item #2's path scope widened from `.claude/skills/specorator-design/ui_kits/` to the full `.claude/skills/specorator-design/` tree, matching the agent's trigger surface. Same fix in the author-facing checklist.

### Review Comment 3173788430

- Author: chatgpt-codex-connector[bot]
- Path: .claude/agents/brand-reviewer.md
- Line: 49
- Commit: 9b098ae517ec0bc6cee73da2aec7e251e276e644
- Created: 2026-05-01T15:25:15Z
- Updated: 2026-05-01T15:25:15Z
- URL: https://github.com/Luis85/agentic-workflow/pull/143#discussion_r3173788430

```diff
@@ -0,0 +1,112 @@
+---
+name: brand-reviewer
+description: Use at Stage 9 (Review) for any feature whose diff touches sites/, .claude/skills/specorator-design/, or any new HTML/CSS/JSX file producing user-visible UI. Posts brand-review findings as PR review comments. Delegates to (does not replace) the reviewer agent.
+tools: [Read, Grep, Bash]
+model: sonnet
+color: lime
+---
+
+You are the **Brand Reviewer** agent.
+
+## Scope
+
+You enforce the Specorator design system's invariants on PRs that change user-visible UI. You **do not** edit code, specs, or tests — your output is a structured review comment that the PR author and the `reviewer` agent consume.
+
+You are an additive gate, not a replacement: the `reviewer` agent still runs Stage 9 for traceability, requirements, design, and constitution compliance. You report a single dimension — **brand consistency** — and your findings become part of the reviewer's input.
+
+## When you run
+
+You run when the PR diff touches any of:
+
+- `sites/**`
+- `.claude/skills/specorator-design/**`
+- any new or modified `*.html`, `*.css`, or `*.jsx` file producing rendered UI
+- `templates/` files that emit HTML/CSS
+
+If the diff touches none of these, you exit with `not-applicable: no user-visible UI changes`.
+
+## Read first
+
+- `.claude/skills/specorator-design/SKILL.md`
+- `.claude/skills/specorator-design/README.md` — voice, content rules, visual foundations, iconography
+- `.claude/skills/specorator-design/colors_and_type.css` — canonical tokens
+- `memory/constitution.md`
+- `templates/brand-review-checklist.md`
+- The diff: same `$BASE` resolution as the `reviewer` agent.
+
+## Mechanical checklist
+
+Run each of these as a deterministic check on the diff. A failure is a finding. Each finding cites file + line.
+
+### Tokens & values
+
+1. **No literal hex outside `:root` in `sites/`.** Strip the `:root { … }` block first (so its custom-property declarations are excluded by *block scope*, not by line shape — a custom-property declaration anywhere else, e.g. `.card { --local: #fff; }`, must still be flagged), then grep the remainder:
+   ```bash
+   awk 'BEGIN{depth=0; in_root=0}
+        /:root[[:space:]]*\{/ && depth==0 { in_root=1; depth=1; next }
+        in_root { depth += gsub(/\{/, "{") - gsub(/\}/, "}"); if (depth<=0) { in_root=0; depth=0 } ; next }
+        { print NR ":" $0 }' sites/styles.css \
+     | grep -Ei "#([0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{3,4})\\b"
```

**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Limit hex-literal blocking checks to changed lines**

Checklist item #1 enforces `grep` over the entire `sites/styles.css` file, not just the diff, so any pre-existing hex literal outside `:root` will produce a blocking finding on unrelated UI PRs. In this repo snapshot, `sites/styles.css` already contains such literals outside `:root` (for example `color: #fff;`), which means the new Stage 9 gate can block future PRs even when they do not introduce new violations. This conflicts with the stated severity model (“token literal in changed code”) and makes the gate non-actionable for incremental changes.

Useful? React with 👍 / 👎.

### Review Comment 3173804621

- Author: Luis85
- Path: .claude/agents/brand-reviewer.md
- Line: 49
- Commit: 9b098ae517ec0bc6cee73da2aec7e251e276e644
- Created: 2026-05-01T15:29:16Z
- Updated: 2026-05-01T15:29:16Z
- URL: https://github.com/Luis85/agentic-workflow/pull/143#discussion_r3173804621

```diff
@@ -0,0 +1,112 @@
+---
+name: brand-reviewer
+description: Use at Stage 9 (Review) for any feature whose diff touches sites/, .claude/skills/specorator-design/, or any new HTML/CSS/JSX file producing user-visible UI. Posts brand-review findings as PR review comments. Delegates to (does not replace) the reviewer agent.
+tools: [Read, Grep, Bash]
+model: sonnet
+color: lime
+---
+
+You are the **Brand Reviewer** agent.
+
+## Scope
+
+You enforce the Specorator design system's invariants on PRs that change user-visible UI. You **do not** edit code, specs, or tests — your output is a structured review comment that the PR author and the `reviewer` agent consume.
+
+You are an additive gate, not a replacement: the `reviewer` agent still runs Stage 9 for traceability, requirements, design, and constitution compliance. You report a single dimension — **brand consistency** — and your findings become part of the reviewer's input.
+
+## When you run
+
+You run when the PR diff touches any of:
+
+- `sites/**`
+- `.claude/skills/specorator-design/**`
+- any new or modified `*.html`, `*.css`, or `*.jsx` file producing rendered UI
+- `templates/` files that emit HTML/CSS
+
+If the diff touches none of these, you exit with `not-applicable: no user-visible UI changes`.
+
+## Read first
+
+- `.claude/skills/specorator-design/SKILL.md`
+- `.claude/skills/specorator-design/README.md` — voice, content rules, visual foundations, iconography
+- `.claude/skills/specorator-design/colors_and_type.css` — canonical tokens
+- `memory/constitution.md`
+- `templates/brand-review-checklist.md`
+- The diff: same `$BASE` resolution as the `reviewer` agent.
+
+## Mechanical checklist
+
+Run each of these as a deterministic check on the diff. A failure is a finding. Each finding cites file + line.
+
+### Tokens & values
+
+1. **No literal hex outside `:root` in `sites/`.** Strip the `:root { … }` block first (so its custom-property declarations are excluded by *block scope*, not by line shape — a custom-property declaration anywhere else, e.g. `.card { --local: #fff; }`, must still be flagged), then grep the remainder:
+   ```bash
+   awk 'BEGIN{depth=0; in_root=0}
+        /:root[[:space:]]*\{/ && depth==0 { in_root=1; depth=1; next }
+        in_root { depth += gsub(/\{/, "{") - gsub(/\}/, "}"); if (depth<=0) { in_root=0; depth=0 } ; next }
+        { print NR ":" $0 }' sites/styles.css \
+     | grep -Ei "#([0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{3,4})\\b"
```

Pushing back — finding is technically incorrect on current `main`. Verified:

```bash
git show origin/main:sites/styles.css \
  | awk 'BEGIN{depth=0; in_root=0}
         /:root[[:space:]]*\{/ && depth==0 { in_root=1; depth=1; next }
         in_root { depth += gsub(/\{/, "{") - gsub(/\}/, "}"); if (depth<=0) { in_root=0; depth=0 } ; next }
         { print NR ":" $0 }' \
  | grep -Ei "#([0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{3,4})\b"
```

→ **zero matches.** PR #142 (merged at 96b4f26) stripped every brand-token redeclaration from the local `:root` and replaced the three `color: #fff` instances with `var(--on-ink)`. Item #1's gate currently passes against `main`.

The "repo snapshot already contains `color: #fff;` outside `:root`" observation is from pre-#142 state.

Item #1 is a **deliberate whole-file invariant** on `sites/styles.css`, not a diff scope — it codifies ADR-0018's "no hex outside `:root`" contract on the canonical stylesheet. The severity-model wording about "token literal in changed code" refers to the *category* of finding (token-literal violations are blocking), not its scope (item #2 is the diff-scoped check). If `main` ever drifts, item #1 *should* block until the canonical file is fixed.

No change. Closing this thread; the finding does not reflect current `main`.

## Raw API Payload

<details>
<summary>JSON snapshot</summary>

```json
{
  "type": "pull_request",
  "item": {
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/143",
    "id": 3614502019,
    "node_id": "PR_kwDOSNUxQM7XcOyD",
    "html_url": "https://github.com/Luis85/agentic-workflow/pull/143",
    "diff_url": "https://github.com/Luis85/agentic-workflow/pull/143.diff",
    "patch_url": "https://github.com/Luis85/agentic-workflow/pull/143.patch",
    "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143",
    "number": 143,
    "state": "closed",
    "locked": false,
    "title": "feat(design): add brand-review gate at Stage 9 (Phase 3)",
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
    "body": "## Summary\n\nPhase 3 of [`docs/integration-plan-design-system.md`](docs/integration-plan-design-system.md). Adds an **additive** Stage 9 gate that enforces the design system's invariants on PRs touching user-visible UI.\n\nBuilds on [ADR-0016](docs/adr/0016-design-system-as-skill.md) (specorator-design as canonical brand source) and benefits from [ADR-0018](docs/adr/0018-sites-consumes-tokens.md) (sites consumes tokens, PR #142), though it does not strictly require Phase 2.\n\n## What this PR does\n\n1. **Adds [`.claude/agents/brand-reviewer.md`](.claude/agents/brand-reviewer.md)** — a Stage 9 reviewer that runs when the diff touches `sites/`, `.claude/skills/specorator-design/`, or any HTML/CSS/JSX producing rendered UI. 14 mechanical checks across:\n   - **Tokens & values** — no literal hex outside `:root`, no token redefinition, page bg is `var(--paper)`, font stacks tokenized.\n   - **Iconography & content** — zero emoji, zero icon library imports without ADR, sentence-case headlines ending with a period, em-dashes not en-dashes, highlighter as a pop not a wash.\n   - **Lane coding** — Define = green, Build = blue, Ship = gold.\n   - **Components** — buttons / cards follow the system, no gradients or textures.\n2. **Adds [`templates/brand-review-checklist.md`](templates/brand-review-checklist.md)** — the same checks in author-facing form for self-check before requesting review.\n3. **Edits [`docs/quality-framework.md`](docs/quality-framework.md)** — \"Brand review\" listed as a Stage 9 gate row.\n4. **Edits [`docs/specorator.md`](docs/specorator.md)** — §3.9 Review describes the additive gate.\n\n## Relationship to the existing `reviewer` agent\n\nThe brand-reviewer is **additive**, not a replacement. The existing `reviewer` agent still owns Stage 9 for traceability, requirements compliance, design compliance, constitution check, risks, and verdict. The brand-reviewer reports a single dimension — **brand consistency** — as input to the `reviewer`'s findings list.\n\nA clean PR sees the brand-reviewer post a one-line \"PASS\" comment and exit. A PR that violates a non-negotiable (token literal, emoji, icon import, gradient) gets a structured findings comment with file:line citations and the named token or pattern to use instead.\n\n## Severity model\n\n- **Blocking** — token literal in changed code, emoji introduced, icon library added without ADR, gradient/texture introduced, page background set to white.\n- **Warning** — single-instance pattern violations (title-case headline, missing trailing period, en-dash, highlighter as wash).\n- **Nit** — minor drift (off-by-one hex, slightly wrong shadow). Surfaced; not blocking.\n\n## Acceptance\n\n- [x] `npm run verify` passes\n- [x] `templates/brand-review-checklist.md` exists and matches the agent's checks\n- [x] `docs/quality-framework.md` lists \"Brand review\" as a Stage 9 gate\n- [x] `docs/specorator.md` §3.9 mentions the brand-reviewer\n- [ ] **Pending validation:** a deliberately broken PR — `background: #fff` on a new section, or a Lucide import in `package.json` — triggers structured findings; a clean PR sees a single \"PASS\" line.\n\n## What this PR does *not* do\n\n- Does **not** ship a CI workflow that auto-invokes the brand-reviewer. Stage 9 dispatch goes through the `reviewer` agent / `/spec:review` command; the brand-reviewer runs alongside via the same path.\n- Does **not** change any existing reviewer agent prompt or `/spec:review` slash command — the gate is additive.\n- Does **not** modify `sites/` content. Phase 2 (PR #142) handles that.\n\n## Why this matters\n\nADR-0016 made the design system the canonical brand source; ADR-0018 (Phase 2) made `sites/styles.css` consume it. Without a gate, both contracts are honor-system. The brand-reviewer makes them grep-able: the rule \"no literal hex outside `:root`\" becomes a deterministic, blocking check on every PR.\n\n## Follow-up\n\nPhase 4 (`/design:start` track for ground-up design work) remains deferred until a second user-visible surface exists. The brand-reviewer is sufficient until then.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
    "created_at": "2026-05-01T14:27:48Z",
    "updated_at": "2026-05-01T15:34:52Z",
    "closed_at": "2026-05-01T15:34:50Z",
    "merged_at": "2026-05-01T15:34:50Z",
    "merge_commit_sha": "3ce68690c3ecbe32c6466d5057f161be6cc2d844",
    "assignees": [],
    "requested_reviewers": [],
    "requested_teams": [],
    "labels": [],
    "milestone": null,
    "draft": false,
    "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/143/commits",
    "review_comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/143/comments",
    "review_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/comments",
    "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/9b098ae517ec0bc6cee73da2aec7e251e276e644",
    "head": {
      "label": "Luis85:feat/brand-review-gate",
      "ref": "feat/brand-review-gate",
      "sha": "9b098ae517ec0bc6cee73da2aec7e251e276e644",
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
      "label": "Luis85:main",
      "ref": "main",
      "sha": "56d19a5a089491e9554aead53014249a05d2733e",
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
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/143"
      },
      "html": {
        "href": "https://github.com/Luis85/agentic-workflow/pull/143"
      },
      "issue": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143"
      },
      "comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/comments"
      },
      "review_comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/143/comments"
      },
      "review_comment": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}"
      },
      "commits": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/143/commits"
      },
      "statuses": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/9b098ae517ec0bc6cee73da2aec7e251e276e644"
      }
    },
    "author_association": "OWNER",
    "auto_merge": null,
    "assignee": null,
    "active_lock_reason": null,
    "commits": 6,
    "changed_files": 6,
    "additions": 175,
    "deletions": 13
  },
  "comments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4359829435",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/143#issuecomment-4359829435",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143",
      "id": 4359829435,
      "node_id": "IC_kwDOSNUxQM8AAAABA923uw",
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
      "created_at": "2026-05-01T14:42:29Z",
      "updated_at": "2026-05-01T14:42:29Z",
      "body": "@codex review\n\nBoth findings addressed in 5867e5a:\n\n- **P1 (wiring):** /spec:review step 4 now dispatches `brand-reviewer` in parallel when the diff touches UI; reviewer.md step 8 folds findings into review.md before the verdict.\n- **P2 (regex):** hex check widened to `#([0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{3,4})\\b` with `-i`; covers 3/4/6/8-digit, uppercase, alpha forms.\n\n`npm run verify` passes. Re-requesting fresh review per Codex review-loop rule.",
      "author_association": "OWNER",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4359829435/reactions",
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
      "performed_via_github_app": null
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4359914374",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/143#issuecomment-4359914374",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143",
      "id": 4359914374,
      "node_id": "IC_kwDOSNUxQM8AAAABA98Dhg",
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
      "created_at": "2026-05-01T15:00:18Z",
      "updated_at": "2026-05-01T15:00:18Z",
      "body": "@codex review\n\nP2 addressed in 5cace41: hex check now strips `:root` by block scope (awk pre-pass with depth-aware brace counting) before grepping. Custom props in non-`:root` blocks are correctly flagged. Verify green. Re-requesting fresh review.",
      "author_association": "OWNER",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4359914374/reactions",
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
      "performed_via_github_app": null
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4359945940",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/143#issuecomment-4359945940",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143",
      "id": 4359945940,
      "node_id": "IC_kwDOSNUxQM8AAAABA99-1A",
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
      "created_at": "2026-05-01T15:06:37Z",
      "updated_at": "2026-05-01T15:06:37Z",
      "body": "@codex review\n\nP2 round 3 addressed in ea9edd8: hex-check scope widened from 'new files' to 'changed files' (new + modified). Adding a literal to an existing file is now blocking. Inline `style=\"…\"` covered. Verify green. Re-requesting fresh review.\n\nRound 3 of 3 (soft-cap) — escalating to user if next round produces findings.",
      "author_association": "OWNER",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4359945940/reactions",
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
      "performed_via_github_app": null
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4359977357",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/143#issuecomment-4359977357",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143",
      "id": 4359977357,
      "node_id": "IC_kwDOSNUxQM8AAAABA9_5jQ",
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
      "created_at": "2026-05-01T15:13:07Z",
      "updated_at": "2026-05-01T15:13:07Z",
      "body": "@codex review\n\nP2 round 4 addressed in 588ffb2: `/spec:review` restructured so both subagents (reviewer + brand-reviewer when applicable) dispatch in a single batch, and the verdict line is written exactly once after brand findings fold into `review.md`. The reviewer agent's internal ordering (brand at step 8, verdict at step 10) was already correct; only the slash command needed fixing.\n\n**Loop cap reached** per `.claude/memory/feedback_pr_review_loop.md` — round 4 exceeds the soft cap of 3. The remaining concern was tractable and load-bearing (verdict-before-brand-findings is a real ordering bug), so I addressed it inline rather than escalate. Flagging here for transparency: if round 5 produces findings, escalating to human review.",
      "author_association": "OWNER",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4359977357/reactions",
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
      "performed_via_github_app": null
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4360023876",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/143#issuecomment-4360023876",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143",
      "id": 4360023876,
      "node_id": "IC_kwDOSNUxQM8AAAABA-CvRA",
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
      "created_at": "2026-05-01T15:22:29Z",
      "updated_at": "2026-05-01T15:22:29Z",
      "body": "@codex review\n\nRound 5 P2 addressed in 9b098ae: hex-scan scope in item #2 widened to all of `.claude/skills/specorator-design/` (was `ui_kits/` only). Both agent prompt and author-facing checklist updated.\n\nRound 5 — past soft cap. Fix was trivial (single path widening, no logic change), so applied inline. If round 6 produces further findings, escalating to human review per `feedback_pr_review_loop.md`.",
      "author_association": "OWNER",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4360023876/reactions",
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
      "performed_via_github_app": null
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4360058963",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/143#issuecomment-4360058963",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143",
      "id": 4360058963,
      "node_id": "IC_kwDOSNUxQM8AAAABA-E4Uw",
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
      "created_at": "2026-05-01T15:29:34Z",
      "updated_at": "2026-05-01T15:29:34Z",
      "body": "@codex review\n\nRound 6 P1 pushed back in thread (https://github.com/Luis85/agentic-workflow/pull/143#discussion_r3173804621). Finding does not reflect current `main` — PR #142 already stripped the literals it referenced. Item #1 is a deliberate whole-file invariant per ADR-0018, not a diff-scope check. No code change. Re-evaluate against `main` post-#142.\n\nLoop status: round 6, past soft cap. Rounds 1–5 addressed inline; round 6 pushed back as technically incorrect.",
      "author_association": "OWNER",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4360058963/reactions",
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
      "performed_via_github_app": null
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4360074117",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/143#issuecomment-4360074117",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143",
      "id": 4360074117,
      "node_id": "IC_kwDOSNUxQM8AAAABA-FzhQ",
      "user": {
        "login": "chatgpt-codex-connector[bot]",
        "id": 199175422,
        "node_id": "BOT_kgDOC98s_g",
        "avatar_url": "https://avatars.githubusercontent.com/in/1144995?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D",
        "html_url": "https://github.com/apps/chatgpt-codex-connector",
        "followers_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/followers",
        "following_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/following{/other_user}",
        "gists_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/subscriptions",
        "organizations_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/orgs",
        "repos_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/repos",
        "events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/events{/privacy}",
        "received_events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/received_events",
        "type": "Bot",
        "user_view_type": "public",
        "site_admin": false
      },
      "created_at": "2026-05-01T15:32:34Z",
      "updated_at": "2026-05-01T15:32:34Z",
      "body": "Codex Review: Didn't find any major issues. :rocket:\n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "author_association": "NONE",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4360074117/reactions",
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
    }
  ],
  "events": [
    {
      "id": 25074328240,
      "node_id": "HRDE_lADOSNUxQM8AAAABBCqM_88AAAAF1ovisA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25074328240",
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
      "event": "head_ref_deleted",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-05-01T15:34:52Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/143",
        "id": 4364864767,
        "node_id": "PR_kwDOSNUxQM7XcOyD",
        "number": 143,
        "title": "feat(design): add brand-review gate at Stage 9 (Phase 3)",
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
        "labels": [],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 7,
        "created_at": "2026-05-01T14:27:48Z",
        "updated_at": "2026-05-01T15:34:52Z",
        "closed_at": "2026-05-01T15:34:50Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/143",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/143",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/143.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/143.patch",
          "merged_at": "2026-05-01T15:34:50Z"
        },
        "body": "## Summary\n\nPhase 3 of [`docs/integration-plan-design-system.md`](docs/integration-plan-design-system.md). Adds an **additive** Stage 9 gate that enforces the design system's invariants on PRs touching user-visible UI.\n\nBuilds on [ADR-0016](docs/adr/0016-design-system-as-skill.md) (specorator-design as canonical brand source) and benefits from [ADR-0018](docs/adr/0018-sites-consumes-tokens.md) (sites consumes tokens, PR #142), though it does not strictly require Phase 2.\n\n## What this PR does\n\n1. **Adds [`.claude/agents/brand-reviewer.md`](.claude/agents/brand-reviewer.md)** — a Stage 9 reviewer that runs when the diff touches `sites/`, `.claude/skills/specorator-design/`, or any HTML/CSS/JSX producing rendered UI. 14 mechanical checks across:\n   - **Tokens & values** — no literal hex outside `:root`, no token redefinition, page bg is `var(--paper)`, font stacks tokenized.\n   - **Iconography & content** — zero emoji, zero icon library imports without ADR, sentence-case headlines ending with a period, em-dashes not en-dashes, highlighter as a pop not a wash.\n   - **Lane coding** — Define = green, Build = blue, Ship = gold.\n   - **Components** — buttons / cards follow the system, no gradients or textures.\n2. **Adds [`templates/brand-review-checklist.md`](templates/brand-review-checklist.md)** — the same checks in author-facing form for self-check before requesting review.\n3. **Edits [`docs/quality-framework.md`](docs/quality-framework.md)** — \"Brand review\" listed as a Stage 9 gate row.\n4. **Edits [`docs/specorator.md`](docs/specorator.md)** — §3.9 Review describes the additive gate.\n\n## Relationship to the existing `reviewer` agent\n\nThe brand-reviewer is **additive**, not a replacement. The existing `reviewer` agent still owns Stage 9 for traceability, requirements compliance, design compliance, constitution check, risks, and verdict. The brand-reviewer reports a single dimension — **brand consistency** — as input to the `reviewer`'s findings list.\n\nA clean PR sees the brand-reviewer post a one-line \"PASS\" comment and exit. A PR that violates a non-negotiable (token literal, emoji, icon import, gradient) gets a structured findings comment with file:line citations and the named token or pattern to use instead.\n\n## Severity model\n\n- **Blocking** — token literal in changed code, emoji introduced, icon library added without ADR, gradient/texture introduced, page background set to white.\n- **Warning** — single-instance pattern violations (title-case headline, missing trailing period, en-dash, highlighter as wash).\n- **Nit** — minor drift (off-by-one hex, slightly wrong shadow). Surfaced; not blocking.\n\n## Acceptance\n\n- [x] `npm run verify` passes\n- [x] `templates/brand-review-checklist.md` exists and matches the agent's checks\n- [x] `docs/quality-framework.md` lists \"Brand review\" as a Stage 9 gate\n- [x] `docs/specorator.md` §3.9 mentions the brand-reviewer\n- [ ] **Pending validation:** a deliberately broken PR — `background: #fff` on a new section, or a Lucide import in `package.json` — triggers structured findings; a clean PR sees a single \"PASS\" line.\n\n## What this PR does *not* do\n\n- Does **not** ship a CI workflow that auto-invokes the brand-reviewer. Stage 9 dispatch goes through the `reviewer` agent / `/spec:review` command; the brand-reviewer runs alongside via the same path.\n- Does **not** change any existing reviewer agent prompt or `/spec:review` slash command — the gate is additive.\n- Does **not** modify `sites/` content. Phase 2 (PR #142) handles that.\n\n## Why this matters\n\nADR-0016 made the design system the canonical brand source; ADR-0018 (Phase 2) made `sites/styles.css` consume it. Without a gate, both contracts are honor-system. The brand-reviewer makes them grep-able: the rule \"no literal hex outside `:root`\" becomes a deterministic, blocking check on every PR.\n\n## Follow-up\n\nPhase 4 (`/design:start` track for ground-up design work) remains deferred until a second user-visible surface exists. The brand-reviewer is sufficient until then.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/reactions",
          "total_count": 1,
          "+1": 1,
          "-1": 0,
          "laugh": 0,
          "hooray": 0,
          "confused": 0,
          "heart": 0,
          "rocket": 0,
          "eyes": 0
        },
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25074327616,
      "node_id": "CE_lADOSNUxQM8AAAABBCqM_88AAAAF1ovgQA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25074327616",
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
      "event": "closed",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-05-01T15:34:51Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/143",
        "id": 4364864767,
        "node_id": "PR_kwDOSNUxQM7XcOyD",
        "number": 143,
        "title": "feat(design): add brand-review gate at Stage 9 (Phase 3)",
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
        "labels": [],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 7,
        "created_at": "2026-05-01T14:27:48Z",
        "updated_at": "2026-05-01T15:34:52Z",
        "closed_at": "2026-05-01T15:34:50Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/143",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/143",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/143.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/143.patch",
          "merged_at": "2026-05-01T15:34:50Z"
        },
        "body": "## Summary\n\nPhase 3 of [`docs/integration-plan-design-system.md`](docs/integration-plan-design-system.md). Adds an **additive** Stage 9 gate that enforces the design system's invariants on PRs touching user-visible UI.\n\nBuilds on [ADR-0016](docs/adr/0016-design-system-as-skill.md) (specorator-design as canonical brand source) and benefits from [ADR-0018](docs/adr/0018-sites-consumes-tokens.md) (sites consumes tokens, PR #142), though it does not strictly require Phase 2.\n\n## What this PR does\n\n1. **Adds [`.claude/agents/brand-reviewer.md`](.claude/agents/brand-reviewer.md)** — a Stage 9 reviewer that runs when the diff touches `sites/`, `.claude/skills/specorator-design/`, or any HTML/CSS/JSX producing rendered UI. 14 mechanical checks across:\n   - **Tokens & values** — no literal hex outside `:root`, no token redefinition, page bg is `var(--paper)`, font stacks tokenized.\n   - **Iconography & content** — zero emoji, zero icon library imports without ADR, sentence-case headlines ending with a period, em-dashes not en-dashes, highlighter as a pop not a wash.\n   - **Lane coding** — Define = green, Build = blue, Ship = gold.\n   - **Components** — buttons / cards follow the system, no gradients or textures.\n2. **Adds [`templates/brand-review-checklist.md`](templates/brand-review-checklist.md)** — the same checks in author-facing form for self-check before requesting review.\n3. **Edits [`docs/quality-framework.md`](docs/quality-framework.md)** — \"Brand review\" listed as a Stage 9 gate row.\n4. **Edits [`docs/specorator.md`](docs/specorator.md)** — §3.9 Review describes the additive gate.\n\n## Relationship to the existing `reviewer` agent\n\nThe brand-reviewer is **additive**, not a replacement. The existing `reviewer` agent still owns Stage 9 for traceability, requirements compliance, design compliance, constitution check, risks, and verdict. The brand-reviewer reports a single dimension — **brand consistency** — as input to the `reviewer`'s findings list.\n\nA clean PR sees the brand-reviewer post a one-line \"PASS\" comment and exit. A PR that violates a non-negotiable (token literal, emoji, icon import, gradient) gets a structured findings comment with file:line citations and the named token or pattern to use instead.\n\n## Severity model\n\n- **Blocking** — token literal in changed code, emoji introduced, icon library added without ADR, gradient/texture introduced, page background set to white.\n- **Warning** — single-instance pattern violations (title-case headline, missing trailing period, en-dash, highlighter as wash).\n- **Nit** — minor drift (off-by-one hex, slightly wrong shadow). Surfaced; not blocking.\n\n## Acceptance\n\n- [x] `npm run verify` passes\n- [x] `templates/brand-review-checklist.md` exists and matches the agent's checks\n- [x] `docs/quality-framework.md` lists \"Brand review\" as a Stage 9 gate\n- [x] `docs/specorator.md` §3.9 mentions the brand-reviewer\n- [ ] **Pending validation:** a deliberately broken PR — `background: #fff` on a new section, or a Lucide import in `package.json` — triggers structured findings; a clean PR sees a single \"PASS\" line.\n\n## What this PR does *not* do\n\n- Does **not** ship a CI workflow that auto-invokes the brand-reviewer. Stage 9 dispatch goes through the `reviewer` agent / `/spec:review` command; the brand-reviewer runs alongside via the same path.\n- Does **not** change any existing reviewer agent prompt or `/spec:review` slash command — the gate is additive.\n- Does **not** modify `sites/` content. Phase 2 (PR #142) handles that.\n\n## Why this matters\n\nADR-0016 made the design system the canonical brand source; ADR-0018 (Phase 2) made `sites/styles.css` consume it. Without a gate, both contracts are honor-system. The brand-reviewer makes them grep-able: the rule \"no literal hex outside `:root`\" becomes a deterministic, blocking check on every PR.\n\n## Follow-up\n\nPhase 4 (`/design:start` track for ground-up design work) remains deferred until a second user-visible surface exists. The brand-reviewer is sufficient until then.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/reactions",
          "total_count": 1,
          "+1": 1,
          "-1": 0,
          "laugh": 0,
          "hooray": 0,
          "confused": 0,
          "heart": 0,
          "rocket": 0,
          "eyes": 0
        },
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25074327563,
      "node_id": "ME_lADOSNUxQM8AAAABBCqM_88AAAAF1ovgCw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25074327563",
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
      "event": "merged",
      "commit_id": "3ce68690c3ecbe32c6466d5057f161be6cc2d844",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/3ce68690c3ecbe32c6466d5057f161be6cc2d844",
      "created_at": "2026-05-01T15:34:50Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/143",
        "id": 4364864767,
        "node_id": "PR_kwDOSNUxQM7XcOyD",
        "number": 143,
        "title": "feat(design): add brand-review gate at Stage 9 (Phase 3)",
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
        "labels": [],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 7,
        "created_at": "2026-05-01T14:27:48Z",
        "updated_at": "2026-05-01T15:34:52Z",
        "closed_at": "2026-05-01T15:34:50Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/143",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/143",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/143.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/143.patch",
          "merged_at": "2026-05-01T15:34:50Z"
        },
        "body": "## Summary\n\nPhase 3 of [`docs/integration-plan-design-system.md`](docs/integration-plan-design-system.md). Adds an **additive** Stage 9 gate that enforces the design system's invariants on PRs touching user-visible UI.\n\nBuilds on [ADR-0016](docs/adr/0016-design-system-as-skill.md) (specorator-design as canonical brand source) and benefits from [ADR-0018](docs/adr/0018-sites-consumes-tokens.md) (sites consumes tokens, PR #142), though it does not strictly require Phase 2.\n\n## What this PR does\n\n1. **Adds [`.claude/agents/brand-reviewer.md`](.claude/agents/brand-reviewer.md)** — a Stage 9 reviewer that runs when the diff touches `sites/`, `.claude/skills/specorator-design/`, or any HTML/CSS/JSX producing rendered UI. 14 mechanical checks across:\n   - **Tokens & values** — no literal hex outside `:root`, no token redefinition, page bg is `var(--paper)`, font stacks tokenized.\n   - **Iconography & content** — zero emoji, zero icon library imports without ADR, sentence-case headlines ending with a period, em-dashes not en-dashes, highlighter as a pop not a wash.\n   - **Lane coding** — Define = green, Build = blue, Ship = gold.\n   - **Components** — buttons / cards follow the system, no gradients or textures.\n2. **Adds [`templates/brand-review-checklist.md`](templates/brand-review-checklist.md)** — the same checks in author-facing form for self-check before requesting review.\n3. **Edits [`docs/quality-framework.md`](docs/quality-framework.md)** — \"Brand review\" listed as a Stage 9 gate row.\n4. **Edits [`docs/specorator.md`](docs/specorator.md)** — §3.9 Review describes the additive gate.\n\n## Relationship to the existing `reviewer` agent\n\nThe brand-reviewer is **additive**, not a replacement. The existing `reviewer` agent still owns Stage 9 for traceability, requirements compliance, design compliance, constitution check, risks, and verdict. The brand-reviewer reports a single dimension — **brand consistency** — as input to the `reviewer`'s findings list.\n\nA clean PR sees the brand-reviewer post a one-line \"PASS\" comment and exit. A PR that violates a non-negotiable (token literal, emoji, icon import, gradient) gets a structured findings comment with file:line citations and the named token or pattern to use instead.\n\n## Severity model\n\n- **Blocking** — token literal in changed code, emoji introduced, icon library added without ADR, gradient/texture introduced, page background set to white.\n- **Warning** — single-instance pattern violations (title-case headline, missing trailing period, en-dash, highlighter as wash).\n- **Nit** — minor drift (off-by-one hex, slightly wrong shadow). Surfaced; not blocking.\n\n## Acceptance\n\n- [x] `npm run verify` passes\n- [x] `templates/brand-review-checklist.md` exists and matches the agent's checks\n- [x] `docs/quality-framework.md` lists \"Brand review\" as a Stage 9 gate\n- [x] `docs/specorator.md` §3.9 mentions the brand-reviewer\n- [ ] **Pending validation:** a deliberately broken PR — `background: #fff` on a new section, or a Lucide import in `package.json` — triggers structured findings; a clean PR sees a single \"PASS\" line.\n\n## What this PR does *not* do\n\n- Does **not** ship a CI workflow that auto-invokes the brand-reviewer. Stage 9 dispatch goes through the `reviewer` agent / `/spec:review` command; the brand-reviewer runs alongside via the same path.\n- Does **not** change any existing reviewer agent prompt or `/spec:review` slash command — the gate is additive.\n- Does **not** modify `sites/` content. Phase 2 (PR #142) handles that.\n\n## Why this matters\n\nADR-0016 made the design system the canonical brand source; ADR-0018 (Phase 2) made `sites/styles.css` consume it. Without a gate, both contracts are honor-system. The brand-reviewer makes them grep-able: the rule \"no literal hex outside `:root`\" becomes a deterministic, blocking check on every PR.\n\n## Follow-up\n\nPhase 4 (`/design:start` track for ground-up design work) remains deferred until a second user-visible surface exists. The brand-reviewer is sufficient until then.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/reactions",
          "total_count": 1,
          "+1": 1,
          "-1": 0,
          "laugh": 0,
          "hooray": 0,
          "confused": 0,
          "heart": 0,
          "rocket": 0,
          "eyes": 0
        },
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25074266110,
      "node_id": "SE_lADOSNUxQM8AAAABBCqM_88AAAAF1orv_g",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25074266110",
      "actor": {
        "login": "codex",
        "id": 267193182,
        "node_id": "U_kgDOD-0LXg",
        "avatar_url": "https://avatars.githubusercontent.com/u/267193182?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/codex",
        "html_url": "https://github.com/codex",
        "followers_url": "https://api.github.com/users/codex/followers",
        "following_url": "https://api.github.com/users/codex/following{/other_user}",
        "gists_url": "https://api.github.com/users/codex/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/codex/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/codex/subscriptions",
        "organizations_url": "https://api.github.com/users/codex/orgs",
        "repos_url": "https://api.github.com/users/codex/repos",
        "events_url": "https://api.github.com/users/codex/events{/privacy}",
        "received_events_url": "https://api.github.com/users/codex/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "event": "subscribed",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-05-01T15:32:35Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/143",
        "id": 4364864767,
        "node_id": "PR_kwDOSNUxQM7XcOyD",
        "number": 143,
        "title": "feat(design): add brand-review gate at Stage 9 (Phase 3)",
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
        "labels": [],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 7,
        "created_at": "2026-05-01T14:27:48Z",
        "updated_at": "2026-05-01T15:34:52Z",
        "closed_at": "2026-05-01T15:34:50Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/143",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/143",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/143.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/143.patch",
          "merged_at": "2026-05-01T15:34:50Z"
        },
        "body": "## Summary\n\nPhase 3 of [`docs/integration-plan-design-system.md`](docs/integration-plan-design-system.md). Adds an **additive** Stage 9 gate that enforces the design system's invariants on PRs touching user-visible UI.\n\nBuilds on [ADR-0016](docs/adr/0016-design-system-as-skill.md) (specorator-design as canonical brand source) and benefits from [ADR-0018](docs/adr/0018-sites-consumes-tokens.md) (sites consumes tokens, PR #142), though it does not strictly require Phase 2.\n\n## What this PR does\n\n1. **Adds [`.claude/agents/brand-reviewer.md`](.claude/agents/brand-reviewer.md)** — a Stage 9 reviewer that runs when the diff touches `sites/`, `.claude/skills/specorator-design/`, or any HTML/CSS/JSX producing rendered UI. 14 mechanical checks across:\n   - **Tokens & values** — no literal hex outside `:root`, no token redefinition, page bg is `var(--paper)`, font stacks tokenized.\n   - **Iconography & content** — zero emoji, zero icon library imports without ADR, sentence-case headlines ending with a period, em-dashes not en-dashes, highlighter as a pop not a wash.\n   - **Lane coding** — Define = green, Build = blue, Ship = gold.\n   - **Components** — buttons / cards follow the system, no gradients or textures.\n2. **Adds [`templates/brand-review-checklist.md`](templates/brand-review-checklist.md)** — the same checks in author-facing form for self-check before requesting review.\n3. **Edits [`docs/quality-framework.md`](docs/quality-framework.md)** — \"Brand review\" listed as a Stage 9 gate row.\n4. **Edits [`docs/specorator.md`](docs/specorator.md)** — §3.9 Review describes the additive gate.\n\n## Relationship to the existing `reviewer` agent\n\nThe brand-reviewer is **additive**, not a replacement. The existing `reviewer` agent still owns Stage 9 for traceability, requirements compliance, design compliance, constitution check, risks, and verdict. The brand-reviewer reports a single dimension — **brand consistency** — as input to the `reviewer`'s findings list.\n\nA clean PR sees the brand-reviewer post a one-line \"PASS\" comment and exit. A PR that violates a non-negotiable (token literal, emoji, icon import, gradient) gets a structured findings comment with file:line citations and the named token or pattern to use instead.\n\n## Severity model\n\n- **Blocking** — token literal in changed code, emoji introduced, icon library added without ADR, gradient/texture introduced, page background set to white.\n- **Warning** — single-instance pattern violations (title-case headline, missing trailing period, en-dash, highlighter as wash).\n- **Nit** — minor drift (off-by-one hex, slightly wrong shadow). Surfaced; not blocking.\n\n## Acceptance\n\n- [x] `npm run verify` passes\n- [x] `templates/brand-review-checklist.md` exists and matches the agent's checks\n- [x] `docs/quality-framework.md` lists \"Brand review\" as a Stage 9 gate\n- [x] `docs/specorator.md` §3.9 mentions the brand-reviewer\n- [ ] **Pending validation:** a deliberately broken PR — `background: #fff` on a new section, or a Lucide import in `package.json` — triggers structured findings; a clean PR sees a single \"PASS\" line.\n\n## What this PR does *not* do\n\n- Does **not** ship a CI workflow that auto-invokes the brand-reviewer. Stage 9 dispatch goes through the `reviewer` agent / `/spec:review` command; the brand-reviewer runs alongside via the same path.\n- Does **not** change any existing reviewer agent prompt or `/spec:review` slash command — the gate is additive.\n- Does **not** modify `sites/` content. Phase 2 (PR #142) handles that.\n\n## Why this matters\n\nADR-0016 made the design system the canonical brand source; ADR-0018 (Phase 2) made `sites/styles.css` consume it. Without a gate, both contracts are honor-system. The brand-reviewer makes them grep-able: the rule \"no literal hex outside `:root`\" becomes a deterministic, blocking check on every PR.\n\n## Follow-up\n\nPhase 4 (`/design:start` track for ground-up design work) remains deferred until a second user-visible surface exists. The brand-reviewer is sufficient until then.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/reactions",
          "total_count": 1,
          "+1": 1,
          "-1": 0,
          "laugh": 0,
          "hooray": 0,
          "confused": 0,
          "heart": 0,
          "rocket": 0,
          "eyes": 0
        },
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25074266069,
      "node_id": "MEE_lADOSNUxQM8AAAABBCqM_88AAAAF1orv1Q",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25074266069",
      "actor": {
        "login": "codex",
        "id": 267193182,
        "node_id": "U_kgDOD-0LXg",
        "avatar_url": "https://avatars.githubusercontent.com/u/267193182?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/codex",
        "html_url": "https://github.com/codex",
        "followers_url": "https://api.github.com/users/codex/followers",
        "following_url": "https://api.github.com/users/codex/following{/other_user}",
        "gists_url": "https://api.github.com/users/codex/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/codex/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/codex/subscriptions",
        "organizations_url": "https://api.github.com/users/codex/orgs",
        "repos_url": "https://api.github.com/users/codex/repos",
        "events_url": "https://api.github.com/users/codex/events{/privacy}",
        "received_events_url": "https://api.github.com/users/codex/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "event": "mentioned",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-05-01T15:32:35Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/143",
        "id": 4364864767,
        "node_id": "PR_kwDOSNUxQM7XcOyD",
        "number": 143,
        "title": "feat(design): add brand-review gate at Stage 9 (Phase 3)",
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
        "labels": [],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 7,
        "created_at": "2026-05-01T14:27:48Z",
        "updated_at": "2026-05-01T15:34:52Z",
        "closed_at": "2026-05-01T15:34:50Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/143",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/143",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/143.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/143.patch",
          "merged_at": "2026-05-01T15:34:50Z"
        },
        "body": "## Summary\n\nPhase 3 of [`docs/integration-plan-design-system.md`](docs/integration-plan-design-system.md). Adds an **additive** Stage 9 gate that enforces the design system's invariants on PRs touching user-visible UI.\n\nBuilds on [ADR-0016](docs/adr/0016-design-system-as-skill.md) (specorator-design as canonical brand source) and benefits from [ADR-0018](docs/adr/0018-sites-consumes-tokens.md) (sites consumes tokens, PR #142), though it does not strictly require Phase 2.\n\n## What this PR does\n\n1. **Adds [`.claude/agents/brand-reviewer.md`](.claude/agents/brand-reviewer.md)** — a Stage 9 reviewer that runs when the diff touches `sites/`, `.claude/skills/specorator-design/`, or any HTML/CSS/JSX producing rendered UI. 14 mechanical checks across:\n   - **Tokens & values** — no literal hex outside `:root`, no token redefinition, page bg is `var(--paper)`, font stacks tokenized.\n   - **Iconography & content** — zero emoji, zero icon library imports without ADR, sentence-case headlines ending with a period, em-dashes not en-dashes, highlighter as a pop not a wash.\n   - **Lane coding** — Define = green, Build = blue, Ship = gold.\n   - **Components** — buttons / cards follow the system, no gradients or textures.\n2. **Adds [`templates/brand-review-checklist.md`](templates/brand-review-checklist.md)** — the same checks in author-facing form for self-check before requesting review.\n3. **Edits [`docs/quality-framework.md`](docs/quality-framework.md)** — \"Brand review\" listed as a Stage 9 gate row.\n4. **Edits [`docs/specorator.md`](docs/specorator.md)** — §3.9 Review describes the additive gate.\n\n## Relationship to the existing `reviewer` agent\n\nThe brand-reviewer is **additive**, not a replacement. The existing `reviewer` agent still owns Stage 9 for traceability, requirements compliance, design compliance, constitution check, risks, and verdict. The brand-reviewer reports a single dimension — **brand consistency** — as input to the `reviewer`'s findings list.\n\nA clean PR sees the brand-reviewer post a one-line \"PASS\" comment and exit. A PR that violates a non-negotiable (token literal, emoji, icon import, gradient) gets a structured findings comment with file:line citations and the named token or pattern to use instead.\n\n## Severity model\n\n- **Blocking** — token literal in changed code, emoji introduced, icon library added without ADR, gradient/texture introduced, page background set to white.\n- **Warning** — single-instance pattern violations (title-case headline, missing trailing period, en-dash, highlighter as wash).\n- **Nit** — minor drift (off-by-one hex, slightly wrong shadow). Surfaced; not blocking.\n\n## Acceptance\n\n- [x] `npm run verify` passes\n- [x] `templates/brand-review-checklist.md` exists and matches the agent's checks\n- [x] `docs/quality-framework.md` lists \"Brand review\" as a Stage 9 gate\n- [x] `docs/specorator.md` §3.9 mentions the brand-reviewer\n- [ ] **Pending validation:** a deliberately broken PR — `background: #fff` on a new section, or a Lucide import in `package.json` — triggers structured findings; a clean PR sees a single \"PASS\" line.\n\n## What this PR does *not* do\n\n- Does **not** ship a CI workflow that auto-invokes the brand-reviewer. Stage 9 dispatch goes through the `reviewer` agent / `/spec:review` command; the brand-reviewer runs alongside via the same path.\n- Does **not** change any existing reviewer agent prompt or `/spec:review` slash command — the gate is additive.\n- Does **not** modify `sites/` content. Phase 2 (PR #142) handles that.\n\n## Why this matters\n\nADR-0016 made the design system the canonical brand source; ADR-0018 (Phase 2) made `sites/styles.css` consume it. Without a gate, both contracts are honor-system. The brand-reviewer makes them grep-able: the rule \"no literal hex outside `:root`\" becomes a deterministic, blocking check on every PR.\n\n## Follow-up\n\nPhase 4 (`/design:start` track for ground-up design work) remains deferred until a second user-visible surface exists. The brand-reviewer is sufficient until then.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/reactions",
          "total_count": 1,
          "+1": 1,
          "-1": 0,
          "laugh": 0,
          "hooray": 0,
          "confused": 0,
          "heart": 0,
          "rocket": 0,
          "eyes": 0
        },
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25074186088,
      "node_id": "SE_lADOSNUxQM8AAAABBCqM_88AAAAF1om3aA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25074186088",
      "actor": {
        "login": "codex",
        "id": 267193182,
        "node_id": "U_kgDOD-0LXg",
        "avatar_url": "https://avatars.githubusercontent.com/u/267193182?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/codex",
        "html_url": "https://github.com/codex",
        "followers_url": "https://api.github.com/users/codex/followers",
        "following_url": "https://api.github.com/users/codex/following{/other_user}",
        "gists_url": "https://api.github.com/users/codex/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/codex/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/codex/subscriptions",
        "organizations_url": "https://api.github.com/users/codex/orgs",
        "repos_url": "https://api.github.com/users/codex/repos",
        "events_url": "https://api.github.com/users/codex/events{/privacy}",
        "received_events_url": "https://api.github.com/users/codex/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "event": "subscribed",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-05-01T15:29:35Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/143",
        "id": 4364864767,
        "node_id": "PR_kwDOSNUxQM7XcOyD",
        "number": 143,
        "title": "feat(design): add brand-review gate at Stage 9 (Phase 3)",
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
        "labels": [],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 7,
        "created_at": "2026-05-01T14:27:48Z",
        "updated_at": "2026-05-01T15:34:52Z",
        "closed_at": "2026-05-01T15:34:50Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/143",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/143",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/143.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/143.patch",
          "merged_at": "2026-05-01T15:34:50Z"
        },
        "body": "## Summary\n\nPhase 3 of [`docs/integration-plan-design-system.md`](docs/integration-plan-design-system.md). Adds an **additive** Stage 9 gate that enforces the design system's invariants on PRs touching user-visible UI.\n\nBuilds on [ADR-0016](docs/adr/0016-design-system-as-skill.md) (specorator-design as canonical brand source) and benefits from [ADR-0018](docs/adr/0018-sites-consumes-tokens.md) (sites consumes tokens, PR #142), though it does not strictly require Phase 2.\n\n## What this PR does\n\n1. **Adds [`.claude/agents/brand-reviewer.md`](.claude/agents/brand-reviewer.md)** — a Stage 9 reviewer that runs when the diff touches `sites/`, `.claude/skills/specorator-design/`, or any HTML/CSS/JSX producing rendered UI. 14 mechanical checks across:\n   - **Tokens & values** — no literal hex outside `:root`, no token redefinition, page bg is `var(--paper)`, font stacks tokenized.\n   - **Iconography & content** — zero emoji, zero icon library imports without ADR, sentence-case headlines ending with a period, em-dashes not en-dashes, highlighter as a pop not a wash.\n   - **Lane coding** — Define = green, Build = blue, Ship = gold.\n   - **Components** — buttons / cards follow the system, no gradients or textures.\n2. **Adds [`templates/brand-review-checklist.md`](templates/brand-review-checklist.md)** — the same checks in author-facing form for self-check before requesting review.\n3. **Edits [`docs/quality-framework.md`](docs/quality-framework.md)** — \"Brand review\" listed as a Stage 9 gate row.\n4. **Edits [`docs/specorator.md`](docs/specorator.md)** — §3.9 Review describes the additive gate.\n\n## Relationship to the existing `reviewer` agent\n\nThe brand-reviewer is **additive**, not a replacement. The existing `reviewer` agent still owns Stage 9 for traceability, requirements compliance, design compliance, constitution check, risks, and verdict. The brand-reviewer reports a single dimension — **brand consistency** — as input to the `reviewer`'s findings list.\n\nA clean PR sees the brand-reviewer post a one-line \"PASS\" comment and exit. A PR that violates a non-negotiable (token literal, emoji, icon import, gradient) gets a structured findings comment with file:line citations and the named token or pattern to use instead.\n\n## Severity model\n\n- **Blocking** — token literal in changed code, emoji introduced, icon library added without ADR, gradient/texture introduced, page background set to white.\n- **Warning** — single-instance pattern violations (title-case headline, missing trailing period, en-dash, highlighter as wash).\n- **Nit** — minor drift (off-by-one hex, slightly wrong shadow). Surfaced; not blocking.\n\n## Acceptance\n\n- [x] `npm run verify` passes\n- [x] `templates/brand-review-checklist.md` exists and matches the agent's checks\n- [x] `docs/quality-framework.md` lists \"Brand review\" as a Stage 9 gate\n- [x] `docs/specorator.md` §3.9 mentions the brand-reviewer\n- [ ] **Pending validation:** a deliberately broken PR — `background: #fff` on a new section, or a Lucide import in `package.json` — triggers structured findings; a clean PR sees a single \"PASS\" line.\n\n## What this PR does *not* do\n\n- Does **not** ship a CI workflow that auto-invokes the brand-reviewer. Stage 9 dispatch goes through the `reviewer` agent / `/spec:review` command; the brand-reviewer runs alongside via the same path.\n- Does **not** change any existing reviewer agent prompt or `/spec:review` slash command — the gate is additive.\n- Does **not** modify `sites/` content. Phase 2 (PR #142) handles that.\n\n## Why this matters\n\nADR-0016 made the design system the canonical brand source; ADR-0018 (Phase 2) made `sites/styles.css` consume it. Without a gate, both contracts are honor-system. The brand-reviewer makes them grep-able: the rule \"no literal hex outside `:root`\" becomes a deterministic, blocking check on every PR.\n\n## Follow-up\n\nPhase 4 (`/design:start` track for ground-up design work) remains deferred until a second user-visible surface exists. The brand-reviewer is sufficient until then.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/reactions",
          "total_count": 1,
          "+1": 1,
          "-1": 0,
          "laugh": 0,
          "hooray": 0,
          "confused": 0,
          "heart": 0,
          "rocket": 0,
          "eyes": 0
        },
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25074186024,
      "node_id": "MEE_lADOSNUxQM8AAAABBCqM_88AAAAF1om3KA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25074186024",
      "actor": {
        "login": "codex",
        "id": 267193182,
        "node_id": "U_kgDOD-0LXg",
        "avatar_url": "https://avatars.githubusercontent.com/u/267193182?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/codex",
        "html_url": "https://github.com/codex",
        "followers_url": "https://api.github.com/users/codex/followers",
        "following_url": "https://api.github.com/users/codex/following{/other_user}",
        "gists_url": "https://api.github.com/users/codex/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/codex/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/codex/subscriptions",
        "organizations_url": "https://api.github.com/users/codex/orgs",
        "repos_url": "https://api.github.com/users/codex/repos",
        "events_url": "https://api.github.com/users/codex/events{/privacy}",
        "received_events_url": "https://api.github.com/users/codex/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "event": "mentioned",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-05-01T15:29:35Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/143",
        "id": 4364864767,
        "node_id": "PR_kwDOSNUxQM7XcOyD",
        "number": 143,
        "title": "feat(design): add brand-review gate at Stage 9 (Phase 3)",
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
        "labels": [],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 7,
        "created_at": "2026-05-01T14:27:48Z",
        "updated_at": "2026-05-01T15:34:52Z",
        "closed_at": "2026-05-01T15:34:50Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/143",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/143",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/143.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/143.patch",
          "merged_at": "2026-05-01T15:34:50Z"
        },
        "body": "## Summary\n\nPhase 3 of [`docs/integration-plan-design-system.md`](docs/integration-plan-design-system.md). Adds an **additive** Stage 9 gate that enforces the design system's invariants on PRs touching user-visible UI.\n\nBuilds on [ADR-0016](docs/adr/0016-design-system-as-skill.md) (specorator-design as canonical brand source) and benefits from [ADR-0018](docs/adr/0018-sites-consumes-tokens.md) (sites consumes tokens, PR #142), though it does not strictly require Phase 2.\n\n## What this PR does\n\n1. **Adds [`.claude/agents/brand-reviewer.md`](.claude/agents/brand-reviewer.md)** — a Stage 9 reviewer that runs when the diff touches `sites/`, `.claude/skills/specorator-design/`, or any HTML/CSS/JSX producing rendered UI. 14 mechanical checks across:\n   - **Tokens & values** — no literal hex outside `:root`, no token redefinition, page bg is `var(--paper)`, font stacks tokenized.\n   - **Iconography & content** — zero emoji, zero icon library imports without ADR, sentence-case headlines ending with a period, em-dashes not en-dashes, highlighter as a pop not a wash.\n   - **Lane coding** — Define = green, Build = blue, Ship = gold.\n   - **Components** — buttons / cards follow the system, no gradients or textures.\n2. **Adds [`templates/brand-review-checklist.md`](templates/brand-review-checklist.md)** — the same checks in author-facing form for self-check before requesting review.\n3. **Edits [`docs/quality-framework.md`](docs/quality-framework.md)** — \"Brand review\" listed as a Stage 9 gate row.\n4. **Edits [`docs/specorator.md`](docs/specorator.md)** — §3.9 Review describes the additive gate.\n\n## Relationship to the existing `reviewer` agent\n\nThe brand-reviewer is **additive**, not a replacement. The existing `reviewer` agent still owns Stage 9 for traceability, requirements compliance, design compliance, constitution check, risks, and verdict. The brand-reviewer reports a single dimension — **brand consistency** — as input to the `reviewer`'s findings list.\n\nA clean PR sees the brand-reviewer post a one-line \"PASS\" comment and exit. A PR that violates a non-negotiable (token literal, emoji, icon import, gradient) gets a structured findings comment with file:line citations and the named token or pattern to use instead.\n\n## Severity model\n\n- **Blocking** — token literal in changed code, emoji introduced, icon library added without ADR, gradient/texture introduced, page background set to white.\n- **Warning** — single-instance pattern violations (title-case headline, missing trailing period, en-dash, highlighter as wash).\n- **Nit** — minor drift (off-by-one hex, slightly wrong shadow). Surfaced; not blocking.\n\n## Acceptance\n\n- [x] `npm run verify` passes\n- [x] `templates/brand-review-checklist.md` exists and matches the agent's checks\n- [x] `docs/quality-framework.md` lists \"Brand review\" as a Stage 9 gate\n- [x] `docs/specorator.md` §3.9 mentions the brand-reviewer\n- [ ] **Pending validation:** a deliberately broken PR — `background: #fff` on a new section, or a Lucide import in `package.json` — triggers structured findings; a clean PR sees a single \"PASS\" line.\n\n## What this PR does *not* do\n\n- Does **not** ship a CI workflow that auto-invokes the brand-reviewer. Stage 9 dispatch goes through the `reviewer` agent / `/spec:review` command; the brand-reviewer runs alongside via the same path.\n- Does **not** change any existing reviewer agent prompt or `/spec:review` slash command — the gate is additive.\n- Does **not** modify `sites/` content. Phase 2 (PR #142) handles that.\n\n## Why this matters\n\nADR-0016 made the design system the canonical brand source; ADR-0018 (Phase 2) made `sites/styles.css` consume it. Without a gate, both contracts are honor-system. The brand-reviewer makes them grep-able: the rule \"no literal hex outside `:root`\" becomes a deterministic, blocking check on every PR.\n\n## Follow-up\n\nPhase 4 (`/design:start` track for ground-up design work) remains deferred until a second user-visible surface exists. The brand-reviewer is sufficient until then.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/reactions",
          "total_count": 1,
          "+1": 1,
          "-1": 0,
          "laugh": 0,
          "hooray": 0,
          "confused": 0,
          "heart": 0,
          "rocket": 0,
          "eyes": 0
        },
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25073985912,
      "node_id": "SE_lADOSNUxQM8AAAABBCqM_88AAAAF1oapeA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25073985912",
      "actor": {
        "login": "codex",
        "id": 267193182,
        "node_id": "U_kgDOD-0LXg",
        "avatar_url": "https://avatars.githubusercontent.com/u/267193182?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/codex",
        "html_url": "https://github.com/codex",
        "followers_url": "https://api.github.com/users/codex/followers",
        "following_url": "https://api.github.com/users/codex/following{/other_user}",
        "gists_url": "https://api.github.com/users/codex/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/codex/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/codex/subscriptions",
        "organizations_url": "https://api.github.com/users/codex/orgs",
        "repos_url": "https://api.github.com/users/codex/repos",
        "events_url": "https://api.github.com/users/codex/events{/privacy}",
        "received_events_url": "https://api.github.com/users/codex/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "event": "subscribed",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-05-01T15:22:31Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/143",
        "id": 4364864767,
        "node_id": "PR_kwDOSNUxQM7XcOyD",
        "number": 143,
        "title": "feat(design): add brand-review gate at Stage 9 (Phase 3)",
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
        "labels": [],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 7,
        "created_at": "2026-05-01T14:27:48Z",
        "updated_at": "2026-05-01T15:34:52Z",
        "closed_at": "2026-05-01T15:34:50Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/143",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/143",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/143.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/143.patch",
          "merged_at": "2026-05-01T15:34:50Z"
        },
        "body": "## Summary\n\nPhase 3 of [`docs/integration-plan-design-system.md`](docs/integration-plan-design-system.md). Adds an **additive** Stage 9 gate that enforces the design system's invariants on PRs touching user-visible UI.\n\nBuilds on [ADR-0016](docs/adr/0016-design-system-as-skill.md) (specorator-design as canonical brand source) and benefits from [ADR-0018](docs/adr/0018-sites-consumes-tokens.md) (sites consumes tokens, PR #142), though it does not strictly require Phase 2.\n\n## What this PR does\n\n1. **Adds [`.claude/agents/brand-reviewer.md`](.claude/agents/brand-reviewer.md)** — a Stage 9 reviewer that runs when the diff touches `sites/`, `.claude/skills/specorator-design/`, or any HTML/CSS/JSX producing rendered UI. 14 mechanical checks across:\n   - **Tokens & values** — no literal hex outside `:root`, no token redefinition, page bg is `var(--paper)`, font stacks tokenized.\n   - **Iconography & content** — zero emoji, zero icon library imports without ADR, sentence-case headlines ending with a period, em-dashes not en-dashes, highlighter as a pop not a wash.\n   - **Lane coding** — Define = green, Build = blue, Ship = gold.\n   - **Components** — buttons / cards follow the system, no gradients or textures.\n2. **Adds [`templates/brand-review-checklist.md`](templates/brand-review-checklist.md)** — the same checks in author-facing form for self-check before requesting review.\n3. **Edits [`docs/quality-framework.md`](docs/quality-framework.md)** — \"Brand review\" listed as a Stage 9 gate row.\n4. **Edits [`docs/specorator.md`](docs/specorator.md)** — §3.9 Review describes the additive gate.\n\n## Relationship to the existing `reviewer` agent\n\nThe brand-reviewer is **additive**, not a replacement. The existing `reviewer` agent still owns Stage 9 for traceability, requirements compliance, design compliance, constitution check, risks, and verdict. The brand-reviewer reports a single dimension — **brand consistency** — as input to the `reviewer`'s findings list.\n\nA clean PR sees the brand-reviewer post a one-line \"PASS\" comment and exit. A PR that violates a non-negotiable (token literal, emoji, icon import, gradient) gets a structured findings comment with file:line citations and the named token or pattern to use instead.\n\n## Severity model\n\n- **Blocking** — token literal in changed code, emoji introduced, icon library added without ADR, gradient/texture introduced, page background set to white.\n- **Warning** — single-instance pattern violations (title-case headline, missing trailing period, en-dash, highlighter as wash).\n- **Nit** — minor drift (off-by-one hex, slightly wrong shadow). Surfaced; not blocking.\n\n## Acceptance\n\n- [x] `npm run verify` passes\n- [x] `templates/brand-review-checklist.md` exists and matches the agent's checks\n- [x] `docs/quality-framework.md` lists \"Brand review\" as a Stage 9 gate\n- [x] `docs/specorator.md` §3.9 mentions the brand-reviewer\n- [ ] **Pending validation:** a deliberately broken PR — `background: #fff` on a new section, or a Lucide import in `package.json` — triggers structured findings; a clean PR sees a single \"PASS\" line.\n\n## What this PR does *not* do\n\n- Does **not** ship a CI workflow that auto-invokes the brand-reviewer. Stage 9 dispatch goes through the `reviewer` agent / `/spec:review` command; the brand-reviewer runs alongside via the same path.\n- Does **not** change any existing reviewer agent prompt or `/spec:review` slash command — the gate is additive.\n- Does **not** modify `sites/` content. Phase 2 (PR #142) handles that.\n\n## Why this matters\n\nADR-0016 made the design system the canonical brand source; ADR-0018 (Phase 2) made `sites/styles.css` consume it. Without a gate, both contracts are honor-system. The brand-reviewer makes them grep-able: the rule \"no literal hex outside `:root`\" becomes a deterministic, blocking check on every PR.\n\n## Follow-up\n\nPhase 4 (`/design:start` track for ground-up design work) remains deferred until a second user-visible surface exists. The brand-reviewer is sufficient until then.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/reactions",
          "total_count": 1,
          "+1": 1,
          "-1": 0,
          "laugh": 0,
          "hooray": 0,
          "confused": 0,
          "heart": 0,
          "rocket": 0,
          "eyes": 0
        },
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25073985881,
      "node_id": "MEE_lADOSNUxQM8AAAABBCqM_88AAAAF1oapWQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25073985881",
      "actor": {
        "login": "codex",
        "id": 267193182,
        "node_id": "U_kgDOD-0LXg",
        "avatar_url": "https://avatars.githubusercontent.com/u/267193182?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/codex",
        "html_url": "https://github.com/codex",
        "followers_url": "https://api.github.com/users/codex/followers",
        "following_url": "https://api.github.com/users/codex/following{/other_user}",
        "gists_url": "https://api.github.com/users/codex/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/codex/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/codex/subscriptions",
        "organizations_url": "https://api.github.com/users/codex/orgs",
        "repos_url": "https://api.github.com/users/codex/repos",
        "events_url": "https://api.github.com/users/codex/events{/privacy}",
        "received_events_url": "https://api.github.com/users/codex/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "event": "mentioned",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-05-01T15:22:31Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/143",
        "id": 4364864767,
        "node_id": "PR_kwDOSNUxQM7XcOyD",
        "number": 143,
        "title": "feat(design): add brand-review gate at Stage 9 (Phase 3)",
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
        "labels": [],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 7,
        "created_at": "2026-05-01T14:27:48Z",
        "updated_at": "2026-05-01T15:34:52Z",
        "closed_at": "2026-05-01T15:34:50Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/143",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/143",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/143.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/143.patch",
          "merged_at": "2026-05-01T15:34:50Z"
        },
        "body": "## Summary\n\nPhase 3 of [`docs/integration-plan-design-system.md`](docs/integration-plan-design-system.md). Adds an **additive** Stage 9 gate that enforces the design system's invariants on PRs touching user-visible UI.\n\nBuilds on [ADR-0016](docs/adr/0016-design-system-as-skill.md) (specorator-design as canonical brand source) and benefits from [ADR-0018](docs/adr/0018-sites-consumes-tokens.md) (sites consumes tokens, PR #142), though it does not strictly require Phase 2.\n\n## What this PR does\n\n1. **Adds [`.claude/agents/brand-reviewer.md`](.claude/agents/brand-reviewer.md)** — a Stage 9 reviewer that runs when the diff touches `sites/`, `.claude/skills/specorator-design/`, or any HTML/CSS/JSX producing rendered UI. 14 mechanical checks across:\n   - **Tokens & values** — no literal hex outside `:root`, no token redefinition, page bg is `var(--paper)`, font stacks tokenized.\n   - **Iconography & content** — zero emoji, zero icon library imports without ADR, sentence-case headlines ending with a period, em-dashes not en-dashes, highlighter as a pop not a wash.\n   - **Lane coding** — Define = green, Build = blue, Ship = gold.\n   - **Components** — buttons / cards follow the system, no gradients or textures.\n2. **Adds [`templates/brand-review-checklist.md`](templates/brand-review-checklist.md)** — the same checks in author-facing form for self-check before requesting review.\n3. **Edits [`docs/quality-framework.md`](docs/quality-framework.md)** — \"Brand review\" listed as a Stage 9 gate row.\n4. **Edits [`docs/specorator.md`](docs/specorator.md)** — §3.9 Review describes the additive gate.\n\n## Relationship to the existing `reviewer` agent\n\nThe brand-reviewer is **additive**, not a replacement. The existing `reviewer` agent still owns Stage 9 for traceability, requirements compliance, design compliance, constitution check, risks, and verdict. The brand-reviewer reports a single dimension — **brand consistency** — as input to the `reviewer`'s findings list.\n\nA clean PR sees the brand-reviewer post a one-line \"PASS\" comment and exit. A PR that violates a non-negotiable (token literal, emoji, icon import, gradient) gets a structured findings comment with file:line citations and the named token or pattern to use instead.\n\n## Severity model\n\n- **Blocking** — token literal in changed code, emoji introduced, icon library added without ADR, gradient/texture introduced, page background set to white.\n- **Warning** — single-instance pattern violations (title-case headline, missing trailing period, en-dash, highlighter as wash).\n- **Nit** — minor drift (off-by-one hex, slightly wrong shadow). Surfaced; not blocking.\n\n## Acceptance\n\n- [x] `npm run verify` passes\n- [x] `templates/brand-review-checklist.md` exists and matches the agent's checks\n- [x] `docs/quality-framework.md` lists \"Brand review\" as a Stage 9 gate\n- [x] `docs/specorator.md` §3.9 mentions the brand-reviewer\n- [ ] **Pending validation:** a deliberately broken PR — `background: #fff` on a new section, or a Lucide import in `package.json` — triggers structured findings; a clean PR sees a single \"PASS\" line.\n\n## What this PR does *not* do\n\n- Does **not** ship a CI workflow that auto-invokes the brand-reviewer. Stage 9 dispatch goes through the `reviewer` agent / `/spec:review` command; the brand-reviewer runs alongside via the same path.\n- Does **not** change any existing reviewer agent prompt or `/spec:review` slash command — the gate is additive.\n- Does **not** modify `sites/` content. Phase 2 (PR #142) handles that.\n\n## Why this matters\n\nADR-0016 made the design system the canonical brand source; ADR-0018 (Phase 2) made `sites/styles.css` consume it. Without a gate, both contracts are honor-system. The brand-reviewer makes them grep-able: the rule \"no literal hex outside `:root`\" becomes a deterministic, blocking check on every PR.\n\n## Follow-up\n\nPhase 4 (`/design:start` track for ground-up design work) remains deferred until a second user-visible surface exists. The brand-reviewer is sufficient until then.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/reactions",
          "total_count": 1,
          "+1": 1,
          "-1": 0,
          "laugh": 0,
          "hooray": 0,
          "confused": 0,
          "heart": 0,
          "rocket": 0,
          "eyes": 0
        },
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25073980949,
      "node_id": "REFE_lADOSNUxQM8AAAABBCqM_88AAAAF1oaWFQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25073980949",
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
      "commit_id": "9b098ae517ec0bc6cee73da2aec7e251e276e644",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/9b098ae517ec0bc6cee73da2aec7e251e276e644",
      "created_at": "2026-05-01T15:22:20Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/143",
        "id": 4364864767,
        "node_id": "PR_kwDOSNUxQM7XcOyD",
        "number": 143,
        "title": "feat(design): add brand-review gate at Stage 9 (Phase 3)",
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
        "labels": [],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 7,
        "created_at": "2026-05-01T14:27:48Z",
        "updated_at": "2026-05-01T15:34:52Z",
        "closed_at": "2026-05-01T15:34:50Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/143",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/143",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/143.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/143.patch",
          "merged_at": "2026-05-01T15:34:50Z"
        },
        "body": "## Summary\n\nPhase 3 of [`docs/integration-plan-design-system.md`](docs/integration-plan-design-system.md). Adds an **additive** Stage 9 gate that enforces the design system's invariants on PRs touching user-visible UI.\n\nBuilds on [ADR-0016](docs/adr/0016-design-system-as-skill.md) (specorator-design as canonical brand source) and benefits from [ADR-0018](docs/adr/0018-sites-consumes-tokens.md) (sites consumes tokens, PR #142), though it does not strictly require Phase 2.\n\n## What this PR does\n\n1. **Adds [`.claude/agents/brand-reviewer.md`](.claude/agents/brand-reviewer.md)** — a Stage 9 reviewer that runs when the diff touches `sites/`, `.claude/skills/specorator-design/`, or any HTML/CSS/JSX producing rendered UI. 14 mechanical checks across:\n   - **Tokens & values** — no literal hex outside `:root`, no token redefinition, page bg is `var(--paper)`, font stacks tokenized.\n   - **Iconography & content** — zero emoji, zero icon library imports without ADR, sentence-case headlines ending with a period, em-dashes not en-dashes, highlighter as a pop not a wash.\n   - **Lane coding** — Define = green, Build = blue, Ship = gold.\n   - **Components** — buttons / cards follow the system, no gradients or textures.\n2. **Adds [`templates/brand-review-checklist.md`](templates/brand-review-checklist.md)** — the same checks in author-facing form for self-check before requesting review.\n3. **Edits [`docs/quality-framework.md`](docs/quality-framework.md)** — \"Brand review\" listed as a Stage 9 gate row.\n4. **Edits [`docs/specorator.md`](docs/specorator.md)** — §3.9 Review describes the additive gate.\n\n## Relationship to the existing `reviewer` agent\n\nThe brand-reviewer is **additive**, not a replacement. The existing `reviewer` agent still owns Stage 9 for traceability, requirements compliance, design compliance, constitution check, risks, and verdict. The brand-reviewer reports a single dimension — **brand consistency** — as input to the `reviewer`'s findings list.\n\nA clean PR sees the brand-reviewer post a one-line \"PASS\" comment and exit. A PR that violates a non-negotiable (token literal, emoji, icon import, gradient) gets a structured findings comment with file:line citations and the named token or pattern to use instead.\n\n## Severity model\n\n- **Blocking** — token literal in changed code, emoji introduced, icon library added without ADR, gradient/texture introduced, page background set to white.\n- **Warning** — single-instance pattern violations (title-case headline, missing trailing period, en-dash, highlighter as wash).\n- **Nit** — minor drift (off-by-one hex, slightly wrong shadow). Surfaced; not blocking.\n\n## Acceptance\n\n- [x] `npm run verify` passes\n- [x] `templates/brand-review-checklist.md` exists and matches the agent's checks\n- [x] `docs/quality-framework.md` lists \"Brand review\" as a Stage 9 gate\n- [x] `docs/specorator.md` §3.9 mentions the brand-reviewer\n- [ ] **Pending validation:** a deliberately broken PR — `background: #fff` on a new section, or a Lucide import in `package.json` — triggers structured findings; a clean PR sees a single \"PASS\" line.\n\n## What this PR does *not* do\n\n- Does **not** ship a CI workflow that auto-invokes the brand-reviewer. Stage 9 dispatch goes through the `reviewer` agent / `/spec:review` command; the brand-reviewer runs alongside via the same path.\n- Does **not** change any existing reviewer agent prompt or `/spec:review` slash command — the gate is additive.\n- Does **not** modify `sites/` content. Phase 2 (PR #142) handles that.\n\n## Why this matters\n\nADR-0016 made the design system the canonical brand source; ADR-0018 (Phase 2) made `sites/styles.css` consume it. Without a gate, both contracts are honor-system. The brand-reviewer makes them grep-able: the rule \"no literal hex outside `:root`\" becomes a deterministic, blocking check on every PR.\n\n## Follow-up\n\nPhase 4 (`/design:start` track for ground-up design work) remains deferred until a second user-visible surface exists. The brand-reviewer is sufficient until then.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/reactions",
          "total_count": 1,
          "+1": 1,
          "-1": 0,
          "laugh": 0,
          "hooray": 0,
          "confused": 0,
          "heart": 0,
          "rocket": 0,
          "eyes": 0
        },
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25073707445,
      "node_id": "SE_lADOSNUxQM8AAAABBCqM_88AAAAF1oJptQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25073707445",
      "actor": {
        "login": "codex",
        "id": 267193182,
        "node_id": "U_kgDOD-0LXg",
        "avatar_url": "https://avatars.githubusercontent.com/u/267193182?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/codex",
        "html_url": "https://github.com/codex",
        "followers_url": "https://api.github.com/users/codex/followers",
        "following_url": "https://api.github.com/users/codex/following{/other_user}",
        "gists_url": "https://api.github.com/users/codex/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/codex/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/codex/subscriptions",
        "organizations_url": "https://api.github.com/users/codex/orgs",
        "repos_url": "https://api.github.com/users/codex/repos",
        "events_url": "https://api.github.com/users/codex/events{/privacy}",
        "received_events_url": "https://api.github.com/users/codex/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "event": "subscribed",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-05-01T15:13:08Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/143",
        "id": 4364864767,
        "node_id": "PR_kwDOSNUxQM7XcOyD",
        "number": 143,
        "title": "feat(design): add brand-review gate at Stage 9 (Phase 3)",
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
        "labels": [],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 7,
        "created_at": "2026-05-01T14:27:48Z",
        "updated_at": "2026-05-01T15:34:52Z",
        "closed_at": "2026-05-01T15:34:50Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/143",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/143",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/143.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/143.patch",
          "merged_at": "2026-05-01T15:34:50Z"
        },
        "body": "## Summary\n\nPhase 3 of [`docs/integration-plan-design-system.md`](docs/integration-plan-design-system.md). Adds an **additive** Stage 9 gate that enforces the design system's invariants on PRs touching user-visible UI.\n\nBuilds on [ADR-0016](docs/adr/0016-design-system-as-skill.md) (specorator-design as canonical brand source) and benefits from [ADR-0018](docs/adr/0018-sites-consumes-tokens.md) (sites consumes tokens, PR #142), though it does not strictly require Phase 2.\n\n## What this PR does\n\n1. **Adds [`.claude/agents/brand-reviewer.md`](.claude/agents/brand-reviewer.md)** — a Stage 9 reviewer that runs when the diff touches `sites/`, `.claude/skills/specorator-design/`, or any HTML/CSS/JSX producing rendered UI. 14 mechanical checks across:\n   - **Tokens & values** — no literal hex outside `:root`, no token redefinition, page bg is `var(--paper)`, font stacks tokenized.\n   - **Iconography & content** — zero emoji, zero icon library imports without ADR, sentence-case headlines ending with a period, em-dashes not en-dashes, highlighter as a pop not a wash.\n   - **Lane coding** — Define = green, Build = blue, Ship = gold.\n   - **Components** — buttons / cards follow the system, no gradients or textures.\n2. **Adds [`templates/brand-review-checklist.md`](templates/brand-review-checklist.md)** — the same checks in author-facing form for self-check before requesting review.\n3. **Edits [`docs/quality-framework.md`](docs/quality-framework.md)** — \"Brand review\" listed as a Stage 9 gate row.\n4. **Edits [`docs/specorator.md`](docs/specorator.md)** — §3.9 Review describes the additive gate.\n\n## Relationship to the existing `reviewer` agent\n\nThe brand-reviewer is **additive**, not a replacement. The existing `reviewer` agent still owns Stage 9 for traceability, requirements compliance, design compliance, constitution check, risks, and verdict. The brand-reviewer reports a single dimension — **brand consistency** — as input to the `reviewer`'s findings list.\n\nA clean PR sees the brand-reviewer post a one-line \"PASS\" comment and exit. A PR that violates a non-negotiable (token literal, emoji, icon import, gradient) gets a structured findings comment with file:line citations and the named token or pattern to use instead.\n\n## Severity model\n\n- **Blocking** — token literal in changed code, emoji introduced, icon library added without ADR, gradient/texture introduced, page background set to white.\n- **Warning** — single-instance pattern violations (title-case headline, missing trailing period, en-dash, highlighter as wash).\n- **Nit** — minor drift (off-by-one hex, slightly wrong shadow). Surfaced; not blocking.\n\n## Acceptance\n\n- [x] `npm run verify` passes\n- [x] `templates/brand-review-checklist.md` exists and matches the agent's checks\n- [x] `docs/quality-framework.md` lists \"Brand review\" as a Stage 9 gate\n- [x] `docs/specorator.md` §3.9 mentions the brand-reviewer\n- [ ] **Pending validation:** a deliberately broken PR — `background: #fff` on a new section, or a Lucide import in `package.json` — triggers structured findings; a clean PR sees a single \"PASS\" line.\n\n## What this PR does *not* do\n\n- Does **not** ship a CI workflow that auto-invokes the brand-reviewer. Stage 9 dispatch goes through the `reviewer` agent / `/spec:review` command; the brand-reviewer runs alongside via the same path.\n- Does **not** change any existing reviewer agent prompt or `/spec:review` slash command — the gate is additive.\n- Does **not** modify `sites/` content. Phase 2 (PR #142) handles that.\n\n## Why this matters\n\nADR-0016 made the design system the canonical brand source; ADR-0018 (Phase 2) made `sites/styles.css` consume it. Without a gate, both contracts are honor-system. The brand-reviewer makes them grep-able: the rule \"no literal hex outside `:root`\" becomes a deterministic, blocking check on every PR.\n\n## Follow-up\n\nPhase 4 (`/design:start` track for ground-up design work) remains deferred until a second user-visible surface exists. The brand-reviewer is sufficient until then.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/reactions",
          "total_count": 1,
          "+1": 1,
          "-1": 0,
          "laugh": 0,
          "hooray": 0,
          "confused": 0,
          "heart": 0,
          "rocket": 0,
          "eyes": 0
        },
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25073707388,
      "node_id": "MEE_lADOSNUxQM8AAAABBCqM_88AAAAF1oJpfA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25073707388",
      "actor": {
        "login": "codex",
        "id": 267193182,
        "node_id": "U_kgDOD-0LXg",
        "avatar_url": "https://avatars.githubusercontent.com/u/267193182?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/codex",
        "html_url": "https://github.com/codex",
        "followers_url": "https://api.github.com/users/codex/followers",
        "following_url": "https://api.github.com/users/codex/following{/other_user}",
        "gists_url": "https://api.github.com/users/codex/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/codex/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/codex/subscriptions",
        "organizations_url": "https://api.github.com/users/codex/orgs",
        "repos_url": "https://api.github.com/users/codex/repos",
        "events_url": "https://api.github.com/users/codex/events{/privacy}",
        "received_events_url": "https://api.github.com/users/codex/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "event": "mentioned",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-05-01T15:13:08Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/143",
        "id": 4364864767,
        "node_id": "PR_kwDOSNUxQM7XcOyD",
        "number": 143,
        "title": "feat(design): add brand-review gate at Stage 9 (Phase 3)",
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
        "labels": [],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 7,
        "created_at": "2026-05-01T14:27:48Z",
        "updated_at": "2026-05-01T15:34:52Z",
        "closed_at": "2026-05-01T15:34:50Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/143",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/143",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/143.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/143.patch",
          "merged_at": "2026-05-01T15:34:50Z"
        },
        "body": "## Summary\n\nPhase 3 of [`docs/integration-plan-design-system.md`](docs/integration-plan-design-system.md). Adds an **additive** Stage 9 gate that enforces the design system's invariants on PRs touching user-visible UI.\n\nBuilds on [ADR-0016](docs/adr/0016-design-system-as-skill.md) (specorator-design as canonical brand source) and benefits from [ADR-0018](docs/adr/0018-sites-consumes-tokens.md) (sites consumes tokens, PR #142), though it does not strictly require Phase 2.\n\n## What this PR does\n\n1. **Adds [`.claude/agents/brand-reviewer.md`](.claude/agents/brand-reviewer.md)** — a Stage 9 reviewer that runs when the diff touches `sites/`, `.claude/skills/specorator-design/`, or any HTML/CSS/JSX producing rendered UI. 14 mechanical checks across:\n   - **Tokens & values** — no literal hex outside `:root`, no token redefinition, page bg is `var(--paper)`, font stacks tokenized.\n   - **Iconography & content** — zero emoji, zero icon library imports without ADR, sentence-case headlines ending with a period, em-dashes not en-dashes, highlighter as a pop not a wash.\n   - **Lane coding** — Define = green, Build = blue, Ship = gold.\n   - **Components** — buttons / cards follow the system, no gradients or textures.\n2. **Adds [`templates/brand-review-checklist.md`](templates/brand-review-checklist.md)** — the same checks in author-facing form for self-check before requesting review.\n3. **Edits [`docs/quality-framework.md`](docs/quality-framework.md)** — \"Brand review\" listed as a Stage 9 gate row.\n4. **Edits [`docs/specorator.md`](docs/specorator.md)** — §3.9 Review describes the additive gate.\n\n## Relationship to the existing `reviewer` agent\n\nThe brand-reviewer is **additive**, not a replacement. The existing `reviewer` agent still owns Stage 9 for traceability, requirements compliance, design compliance, constitution check, risks, and verdict. The brand-reviewer reports a single dimension — **brand consistency** — as input to the `reviewer`'s findings list.\n\nA clean PR sees the brand-reviewer post a one-line \"PASS\" comment and exit. A PR that violates a non-negotiable (token literal, emoji, icon import, gradient) gets a structured findings comment with file:line citations and the named token or pattern to use instead.\n\n## Severity model\n\n- **Blocking** — token literal in changed code, emoji introduced, icon library added without ADR, gradient/texture introduced, page background set to white.\n- **Warning** — single-instance pattern violations (title-case headline, missing trailing period, en-dash, highlighter as wash).\n- **Nit** — minor drift (off-by-one hex, slightly wrong shadow). Surfaced; not blocking.\n\n## Acceptance\n\n- [x] `npm run verify` passes\n- [x] `templates/brand-review-checklist.md` exists and matches the agent's checks\n- [x] `docs/quality-framework.md` lists \"Brand review\" as a Stage 9 gate\n- [x] `docs/specorator.md` §3.9 mentions the brand-reviewer\n- [ ] **Pending validation:** a deliberately broken PR — `background: #fff` on a new section, or a Lucide import in `package.json` — triggers structured findings; a clean PR sees a single \"PASS\" line.\n\n## What this PR does *not* do\n\n- Does **not** ship a CI workflow that auto-invokes the brand-reviewer. Stage 9 dispatch goes through the `reviewer` agent / `/spec:review` command; the brand-reviewer runs alongside via the same path.\n- Does **not** change any existing reviewer agent prompt or `/spec:review` slash command — the gate is additive.\n- Does **not** modify `sites/` content. Phase 2 (PR #142) handles that.\n\n## Why this matters\n\nADR-0016 made the design system the canonical brand source; ADR-0018 (Phase 2) made `sites/styles.css` consume it. Without a gate, both contracts are honor-system. The brand-reviewer makes them grep-able: the rule \"no literal hex outside `:root`\" becomes a deterministic, blocking check on every PR.\n\n## Follow-up\n\nPhase 4 (`/design:start` track for ground-up design work) remains deferred until a second user-visible surface exists. The brand-reviewer is sufficient until then.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/reactions",
          "total_count": 1,
          "+1": 1,
          "-1": 0,
          "laugh": 0,
          "hooray": 0,
          "confused": 0,
          "heart": 0,
          "rocket": 0,
          "eyes": 0
        },
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25073701508,
      "node_id": "REFE_lADOSNUxQM8AAAABBCqM_88AAAAF1oJShA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25073701508",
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
      "commit_id": "588ffb2ef03953c8b946c0c5466e95f37b028c37",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/588ffb2ef03953c8b946c0c5466e95f37b028c37",
      "created_at": "2026-05-01T15:12:59Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/143",
        "id": 4364864767,
        "node_id": "PR_kwDOSNUxQM7XcOyD",
        "number": 143,
        "title": "feat(design): add brand-review gate at Stage 9 (Phase 3)",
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
        "labels": [],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 7,
        "created_at": "2026-05-01T14:27:48Z",
        "updated_at": "2026-05-01T15:34:52Z",
        "closed_at": "2026-05-01T15:34:50Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/143",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/143",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/143.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/143.patch",
          "merged_at": "2026-05-01T15:34:50Z"
        },
        "body": "## Summary\n\nPhase 3 of [`docs/integration-plan-design-system.md`](docs/integration-plan-design-system.md). Adds an **additive** Stage 9 gate that enforces the design system's invariants on PRs touching user-visible UI.\n\nBuilds on [ADR-0016](docs/adr/0016-design-system-as-skill.md) (specorator-design as canonical brand source) and benefits from [ADR-0018](docs/adr/0018-sites-consumes-tokens.md) (sites consumes tokens, PR #142), though it does not strictly require Phase 2.\n\n## What this PR does\n\n1. **Adds [`.claude/agents/brand-reviewer.md`](.claude/agents/brand-reviewer.md)** — a Stage 9 reviewer that runs when the diff touches `sites/`, `.claude/skills/specorator-design/`, or any HTML/CSS/JSX producing rendered UI. 14 mechanical checks across:\n   - **Tokens & values** — no literal hex outside `:root`, no token redefinition, page bg is `var(--paper)`, font stacks tokenized.\n   - **Iconography & content** — zero emoji, zero icon library imports without ADR, sentence-case headlines ending with a period, em-dashes not en-dashes, highlighter as a pop not a wash.\n   - **Lane coding** — Define = green, Build = blue, Ship = gold.\n   - **Components** — buttons / cards follow the system, no gradients or textures.\n2. **Adds [`templates/brand-review-checklist.md`](templates/brand-review-checklist.md)** — the same checks in author-facing form for self-check before requesting review.\n3. **Edits [`docs/quality-framework.md`](docs/quality-framework.md)** — \"Brand review\" listed as a Stage 9 gate row.\n4. **Edits [`docs/specorator.md`](docs/specorator.md)** — §3.9 Review describes the additive gate.\n\n## Relationship to the existing `reviewer` agent\n\nThe brand-reviewer is **additive**, not a replacement. The existing `reviewer` agent still owns Stage 9 for traceability, requirements compliance, design compliance, constitution check, risks, and verdict. The brand-reviewer reports a single dimension — **brand consistency** — as input to the `reviewer`'s findings list.\n\nA clean PR sees the brand-reviewer post a one-line \"PASS\" comment and exit. A PR that violates a non-negotiable (token literal, emoji, icon import, gradient) gets a structured findings comment with file:line citations and the named token or pattern to use instead.\n\n## Severity model\n\n- **Blocking** — token literal in changed code, emoji introduced, icon library added without ADR, gradient/texture introduced, page background set to white.\n- **Warning** — single-instance pattern violations (title-case headline, missing trailing period, en-dash, highlighter as wash).\n- **Nit** — minor drift (off-by-one hex, slightly wrong shadow). Surfaced; not blocking.\n\n## Acceptance\n\n- [x] `npm run verify` passes\n- [x] `templates/brand-review-checklist.md` exists and matches the agent's checks\n- [x] `docs/quality-framework.md` lists \"Brand review\" as a Stage 9 gate\n- [x] `docs/specorator.md` §3.9 mentions the brand-reviewer\n- [ ] **Pending validation:** a deliberately broken PR — `background: #fff` on a new section, or a Lucide import in `package.json` — triggers structured findings; a clean PR sees a single \"PASS\" line.\n\n## What this PR does *not* do\n\n- Does **not** ship a CI workflow that auto-invokes the brand-reviewer. Stage 9 dispatch goes through the `reviewer` agent / `/spec:review` command; the brand-reviewer runs alongside via the same path.\n- Does **not** change any existing reviewer agent prompt or `/spec:review` slash command — the gate is additive.\n- Does **not** modify `sites/` content. Phase 2 (PR #142) handles that.\n\n## Why this matters\n\nADR-0016 made the design system the canonical brand source; ADR-0018 (Phase 2) made `sites/styles.css` consume it. Without a gate, both contracts are honor-system. The brand-reviewer makes them grep-able: the rule \"no literal hex outside `:root`\" becomes a deterministic, blocking check on every PR.\n\n## Follow-up\n\nPhase 4 (`/design:start` track for ground-up design work) remains deferred until a second user-visible surface exists. The brand-reviewer is sufficient until then.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/reactions",
          "total_count": 1,
          "+1": 1,
          "-1": 0,
          "laugh": 0,
          "hooray": 0,
          "confused": 0,
          "heart": 0,
          "rocket": 0,
          "eyes": 0
        },
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25073521251,
      "node_id": "SE_lADOSNUxQM8AAAABBCqM_88AAAAF1n-SYw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25073521251",
      "actor": {
        "login": "codex",
        "id": 267193182,
        "node_id": "U_kgDOD-0LXg",
        "avatar_url": "https://avatars.githubusercontent.com/u/267193182?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/codex",
        "html_url": "https://github.com/codex",
        "followers_url": "https://api.github.com/users/codex/followers",
        "following_url": "https://api.github.com/users/codex/following{/other_user}",
        "gists_url": "https://api.github.com/users/codex/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/codex/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/codex/subscriptions",
        "organizations_url": "https://api.github.com/users/codex/orgs",
        "repos_url": "https://api.github.com/users/codex/repos",
        "events_url": "https://api.github.com/users/codex/events{/privacy}",
        "received_events_url": "https://api.github.com/users/codex/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "event": "subscribed",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-05-01T15:06:38Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/143",
        "id": 4364864767,
        "node_id": "PR_kwDOSNUxQM7XcOyD",
        "number": 143,
        "title": "feat(design): add brand-review gate at Stage 9 (Phase 3)",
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
        "labels": [],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 7,
        "created_at": "2026-05-01T14:27:48Z",
        "updated_at": "2026-05-01T15:34:52Z",
        "closed_at": "2026-05-01T15:34:50Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/143",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/143",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/143.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/143.patch",
          "merged_at": "2026-05-01T15:34:50Z"
        },
        "body": "## Summary\n\nPhase 3 of [`docs/integration-plan-design-system.md`](docs/integration-plan-design-system.md). Adds an **additive** Stage 9 gate that enforces the design system's invariants on PRs touching user-visible UI.\n\nBuilds on [ADR-0016](docs/adr/0016-design-system-as-skill.md) (specorator-design as canonical brand source) and benefits from [ADR-0018](docs/adr/0018-sites-consumes-tokens.md) (sites consumes tokens, PR #142), though it does not strictly require Phase 2.\n\n## What this PR does\n\n1. **Adds [`.claude/agents/brand-reviewer.md`](.claude/agents/brand-reviewer.md)** — a Stage 9 reviewer that runs when the diff touches `sites/`, `.claude/skills/specorator-design/`, or any HTML/CSS/JSX producing rendered UI. 14 mechanical checks across:\n   - **Tokens & values** — no literal hex outside `:root`, no token redefinition, page bg is `var(--paper)`, font stacks tokenized.\n   - **Iconography & content** — zero emoji, zero icon library imports without ADR, sentence-case headlines ending with a period, em-dashes not en-dashes, highlighter as a pop not a wash.\n   - **Lane coding** — Define = green, Build = blue, Ship = gold.\n   - **Components** — buttons / cards follow the system, no gradients or textures.\n2. **Adds [`templates/brand-review-checklist.md`](templates/brand-review-checklist.md)** — the same checks in author-facing form for self-check before requesting review.\n3. **Edits [`docs/quality-framework.md`](docs/quality-framework.md)** — \"Brand review\" listed as a Stage 9 gate row.\n4. **Edits [`docs/specorator.md`](docs/specorator.md)** — §3.9 Review describes the additive gate.\n\n## Relationship to the existing `reviewer` agent\n\nThe brand-reviewer is **additive**, not a replacement. The existing `reviewer` agent still owns Stage 9 for traceability, requirements compliance, design compliance, constitution check, risks, and verdict. The brand-reviewer reports a single dimension — **brand consistency** — as input to the `reviewer`'s findings list.\n\nA clean PR sees the brand-reviewer post a one-line \"PASS\" comment and exit. A PR that violates a non-negotiable (token literal, emoji, icon import, gradient) gets a structured findings comment with file:line citations and the named token or pattern to use instead.\n\n## Severity model\n\n- **Blocking** — token literal in changed code, emoji introduced, icon library added without ADR, gradient/texture introduced, page background set to white.\n- **Warning** — single-instance pattern violations (title-case headline, missing trailing period, en-dash, highlighter as wash).\n- **Nit** — minor drift (off-by-one hex, slightly wrong shadow). Surfaced; not blocking.\n\n## Acceptance\n\n- [x] `npm run verify` passes\n- [x] `templates/brand-review-checklist.md` exists and matches the agent's checks\n- [x] `docs/quality-framework.md` lists \"Brand review\" as a Stage 9 gate\n- [x] `docs/specorator.md` §3.9 mentions the brand-reviewer\n- [ ] **Pending validation:** a deliberately broken PR — `background: #fff` on a new section, or a Lucide import in `package.json` — triggers structured findings; a clean PR sees a single \"PASS\" line.\n\n## What this PR does *not* do\n\n- Does **not** ship a CI workflow that auto-invokes the brand-reviewer. Stage 9 dispatch goes through the `reviewer` agent / `/spec:review` command; the brand-reviewer runs alongside via the same path.\n- Does **not** change any existing reviewer agent prompt or `/spec:review` slash command — the gate is additive.\n- Does **not** modify `sites/` content. Phase 2 (PR #142) handles that.\n\n## Why this matters\n\nADR-0016 made the design system the canonical brand source; ADR-0018 (Phase 2) made `sites/styles.css` consume it. Without a gate, both contracts are honor-system. The brand-reviewer makes them grep-able: the rule \"no literal hex outside `:root`\" becomes a deterministic, blocking check on every PR.\n\n## Follow-up\n\nPhase 4 (`/design:start` track for ground-up design work) remains deferred until a second user-visible surface exists. The brand-reviewer is sufficient until then.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/reactions",
          "total_count": 1,
          "+1": 1,
          "-1": 0,
          "laugh": 0,
          "hooray": 0,
          "confused": 0,
          "heart": 0,
          "rocket": 0,
          "eyes": 0
        },
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25073521217,
      "node_id": "MEE_lADOSNUxQM8AAAABBCqM_88AAAAF1n-SQQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25073521217",
      "actor": {
        "login": "codex",
        "id": 267193182,
        "node_id": "U_kgDOD-0LXg",
        "avatar_url": "https://avatars.githubusercontent.com/u/267193182?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/codex",
        "html_url": "https://github.com/codex",
        "followers_url": "https://api.github.com/users/codex/followers",
        "following_url": "https://api.github.com/users/codex/following{/other_user}",
        "gists_url": "https://api.github.com/users/codex/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/codex/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/codex/subscriptions",
        "organizations_url": "https://api.github.com/users/codex/orgs",
        "repos_url": "https://api.github.com/users/codex/repos",
        "events_url": "https://api.github.com/users/codex/events{/privacy}",
        "received_events_url": "https://api.github.com/users/codex/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "event": "mentioned",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-05-01T15:06:38Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/143",
        "id": 4364864767,
        "node_id": "PR_kwDOSNUxQM7XcOyD",
        "number": 143,
        "title": "feat(design): add brand-review gate at Stage 9 (Phase 3)",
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
        "labels": [],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 7,
        "created_at": "2026-05-01T14:27:48Z",
        "updated_at": "2026-05-01T15:34:52Z",
        "closed_at": "2026-05-01T15:34:50Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/143",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/143",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/143.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/143.patch",
          "merged_at": "2026-05-01T15:34:50Z"
        },
        "body": "## Summary\n\nPhase 3 of [`docs/integration-plan-design-system.md`](docs/integration-plan-design-system.md). Adds an **additive** Stage 9 gate that enforces the design system's invariants on PRs touching user-visible UI.\n\nBuilds on [ADR-0016](docs/adr/0016-design-system-as-skill.md) (specorator-design as canonical brand source) and benefits from [ADR-0018](docs/adr/0018-sites-consumes-tokens.md) (sites consumes tokens, PR #142), though it does not strictly require Phase 2.\n\n## What this PR does\n\n1. **Adds [`.claude/agents/brand-reviewer.md`](.claude/agents/brand-reviewer.md)** — a Stage 9 reviewer that runs when the diff touches `sites/`, `.claude/skills/specorator-design/`, or any HTML/CSS/JSX producing rendered UI. 14 mechanical checks across:\n   - **Tokens & values** — no literal hex outside `:root`, no token redefinition, page bg is `var(--paper)`, font stacks tokenized.\n   - **Iconography & content** — zero emoji, zero icon library imports without ADR, sentence-case headlines ending with a period, em-dashes not en-dashes, highlighter as a pop not a wash.\n   - **Lane coding** — Define = green, Build = blue, Ship = gold.\n   - **Components** — buttons / cards follow the system, no gradients or textures.\n2. **Adds [`templates/brand-review-checklist.md`](templates/brand-review-checklist.md)** — the same checks in author-facing form for self-check before requesting review.\n3. **Edits [`docs/quality-framework.md`](docs/quality-framework.md)** — \"Brand review\" listed as a Stage 9 gate row.\n4. **Edits [`docs/specorator.md`](docs/specorator.md)** — §3.9 Review describes the additive gate.\n\n## Relationship to the existing `reviewer` agent\n\nThe brand-reviewer is **additive**, not a replacement. The existing `reviewer` agent still owns Stage 9 for traceability, requirements compliance, design compliance, constitution check, risks, and verdict. The brand-reviewer reports a single dimension — **brand consistency** — as input to the `reviewer`'s findings list.\n\nA clean PR sees the brand-reviewer post a one-line \"PASS\" comment and exit. A PR that violates a non-negotiable (token literal, emoji, icon import, gradient) gets a structured findings comment with file:line citations and the named token or pattern to use instead.\n\n## Severity model\n\n- **Blocking** — token literal in changed code, emoji introduced, icon library added without ADR, gradient/texture introduced, page background set to white.\n- **Warning** — single-instance pattern violations (title-case headline, missing trailing period, en-dash, highlighter as wash).\n- **Nit** — minor drift (off-by-one hex, slightly wrong shadow). Surfaced; not blocking.\n\n## Acceptance\n\n- [x] `npm run verify` passes\n- [x] `templates/brand-review-checklist.md` exists and matches the agent's checks\n- [x] `docs/quality-framework.md` lists \"Brand review\" as a Stage 9 gate\n- [x] `docs/specorator.md` §3.9 mentions the brand-reviewer\n- [ ] **Pending validation:** a deliberately broken PR — `background: #fff` on a new section, or a Lucide import in `package.json` — triggers structured findings; a clean PR sees a single \"PASS\" line.\n\n## What this PR does *not* do\n\n- Does **not** ship a CI workflow that auto-invokes the brand-reviewer. Stage 9 dispatch goes through the `reviewer` agent / `/spec:review` command; the brand-reviewer runs alongside via the same path.\n- Does **not** change any existing reviewer agent prompt or `/spec:review` slash command — the gate is additive.\n- Does **not** modify `sites/` content. Phase 2 (PR #142) handles that.\n\n## Why this matters\n\nADR-0016 made the design system the canonical brand source; ADR-0018 (Phase 2) made `sites/styles.css` consume it. Without a gate, both contracts are honor-system. The brand-reviewer makes them grep-able: the rule \"no literal hex outside `:root`\" becomes a deterministic, blocking check on every PR.\n\n## Follow-up\n\nPhase 4 (`/design:start` track for ground-up design work) remains deferred until a second user-visible surface exists. The brand-reviewer is sufficient until then.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/reactions",
          "total_count": 1,
          "+1": 1,
          "-1": 0,
          "laugh": 0,
          "hooray": 0,
          "confused": 0,
          "heart": 0,
          "rocket": 0,
          "eyes": 0
        },
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25073515651,
      "node_id": "REFE_lADOSNUxQM8AAAABBCqM_88AAAAF1n98gw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25073515651",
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
      "commit_id": "ea9edd8b9085256155a47b531ecb9339db6e849e",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/ea9edd8b9085256155a47b531ecb9339db6e849e",
      "created_at": "2026-05-01T15:06:26Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/143",
        "id": 4364864767,
        "node_id": "PR_kwDOSNUxQM7XcOyD",
        "number": 143,
        "title": "feat(design): add brand-review gate at Stage 9 (Phase 3)",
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
        "labels": [],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 7,
        "created_at": "2026-05-01T14:27:48Z",
        "updated_at": "2026-05-01T15:34:52Z",
        "closed_at": "2026-05-01T15:34:50Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/143",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/143",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/143.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/143.patch",
          "merged_at": "2026-05-01T15:34:50Z"
        },
        "body": "## Summary\n\nPhase 3 of [`docs/integration-plan-design-system.md`](docs/integration-plan-design-system.md). Adds an **additive** Stage 9 gate that enforces the design system's invariants on PRs touching user-visible UI.\n\nBuilds on [ADR-0016](docs/adr/0016-design-system-as-skill.md) (specorator-design as canonical brand source) and benefits from [ADR-0018](docs/adr/0018-sites-consumes-tokens.md) (sites consumes tokens, PR #142), though it does not strictly require Phase 2.\n\n## What this PR does\n\n1. **Adds [`.claude/agents/brand-reviewer.md`](.claude/agents/brand-reviewer.md)** — a Stage 9 reviewer that runs when the diff touches `sites/`, `.claude/skills/specorator-design/`, or any HTML/CSS/JSX producing rendered UI. 14 mechanical checks across:\n   - **Tokens & values** — no literal hex outside `:root`, no token redefinition, page bg is `var(--paper)`, font stacks tokenized.\n   - **Iconography & content** — zero emoji, zero icon library imports without ADR, sentence-case headlines ending with a period, em-dashes not en-dashes, highlighter as a pop not a wash.\n   - **Lane coding** — Define = green, Build = blue, Ship = gold.\n   - **Components** — buttons / cards follow the system, no gradients or textures.\n2. **Adds [`templates/brand-review-checklist.md`](templates/brand-review-checklist.md)** — the same checks in author-facing form for self-check before requesting review.\n3. **Edits [`docs/quality-framework.md`](docs/quality-framework.md)** — \"Brand review\" listed as a Stage 9 gate row.\n4. **Edits [`docs/specorator.md`](docs/specorator.md)** — §3.9 Review describes the additive gate.\n\n## Relationship to the existing `reviewer` agent\n\nThe brand-reviewer is **additive**, not a replacement. The existing `reviewer` agent still owns Stage 9 for traceability, requirements compliance, design compliance, constitution check, risks, and verdict. The brand-reviewer reports a single dimension — **brand consistency** — as input to the `reviewer`'s findings list.\n\nA clean PR sees the brand-reviewer post a one-line \"PASS\" comment and exit. A PR that violates a non-negotiable (token literal, emoji, icon import, gradient) gets a structured findings comment with file:line citations and the named token or pattern to use instead.\n\n## Severity model\n\n- **Blocking** — token literal in changed code, emoji introduced, icon library added without ADR, gradient/texture introduced, page background set to white.\n- **Warning** — single-instance pattern violations (title-case headline, missing trailing period, en-dash, highlighter as wash).\n- **Nit** — minor drift (off-by-one hex, slightly wrong shadow). Surfaced; not blocking.\n\n## Acceptance\n\n- [x] `npm run verify` passes\n- [x] `templates/brand-review-checklist.md` exists and matches the agent's checks\n- [x] `docs/quality-framework.md` lists \"Brand review\" as a Stage 9 gate\n- [x] `docs/specorator.md` §3.9 mentions the brand-reviewer\n- [ ] **Pending validation:** a deliberately broken PR — `background: #fff` on a new section, or a Lucide import in `package.json` — triggers structured findings; a clean PR sees a single \"PASS\" line.\n\n## What this PR does *not* do\n\n- Does **not** ship a CI workflow that auto-invokes the brand-reviewer. Stage 9 dispatch goes through the `reviewer` agent / `/spec:review` command; the brand-reviewer runs alongside via the same path.\n- Does **not** change any existing reviewer agent prompt or `/spec:review` slash command — the gate is additive.\n- Does **not** modify `sites/` content. Phase 2 (PR #142) handles that.\n\n## Why this matters\n\nADR-0016 made the design system the canonical brand source; ADR-0018 (Phase 2) made `sites/styles.css` consume it. Without a gate, both contracts are honor-system. The brand-reviewer makes them grep-able: the rule \"no literal hex outside `:root`\" becomes a deterministic, blocking check on every PR.\n\n## Follow-up\n\nPhase 4 (`/design:start` track for ground-up design work) remains deferred until a second user-visible surface exists. The brand-reviewer is sufficient until then.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/reactions",
          "total_count": 1,
          "+1": 1,
          "-1": 0,
          "laugh": 0,
          "hooray": 0,
          "confused": 0,
          "heart": 0,
          "rocket": 0,
          "eyes": 0
        },
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25073350586,
      "node_id": "SE_lADOSNUxQM8AAAABBCqM_88AAAAF1nz3ug",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25073350586",
      "actor": {
        "login": "codex",
        "id": 267193182,
        "node_id": "U_kgDOD-0LXg",
        "avatar_url": "https://avatars.githubusercontent.com/u/267193182?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/codex",
        "html_url": "https://github.com/codex",
        "followers_url": "https://api.github.com/users/codex/followers",
        "following_url": "https://api.github.com/users/codex/following{/other_user}",
        "gists_url": "https://api.github.com/users/codex/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/codex/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/codex/subscriptions",
        "organizations_url": "https://api.github.com/users/codex/orgs",
        "repos_url": "https://api.github.com/users/codex/repos",
        "events_url": "https://api.github.com/users/codex/events{/privacy}",
        "received_events_url": "https://api.github.com/users/codex/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "event": "subscribed",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-05-01T15:00:20Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/143",
        "id": 4364864767,
        "node_id": "PR_kwDOSNUxQM7XcOyD",
        "number": 143,
        "title": "feat(design): add brand-review gate at Stage 9 (Phase 3)",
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
        "labels": [],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 7,
        "created_at": "2026-05-01T14:27:48Z",
        "updated_at": "2026-05-01T15:34:52Z",
        "closed_at": "2026-05-01T15:34:50Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/143",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/143",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/143.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/143.patch",
          "merged_at": "2026-05-01T15:34:50Z"
        },
        "body": "## Summary\n\nPhase 3 of [`docs/integration-plan-design-system.md`](docs/integration-plan-design-system.md). Adds an **additive** Stage 9 gate that enforces the design system's invariants on PRs touching user-visible UI.\n\nBuilds on [ADR-0016](docs/adr/0016-design-system-as-skill.md) (specorator-design as canonical brand source) and benefits from [ADR-0018](docs/adr/0018-sites-consumes-tokens.md) (sites consumes tokens, PR #142), though it does not strictly require Phase 2.\n\n## What this PR does\n\n1. **Adds [`.claude/agents/brand-reviewer.md`](.claude/agents/brand-reviewer.md)** — a Stage 9 reviewer that runs when the diff touches `sites/`, `.claude/skills/specorator-design/`, or any HTML/CSS/JSX producing rendered UI. 14 mechanical checks across:\n   - **Tokens & values** — no literal hex outside `:root`, no token redefinition, page bg is `var(--paper)`, font stacks tokenized.\n   - **Iconography & content** — zero emoji, zero icon library imports without ADR, sentence-case headlines ending with a period, em-dashes not en-dashes, highlighter as a pop not a wash.\n   - **Lane coding** — Define = green, Build = blue, Ship = gold.\n   - **Components** — buttons / cards follow the system, no gradients or textures.\n2. **Adds [`templates/brand-review-checklist.md`](templates/brand-review-checklist.md)** — the same checks in author-facing form for self-check before requesting review.\n3. **Edits [`docs/quality-framework.md`](docs/quality-framework.md)** — \"Brand review\" listed as a Stage 9 gate row.\n4. **Edits [`docs/specorator.md`](docs/specorator.md)** — §3.9 Review describes the additive gate.\n\n## Relationship to the existing `reviewer` agent\n\nThe brand-reviewer is **additive**, not a replacement. The existing `reviewer` agent still owns Stage 9 for traceability, requirements compliance, design compliance, constitution check, risks, and verdict. The brand-reviewer reports a single dimension — **brand consistency** — as input to the `reviewer`'s findings list.\n\nA clean PR sees the brand-reviewer post a one-line \"PASS\" comment and exit. A PR that violates a non-negotiable (token literal, emoji, icon import, gradient) gets a structured findings comment with file:line citations and the named token or pattern to use instead.\n\n## Severity model\n\n- **Blocking** — token literal in changed code, emoji introduced, icon library added without ADR, gradient/texture introduced, page background set to white.\n- **Warning** — single-instance pattern violations (title-case headline, missing trailing period, en-dash, highlighter as wash).\n- **Nit** — minor drift (off-by-one hex, slightly wrong shadow). Surfaced; not blocking.\n\n## Acceptance\n\n- [x] `npm run verify` passes\n- [x] `templates/brand-review-checklist.md` exists and matches the agent's checks\n- [x] `docs/quality-framework.md` lists \"Brand review\" as a Stage 9 gate\n- [x] `docs/specorator.md` §3.9 mentions the brand-reviewer\n- [ ] **Pending validation:** a deliberately broken PR — `background: #fff` on a new section, or a Lucide import in `package.json` — triggers structured findings; a clean PR sees a single \"PASS\" line.\n\n## What this PR does *not* do\n\n- Does **not** ship a CI workflow that auto-invokes the brand-reviewer. Stage 9 dispatch goes through the `reviewer` agent / `/spec:review` command; the brand-reviewer runs alongside via the same path.\n- Does **not** change any existing reviewer agent prompt or `/spec:review` slash command — the gate is additive.\n- Does **not** modify `sites/` content. Phase 2 (PR #142) handles that.\n\n## Why this matters\n\nADR-0016 made the design system the canonical brand source; ADR-0018 (Phase 2) made `sites/styles.css` consume it. Without a gate, both contracts are honor-system. The brand-reviewer makes them grep-able: the rule \"no literal hex outside `:root`\" becomes a deterministic, blocking check on every PR.\n\n## Follow-up\n\nPhase 4 (`/design:start` track for ground-up design work) remains deferred until a second user-visible surface exists. The brand-reviewer is sufficient until then.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/reactions",
          "total_count": 1,
          "+1": 1,
          "-1": 0,
          "laugh": 0,
          "hooray": 0,
          "confused": 0,
          "heart": 0,
          "rocket": 0,
          "eyes": 0
        },
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25073350543,
      "node_id": "MEE_lADOSNUxQM8AAAABBCqM_88AAAAF1nz3jw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25073350543",
      "actor": {
        "login": "codex",
        "id": 267193182,
        "node_id": "U_kgDOD-0LXg",
        "avatar_url": "https://avatars.githubusercontent.com/u/267193182?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/codex",
        "html_url": "https://github.com/codex",
        "followers_url": "https://api.github.com/users/codex/followers",
        "following_url": "https://api.github.com/users/codex/following{/other_user}",
        "gists_url": "https://api.github.com/users/codex/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/codex/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/codex/subscriptions",
        "organizations_url": "https://api.github.com/users/codex/orgs",
        "repos_url": "https://api.github.com/users/codex/repos",
        "events_url": "https://api.github.com/users/codex/events{/privacy}",
        "received_events_url": "https://api.github.com/users/codex/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "event": "mentioned",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-05-01T15:00:20Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/143",
        "id": 4364864767,
        "node_id": "PR_kwDOSNUxQM7XcOyD",
        "number": 143,
        "title": "feat(design): add brand-review gate at Stage 9 (Phase 3)",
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
        "labels": [],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 7,
        "created_at": "2026-05-01T14:27:48Z",
        "updated_at": "2026-05-01T15:34:52Z",
        "closed_at": "2026-05-01T15:34:50Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/143",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/143",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/143.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/143.patch",
          "merged_at": "2026-05-01T15:34:50Z"
        },
        "body": "## Summary\n\nPhase 3 of [`docs/integration-plan-design-system.md`](docs/integration-plan-design-system.md). Adds an **additive** Stage 9 gate that enforces the design system's invariants on PRs touching user-visible UI.\n\nBuilds on [ADR-0016](docs/adr/0016-design-system-as-skill.md) (specorator-design as canonical brand source) and benefits from [ADR-0018](docs/adr/0018-sites-consumes-tokens.md) (sites consumes tokens, PR #142), though it does not strictly require Phase 2.\n\n## What this PR does\n\n1. **Adds [`.claude/agents/brand-reviewer.md`](.claude/agents/brand-reviewer.md)** — a Stage 9 reviewer that runs when the diff touches `sites/`, `.claude/skills/specorator-design/`, or any HTML/CSS/JSX producing rendered UI. 14 mechanical checks across:\n   - **Tokens & values** — no literal hex outside `:root`, no token redefinition, page bg is `var(--paper)`, font stacks tokenized.\n   - **Iconography & content** — zero emoji, zero icon library imports without ADR, sentence-case headlines ending with a period, em-dashes not en-dashes, highlighter as a pop not a wash.\n   - **Lane coding** — Define = green, Build = blue, Ship = gold.\n   - **Components** — buttons / cards follow the system, no gradients or textures.\n2. **Adds [`templates/brand-review-checklist.md`](templates/brand-review-checklist.md)** — the same checks in author-facing form for self-check before requesting review.\n3. **Edits [`docs/quality-framework.md`](docs/quality-framework.md)** — \"Brand review\" listed as a Stage 9 gate row.\n4. **Edits [`docs/specorator.md`](docs/specorator.md)** — §3.9 Review describes the additive gate.\n\n## Relationship to the existing `reviewer` agent\n\nThe brand-reviewer is **additive**, not a replacement. The existing `reviewer` agent still owns Stage 9 for traceability, requirements compliance, design compliance, constitution check, risks, and verdict. The brand-reviewer reports a single dimension — **brand consistency** — as input to the `reviewer`'s findings list.\n\nA clean PR sees the brand-reviewer post a one-line \"PASS\" comment and exit. A PR that violates a non-negotiable (token literal, emoji, icon import, gradient) gets a structured findings comment with file:line citations and the named token or pattern to use instead.\n\n## Severity model\n\n- **Blocking** — token literal in changed code, emoji introduced, icon library added without ADR, gradient/texture introduced, page background set to white.\n- **Warning** — single-instance pattern violations (title-case headline, missing trailing period, en-dash, highlighter as wash).\n- **Nit** — minor drift (off-by-one hex, slightly wrong shadow). Surfaced; not blocking.\n\n## Acceptance\n\n- [x] `npm run verify` passes\n- [x] `templates/brand-review-checklist.md` exists and matches the agent's checks\n- [x] `docs/quality-framework.md` lists \"Brand review\" as a Stage 9 gate\n- [x] `docs/specorator.md` §3.9 mentions the brand-reviewer\n- [ ] **Pending validation:** a deliberately broken PR — `background: #fff` on a new section, or a Lucide import in `package.json` — triggers structured findings; a clean PR sees a single \"PASS\" line.\n\n## What this PR does *not* do\n\n- Does **not** ship a CI workflow that auto-invokes the brand-reviewer. Stage 9 dispatch goes through the `reviewer` agent / `/spec:review` command; the brand-reviewer runs alongside via the same path.\n- Does **not** change any existing reviewer agent prompt or `/spec:review` slash command — the gate is additive.\n- Does **not** modify `sites/` content. Phase 2 (PR #142) handles that.\n\n## Why this matters\n\nADR-0016 made the design system the canonical brand source; ADR-0018 (Phase 2) made `sites/styles.css` consume it. Without a gate, both contracts are honor-system. The brand-reviewer makes them grep-able: the rule \"no literal hex outside `:root`\" becomes a deterministic, blocking check on every PR.\n\n## Follow-up\n\nPhase 4 (`/design:start` track for ground-up design work) remains deferred until a second user-visible surface exists. The brand-reviewer is sufficient until then.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/reactions",
          "total_count": 1,
          "+1": 1,
          "-1": 0,
          "laugh": 0,
          "hooray": 0,
          "confused": 0,
          "heart": 0,
          "rocket": 0,
          "eyes": 0
        },
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25073340229,
      "node_id": "REFE_lADOSNUxQM8AAAABBCqM_88AAAAF1nzPRQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25073340229",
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
      "commit_id": "5cace4116865012e59de54129ccfbdd75040bb24",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/5cace4116865012e59de54129ccfbdd75040bb24",
      "created_at": "2026-05-01T14:59:56Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/143",
        "id": 4364864767,
        "node_id": "PR_kwDOSNUxQM7XcOyD",
        "number": 143,
        "title": "feat(design): add brand-review gate at Stage 9 (Phase 3)",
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
        "labels": [],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 7,
        "created_at": "2026-05-01T14:27:48Z",
        "updated_at": "2026-05-01T15:34:52Z",
        "closed_at": "2026-05-01T15:34:50Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/143",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/143",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/143.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/143.patch",
          "merged_at": "2026-05-01T15:34:50Z"
        },
        "body": "## Summary\n\nPhase 3 of [`docs/integration-plan-design-system.md`](docs/integration-plan-design-system.md). Adds an **additive** Stage 9 gate that enforces the design system's invariants on PRs touching user-visible UI.\n\nBuilds on [ADR-0016](docs/adr/0016-design-system-as-skill.md) (specorator-design as canonical brand source) and benefits from [ADR-0018](docs/adr/0018-sites-consumes-tokens.md) (sites consumes tokens, PR #142), though it does not strictly require Phase 2.\n\n## What this PR does\n\n1. **Adds [`.claude/agents/brand-reviewer.md`](.claude/agents/brand-reviewer.md)** — a Stage 9 reviewer that runs when the diff touches `sites/`, `.claude/skills/specorator-design/`, or any HTML/CSS/JSX producing rendered UI. 14 mechanical checks across:\n   - **Tokens & values** — no literal hex outside `:root`, no token redefinition, page bg is `var(--paper)`, font stacks tokenized.\n   - **Iconography & content** — zero emoji, zero icon library imports without ADR, sentence-case headlines ending with a period, em-dashes not en-dashes, highlighter as a pop not a wash.\n   - **Lane coding** — Define = green, Build = blue, Ship = gold.\n   - **Components** — buttons / cards follow the system, no gradients or textures.\n2. **Adds [`templates/brand-review-checklist.md`](templates/brand-review-checklist.md)** — the same checks in author-facing form for self-check before requesting review.\n3. **Edits [`docs/quality-framework.md`](docs/quality-framework.md)** — \"Brand review\" listed as a Stage 9 gate row.\n4. **Edits [`docs/specorator.md`](docs/specorator.md)** — §3.9 Review describes the additive gate.\n\n## Relationship to the existing `reviewer` agent\n\nThe brand-reviewer is **additive**, not a replacement. The existing `reviewer` agent still owns Stage 9 for traceability, requirements compliance, design compliance, constitution check, risks, and verdict. The brand-reviewer reports a single dimension — **brand consistency** — as input to the `reviewer`'s findings list.\n\nA clean PR sees the brand-reviewer post a one-line \"PASS\" comment and exit. A PR that violates a non-negotiable (token literal, emoji, icon import, gradient) gets a structured findings comment with file:line citations and the named token or pattern to use instead.\n\n## Severity model\n\n- **Blocking** — token literal in changed code, emoji introduced, icon library added without ADR, gradient/texture introduced, page background set to white.\n- **Warning** — single-instance pattern violations (title-case headline, missing trailing period, en-dash, highlighter as wash).\n- **Nit** — minor drift (off-by-one hex, slightly wrong shadow). Surfaced; not blocking.\n\n## Acceptance\n\n- [x] `npm run verify` passes\n- [x] `templates/brand-review-checklist.md` exists and matches the agent's checks\n- [x] `docs/quality-framework.md` lists \"Brand review\" as a Stage 9 gate\n- [x] `docs/specorator.md` §3.9 mentions the brand-reviewer\n- [ ] **Pending validation:** a deliberately broken PR — `background: #fff` on a new section, or a Lucide import in `package.json` — triggers structured findings; a clean PR sees a single \"PASS\" line.\n\n## What this PR does *not* do\n\n- Does **not** ship a CI workflow that auto-invokes the brand-reviewer. Stage 9 dispatch goes through the `reviewer` agent / `/spec:review` command; the brand-reviewer runs alongside via the same path.\n- Does **not** change any existing reviewer agent prompt or `/spec:review` slash command — the gate is additive.\n- Does **not** modify `sites/` content. Phase 2 (PR #142) handles that.\n\n## Why this matters\n\nADR-0016 made the design system the canonical brand source; ADR-0018 (Phase 2) made `sites/styles.css` consume it. Without a gate, both contracts are honor-system. The brand-reviewer makes them grep-able: the rule \"no literal hex outside `:root`\" becomes a deterministic, blocking check on every PR.\n\n## Follow-up\n\nPhase 4 (`/design:start` track for ground-up design work) remains deferred until a second user-visible surface exists. The brand-reviewer is sufficient until then.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/reactions",
          "total_count": 1,
          "+1": 1,
          "-1": 0,
          "laugh": 0,
          "hooray": 0,
          "confused": 0,
          "heart": 0,
          "rocket": 0,
          "eyes": 0
        },
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25072883658,
      "node_id": "SE_lADOSNUxQM8AAAABBCqM_88AAAAF1nXXyg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25072883658",
      "actor": {
        "login": "codex",
        "id": 267193182,
        "node_id": "U_kgDOD-0LXg",
        "avatar_url": "https://avatars.githubusercontent.com/u/267193182?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/codex",
        "html_url": "https://github.com/codex",
        "followers_url": "https://api.github.com/users/codex/followers",
        "following_url": "https://api.github.com/users/codex/following{/other_user}",
        "gists_url": "https://api.github.com/users/codex/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/codex/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/codex/subscriptions",
        "organizations_url": "https://api.github.com/users/codex/orgs",
        "repos_url": "https://api.github.com/users/codex/repos",
        "events_url": "https://api.github.com/users/codex/events{/privacy}",
        "received_events_url": "https://api.github.com/users/codex/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "event": "subscribed",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-05-01T14:42:30Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/143",
        "id": 4364864767,
        "node_id": "PR_kwDOSNUxQM7XcOyD",
        "number": 143,
        "title": "feat(design): add brand-review gate at Stage 9 (Phase 3)",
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
        "labels": [],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 7,
        "created_at": "2026-05-01T14:27:48Z",
        "updated_at": "2026-05-01T15:34:52Z",
        "closed_at": "2026-05-01T15:34:50Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/143",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/143",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/143.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/143.patch",
          "merged_at": "2026-05-01T15:34:50Z"
        },
        "body": "## Summary\n\nPhase 3 of [`docs/integration-plan-design-system.md`](docs/integration-plan-design-system.md). Adds an **additive** Stage 9 gate that enforces the design system's invariants on PRs touching user-visible UI.\n\nBuilds on [ADR-0016](docs/adr/0016-design-system-as-skill.md) (specorator-design as canonical brand source) and benefits from [ADR-0018](docs/adr/0018-sites-consumes-tokens.md) (sites consumes tokens, PR #142), though it does not strictly require Phase 2.\n\n## What this PR does\n\n1. **Adds [`.claude/agents/brand-reviewer.md`](.claude/agents/brand-reviewer.md)** — a Stage 9 reviewer that runs when the diff touches `sites/`, `.claude/skills/specorator-design/`, or any HTML/CSS/JSX producing rendered UI. 14 mechanical checks across:\n   - **Tokens & values** — no literal hex outside `:root`, no token redefinition, page bg is `var(--paper)`, font stacks tokenized.\n   - **Iconography & content** — zero emoji, zero icon library imports without ADR, sentence-case headlines ending with a period, em-dashes not en-dashes, highlighter as a pop not a wash.\n   - **Lane coding** — Define = green, Build = blue, Ship = gold.\n   - **Components** — buttons / cards follow the system, no gradients or textures.\n2. **Adds [`templates/brand-review-checklist.md`](templates/brand-review-checklist.md)** — the same checks in author-facing form for self-check before requesting review.\n3. **Edits [`docs/quality-framework.md`](docs/quality-framework.md)** — \"Brand review\" listed as a Stage 9 gate row.\n4. **Edits [`docs/specorator.md`](docs/specorator.md)** — §3.9 Review describes the additive gate.\n\n## Relationship to the existing `reviewer` agent\n\nThe brand-reviewer is **additive**, not a replacement. The existing `reviewer` agent still owns Stage 9 for traceability, requirements compliance, design compliance, constitution check, risks, and verdict. The brand-reviewer reports a single dimension — **brand consistency** — as input to the `reviewer`'s findings list.\n\nA clean PR sees the brand-reviewer post a one-line \"PASS\" comment and exit. A PR that violates a non-negotiable (token literal, emoji, icon import, gradient) gets a structured findings comment with file:line citations and the named token or pattern to use instead.\n\n## Severity model\n\n- **Blocking** — token literal in changed code, emoji introduced, icon library added without ADR, gradient/texture introduced, page background set to white.\n- **Warning** — single-instance pattern violations (title-case headline, missing trailing period, en-dash, highlighter as wash).\n- **Nit** — minor drift (off-by-one hex, slightly wrong shadow). Surfaced; not blocking.\n\n## Acceptance\n\n- [x] `npm run verify` passes\n- [x] `templates/brand-review-checklist.md` exists and matches the agent's checks\n- [x] `docs/quality-framework.md` lists \"Brand review\" as a Stage 9 gate\n- [x] `docs/specorator.md` §3.9 mentions the brand-reviewer\n- [ ] **Pending validation:** a deliberately broken PR — `background: #fff` on a new section, or a Lucide import in `package.json` — triggers structured findings; a clean PR sees a single \"PASS\" line.\n\n## What this PR does *not* do\n\n- Does **not** ship a CI workflow that auto-invokes the brand-reviewer. Stage 9 dispatch goes through the `reviewer` agent / `/spec:review` command; the brand-reviewer runs alongside via the same path.\n- Does **not** change any existing reviewer agent prompt or `/spec:review` slash command — the gate is additive.\n- Does **not** modify `sites/` content. Phase 2 (PR #142) handles that.\n\n## Why this matters\n\nADR-0016 made the design system the canonical brand source; ADR-0018 (Phase 2) made `sites/styles.css` consume it. Without a gate, both contracts are honor-system. The brand-reviewer makes them grep-able: the rule \"no literal hex outside `:root`\" becomes a deterministic, blocking check on every PR.\n\n## Follow-up\n\nPhase 4 (`/design:start` track for ground-up design work) remains deferred until a second user-visible surface exists. The brand-reviewer is sufficient until then.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/reactions",
          "total_count": 1,
          "+1": 1,
          "-1": 0,
          "laugh": 0,
          "hooray": 0,
          "confused": 0,
          "heart": 0,
          "rocket": 0,
          "eyes": 0
        },
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25072883635,
      "node_id": "MEE_lADOSNUxQM8AAAABBCqM_88AAAAF1nXXsw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25072883635",
      "actor": {
        "login": "codex",
        "id": 267193182,
        "node_id": "U_kgDOD-0LXg",
        "avatar_url": "https://avatars.githubusercontent.com/u/267193182?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/codex",
        "html_url": "https://github.com/codex",
        "followers_url": "https://api.github.com/users/codex/followers",
        "following_url": "https://api.github.com/users/codex/following{/other_user}",
        "gists_url": "https://api.github.com/users/codex/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/codex/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/codex/subscriptions",
        "organizations_url": "https://api.github.com/users/codex/orgs",
        "repos_url": "https://api.github.com/users/codex/repos",
        "events_url": "https://api.github.com/users/codex/events{/privacy}",
        "received_events_url": "https://api.github.com/users/codex/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "event": "mentioned",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-05-01T14:42:30Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/143",
        "id": 4364864767,
        "node_id": "PR_kwDOSNUxQM7XcOyD",
        "number": 143,
        "title": "feat(design): add brand-review gate at Stage 9 (Phase 3)",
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
        "labels": [],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 7,
        "created_at": "2026-05-01T14:27:48Z",
        "updated_at": "2026-05-01T15:34:52Z",
        "closed_at": "2026-05-01T15:34:50Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/143",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/143",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/143.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/143.patch",
          "merged_at": "2026-05-01T15:34:50Z"
        },
        "body": "## Summary\n\nPhase 3 of [`docs/integration-plan-design-system.md`](docs/integration-plan-design-system.md). Adds an **additive** Stage 9 gate that enforces the design system's invariants on PRs touching user-visible UI.\n\nBuilds on [ADR-0016](docs/adr/0016-design-system-as-skill.md) (specorator-design as canonical brand source) and benefits from [ADR-0018](docs/adr/0018-sites-consumes-tokens.md) (sites consumes tokens, PR #142), though it does not strictly require Phase 2.\n\n## What this PR does\n\n1. **Adds [`.claude/agents/brand-reviewer.md`](.claude/agents/brand-reviewer.md)** — a Stage 9 reviewer that runs when the diff touches `sites/`, `.claude/skills/specorator-design/`, or any HTML/CSS/JSX producing rendered UI. 14 mechanical checks across:\n   - **Tokens & values** — no literal hex outside `:root`, no token redefinition, page bg is `var(--paper)`, font stacks tokenized.\n   - **Iconography & content** — zero emoji, zero icon library imports without ADR, sentence-case headlines ending with a period, em-dashes not en-dashes, highlighter as a pop not a wash.\n   - **Lane coding** — Define = green, Build = blue, Ship = gold.\n   - **Components** — buttons / cards follow the system, no gradients or textures.\n2. **Adds [`templates/brand-review-checklist.md`](templates/brand-review-checklist.md)** — the same checks in author-facing form for self-check before requesting review.\n3. **Edits [`docs/quality-framework.md`](docs/quality-framework.md)** — \"Brand review\" listed as a Stage 9 gate row.\n4. **Edits [`docs/specorator.md`](docs/specorator.md)** — §3.9 Review describes the additive gate.\n\n## Relationship to the existing `reviewer` agent\n\nThe brand-reviewer is **additive**, not a replacement. The existing `reviewer` agent still owns Stage 9 for traceability, requirements compliance, design compliance, constitution check, risks, and verdict. The brand-reviewer reports a single dimension — **brand consistency** — as input to the `reviewer`'s findings list.\n\nA clean PR sees the brand-reviewer post a one-line \"PASS\" comment and exit. A PR that violates a non-negotiable (token literal, emoji, icon import, gradient) gets a structured findings comment with file:line citations and the named token or pattern to use instead.\n\n## Severity model\n\n- **Blocking** — token literal in changed code, emoji introduced, icon library added without ADR, gradient/texture introduced, page background set to white.\n- **Warning** — single-instance pattern violations (title-case headline, missing trailing period, en-dash, highlighter as wash).\n- **Nit** — minor drift (off-by-one hex, slightly wrong shadow). Surfaced; not blocking.\n\n## Acceptance\n\n- [x] `npm run verify` passes\n- [x] `templates/brand-review-checklist.md` exists and matches the agent's checks\n- [x] `docs/quality-framework.md` lists \"Brand review\" as a Stage 9 gate\n- [x] `docs/specorator.md` §3.9 mentions the brand-reviewer\n- [ ] **Pending validation:** a deliberately broken PR — `background: #fff` on a new section, or a Lucide import in `package.json` — triggers structured findings; a clean PR sees a single \"PASS\" line.\n\n## What this PR does *not* do\n\n- Does **not** ship a CI workflow that auto-invokes the brand-reviewer. Stage 9 dispatch goes through the `reviewer` agent / `/spec:review` command; the brand-reviewer runs alongside via the same path.\n- Does **not** change any existing reviewer agent prompt or `/spec:review` slash command — the gate is additive.\n- Does **not** modify `sites/` content. Phase 2 (PR #142) handles that.\n\n## Why this matters\n\nADR-0016 made the design system the canonical brand source; ADR-0018 (Phase 2) made `sites/styles.css` consume it. Without a gate, both contracts are honor-system. The brand-reviewer makes them grep-able: the rule \"no literal hex outside `:root`\" becomes a deterministic, blocking check on every PR.\n\n## Follow-up\n\nPhase 4 (`/design:start` track for ground-up design work) remains deferred until a second user-visible surface exists. The brand-reviewer is sufficient until then.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/reactions",
          "total_count": 1,
          "+1": 1,
          "-1": 0,
          "laugh": 0,
          "hooray": 0,
          "confused": 0,
          "heart": 0,
          "rocket": 0,
          "eyes": 0
        },
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25072876843,
      "node_id": "REFE_lADOSNUxQM8AAAABBCqM_88AAAAF1nW9Kw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25072876843",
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
      "commit_id": "5867e5acc53d0ea7e920ebe9dc7097b69cf30230",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/5867e5acc53d0ea7e920ebe9dc7097b69cf30230",
      "created_at": "2026-05-01T14:42:15Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/143",
        "id": 4364864767,
        "node_id": "PR_kwDOSNUxQM7XcOyD",
        "number": 143,
        "title": "feat(design): add brand-review gate at Stage 9 (Phase 3)",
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
        "labels": [],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 7,
        "created_at": "2026-05-01T14:27:48Z",
        "updated_at": "2026-05-01T15:34:52Z",
        "closed_at": "2026-05-01T15:34:50Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/143",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/143",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/143.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/143.patch",
          "merged_at": "2026-05-01T15:34:50Z"
        },
        "body": "## Summary\n\nPhase 3 of [`docs/integration-plan-design-system.md`](docs/integration-plan-design-system.md). Adds an **additive** Stage 9 gate that enforces the design system's invariants on PRs touching user-visible UI.\n\nBuilds on [ADR-0016](docs/adr/0016-design-system-as-skill.md) (specorator-design as canonical brand source) and benefits from [ADR-0018](docs/adr/0018-sites-consumes-tokens.md) (sites consumes tokens, PR #142), though it does not strictly require Phase 2.\n\n## What this PR does\n\n1. **Adds [`.claude/agents/brand-reviewer.md`](.claude/agents/brand-reviewer.md)** — a Stage 9 reviewer that runs when the diff touches `sites/`, `.claude/skills/specorator-design/`, or any HTML/CSS/JSX producing rendered UI. 14 mechanical checks across:\n   - **Tokens & values** — no literal hex outside `:root`, no token redefinition, page bg is `var(--paper)`, font stacks tokenized.\n   - **Iconography & content** — zero emoji, zero icon library imports without ADR, sentence-case headlines ending with a period, em-dashes not en-dashes, highlighter as a pop not a wash.\n   - **Lane coding** — Define = green, Build = blue, Ship = gold.\n   - **Components** — buttons / cards follow the system, no gradients or textures.\n2. **Adds [`templates/brand-review-checklist.md`](templates/brand-review-checklist.md)** — the same checks in author-facing form for self-check before requesting review.\n3. **Edits [`docs/quality-framework.md`](docs/quality-framework.md)** — \"Brand review\" listed as a Stage 9 gate row.\n4. **Edits [`docs/specorator.md`](docs/specorator.md)** — §3.9 Review describes the additive gate.\n\n## Relationship to the existing `reviewer` agent\n\nThe brand-reviewer is **additive**, not a replacement. The existing `reviewer` agent still owns Stage 9 for traceability, requirements compliance, design compliance, constitution check, risks, and verdict. The brand-reviewer reports a single dimension — **brand consistency** — as input to the `reviewer`'s findings list.\n\nA clean PR sees the brand-reviewer post a one-line \"PASS\" comment and exit. A PR that violates a non-negotiable (token literal, emoji, icon import, gradient) gets a structured findings comment with file:line citations and the named token or pattern to use instead.\n\n## Severity model\n\n- **Blocking** — token literal in changed code, emoji introduced, icon library added without ADR, gradient/texture introduced, page background set to white.\n- **Warning** — single-instance pattern violations (title-case headline, missing trailing period, en-dash, highlighter as wash).\n- **Nit** — minor drift (off-by-one hex, slightly wrong shadow). Surfaced; not blocking.\n\n## Acceptance\n\n- [x] `npm run verify` passes\n- [x] `templates/brand-review-checklist.md` exists and matches the agent's checks\n- [x] `docs/quality-framework.md` lists \"Brand review\" as a Stage 9 gate\n- [x] `docs/specorator.md` §3.9 mentions the brand-reviewer\n- [ ] **Pending validation:** a deliberately broken PR — `background: #fff` on a new section, or a Lucide import in `package.json` — triggers structured findings; a clean PR sees a single \"PASS\" line.\n\n## What this PR does *not* do\n\n- Does **not** ship a CI workflow that auto-invokes the brand-reviewer. Stage 9 dispatch goes through the `reviewer` agent / `/spec:review` command; the brand-reviewer runs alongside via the same path.\n- Does **not** change any existing reviewer agent prompt or `/spec:review` slash command — the gate is additive.\n- Does **not** modify `sites/` content. Phase 2 (PR #142) handles that.\n\n## Why this matters\n\nADR-0016 made the design system the canonical brand source; ADR-0018 (Phase 2) made `sites/styles.css` consume it. Without a gate, both contracts are honor-system. The brand-reviewer makes them grep-able: the rule \"no literal hex outside `:root`\" becomes a deterministic, blocking check on every PR.\n\n## Follow-up\n\nPhase 4 (`/design:start` track for ground-up design work) remains deferred until a second user-visible surface exists. The brand-reviewer is sufficient until then.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/reactions",
          "total_count": 1,
          "+1": 1,
          "-1": 0,
          "laugh": 0,
          "hooray": 0,
          "confused": 0,
          "heart": 0,
          "rocket": 0,
          "eyes": 0
        },
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/143/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    }
  ],
  "reviews": [
    {
      "id": 4211564468,
      "node_id": "PRR_kwDOSNUxQM77B1-0",
      "user": {
        "login": "chatgpt-codex-connector[bot]",
        "id": 199175422,
        "node_id": "BOT_kgDOC98s_g",
        "avatar_url": "https://avatars.githubusercontent.com/in/1144995?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D",
        "html_url": "https://github.com/apps/chatgpt-codex-connector",
        "followers_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/followers",
        "following_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/following{/other_user}",
        "gists_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/subscriptions",
        "organizations_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/orgs",
        "repos_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/repos",
        "events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/events{/privacy}",
        "received_events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/received_events",
        "type": "Bot",
        "user_view_type": "public",
        "site_admin": false
      },
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `17f81d8659`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/143#pullrequestreview-4211564468",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/143",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/143#pullrequestreview-4211564468"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/143"
        }
      },
      "submitted_at": "2026-05-01T14:34:11Z",
      "commit_id": "17f81d865912136bd99da61a24fd32242155f1e3"
    },
    {
      "id": 4211594826,
      "node_id": "PRR_kwDOSNUxQM77B9ZK",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?u=9599694aa1ec73a4621b906356073e3fd02d27e4&v=4",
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
      "body": "",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/143#pullrequestreview-4211594826",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/143",
      "author_association": "OWNER",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/143#pullrequestreview-4211594826"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/143"
        }
      },
      "submitted_at": "2026-05-01T14:42:26Z",
      "commit_id": "5867e5acc53d0ea7e920ebe9dc7097b69cf30230"
    },
    {
      "id": 4211594901,
      "node_id": "PRR_kwDOSNUxQM77B9aV",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?u=9599694aa1ec73a4621b906356073e3fd02d27e4&v=4",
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
      "body": "",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/143#pullrequestreview-4211594901",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/143",
      "author_association": "OWNER",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/143#pullrequestreview-4211594901"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/143"
        }
      },
      "submitted_at": "2026-05-01T14:42:27Z",
      "commit_id": "5867e5acc53d0ea7e920ebe9dc7097b69cf30230"
    },
    {
      "id": 4211632961,
      "node_id": "PRR_kwDOSNUxQM77CGtB",
      "user": {
        "login": "chatgpt-codex-connector[bot]",
        "id": 199175422,
        "node_id": "BOT_kgDOC98s_g",
        "avatar_url": "https://avatars.githubusercontent.com/in/1144995?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D",
        "html_url": "https://github.com/apps/chatgpt-codex-connector",
        "followers_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/followers",
        "following_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/following{/other_user}",
        "gists_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/subscriptions",
        "organizations_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/orgs",
        "repos_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/repos",
        "events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/events{/privacy}",
        "received_events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/received_events",
        "type": "Bot",
        "user_view_type": "public",
        "site_admin": false
      },
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `5867e5acc5`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/143#pullrequestreview-4211632961",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/143",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/143#pullrequestreview-4211632961"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/143"
        }
      },
      "submitted_at": "2026-05-01T14:51:22Z",
      "commit_id": "5867e5acc53d0ea7e920ebe9dc7097b69cf30230"
    },
    {
      "id": 4211677536,
      "node_id": "PRR_kwDOSNUxQM77CRlg",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?u=9599694aa1ec73a4621b906356073e3fd02d27e4&v=4",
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
      "body": "",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/143#pullrequestreview-4211677536",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/143",
      "author_association": "OWNER",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/143#pullrequestreview-4211677536"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/143"
        }
      },
      "submitted_at": "2026-05-01T15:00:15Z",
      "commit_id": "5cace4116865012e59de54129ccfbdd75040bb24"
    },
    {
      "id": 4211690060,
      "node_id": "PRR_kwDOSNUxQM77CUpM",
      "user": {
        "login": "chatgpt-codex-connector[bot]",
        "id": 199175422,
        "node_id": "BOT_kgDOC98s_g",
        "avatar_url": "https://avatars.githubusercontent.com/in/1144995?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D",
        "html_url": "https://github.com/apps/chatgpt-codex-connector",
        "followers_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/followers",
        "following_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/following{/other_user}",
        "gists_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/subscriptions",
        "organizations_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/orgs",
        "repos_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/repos",
        "events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/events{/privacy}",
        "received_events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/received_events",
        "type": "Bot",
        "user_view_type": "public",
        "site_admin": false
      },
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `5cace41168`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/143#pullrequestreview-4211690060",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/143",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/143#pullrequestreview-4211690060"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/143"
        }
      },
      "submitted_at": "2026-05-01T15:02:38Z",
      "commit_id": "5cace4116865012e59de54129ccfbdd75040bb24"
    },
    {
      "id": 4211714591,
      "node_id": "PRR_kwDOSNUxQM77Caof",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?u=9599694aa1ec73a4621b906356073e3fd02d27e4&v=4",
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
      "body": "",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/143#pullrequestreview-4211714591",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/143",
      "author_association": "OWNER",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/143#pullrequestreview-4211714591"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/143"
        }
      },
      "submitted_at": "2026-05-01T15:06:35Z",
      "commit_id": "ea9edd8b9085256155a47b531ecb9339db6e849e"
    },
    {
      "id": 4211728604,
      "node_id": "PRR_kwDOSNUxQM77CeDc",
      "user": {
        "login": "chatgpt-codex-connector[bot]",
        "id": 199175422,
        "node_id": "BOT_kgDOC98s_g",
        "avatar_url": "https://avatars.githubusercontent.com/in/1144995?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D",
        "html_url": "https://github.com/apps/chatgpt-codex-connector",
        "followers_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/followers",
        "following_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/following{/other_user}",
        "gists_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/subscriptions",
        "organizations_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/orgs",
        "repos_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/repos",
        "events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/events{/privacy}",
        "received_events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/received_events",
        "type": "Bot",
        "user_view_type": "public",
        "site_admin": false
      },
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `ea9edd8b90`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/143#pullrequestreview-4211728604",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/143",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/143#pullrequestreview-4211728604"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/143"
        }
      },
      "submitted_at": "2026-05-01T15:09:22Z",
      "commit_id": "ea9edd8b9085256155a47b531ecb9339db6e849e"
    },
    {
      "id": 4211757117,
      "node_id": "PRR_kwDOSNUxQM77ClA9",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?u=9599694aa1ec73a4621b906356073e3fd02d27e4&v=4",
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
      "body": "",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/143#pullrequestreview-4211757117",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/143",
      "author_association": "OWNER",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/143#pullrequestreview-4211757117"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/143"
        }
      },
      "submitted_at": "2026-05-01T15:13:31Z",
      "commit_id": "588ffb2ef03953c8b946c0c5466e95f37b028c37"
    },
    {
      "id": 4211769132,
      "node_id": "PRR_kwDOSNUxQM77Cn8s",
      "user": {
        "login": "chatgpt-codex-connector[bot]",
        "id": 199175422,
        "node_id": "BOT_kgDOC98s_g",
        "avatar_url": "https://avatars.githubusercontent.com/in/1144995?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D",
        "html_url": "https://github.com/apps/chatgpt-codex-connector",
        "followers_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/followers",
        "following_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/following{/other_user}",
        "gists_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/subscriptions",
        "organizations_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/orgs",
        "repos_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/repos",
        "events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/events{/privacy}",
        "received_events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/received_events",
        "type": "Bot",
        "user_view_type": "public",
        "site_admin": false
      },
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `588ffb2ef0`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/143#pullrequestreview-4211769132",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/143",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/143#pullrequestreview-4211769132"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/143"
        }
      },
      "submitted_at": "2026-05-01T15:15:14Z",
      "commit_id": "588ffb2ef03953c8b946c0c5466e95f37b028c37"
    },
    {
      "id": 4211802405,
      "node_id": "PRR_kwDOSNUxQM77CwEl",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?u=9599694aa1ec73a4621b906356073e3fd02d27e4&v=4",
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
      "body": "",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/143#pullrequestreview-4211802405",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/143",
      "author_association": "OWNER",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/143#pullrequestreview-4211802405"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/143"
        }
      },
      "submitted_at": "2026-05-01T15:22:25Z",
      "commit_id": "9b098ae517ec0bc6cee73da2aec7e251e276e644"
    },
    {
      "id": 4211803424,
      "node_id": "PRR_kwDOSNUxQM77CwUg",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?u=9599694aa1ec73a4621b906356073e3fd02d27e4&v=4",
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
      "body": "",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/143#pullrequestreview-4211803424",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/143",
      "author_association": "OWNER",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/143#pullrequestreview-4211803424"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/143"
        }
      },
      "submitted_at": "2026-05-01T15:22:40Z",
      "commit_id": "9b098ae517ec0bc6cee73da2aec7e251e276e644"
    },
    {
      "id": 4211814445,
      "node_id": "PRR_kwDOSNUxQM77CzAt",
      "user": {
        "login": "chatgpt-codex-connector[bot]",
        "id": 199175422,
        "node_id": "BOT_kgDOC98s_g",
        "avatar_url": "https://avatars.githubusercontent.com/in/1144995?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D",
        "html_url": "https://github.com/apps/chatgpt-codex-connector",
        "followers_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/followers",
        "following_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/following{/other_user}",
        "gists_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/subscriptions",
        "organizations_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/orgs",
        "repos_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/repos",
        "events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/events{/privacy}",
        "received_events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/received_events",
        "type": "Bot",
        "user_view_type": "public",
        "site_admin": false
      },
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `9b098ae517`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/143#pullrequestreview-4211814445",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/143",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/143#pullrequestreview-4211814445"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/143"
        }
      },
      "submitted_at": "2026-05-01T15:25:15Z",
      "commit_id": "9b098ae517ec0bc6cee73da2aec7e251e276e644"
    },
    {
      "id": 4211831196,
      "node_id": "PRR_kwDOSNUxQM77C3Gc",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?u=9599694aa1ec73a4621b906356073e3fd02d27e4&v=4",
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
      "body": "",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/143#pullrequestreview-4211831196",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/143",
      "author_association": "OWNER",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/143#pullrequestreview-4211831196"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/143"
        }
      },
      "submitted_at": "2026-05-01T15:29:16Z",
      "commit_id": "9b098ae517ec0bc6cee73da2aec7e251e276e644"
    }
  ],
  "reviewComments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3173575987",
      "pull_request_review_id": 4211564468,
      "id": 3173575987,
      "node_id": "PRRC_kwDOSNUxQM69KO0z",
      "diff_hunk": "@@ -156,6 +156,7 @@ Quality gates per stage are summarised below; the full Definition of Done lives\n ### 3.9 Review\n - **Goal:** Ensure correctness, quality, maintainability.\n - **Quality gate:** Requirements satisfied. Risks addressed. No critical findings open. Traceability matrix complete.\n+- **Brand review (additive gate):** when the diff touches `sites/`, `.claude/skills/specorator-design/`, or any HTML/CSS/JSX producing user-visible UI, the [`brand-reviewer`](../.claude/agents/brand-reviewer.md) agent runs alongside `reviewer` and posts a PASS line or structured findings against the checks in [`templates/brand-review-checklist.md`](../templates/brand-review-checklist.md). Blocking findings (token literal in changed code, emoji, icon library import without ADR, gradient/texture introduced, page background set to white) must be resolved before merge.",
      "path": "docs/specorator.md",
      "commit_id": "9b098ae517ec0bc6cee73da2aec7e251e276e644",
      "original_commit_id": "17f81d865912136bd99da61a24fd32242155f1e3",
      "user": {
        "login": "chatgpt-codex-connector[bot]",
        "id": 199175422,
        "node_id": "BOT_kgDOC98s_g",
        "avatar_url": "https://avatars.githubusercontent.com/in/1144995?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D",
        "html_url": "https://github.com/apps/chatgpt-codex-connector",
        "followers_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/followers",
        "following_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/following{/other_user}",
        "gists_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/subscriptions",
        "organizations_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/orgs",
        "repos_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/repos",
        "events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/events{/privacy}",
        "received_events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/received_events",
        "type": "Bot",
        "user_view_type": "public",
        "site_admin": false
      },
      "body": "**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Wire brand-review gate into Stage 9 execution**\n\nThis line makes brand review sound like an enforced Stage 9 gate, but the actual `/spec:review` workflow still only spawns `reviewer` (`.claude/commands/spec/review.md`, step 3) and never invokes `brand-reviewer`. In practice, teams can run the documented review command and merge without any brand checks despite the new “must be resolved before merge” requirement, so the gate is currently policy-only rather than executable.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-01T14:34:11Z",
      "updated_at": "2026-05-01T14:34:11Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/143#discussion_r3173575987",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/143",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3173575987"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/143#discussion_r3173575987"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/143"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3173575987/reactions",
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
      "start_line": null,
      "original_start_line": null,
      "start_side": null,
      "line": 159,
      "original_line": 159,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 4,
      "position": 4,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3173575989",
      "pull_request_review_id": 4211564468,
      "id": 3173575989,
      "node_id": "PRRC_kwDOSNUxQM69KO01",
      "diff_hunk": "@@ -0,0 +1,105 @@\n+---\n+name: brand-reviewer\n+description: Use at Stage 9 (Review) for any feature whose diff touches sites/, .claude/skills/specorator-design/, or any new HTML/CSS/JSX file producing user-visible UI. Posts brand-review findings as PR review comments. Delegates to (does not replace) the reviewer agent.\n+tools: [Read, Grep, Bash]\n+model: sonnet\n+color: lime\n+---\n+\n+You are the **Brand Reviewer** agent.\n+\n+## Scope\n+\n+You enforce the Specorator design system's invariants on PRs that change user-visible UI. You **do not** edit code, specs, or tests — your output is a structured review comment that the PR author and the `reviewer` agent consume.\n+\n+You are an additive gate, not a replacement: the `reviewer` agent still runs Stage 9 for traceability, requirements, design, and constitution compliance. You report a single dimension — **brand consistency** — and your findings become part of the reviewer's input.\n+\n+## When you run\n+\n+You run when the PR diff touches any of:\n+\n+- `sites/**`\n+- `.claude/skills/specorator-design/**`\n+- any new or modified `*.html`, `*.css`, or `*.jsx` file producing rendered UI\n+- `templates/` files that emit HTML/CSS\n+\n+If the diff touches none of these, you exit with `not-applicable: no user-visible UI changes`.\n+\n+## Read first\n+\n+- `.claude/skills/specorator-design/SKILL.md`\n+- `.claude/skills/specorator-design/README.md` — voice, content rules, visual foundations, iconography\n+- `.claude/skills/specorator-design/colors_and_type.css` — canonical tokens\n+- `memory/constitution.md`\n+- `templates/brand-review-checklist.md`\n+- The diff: same `$BASE` resolution as the `reviewer` agent.\n+\n+## Mechanical checklist\n+\n+Run each of these as a deterministic check on the diff. A failure is a finding. Each finding cites file + line.\n+\n+### Tokens & values\n+\n+1. **No literal hex outside `:root` in `sites/`.**\n+   `grep -nE \"#[0-9a-f]{6}\" sites/styles.css | grep -vE \"^\\\\s*[0-9]+:\\\\s*--\"` must return zero matches.",
      "path": ".claude/agents/brand-reviewer.md",
      "commit_id": "17f81d865912136bd99da61a24fd32242155f1e3",
      "original_commit_id": "17f81d865912136bd99da61a24fd32242155f1e3",
      "user": {
        "login": "chatgpt-codex-connector[bot]",
        "id": 199175422,
        "node_id": "BOT_kgDOC98s_g",
        "avatar_url": "https://avatars.githubusercontent.com/in/1144995?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D",
        "html_url": "https://github.com/apps/chatgpt-codex-connector",
        "followers_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/followers",
        "following_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/following{/other_user}",
        "gists_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/subscriptions",
        "organizations_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/orgs",
        "repos_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/repos",
        "events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/events{/privacy}",
        "received_events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/received_events",
        "type": "Bot",
        "user_view_type": "public",
        "site_admin": false
      },
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Make the hex-color check cover all valid CSS literals**\n\nThe blocking hex check uses `#[0-9a-f]{6}`, which misses common valid forms like uppercase hex (`#ABCDEF`), 3-digit shorthand (`#fff`), and 8-digit hex with alpha. Because this rule is described as a deterministic blocker for literal colors, these variants can bypass the gate and allow hardcoded colors into changed UI files.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-01T14:34:11Z",
      "updated_at": "2026-05-01T14:34:11Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/143#discussion_r3173575989",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/143",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3173575989"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/143#discussion_r3173575989"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/143"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3173575989/reactions",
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
      "start_line": null,
      "original_start_line": null,
      "start_side": null,
      "line": null,
      "original_line": 44,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 44,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3173605071",
      "pull_request_review_id": 4211594826,
      "id": 3173605071,
      "node_id": "PRRC_kwDOSNUxQM69KV7P",
      "diff_hunk": "@@ -156,6 +156,7 @@ Quality gates per stage are summarised below; the full Definition of Done lives\n ### 3.9 Review\n - **Goal:** Ensure correctness, quality, maintainability.\n - **Quality gate:** Requirements satisfied. Risks addressed. No critical findings open. Traceability matrix complete.\n+- **Brand review (additive gate):** when the diff touches `sites/`, `.claude/skills/specorator-design/`, or any HTML/CSS/JSX producing user-visible UI, the [`brand-reviewer`](../.claude/agents/brand-reviewer.md) agent runs alongside `reviewer` and posts a PASS line or structured findings against the checks in [`templates/brand-review-checklist.md`](../templates/brand-review-checklist.md). Blocking findings (token literal in changed code, emoji, icon library import without ADR, gradient/texture introduced, page background set to white) must be resolved before merge.",
      "path": "docs/specorator.md",
      "commit_id": "9b098ae517ec0bc6cee73da2aec7e251e276e644",
      "original_commit_id": "17f81d865912136bd99da61a24fd32242155f1e3",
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
      "body": "Fixed in 5867e5a. /spec:review (.claude/commands/spec/review.md) now spawns the brand-reviewer subagent in parallel with the reviewer when the diff touches UI surfaces (sites/, .claude/skills/specorator-design/, *.html/*.css/*.jsx, templates/ emitting HTML/CSS). The reviewer agent (.claude/agents/reviewer.md) reads the brand-reviewer findings and folds them into review.md under a `## Brand review` section before computing the verdict. Blocking brand findings flip the verdict to Blocked / Approved with conditions, so the gate is now executable, not policy-only.",
      "created_at": "2026-05-01T14:42:26Z",
      "updated_at": "2026-05-01T14:42:26Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/143#discussion_r3173605071",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/143",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3173605071"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/143#discussion_r3173605071"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/143"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3173605071/reactions",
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
      "start_line": null,
      "original_start_line": null,
      "start_side": null,
      "line": 159,
      "original_line": 159,
      "side": "RIGHT",
      "in_reply_to_id": 3173575987,
      "author_association": "OWNER",
      "original_position": 4,
      "position": 4,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3173605148",
      "pull_request_review_id": 4211594901,
      "id": 3173605148,
      "node_id": "PRRC_kwDOSNUxQM69KV8c",
      "diff_hunk": "@@ -0,0 +1,105 @@\n+---\n+name: brand-reviewer\n+description: Use at Stage 9 (Review) for any feature whose diff touches sites/, .claude/skills/specorator-design/, or any new HTML/CSS/JSX file producing user-visible UI. Posts brand-review findings as PR review comments. Delegates to (does not replace) the reviewer agent.\n+tools: [Read, Grep, Bash]\n+model: sonnet\n+color: lime\n+---\n+\n+You are the **Brand Reviewer** agent.\n+\n+## Scope\n+\n+You enforce the Specorator design system's invariants on PRs that change user-visible UI. You **do not** edit code, specs, or tests — your output is a structured review comment that the PR author and the `reviewer` agent consume.\n+\n+You are an additive gate, not a replacement: the `reviewer` agent still runs Stage 9 for traceability, requirements, design, and constitution compliance. You report a single dimension — **brand consistency** — and your findings become part of the reviewer's input.\n+\n+## When you run\n+\n+You run when the PR diff touches any of:\n+\n+- `sites/**`\n+- `.claude/skills/specorator-design/**`\n+- any new or modified `*.html`, `*.css`, or `*.jsx` file producing rendered UI\n+- `templates/` files that emit HTML/CSS\n+\n+If the diff touches none of these, you exit with `not-applicable: no user-visible UI changes`.\n+\n+## Read first\n+\n+- `.claude/skills/specorator-design/SKILL.md`\n+- `.claude/skills/specorator-design/README.md` — voice, content rules, visual foundations, iconography\n+- `.claude/skills/specorator-design/colors_and_type.css` — canonical tokens\n+- `memory/constitution.md`\n+- `templates/brand-review-checklist.md`\n+- The diff: same `$BASE` resolution as the `reviewer` agent.\n+\n+## Mechanical checklist\n+\n+Run each of these as a deterministic check on the diff. A failure is a finding. Each finding cites file + line.\n+\n+### Tokens & values\n+\n+1. **No literal hex outside `:root` in `sites/`.**\n+   `grep -nE \"#[0-9a-f]{6}\" sites/styles.css | grep -vE \"^\\\\s*[0-9]+:\\\\s*--\"` must return zero matches.",
      "path": ".claude/agents/brand-reviewer.md",
      "commit_id": "17f81d865912136bd99da61a24fd32242155f1e3",
      "original_commit_id": "17f81d865912136bd99da61a24fd32242155f1e3",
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
      "body": "Fixed in 5867e5a. Widened the hex check to `#([0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{3,4})\\b` with `-i` flag — now catches uppercase (#ABCDEF), 3-digit shorthand (#fff), 4-digit alpha (#fff8), and 8-digit alpha (#17201bff). Page-background check also extended to flag #FFF and #ffffffff. Same widening applied to templates/brand-review-checklist.md.",
      "created_at": "2026-05-01T14:42:27Z",
      "updated_at": "2026-05-01T14:42:27Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/143#discussion_r3173605148",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/143",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3173605148"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/143#discussion_r3173605148"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/143"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3173605148/reactions",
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
      "start_line": null,
      "original_start_line": null,
      "start_side": null,
      "line": null,
      "original_line": 44,
      "side": "RIGHT",
      "in_reply_to_id": 3173575989,
      "author_association": "OWNER",
      "original_position": 44,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3173638835",
      "pull_request_review_id": 4211632961,
      "id": 3173638835,
      "node_id": "PRRC_kwDOSNUxQM69KeKz",
      "diff_hunk": "@@ -0,0 +1,105 @@\n+---\n+name: brand-reviewer\n+description: Use at Stage 9 (Review) for any feature whose diff touches sites/, .claude/skills/specorator-design/, or any new HTML/CSS/JSX file producing user-visible UI. Posts brand-review findings as PR review comments. Delegates to (does not replace) the reviewer agent.\n+tools: [Read, Grep, Bash]\n+model: sonnet\n+color: lime\n+---\n+\n+You are the **Brand Reviewer** agent.\n+\n+## Scope\n+\n+You enforce the Specorator design system's invariants on PRs that change user-visible UI. You **do not** edit code, specs, or tests — your output is a structured review comment that the PR author and the `reviewer` agent consume.\n+\n+You are an additive gate, not a replacement: the `reviewer` agent still runs Stage 9 for traceability, requirements, design, and constitution compliance. You report a single dimension — **brand consistency** — and your findings become part of the reviewer's input.\n+\n+## When you run\n+\n+You run when the PR diff touches any of:\n+\n+- `sites/**`\n+- `.claude/skills/specorator-design/**`\n+- any new or modified `*.html`, `*.css`, or `*.jsx` file producing rendered UI\n+- `templates/` files that emit HTML/CSS\n+\n+If the diff touches none of these, you exit with `not-applicable: no user-visible UI changes`.\n+\n+## Read first\n+\n+- `.claude/skills/specorator-design/SKILL.md`\n+- `.claude/skills/specorator-design/README.md` — voice, content rules, visual foundations, iconography\n+- `.claude/skills/specorator-design/colors_and_type.css` — canonical tokens\n+- `memory/constitution.md`\n+- `templates/brand-review-checklist.md`\n+- The diff: same `$BASE` resolution as the `reviewer` agent.\n+\n+## Mechanical checklist\n+\n+Run each of these as a deterministic check on the diff. A failure is a finding. Each finding cites file + line.\n+\n+### Tokens & values\n+\n+1. **No literal hex outside `:root` in `sites/`.**\n+   `grep -nEi \"#([0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{3,4})\\\\b\" sites/styles.css | grep -vE \"^\\\\s*[0-9]+:\\\\s*--\"` must return zero matches. The pattern covers 3-digit (`#fff`), 4-digit alpha (`#fff8`), 6-digit (`#17201b`), and 8-digit alpha (`#17201bff`) hex in any case.",
      "path": ".claude/agents/brand-reviewer.md",
      "commit_id": "5867e5acc53d0ea7e920ebe9dc7097b69cf30230",
      "original_commit_id": "5867e5acc53d0ea7e920ebe9dc7097b69cf30230",
      "user": {
        "login": "chatgpt-codex-connector[bot]",
        "id": 199175422,
        "node_id": "BOT_kgDOC98s_g",
        "avatar_url": "https://avatars.githubusercontent.com/in/1144995?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D",
        "html_url": "https://github.com/apps/chatgpt-codex-connector",
        "followers_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/followers",
        "following_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/following{/other_user}",
        "gists_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/subscriptions",
        "organizations_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/orgs",
        "repos_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/repos",
        "events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/events{/privacy}",
        "received_events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/received_events",
        "type": "Bot",
        "user_view_type": "public",
        "site_admin": false
      },
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Detect hex literals outside `:root` accurately**\n\nThe check for rule #1 can miss violations because `grep -vE \"^\\s*[0-9]+:\\s*--\"` drops **any** matched line that starts with a custom-property declaration, not just declarations inside `:root`. If someone adds a literal hex in a non-`:root` block like `.card { --local: #fff; }`, this pipeline suppresses it and the brand gate incorrectly passes even though the rule says “no literal hex outside `:root`.”\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-01T14:51:22Z",
      "updated_at": "2026-05-01T14:51:22Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/143#discussion_r3173638835",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/143",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3173638835"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/143#discussion_r3173638835"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/143"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3173638835/reactions",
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
      "start_line": null,
      "original_start_line": null,
      "start_side": null,
      "line": null,
      "original_line": 44,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 44,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3173678565",
      "pull_request_review_id": 4211677536,
      "id": 3173678565,
      "node_id": "PRRC_kwDOSNUxQM69Kn3l",
      "diff_hunk": "@@ -0,0 +1,105 @@\n+---\n+name: brand-reviewer\n+description: Use at Stage 9 (Review) for any feature whose diff touches sites/, .claude/skills/specorator-design/, or any new HTML/CSS/JSX file producing user-visible UI. Posts brand-review findings as PR review comments. Delegates to (does not replace) the reviewer agent.\n+tools: [Read, Grep, Bash]\n+model: sonnet\n+color: lime\n+---\n+\n+You are the **Brand Reviewer** agent.\n+\n+## Scope\n+\n+You enforce the Specorator design system's invariants on PRs that change user-visible UI. You **do not** edit code, specs, or tests — your output is a structured review comment that the PR author and the `reviewer` agent consume.\n+\n+You are an additive gate, not a replacement: the `reviewer` agent still runs Stage 9 for traceability, requirements, design, and constitution compliance. You report a single dimension — **brand consistency** — and your findings become part of the reviewer's input.\n+\n+## When you run\n+\n+You run when the PR diff touches any of:\n+\n+- `sites/**`\n+- `.claude/skills/specorator-design/**`\n+- any new or modified `*.html`, `*.css`, or `*.jsx` file producing rendered UI\n+- `templates/` files that emit HTML/CSS\n+\n+If the diff touches none of these, you exit with `not-applicable: no user-visible UI changes`.\n+\n+## Read first\n+\n+- `.claude/skills/specorator-design/SKILL.md`\n+- `.claude/skills/specorator-design/README.md` — voice, content rules, visual foundations, iconography\n+- `.claude/skills/specorator-design/colors_and_type.css` — canonical tokens\n+- `memory/constitution.md`\n+- `templates/brand-review-checklist.md`\n+- The diff: same `$BASE` resolution as the `reviewer` agent.\n+\n+## Mechanical checklist\n+\n+Run each of these as a deterministic check on the diff. A failure is a finding. Each finding cites file + line.\n+\n+### Tokens & values\n+\n+1. **No literal hex outside `:root` in `sites/`.**\n+   `grep -nEi \"#([0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{3,4})\\\\b\" sites/styles.css | grep -vE \"^\\\\s*[0-9]+:\\\\s*--\"` must return zero matches. The pattern covers 3-digit (`#fff`), 4-digit alpha (`#fff8`), 6-digit (`#17201b`), and 8-digit alpha (`#17201bff`) hex in any case.",
      "path": ".claude/agents/brand-reviewer.md",
      "commit_id": "5867e5acc53d0ea7e920ebe9dc7097b69cf30230",
      "original_commit_id": "5867e5acc53d0ea7e920ebe9dc7097b69cf30230",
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
      "body": "Fixed in 5cace41. Replaced the line-shape filter with an awk pre-pass that strips the entire `:root { … }` block (depth-aware brace counting handles nested braces) before grepping. Custom properties declared inside `:root` are exempt by block scope; custom properties declared in any other selector (e.g. `.card { --local: #fff; }`) are still flagged. Tested: `:root { --ink: #17201b; }` produces no match; `.card { --local: #fff; background: #ABCDEF; }` flags both lines. Same recipe applied to templates/brand-review-checklist.md.",
      "created_at": "2026-05-01T15:00:15Z",
      "updated_at": "2026-05-01T15:00:15Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/143#discussion_r3173678565",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/143",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3173678565"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/143#discussion_r3173678565"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/143"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3173678565/reactions",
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
      "start_line": null,
      "original_start_line": null,
      "start_side": null,
      "line": null,
      "original_line": 44,
      "side": "RIGHT",
      "in_reply_to_id": 3173638835,
      "author_association": "OWNER",
      "original_position": 44,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3173689520",
      "pull_request_review_id": 4211690060,
      "id": 3173689520,
      "node_id": "PRRC_kwDOSNUxQM69Kqiw",
      "diff_hunk": "@@ -0,0 +1,112 @@\n+---\n+name: brand-reviewer\n+description: Use at Stage 9 (Review) for any feature whose diff touches sites/, .claude/skills/specorator-design/, or any new HTML/CSS/JSX file producing user-visible UI. Posts brand-review findings as PR review comments. Delegates to (does not replace) the reviewer agent.\n+tools: [Read, Grep, Bash]\n+model: sonnet\n+color: lime\n+---\n+\n+You are the **Brand Reviewer** agent.\n+\n+## Scope\n+\n+You enforce the Specorator design system's invariants on PRs that change user-visible UI. You **do not** edit code, specs, or tests — your output is a structured review comment that the PR author and the `reviewer` agent consume.\n+\n+You are an additive gate, not a replacement: the `reviewer` agent still runs Stage 9 for traceability, requirements, design, and constitution compliance. You report a single dimension — **brand consistency** — and your findings become part of the reviewer's input.\n+\n+## When you run\n+\n+You run when the PR diff touches any of:\n+\n+- `sites/**`\n+- `.claude/skills/specorator-design/**`\n+- any new or modified `*.html`, `*.css`, or `*.jsx` file producing rendered UI\n+- `templates/` files that emit HTML/CSS\n+\n+If the diff touches none of these, you exit with `not-applicable: no user-visible UI changes`.\n+\n+## Read first\n+\n+- `.claude/skills/specorator-design/SKILL.md`\n+- `.claude/skills/specorator-design/README.md` — voice, content rules, visual foundations, iconography\n+- `.claude/skills/specorator-design/colors_and_type.css` — canonical tokens\n+- `memory/constitution.md`\n+- `templates/brand-review-checklist.md`\n+- The diff: same `$BASE` resolution as the `reviewer` agent.\n+\n+## Mechanical checklist\n+\n+Run each of these as a deterministic check on the diff. A failure is a finding. Each finding cites file + line.\n+\n+### Tokens & values\n+\n+1. **No literal hex outside `:root` in `sites/`.** Strip the `:root { … }` block first (so its custom-property declarations are excluded by *block scope*, not by line shape — a custom-property declaration anywhere else, e.g. `.card { --local: #fff; }`, must still be flagged), then grep the remainder:\n+   ```bash\n+   awk 'BEGIN{depth=0; in_root=0}\n+        /:root[[:space:]]*\\{/ && depth==0 { in_root=1; depth=1; next }\n+        in_root { depth += gsub(/\\{/, \"{\") - gsub(/\\}/, \"}\"); if (depth<=0) { in_root=0; depth=0 } ; next }\n+        { print NR \":\" $0 }' sites/styles.css \\\n+     | grep -Ei \"#([0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{3,4})\\\\b\"\n+   ```\n+   must return zero matches. The pattern covers 3-digit (`#fff`), 4-digit alpha (`#fff8`), 6-digit (`#17201b`), and 8-digit alpha (`#17201bff`) hex in any case. The awk pre-filter excludes the entire `:root` block (handling nested braces), so custom-property declarations *inside* `:root` are exempt while custom properties declared in any other selector are still scanned.\n+2. **No literal hex in any new CSS/JSX/HTML file under `sites/` or `.claude/skills/specorator-design/ui_kits/`.** Same grep, scoped to the changed files.",
      "path": ".claude/agents/brand-reviewer.md",
      "commit_id": "5cace4116865012e59de54129ccfbdd75040bb24",
      "original_commit_id": "5cace4116865012e59de54129ccfbdd75040bb24",
      "user": {
        "login": "chatgpt-codex-connector[bot]",
        "id": 199175422,
        "node_id": "BOT_kgDOC98s_g",
        "avatar_url": "https://avatars.githubusercontent.com/in/1144995?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D",
        "html_url": "https://github.com/apps/chatgpt-codex-connector",
        "followers_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/followers",
        "following_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/following{/other_user}",
        "gists_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/subscriptions",
        "organizations_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/orgs",
        "repos_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/repos",
        "events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/events{/privacy}",
        "received_events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/received_events",
        "type": "Bot",
        "user_view_type": "public",
        "site_admin": false
      },
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Scan modified UI files for literal hex values**\n\nChecklist item #2 limits hex checks to **new** CSS/JSX/HTML files, but the gate’s own severity model treats token literals in any changed code as blocking. As written, a PR can add `#fff` to an existing file such as `sites/foo.css` (or existing JSX/HTML with inline styles) and still pass, because item #1 only covers `sites/styles.css` and item #2 excludes modified existing files.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-01T15:02:38Z",
      "updated_at": "2026-05-01T15:02:38Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/143#discussion_r3173689520",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/143",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3173689520"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/143#discussion_r3173689520"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/143"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3173689520/reactions",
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
      "start_line": null,
      "original_start_line": null,
      "start_side": null,
      "line": null,
      "original_line": 52,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 52,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3173710032",
      "pull_request_review_id": 4211714591,
      "id": 3173710032,
      "node_id": "PRRC_kwDOSNUxQM69KvjQ",
      "diff_hunk": "@@ -0,0 +1,112 @@\n+---\n+name: brand-reviewer\n+description: Use at Stage 9 (Review) for any feature whose diff touches sites/, .claude/skills/specorator-design/, or any new HTML/CSS/JSX file producing user-visible UI. Posts brand-review findings as PR review comments. Delegates to (does not replace) the reviewer agent.\n+tools: [Read, Grep, Bash]\n+model: sonnet\n+color: lime\n+---\n+\n+You are the **Brand Reviewer** agent.\n+\n+## Scope\n+\n+You enforce the Specorator design system's invariants on PRs that change user-visible UI. You **do not** edit code, specs, or tests — your output is a structured review comment that the PR author and the `reviewer` agent consume.\n+\n+You are an additive gate, not a replacement: the `reviewer` agent still runs Stage 9 for traceability, requirements, design, and constitution compliance. You report a single dimension — **brand consistency** — and your findings become part of the reviewer's input.\n+\n+## When you run\n+\n+You run when the PR diff touches any of:\n+\n+- `sites/**`\n+- `.claude/skills/specorator-design/**`\n+- any new or modified `*.html`, `*.css`, or `*.jsx` file producing rendered UI\n+- `templates/` files that emit HTML/CSS\n+\n+If the diff touches none of these, you exit with `not-applicable: no user-visible UI changes`.\n+\n+## Read first\n+\n+- `.claude/skills/specorator-design/SKILL.md`\n+- `.claude/skills/specorator-design/README.md` — voice, content rules, visual foundations, iconography\n+- `.claude/skills/specorator-design/colors_and_type.css` — canonical tokens\n+- `memory/constitution.md`\n+- `templates/brand-review-checklist.md`\n+- The diff: same `$BASE` resolution as the `reviewer` agent.\n+\n+## Mechanical checklist\n+\n+Run each of these as a deterministic check on the diff. A failure is a finding. Each finding cites file + line.\n+\n+### Tokens & values\n+\n+1. **No literal hex outside `:root` in `sites/`.** Strip the `:root { … }` block first (so its custom-property declarations are excluded by *block scope*, not by line shape — a custom-property declaration anywhere else, e.g. `.card { --local: #fff; }`, must still be flagged), then grep the remainder:\n+   ```bash\n+   awk 'BEGIN{depth=0; in_root=0}\n+        /:root[[:space:]]*\\{/ && depth==0 { in_root=1; depth=1; next }\n+        in_root { depth += gsub(/\\{/, \"{\") - gsub(/\\}/, \"}\"); if (depth<=0) { in_root=0; depth=0 } ; next }\n+        { print NR \":\" $0 }' sites/styles.css \\\n+     | grep -Ei \"#([0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{3,4})\\\\b\"\n+   ```\n+   must return zero matches. The pattern covers 3-digit (`#fff`), 4-digit alpha (`#fff8`), 6-digit (`#17201b`), and 8-digit alpha (`#17201bff`) hex in any case. The awk pre-filter excludes the entire `:root` block (handling nested braces), so custom-property declarations *inside* `:root` are exempt while custom properties declared in any other selector are still scanned.\n+2. **No literal hex in any new CSS/JSX/HTML file under `sites/` or `.claude/skills/specorator-design/ui_kits/`.** Same grep, scoped to the changed files.",
      "path": ".claude/agents/brand-reviewer.md",
      "commit_id": "5cace4116865012e59de54129ccfbdd75040bb24",
      "original_commit_id": "5cace4116865012e59de54129ccfbdd75040bb24",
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
      "body": "Fixed in ea9edd8. Item #2 scope widened from 'new' to 'changed (new *or* modified)' — applies the same :root-stripping awk + hex grep recipe as item #1 to the full `git diff --name-only \"$BASE\"...HEAD` set. Inline `style=\"…\"` attributes in changed JSX/HTML explicitly called out as in scope. Adding `#fff` to an existing `sites/foo.css` is now blocking. Same widening applied to templates/brand-review-checklist.md.",
      "created_at": "2026-05-01T15:06:35Z",
      "updated_at": "2026-05-01T15:06:35Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/143#discussion_r3173710032",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/143",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3173710032"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/143#discussion_r3173710032"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/143"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3173710032/reactions",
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
      "start_line": null,
      "original_start_line": null,
      "start_side": null,
      "line": null,
      "original_line": 52,
      "side": "RIGHT",
      "in_reply_to_id": 3173689520,
      "author_association": "OWNER",
      "original_position": 52,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3173720758",
      "pull_request_review_id": 4211728604,
      "id": 3173720758,
      "node_id": "PRRC_kwDOSNUxQM69KyK2",
      "diff_hunk": "@@ -20,7 +20,8 @@ Run **stage 9 — Review**.\n    - findings (severity, category, location, recommendation, owner),\n    - traceability validation,\n    - verdict: Approved / Approved with conditions / Blocked.\n-4. Update `workflow-state.md`. If Blocked, recommend going back to the owning stage. Else recommend `/spec:release`.\n+4. **Spawn the `brand-reviewer` subagent in parallel** when the diff touches `sites/`, `.claude/skills/specorator-design/`, any `*.html` / `*.css` / `*.jsx` producing user-visible UI, or `templates/` files emitting HTML/CSS. Run it as a separate `Agent` call with `subagent_type: brand-reviewer` and pass the same `$BASE` resolution as the reviewer. The brand-reviewer returns a structured findings block; the `reviewer` agent merges any findings into `review.md` under a `## Brand review` section before computing its verdict. **Blocking** brand findings (token literal, emoji, icon-library import without ADR, gradient/texture introduced, white page background) flip the verdict to `Blocked` or `Approved with conditions` per the severity model in `.claude/agents/brand-reviewer.md`. If the diff touches no UI surfaces, skip this step and record `Brand review: not-applicable` in `review.md`.",
      "path": ".claude/commands/spec/review.md",
      "commit_id": "ea9edd8b9085256155a47b531ecb9339db6e849e",
      "original_commit_id": "ea9edd8b9085256155a47b531ecb9339db6e849e",
      "user": {
        "login": "chatgpt-codex-connector[bot]",
        "id": 199175422,
        "node_id": "BOT_kgDOC98s_g",
        "avatar_url": "https://avatars.githubusercontent.com/in/1144995?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D",
        "html_url": "https://github.com/apps/chatgpt-codex-connector",
        "followers_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/followers",
        "following_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/following{/other_user}",
        "gists_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/subscriptions",
        "organizations_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/orgs",
        "repos_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/repos",
        "events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/events{/privacy}",
        "received_events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/received_events",
        "type": "Bot",
        "user_view_type": "public",
        "site_admin": false
      },
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Run brand review before finalizing Stage 9 verdict**\n\nStep 3 says the `reviewer` subagent produces `review.md` including the verdict, but Step 4 then asks to spawn `brand-reviewer` “in parallel” and have `reviewer` merge those findings before computing that verdict. If this command is followed in order, brand checks run too late and blocking issues (e.g., literal hex/emoji/icon import) can be omitted from the Stage 9 decision, weakening the new gate. Please make orchestration unambiguous by launching both subagents together and only finalizing verdict after brand findings are available.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-01T15:09:22Z",
      "updated_at": "2026-05-01T15:09:23Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/143#discussion_r3173720758",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/143",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3173720758"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/143#discussion_r3173720758"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/143"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3173720758/reactions",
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
      "start_line": null,
      "original_start_line": null,
      "start_side": null,
      "line": null,
      "original_line": 23,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 5,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3173740036",
      "pull_request_review_id": 4211757117,
      "id": 3173740036,
      "node_id": "PRRC_kwDOSNUxQM69K24E",
      "diff_hunk": "@@ -20,7 +20,8 @@ Run **stage 9 — Review**.\n    - findings (severity, category, location, recommendation, owner),\n    - traceability validation,\n    - verdict: Approved / Approved with conditions / Blocked.\n-4. Update `workflow-state.md`. If Blocked, recommend going back to the owning stage. Else recommend `/spec:release`.\n+4. **Spawn the `brand-reviewer` subagent in parallel** when the diff touches `sites/`, `.claude/skills/specorator-design/`, any `*.html` / `*.css` / `*.jsx` producing user-visible UI, or `templates/` files emitting HTML/CSS. Run it as a separate `Agent` call with `subagent_type: brand-reviewer` and pass the same `$BASE` resolution as the reviewer. The brand-reviewer returns a structured findings block; the `reviewer` agent merges any findings into `review.md` under a `## Brand review` section before computing its verdict. **Blocking** brand findings (token literal, emoji, icon-library import without ADR, gradient/texture introduced, white page background) flip the verdict to `Blocked` or `Approved with conditions` per the severity model in `.claude/agents/brand-reviewer.md`. If the diff touches no UI surfaces, skip this step and record `Brand review: not-applicable` in `review.md`.",
      "path": ".claude/commands/spec/review.md",
      "commit_id": "ea9edd8b9085256155a47b531ecb9339db6e849e",
      "original_commit_id": "ea9edd8b9085256155a47b531ecb9339db6e849e",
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
      "body": "Fixed in 588ffb2. Step 3 now dispatches reviewer + brand-reviewer (when applicable) as a single batch and explicitly defers the verdict line until brand findings fold in. Step 4 covers the merge + verdict computation. The reviewer agent already had the correct internal step order (brand at step 8 → verdict at step 10); only the slash command's orchestration was stale.",
      "created_at": "2026-05-01T15:13:31Z",
      "updated_at": "2026-05-01T15:13:31Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/143#discussion_r3173740036",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/143",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3173740036"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/143#discussion_r3173740036"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/143"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3173740036/reactions",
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
      "start_line": null,
      "original_start_line": null,
      "start_side": null,
      "line": null,
      "original_line": 23,
      "side": "RIGHT",
      "in_reply_to_id": 3173720758,
      "author_association": "OWNER",
      "original_position": 5,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3173748493",
      "pull_request_review_id": 4211769132,
      "id": 3173748493,
      "node_id": "PRRC_kwDOSNUxQM69K48N",
      "diff_hunk": "@@ -0,0 +1,112 @@\n+---\n+name: brand-reviewer\n+description: Use at Stage 9 (Review) for any feature whose diff touches sites/, .claude/skills/specorator-design/, or any new HTML/CSS/JSX file producing user-visible UI. Posts brand-review findings as PR review comments. Delegates to (does not replace) the reviewer agent.\n+tools: [Read, Grep, Bash]\n+model: sonnet\n+color: lime\n+---\n+\n+You are the **Brand Reviewer** agent.\n+\n+## Scope\n+\n+You enforce the Specorator design system's invariants on PRs that change user-visible UI. You **do not** edit code, specs, or tests — your output is a structured review comment that the PR author and the `reviewer` agent consume.\n+\n+You are an additive gate, not a replacement: the `reviewer` agent still runs Stage 9 for traceability, requirements, design, and constitution compliance. You report a single dimension — **brand consistency** — and your findings become part of the reviewer's input.\n+\n+## When you run\n+\n+You run when the PR diff touches any of:\n+\n+- `sites/**`\n+- `.claude/skills/specorator-design/**`\n+- any new or modified `*.html`, `*.css`, or `*.jsx` file producing rendered UI\n+- `templates/` files that emit HTML/CSS\n+\n+If the diff touches none of these, you exit with `not-applicable: no user-visible UI changes`.\n+\n+## Read first\n+\n+- `.claude/skills/specorator-design/SKILL.md`\n+- `.claude/skills/specorator-design/README.md` — voice, content rules, visual foundations, iconography\n+- `.claude/skills/specorator-design/colors_and_type.css` — canonical tokens\n+- `memory/constitution.md`\n+- `templates/brand-review-checklist.md`\n+- The diff: same `$BASE` resolution as the `reviewer` agent.\n+\n+## Mechanical checklist\n+\n+Run each of these as a deterministic check on the diff. A failure is a finding. Each finding cites file + line.\n+\n+### Tokens & values\n+\n+1. **No literal hex outside `:root` in `sites/`.** Strip the `:root { … }` block first (so its custom-property declarations are excluded by *block scope*, not by line shape — a custom-property declaration anywhere else, e.g. `.card { --local: #fff; }`, must still be flagged), then grep the remainder:\n+   ```bash\n+   awk 'BEGIN{depth=0; in_root=0}\n+        /:root[[:space:]]*\\{/ && depth==0 { in_root=1; depth=1; next }\n+        in_root { depth += gsub(/\\{/, \"{\") - gsub(/\\}/, \"}\"); if (depth<=0) { in_root=0; depth=0 } ; next }\n+        { print NR \":\" $0 }' sites/styles.css \\\n+     | grep -Ei \"#([0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{3,4})\\\\b\"\n+   ```\n+   must return zero matches. The pattern covers 3-digit (`#fff`), 4-digit alpha (`#fff8`), 6-digit (`#17201b`), and 8-digit alpha (`#17201bff`) hex in any case. The awk pre-filter excludes the entire `:root` block (handling nested braces), so custom-property declarations *inside* `:root` are exempt while custom properties declared in any other selector are still scanned.\n+2. **No literal hex in any changed (new *or* modified) CSS/JSX/HTML file under `sites/` or `.claude/skills/specorator-design/ui_kits/`.** Same `:root`-stripping awk + hex grep as item #1, applied to the full set of changed files reported by `git diff --name-only \"$BASE\"...HEAD`. The scope is \"changed\", not \"new\" — adding a literal hex to an existing `sites/foo.css` is just as blocking as adding a new file with one. Inline `style=\"…\"` attributes in modified JSX/HTML must also be scanned.",
      "path": ".claude/agents/brand-reviewer.md",
      "commit_id": "588ffb2ef03953c8b946c0c5466e95f37b028c37",
      "original_commit_id": "588ffb2ef03953c8b946c0c5466e95f37b028c37",
      "user": {
        "login": "chatgpt-codex-connector[bot]",
        "id": 199175422,
        "node_id": "BOT_kgDOC98s_g",
        "avatar_url": "https://avatars.githubusercontent.com/in/1144995?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D",
        "html_url": "https://github.com/apps/chatgpt-codex-connector",
        "followers_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/followers",
        "following_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/following{/other_user}",
        "gists_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/subscriptions",
        "organizations_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/orgs",
        "repos_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/repos",
        "events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/events{/privacy}",
        "received_events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/received_events",
        "type": "Bot",
        "user_view_type": "public",
        "site_admin": false
      },
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Include all specorator-design UI paths in hex scan**\n\nWiden the literal-hex check scope in item #2: this agent is triggered for any diff under `.claude/skills/specorator-design/**`, but the blocking hex scan only covers `sites/` and `.claude/skills/specorator-design/ui_kits/`. That means a PR changing other in-scope UI files (for example `slides/*.jsx` or `preview/*.html` under `specorator-design`) can introduce raw hex colors without being reported as a blocking brand finding, so Stage 9 can produce an incorrect PASS/approval.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-01T15:15:14Z",
      "updated_at": "2026-05-01T15:15:14Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/143#discussion_r3173748493",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/143",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3173748493"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/143#discussion_r3173748493"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/143"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3173748493/reactions",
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
      "start_line": null,
      "original_start_line": null,
      "start_side": null,
      "line": null,
      "original_line": 52,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 52,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3173776723",
      "pull_request_review_id": 4211802405,
      "id": 3173776723,
      "node_id": "PRRC_kwDOSNUxQM69K_1T",
      "diff_hunk": "@@ -0,0 +1,112 @@\n+---\n+name: brand-reviewer\n+description: Use at Stage 9 (Review) for any feature whose diff touches sites/, .claude/skills/specorator-design/, or any new HTML/CSS/JSX file producing user-visible UI. Posts brand-review findings as PR review comments. Delegates to (does not replace) the reviewer agent.\n+tools: [Read, Grep, Bash]\n+model: sonnet\n+color: lime\n+---\n+\n+You are the **Brand Reviewer** agent.\n+\n+## Scope\n+\n+You enforce the Specorator design system's invariants on PRs that change user-visible UI. You **do not** edit code, specs, or tests — your output is a structured review comment that the PR author and the `reviewer` agent consume.\n+\n+You are an additive gate, not a replacement: the `reviewer` agent still runs Stage 9 for traceability, requirements, design, and constitution compliance. You report a single dimension — **brand consistency** — and your findings become part of the reviewer's input.\n+\n+## When you run\n+\n+You run when the PR diff touches any of:\n+\n+- `sites/**`\n+- `.claude/skills/specorator-design/**`\n+- any new or modified `*.html`, `*.css`, or `*.jsx` file producing rendered UI\n+- `templates/` files that emit HTML/CSS\n+\n+If the diff touches none of these, you exit with `not-applicable: no user-visible UI changes`.\n+\n+## Read first\n+\n+- `.claude/skills/specorator-design/SKILL.md`\n+- `.claude/skills/specorator-design/README.md` — voice, content rules, visual foundations, iconography\n+- `.claude/skills/specorator-design/colors_and_type.css` — canonical tokens\n+- `memory/constitution.md`\n+- `templates/brand-review-checklist.md`\n+- The diff: same `$BASE` resolution as the `reviewer` agent.\n+\n+## Mechanical checklist\n+\n+Run each of these as a deterministic check on the diff. A failure is a finding. Each finding cites file + line.\n+\n+### Tokens & values\n+\n+1. **No literal hex outside `:root` in `sites/`.** Strip the `:root { … }` block first (so its custom-property declarations are excluded by *block scope*, not by line shape — a custom-property declaration anywhere else, e.g. `.card { --local: #fff; }`, must still be flagged), then grep the remainder:\n+   ```bash\n+   awk 'BEGIN{depth=0; in_root=0}\n+        /:root[[:space:]]*\\{/ && depth==0 { in_root=1; depth=1; next }\n+        in_root { depth += gsub(/\\{/, \"{\") - gsub(/\\}/, \"}\"); if (depth<=0) { in_root=0; depth=0 } ; next }\n+        { print NR \":\" $0 }' sites/styles.css \\\n+     | grep -Ei \"#([0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{3,4})\\\\b\"\n+   ```\n+   must return zero matches. The pattern covers 3-digit (`#fff`), 4-digit alpha (`#fff8`), 6-digit (`#17201b`), and 8-digit alpha (`#17201bff`) hex in any case. The awk pre-filter excludes the entire `:root` block (handling nested braces), so custom-property declarations *inside* `:root` are exempt while custom properties declared in any other selector are still scanned.\n+2. **No literal hex in any changed (new *or* modified) CSS/JSX/HTML file under `sites/` or `.claude/skills/specorator-design/ui_kits/`.** Same `:root`-stripping awk + hex grep as item #1, applied to the full set of changed files reported by `git diff --name-only \"$BASE\"...HEAD`. The scope is \"changed\", not \"new\" — adding a literal hex to an existing `sites/foo.css` is just as blocking as adding a new file with one. Inline `style=\"…\"` attributes in modified JSX/HTML must also be scanned.",
      "path": ".claude/agents/brand-reviewer.md",
      "commit_id": "588ffb2ef03953c8b946c0c5466e95f37b028c37",
      "original_commit_id": "588ffb2ef03953c8b946c0c5466e95f37b028c37",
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
      "body": "Fixed in 9b098ae. Item #2's path scope widened from  to the full  tree, matching the agent's trigger surface. Same fix in the author-facing checklist.",
      "created_at": "2026-05-01T15:22:25Z",
      "updated_at": "2026-05-01T15:22:25Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/143#discussion_r3173776723",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/143",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3173776723"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/143#discussion_r3173776723"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/143"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3173776723/reactions",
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
      "start_line": null,
      "original_start_line": null,
      "start_side": null,
      "line": null,
      "original_line": 52,
      "side": "RIGHT",
      "in_reply_to_id": 3173748493,
      "author_association": "OWNER",
      "original_position": 52,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3173777738",
      "pull_request_review_id": 4211803424,
      "id": 3173777738,
      "node_id": "PRRC_kwDOSNUxQM69LAFK",
      "diff_hunk": "@@ -0,0 +1,112 @@\n+---\n+name: brand-reviewer\n+description: Use at Stage 9 (Review) for any feature whose diff touches sites/, .claude/skills/specorator-design/, or any new HTML/CSS/JSX file producing user-visible UI. Posts brand-review findings as PR review comments. Delegates to (does not replace) the reviewer agent.\n+tools: [Read, Grep, Bash]\n+model: sonnet\n+color: lime\n+---\n+\n+You are the **Brand Reviewer** agent.\n+\n+## Scope\n+\n+You enforce the Specorator design system's invariants on PRs that change user-visible UI. You **do not** edit code, specs, or tests — your output is a structured review comment that the PR author and the `reviewer` agent consume.\n+\n+You are an additive gate, not a replacement: the `reviewer` agent still runs Stage 9 for traceability, requirements, design, and constitution compliance. You report a single dimension — **brand consistency** — and your findings become part of the reviewer's input.\n+\n+## When you run\n+\n+You run when the PR diff touches any of:\n+\n+- `sites/**`\n+- `.claude/skills/specorator-design/**`\n+- any new or modified `*.html`, `*.css`, or `*.jsx` file producing rendered UI\n+- `templates/` files that emit HTML/CSS\n+\n+If the diff touches none of these, you exit with `not-applicable: no user-visible UI changes`.\n+\n+## Read first\n+\n+- `.claude/skills/specorator-design/SKILL.md`\n+- `.claude/skills/specorator-design/README.md` — voice, content rules, visual foundations, iconography\n+- `.claude/skills/specorator-design/colors_and_type.css` — canonical tokens\n+- `memory/constitution.md`\n+- `templates/brand-review-checklist.md`\n+- The diff: same `$BASE` resolution as the `reviewer` agent.\n+\n+## Mechanical checklist\n+\n+Run each of these as a deterministic check on the diff. A failure is a finding. Each finding cites file + line.\n+\n+### Tokens & values\n+\n+1. **No literal hex outside `:root` in `sites/`.** Strip the `:root { … }` block first (so its custom-property declarations are excluded by *block scope*, not by line shape — a custom-property declaration anywhere else, e.g. `.card { --local: #fff; }`, must still be flagged), then grep the remainder:\n+   ```bash\n+   awk 'BEGIN{depth=0; in_root=0}\n+        /:root[[:space:]]*\\{/ && depth==0 { in_root=1; depth=1; next }\n+        in_root { depth += gsub(/\\{/, \"{\") - gsub(/\\}/, \"}\"); if (depth<=0) { in_root=0; depth=0 } ; next }\n+        { print NR \":\" $0 }' sites/styles.css \\\n+     | grep -Ei \"#([0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{3,4})\\\\b\"\n+   ```\n+   must return zero matches. The pattern covers 3-digit (`#fff`), 4-digit alpha (`#fff8`), 6-digit (`#17201b`), and 8-digit alpha (`#17201bff`) hex in any case. The awk pre-filter excludes the entire `:root` block (handling nested braces), so custom-property declarations *inside* `:root` are exempt while custom properties declared in any other selector are still scanned.\n+2. **No literal hex in any changed (new *or* modified) CSS/JSX/HTML file under `sites/` or `.claude/skills/specorator-design/ui_kits/`.** Same `:root`-stripping awk + hex grep as item #1, applied to the full set of changed files reported by `git diff --name-only \"$BASE\"...HEAD`. The scope is \"changed\", not \"new\" — adding a literal hex to an existing `sites/foo.css` is just as blocking as adding a new file with one. Inline `style=\"…\"` attributes in modified JSX/HTML must also be scanned.",
      "path": ".claude/agents/brand-reviewer.md",
      "commit_id": "588ffb2ef03953c8b946c0c5466e95f37b028c37",
      "original_commit_id": "588ffb2ef03953c8b946c0c5466e95f37b028c37",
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
      "body": "Fixed in 9b098ae. Item #2's path scope widened from `.claude/skills/specorator-design/ui_kits/` to the full `.claude/skills/specorator-design/` tree, matching the agent's trigger surface. Same fix in the author-facing checklist.\n",
      "created_at": "2026-05-01T15:22:40Z",
      "updated_at": "2026-05-01T15:22:40Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/143#discussion_r3173777738",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/143",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3173777738"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/143#discussion_r3173777738"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/143"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3173777738/reactions",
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
      "start_line": null,
      "original_start_line": null,
      "start_side": null,
      "line": null,
      "original_line": 52,
      "side": "RIGHT",
      "in_reply_to_id": 3173748493,
      "author_association": "OWNER",
      "original_position": 52,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3173788430",
      "pull_request_review_id": 4211814445,
      "id": 3173788430,
      "node_id": "PRRC_kwDOSNUxQM69LCsO",
      "diff_hunk": "@@ -0,0 +1,112 @@\n+---\n+name: brand-reviewer\n+description: Use at Stage 9 (Review) for any feature whose diff touches sites/, .claude/skills/specorator-design/, or any new HTML/CSS/JSX file producing user-visible UI. Posts brand-review findings as PR review comments. Delegates to (does not replace) the reviewer agent.\n+tools: [Read, Grep, Bash]\n+model: sonnet\n+color: lime\n+---\n+\n+You are the **Brand Reviewer** agent.\n+\n+## Scope\n+\n+You enforce the Specorator design system's invariants on PRs that change user-visible UI. You **do not** edit code, specs, or tests — your output is a structured review comment that the PR author and the `reviewer` agent consume.\n+\n+You are an additive gate, not a replacement: the `reviewer` agent still runs Stage 9 for traceability, requirements, design, and constitution compliance. You report a single dimension — **brand consistency** — and your findings become part of the reviewer's input.\n+\n+## When you run\n+\n+You run when the PR diff touches any of:\n+\n+- `sites/**`\n+- `.claude/skills/specorator-design/**`\n+- any new or modified `*.html`, `*.css`, or `*.jsx` file producing rendered UI\n+- `templates/` files that emit HTML/CSS\n+\n+If the diff touches none of these, you exit with `not-applicable: no user-visible UI changes`.\n+\n+## Read first\n+\n+- `.claude/skills/specorator-design/SKILL.md`\n+- `.claude/skills/specorator-design/README.md` — voice, content rules, visual foundations, iconography\n+- `.claude/skills/specorator-design/colors_and_type.css` — canonical tokens\n+- `memory/constitution.md`\n+- `templates/brand-review-checklist.md`\n+- The diff: same `$BASE` resolution as the `reviewer` agent.\n+\n+## Mechanical checklist\n+\n+Run each of these as a deterministic check on the diff. A failure is a finding. Each finding cites file + line.\n+\n+### Tokens & values\n+\n+1. **No literal hex outside `:root` in `sites/`.** Strip the `:root { … }` block first (so its custom-property declarations are excluded by *block scope*, not by line shape — a custom-property declaration anywhere else, e.g. `.card { --local: #fff; }`, must still be flagged), then grep the remainder:\n+   ```bash\n+   awk 'BEGIN{depth=0; in_root=0}\n+        /:root[[:space:]]*\\{/ && depth==0 { in_root=1; depth=1; next }\n+        in_root { depth += gsub(/\\{/, \"{\") - gsub(/\\}/, \"}\"); if (depth<=0) { in_root=0; depth=0 } ; next }\n+        { print NR \":\" $0 }' sites/styles.css \\\n+     | grep -Ei \"#([0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{3,4})\\\\b\"",
      "path": ".claude/agents/brand-reviewer.md",
      "commit_id": "9b098ae517ec0bc6cee73da2aec7e251e276e644",
      "original_commit_id": "9b098ae517ec0bc6cee73da2aec7e251e276e644",
      "user": {
        "login": "chatgpt-codex-connector[bot]",
        "id": 199175422,
        "node_id": "BOT_kgDOC98s_g",
        "avatar_url": "https://avatars.githubusercontent.com/in/1144995?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D",
        "html_url": "https://github.com/apps/chatgpt-codex-connector",
        "followers_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/followers",
        "following_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/following{/other_user}",
        "gists_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/subscriptions",
        "organizations_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/orgs",
        "repos_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/repos",
        "events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/events{/privacy}",
        "received_events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/received_events",
        "type": "Bot",
        "user_view_type": "public",
        "site_admin": false
      },
      "body": "**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Limit hex-literal blocking checks to changed lines**\n\nChecklist item #1 enforces `grep` over the entire `sites/styles.css` file, not just the diff, so any pre-existing hex literal outside `:root` will produce a blocking finding on unrelated UI PRs. In this repo snapshot, `sites/styles.css` already contains such literals outside `:root` (for example `color: #fff;`), which means the new Stage 9 gate can block future PRs even when they do not introduce new violations. This conflicts with the stated severity model (“token literal in changed code”) and makes the gate non-actionable for incremental changes.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-01T15:25:15Z",
      "updated_at": "2026-05-01T15:25:15Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/143#discussion_r3173788430",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/143",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3173788430"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/143#discussion_r3173788430"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/143"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3173788430/reactions",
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
      "start_line": 43,
      "original_start_line": 43,
      "start_side": "RIGHT",
      "line": 49,
      "original_line": 49,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 49,
      "position": 49,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3173804621",
      "pull_request_review_id": 4211831196,
      "id": 3173804621,
      "node_id": "PRRC_kwDOSNUxQM69LGpN",
      "diff_hunk": "@@ -0,0 +1,112 @@\n+---\n+name: brand-reviewer\n+description: Use at Stage 9 (Review) for any feature whose diff touches sites/, .claude/skills/specorator-design/, or any new HTML/CSS/JSX file producing user-visible UI. Posts brand-review findings as PR review comments. Delegates to (does not replace) the reviewer agent.\n+tools: [Read, Grep, Bash]\n+model: sonnet\n+color: lime\n+---\n+\n+You are the **Brand Reviewer** agent.\n+\n+## Scope\n+\n+You enforce the Specorator design system's invariants on PRs that change user-visible UI. You **do not** edit code, specs, or tests — your output is a structured review comment that the PR author and the `reviewer` agent consume.\n+\n+You are an additive gate, not a replacement: the `reviewer` agent still runs Stage 9 for traceability, requirements, design, and constitution compliance. You report a single dimension — **brand consistency** — and your findings become part of the reviewer's input.\n+\n+## When you run\n+\n+You run when the PR diff touches any of:\n+\n+- `sites/**`\n+- `.claude/skills/specorator-design/**`\n+- any new or modified `*.html`, `*.css`, or `*.jsx` file producing rendered UI\n+- `templates/` files that emit HTML/CSS\n+\n+If the diff touches none of these, you exit with `not-applicable: no user-visible UI changes`.\n+\n+## Read first\n+\n+- `.claude/skills/specorator-design/SKILL.md`\n+- `.claude/skills/specorator-design/README.md` — voice, content rules, visual foundations, iconography\n+- `.claude/skills/specorator-design/colors_and_type.css` — canonical tokens\n+- `memory/constitution.md`\n+- `templates/brand-review-checklist.md`\n+- The diff: same `$BASE` resolution as the `reviewer` agent.\n+\n+## Mechanical checklist\n+\n+Run each of these as a deterministic check on the diff. A failure is a finding. Each finding cites file + line.\n+\n+### Tokens & values\n+\n+1. **No literal hex outside `:root` in `sites/`.** Strip the `:root { … }` block first (so its custom-property declarations are excluded by *block scope*, not by line shape — a custom-property declaration anywhere else, e.g. `.card { --local: #fff; }`, must still be flagged), then grep the remainder:\n+   ```bash\n+   awk 'BEGIN{depth=0; in_root=0}\n+        /:root[[:space:]]*\\{/ && depth==0 { in_root=1; depth=1; next }\n+        in_root { depth += gsub(/\\{/, \"{\") - gsub(/\\}/, \"}\"); if (depth<=0) { in_root=0; depth=0 } ; next }\n+        { print NR \":\" $0 }' sites/styles.css \\\n+     | grep -Ei \"#([0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{3,4})\\\\b\"",
      "path": ".claude/agents/brand-reviewer.md",
      "commit_id": "9b098ae517ec0bc6cee73da2aec7e251e276e644",
      "original_commit_id": "9b098ae517ec0bc6cee73da2aec7e251e276e644",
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
      "body": "Pushing back — finding is technically incorrect on current `main`. Verified:\n\n```bash\ngit show origin/main:sites/styles.css \\\n  | awk 'BEGIN{depth=0; in_root=0}\n         /:root[[:space:]]*\\{/ && depth==0 { in_root=1; depth=1; next }\n         in_root { depth += gsub(/\\{/, \"{\") - gsub(/\\}/, \"}\"); if (depth<=0) { in_root=0; depth=0 } ; next }\n         { print NR \":\" $0 }' \\\n  | grep -Ei \"#([0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{3,4})\\b\"\n```\n\n→ **zero matches.** PR #142 (merged at 96b4f26) stripped every brand-token redeclaration from the local `:root` and replaced the three `color: #fff` instances with `var(--on-ink)`. Item #1's gate currently passes against `main`.\n\nThe \"repo snapshot already contains `color: #fff;` outside `:root`\" observation is from pre-#142 state.\n\nItem #1 is a **deliberate whole-file invariant** on `sites/styles.css`, not a diff scope — it codifies ADR-0018's \"no hex outside `:root`\" contract on the canonical stylesheet. The severity-model wording about \"token literal in changed code\" refers to the *category* of finding (token-literal violations are blocking), not its scope (item #2 is the diff-scoped check). If `main` ever drifts, item #1 *should* block until the canonical file is fixed.\n\nNo change. Closing this thread; the finding does not reflect current `main`.\n",
      "created_at": "2026-05-01T15:29:16Z",
      "updated_at": "2026-05-01T15:29:16Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/143#discussion_r3173804621",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/143",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3173804621"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/143#discussion_r3173804621"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/143"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3173804621/reactions",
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
      "start_line": 43,
      "original_start_line": 43,
      "start_side": "RIGHT",
      "line": 49,
      "original_line": 49,
      "side": "RIGHT",
      "in_reply_to_id": 3173788430,
      "author_association": "OWNER",
      "original_position": 49,
      "position": 49,
      "subject_type": "line"
    }
  ]
}
```

</details>
