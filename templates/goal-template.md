---
title: <goal-title>
slug: <slug>
created: YYYY-MM-DD
status: active
session_horizon: <e.g., "single session" or "multi-session">
---

# Goal: <title>

## Objective

<One clear, actionable statement of what this session will accomplish.>

---

**Stop-hook condition** *(copy verbatim to `/goal <paste here>`)*:

> <Precise, verifiable condition string — ≤2 sentences. Stack checks with AND. Include a turn/time bound if horizon is long.>

---

## Success criteria

- [ ] <criterion 1 — must map to a verifiable check>
- [ ] <criterion 2>
- [ ] <criterion 3>

## Verification method

```bash
<command that proves the session is done, e.g. npm test or git status>
```

## In scope

- <file, module, or domain 1>
- <file, module, or domain 2>

## Out of scope

- <explicitly excluded item 1>

## Constraints

- <hard constraint, or "None beyond project conventions">

## Permitted autonomy

- **Claude may do freely:** <list, e.g. edit files, run tests, read docs>
- **Claude must ask before:** <list, e.g. opening PRs, destructive operations>
- **Claude must never do:** <list, or "Nothing beyond project deny rules">

## Known unknowns

- <discovery item, or "None identified">

## Session log

*(Append at each session boundary: decisions made, constraints discovered, open questions.)*
