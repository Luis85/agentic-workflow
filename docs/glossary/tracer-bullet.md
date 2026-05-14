---
term: Tracer Bullet
slug: tracer-bullet
aliases: []
status: accepted
last-updated: 2026-05-12
related: [spike]
tags: [workflow, practice, implementation]
---

# Tracer Bullet

## Definition

A thin end-to-end slice of functionality — minimal code that touches every architectural layer and runs in production — used to prove the path works before committing to full implementation.

## Why it matters

Hunt and Thomas introduce the term in *The Pragmatic Programmer* (1999) to distinguish a strategy that produces immediate, realistic feedback from *tracer fire* that illuminates the target — as opposed to a *spike* (a throwaway experiment) or speculative prototyping. In this repository the [`tracer-bullet`](../../.claude/skills/tracer-bullet/SKILL.md) skill implements this strategy at the task-decomposition stage: it decomposes a spec into vertical slices, each committable independently, so every slice exercises the full stack rather than building one horizontal layer at a time.

## Examples

> *"We'll implement the API endpoint, the data model, and the UI read-path as a single tracer bullet so we can see the full flow before we add writes."*

A tracer-bullet task list for a simple CRUD feature might look like:
- T-001 — GET /items returns an empty list (hits DB schema + route + handler + response)
- T-002 — POST /items persists one item (extends the same path with a write)

Each task is independently committable and runnable; no task is "just the model layer" or "just the UI".

## Avoid

- **Tracer bullet ≠ Spike.** A spike is throwaway exploration; a tracer bullet is production code. Hunt and Thomas are explicit: "a tracer bullet is real code." Do not conflate the two.
- **Tracer bullet ≠ Prototype.** A prototype may be discarded; a tracer bullet is kept and extended.
- **Tracer bullet ≠ MVP.** An MVP satisfies the minimum user need; a tracer bullet proves the technical path. Both may coincide but serve different purposes.

## See also

- `spike` — throwaway experiment to reduce uncertainty, contrasted with tracer bullet
- [`.claude/skills/tracer-bullet/SKILL.md`](../../.claude/skills/tracer-bullet/SKILL.md) — the workflow skill that implements this strategy at the task level
- Hunt, A. & Thomas, D. (1999). *The Pragmatic Programmer.* Chapter 2: A Pragmatic Approach, "Tracer Bullets."
