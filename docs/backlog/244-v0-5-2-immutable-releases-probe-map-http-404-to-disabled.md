---
number: 244
kind: issue
type: issue
type_locked: false
title: "v0.5.2 — Immutable-releases probe: map HTTP 404 to disabled (state-machine completeness)"
aliases:
  - "v0.5.2 — Immutable-releases probe: map HTTP 404 to disabled (state-machine completeness)"
state: closed
state_reason: COMPLETED
url: https://github.com/Luis85/agentic-workflow/issues/244
author: Luis85
labels:
  - enhancement
  - area:scripts
  - P2
milestone: v0.5.2
assignees: []
created_at: 2026-05-02T22:59:27Z
updated_at: 2026-05-03T17:39:49Z
closed_at: 2026-05-03T17:39:49Z
comments_count: 0
events_count: 6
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
  - enhancement
  - area:scripts
  - P2
  - kind/issue
  - type/issue
  - status/cancelled
  - milestone/v0.5.2
---

Source: https://github.com/Luis85/agentic-workflow/issues/244

## Context

Follow-up flagged in [#233 closeout]([[233-fix-v05-1-ship-proper-github-release-for-v0-5-immutable]]#issuecomment-4364863658) and during the [#240 round-7 review loop]([[240-docs-release-add-immutable-releases-pre-condition-recovery]]). Not blocking — current behaviour is correct (no false-positive warnings) — but the state machine is incomplete and the docs have already been corrected to the contract while the code lags.

## What the code does today

`scripts/check-release-readiness.ts` `realGitHub().immutableReleasesSetting()` returns `ImmutableSettingProbe` (`"enabled" | "disabled" | "denied" | "unknown"`) with the following mapping:

| `gh api repos/{owner}/{repo}/immutable-releases` outcome | Current return | Comment |
|---|---|---|
| HTTP 200 + jq `true` | `"enabled"` | ✅ correct |
| HTTP 200 + jq `false` | `"disabled"` | dead branch — endpoint does not return 200 with `enabled=false` per the GitHub REST contract |
| HTTP 401 / 403 / `Bad credentials` / `Resource not accessible` | `"denied"` | ✅ correct (round-3 fix on [[242-feat-release-add-layer-1-immutable-releases-probe-233]]) |
| HTTP 404 | `"unknown"` | ❌ should be `"disabled"` per the GitHub REST contract |
| Anything else | `"unknown"` | ✅ correct |

Per the GitHub REST docs (`GET /repos/{owner}/{repo}/immutable-releases`), the endpoint returns:

- **HTTP 404** when the setting is **disabled** (the safe state on a freshly created repo).
- **HTTP 200** with `{"enabled": <bool>, "enforced_by_owner": <bool>}` when the setting is enabled (`enforced_by_owner` disambiguates repo-level vs org-level toggle).

The 200-with-`enabled=false` branch in the current code is a dead path; the 404→`unknown` branch silently misses the disabled-confirmation signal.

## Why it matters (and why it doesn't block)

`checkRepoImmutableSetting()` only emits warnings for `"enabled"` and `"denied"`; both `"disabled"` and `"unknown"` produce no warning. So the user-facing effect is identical today: no false-positive warning fires when the setting is off.

The cost of the gap is observability:

- **CI logs** today read "probe returned unknown" on every dispatch against a repo with the setting off. They should read "probe returned disabled".
- A future check that wants to *fail closed* on `"unknown"` (because that means the probe genuinely could not determine state) will mis-classify every safe-state run as a transient failure.

## Fix

Update `realGitHub()` in `scripts/check-release-readiness.ts`:

1. In the `catch` block, distinguish HTTP 404 from other errors. `gh api` exits non-zero on 404 and writes `HTTP 404` to stderr (already pattern-matched alongside 401/403). Add a 404 branch that returns `"disabled"`.
2. Drop the dead `trimmed === "false"` branch from the success path; the endpoint never returns that shape.
3. Update the comment block to cite the REST contract directly.

Tests in `tests/scripts/release-readiness.test.ts` already cover all four `ImmutableSettingProbe` states at the `checkRepoImmutableSetting()` layer; the change is in the `realGitHub()` adapter only.

## Acceptance

- [ ] `realGitHub().immutableReleasesSetting()` returns `"disabled"` on HTTP 404.
- [ ] Dead `trimmed === "false"` branch removed.
- [ ] Comment block cites the GitHub REST contract (404 = disabled, 200 = enabled with `enforced_by_owner` field).
- [ ] CI log line on a fresh repo reads "probe returned disabled" rather than "probe returned unknown" (or whatever the current log shape is — verify after the change).
- [ ] No change to `checkRepoImmutableSetting()` warning emission semantics. No change to existing tests.

## References

- [#233]([[233-fix-v05-1-ship-proper-github-release-for-v0-5-immutable]]) — original incident + closeout.
- [#242]([[242-feat-release-add-layer-1-immutable-releases-probe-233]]) — added the probe.
- [#240]([[240-docs-release-add-immutable-releases-pre-condition-recovery]]) — operator-guide §1 pre-condition 5 + §10 warnings table; the doc currently aligns with the REST contract while the code does not.
- `docs/release-operator-guide.md` §1 pre-condition 5 — already documents 404 = disabled.
- `scripts/check-release-readiness.ts` `realGitHub()` — site of the fix.
- `scripts/lib/release-readiness.ts` `ImmutableSettingProbe` — type definition.
