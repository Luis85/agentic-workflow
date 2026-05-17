---
title: <one-line summary of the amendment>
article_touched: <e.g., Article III — Human Gates>
proposed_at: <ISO-8601 timestamp>
proposed_by: <human name or role>
status: <proposed | accepted | rejected>
---

> This template is the artifact required by [`memory/constitution.md`](../memory/constitution.md) §"Amendment process". An amendment without a filled instance of this template is not valid — the constitution may not be edited silently.

# Constitution Amendment — <one-line summary>

One proposal, one file. Lives alongside the constitution (typically `goals/<slug>/amendments/<YYYY-MM-DD>-amend-<n>.md`) and is referenced from the amendment log when accepted.

## Current text

Verbatim block from [`memory/constitution.md`](../memory/constitution.md) that the amendment replaces. Quote enough surrounding context to make the change unambiguous.

```
<Paste the exact current text here, including the article header if a whole article is touched.>
```

## Proposed text

Verbatim block that will replace the current text on acceptance. The diff between the two blocks is the amendment.

```
<Paste the exact proposed text here.>
```

## Rationale

Why the change is needed. What failure mode prompted it. Three to six sentences.

- <Concrete loop, review, or incident that surfaced the gap.>
- <Why the current text could not be made to cover the case via interpretation alone.>
- <Why this wording, not an alternative.>

## Affected templates / agents / skills

List every file that may need updating once the amendment is accepted. The accepting human walks this list to keep downstream artifacts from drifting.

- `templates/<file>.md` — <what changes>.
- `agents/<file>.md` — <what changes>.
- `skills/<namespace>/SKILL.md` — <what changes>.
- `docs/<file>.md` — <what changes>.

## Version bump

- **Current version:** <e.g., 0.1>
- **New version:** <e.g., 0.2>

Amendments to Articles I–III (Goal Primacy, Phase Isolation, Human Gates) are load-bearing and warrant a minor-version bump at minimum. Wording-only changes may be patch-level.

## Human approval

Required for `status: accepted`. Without these three lines filled in, the amendment is not in force.

- **Approver:** <name or role>
- **Approved at:** <ISO-8601 timestamp>
- **Signature:** <free-text acknowledgement — e.g., "Approved as written, no scope expansion intended.">

## See also

- [`memory/constitution.md`](../memory/constitution.md) — the document being amended.
- [`lessons-template.md`](lessons-template.md) — recurring failures captured here often justify an amendment.
- [`docs/method.md`](../docs/method.md) — the method definition the constitution governs.
