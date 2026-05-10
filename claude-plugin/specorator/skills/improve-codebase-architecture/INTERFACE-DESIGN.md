# Interface Design

Use this when the user wants to explore alternative interfaces for a chosen deepening candidate. It extends the `design-twice` habit: your first idea is unlikely to be the best.

Use the vocabulary in [LANGUAGE.md](./LANGUAGE.md): **module**, **interface**, **seam**, **adapter**, and **leverage**.

## Process

### 1. Frame The Problem Space

Before proposing interfaces, write a user-facing explanation of the problem space for the chosen candidate:

- The constraints any new interface must satisfy.
- The dependencies it relies on, and which category they fall into from [DEEPENING.md](./DEEPENING.md).
- A rough illustrative code sketch to ground the constraints. This is not a proposal; it is just a way to make the constraints concrete.

Show this to the user, then proceed to generating alternatives.

### 2. Generate Alternative Interfaces

Generate at least three radically different interfaces for the deepened module. Use subagents when the current tool supports them; otherwise, produce the alternatives in clearly separated passes.

Give each alternative a different design constraint:

- **Minimal interface**: aim for one to three entry points and maximize leverage per entry point.
- **Flexible interface**: support many use cases and extension points.
- **Default-case interface**: optimize for the most common caller and make the default case trivial.
- **Ports and adapters interface**: use when cross-seam dependencies make this shape relevant.

Each alternative must include:

1. Interface: types, methods, parameters, invariants, ordering, and error modes.
2. Usage example showing how callers use it.
3. What the implementation hides behind the seam.
4. Dependency strategy and adapters from [DEEPENING.md](./DEEPENING.md).
5. Trade-offs: where leverage is high and where it is thin.

### 3. Present And Compare

Present designs sequentially so the user can absorb each one, then compare them in prose.

Contrast by **depth**, **locality**, and **seam placement**. After comparing, give a recommendation: which design is strongest and why. If elements from different designs combine well, propose a hybrid.
