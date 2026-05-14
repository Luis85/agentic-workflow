---
number: 241
kind: pull-request
type: pull-request
type_locked: false
title: "fix(release): combine create+upload, promote draft if exists (#233)"
aliases:
  - "fix(release): combine create+upload, promote draft if exists (#233)"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/241
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-02T20:27:28Z
updated_at: 2026-05-02T21:27:00Z
closed_at: 2026-05-02T21:26:58Z
comments_count: 0
events_count: 14
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-02T21:26:58Z
merge_commit_sha: d6a71ef24a28a726863c07108a6ee497a9a8b308
base_ref: main
head_ref: fix/release-yml-promote-draft-if-exists
review_count: 3
review_comments_count: 3
commit_count: 4
changed_files: 2
additions: 109
deletions: 36
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/241

## Summary

Prevention **B** and **C** from [[233-fix-v05-1-ship-proper-github-release-for-v0-5-immutable]] punch list. Both touch step 9a of \`release.yml\` so they ship together.

The v0.5.0 incident sat in the gap between \`gh release create\` (step 9a) and \`gh release upload\` (step 11). When the upload failed, the operator went investigating; the Release got deleted; GitHub burned the \`v0.5.0\` tag. This PR removes that gap and makes the two-step CLAR-V05-003 dispatch path stop creating two Releases per tag.

## B — combine create + asset upload

\`gh release create\` now takes the tarball as a positional argument. One transaction, no intermediate "Release page exists but asset is missing" state. Step 11 is gone (comment retained pointing at this PR / [[233-fix-v05-1-ship-proper-github-release-for-v0-5-immutable]]).

## C — promote draft if exists

Step 9a now runs \`gh release view\` first:

- **Release exists** (e.g. draft from step 1 of the two-step dispatch): \`gh release edit --draft=<bool> --prerelease=<bool>\` flips flags on the existing Release (generated notes preserved), then \`gh release upload --clobber\` replaces the asset. One Release per tag.
- **Release does not exist**: fall through to the B path — \`gh release create [...flags] \"\${TARBALL}\"\`.

The two-step path was the source of the orphan draft (id \`316716256\` in the v0.5.0 incident, id \`316748115\` during the v0.5.1 recovery). Now there's one Release across the dispatch sequence.

## Operator-guide updates (rides with this PR per memory rules)

- §5 step list: describes the create-with-asset transaction and the promote branch.
- §7 intro: rerunning the workflow against an existing draft is now safe; rule narrows to "use manual commands for \`npm publish\` retries or asset-upload-only fixes".
- §7.1: updated wording — workflow rerun is no longer a hard "do not".

## Diff size

- \`.github/workflows/release.yml\` — step 9a body replaced; step 11 step block replaced with a comment block. Net +44 lines (the new branching logic plus comments).
- \`docs/release-operator-guide.md\` — three small wording updates in §5, §7 intro, §7.1.

## Test plan

- [x] \`npm run verify\` green locally (22.6s).
- [ ] **Integration test = next dispatch.** v0.5.2 or v0.6's first dispatch will exercise the create path; the two-step CLAR-V05-003 dispatch (draft+prerelease → stable+publish) will exercise the promote path. The acceptance bar is "one Release per tag, asset attached".

## What this does not touch

- The \`gh release create\` "release already exists" race that [[233-fix-v05-1-ship-proper-github-release-for-v0-5-immutable]] prevention B / C also hint at — the new \`gh release view\` probe runs as one operation; if a draft is created between the probe and the create call, we still hit 422. That's a vanishingly rare race in a single-operator dispatch and not worth a transactional fix; left out of scope.
- Prevention E (Layer-1 readiness probe for the repo immutable-Releases setting) — that's the next PR.

Refs [[233-fix-v05-1-ship-proper-github-release-for-v0-5-immutable]] prevention B + C · ADR-0020 · SPEC-V05-002.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
