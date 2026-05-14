---
title: "Agentic Security Findings"
description: "Finding-record template for the agentic security review path. One finding per risk item where status is not satisfied."
---
# Agentic Security Findings

> Copy this template to `quality/<review-slug>/agentic-security-findings.md` when running the agentic security review. One finding per incomplete or failed checklist item.

## Review metadata

| Field | Value |
|---|---|
| **Review date** | YYYY-MM-DD |
| **Reviewer** | |
| **Feature / system** | |
| **Scope** | |
| **Reference** | `docs/agentic-security-review.md` |

---

## Finding record

### Finding AGS-NNNN

| Field | Value |
|---|---|
| **Check ID** | AGS-NNN |
| **Risk category** | (1–7 from `docs/agentic-security-review.md`) |
| **Severity** | critical / high / medium / low |
| **Status** | open / mitigated / accepted / deferred |
| **Evidence** | (what was observed or tested) |
| **Mitigation** | (what change reduces this risk) |
| **Residual risk** | (what risk remains after mitigation) |
| **Follow-up** | (issue link, ADR, owner, due date) |

---

*(Add one `### Finding AGS-NNNN` section per incomplete or failed check. Remove this template comment block before committing.)*

## Summary

| Category | Findings | Mitigated | Accepted | Deferred |
|---|---|---|---|---|
| 1. Goal hijacking | | | | |
| 2. Tool misuse | | | | |
| 3. Excessive agency | | | | |
| 4. Memory poisoning | | | | |
| 5. Secrets exposure | | | | |
| 6. Handoff failures | | | | |
| 7. Observability | | | | |
| **Total** | | | | |

## Verdict

- **Review status:** (complete / incomplete)
- **Blocker findings:** (list AGS-IDs that block release, or "none")
- **Accepted risks:** (list AGS-IDs accepted with rationale, or "none")
- **Next review trigger:** (next release, incident, or major tool-use change)
