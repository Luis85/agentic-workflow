---
title: Rule DSL reference
folder: experiments/rule-engine-poc/docs
description: YAML grammar for declarative rules — every condition operator and grouping construct, with examples.
entry_point: false
---

# Rule DSL reference

Rules are declared as a YAML list. Each rule has a stable id, a priority, a `when` clause, and a `then` clause.

## Top-level shape

```yaml
- id: <stable-id>              # required, string, unique
  description: <human prose>   # required, informational only (not hashed)
  stage: <stage-name>          # optional, informational tag
  priority: <integer>          # required, higher fires earlier
  when:                        # required, at least one of: all | any | not
    all:  [<condition>, ...]
    any:  [<condition>, ...]
    not:  [<condition>, ...]
  then:                        # required
    verdict: <Verdict>         # blocked | needs-attention | ready-to-progress | unknown
    weight:  <integer>         # informs action prioritisation within a tier
    actions: [<string>, ...]   # action identifiers surfaced when the rule matches
  tags: [<tag>, ...]           # optional, informational
```

The `description` and `tags` fields are intentionally excluded from the rule's content hash so that documentation edits do not invalidate replay.

## Condition shape

A condition references one flag and applies one or more operators. If multiple operators are present on a single condition, all must match.

```yaml
- flag: <flag-name>
  eq: <value>          # deep equality
  ne: <value>          # deep inequality
  gt: <number>         # observed > value (numeric only)
  lt: <number>         # observed < value (numeric only)
  in: [<value>, ...]   # observed is deep-equal to one of the listed values
  regex: "<pattern>"   # observed is a string that matches (no flags, fresh instance)
  exists: <boolean>    # observed flag is present (true) or absent (false)
```

## Operators by example

### `eq` and `ne`

```yaml
- id: ci-must-be-green
  description: PR is blocked while CI is failing.
  priority: 100
  when:
    all:
      - flag: ci_passing
        eq: true
      - flag: build_target
        ne: legacy
  then:
    verdict: ready-to-progress
    weight: 100
    actions: [advance]
```

`eq` works on booleans, numbers, strings, and arrays (deep equality).

### `gt` and `lt`

```yaml
- id: stale-after-7-days
  description: PR has not been touched in over 7 days.
  priority: 50
  when:
    all:
      - flag: days_since_last_push
        gt: 7
  then:
    verdict: needs-attention
    weight: 25
    actions: [ping-author]
```

`gt` and `lt` only match when the observed value is a `number`. A string `"8"` will not match `gt: 7`.

### `in`

```yaml
- id: req-stage-or-later
  description: Applies once we've reached requirements stage.
  priority: 80
  when:
    all:
      - flag: current_stage
        in: [requirements, design, specification, implementation, testing, review]
  then:
    verdict: needs-attention
    weight: 10
    actions: [check-stage]
```

`in` does a deep-equality check against each listed value.

### `regex`

```yaml
- id: claude-branch-policy
  description: Branches under claude/ get an extra review pass.
  priority: 40
  when:
    all:
      - flag: branch
        regex: "^claude/"
  then:
    verdict: needs-attention
    weight: 10
    actions: [request-secondary-review]
```

A fresh `RegExp` is constructed each time the condition is evaluated; no shared `lastIndex`.

### `exists`

```yaml
- id: requires-extraction-version
  description: Extraction must declare which LLM version it came from.
  priority: 100
  when:
    all:
      - flag: extracted_by_llm_version
        exists: true
  then:
    verdict: needs-attention
    weight: 10
    actions: [require-version-tag]
```

`exists: false` matches when the flag key is **not** present on the extraction object. This is distinct from a flag being present with value `null`.

## Grouping: `all`, `any`, `not`

Combine grouping constructs in a single `when` to express compound logic.

```yaml
when:
  all:                             # every listed condition must match
    - flag: ci_passing
      eq: true
    - flag: has_merge_conflicts
      eq: false
  any:                             # at least one listed condition must match
    - flag: approvals_count
      gt: 1
    - flag: is_emergency
      eq: true
  not:                             # the inner condition must NOT match
    - flag: is_blocked_label
      eq: true
```

When multiple groups appear in one `when`, **all** groups must be satisfied (logical AND across `all` / `any` / `not`).

## Verdicts

The engine recognises four verdict tiers, ordered by severity:

| Tier | Meaning | Exit code |
|---|---|---|
| `blocked` | A gate condition has failed; do not progress. | `1` |
| `needs-attention` | Soft warning; progression allowed with note. | `0` |
| `ready-to-progress` | Stage Definition of Done satisfied. | `0` |
| `unknown` | No rule matched; default fallback. | `0` |

`blocked` always wins over any number of `ready-to-progress` rules.

## Missing flags

A rule that references a flag not present in the extraction fails with reason `"flag missing in extraction"`. The condition appears in the audit trail with `matched=false` and a `reason` field — surfacing the gap rather than swallowing it.

`exists: false` is the one operator that explicitly tolerates absence: it only matches when the flag is absent.

## Schema validation

The loader rejects malformed rules at load time with a helpful error:

- Missing `id`, `priority`, `when`, `then`, `then.verdict`, `then.weight`, `then.actions`
- `when` with no `all`, `any`, or `not` group
- Non-numeric `priority` or `then.weight`

A malformed rule file is a load-time failure, not a runtime warning.
