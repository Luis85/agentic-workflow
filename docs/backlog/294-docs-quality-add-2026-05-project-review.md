---
number: 294
kind: pull-request
type: pull-request
type_locked: false
title: "docs(quality): add 2026-05 project review"
aliases:
  - "docs(quality): add 2026-05 project review"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/294
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-03T22:49:22Z
updated_at: 2026-05-03T23:50:21Z
closed_at: 2026-05-03T23:50:19Z
comments_count: 2
events_count: 8
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-03T23:50:19Z
merge_commit_sha: b19a9baaa06b3b622c6c420e5c10879208d9f8b1
base_ref: develop
head_ref: docs/project-review-2026-05
review_count: 2
review_comments_count: 2
commit_count: 7
changed_files: 7
additions: 767
deletions: 0
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

# docs(quality): add 2026-05 project review

Source: https://github.com/Luis85/agentic-workflow/pull/294

## Body

## Summary

- Adds a repository-wide project review under `quality/project-review-2026-05/`.
- Captures the review plan, git/GitHub history review, findings, improvement proposals, state, web research baseline, and domain-specific deepening passes.
- Links the review to tracking issue #293.

## Deepened review passes

The review now includes multiple passes across:

- Governance, WIP, and decision flow.
- CI security and supply chain.
- Release packaging, provenance, and SBOM posture.
- Quality tooling and parser boundaries.
- Documentation, adoption, and product surface.
- Agent/RBAC and operational boundaries.
- Agentic control-plane, operational bot drift, issue mirror integrity, and release consumer evidence.
- Product positioning, marketing, harness-neutral adoption, and runtime/plugin ecosystem growth.

## Findings covered

- WIP and clarification load across active specs.
- Verify reliability risk from a pass-after-fail pattern observed during review and current open PR evidence.
- GitHub ruleset/settings evidence gaps that are not fully represented by committed YAML.
- Release provenance/SLSA follow-up, split between GitHub artifact attestation, npm trusted-publishing strategy, and SBOM posture.
- Shape B release-flow clarification and proposed ADR status sweep.
- Parser boundary debt around `parseSimpleYaml` and adopter-doc walkthrough needs.
- Agentic control-plane threat modeling for local tool permissions, command execution, PR/issue mutation, memory/state files, and operational bot prompts.
- Operational bot dry-run/drift testing and project-review issue mirror checks.
- Product ladder clarification: Markdown workflow core, harness adapters, `specorator-runtime`, and purpose-built plugin ecosystem.
- Promotion proof assets around a traceable feature demo and cross-harness handoff.

## Verification

- `npm ci`
- `npm run test:scripts`
- `npm run verify:changed`
- `npm run verify:json`

## Linked issue

Refs #293

## Known limitations

- Broad review, not exhaustive static analysis of every artifact.
- Some GitHub settings still need maintainer confirmation outside committed files.
- The initial `npm run verify:json` failure is documented as a reliability signal, not fixed in this docs-only PR.
- Runtime/plugin recommendations are positioning and packaging guidance; they do not implement `specorator-runtime` or a plugin.

## Comments

### Comment 4367468223

- Author: Luis85
- Created: 2026-05-03T23:42:52Z
- Updated: 2026-05-03T23:42:52Z
- URL: https://github.com/Luis85/agentic-workflow/pull/294#issuecomment-4367468223

@codex review

### Comment 4367476125

- Author: chatgpt-codex-connector[bot]
- Created: 2026-05-03T23:46:42Z
- Updated: 2026-05-03T23:46:42Z
- URL: https://github.com/Luis85/agentic-workflow/pull/294#issuecomment-4367476125

Codex Review: Didn't find any major issues. Can't wait for the next one!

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
    "id": 25114224428,
    "node_id": "HRDE_lADOSNUxQM8AAAABBKm6-c8AAAAF2OynLA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25114224428",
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
    "created_at": "2026-05-03T23:50:21Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/294",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/294/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/294/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/294/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/294",
      "id": 4373199609,
      "node_id": "PR_kwDOSNUxQM7X1hpE",
      "number": 294,
      "title": "docs(quality): add 2026-05 project review",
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
      "comments": 2,
      "created_at": "2026-05-03T22:49:22Z",
      "updated_at": "2026-05-03T23:50:21Z",
      "closed_at": "2026-05-03T23:50:19Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/294",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/294",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/294.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/294.patch",
        "merged_at": "2026-05-03T23:50:19Z"
      },
      "body": "## Summary\n\n- Adds a repository-wide project review under `quality/project-review-2026-05/`.\n- Captures the review plan, git/GitHub history review, findings, improvement proposals, state, web research baseline, and domain-specific deepening passes.\n- Links the review to tracking issue #293.\n\n## Deepened review passes\n\nThe review now includes multiple passes across:\n\n- Governance, WIP, and decision flow.\n- CI security and supply chain.\n- Release packaging, provenance, and SBOM posture.\n- Quality tooling and parser boundaries.\n- Documentation, adoption, and product surface.\n- Agent/RBAC and operational boundaries.\n- Agentic control-plane, operational bot drift, issue mirror integrity, and release consumer evidence.\n- Product positioning, marketing, harness-neutral adoption, and runtime/plugin ecosystem growth.\n\n## Findings covered\n\n- WIP and clarification load across active specs.\n- Verify reliability risk from a pass-after-fail pattern observed during review and current open PR evidence.\n- GitHub ruleset/settings evidence gaps that are not fully represented by committed YAML.\n- Release provenance/SLSA follow-up, split between GitHub artifact attestation, npm trusted-publishing strategy, and SBOM posture.\n- Shape B release-flow clarification and proposed ADR status sweep.\n- Parser boundary debt around `parseSimpleYaml` and adopter-doc walkthrough needs.\n- Agentic control-plane threat modeling for local tool permissions, command execution, PR/issue mutation, memory/state files, and operational bot prompts.\n- Operational bot dry-run/drift testing and project-review issue mirror checks.\n- Product ladder clarification: Markdown workflow core, harness adapters, `specorator-runtime`, and purpose-built plugin ecosystem.\n- Promotion proof assets around a traceable feature demo and cross-harness handoff.\n\n## Verification\n\n- `npm ci`\n- `npm run test:scripts`\n- `npm run verify:changed`\n- `npm run verify:json`\n\n## Linked issue\n\nRefs #293\n\n## Known limitations\n\n- Broad review, not exhaustive static analysis of every artifact.\n- Some GitHub settings still need maintainer confirmation outside committed files.\n- The initial `npm run verify:json` failure is documented as a reliability signal, not fixed in this docs-only PR.\n- Runtime/plugin recommendations are positioning and packaging guidance; they do not implement `specorator-runtime` or a plugin.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/294/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/294/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25114224169,
    "node_id": "CE_lADOSNUxQM8AAAABBKm6-c8AAAAF2OymKQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25114224169",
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
    "created_at": "2026-05-03T23:50:19Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/294",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/294/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/294/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/294/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/294",
      "id": 4373199609,
      "node_id": "PR_kwDOSNUxQM7X1hpE",
      "number": 294,
      "title": "docs(quality): add 2026-05 project review",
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
      "comments": 2,
      "created_at": "2026-05-03T22:49:22Z",
      "updated_at": "2026-05-03T23:50:21Z",
      "closed_at": "2026-05-03T23:50:19Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/294",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/294",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/294.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/294.patch",
        "merged_at": "2026-05-03T23:50:19Z"
      },
      "body": "## Summary\n\n- Adds a repository-wide project review under `quality/project-review-2026-05/`.\n- Captures the review plan, git/GitHub history review, findings, improvement proposals, state, web research baseline, and domain-specific deepening passes.\n- Links the review to tracking issue #293.\n\n## Deepened review passes\n\nThe review now includes multiple passes across:\n\n- Governance, WIP, and decision flow.\n- CI security and supply chain.\n- Release packaging, provenance, and SBOM posture.\n- Quality tooling and parser boundaries.\n- Documentation, adoption, and product surface.\n- Agent/RBAC and operational boundaries.\n- Agentic control-plane, operational bot drift, issue mirror integrity, and release consumer evidence.\n- Product positioning, marketing, harness-neutral adoption, and runtime/plugin ecosystem growth.\n\n## Findings covered\n\n- WIP and clarification load across active specs.\n- Verify reliability risk from a pass-after-fail pattern observed during review and current open PR evidence.\n- GitHub ruleset/settings evidence gaps that are not fully represented by committed YAML.\n- Release provenance/SLSA follow-up, split between GitHub artifact attestation, npm trusted-publishing strategy, and SBOM posture.\n- Shape B release-flow clarification and proposed ADR status sweep.\n- Parser boundary debt around `parseSimpleYaml` and adopter-doc walkthrough needs.\n- Agentic control-plane threat modeling for local tool permissions, command execution, PR/issue mutation, memory/state files, and operational bot prompts.\n- Operational bot dry-run/drift testing and project-review issue mirror checks.\n- Product ladder clarification: Markdown workflow core, harness adapters, `specorator-runtime`, and purpose-built plugin ecosystem.\n- Promotion proof assets around a traceable feature demo and cross-harness handoff.\n\n## Verification\n\n- `npm ci`\n- `npm run test:scripts`\n- `npm run verify:changed`\n- `npm run verify:json`\n\n## Linked issue\n\nRefs #293\n\n## Known limitations\n\n- Broad review, not exhaustive static analysis of every artifact.\n- Some GitHub settings still need maintainer confirmation outside committed files.\n- The initial `npm run verify:json` failure is documented as a reliability signal, not fixed in this docs-only PR.\n- Runtime/plugin recommendations are positioning and packaging guidance; they do not implement `specorator-runtime` or a plugin.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/294/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/294/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25114224157,
    "node_id": "ME_lADOSNUxQM8AAAABBKm6-c8AAAAF2OymHQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25114224157",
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
    "commit_id": "b19a9baaa06b3b622c6c420e5c10879208d9f8b1",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/b19a9baaa06b3b622c6c420e5c10879208d9f8b1",
    "created_at": "2026-05-03T23:50:19Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/294",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/294/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/294/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/294/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/294",
      "id": 4373199609,
      "node_id": "PR_kwDOSNUxQM7X1hpE",
      "number": 294,
      "title": "docs(quality): add 2026-05 project review",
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
      "comments": 2,
      "created_at": "2026-05-03T22:49:22Z",
      "updated_at": "2026-05-03T23:50:21Z",
      "closed_at": "2026-05-03T23:50:19Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/294",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/294",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/294.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/294.patch",
        "merged_at": "2026-05-03T23:50:19Z"
      },
      "body": "## Summary\n\n- Adds a repository-wide project review under `quality/project-review-2026-05/`.\n- Captures the review plan, git/GitHub history review, findings, improvement proposals, state, web research baseline, and domain-specific deepening passes.\n- Links the review to tracking issue #293.\n\n## Deepened review passes\n\nThe review now includes multiple passes across:\n\n- Governance, WIP, and decision flow.\n- CI security and supply chain.\n- Release packaging, provenance, and SBOM posture.\n- Quality tooling and parser boundaries.\n- Documentation, adoption, and product surface.\n- Agent/RBAC and operational boundaries.\n- Agentic control-plane, operational bot drift, issue mirror integrity, and release consumer evidence.\n- Product positioning, marketing, harness-neutral adoption, and runtime/plugin ecosystem growth.\n\n## Findings covered\n\n- WIP and clarification load across active specs.\n- Verify reliability risk from a pass-after-fail pattern observed during review and current open PR evidence.\n- GitHub ruleset/settings evidence gaps that are not fully represented by committed YAML.\n- Release provenance/SLSA follow-up, split between GitHub artifact attestation, npm trusted-publishing strategy, and SBOM posture.\n- Shape B release-flow clarification and proposed ADR status sweep.\n- Parser boundary debt around `parseSimpleYaml` and adopter-doc walkthrough needs.\n- Agentic control-plane threat modeling for local tool permissions, command execution, PR/issue mutation, memory/state files, and operational bot prompts.\n- Operational bot dry-run/drift testing and project-review issue mirror checks.\n- Product ladder clarification: Markdown workflow core, harness adapters, `specorator-runtime`, and purpose-built plugin ecosystem.\n- Promotion proof assets around a traceable feature demo and cross-harness handoff.\n\n## Verification\n\n- `npm ci`\n- `npm run test:scripts`\n- `npm run verify:changed`\n- `npm run verify:json`\n\n## Linked issue\n\nRefs #293\n\n## Known limitations\n\n- Broad review, not exhaustive static analysis of every artifact.\n- Some GitHub settings still need maintainer confirmation outside committed files.\n- The initial `npm run verify:json` failure is documented as a reliability signal, not fixed in this docs-only PR.\n- Runtime/plugin recommendations are positioning and packaging guidance; they do not implement `specorator-runtime` or a plugin.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/294/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/294/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25114188577,
    "node_id": "SE_lADOSNUxQM8AAAABBKm6-c8AAAAF2OwbIQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25114188577",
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
    "created_at": "2026-05-03T23:46:44Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/294",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/294/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/294/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/294/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/294",
      "id": 4373199609,
      "node_id": "PR_kwDOSNUxQM7X1hpE",
      "number": 294,
      "title": "docs(quality): add 2026-05 project review",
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
      "comments": 2,
      "created_at": "2026-05-03T22:49:22Z",
      "updated_at": "2026-05-03T23:50:21Z",
      "closed_at": "2026-05-03T23:50:19Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/294",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/294",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/294.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/294.patch",
        "merged_at": "2026-05-03T23:50:19Z"
      },
      "body": "## Summary\n\n- Adds a repository-wide project review under `quality/project-review-2026-05/`.\n- Captures the review plan, git/GitHub history review, findings, improvement proposals, state, web research baseline, and domain-specific deepening passes.\n- Links the review to tracking issue #293.\n\n## Deepened review passes\n\nThe review now includes multiple passes across:\n\n- Governance, WIP, and decision flow.\n- CI security and supply chain.\n- Release packaging, provenance, and SBOM posture.\n- Quality tooling and parser boundaries.\n- Documentation, adoption, and product surface.\n- Agent/RBAC and operational boundaries.\n- Agentic control-plane, operational bot drift, issue mirror integrity, and release consumer evidence.\n- Product positioning, marketing, harness-neutral adoption, and runtime/plugin ecosystem growth.\n\n## Findings covered\n\n- WIP and clarification load across active specs.\n- Verify reliability risk from a pass-after-fail pattern observed during review and current open PR evidence.\n- GitHub ruleset/settings evidence gaps that are not fully represented by committed YAML.\n- Release provenance/SLSA follow-up, split between GitHub artifact attestation, npm trusted-publishing strategy, and SBOM posture.\n- Shape B release-flow clarification and proposed ADR status sweep.\n- Parser boundary debt around `parseSimpleYaml` and adopter-doc walkthrough needs.\n- Agentic control-plane threat modeling for local tool permissions, command execution, PR/issue mutation, memory/state files, and operational bot prompts.\n- Operational bot dry-run/drift testing and project-review issue mirror checks.\n- Product ladder clarification: Markdown workflow core, harness adapters, `specorator-runtime`, and purpose-built plugin ecosystem.\n- Promotion proof assets around a traceable feature demo and cross-harness handoff.\n\n## Verification\n\n- `npm ci`\n- `npm run test:scripts`\n- `npm run verify:changed`\n- `npm run verify:json`\n\n## Linked issue\n\nRefs #293\n\n## Known limitations\n\n- Broad review, not exhaustive static analysis of every artifact.\n- Some GitHub settings still need maintainer confirmation outside committed files.\n- The initial `npm run verify:json` failure is documented as a reliability signal, not fixed in this docs-only PR.\n- Runtime/plugin recommendations are positioning and packaging guidance; they do not implement `specorator-runtime` or a plugin.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/294/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/294/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25114188567,
    "node_id": "MEE_lADOSNUxQM8AAAABBKm6-c8AAAAF2OwbFw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25114188567",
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
    "created_at": "2026-05-03T23:46:44Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/294",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/294/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/294/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/294/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/294",
      "id": 4373199609,
      "node_id": "PR_kwDOSNUxQM7X1hpE",
      "number": 294,
      "title": "docs(quality): add 2026-05 project review",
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
      "comments": 2,
      "created_at": "2026-05-03T22:49:22Z",
      "updated_at": "2026-05-03T23:50:21Z",
      "closed_at": "2026-05-03T23:50:19Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/294",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/294",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/294.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/294.patch",
        "merged_at": "2026-05-03T23:50:19Z"
      },
      "body": "## Summary\n\n- Adds a repository-wide project review under `quality/project-review-2026-05/`.\n- Captures the review plan, git/GitHub history review, findings, improvement proposals, state, web research baseline, and domain-specific deepening passes.\n- Links the review to tracking issue #293.\n\n## Deepened review passes\n\nThe review now includes multiple passes across:\n\n- Governance, WIP, and decision flow.\n- CI security and supply chain.\n- Release packaging, provenance, and SBOM posture.\n- Quality tooling and parser boundaries.\n- Documentation, adoption, and product surface.\n- Agent/RBAC and operational boundaries.\n- Agentic control-plane, operational bot drift, issue mirror integrity, and release consumer evidence.\n- Product positioning, marketing, harness-neutral adoption, and runtime/plugin ecosystem growth.\n\n## Findings covered\n\n- WIP and clarification load across active specs.\n- Verify reliability risk from a pass-after-fail pattern observed during review and current open PR evidence.\n- GitHub ruleset/settings evidence gaps that are not fully represented by committed YAML.\n- Release provenance/SLSA follow-up, split between GitHub artifact attestation, npm trusted-publishing strategy, and SBOM posture.\n- Shape B release-flow clarification and proposed ADR status sweep.\n- Parser boundary debt around `parseSimpleYaml` and adopter-doc walkthrough needs.\n- Agentic control-plane threat modeling for local tool permissions, command execution, PR/issue mutation, memory/state files, and operational bot prompts.\n- Operational bot dry-run/drift testing and project-review issue mirror checks.\n- Product ladder clarification: Markdown workflow core, harness adapters, `specorator-runtime`, and purpose-built plugin ecosystem.\n- Promotion proof assets around a traceable feature demo and cross-harness handoff.\n\n## Verification\n\n- `npm ci`\n- `npm run test:scripts`\n- `npm run verify:changed`\n- `npm run verify:json`\n\n## Linked issue\n\nRefs #293\n\n## Known limitations\n\n- Broad review, not exhaustive static analysis of every artifact.\n- Some GitHub settings still need maintainer confirmation outside committed files.\n- The initial `npm run verify:json` failure is documented as a reliability signal, not fixed in this docs-only PR.\n- Runtime/plugin recommendations are positioning and packaging guidance; they do not implement `specorator-runtime` or a plugin.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/294/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/294/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25114142246,
    "node_id": "SE_lADOSNUxQM8AAAABBKm6-c8AAAAF2OtmJg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25114142246",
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
    "created_at": "2026-05-03T23:42:53Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/294",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/294/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/294/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/294/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/294",
      "id": 4373199609,
      "node_id": "PR_kwDOSNUxQM7X1hpE",
      "number": 294,
      "title": "docs(quality): add 2026-05 project review",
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
      "comments": 2,
      "created_at": "2026-05-03T22:49:22Z",
      "updated_at": "2026-05-03T23:50:21Z",
      "closed_at": "2026-05-03T23:50:19Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/294",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/294",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/294.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/294.patch",
        "merged_at": "2026-05-03T23:50:19Z"
      },
      "body": "## Summary\n\n- Adds a repository-wide project review under `quality/project-review-2026-05/`.\n- Captures the review plan, git/GitHub history review, findings, improvement proposals, state, web research baseline, and domain-specific deepening passes.\n- Links the review to tracking issue #293.\n\n## Deepened review passes\n\nThe review now includes multiple passes across:\n\n- Governance, WIP, and decision flow.\n- CI security and supply chain.\n- Release packaging, provenance, and SBOM posture.\n- Quality tooling and parser boundaries.\n- Documentation, adoption, and product surface.\n- Agent/RBAC and operational boundaries.\n- Agentic control-plane, operational bot drift, issue mirror integrity, and release consumer evidence.\n- Product positioning, marketing, harness-neutral adoption, and runtime/plugin ecosystem growth.\n\n## Findings covered\n\n- WIP and clarification load across active specs.\n- Verify reliability risk from a pass-after-fail pattern observed during review and current open PR evidence.\n- GitHub ruleset/settings evidence gaps that are not fully represented by committed YAML.\n- Release provenance/SLSA follow-up, split between GitHub artifact attestation, npm trusted-publishing strategy, and SBOM posture.\n- Shape B release-flow clarification and proposed ADR status sweep.\n- Parser boundary debt around `parseSimpleYaml` and adopter-doc walkthrough needs.\n- Agentic control-plane threat modeling for local tool permissions, command execution, PR/issue mutation, memory/state files, and operational bot prompts.\n- Operational bot dry-run/drift testing and project-review issue mirror checks.\n- Product ladder clarification: Markdown workflow core, harness adapters, `specorator-runtime`, and purpose-built plugin ecosystem.\n- Promotion proof assets around a traceable feature demo and cross-harness handoff.\n\n## Verification\n\n- `npm ci`\n- `npm run test:scripts`\n- `npm run verify:changed`\n- `npm run verify:json`\n\n## Linked issue\n\nRefs #293\n\n## Known limitations\n\n- Broad review, not exhaustive static analysis of every artifact.\n- Some GitHub settings still need maintainer confirmation outside committed files.\n- The initial `npm run verify:json` failure is documented as a reliability signal, not fixed in this docs-only PR.\n- Runtime/plugin recommendations are positioning and packaging guidance; they do not implement `specorator-runtime` or a plugin.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/294/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/294/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25114142214,
    "node_id": "MEE_lADOSNUxQM8AAAABBKm6-c8AAAAF2OtmBg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25114142214",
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
    "created_at": "2026-05-03T23:42:53Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/294",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/294/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/294/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/294/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/294",
      "id": 4373199609,
      "node_id": "PR_kwDOSNUxQM7X1hpE",
      "number": 294,
      "title": "docs(quality): add 2026-05 project review",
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
      "comments": 2,
      "created_at": "2026-05-03T22:49:22Z",
      "updated_at": "2026-05-03T23:50:21Z",
      "closed_at": "2026-05-03T23:50:19Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/294",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/294",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/294.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/294.patch",
        "merged_at": "2026-05-03T23:50:19Z"
      },
      "body": "## Summary\n\n- Adds a repository-wide project review under `quality/project-review-2026-05/`.\n- Captures the review plan, git/GitHub history review, findings, improvement proposals, state, web research baseline, and domain-specific deepening passes.\n- Links the review to tracking issue #293.\n\n## Deepened review passes\n\nThe review now includes multiple passes across:\n\n- Governance, WIP, and decision flow.\n- CI security and supply chain.\n- Release packaging, provenance, and SBOM posture.\n- Quality tooling and parser boundaries.\n- Documentation, adoption, and product surface.\n- Agent/RBAC and operational boundaries.\n- Agentic control-plane, operational bot drift, issue mirror integrity, and release consumer evidence.\n- Product positioning, marketing, harness-neutral adoption, and runtime/plugin ecosystem growth.\n\n## Findings covered\n\n- WIP and clarification load across active specs.\n- Verify reliability risk from a pass-after-fail pattern observed during review and current open PR evidence.\n- GitHub ruleset/settings evidence gaps that are not fully represented by committed YAML.\n- Release provenance/SLSA follow-up, split between GitHub artifact attestation, npm trusted-publishing strategy, and SBOM posture.\n- Shape B release-flow clarification and proposed ADR status sweep.\n- Parser boundary debt around `parseSimpleYaml` and adopter-doc walkthrough needs.\n- Agentic control-plane threat modeling for local tool permissions, command execution, PR/issue mutation, memory/state files, and operational bot prompts.\n- Operational bot dry-run/drift testing and project-review issue mirror checks.\n- Product ladder clarification: Markdown workflow core, harness adapters, `specorator-runtime`, and purpose-built plugin ecosystem.\n- Promotion proof assets around a traceable feature demo and cross-harness handoff.\n\n## Verification\n\n- `npm ci`\n- `npm run test:scripts`\n- `npm run verify:changed`\n- `npm run verify:json`\n\n## Linked issue\n\nRefs #293\n\n## Known limitations\n\n- Broad review, not exhaustive static analysis of every artifact.\n- Some GitHub settings still need maintainer confirmation outside committed files.\n- The initial `npm run verify:json` failure is documented as a reliability signal, not fixed in this docs-only PR.\n- Runtime/plugin recommendations are positioning and packaging guidance; they do not implement `specorator-runtime` or a plugin.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/294/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/294/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25113958038,
    "node_id": "RFRE_lADOSNUxQM8AAAABBKm6-c8AAAAF2OiWlg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25113958038",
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
    "event": "ready_for_review",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-05-03T23:23:10Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/294",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/294/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/294/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/294/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/294",
      "id": 4373199609,
      "node_id": "PR_kwDOSNUxQM7X1hpE",
      "number": 294,
      "title": "docs(quality): add 2026-05 project review",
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
      "comments": 2,
      "created_at": "2026-05-03T22:49:22Z",
      "updated_at": "2026-05-03T23:50:21Z",
      "closed_at": "2026-05-03T23:50:19Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/294",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/294",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/294.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/294.patch",
        "merged_at": "2026-05-03T23:50:19Z"
      },
      "body": "## Summary\n\n- Adds a repository-wide project review under `quality/project-review-2026-05/`.\n- Captures the review plan, git/GitHub history review, findings, improvement proposals, state, web research baseline, and domain-specific deepening passes.\n- Links the review to tracking issue #293.\n\n## Deepened review passes\n\nThe review now includes multiple passes across:\n\n- Governance, WIP, and decision flow.\n- CI security and supply chain.\n- Release packaging, provenance, and SBOM posture.\n- Quality tooling and parser boundaries.\n- Documentation, adoption, and product surface.\n- Agent/RBAC and operational boundaries.\n- Agentic control-plane, operational bot drift, issue mirror integrity, and release consumer evidence.\n- Product positioning, marketing, harness-neutral adoption, and runtime/plugin ecosystem growth.\n\n## Findings covered\n\n- WIP and clarification load across active specs.\n- Verify reliability risk from a pass-after-fail pattern observed during review and current open PR evidence.\n- GitHub ruleset/settings evidence gaps that are not fully represented by committed YAML.\n- Release provenance/SLSA follow-up, split between GitHub artifact attestation, npm trusted-publishing strategy, and SBOM posture.\n- Shape B release-flow clarification and proposed ADR status sweep.\n- Parser boundary debt around `parseSimpleYaml` and adopter-doc walkthrough needs.\n- Agentic control-plane threat modeling for local tool permissions, command execution, PR/issue mutation, memory/state files, and operational bot prompts.\n- Operational bot dry-run/drift testing and project-review issue mirror checks.\n- Product ladder clarification: Markdown workflow core, harness adapters, `specorator-runtime`, and purpose-built plugin ecosystem.\n- Promotion proof assets around a traceable feature demo and cross-harness handoff.\n\n## Verification\n\n- `npm ci`\n- `npm run test:scripts`\n- `npm run verify:changed`\n- `npm run verify:json`\n\n## Linked issue\n\nRefs #293\n\n## Known limitations\n\n- Broad review, not exhaustive static analysis of every artifact.\n- Some GitHub settings still need maintainer confirmation outside committed files.\n- The initial `npm run verify:json` failure is documented as a reliability signal, not fixed in this docs-only PR.\n- Runtime/plugin recommendations are positioning and packaging guidance; they do not implement `specorator-runtime` or a plugin.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/294/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/294/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  }
]
```

## Reviews

### Review 4216977487

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: fa438b9699227d2683e6fe9066882ab410a74cf5
- Submitted: 2026-05-03T23:26:30Z
- URL: https://github.com/Luis85/agentic-workflow/pull/294#pullrequestreview-4216977487


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `fa438b9699`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4216993324

- Author: Luis85
- State: COMMENTED
- Commit: 050b954f34032ceeb15b211b9388df3e5b1e9d2f
- Submitted: 2026-05-03T23:42:41Z
- URL: https://github.com/Luis85/agentic-workflow/pull/294#pullrequestreview-4216993324

_No body._

## Review Comments

### Review Comment 3178931342

- Author: chatgpt-codex-connector[bot]
- Path: quality/project-review-2026-05/project-review-state.md
- Line: 11
- Commit: fa438b9699227d2683e6fe9066882ab410a74cf5
- Created: 2026-05-03T23:26:30Z
- Updated: 2026-05-03T23:26:30Z
- URL: https://github.com/Luis85/agentic-workflow/pull/294#discussion_r3178931342

```diff
@@ -0,0 +1,53 @@
+---
+id: PRV-PRJ-STATE-001
+title: Project review 2026-05 — state
+status: complete
+created: 2026-05-04
+review_slug: project-review-2026-05
+scope: repository-wide project, process, documentation, automation, and governance review
+issue_url: https://github.com/Luis85/agentic-workflow/issues/293
+pr_url: https://github.com/Luis85/agentic-workflow/pull/294
+branch: docs/project-review-2026-05
+commit:
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Record commit SHA before marking review handoff complete**

The state file marks all phases (including Handoff) as complete, but the `commit` field is left empty, which breaks the traceability contract for this workflow and makes it harder to tie the review artifacts to an immutable repository snapshot later. Since `docs/project-review-workflow.md` requires updating `project-review-state.md` with the commit SHA during handoff, this should be populated before considering the review complete.

Useful? React with 👍 / 👎.

### Review Comment 3178949554

- Author: Luis85
- Path: quality/project-review-2026-05/project-review-state.md
- Line: 11
- Commit: fa438b9699227d2683e6fe9066882ab410a74cf5
- Created: 2026-05-03T23:42:41Z
- Updated: 2026-05-03T23:42:42Z
- URL: https://github.com/Luis85/agentic-workflow/pull/294#discussion_r3178949554

```diff
@@ -0,0 +1,53 @@
+---
+id: PRV-PRJ-STATE-001
+title: Project review 2026-05 — state
+status: complete
+created: 2026-05-04
+review_slug: project-review-2026-05
+scope: repository-wide project, process, documentation, automation, and governance review
+issue_url: https://github.com/Luis85/agentic-workflow/issues/293
+pr_url: https://github.com/Luis85/agentic-workflow/pull/294
+branch: docs/project-review-2026-05
+commit:
```

Fixed in `050b954f34032ceeb15b211b9388df3e5b1e9d2f`. I recorded the handoff commit in `quality/project-review-2026-05/project-review-state.md` and added a hand-off note clarifying the traceability anchor. Verified with `npm run verify`.

## Raw API Payload

<details>
<summary>JSON snapshot</summary>

```json
{
  "type": "pull_request",
  "item": {
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/294",
    "id": 3621132868,
    "node_id": "PR_kwDOSNUxQM7X1hpE",
    "html_url": "https://github.com/Luis85/agentic-workflow/pull/294",
    "diff_url": "https://github.com/Luis85/agentic-workflow/pull/294.diff",
    "patch_url": "https://github.com/Luis85/agentic-workflow/pull/294.patch",
    "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/294",
    "number": 294,
    "state": "closed",
    "locked": false,
    "title": "docs(quality): add 2026-05 project review",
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
    "body": "## Summary\n\n- Adds a repository-wide project review under `quality/project-review-2026-05/`.\n- Captures the review plan, git/GitHub history review, findings, improvement proposals, state, web research baseline, and domain-specific deepening passes.\n- Links the review to tracking issue #293.\n\n## Deepened review passes\n\nThe review now includes multiple passes across:\n\n- Governance, WIP, and decision flow.\n- CI security and supply chain.\n- Release packaging, provenance, and SBOM posture.\n- Quality tooling and parser boundaries.\n- Documentation, adoption, and product surface.\n- Agent/RBAC and operational boundaries.\n- Agentic control-plane, operational bot drift, issue mirror integrity, and release consumer evidence.\n- Product positioning, marketing, harness-neutral adoption, and runtime/plugin ecosystem growth.\n\n## Findings covered\n\n- WIP and clarification load across active specs.\n- Verify reliability risk from a pass-after-fail pattern observed during review and current open PR evidence.\n- GitHub ruleset/settings evidence gaps that are not fully represented by committed YAML.\n- Release provenance/SLSA follow-up, split between GitHub artifact attestation, npm trusted-publishing strategy, and SBOM posture.\n- Shape B release-flow clarification and proposed ADR status sweep.\n- Parser boundary debt around `parseSimpleYaml` and adopter-doc walkthrough needs.\n- Agentic control-plane threat modeling for local tool permissions, command execution, PR/issue mutation, memory/state files, and operational bot prompts.\n- Operational bot dry-run/drift testing and project-review issue mirror checks.\n- Product ladder clarification: Markdown workflow core, harness adapters, `specorator-runtime`, and purpose-built plugin ecosystem.\n- Promotion proof assets around a traceable feature demo and cross-harness handoff.\n\n## Verification\n\n- `npm ci`\n- `npm run test:scripts`\n- `npm run verify:changed`\n- `npm run verify:json`\n\n## Linked issue\n\nRefs #293\n\n## Known limitations\n\n- Broad review, not exhaustive static analysis of every artifact.\n- Some GitHub settings still need maintainer confirmation outside committed files.\n- The initial `npm run verify:json` failure is documented as a reliability signal, not fixed in this docs-only PR.\n- Runtime/plugin recommendations are positioning and packaging guidance; they do not implement `specorator-runtime` or a plugin.",
    "created_at": "2026-05-03T22:49:22Z",
    "updated_at": "2026-05-03T23:50:21Z",
    "closed_at": "2026-05-03T23:50:19Z",
    "merged_at": "2026-05-03T23:50:19Z",
    "merge_commit_sha": "b19a9baaa06b3b622c6c420e5c10879208d9f8b1",
    "assignees": [],
    "requested_reviewers": [],
    "requested_teams": [],
    "labels": [],
    "milestone": null,
    "draft": false,
    "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/294/commits",
    "review_comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/294/comments",
    "review_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/294/comments",
    "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/050b954f34032ceeb15b211b9388df3e5b1e9d2f",
    "head": {
      "label": "Luis85:docs/project-review-2026-05",
      "ref": "docs/project-review-2026-05",
      "sha": "050b954f34032ceeb15b211b9388df3e5b1e9d2f",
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
      "sha": "a9b795cea0f0928b2aace13ea713282cde9f29a9",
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
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/294"
      },
      "html": {
        "href": "https://github.com/Luis85/agentic-workflow/pull/294"
      },
      "issue": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/294"
      },
      "comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/294/comments"
      },
      "review_comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/294/comments"
      },
      "review_comment": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}"
      },
      "commits": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/294/commits"
      },
      "statuses": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/050b954f34032ceeb15b211b9388df3e5b1e9d2f"
      }
    },
    "author_association": "OWNER",
    "auto_merge": null,
    "assignee": null,
    "active_lock_reason": null,
    "commits": 7,
    "changed_files": 7,
    "additions": 767,
    "deletions": 0
  },
  "comments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4367468223",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/294#issuecomment-4367468223",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/294",
      "id": 4367468223,
      "node_id": "IC_kwDOSNUxQM8AAAABBFJGvw",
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
      "created_at": "2026-05-03T23:42:52Z",
      "updated_at": "2026-05-03T23:42:52Z",
      "body": "@codex review",
      "author_association": "OWNER",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4367468223/reactions",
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
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4367476125",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/294#issuecomment-4367476125",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/294",
      "id": 4367476125,
      "node_id": "IC_kwDOSNUxQM8AAAABBFJlnQ",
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
      "created_at": "2026-05-03T23:46:42Z",
      "updated_at": "2026-05-03T23:46:42Z",
      "body": "Codex Review: Didn't find any major issues. Can't wait for the next one!\n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "author_association": "NONE",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4367476125/reactions",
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
      "id": 25114224428,
      "node_id": "HRDE_lADOSNUxQM8AAAABBKm6-c8AAAAF2OynLA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25114224428",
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
      "created_at": "2026-05-03T23:50:21Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/294",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/294/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/294/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/294/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/294",
        "id": 4373199609,
        "node_id": "PR_kwDOSNUxQM7X1hpE",
        "number": 294,
        "title": "docs(quality): add 2026-05 project review",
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
        "comments": 2,
        "created_at": "2026-05-03T22:49:22Z",
        "updated_at": "2026-05-03T23:50:21Z",
        "closed_at": "2026-05-03T23:50:19Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/294",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/294",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/294.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/294.patch",
          "merged_at": "2026-05-03T23:50:19Z"
        },
        "body": "## Summary\n\n- Adds a repository-wide project review under `quality/project-review-2026-05/`.\n- Captures the review plan, git/GitHub history review, findings, improvement proposals, state, web research baseline, and domain-specific deepening passes.\n- Links the review to tracking issue #293.\n\n## Deepened review passes\n\nThe review now includes multiple passes across:\n\n- Governance, WIP, and decision flow.\n- CI security and supply chain.\n- Release packaging, provenance, and SBOM posture.\n- Quality tooling and parser boundaries.\n- Documentation, adoption, and product surface.\n- Agent/RBAC and operational boundaries.\n- Agentic control-plane, operational bot drift, issue mirror integrity, and release consumer evidence.\n- Product positioning, marketing, harness-neutral adoption, and runtime/plugin ecosystem growth.\n\n## Findings covered\n\n- WIP and clarification load across active specs.\n- Verify reliability risk from a pass-after-fail pattern observed during review and current open PR evidence.\n- GitHub ruleset/settings evidence gaps that are not fully represented by committed YAML.\n- Release provenance/SLSA follow-up, split between GitHub artifact attestation, npm trusted-publishing strategy, and SBOM posture.\n- Shape B release-flow clarification and proposed ADR status sweep.\n- Parser boundary debt around `parseSimpleYaml` and adopter-doc walkthrough needs.\n- Agentic control-plane threat modeling for local tool permissions, command execution, PR/issue mutation, memory/state files, and operational bot prompts.\n- Operational bot dry-run/drift testing and project-review issue mirror checks.\n- Product ladder clarification: Markdown workflow core, harness adapters, `specorator-runtime`, and purpose-built plugin ecosystem.\n- Promotion proof assets around a traceable feature demo and cross-harness handoff.\n\n## Verification\n\n- `npm ci`\n- `npm run test:scripts`\n- `npm run verify:changed`\n- `npm run verify:json`\n\n## Linked issue\n\nRefs #293\n\n## Known limitations\n\n- Broad review, not exhaustive static analysis of every artifact.\n- Some GitHub settings still need maintainer confirmation outside committed files.\n- The initial `npm run verify:json` failure is documented as a reliability signal, not fixed in this docs-only PR.\n- Runtime/plugin recommendations are positioning and packaging guidance; they do not implement `specorator-runtime` or a plugin.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/294/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/294/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25114224169,
      "node_id": "CE_lADOSNUxQM8AAAABBKm6-c8AAAAF2OymKQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25114224169",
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
      "created_at": "2026-05-03T23:50:19Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/294",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/294/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/294/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/294/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/294",
        "id": 4373199609,
        "node_id": "PR_kwDOSNUxQM7X1hpE",
        "number": 294,
        "title": "docs(quality): add 2026-05 project review",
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
        "comments": 2,
        "created_at": "2026-05-03T22:49:22Z",
        "updated_at": "2026-05-03T23:50:21Z",
        "closed_at": "2026-05-03T23:50:19Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/294",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/294",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/294.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/294.patch",
          "merged_at": "2026-05-03T23:50:19Z"
        },
        "body": "## Summary\n\n- Adds a repository-wide project review under `quality/project-review-2026-05/`.\n- Captures the review plan, git/GitHub history review, findings, improvement proposals, state, web research baseline, and domain-specific deepening passes.\n- Links the review to tracking issue #293.\n\n## Deepened review passes\n\nThe review now includes multiple passes across:\n\n- Governance, WIP, and decision flow.\n- CI security and supply chain.\n- Release packaging, provenance, and SBOM posture.\n- Quality tooling and parser boundaries.\n- Documentation, adoption, and product surface.\n- Agent/RBAC and operational boundaries.\n- Agentic control-plane, operational bot drift, issue mirror integrity, and release consumer evidence.\n- Product positioning, marketing, harness-neutral adoption, and runtime/plugin ecosystem growth.\n\n## Findings covered\n\n- WIP and clarification load across active specs.\n- Verify reliability risk from a pass-after-fail pattern observed during review and current open PR evidence.\n- GitHub ruleset/settings evidence gaps that are not fully represented by committed YAML.\n- Release provenance/SLSA follow-up, split between GitHub artifact attestation, npm trusted-publishing strategy, and SBOM posture.\n- Shape B release-flow clarification and proposed ADR status sweep.\n- Parser boundary debt around `parseSimpleYaml` and adopter-doc walkthrough needs.\n- Agentic control-plane threat modeling for local tool permissions, command execution, PR/issue mutation, memory/state files, and operational bot prompts.\n- Operational bot dry-run/drift testing and project-review issue mirror checks.\n- Product ladder clarification: Markdown workflow core, harness adapters, `specorator-runtime`, and purpose-built plugin ecosystem.\n- Promotion proof assets around a traceable feature demo and cross-harness handoff.\n\n## Verification\n\n- `npm ci`\n- `npm run test:scripts`\n- `npm run verify:changed`\n- `npm run verify:json`\n\n## Linked issue\n\nRefs #293\n\n## Known limitations\n\n- Broad review, not exhaustive static analysis of every artifact.\n- Some GitHub settings still need maintainer confirmation outside committed files.\n- The initial `npm run verify:json` failure is documented as a reliability signal, not fixed in this docs-only PR.\n- Runtime/plugin recommendations are positioning and packaging guidance; they do not implement `specorator-runtime` or a plugin.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/294/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/294/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25114224157,
      "node_id": "ME_lADOSNUxQM8AAAABBKm6-c8AAAAF2OymHQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25114224157",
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
      "commit_id": "b19a9baaa06b3b622c6c420e5c10879208d9f8b1",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/b19a9baaa06b3b622c6c420e5c10879208d9f8b1",
      "created_at": "2026-05-03T23:50:19Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/294",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/294/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/294/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/294/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/294",
        "id": 4373199609,
        "node_id": "PR_kwDOSNUxQM7X1hpE",
        "number": 294,
        "title": "docs(quality): add 2026-05 project review",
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
        "comments": 2,
        "created_at": "2026-05-03T22:49:22Z",
        "updated_at": "2026-05-03T23:50:21Z",
        "closed_at": "2026-05-03T23:50:19Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/294",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/294",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/294.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/294.patch",
          "merged_at": "2026-05-03T23:50:19Z"
        },
        "body": "## Summary\n\n- Adds a repository-wide project review under `quality/project-review-2026-05/`.\n- Captures the review plan, git/GitHub history review, findings, improvement proposals, state, web research baseline, and domain-specific deepening passes.\n- Links the review to tracking issue #293.\n\n## Deepened review passes\n\nThe review now includes multiple passes across:\n\n- Governance, WIP, and decision flow.\n- CI security and supply chain.\n- Release packaging, provenance, and SBOM posture.\n- Quality tooling and parser boundaries.\n- Documentation, adoption, and product surface.\n- Agent/RBAC and operational boundaries.\n- Agentic control-plane, operational bot drift, issue mirror integrity, and release consumer evidence.\n- Product positioning, marketing, harness-neutral adoption, and runtime/plugin ecosystem growth.\n\n## Findings covered\n\n- WIP and clarification load across active specs.\n- Verify reliability risk from a pass-after-fail pattern observed during review and current open PR evidence.\n- GitHub ruleset/settings evidence gaps that are not fully represented by committed YAML.\n- Release provenance/SLSA follow-up, split between GitHub artifact attestation, npm trusted-publishing strategy, and SBOM posture.\n- Shape B release-flow clarification and proposed ADR status sweep.\n- Parser boundary debt around `parseSimpleYaml` and adopter-doc walkthrough needs.\n- Agentic control-plane threat modeling for local tool permissions, command execution, PR/issue mutation, memory/state files, and operational bot prompts.\n- Operational bot dry-run/drift testing and project-review issue mirror checks.\n- Product ladder clarification: Markdown workflow core, harness adapters, `specorator-runtime`, and purpose-built plugin ecosystem.\n- Promotion proof assets around a traceable feature demo and cross-harness handoff.\n\n## Verification\n\n- `npm ci`\n- `npm run test:scripts`\n- `npm run verify:changed`\n- `npm run verify:json`\n\n## Linked issue\n\nRefs #293\n\n## Known limitations\n\n- Broad review, not exhaustive static analysis of every artifact.\n- Some GitHub settings still need maintainer confirmation outside committed files.\n- The initial `npm run verify:json` failure is documented as a reliability signal, not fixed in this docs-only PR.\n- Runtime/plugin recommendations are positioning and packaging guidance; they do not implement `specorator-runtime` or a plugin.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/294/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/294/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25114188577,
      "node_id": "SE_lADOSNUxQM8AAAABBKm6-c8AAAAF2OwbIQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25114188577",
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
      "created_at": "2026-05-03T23:46:44Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/294",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/294/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/294/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/294/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/294",
        "id": 4373199609,
        "node_id": "PR_kwDOSNUxQM7X1hpE",
        "number": 294,
        "title": "docs(quality): add 2026-05 project review",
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
        "comments": 2,
        "created_at": "2026-05-03T22:49:22Z",
        "updated_at": "2026-05-03T23:50:21Z",
        "closed_at": "2026-05-03T23:50:19Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/294",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/294",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/294.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/294.patch",
          "merged_at": "2026-05-03T23:50:19Z"
        },
        "body": "## Summary\n\n- Adds a repository-wide project review under `quality/project-review-2026-05/`.\n- Captures the review plan, git/GitHub history review, findings, improvement proposals, state, web research baseline, and domain-specific deepening passes.\n- Links the review to tracking issue #293.\n\n## Deepened review passes\n\nThe review now includes multiple passes across:\n\n- Governance, WIP, and decision flow.\n- CI security and supply chain.\n- Release packaging, provenance, and SBOM posture.\n- Quality tooling and parser boundaries.\n- Documentation, adoption, and product surface.\n- Agent/RBAC and operational boundaries.\n- Agentic control-plane, operational bot drift, issue mirror integrity, and release consumer evidence.\n- Product positioning, marketing, harness-neutral adoption, and runtime/plugin ecosystem growth.\n\n## Findings covered\n\n- WIP and clarification load across active specs.\n- Verify reliability risk from a pass-after-fail pattern observed during review and current open PR evidence.\n- GitHub ruleset/settings evidence gaps that are not fully represented by committed YAML.\n- Release provenance/SLSA follow-up, split between GitHub artifact attestation, npm trusted-publishing strategy, and SBOM posture.\n- Shape B release-flow clarification and proposed ADR status sweep.\n- Parser boundary debt around `parseSimpleYaml` and adopter-doc walkthrough needs.\n- Agentic control-plane threat modeling for local tool permissions, command execution, PR/issue mutation, memory/state files, and operational bot prompts.\n- Operational bot dry-run/drift testing and project-review issue mirror checks.\n- Product ladder clarification: Markdown workflow core, harness adapters, `specorator-runtime`, and purpose-built plugin ecosystem.\n- Promotion proof assets around a traceable feature demo and cross-harness handoff.\n\n## Verification\n\n- `npm ci`\n- `npm run test:scripts`\n- `npm run verify:changed`\n- `npm run verify:json`\n\n## Linked issue\n\nRefs #293\n\n## Known limitations\n\n- Broad review, not exhaustive static analysis of every artifact.\n- Some GitHub settings still need maintainer confirmation outside committed files.\n- The initial `npm run verify:json` failure is documented as a reliability signal, not fixed in this docs-only PR.\n- Runtime/plugin recommendations are positioning and packaging guidance; they do not implement `specorator-runtime` or a plugin.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/294/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/294/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25114188567,
      "node_id": "MEE_lADOSNUxQM8AAAABBKm6-c8AAAAF2OwbFw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25114188567",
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
      "created_at": "2026-05-03T23:46:44Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/294",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/294/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/294/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/294/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/294",
        "id": 4373199609,
        "node_id": "PR_kwDOSNUxQM7X1hpE",
        "number": 294,
        "title": "docs(quality): add 2026-05 project review",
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
        "comments": 2,
        "created_at": "2026-05-03T22:49:22Z",
        "updated_at": "2026-05-03T23:50:21Z",
        "closed_at": "2026-05-03T23:50:19Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/294",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/294",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/294.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/294.patch",
          "merged_at": "2026-05-03T23:50:19Z"
        },
        "body": "## Summary\n\n- Adds a repository-wide project review under `quality/project-review-2026-05/`.\n- Captures the review plan, git/GitHub history review, findings, improvement proposals, state, web research baseline, and domain-specific deepening passes.\n- Links the review to tracking issue #293.\n\n## Deepened review passes\n\nThe review now includes multiple passes across:\n\n- Governance, WIP, and decision flow.\n- CI security and supply chain.\n- Release packaging, provenance, and SBOM posture.\n- Quality tooling and parser boundaries.\n- Documentation, adoption, and product surface.\n- Agent/RBAC and operational boundaries.\n- Agentic control-plane, operational bot drift, issue mirror integrity, and release consumer evidence.\n- Product positioning, marketing, harness-neutral adoption, and runtime/plugin ecosystem growth.\n\n## Findings covered\n\n- WIP and clarification load across active specs.\n- Verify reliability risk from a pass-after-fail pattern observed during review and current open PR evidence.\n- GitHub ruleset/settings evidence gaps that are not fully represented by committed YAML.\n- Release provenance/SLSA follow-up, split between GitHub artifact attestation, npm trusted-publishing strategy, and SBOM posture.\n- Shape B release-flow clarification and proposed ADR status sweep.\n- Parser boundary debt around `parseSimpleYaml` and adopter-doc walkthrough needs.\n- Agentic control-plane threat modeling for local tool permissions, command execution, PR/issue mutation, memory/state files, and operational bot prompts.\n- Operational bot dry-run/drift testing and project-review issue mirror checks.\n- Product ladder clarification: Markdown workflow core, harness adapters, `specorator-runtime`, and purpose-built plugin ecosystem.\n- Promotion proof assets around a traceable feature demo and cross-harness handoff.\n\n## Verification\n\n- `npm ci`\n- `npm run test:scripts`\n- `npm run verify:changed`\n- `npm run verify:json`\n\n## Linked issue\n\nRefs #293\n\n## Known limitations\n\n- Broad review, not exhaustive static analysis of every artifact.\n- Some GitHub settings still need maintainer confirmation outside committed files.\n- The initial `npm run verify:json` failure is documented as a reliability signal, not fixed in this docs-only PR.\n- Runtime/plugin recommendations are positioning and packaging guidance; they do not implement `specorator-runtime` or a plugin.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/294/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/294/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25114142246,
      "node_id": "SE_lADOSNUxQM8AAAABBKm6-c8AAAAF2OtmJg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25114142246",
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
      "created_at": "2026-05-03T23:42:53Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/294",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/294/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/294/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/294/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/294",
        "id": 4373199609,
        "node_id": "PR_kwDOSNUxQM7X1hpE",
        "number": 294,
        "title": "docs(quality): add 2026-05 project review",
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
        "comments": 2,
        "created_at": "2026-05-03T22:49:22Z",
        "updated_at": "2026-05-03T23:50:21Z",
        "closed_at": "2026-05-03T23:50:19Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/294",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/294",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/294.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/294.patch",
          "merged_at": "2026-05-03T23:50:19Z"
        },
        "body": "## Summary\n\n- Adds a repository-wide project review under `quality/project-review-2026-05/`.\n- Captures the review plan, git/GitHub history review, findings, improvement proposals, state, web research baseline, and domain-specific deepening passes.\n- Links the review to tracking issue #293.\n\n## Deepened review passes\n\nThe review now includes multiple passes across:\n\n- Governance, WIP, and decision flow.\n- CI security and supply chain.\n- Release packaging, provenance, and SBOM posture.\n- Quality tooling and parser boundaries.\n- Documentation, adoption, and product surface.\n- Agent/RBAC and operational boundaries.\n- Agentic control-plane, operational bot drift, issue mirror integrity, and release consumer evidence.\n- Product positioning, marketing, harness-neutral adoption, and runtime/plugin ecosystem growth.\n\n## Findings covered\n\n- WIP and clarification load across active specs.\n- Verify reliability risk from a pass-after-fail pattern observed during review and current open PR evidence.\n- GitHub ruleset/settings evidence gaps that are not fully represented by committed YAML.\n- Release provenance/SLSA follow-up, split between GitHub artifact attestation, npm trusted-publishing strategy, and SBOM posture.\n- Shape B release-flow clarification and proposed ADR status sweep.\n- Parser boundary debt around `parseSimpleYaml` and adopter-doc walkthrough needs.\n- Agentic control-plane threat modeling for local tool permissions, command execution, PR/issue mutation, memory/state files, and operational bot prompts.\n- Operational bot dry-run/drift testing and project-review issue mirror checks.\n- Product ladder clarification: Markdown workflow core, harness adapters, `specorator-runtime`, and purpose-built plugin ecosystem.\n- Promotion proof assets around a traceable feature demo and cross-harness handoff.\n\n## Verification\n\n- `npm ci`\n- `npm run test:scripts`\n- `npm run verify:changed`\n- `npm run verify:json`\n\n## Linked issue\n\nRefs #293\n\n## Known limitations\n\n- Broad review, not exhaustive static analysis of every artifact.\n- Some GitHub settings still need maintainer confirmation outside committed files.\n- The initial `npm run verify:json` failure is documented as a reliability signal, not fixed in this docs-only PR.\n- Runtime/plugin recommendations are positioning and packaging guidance; they do not implement `specorator-runtime` or a plugin.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/294/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/294/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25114142214,
      "node_id": "MEE_lADOSNUxQM8AAAABBKm6-c8AAAAF2OtmBg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25114142214",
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
      "created_at": "2026-05-03T23:42:53Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/294",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/294/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/294/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/294/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/294",
        "id": 4373199609,
        "node_id": "PR_kwDOSNUxQM7X1hpE",
        "number": 294,
        "title": "docs(quality): add 2026-05 project review",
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
        "comments": 2,
        "created_at": "2026-05-03T22:49:22Z",
        "updated_at": "2026-05-03T23:50:21Z",
        "closed_at": "2026-05-03T23:50:19Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/294",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/294",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/294.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/294.patch",
          "merged_at": "2026-05-03T23:50:19Z"
        },
        "body": "## Summary\n\n- Adds a repository-wide project review under `quality/project-review-2026-05/`.\n- Captures the review plan, git/GitHub history review, findings, improvement proposals, state, web research baseline, and domain-specific deepening passes.\n- Links the review to tracking issue #293.\n\n## Deepened review passes\n\nThe review now includes multiple passes across:\n\n- Governance, WIP, and decision flow.\n- CI security and supply chain.\n- Release packaging, provenance, and SBOM posture.\n- Quality tooling and parser boundaries.\n- Documentation, adoption, and product surface.\n- Agent/RBAC and operational boundaries.\n- Agentic control-plane, operational bot drift, issue mirror integrity, and release consumer evidence.\n- Product positioning, marketing, harness-neutral adoption, and runtime/plugin ecosystem growth.\n\n## Findings covered\n\n- WIP and clarification load across active specs.\n- Verify reliability risk from a pass-after-fail pattern observed during review and current open PR evidence.\n- GitHub ruleset/settings evidence gaps that are not fully represented by committed YAML.\n- Release provenance/SLSA follow-up, split between GitHub artifact attestation, npm trusted-publishing strategy, and SBOM posture.\n- Shape B release-flow clarification and proposed ADR status sweep.\n- Parser boundary debt around `parseSimpleYaml` and adopter-doc walkthrough needs.\n- Agentic control-plane threat modeling for local tool permissions, command execution, PR/issue mutation, memory/state files, and operational bot prompts.\n- Operational bot dry-run/drift testing and project-review issue mirror checks.\n- Product ladder clarification: Markdown workflow core, harness adapters, `specorator-runtime`, and purpose-built plugin ecosystem.\n- Promotion proof assets around a traceable feature demo and cross-harness handoff.\n\n## Verification\n\n- `npm ci`\n- `npm run test:scripts`\n- `npm run verify:changed`\n- `npm run verify:json`\n\n## Linked issue\n\nRefs #293\n\n## Known limitations\n\n- Broad review, not exhaustive static analysis of every artifact.\n- Some GitHub settings still need maintainer confirmation outside committed files.\n- The initial `npm run verify:json` failure is documented as a reliability signal, not fixed in this docs-only PR.\n- Runtime/plugin recommendations are positioning and packaging guidance; they do not implement `specorator-runtime` or a plugin.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/294/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/294/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25113958038,
      "node_id": "RFRE_lADOSNUxQM8AAAABBKm6-c8AAAAF2OiWlg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25113958038",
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
      "event": "ready_for_review",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-05-03T23:23:10Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/294",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/294/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/294/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/294/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/294",
        "id": 4373199609,
        "node_id": "PR_kwDOSNUxQM7X1hpE",
        "number": 294,
        "title": "docs(quality): add 2026-05 project review",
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
        "comments": 2,
        "created_at": "2026-05-03T22:49:22Z",
        "updated_at": "2026-05-03T23:50:21Z",
        "closed_at": "2026-05-03T23:50:19Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/294",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/294",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/294.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/294.patch",
          "merged_at": "2026-05-03T23:50:19Z"
        },
        "body": "## Summary\n\n- Adds a repository-wide project review under `quality/project-review-2026-05/`.\n- Captures the review plan, git/GitHub history review, findings, improvement proposals, state, web research baseline, and domain-specific deepening passes.\n- Links the review to tracking issue #293.\n\n## Deepened review passes\n\nThe review now includes multiple passes across:\n\n- Governance, WIP, and decision flow.\n- CI security and supply chain.\n- Release packaging, provenance, and SBOM posture.\n- Quality tooling and parser boundaries.\n- Documentation, adoption, and product surface.\n- Agent/RBAC and operational boundaries.\n- Agentic control-plane, operational bot drift, issue mirror integrity, and release consumer evidence.\n- Product positioning, marketing, harness-neutral adoption, and runtime/plugin ecosystem growth.\n\n## Findings covered\n\n- WIP and clarification load across active specs.\n- Verify reliability risk from a pass-after-fail pattern observed during review and current open PR evidence.\n- GitHub ruleset/settings evidence gaps that are not fully represented by committed YAML.\n- Release provenance/SLSA follow-up, split between GitHub artifact attestation, npm trusted-publishing strategy, and SBOM posture.\n- Shape B release-flow clarification and proposed ADR status sweep.\n- Parser boundary debt around `parseSimpleYaml` and adopter-doc walkthrough needs.\n- Agentic control-plane threat modeling for local tool permissions, command execution, PR/issue mutation, memory/state files, and operational bot prompts.\n- Operational bot dry-run/drift testing and project-review issue mirror checks.\n- Product ladder clarification: Markdown workflow core, harness adapters, `specorator-runtime`, and purpose-built plugin ecosystem.\n- Promotion proof assets around a traceable feature demo and cross-harness handoff.\n\n## Verification\n\n- `npm ci`\n- `npm run test:scripts`\n- `npm run verify:changed`\n- `npm run verify:json`\n\n## Linked issue\n\nRefs #293\n\n## Known limitations\n\n- Broad review, not exhaustive static analysis of every artifact.\n- Some GitHub settings still need maintainer confirmation outside committed files.\n- The initial `npm run verify:json` failure is documented as a reliability signal, not fixed in this docs-only PR.\n- Runtime/plugin recommendations are positioning and packaging guidance; they do not implement `specorator-runtime` or a plugin.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/294/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/294/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    }
  ],
  "reviews": [
    {
      "id": 4216977487,
      "node_id": "PRR_kwDOSNUxQM77WfhP",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `fa438b9699`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/294#pullrequestreview-4216977487",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/294",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/294#pullrequestreview-4216977487"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/294"
        }
      },
      "submitted_at": "2026-05-03T23:26:30Z",
      "commit_id": "fa438b9699227d2683e6fe9066882ab410a74cf5"
    },
    {
      "id": 4216993324,
      "node_id": "PRR_kwDOSNUxQM77WjYs",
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
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/294#pullrequestreview-4216993324",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/294",
      "author_association": "OWNER",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/294#pullrequestreview-4216993324"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/294"
        }
      },
      "submitted_at": "2026-05-03T23:42:41Z",
      "commit_id": "050b954f34032ceeb15b211b9388df3e5b1e9d2f"
    }
  ],
  "reviewComments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178931342",
      "pull_request_review_id": 4216977487,
      "id": 3178931342,
      "node_id": "PRRC_kwDOSNUxQM69eqSO",
      "diff_hunk": "@@ -0,0 +1,53 @@\n+---\n+id: PRV-PRJ-STATE-001\n+title: Project review 2026-05 — state\n+status: complete\n+created: 2026-05-04\n+review_slug: project-review-2026-05\n+scope: repository-wide project, process, documentation, automation, and governance review\n+issue_url: https://github.com/Luis85/agentic-workflow/issues/293\n+pr_url: https://github.com/Luis85/agentic-workflow/pull/294\n+branch: docs/project-review-2026-05\n+commit:",
      "path": "quality/project-review-2026-05/project-review-state.md",
      "commit_id": "fa438b9699227d2683e6fe9066882ab410a74cf5",
      "original_commit_id": "fa438b9699227d2683e6fe9066882ab410a74cf5",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Record commit SHA before marking review handoff complete**\n\nThe state file marks all phases (including Handoff) as complete, but the `commit` field is left empty, which breaks the traceability contract for this workflow and makes it harder to tie the review artifacts to an immutable repository snapshot later. Since `docs/project-review-workflow.md` requires updating `project-review-state.md` with the commit SHA during handoff, this should be populated before considering the review complete.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-03T23:26:30Z",
      "updated_at": "2026-05-03T23:26:30Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/294#discussion_r3178931342",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/294",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178931342"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/294#discussion_r3178931342"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/294"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178931342/reactions",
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
      "original_line": 11,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 11,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178949554",
      "pull_request_review_id": 4216993324,
      "id": 3178949554,
      "node_id": "PRRC_kwDOSNUxQM69euuy",
      "diff_hunk": "@@ -0,0 +1,53 @@\n+---\n+id: PRV-PRJ-STATE-001\n+title: Project review 2026-05 — state\n+status: complete\n+created: 2026-05-04\n+review_slug: project-review-2026-05\n+scope: repository-wide project, process, documentation, automation, and governance review\n+issue_url: https://github.com/Luis85/agentic-workflow/issues/293\n+pr_url: https://github.com/Luis85/agentic-workflow/pull/294\n+branch: docs/project-review-2026-05\n+commit:",
      "path": "quality/project-review-2026-05/project-review-state.md",
      "commit_id": "fa438b9699227d2683e6fe9066882ab410a74cf5",
      "original_commit_id": "fa438b9699227d2683e6fe9066882ab410a74cf5",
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
      "body": "Fixed in `050b954f34032ceeb15b211b9388df3e5b1e9d2f`. I recorded the handoff commit in `quality/project-review-2026-05/project-review-state.md` and added a hand-off note clarifying the traceability anchor. Verified with `npm run verify`.",
      "created_at": "2026-05-03T23:42:41Z",
      "updated_at": "2026-05-03T23:42:42Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/294#discussion_r3178949554",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/294",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178949554"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/294#discussion_r3178949554"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/294"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178949554/reactions",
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
      "original_line": 11,
      "side": "RIGHT",
      "in_reply_to_id": 3178931342,
      "author_association": "OWNER",
      "original_position": 11,
      "position": 1,
      "subject_type": "line"
    }
  ]
}
```

</details>
