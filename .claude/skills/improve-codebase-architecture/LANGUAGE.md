# Language

Shared vocabulary for every suggestion this skill makes. Use these terms exactly. Consistent language is the whole point.

## Terms

**Module**: anything with an interface and an implementation. It is scale-agnostic and can be a function, class, package, workflow slice, or tier-spanning slice. Avoid "unit," "component," and "service" when making architecture suggestions with this skill.

**Interface**: everything a caller must know to use the module correctly. This includes the type signature, invariants, ordering constraints, error modes, required configuration, and performance characteristics. Avoid using "API" or "signature" as substitutes because they are narrower than interface.

**Implementation**: what is inside a module. Distinct from **adapter**: a thing can be a small adapter with a large implementation, or a large adapter with a small implementation.

**Depth**: leverage at the interface. A module is **deep** when a large amount of behavior sits behind a small interface. A module is **shallow** when the interface is nearly as complex as the implementation.

**Seam**: a place where behavior can be altered without editing in that place. The seam is the location at which a module's interface lives. Choosing where to put the seam is its own design decision, distinct from what goes behind it.

**Adapter**: a concrete thing that satisfies an interface at a seam. It describes the role a thing fills, not the substance inside it.

**Leverage**: what callers get from depth: more capability per unit of interface they have to learn.

**Locality**: what maintainers get from depth: change, bugs, knowledge, and verification concentrated in one place rather than spread across callers.

## Principles

- **Depth is a property of the interface, not the implementation.** A deep module can be internally composed of small, swappable parts, but those parts do not have to be part of the interface.
- **The deletion test.** Imagine deleting the module. If complexity vanishes, the module was a pass-through. If complexity reappears across callers, the module was earning its keep.
- **The interface is the test surface.** Callers and tests cross the same seam.
- **One adapter means a hypothetical seam. Two adapters means a real one.** Do not introduce a seam unless something actually varies across it.

## Relationships

- A **module** has one **interface**: the surface it presents to callers and tests.
- **Depth** is a property of a **module**, measured against its **interface**.
- A **seam** is where a **module**'s **interface** lives.
- An **adapter** sits at a **seam** and satisfies the **interface**.
- **Depth** produces **leverage** for callers and **locality** for maintainers.

## Rejected framings

- **Depth as a ratio of implementation lines to interface lines**: this rewards padding the implementation. Use depth-as-leverage instead.
- **Interface as only a language-level `interface` keyword or public method list**: too narrow.
- **Boundary**: overloaded with domain-driven design's bounded context. Say **seam** or **interface** unless referring to a documented bounded context.
