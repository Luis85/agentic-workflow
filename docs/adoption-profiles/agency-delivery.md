---
title: "Agency / Client Delivery"
profile: agency-delivery
layer: "L1+2"
---

# Agency / Client Delivery

**You:** A service provider or agency delivering software to external clients under a contract or SOW.

**Goal:** Repeatable discovery, scoping, delivery, QA, and release records that satisfy client handoff requirements.

## Recommended layer

- **Layer 1+2 (Claude Code CLI + plugin)** — gives you Sales Cycle, Project Manager, and QA tracks on top of the core lifecycle.

## Minimal path

1. Install the Claude Code plugin (see [Get Started In 5 Minutes](../../README.md#get-started-in-5-minutes)).
2. Run `specorator init` in the delivery repo.
3. Qualify the lead and capture scope: `/sales:start` → `/sales:qualify` → `/sales:scope` → `/sales:estimate` → `/sales:propose` → `/sales:order`.
4. Kick off the delivery lifecycle: `/spec:start` followed by `/spec:idea` through `/spec:release`.
5. Run the Project Manager Track for client-engagement governance: `/project:start` → `/project:initiate` → weekly `/project:weekly` → `/project:close`.
6. Gate each release with the QA track: `/quality:start` → `/quality:plan` → `/quality:check` → `/quality:review`.

## Relevant tracks

- Sales Cycle (qualify → order): [`docs/sales-cycle.md`](../sales-cycle.md)
- Core lifecycle (Stages 1–11): [`docs/specorator.md`](../specorator.md)
- Client-engagement governance: [`docs/project-track.md`](../project-track.md)
- Quality assurance: [`docs/quality-assurance-track.md`](../quality-assurance-track.md)

## Further reading

Product layer details: [`docs/specorator-product/product.md`](../specorator-product/product.md)
