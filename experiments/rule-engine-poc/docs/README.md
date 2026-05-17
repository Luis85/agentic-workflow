---
title: Rule engine POC documentation
folder: experiments/rule-engine-poc/docs
description: Index of POC documentation — architecture, DSL reference, audit trail, extension guide, OODA integration.
entry_point: true
---

# Rule engine POC documentation

Detailed documentation for the POC. Start with the project [README](../README.md) for context, then dive into whichever doc matches your question.

| Doc | Read when |
|---|---|
| [`architecture.md`](architecture.md) | You want the full architecture picture — system map, user flow, data flow, engine internals, module graph, with Mermaid diagrams. **Start here.** |
| [`workflow.md`](workflow.md) | You want to run the `plan` → paste → `validate` → `report` loop end-to-end. |
| [`dsl-reference.md`](dsl-reference.md) | You're writing or reading a rule file and need the full YAML grammar — every operator, every grouping construct. |
| [`audit-trail.md`](audit-trail.md) | You need to replay a verdict, diff two verdicts, or map the audit trail to EU AI Act / ISO 42001 requirements. |
| [`extending.md`](extending.md) | You want to add a rule, add a flag, point the engine at a new domain, or run the tests. |
| [`ooda-integration.md`](ooda-integration.md) | You want to understand how this POC slots into the OODA orchestrator and what a production wiring would look like. |

For the research that informed the design, see [`../research/`](../research/) — five briefs covering technical landscape, regulatory / auditability, positioning, design alternatives, and risks.
