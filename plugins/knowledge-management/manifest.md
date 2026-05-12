---
name: knowledge-management
version: 1.0.0
description: Knowledge Management — ADR authoring, glossary terms, domain context mapping, and arc42 architecture documentation.
capabilities:
  - adr:new
  - glossary:new
skills:
  - .claude/skills/arc42-baseline
  - .claude/skills/domain-context
  - .claude/skills/new-adr
  - .claude/skills/new-glossary-entry
  - .claude/skills/record-decision
  - .claude/skills/ubiquitous-language
commands:
  - .claude/commands/adr
  - .claude/commands/glossary
inputs:
  - architecture decision, glossary term, domain concept, or arc42 questionnaire trigger
outputs:
  - docs/adr/NNNN-<slug>.md (ADRs)
  - docs/glossary/<slug>.md (glossary terms)
  - docs/CONTEXT.md or docs/CONTEXT-MAP.md + docs/contexts/*.md (domain context)
  - specs/<slug>/arc42-questionnaire.md (arc42-baseline, lazy)
quality_gates:
  - ADR bodies are immutable from creation — supersede to change
  - Glossary terms live one-per-file under docs/glossary/<slug>.md (ADR-0010)
  - ubiquitous-language skill is deprecated — new terms use /glossary:new
mcp_tools:
  - name: record_decision
    description: Create a new Architecture Decision Record (ADR).
    inputs:
      - title
      - context
      - decision
  - name: add_glossary_entry
    description: Create a new glossary entry under docs/glossary/<slug>.md.
    inputs:
      - term
      - definition
---

# knowledge-management

The knowledge-management plugin provides structured knowledge capture for architectural decisions, domain vocabulary, domain context maps, and arc42 architecture documentation.

## ADR authoring

`/adr:new` scaffolds a new ADR from `templates/adr-template.md`. ADR bodies are immutable from creation — to change a decision, file a new ADR superseding the old one.

`record-decision` is a convenience skill that wraps `/adr:new` with guidance on when an ADR is warranted (architecturally load-bearing decisions only).

## Glossary

`/glossary:new "<term>"` creates a new entry at `docs/glossary/<slug>.md` via the `new-glossary-entry` skill. One file per term per ADR-0010.

The `ubiquitous-language` skill is **deprecated** (ADR-0010). Retained for fork compatibility only — new terms use `/glossary:new`.

## Domain context

`domain-context` skill maintains `docs/CONTEXT.md` (single-context) or `docs/CONTEXT-MAP.md` + `docs/contexts/*.md` (multi-context). Additive and agent-updated.

## arc42 baseline

`arc42-baseline` skill creates `specs/<slug>/arc42-questionnaire.md` lazily at opt-in. The questionnaire is a canonical input to `design.md` Part C.
