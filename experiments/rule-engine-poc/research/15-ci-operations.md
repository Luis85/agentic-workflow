---
title: 15 — CI integration & operations sketch
folder: experiments/rule-engine-poc/research
description: Operational picture for graduating the plan / validate / report workflow from a paste-loop POC into a CI-integrated, API-backed, observable production capability. Costs, secrets, rate limits, alerting, retention, failure modes, and a Day-1/30/90 milestone path.
entry_point: false
---

# 15 — CI integration & operations sketch

This is an SRE-perspective gap analysis, not a build plan. The POC ships three CLIs (`plan` exit `0`, `validate` exit `0/1/2`, `report` exit `0/1/2`), 88 tests, and a prompt-hash sidecar pinning each extraction to the prompt that produced it. What would running this on every pull request actually require? What's missing?

## 1. CI integration shape

**Minimum-viable GitHub Action (sketch, not committed):**

```
on: pull_request
jobs:
  rule-engine:
    runs-on: ubuntu-latest
    permissions: { contents: read, pull-requests: write }
    steps:
      - checkout (full depth so target paths resolve)
      - setup-node 22 + npm ci in experiments/rule-engine-poc
      - npm run plan                         # writes prompts/*.md + .hash
      - run extractor (API call, see §1.2)   # writes extractions/*.json
      - npm run validate                     # exit 1 -> fail job
      - npm run report -- --no-open          # exit 1 -> fail job; exit 2 -> error
      - upload-artifact: prompts/, extractions/, reports/, hashes
      - PR comment: link to the HTML report from artifact URL
```

The human-paste step lives **nowhere** in CI. The paste loop is the lo-fi developer-laptop version; CI calls a real LLM API. The split between `plan` (writes a prompt) and "something invokes the model" (writes an extraction) is exactly the seam the POC was designed around — see [`docs/workflow.md`](../docs/workflow.md) §"Why two commands and not one".

**Swapping orient/extraction to an Anthropic API call** means one new script (call it `extract.ts`) that:

1. Reads `prompts/<id>.md`.
2. Calls `messages.create({model: "claude-opus-4-7", max_tokens: 4096, system: "...", messages: [{role: "user", content: <prompt>}]})`.
3. Parses the text between `<output>` tags, runs `JSON.parse`.
4. Writes `extractions/<id>.json` + a `<id>.meta.json` sidecar with `{model, modelVersion, requestId, inputTokens, outputTokens, latencyMs, timestamp, promptHash}` (the model-invocation log Article 12 wants — see [`research/02-regulatory-auditability.md`](02-regulatory-auditability.md) §7).
5. Retries with backoff on `429` / `529`; gives up after N attempts.

Constrained-decoding (`response_format` JSON-schema) lands as a `v2` of `extract.ts` once stable; until then the `validate` step is the safety net.

## 2. Secrets

- `ANTHROPIC_API_KEY` lives in GitHub Actions **org-level secrets**, scoped to the rule-engine repo set, never echoed to logs. The extractor reads `process.env.ANTHROPIC_API_KEY` and **asserts non-empty** before doing anything else.
- Token redaction: the extractor must scrub `Authorization`, `x-api-key`, `Bearer …` patterns from any error string before writing the meta sidecar or stderr. A `tests/redaction.test.ts` enforces this — easy to forget, easy to leak.
- Per [`docs/steering/operations.md`](../../../docs/steering/operations.md), prod-affecting secrets rotate on a calendar; the extractor must tolerate a 24h overlap window (two keys valid simultaneously).
- Audit logs themselves are not secret, but the *source files* fed into the prompt may contain pre-publication content. Treat the prompt body as the same sensitivity tier as the source files; do **not** archive prompts longer than extractions (see §6).

## 3. Cost

**Per-target back-of-envelope (Opus 4.7, projected 2026 pricing in the order of $15 / $75 per million input/output tokens — confirm at procurement time):**

- One 121 KB prompt ≈ 121,000 chars ≈ **~30k input tokens** (4 chars/token rough rule).
- Output: extraction JSON for the current schema is small — a few dozen flags, generous estimate **~1.5k output tokens**.
- Per-call cost ≈ 30,000 × $15/1M + 1,500 × $75/1M ≈ **$0.45 + $0.11 = ~$0.56 per target**.
- Five targets/PR (current config has two; assume growth) ≈ **$2.80 per PR run**.
- 20 PR pushes/day × $2.80 ≈ **$56/day = ~$1,700/month** in extraction cost alone. Same order as a small SaaS line item.

**Budget controls:** a `MAX_COST_PER_RUN_USD` env var that aborts before the (N+1)-th call when projected spend exceeds it; daily budget cap at the org level via Anthropic console; PR comment that surfaces token usage so cost drift is visible to the engineer who caused it.

Cheaper-model tier (Haiku/Sonnet) for non-merge-blocking previews makes sense at a 10× cost reduction; gate on `pull_request.draft == true` or a `extraction-tier: cheap` PR label.

## 4. Rate limits

Anthropic tier-3 API limits are in the range of 4k RPM / 400k input tokens-per-minute (subject to change — verify at scale-out). The bottleneck for this workload is **input TPM** because each call is ~30k tokens.

- 5 targets/PR × 30k = 150k input tokens to extract a single PR. One PR = ~30% of one minute's TPM budget at tier 3.
- 50 PRs/day × 5 targets × 1 reviewer-cycle = **250 extraction calls/day**, ~7.5M input tokens/day. Headroom on daily limits is fine; *bursts* are the risk (a force-push storm or a merge train).
- Throttling: a **per-repo concurrency lock** (GitHub Actions `concurrency: rule-engine-${{ github.repository }}` with `cancel-in-progress: true`) keeps only one extractor running at a time per repo. Queueing across repos belongs in a small worker tier (see §8).

## 5. Observability

- **Structured logs**: today the CLIs print human strings. Production needs a `--json-logs` flag emitting one NDJSON record per target with `{cli, targetId, verdict, durationMs, promptHash, rulesetHash, flagsHash, engineVersion, errorCode?}`. Ship to whatever log aggregator the org uses (Loki/Datadog/CloudWatch); the existing audit-trail fields ([`docs/audit-trail.md`](../docs/audit-trail.md)) are the schema.
- **Per-target latencies**: extractor latency (LLM call) is the only meaningful one; `plan`/`validate`/`report` are sub-second. Track p50/p95/p99 by model ID.
- **Verdict distribution over time**: a daily aggregate of `count by verdict by target by week` — the headline drift signal. Goes on a Grafana board next to the verify-gate KPIs.
- **JSON outputs as a metrics source**: yes, but the report HTML is not the right surface. The eventually-needed `--json` mode for `report` (the engine already returns `VerdictResult`; just expose it) is the metrics source. Until then, log emission has to cover it.

## 6. Alerting

- **Page-worthy** (rare): repeated `validate` failures on `main` for >1h — means prompt + LLM drifted enough that extractions don't match the schema. Either the model regressed or the schema changed under us.
- **Page-worthy**: extraction-cost burn-rate exceeds 2× the 30-day baseline (catches a runaway loop or a prompt explosion).
- **Ticket-worthy** (next-business-day): verdict-distribution shift — e.g., `blocked` rate > 2σ from rolling baseline. Could be a real quality problem, could be prompt drift; either way investigate.
- **Ticket-worthy**: stale-extraction rate > 0 in any 24h window. The prompt-hash sidecar makes this measurable; an unmatched hash means a developer edited sources between `plan` and `report` and the extraction is from the wrong prompt.
- **Do not page** on `report` exit-code 1 (`blocked`) — that's a working alarm, not a system fault. The alarm is for the engineer whose PR got blocked, not for SRE.

## 7. Storage / retention

The POC writes everything under `experiments/rule-engine-poc/{prompts,extractions,reports}`. Three options for production:

| Tier | Where | How long | Why |
|---|---|---|---|
| Hot | GitHub Actions artifacts | 30 days | CI default; cheap; URL link from PR comments |
| Warm | S3 + lifecycle rule | 13 months | Cheap; sufficient for Article 19 "at least 6 months" floor and "as long as system in service" intent for high-risk uses |
| Cold | S3 Glacier | 7 years | For Annex IV technical-file evidence; only verdicts on flagged PRs, not the everyday stream |

What to store, minimally, per run: `prompts/<id>.md`, `prompts/<id>.md.hash`, `extractions/<id>.json`, `extractions/<id>.meta.json` (the model-invocation log), `reports/<id>.html`, and the engine's `VerdictResult` as JSON. The hash chain (rulesetHash, flagsHash, engineVersion, promptHash) is what makes any of this replayable later.

For EU AI Act: a non-trivial chunk of this **only** matters once the system is classified high-risk. For internal-dev-quality-gate use, the POC is well below the Annex III line — but the architecture lets us flip the switch without a re-platform.

## 8. CI-specific failure modes

- **Ephemeral runners**: the prompt-hash sidecar (`prompts/<id>.md.hash`) must travel with the extraction. If extractions are committed to branches, hashes must be too; otherwise they only co-exist on a single runner. Easier: never commit, always rebuild both in the same job.
- **Browser open in CI**: `report.ts` already supports `--no-open`. CI must always pass it; the `openBrowser: true` config default is laptop-friendly, CI-hostile. A second look at `open-browser.ts` for `CI=true` env auto-detect would be friendly.
- **Colored output in CI logs**: the CLIs don't appear to ANSI-colour today (good); keep it that way, or gate on `NO_COLOR`/`process.stdout.isTTY`.
- **Path resolution**: `paths: ["../../specs/..."]` is repo-relative and works fine in CI as long as `actions/checkout` ran at the repo root with `fetch-depth: 0` (for branch comparisons later).
- **Concurrent PR runs touching the same target**: each runner has its own `extractions/` so this is safe — but if the eventual worker tier shares storage, lock per `targetId`.

## 9. Production diff from POC

The POC does not yet have, and production needs:

1. **API extractor** (`src/extract.ts`) replacing the manual paste. Model-invocation log written as a sidecar.
2. **Persistent state**: extractions in object storage, not just a runner tmpfs.
3. **Queued workers**: pulls extraction jobs off SQS / Pub/Sub; smooths bursts; isolates the API budget from CI job timeouts.
4. **Drift dashboards**: verdict distribution, validate-failure rate, stale-extraction rate, per-target latency, $/run.
5. **Model A/B harness**: route X% of extractions to a candidate model, diff the resulting `flagsHash`; verdict-disagreement rate is the metric. Mirrors what [`research/02`](02-regulatory-auditability.md) §6 calls "flag-extraction calibration".
6. **Fairness audit cron**: monthly disparate-impact pass over historical extractions (per `research/02` §6 point 3).
7. **Rule-change on-call**: rules under `rules/quality-gates.yaml` get a CODEOWNERS gate + an ADR-shaped changelog. A "rule bump" is a production-affecting change (Article IX); past authorisation does not extend across edits.
8. **Runbook** for the four pageable conditions in §6 — none exists today; this file is upstream of writing one.

## 10. Day-1 / Day-30 / Day-90

**Day 1** (graduate from `experiments/`):
- API extractor lives behind an `--api` flag on the existing `plan`/`extract`/`report` split.
- Single non-blocking GitHub Actions workflow comments on PRs with the verdict and a link to the HTML report artifact.
- `ANTHROPIC_API_KEY` provisioned; cost cap at $50/day org-wide; concurrency lock per-repo.
- NDJSON logs to stdout, scraped by whatever log pipeline already exists.

**Day 30** (trust):
- Verdict + cost + latency dashboard live; verify the verdict distribution is stable across a fortnight before promoting to blocking.
- Promote to **required check** on one repo as a pilot.
- S3 bucket with 13-month lifecycle; extraction + meta + verdict JSON copied out of CI artifacts on every run.
- Page-worthy alerts (§6) wired to the on-call rotation; one runbook page per alert.

**Day 90** (steady-state):
- Required check on all in-scope repos.
- Model A/B harness running on 5% of traffic; first calibration report published.
- Monthly fairness-audit job; results into the dossier folder.
- Rule-set under semver with signed releases; `as-of` lookup for old verdicts proven by a quarterly replay drill (re-run last quarter's blocked PRs against current rules + pinned engine, confirm the chain still resolves).

## What this is not

- **Not a commitment to ship.** This is the operational picture against which a build proposal would be sized.
- **Not the regulatory readiness story.** [`research/02`](02-regulatory-auditability.md) is. This file is downstream of those obligations.
- **Not validated against real cost data.** All dollar figures are 2026 list-price projections; replace with negotiated rates before budgeting.
