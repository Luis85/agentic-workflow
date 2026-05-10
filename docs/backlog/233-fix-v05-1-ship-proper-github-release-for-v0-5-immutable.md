---
number: 233
kind: issue
type: bug
type_locked: false
title: "fix(v05.1): ship proper GitHub Release for v0.5 (immutable-releases incident recovery)"
aliases:
  - "fix(v05.1): ship proper GitHub Release for v0.5 (immutable-releases incident recovery)"
state: closed
state_reason: COMPLETED
url: https://github.com/Luis85/agentic-workflow/issues/233
author: Luis85
labels:
  - bug
  - release
milestone: null
assignees: []
created_at: 2026-05-02T16:05:13Z
updated_at: 2026-05-02T22:59:33Z
closed_at: 2026-05-02T22:32:18Z
comments_count: 3
events_count: 18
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
  - release
  - kind/issue
  - type/bug
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/issues/233

## Background

v0.5.0 publish on 2026-05-02 hit GitHub's **Immutable Releases** repo setting. Sequence:

1. Step 1 (draft+prerelease) created draft Release `316716256` with tarball + generated notes — fine.
2. Step 2 (stable+publish) ran `gh release create v0.5.0 --target main --verify-tag --generate-notes`. Created a **separate** stable Release (`316716370`) which GitHub auto-marked `immutable: true`.
3. `gh release upload v0.5.0 ... --clobber` failed with `HTTP 422 Cannot upload assets to an immutable release`.
4. npm publish step had already succeeded — `@luis85/agentic-workflow@0.5.0` is live on GitHub Packages.
5. Operator deleted Release `316716370` to retry. Result: tag `v0.5.0` permanently flagged "used by an immutable release". No new Release can use the tag (`HTTP 422 tag_name was used by an immutable release`).

## Current state

- ✅ npm `@luis85/agentic-workflow@0.5.0` published.
- ✅ Tag `v0.5.0` exists on `main` at `96ff77a`.
- ⚠️ GitHub Release for `v0.5.0` exists only as a draft (`316716256`, `untagged-67cb63246f7b3f3c11be` URL).
- ⚠️ No stable public-facing Release page for v0.5.0.

## Decisions needed

1. **Disable repo Immutable Releases setting** so v0.5.1+ can publish stable Releases without the auto-immutable burn. Settings → General → Releases → toggle off.
2. **v0.5.1 ships a proper Release** carrying a forward note pointing back to v0.5.0's npm-only state, or supersedes via deprecate + new asset.
3. **Workflow hardening (carry-forward action):** add a Layer 1 readiness check or release-yml step that detects + fails before re-running on a burned tag (needs investigation — GitHub's "tag_name was used" appears post-create, not pre).
4. **Operator guide §6/§7 update:** add the "post-publish asset upload failed against immutable release" recovery scenario explicitly. Don't delete the immutable Release — leave it as-is and document the missing asset; the npm package is the consumer-facing artifact.

## Action items (for v0.5.1)

- [ ] User: disable Immutable Releases repo setting.
- [ ] PR: append incident note to `specs/version-0-5-plan/retrospective.md` (R-V05-006), `specs/version-0-5-plan/release-notes.md` §Known limitations, and `CHANGELOG.md` `[v0.5.0]` Notes section.
- [ ] PR: update `docs/release-operator-guide.md` §6 and §10 (diagnostic table) to cover `tag_name was used by an immutable release`.
- [ ] PR: add `RELEASE_READINESS_TAG_BURNED` diagnostic if feasible (probe via `gh api` against `releases/generate-notes` or similar).
- [ ] Decision: ship v0.5.1 as a "missing v0.5.0 Release recovery" or treat v0.5.1 as the originally planned issue-breakdown patch and roll v0.5.0 forward without a public Release.
