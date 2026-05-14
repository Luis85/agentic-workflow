---
title: "Product Team"
profile: product-team
layer: "L1+2"
---

# Product Team

**You:** A cross-functional group (PM, designer, engineers) delivering features iteratively with review gates.

**Goal:** AI-assisted delivery that keeps product intent, reviewability, and role handoffs intact.

## Recommended layer

- **Layer 1+2 (Claude Code CLI + plugin)** — gives each role its own specialist agent, slash commands, and a shared `workflow-state.md` that all members can read.

## Minimal path

1. Install the Claude Code plugin (see [Get Started In 5 Minutes](../../README.md#get-started-in-5-minutes)).
2. PM or tech lead: run `specorator init` in the shared project repo.
3. Start a discovery sprint to align on what to build: `/discovery:start`.
4. Move through the lifecycle in stage order — requirements, design, spec, tasks, implementation, testing, review, release. Each stage has a specialist agent.
5. Gate every stage: only advance when `workflow-state.md` shows the previous stage complete.

## Relevant tracks

- Full lifecycle: [`docs/specorator.md`](../specorator.md)
- Pre-feature ideation: [`docs/discovery-track.md`](../discovery-track.md)
- Outcome roadmaps and stakeholder alignment: [`docs/roadmap-management-track.md`](../roadmap-management-track.md)
- Quality review gate: [`docs/quality-assurance-track.md`](../quality-assurance-track.md)

## Further reading

Product layer details: [`docs/specorator-product/product.md`](../specorator-product/product.md)
