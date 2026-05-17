---
title: Architecture
folder: experiments/rule-engine-poc/docs
description: System overview, user flow, data flow, engine internals, and module dependencies for the rule-engine POC. Mermaid diagrams throughout.
entry_point: false
---

# Architecture

A complete picture of the rule-engine POC: how the moving parts fit, how data flows between them, what the user does at each step, and what the engine does inside.

## Contents

1. [System overview](#1-system-overview)
2. [User flow](#2-user-flow)
3. [Data flow](#3-data-flow)
4. [Engine internals](#4-engine-internals)
5. [Validate gate + prompt-hash binding](#5-validate-gate--prompt-hash-binding)
6. [OODA mapping](#6-ooda-mapping)
7. [Module dependency graph](#7-module-dependency-graph)
8. [Why these shapes](#8-why-these-shapes)

---

## 1. System overview

The POC is three CLIs (`plan`, `validate`, `report`) over a deterministic core (`engine` + `loader`), plus the supporting modules that prepare extraction prompts and render HTML reports.

```mermaid
flowchart LR
    subgraph IN["Inputs (on disk)"]
        CFG["rule-engine.config.json"]
        RULES["rules/quality-gates.yaml"]
        SCHEMA["rules/flag-schema.yaml"]
        GLOSS["rules/action-glossary.yaml<br/>(optional sidecar)"]
        SRC["target source files<br/>(e.g. specs/&lt;slug&gt;/)"]
    end

    subgraph CLI["CLIs"]
        PLAN["npm run plan"]
        VAL["npm run validate"]
        REP["npm run report"]
        ONE["src/cli.ts<br/>single-shot"]
    end

    subgraph WORK["Workspace (on disk)"]
        PMT["prompts/&lt;id&gt;.md<br/>+ &lt;id&gt;.hash.txt"]
        EXT["extractions/&lt;id&gt;.json"]
        RPT["reports/&lt;id&gt;.html"]
    end

    AI["AI tool<br/>Claude / ChatGPT / Gemini"]
    BROW["Default browser"]

    CFG --> PLAN
    RULES --> PLAN
    SCHEMA --> PLAN
    SRC --> PLAN
    PLAN --> PMT

    PMT -. user copy/paste .-> AI
    AI -. user save .-> EXT

    CFG --> VAL
    SCHEMA --> VAL
    RULES --> VAL
    SRC --> VAL
    EXT --> VAL

    CFG --> REP
    RULES --> REP
    SCHEMA --> REP
    GLOSS --> REP
    SRC --> REP
    EXT --> REP
    REP --> RPT
    RPT -. best-effort .-> BROW

    RULES --> ONE
    EXT --> ONE
```

`rules/action-glossary.yaml` is read only by the renderer; the engine never sees it. A missing glossary file is not an error — the renderer falls back to bare action slugs.

Solid arrows are program reads/writes. Dashed arrows are **user actions**: the only manual steps in the loop.

---

## 2. User flow

The user touches the loop in exactly two places: after `plan` (to feed the prompt to the AI and save the result) and after `report` (to read the rendered HTML).

```mermaid
sequenceDiagram
    autonumber
    actor U as User
    participant P as plan CLI
    participant FS as filesystem
    participant AI as AI tool
    participant V as validate CLI
    participant R as report CLI
    participant B as browser

    U->>P: npm run plan
    P->>FS: read config + rules + schema + sources
    P->>FS: write prompts/&lt;id&gt;.md and &lt;id&gt;.hash.txt

    U->>FS: open prompts/&lt;id&gt;.md
    U->>AI: paste prompt
    AI-->>U: JSON inside <output>...</output>
    U->>FS: save extractions/&lt;id&gt;.json

    opt sanity check before report
        U->>V: npm run validate
        V->>FS: read extraction + recompute prompt hash
        V-->>U: per-target ok / errors / warnings
    end

    U->>R: npm run report
    R->>FS: read extraction + recompute prompt hash
    R->>R: validate -> engine.evaluate -> render HTML
    R->>FS: write reports/&lt;id&gt;.html
    R->>B: open file:// (best-effort)
    B-->>U: rendered verdict + audit trail
```

The validate step is optional — `report` re-runs validation internally and refuses to render on errors. Most users will skip the standalone `validate` step and let `report` gate them.

---

## 3. Data flow

The same logical pipeline as the user flow, but labelled with the data shapes that cross each seam.

```mermaid
flowchart TB
    SRC["source files<br/>(markdown, yaml, ...)"]
    CFG["config<br/>{ rules, flagSchema,<br/>targets:[ {id, paths} ] }"]
    RYAML["rules YAML<br/>(operators + verdict + weight)"]
    FSYAML["flag schema YAML<br/>(type + description + example)"]

    SRC --> CTX["context<br/>CollectedFile[]<br/>(sorted, &lt;=8KB each)"]
    RYAML --> LR["LoadedRule[]<br/>(+ per-rule content hash)"]
    FSYAML --> FS["FlagSchema<br/>(type, description, example,<br/>allowed_values?)"]

    CTX & LR & FS --> PH["promptHash<br/>sha256(targetId +<br/>per-file sha + ruleHashes +<br/>canonicalJson(schema))"]

    CTX & LR & FS & PH --> PROMPT["prompts/&lt;id&gt;.md<br/>(role + rules + schema +<br/>source + response template +<br/>open &lt;output&gt; tag)"]
    PH --> SIDECAR["prompts/&lt;id&gt;.hash.txt<br/>(diagnostic snapshot)"]

    PROMPT -. paste .-> LLM["LLM"]
    LLM -. save .-> FLAGS["extractions/&lt;id&gt;.json<br/>{ __prompt_hash, ...flags }"]

    FLAGS & FS & PH --> VAL["validate<br/>forbidden-fields check<br/>type check<br/>hash check"]
    VAL --> VR["ValidationResult<br/>{ ok, errors, warnings }"]

    VR -- ok --> ENG["engine.evaluate<br/>(deterministic)"]
    LR --> ENG
    FLAGS --> ENG
    ENG --> VRES["VerdictResult<br/>{ verdict, weightedTally,<br/>actions, evaluations,<br/>rulesetHash, flagsHash,<br/>engineVersion }"]

    GLOSS["action-glossary.yaml<br/>(optional sidecar)"] --> HTML
    VRES --> HTML["reports/&lt;id&gt;.html<br/>system-identity header,<br/>verdict banner + tier glossary,<br/>what fired, reproduce block,<br/>audit trail (non-matched collapsed)"]
    VRES -. --json .-> J["stdout JSON"]
```

The three replay anchors at the bottom (`engineVersion`, `rulesetHash`, `flagsHash`) are what makes any verdict reproducible. Plus a fourth: the recomputed `promptHash` ties the extraction back to the source it was produced against. The renderer also surfaces these in the HTML report's reproduce block so a reader can re-run the exact tuple from the page.

---

## 4. Engine internals

`evaluate(rules, flags)` is a pure synchronous function. No I/O, no clock, no randomness.

```mermaid
flowchart TB
    A["evaluate(rules, flags)"] --> B["sort rules<br/>priority desc, id asc"]
    B --> C{"for each rule"}
    C --> D["evaluateWhen(rule.when, flags)"]

    D --> E["check when.all<br/>(AND)"]
    D --> F["check when.any<br/>(OR)"]
    D --> G["check when.not<br/>(invert,<br/>preserve missing reason)"]

    E & F & G --> H{"rule matched?"}
    H -- yes --> I["tally[verdict] += weight<br/>actionSet.add(actions)"]
    H -- no --> J["record in audit trail<br/>with observed + reason"]
    I --> J

    J --> C

    C -- done --> K["pick verdict by severity<br/>blocked &gt; needs-attention &gt;<br/>ready-to-progress &gt; unknown"]
    K --> L["sort actions alphabetically"]
    L --> M["compute rulesetHash<br/>compute flagsHash"]
    M --> N["return VerdictResult"]
```

Per-condition evaluation handles each operator with explicit reasoning for the audit trail:

```mermaid
flowchart TB
    EC["evaluateCondition(c, flags)"] --> P["present = flag in flags?<br/>observed = flags[flag]"]
    P --> EX{"exists set?"}
    EX -- "exists: false<br/>(loader rejects + value-ops)" --> ER1["return matched=&lt;present === false&gt;"]
    EX -- "exists: true" --> EX2["matched &= (present)"]
    EX -- "not set" --> EX2

    EX2 --> MS{"hasValueOp<br/>&amp;&amp; !present?"}
    MS -- yes --> R1["return matched=false,<br/>reason='flag missing'"]
    MS -- no --> OPS["apply value operators<br/>eq, ne, gt, lt, in, regex<br/>(AND-chain, set reason<br/>on type mismatch)"]
    OPS --> R2["return matched + reason"]
```

The `when.not` branch is the subtle one: when an inner condition fails with `reason: "flag missing in extraction"`, the `not` clause cannot meaningfully invert it (we don't know whether the value-op would have matched). The missing-flag reason is propagated through, so the rule does not silently fire on absence.

**Severity-first verdict picker** (not a weighted sum):

```mermaid
flowchart LR
    T["weighted tally"] --> S{"any blocked &gt; 0?"}
    S -- yes --> VB["verdict = blocked"]
    S -- no --> S2{"any needs-attention &gt; 0?"}
    S2 -- yes --> VN["verdict = needs-attention"]
    S2 -- no --> S3{"any ready-to-progress &gt; 0?"}
    S3 -- yes --> VR["verdict = ready-to-progress"]
    S3 -- no --> VU["verdict = unknown"]
```

A `blocked` rule beats any number of `ready-to-progress` rules regardless of weight. Weight only matters as a tie-breaker for **action prioritisation within a tier**, never for the verdict tier itself.

---

## 5. Validate gate + prompt-hash binding

The two gates that defend the workflow from silent failure.

```mermaid
sequenceDiagram
    autonumber
    participant R as report / validate CLI
    participant FS as filesystem
    participant V as validateExtraction

    R->>FS: read extractions/&lt;id&gt;.json
    R->>FS: walk target paths, read source files
    R->>R: computePromptHash(sources, rules, schema)
    Note over R: NOT read from sidecar —<br/>recompute defeats the<br/>'paste the sidecar hash' cheat

    R->>V: validateExtraction(flags, schema,<br/>{ expectedPromptHash })

    V->>V: reject forbidden fields<br/>(verdict, assessment, ...)
    V->>V: type-check each flag<br/>against schema
    V->>V: compare __prompt_hash<br/>against recomputed hash
    V->>V: warn on unknown flags

    V-->>R: { ok, errors, warnings }

    alt ok
        R->>R: engine.evaluate(...)
        R->>FS: write HTML report
    else errors
        R-->>R: print errors, exit 2
    end
```

Forbidden fields (research/10): `verdict`, `assessment`, `conclusion`, `summary`, `recommendation`, `rationale`, `analysis`. Naming them out explicitly in the prompt + rejecting them at validation is more reliable than hoping the LLM stays in scope.

---

## 6. OODA mapping

The POC implements the **Decide** quadrant of the OODA orchestrator concept described in [`docs/backlog/502`](../../../docs/backlog/502-idea-ooda-loop-plugin-observe-orient-decide-act.md). The other quadrants are mocked by the user paste step (Orient) and the fixture / file walker (Observe).

```mermaid
flowchart LR
    subgraph OBSERVE["OBSERVE (deterministic)"]
        SIG["raw signals<br/>(file walker)"]
    end

    subgraph ORIENT["ORIENT (stochastic — the only one)"]
        LLM["LLM extracts<br/>structured flags"]
    end

    subgraph DECIDE["DECIDE (deterministic — this POC)"]
        RE["rule engine<br/>verdict + audit trail"]
    end

    subgraph ACT["ACT (deterministic)"]
        ACTS["execute approved<br/>actions"]
    end

    SIG --> LLM
    LLM --> RE
    RE --> ACTS

    style OBSERVE fill:#e6f6ec,stroke:#1f8a4c
    style DECIDE fill:#e6f6ec,stroke:#1f8a4c
    style ACT fill:#e6f6ec,stroke:#1f8a4c
    style ORIENT fill:#fff4e0,stroke:#d18900
```

Stochasticity is **confined to Orient**. Observe is mechanical, Decide is reproducible, Act is mechanical. The article that inspired this POC (Reddit thread on AI fact-checking, quoted in `README.md`) is essentially the argument for that boundary.

---

## 7. Module dependency graph

`src/` modules are grouped by layer. Pure-data and CLI layers are kept separate; the engine has no I/O dependencies.

```mermaid
flowchart TB
    subgraph DATA["Pure data"]
        TYPES["types.ts"]
        HASH["hash.ts"]
    end

    subgraph CORE["Engine core (pure, synchronous)"]
        ENG["engine.ts"]
        LOAD["loader.ts"]
    end

    subgraph SCHEMA["Schema + validation"]
        FS["flag-schema.ts"]
        VAL["validate.ts"]
    end

    subgraph PROMPT["Prompt pipeline"]
        CTX["context.ts"]
        PB["prompt-builder.ts"]
        PH["prompt-hash.ts"]
    end

    subgraph CFG["Config"]
        CFGTS["config.ts"]
    end

    subgraph RENDER["Render + I/O"]
        HTML["html-report.ts"]
        GLOSS["action-glossary.ts"]
        BROW["open-browser.ts"]
    end

    subgraph CLIs["CLIs"]
        PLAN["plan.ts"]
        VALCLI["validate-cli.ts"]
        REPORT["report.ts"]
        ONE["cli.ts"]
    end

    TYPES --> ENG & LOAD & VAL & HTML
    HASH --> ENG & LOAD & PH
    LOAD --> ENG
    FS --> VAL & PB & PLAN & VALCLI & REPORT
    CTX --> PLAN & REPORT & VALCLI
    PH --> PLAN & REPORT & VALCLI
    PB --> PLAN
    CFGTS --> PLAN & VALCLI & REPORT
    ENG --> REPORT & ONE
    VAL --> REPORT & VALCLI
    HTML --> REPORT
    GLOSS --> REPORT
    BROW --> REPORT
    LOAD --> PLAN & VALCLI & REPORT & ONE
```

`action-glossary.ts` is a render-time dependency only: `report.ts` loads it when `config.actionGlossary` resolves, and passes the map to `html-report.ts`. The engine core never sees it, so action-sentence edits cannot change a verdict.

The engine core (`engine.ts` + `loader.ts` + `types.ts` + `hash.ts`) has zero I/O. It can be embedded in any environment that supplies an `ExtractionFlags` object. The CLI layer is intentionally **shallow glue** — the engine is the load-bearing module.

---

## 8. Why these shapes

A few design choices that emerged from research and review rounds. Each is documented in more depth in the `research/` artifacts.

| Choice | Rationale | Where to read more |
|---|---|---|
| Severity-first verdict (not weighted sum) | Gate conditions are categorical; weighted sum lets positive signals drown out a real blocker. | [`research/04`](../research/04-technical-design.md) |
| Canonical-JSON content hashes per rule | Diff which rules changed between two runs without comparing YAML text. | [`audit-trail.md`](audit-trail.md) |
| YAML rules (not TS function rules) | Diff-able, reviewable in a PR, no rebuild needed to edit. | [`research/01`](../research/01-technical-landscape.md) |
| Recompute prompt hash on report (not trust sidecar) | A sidecar text file an operator can `cat` into the extraction is no defence. Recomputing forces a real source-file change to invalidate the extraction. | [`research/14`](../research/14-new-failure-modes.md) |
| Forbidden field names in the prompt | Naming the failure mode explicitly is more reliable than schema-only validation; the validate gate also checks. | [`research/10`](../research/10-extraction-prompt-patterns.md) |
| Stay hand-rolled (don't adopt json-rules-engine) | Every candidate fails ≥3 of our 6 locked constraints; the wrapper would be the engine. Re-evaluate at graduation. | [`research/11`](../research/11-rule-engine-adoption-revisit.md) |
| Severity tiers + `unknown` default | Verdicts are categorical tiers; `unknown` is the honest answer when no rule fires. | [`dsl-reference.md`](dsl-reference.md) |
| Action glossary as a render-only sidecar (`rules/action-glossary.yaml`) | Human sentences for action slugs are presentation, not policy — keeping them out of the engine means copy changes cannot move a verdict, and a missing glossary is a soft fallback to bare slugs. | [`extending.md`](extending.md) |
| Audit trail collapses non-matched rules by default | The signal an auditor wants first is *what fired*; non-matched rules are background detail. A `<details>` toggle keeps the full trail one click away without burying the explanation. | [`audit-trail.md`](audit-trail.md) |
| System-identity header + reproduce block on the report | EU AI Act Art. 13 explainability requires a human-readable "why" surface, not just JSON. The header names the system + ruleset version; the reproduce block prints the exact command + hashes to re-run. | [`audit-trail.md`](audit-trail.md) |
| Trust calibration signals (`verified` badge, `--skip-validate` banner) | A report rendered without the validate gate is materially less trustworthy than one with it. Making that visible on the page itself — not just in CLI logs — closes the gap between what the operator ran and what the reader sees. | [`workflow.md`](workflow.md) |

For deeper component-level details see [`workflow.md`](workflow.md) (operational), [`dsl-reference.md`](dsl-reference.md) (rule grammar), [`audit-trail.md`](audit-trail.md) (replay), and [`extending.md`](extending.md) (adding rules, flags, fixtures).
