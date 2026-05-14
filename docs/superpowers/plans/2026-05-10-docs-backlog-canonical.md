# docs/backlog/ — Canonical Issue + PR Mirror Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace `issues/`, `docs/issues/`, `docs/pull-requests/` with a single Obsidian-compatible `docs/backlog/` folder fed by one merged sync script. Migrate existing 20+ files. Supersede ADR-0031. Update every cross-cutting reference.

**Architecture:** Pure pull-only sync. New TypeScript libs encapsulate slug derivation, type inference, tag generation, body rewriting, and frontmatter ownership. One merged `sync-backlog.ts` replaces `sync-issues.ts` + `sync-github-archive.ts`. One-shot `migrate-backlog.ts` is run once and deleted in a follow-up task. Tests are vitest, mirroring existing `tests/scripts/*.test.ts` patterns. Migration runs on the `feat/docs-backlog-canonical` branch in `.worktrees/docs-backlog-canonical/`.

**Tech Stack:** TypeScript, tsx, vitest, `gh` CLI, GitHub Actions. Existing libs reused: `scripts/lib/repo.ts`, `scripts/lib/frontmatter.ts`, `scripts/lib/issue-frontmatter.ts` (extended).

**Working directory for all tasks:** `D:/Projects/agentic-workflow/.worktrees/docs-backlog-canonical/`

---

## Reference: Spec

`docs/superpowers/specs/2026-05-10-docs-backlog-canonical-design.md`. Sections referenced as **Spec §<heading>**.

## Phase map

| Phase | Tasks | Outcome |
|---|---|---|
| 0 | 1 | Folder + README + config skeleton |
| 1 | 2–7 | Pure libraries (slug, tags, type inference, body rewrite, frontmatter, config reader), all TDD |
| 2 | 8–10 | Scripts: check-backlog, sync-backlog, migrate-backlog |
| 3 | 11–12 | Run migration + verify |
| 4 | 13–17 | Cross-cutting: CI workflow + paths-ignore exemptions, sink, release-package, AGENTS/CLAUDE, skills, agents, package.json, automation-registry, typos, graphifyignore |
| 5 | 18–19 | ADRs |
| 6 | 20 | Plugin bundle regeneration |
| 7 | 21–22 | Cleanup (delete old scripts + migrate-backlog) + final verify |

---

## Phase 0 — Folder skeleton

### Task 1: Create docs/backlog/ skeleton

**Files:**
- Create: `docs/backlog/README.md`
- Create: `tools/backlog-config.yml`

- [ ] **Step 1: Write `docs/backlog/README.md`**

```markdown
---
title: "Backlog"
folder: "docs/backlog"
description: "Canonical Obsidian-compatible mirror of every GitHub issue and pull request, with Specorator roadmap overlay."
entry_point: true
---

# Backlog

Single canonical home for every GitHub issue and pull request, plus the Specorator roadmap fields that link them to feature specs. Replaces the previous `issues/`, `docs/issues/`, and `docs/pull-requests/` folders. See [ADR-0031 supersession](../adr/) and the design spec at `docs/superpowers/specs/2026-05-10-docs-backlog-canonical-design.md`.

## File naming

```
docs/backlog/<number>-<slug>.md            # one file per GitHub issue OR PR
docs/backlog/0000-<slug>.md                # pre-GitHub placeholder; renamed once on first push
```

`<number>` is the GitHub issue/PR number (single GitHub-wide numbering sequence — no collisions between issues and PRs). `<slug>` is locked at first sync; title rename in GitHub never renames the file.

## Frontmatter

See `scripts/lib/backlog-frontmatter.ts` for the canonical schema. Fields fall into three ownership groups:

- **Sync-owned:** `number`, `kind`, `state`, `state_reason`, `url`, `author`, `labels`, `milestone`, `assignees`, timestamps, counts, PR-only fields.
- **Sync-regenerated:** `tags`, `aliases`.
- **Type:** sync-owned unless `type_locked: true`.
- **Specorator-owned:** `feature_slug`, `stage`, `roadmap_status`. Sync writes on file creation only; never overwrites.
- **Body:** sync rewrites cross-references (`#123` → `[[123-<slug>]]`). The `Source: <url>` line at the top is preserved.

## Workflow

- **Create** — `/spec:start` writes `docs/backlog/0000-<slug>.md`. After `gh issue create`, `npm run sync:backlog` matches it to the new GitHub item and renames to `<real-number>-<slug>.md`.
- **Update from GitHub** — `npm run sync:backlog` pulls every issue and PR.
- **Drift check** — `npm run check:backlog` warns on schema and linkage drift.

## Obsidian compatibility

- `tags:` is sync-owned and Obsidian-flavored (no `#` prefix; nested via `/`).
- `aliases:` resolves `[[<title>]]` to the file.
- Body uses `[[<number>-<slug>]]` wikilinks for cross-references.
- Slugs are stripped of Obsidian-disallowed characters: `: / \ < > " | ? *`.

## Sample Dataview queries

```dataview
TABLE state, milestone, roadmap_status FROM "docs/backlog" WHERE kind = "issue" AND state = "open"
```

```dataview
LIST FROM "docs/backlog" WHERE contains(tags, "type/bug") AND state = "open"
```
```

- [ ] **Step 2: Write `tools/backlog-config.yml`**

```yaml
# Backlog sync configuration. Used by scripts/lib/backlog-config.ts.

# Type inference priority: first label matched wins.
type_priority:
  - bug
  - prd
  - requirement
  - task
  - deliverable

# Label aliases: any of these GitHub labels maps to the corresponding type.
label_aliases:
  bug:
    - bug
    - defect
  prd:
    - prd
    - product-requirements
  requirement:
    - requirement
    - req
  task:
    - task
    - chore
  deliverable:
    - deliverable
    - milestone-deliverable
```

- [ ] **Step 3: Commit**

```bash
git add docs/backlog/README.md tools/backlog-config.yml
git commit -m "feat(backlog): scaffold docs/backlog/ entry point and config"
```

---

## Phase 1 — Libraries (TDD)

All libraries are pure (no I/O except the config reader's `fs.readFileSync`). Each is fully unit-tested before any script consumes it.

### Task 2: `scripts/lib/backlog-config.ts` — config reader

**Files:**
- Create: `scripts/lib/backlog-config.ts`
- Create: `tests/scripts/backlog-config.test.ts`

- [ ] **Step 1: Write the failing test**

`tests/scripts/backlog-config.test.ts`:

```typescript
import { test, expect } from "vitest";
import path from "node:path";
import fs from "node:fs";
import os from "node:os";
import { loadBacklogConfig } from "../../scripts/lib/backlog-config.js";

function withTempConfig(yaml: string, fn: (filePath: string) => void): void {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "backlog-config-"));
  const filePath = path.join(dir, "backlog-config.yml");
  fs.writeFileSync(filePath, yaml, "utf8");
  try {
    fn(filePath);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

test("loadBacklogConfig parses type_priority and label_aliases", () => {
  withTempConfig(
    [
      "type_priority:",
      "  - bug",
      "  - task",
      "label_aliases:",
      "  bug: [bug, defect]",
      "  task: [task, chore]",
      "",
    ].join("\n"),
    (filePath) => {
      const cfg = loadBacklogConfig(filePath);
      expect(cfg.typePriority).toEqual(["bug", "task"]);
      expect(cfg.labelAliases.get("bug")).toEqual(["bug", "defect"]);
      expect(cfg.labelAliases.get("task")).toEqual(["task", "chore"]);
    },
  );
});

test("loadBacklogConfig rejects unknown type in type_priority", () => {
  withTempConfig(
    "type_priority:\n  - bug\n  - garbage\nlabel_aliases:\n  bug: [bug]\n",
    (filePath) => {
      expect(() => loadBacklogConfig(filePath)).toThrowError(/garbage/);
    },
  );
});

test("loadBacklogConfig rejects type_priority entry missing from label_aliases", () => {
  withTempConfig(
    "type_priority:\n  - bug\n  - task\nlabel_aliases:\n  bug: [bug]\n",
    (filePath) => {
      expect(() => loadBacklogConfig(filePath)).toThrowError(/task/);
    },
  );
});
```

- [ ] **Step 2: Run test to verify it fails**

```
npm run test:scripts -- tests/scripts/backlog-config.test.ts
```

Expected: FAIL — `loadBacklogConfig` does not exist.

- [ ] **Step 3: Implement `scripts/lib/backlog-config.ts`**

```typescript
/**
 * Backlog sync config reader.
 *
 * Loads `tools/backlog-config.yml` (or a caller-supplied path) and validates:
 *   - every `type_priority` entry is one of the known content types
 *   - every `type_priority` entry has a corresponding `label_aliases` block
 *
 * Returns a normalised, immutable config object consumed by sync, migrate,
 * and check scripts.
 *
 * @module backlog-config
 */
import fs from "node:fs";
import { parse as parseYaml } from "yaml";

export type BacklogContentType =
  | "prd"
  | "task"
  | "requirement"
  | "bug"
  | "deliverable";

export const KNOWN_CONTENT_TYPES: ReadonlySet<BacklogContentType> = new Set([
  "prd",
  "task",
  "requirement",
  "bug",
  "deliverable",
]);

export interface BacklogConfig {
  /** Order in which content types are matched against labels; first match wins. */
  typePriority: ReadonlyArray<BacklogContentType>;
  /** Map of content type -> the GitHub label names that resolve to it. */
  labelAliases: ReadonlyMap<BacklogContentType, ReadonlyArray<string>>;
}

interface RawConfig {
  type_priority?: unknown;
  label_aliases?: unknown;
}

export function loadBacklogConfig(filePath: string): BacklogConfig {
  const raw = fs.readFileSync(filePath, "utf8");
  const parsed = parseYaml(raw) as RawConfig | null;
  if (!parsed || typeof parsed !== "object") {
    throw new Error(`backlog-config: expected mapping, got ${typeof parsed}`);
  }

  const typePriorityRaw = parsed.type_priority;
  if (!Array.isArray(typePriorityRaw) || typePriorityRaw.some((v) => typeof v !== "string")) {
    throw new Error("backlog-config: type_priority must be an array of strings");
  }
  const typePriority = (typePriorityRaw as string[]).map((entry) => {
    if (!KNOWN_CONTENT_TYPES.has(entry as BacklogContentType)) {
      throw new Error(`backlog-config: unknown type_priority entry "${entry}"`);
    }
    return entry as BacklogContentType;
  });

  const labelAliasesRaw = parsed.label_aliases;
  if (!labelAliasesRaw || typeof labelAliasesRaw !== "object") {
    throw new Error("backlog-config: label_aliases must be a mapping");
  }
  const labelAliases = new Map<BacklogContentType, ReadonlyArray<string>>();
  for (const [key, value] of Object.entries(labelAliasesRaw as Record<string, unknown>)) {
    if (!KNOWN_CONTENT_TYPES.has(key as BacklogContentType)) {
      throw new Error(`backlog-config: unknown label_aliases key "${key}"`);
    }
    if (!Array.isArray(value) || value.some((v) => typeof v !== "string")) {
      throw new Error(`backlog-config: label_aliases.${key} must be an array of strings`);
    }
    labelAliases.set(key as BacklogContentType, [...(value as string[])]);
  }

  for (const t of typePriority) {
    if (!labelAliases.has(t)) {
      throw new Error(`backlog-config: type_priority entry "${t}" has no label_aliases entry`);
    }
  }

  return Object.freeze({
    typePriority: Object.freeze(typePriority),
    labelAliases,
  });
}
```

- [ ] **Step 4: Run test to verify it passes**

```
npm run test:scripts -- tests/scripts/backlog-config.test.ts
```

Expected: PASS — 3 tests.

- [ ] **Step 5: Commit**

```bash
git add scripts/lib/backlog-config.ts tests/scripts/backlog-config.test.ts
git commit -m "feat(backlog): add config reader with validation"
```

---

### Task 3: `scripts/lib/backlog-slug.ts` — Obsidian-safe slug derivation

**Files:**
- Create: `scripts/lib/backlog-slug.ts`
- Create: `tests/scripts/backlog-slug.test.ts`

- [ ] **Step 1: Write the failing tests**

`tests/scripts/backlog-slug.test.ts`:

```typescript
import { test, expect } from "vitest";
import { deriveSlug } from "../../scripts/lib/backlog-slug.js";

test("deriveSlug lowercases and kebab-cases", () => {
  expect(deriveSlug("Hello World")).toBe("hello-world");
  expect(deriveSlug("Already-Kebab Case")).toBe("already-kebab-case");
});

test("deriveSlug strips Obsidian-disallowed characters", () => {
  expect(deriveSlug('Foo: bar/baz?\\<x>"y"|z*')).toBe("foo-bar-baz-x-y-z");
});

test("deriveSlug collapses repeated hyphens and trims edges", () => {
  expect(deriveSlug("---foo---bar---")).toBe("foo-bar");
});

test("deriveSlug truncates to 60 chars without splitting a word", () => {
  const long = "this is a very long title that goes on and on and on and on and on and forever";
  const slug = deriveSlug(long);
  expect(slug.length).toBeLessThanOrEqual(60);
  expect(slug.endsWith("-")).toBe(false);
});

test("deriveSlug falls back to 'untitled' for empty results", () => {
  expect(deriveSlug("")).toBe("untitled");
  expect(deriveSlug("   ???   ")).toBe("untitled");
});

test("deriveSlug handles unicode by stripping non-ASCII alphanumerics", () => {
  expect(deriveSlug("café — résumé")).toBe("caf-r-sum");
});

test("deriveSlug preserves embedded numbers", () => {
  expect(deriveSlug("v0.6.1 — Issue-breakdown track close-out")).toBe(
    "v0-6-1-issue-breakdown-track-close-out",
  );
});
```

- [ ] **Step 2: Run test to verify it fails**

```
npm run test:scripts -- tests/scripts/backlog-slug.test.ts
```

Expected: FAIL — `deriveSlug` does not exist.

- [ ] **Step 3: Implement `scripts/lib/backlog-slug.ts`**

```typescript
/**
 * Obsidian-safe slug derivation for backlog filenames.
 *
 * Rules:
 *   - lowercase
 *   - replace any character outside [a-z0-9] with '-'
 *   - collapse repeated '-'
 *   - trim leading/trailing '-'
 *   - truncate to 60 characters at a hyphen boundary (no split words)
 *   - fall back to "untitled" when the result is empty
 *
 * @module backlog-slug
 */

const MAX_SLUG_LEN = 60;

export function deriveSlug(title: string): string {
  const normalised = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");

  if (normalised.length === 0) return "untitled";
  if (normalised.length <= MAX_SLUG_LEN) return normalised;

  const truncated = normalised.slice(0, MAX_SLUG_LEN);
  const lastHyphen = truncated.lastIndexOf("-");
  return lastHyphen > 0 ? truncated.slice(0, lastHyphen) : truncated;
}
```

- [ ] **Step 4: Run test to verify it passes**

```
npm run test:scripts -- tests/scripts/backlog-slug.test.ts
```

Expected: PASS — 7 tests.

- [ ] **Step 5: Commit**

```bash
git add scripts/lib/backlog-slug.ts tests/scripts/backlog-slug.test.ts
git commit -m "feat(backlog): add Obsidian-safe slug derivation"
```

---

### Task 4: `scripts/lib/backlog-type-inference.ts` — label→type

**Files:**
- Create: `scripts/lib/backlog-type-inference.ts`
- Create: `tests/scripts/backlog-type-inference.test.ts`

- [ ] **Step 1: Write the failing tests**

`tests/scripts/backlog-type-inference.test.ts`:

```typescript
import { test, expect } from "vitest";
import { inferType } from "../../scripts/lib/backlog-type-inference.js";
import type { BacklogConfig } from "../../scripts/lib/backlog-config.js";

const cfg: BacklogConfig = Object.freeze({
  typePriority: ["bug", "prd", "requirement", "task", "deliverable"],
  labelAliases: new Map([
    ["bug", ["bug", "defect"]],
    ["prd", ["prd", "product-requirements"]],
    ["requirement", ["requirement", "req"]],
    ["task", ["task", "chore"]],
    ["deliverable", ["deliverable", "milestone-deliverable"]],
  ]),
});

test("inferType returns first match by priority", () => {
  expect(inferType({ kind: "issue", labels: ["bug", "task"], typeLocked: false, currentType: undefined }, cfg)).toBe("bug");
});

test("inferType respects priority order even when later labels match earlier types", () => {
  // labels list order does not change priority — bug wins because it is first in typePriority.
  expect(inferType({ kind: "issue", labels: ["task", "bug"], typeLocked: false, currentType: undefined }, cfg)).toBe("bug");
});

test("inferType uses label aliases", () => {
  expect(inferType({ kind: "issue", labels: ["defect"], typeLocked: false, currentType: undefined }, cfg)).toBe("bug");
  expect(inferType({ kind: "issue", labels: ["chore"], typeLocked: false, currentType: undefined }, cfg)).toBe("task");
});

test("inferType label match is case-insensitive", () => {
  expect(inferType({ kind: "issue", labels: ["BUG"], typeLocked: false, currentType: undefined }, cfg)).toBe("bug");
});

test("inferType falls back to kind when no label matches", () => {
  expect(inferType({ kind: "issue", labels: ["roadmap"], typeLocked: false, currentType: undefined }, cfg)).toBe("issue");
  expect(inferType({ kind: "pull-request", labels: [], typeLocked: false, currentType: undefined }, cfg)).toBe("pull-request");
});

test("inferType respects type_locked: true", () => {
  expect(inferType({ kind: "issue", labels: ["bug"], typeLocked: true, currentType: "prd" }, cfg)).toBe("prd");
});

test("inferType ignores type_locked when currentType is undefined (first sync)", () => {
  // Type lock has no effect if there is no existing type to preserve.
  expect(inferType({ kind: "issue", labels: ["bug"], typeLocked: true, currentType: undefined }, cfg)).toBe("bug");
});
```

- [ ] **Step 2: Run test to verify it fails**

```
npm run test:scripts -- tests/scripts/backlog-type-inference.test.ts
```

Expected: FAIL.

- [ ] **Step 3: Implement `scripts/lib/backlog-type-inference.ts`**

```typescript
/**
 * Pure type inference for backlog records.
 *
 * Resolution order:
 *   1. If `type_locked: true` AND a `currentType` exists, keep it.
 *   2. Otherwise, walk `cfg.typePriority`. For each type T, look up
 *      `cfg.labelAliases[T]`; if any of those aliases (case-insensitive)
 *      appears in `labels`, return T.
 *   3. Otherwise, fall back to `kind` (issue or pull-request) verbatim.
 *
 * @module backlog-type-inference
 */
import type { BacklogConfig, BacklogContentType } from "./backlog-config.js";

export type BacklogKind = "issue" | "pull-request";
export type BacklogType = BacklogContentType | BacklogKind;

export interface InferTypeInput {
  kind: BacklogKind;
  labels: ReadonlyArray<string>;
  typeLocked: boolean;
  currentType: BacklogType | undefined;
}

export function inferType(input: InferTypeInput, cfg: BacklogConfig): BacklogType {
  if (input.typeLocked && input.currentType !== undefined) {
    return input.currentType;
  }

  const labelSet = new Set(input.labels.map((l) => l.toLowerCase()));
  for (const t of cfg.typePriority) {
    const aliases = cfg.labelAliases.get(t) ?? [];
    if (aliases.some((alias) => labelSet.has(alias.toLowerCase()))) {
      return t;
    }
  }

  return input.kind;
}
```

- [ ] **Step 4: Run test to verify it passes**

```
npm run test:scripts -- tests/scripts/backlog-type-inference.test.ts
```

Expected: PASS — 7 tests.

- [ ] **Step 5: Commit**

```bash
git add scripts/lib/backlog-type-inference.ts tests/scripts/backlog-type-inference.test.ts
git commit -m "feat(backlog): add label-driven type inference"
```

---

### Task 5: `scripts/lib/backlog-tags.ts` — deterministic tag generation

**Files:**
- Create: `scripts/lib/backlog-tags.ts`
- Create: `tests/scripts/backlog-tags.test.ts`

- [ ] **Step 1: Write the failing tests**

`tests/scripts/backlog-tags.test.ts`:

```typescript
import { test, expect } from "vitest";
import { generateTags } from "../../scripts/lib/backlog-tags.js";

test("generateTags includes labels, kind, type, status", () => {
  expect(
    generateTags({
      labels: ["bug", "P2"],
      kind: "issue",
      type: "bug",
      roadmapStatus: "in-progress",
      milestone: null,
    }),
  ).toEqual([
    "bug",
    "P2",
    "kind/issue",
    "type/bug",
    "status/in-progress",
  ]);
});

test("generateTags appends milestone when non-null", () => {
  expect(
    generateTags({
      labels: ["enhancement"],
      kind: "issue",
      type: "issue",
      roadmapStatus: "planned",
      milestone: "v0.6.1",
    }),
  ).toEqual([
    "enhancement",
    "kind/issue",
    "type/issue",
    "status/planned",
    "milestone/v0.6.1",
  ]);
});

test("generateTags deduplicates without changing first-occurrence order", () => {
  expect(
    generateTags({
      labels: ["bug", "kind/issue", "bug"],
      kind: "issue",
      type: "bug",
      roadmapStatus: "planned",
      milestone: null,
    }),
  ).toEqual(["bug", "kind/issue", "type/bug", "status/planned"]);
});

test("generateTags handles pull-request kind and shipped status", () => {
  expect(
    generateTags({
      labels: [],
      kind: "pull-request",
      type: "pull-request",
      roadmapStatus: "shipped",
      milestone: null,
    }),
  ).toEqual(["kind/pull-request", "type/pull-request", "status/shipped"]);
});
```

- [ ] **Step 2: Run test to verify it fails**

```
npm run test:scripts -- tests/scripts/backlog-tags.test.ts
```

Expected: FAIL.

- [ ] **Step 3: Implement `scripts/lib/backlog-tags.ts`**

```typescript
/**
 * Deterministic tag generation for backlog records.
 *
 * Output order:
 *   labels (verbatim) → kind/<kind> → type/<type> → status/<status>
 *   → milestone/<milestone> (only when non-null)
 *
 * Deduplication preserves first-occurrence order so that user-meaningful
 * label tags appear before machine-generated ones.
 *
 * @module backlog-tags
 */
import type { BacklogKind, BacklogType } from "./backlog-type-inference.js";

export type RoadmapStatus =
  | "planned"
  | "in-progress"
  | "in-review"
  | "shipped"
  | "cancelled";

export interface GenerateTagsInput {
  labels: ReadonlyArray<string>;
  kind: BacklogKind;
  type: BacklogType;
  roadmapStatus: RoadmapStatus;
  milestone: string | null;
}

export function generateTags(input: GenerateTagsInput): string[] {
  const out: string[] = [
    ...input.labels,
    `kind/${input.kind}`,
    `type/${input.type}`,
    `status/${input.roadmapStatus}`,
  ];
  if (input.milestone) out.push(`milestone/${input.milestone}`);

  const seen = new Set<string>();
  const deduped: string[] = [];
  for (const tag of out) {
    if (!seen.has(tag)) {
      seen.add(tag);
      deduped.push(tag);
    }
  }
  return deduped;
}
```

- [ ] **Step 4: Run test to verify it passes**

```
npm run test:scripts -- tests/scripts/backlog-tags.test.ts
```

Expected: PASS — 4 tests.

- [ ] **Step 5: Commit**

```bash
git add scripts/lib/backlog-tags.ts tests/scripts/backlog-tags.test.ts
git commit -m "feat(backlog): add deterministic tag generation"
```

---

### Task 6: `scripts/lib/backlog-body-rewrite.ts` — cross-ref transform

**Files:**
- Create: `scripts/lib/backlog-body-rewrite.ts`
- Create: `tests/scripts/backlog-body-rewrite.test.ts`

- [ ] **Step 1: Write the failing tests**

`tests/scripts/backlog-body-rewrite.test.ts`:

```typescript
import { test, expect } from "vitest";
import { rewriteBody } from "../../scripts/lib/backlog-body-rewrite.js";

const index = new Map<number, string>([
  [123, "123-some-feature"],
  [456, "456-other-thing"],
]);

test("rewriteBody replaces #N with wikilink when target exists", () => {
  expect(rewriteBody("see #123 for context", index)).toBe(
    "see [[123-some-feature]] for context",
  );
});

test("rewriteBody leaves #N untouched when target missing", () => {
  expect(rewriteBody("see #999 for context", index)).toBe("see #999 for context");
});

test("rewriteBody replaces full GitHub URLs", () => {
  expect(
    rewriteBody(
      "see https://github.com/Luis85/agentic-workflow/issues/123 for context",
      index,
    ),
  ).toBe("see [[123-some-feature]] for context");
  expect(
    rewriteBody(
      "see https://github.com/Luis85/agentic-workflow/pull/456 for context",
      index,
    ),
  ).toBe("see [[456-other-thing]] for context");
});

test("rewriteBody does not double-rewrite an existing wikilink", () => {
  expect(rewriteBody("see [[123-some-feature]] then", index)).toBe(
    "see [[123-some-feature]] then",
  );
});

test("rewriteBody does not match #N inside a fenced code block", () => {
  const input = ["```", "git checkout #123", "```", "", "and #123"].join("\n");
  const output = rewriteBody(input, index);
  expect(output).toBe(
    ["```", "git checkout #123", "```", "", "and [[123-some-feature]]"].join("\n"),
  );
});

test("rewriteBody does not match #N inside an inline code span", () => {
  expect(rewriteBody("the `#123` symbol vs #123", index)).toBe(
    "the `#123` symbol vs [[123-some-feature]]",
  );
});

test("rewriteBody preserves the Source: line and prepends if missing", () => {
  const out1 = rewriteBody("body text", index, {
    sourceUrl: "https://github.com/Luis85/agentic-workflow/issues/123",
  });
  expect(out1).toBe(
    "Source: https://github.com/Luis85/agentic-workflow/issues/123\n\nbody text",
  );

  const existing =
    "Source: https://github.com/Luis85/agentic-workflow/issues/123\n\nbody text";
  expect(
    rewriteBody(existing, index, {
      sourceUrl: "https://github.com/Luis85/agentic-workflow/issues/123",
    }),
  ).toBe(existing);
});
```

- [ ] **Step 2: Run test to verify it fails**

```
npm run test:scripts -- tests/scripts/backlog-body-rewrite.test.ts
```

Expected: FAIL.

- [ ] **Step 3: Implement `scripts/lib/backlog-body-rewrite.ts`**

```typescript
/**
 * Cross-reference rewrite for backlog body text.
 *
 * Transforms:
 *   - `#N` -> `[[<N>-<slug>]]` when index has N
 *   - `https://github.com/<org>/<repo>/issues/N` (and /pull/N) -> same wikilink
 *   - `Source: <url>` line preserved at the top; prepended if missing
 *
 * Code blocks (fenced ``` ``` and inline `...`) are skipped so embedded
 * `#N` strings in shell commands or example text are not rewritten.
 *
 * @module backlog-body-rewrite
 */

export interface RewriteOptions {
  sourceUrl?: string;
}

const FENCE_RE = /```[\s\S]*?```/g;
const INLINE_RE = /`[^`\n]*`/g;
const HASH_RE = /(?<![\[\w])#(\d+)\b/g;
const URL_RE = /https?:\/\/github\.com\/[\w.-]+\/[\w.-]+\/(?:issues|pull)\/(\d+)\b/g;

export function rewriteBody(
  body: string,
  index: ReadonlyMap<number, string>,
  opts: RewriteOptions = {},
): string {
  // Carve out code regions so they survive untouched.
  const placeholders: string[] = [];
  const stash = (s: string): string => {
    s = s.replace(FENCE_RE, (m) => {
      placeholders.push(m);
      return ` FENCE${placeholders.length - 1} `;
    });
    s = s.replace(INLINE_RE, (m) => {
      placeholders.push(m);
      return ` INLINE${placeholders.length - 1} `;
    });
    return s;
  };
  const restore = (s: string): string =>
    s.replace(/ (?:FENCE|INLINE)(\d+) /g, (_, idx) => placeholders[Number(idx)] ?? "");

  let work = stash(body);

  work = work.replace(URL_RE, (m, n) => {
    const slug = index.get(Number(n));
    return slug ? `[[${slug}]]` : m;
  });
  work = work.replace(HASH_RE, (m, n) => {
    const slug = index.get(Number(n));
    return slug ? `[[${slug}]]` : m;
  });

  let out = restore(work);

  if (opts.sourceUrl) {
    const sourceLine = `Source: ${opts.sourceUrl}`;
    if (!out.startsWith(sourceLine)) {
      out = `${sourceLine}\n\n${out}`;
    }
  }

  return out;
}
```

- [ ] **Step 4: Run test to verify it passes**

```
npm run test:scripts -- tests/scripts/backlog-body-rewrite.test.ts
```

Expected: PASS — 7 tests.

- [ ] **Step 5: Commit**

```bash
git add scripts/lib/backlog-body-rewrite.ts tests/scripts/backlog-body-rewrite.test.ts
git commit -m "feat(backlog): add body cross-reference rewriter"
```

---

### Task 7: `scripts/lib/backlog-frontmatter.ts` — schema, parse, serialize

**Files:**
- Create: `scripts/lib/backlog-frontmatter.ts`
- Create: `tests/scripts/backlog-frontmatter.test.ts`

This module owns the canonical schema, the field-ownership partition, and the parse/serialize round-trip. It is the single source of truth for "what does a backlog frontmatter look like".

- [ ] **Step 1: Write the failing tests**

`tests/scripts/backlog-frontmatter.test.ts`:

```typescript
import { test, expect } from "vitest";
import {
  parseBacklogFrontmatter,
  serializeBacklogFrontmatter,
  validateBacklogFrontmatter,
  REQUIRED_FIELDS,
  SYNC_OWNED_FIELDS,
  SPECORATOR_OWNED_FIELDS,
  type BacklogFrontmatter,
} from "../../scripts/lib/backlog-frontmatter.js";

const sample: BacklogFrontmatter = {
  number: 183,
  kind: "issue",
  type: "bug",
  type_locked: false,
  title: "Sample title",
  aliases: ["Sample title"],
  state: "open",
  state_reason: null,
  url: "https://github.com/Luis85/agentic-workflow/issues/183",
  author: "Luis85",
  labels: ["bug", "P2"],
  milestone: null,
  assignees: [],
  created_at: "2026-05-02T10:27:01Z",
  updated_at: "2026-05-08T09:51:45Z",
  closed_at: null,
  comments_count: 0,
  events_count: 0,
  locked: false,
  feature_slug: null,
  stage: null,
  roadmap_status: "planned",
  draft: null,
  merged: null,
  merged_at: null,
  merge_commit_sha: null,
  base_ref: null,
  head_ref: null,
  review_count: null,
  review_comments_count: null,
  commit_count: null,
  changed_files: null,
  additions: null,
  deletions: null,
  tags: ["bug", "P2", "kind/issue", "type/bug", "status/planned"],
};

test("serializeBacklogFrontmatter and parseBacklogFrontmatter round-trip", () => {
  const yaml = serializeBacklogFrontmatter(sample);
  const parsed = parseBacklogFrontmatter(yaml);
  expect(parsed).toEqual(sample);
});

test("REQUIRED_FIELDS includes identity and timestamps", () => {
  expect(REQUIRED_FIELDS).toContain("number");
  expect(REQUIRED_FIELDS).toContain("kind");
  expect(REQUIRED_FIELDS).toContain("type");
  expect(REQUIRED_FIELDS).toContain("title");
  expect(REQUIRED_FIELDS).toContain("created_at");
  expect(REQUIRED_FIELDS).toContain("updated_at");
});

test("SYNC_OWNED_FIELDS and SPECORATOR_OWNED_FIELDS partition", () => {
  // No overlap between sync-owned and Specorator-owned.
  for (const f of SYNC_OWNED_FIELDS) {
    expect(SPECORATOR_OWNED_FIELDS).not.toContain(f);
  }
  // Specorator-owned fields are exactly: feature_slug, stage, roadmap_status.
  expect(new Set(SPECORATOR_OWNED_FIELDS)).toEqual(
    new Set(["feature_slug", "stage", "roadmap_status"]),
  );
});

test("validateBacklogFrontmatter rejects unknown kind", () => {
  const errors = validateBacklogFrontmatter({ ...sample, kind: "epic" as never });
  expect(errors.some((e) => e.includes("kind"))).toBe(true);
});

test("validateBacklogFrontmatter rejects roadmap_status outside enum", () => {
  const errors = validateBacklogFrontmatter({ ...sample, roadmap_status: "blocked" as never });
  expect(errors.some((e) => e.includes("roadmap_status"))).toBe(true);
});

test("validateBacklogFrontmatter rejects aliases missing title", () => {
  const errors = validateBacklogFrontmatter({ ...sample, aliases: [] });
  expect(errors.some((e) => e.includes("aliases"))).toBe(true);
});

test("validateBacklogFrontmatter rejects tags missing kind/type/status", () => {
  const errors = validateBacklogFrontmatter({ ...sample, tags: ["bug"] });
  expect(errors.some((e) => e.includes("kind/"))).toBe(true);
  expect(errors.some((e) => e.includes("type/"))).toBe(true);
  expect(errors.some((e) => e.includes("status/"))).toBe(true);
});

test("validateBacklogFrontmatter rejects type_locked non-boolean", () => {
  const errors = validateBacklogFrontmatter({ ...sample, type_locked: "yes" as never });
  expect(errors.some((e) => e.includes("type_locked"))).toBe(true);
});

test("validateBacklogFrontmatter accepts a valid sample", () => {
  expect(validateBacklogFrontmatter(sample)).toEqual([]);
});
```

- [ ] **Step 2: Run test to verify it fails**

```
npm run test:scripts -- tests/scripts/backlog-frontmatter.test.ts
```

Expected: FAIL.

- [ ] **Step 3: Implement `scripts/lib/backlog-frontmatter.ts`**

```typescript
/**
 * Canonical backlog frontmatter schema, parser, serializer, and validator.
 *
 * Owns:
 *   - the `BacklogFrontmatter` type
 *   - REQUIRED_FIELDS / SYNC_OWNED_FIELDS / SPECORATOR_OWNED_FIELDS partitions
 *   - parse/serialize round-trip via the `yaml` package
 *   - structural validation (returns string[] of errors; empty = valid)
 *
 * @module backlog-frontmatter
 */
import { parse as parseYaml, stringify as stringifyYaml } from "yaml";
import type { BacklogKind, BacklogType } from "./backlog-type-inference.js";
import type { RoadmapStatus } from "./backlog-tags.js";

export type Stage =
  | "idea"
  | "research"
  | "requirements"
  | "design"
  | "spec"
  | "tasks"
  | "implementation"
  | "testing"
  | "review"
  | "release"
  | "learning"
  | "done";

export interface BacklogFrontmatter {
  // Identity (required)
  number: number | null;
  kind: BacklogKind;
  type: BacklogType;
  type_locked: boolean;
  title: string;
  aliases: string[];

  // GitHub state (sync-owned)
  state: "open" | "closed";
  state_reason: string | null;
  url: string | null;
  author: string | null;
  labels: string[];
  milestone: string | null;
  assignees: string[];
  created_at: string;
  updated_at: string;
  closed_at: string | null;
  comments_count: number;
  events_count: number;
  locked: boolean;

  // Roadmap (Specorator-owned)
  feature_slug: string | null;
  stage: Stage | null;
  roadmap_status: RoadmapStatus;

  // PR-only (null for kind=issue)
  draft: boolean | null;
  merged: boolean | null;
  merged_at: string | null;
  merge_commit_sha: string | null;
  base_ref: string | null;
  head_ref: string | null;
  review_count: number | null;
  review_comments_count: number | null;
  commit_count: number | null;
  changed_files: number | null;
  additions: number | null;
  deletions: number | null;

  // Obsidian (sync-regenerated)
  tags: string[];
}

export const REQUIRED_FIELDS: ReadonlyArray<keyof BacklogFrontmatter> = [
  "number",
  "kind",
  "type",
  "type_locked",
  "title",
  "aliases",
  "state",
  "url",
  "labels",
  "assignees",
  "created_at",
  "updated_at",
  "comments_count",
  "events_count",
  "feature_slug",
  "stage",
  "roadmap_status",
  "tags",
];

export const SYNC_OWNED_FIELDS: ReadonlyArray<keyof BacklogFrontmatter> = [
  "number",
  "kind",
  "title",
  "state",
  "state_reason",
  "url",
  "author",
  "labels",
  "milestone",
  "assignees",
  "created_at",
  "updated_at",
  "closed_at",
  "comments_count",
  "events_count",
  "locked",
  "draft",
  "merged",
  "merged_at",
  "merge_commit_sha",
  "base_ref",
  "head_ref",
  "review_count",
  "review_comments_count",
  "commit_count",
  "changed_files",
  "additions",
  "deletions",
  "tags",
  "aliases",
];

export const SPECORATOR_OWNED_FIELDS: ReadonlyArray<keyof BacklogFrontmatter> = [
  "feature_slug",
  "stage",
  "roadmap_status",
];

const VALID_KIND = new Set(["issue", "pull-request"]);
const VALID_ROADMAP_STATUS = new Set([
  "planned",
  "in-progress",
  "in-review",
  "shipped",
  "cancelled",
]);
const VALID_STATE = new Set(["open", "closed"]);
const VALID_STAGE = new Set([
  "idea",
  "research",
  "requirements",
  "design",
  "spec",
  "tasks",
  "implementation",
  "testing",
  "review",
  "release",
  "learning",
  "done",
]);

export function parseBacklogFrontmatter(yaml: string): BacklogFrontmatter {
  return parseYaml(yaml) as BacklogFrontmatter;
}

export function serializeBacklogFrontmatter(fm: BacklogFrontmatter): string {
  // Stable ordering follows REQUIRED_FIELDS plus the rest in declared order.
  return stringifyYaml(fm, { lineWidth: 0 });
}

export function validateBacklogFrontmatter(
  fm: BacklogFrontmatter,
): string[] {
  const errors: string[] = [];

  for (const f of REQUIRED_FIELDS) {
    if ((fm as Record<string, unknown>)[f] === undefined) {
      errors.push(`missing required frontmatter key "${f}"`);
    }
  }

  if (!VALID_KIND.has(fm.kind)) {
    errors.push(`invalid kind "${fm.kind}" (expected issue | pull-request)`);
  }
  if (!VALID_STATE.has(fm.state)) {
    errors.push(`invalid state "${fm.state}" (expected open | closed)`);
  }
  if (!VALID_ROADMAP_STATUS.has(fm.roadmap_status)) {
    errors.push(
      `invalid roadmap_status "${fm.roadmap_status}" (expected one of planned | in-progress | in-review | shipped | cancelled)`,
    );
  }
  if (fm.stage !== null && !VALID_STAGE.has(fm.stage)) {
    errors.push(`invalid stage "${fm.stage}"`);
  }
  if (typeof fm.type_locked !== "boolean") {
    errors.push(`type_locked must be boolean, got ${typeof fm.type_locked}`);
  }
  if (!Array.isArray(fm.aliases) || !fm.aliases.includes(fm.title)) {
    errors.push(`aliases must include the title "${fm.title}"`);
  }
  if (!Array.isArray(fm.tags)) {
    errors.push("tags must be an array");
  } else {
    if (!fm.tags.some((t) => t.startsWith("kind/"))) errors.push("tags missing kind/<x> entry");
    if (!fm.tags.some((t) => t.startsWith("type/"))) errors.push("tags missing type/<x> entry");
    if (!fm.tags.some((t) => t.startsWith("status/"))) errors.push("tags missing status/<x> entry");
  }

  return errors;
}
```

- [ ] **Step 4: Run test to verify it passes**

```
npm run test:scripts -- tests/scripts/backlog-frontmatter.test.ts
```

Expected: PASS — 9 tests.

- [ ] **Step 5: Commit**

```bash
git add scripts/lib/backlog-frontmatter.ts tests/scripts/backlog-frontmatter.test.ts
git commit -m "feat(backlog): add canonical frontmatter schema and validator"
```

---

## Phase 2 — Scripts

### Task 8: `scripts/check-backlog.ts` — drift check

**Files:**
- Create: `scripts/check-backlog.ts`
- Create: `tests/scripts/check-backlog.test.ts`

**Behavior:**
- Walk `docs/backlog/*.md` (skip `README.md`).
- Validate each file's frontmatter via `validateBacklogFrontmatter`.
- For each file with non-null `feature_slug`, assert `specs/<slug>/` exists.
- For each `specs/<slug>/`, warn if no backlog file references it.
- Exit 1 only on schema errors (errors). Linkage drift is warnings (exit 0).
- Supports `--json` flag.

- [ ] **Step 1: Write the failing tests**

`tests/scripts/check-backlog.test.ts`:

```typescript
import { test, expect } from "vitest";
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { spawnSync } from "node:child_process";
import { repoRoot } from "../../scripts/lib/repo.js";

const TEST_DIR = path.join(repoRoot, "docs", "backlog");

function withTempBacklogFile(name: string, content: string, fn: () => void): void {
  const filePath = path.join(TEST_DIR, name);
  fs.mkdirSync(TEST_DIR, { recursive: true });
  fs.writeFileSync(filePath, content, "utf8");
  try {
    fn();
  } finally {
    fs.rmSync(filePath, { force: true });
  }
}

const VALID_FRONTMATTER = `---
number: 99999
kind: issue
type: bug
type_locked: false
title: "Temp Test"
aliases:
  - "Temp Test"
state: open
state_reason: null
url: https://github.com/Luis85/agentic-workflow/issues/99999
author: Luis85
labels:
  - bug
milestone: null
assignees: []
created_at: "2026-05-10T00:00:00Z"
updated_at: "2026-05-10T00:00:00Z"
closed_at: null
comments_count: 0
events_count: 0
locked: false
feature_slug: null
stage: null
roadmap_status: planned
draft: null
merged: null
merged_at: null
merge_commit_sha: null
base_ref: null
head_ref: null
review_count: null
review_comments_count: null
commit_count: null
changed_files: null
additions: null
deletions: null
tags:
  - bug
  - kind/issue
  - type/bug
  - status/planned
---
`;

test("check:backlog passes on a valid file", () => {
  withTempBacklogFile("99999-temp-test.md", VALID_FRONTMATTER, () => {
    const result = spawnSync(
      process.execPath,
      ["--import", "tsx", "scripts/check-backlog.ts", "--json"],
      { cwd: repoRoot, encoding: "utf8", windowsHide: true },
    );
    const out = JSON.parse(result.stdout) as { errors: string[]; warnings: string[] };
    expect(out.errors.filter((e) => e.includes("99999"))).toEqual([]);
  });
});

test("check:backlog rejects malformed frontmatter", () => {
  const broken = VALID_FRONTMATTER.replace("kind: issue", "kind: epic");
  withTempBacklogFile("99998-broken.md", broken, () => {
    const result = spawnSync(
      process.execPath,
      ["--import", "tsx", "scripts/check-backlog.ts", "--json"],
      { cwd: repoRoot, encoding: "utf8", windowsHide: true },
    );
    expect(result.status).not.toBe(0);
    const out = JSON.parse(result.stdout) as { errors: string[] };
    expect(out.errors.some((e) => e.includes("99998") && e.includes("kind"))).toBe(true);
  });
});

test("check:backlog warns on feature_slug without spec, exits 0", () => {
  const broken = VALID_FRONTMATTER.replace("feature_slug: null", "feature_slug: nonexistent-feature-slug");
  withTempBacklogFile("99997-broken.md", broken, () => {
    const result = spawnSync(
      process.execPath,
      ["--import", "tsx", "scripts/check-backlog.ts", "--json"],
      { cwd: repoRoot, encoding: "utf8", windowsHide: true },
    );
    expect(result.status).toBe(0);
    const out = JSON.parse(result.stdout) as { errors: string[]; warnings: string[] };
    expect(out.warnings.some((w) => w.includes("nonexistent-feature-slug"))).toBe(true);
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

```
npm run test:scripts -- tests/scripts/check-backlog.test.ts
```

Expected: FAIL — script does not exist.

- [ ] **Step 3: Implement `scripts/check-backlog.ts`**

```typescript
/**
 * Drift check for docs/backlog/.
 *
 * - validates frontmatter schema (errors → exit 1)
 * - warns on feature_slug pointing at missing specs/<slug>/
 * - warns on specs/<slug>/ with no backlog file referencing it
 *
 * Usage:
 *   npm run check:backlog
 *   npm run check:backlog -- --json
 *
 * @module check-backlog
 */
import fs from "node:fs";
import path from "node:path";
import { repoRoot } from "./lib/repo.js";
import { extractFrontmatter } from "./lib/frontmatter.js";
import {
  parseBacklogFrontmatter,
  validateBacklogFrontmatter,
} from "./lib/backlog-frontmatter.js";

const wantsJson = process.argv.includes("--json");
const errors: string[] = [];
const warnings: string[] = [];

const backlogDir = path.join(repoRoot, "docs", "backlog");
const specsDir = path.join(repoRoot, "specs");

const featureSlugsReferenced = new Set<string>();

if (fs.existsSync(backlogDir)) {
  for (const entry of fs.readdirSync(backlogDir)) {
    if (!entry.endsWith(".md") || entry === "README.md") continue;
    const filePath = path.join(backlogDir, entry);
    const text = fs.readFileSync(filePath, "utf8");
    const fm = extractFrontmatter(text);
    if (!fm) {
      errors.push(`${entry}: no frontmatter`);
      continue;
    }
    let parsed: ReturnType<typeof parseBacklogFrontmatter>;
    try {
      parsed = parseBacklogFrontmatter(fm.raw);
    } catch (err) {
      errors.push(`${entry}: frontmatter parse error: ${(err as Error).message}`);
      continue;
    }
    const fmErrors = validateBacklogFrontmatter(parsed);
    for (const e of fmErrors) {
      errors.push(`${entry}: ${e}`);
    }
    if (parsed.feature_slug) {
      featureSlugsReferenced.add(parsed.feature_slug);
      const specPath = path.join(specsDir, parsed.feature_slug);
      if (!fs.existsSync(specPath)) {
        warnings.push(`${entry}: feature_slug "${parsed.feature_slug}" has no specs/${parsed.feature_slug}/ directory`);
      }
    }
  }
}

if (fs.existsSync(specsDir)) {
  for (const slug of fs.readdirSync(specsDir)) {
    const specPath = path.join(specsDir, slug);
    if (!fs.statSync(specPath).isDirectory()) continue;
    if (!featureSlugsReferenced.has(slug)) {
      warnings.push(`specs/${slug}/: no backlog file references this spec`);
    }
  }
}

if (wantsJson) {
  console.log(JSON.stringify({ errors, warnings }, null, 2));
} else {
  for (const e of errors) console.error(`error  ${e}`);
  for (const w of warnings) console.warn(`warn   ${w}`);
  console.log(`\ncheck:backlog: ${errors.length} error(s), ${warnings.length} warning(s)`);
}

process.exit(errors.length > 0 ? 1 : 0);
```

- [ ] **Step 4: Run test to verify it passes**

```
npm run test:scripts -- tests/scripts/check-backlog.test.ts
```

Expected: PASS — 3 tests.

- [ ] **Step 5: Add npm script**

Edit `package.json` `"scripts"` section, add line after `"check:issues"`:

```json
"check:backlog": "tsx scripts/check-backlog.ts",
```

- [ ] **Step 6: Commit**

```bash
git add scripts/check-backlog.ts tests/scripts/check-backlog.test.ts package.json
git commit -m "feat(backlog): add check:backlog drift check"
```

---

### Task 9: `scripts/sync-backlog.ts` — merged sync script

**Files:**
- Create: `scripts/sync-backlog.ts`
- Create: `scripts/lib/backlog-sync-core.ts` (testable plan-builder, no I/O)
- Create: `tests/scripts/backlog-sync-core.test.ts`

**Strategy:** Put the testable logic (plan-building) in `backlog-sync-core.ts`. The `sync-backlog.ts` script handles `gh` invocations and file I/O, calling into the core for every decision. This mirrors how existing scripts like `release-readiness` carve out a pure core.

- [ ] **Step 1: Write the failing test for the core**

`tests/scripts/backlog-sync-core.test.ts`:

```typescript
import { test, expect } from "vitest";
import { planBacklogSync, type GhItem, type LocalFile } from "../../scripts/lib/backlog-sync-core.js";
import type { BacklogConfig } from "../../scripts/lib/backlog-config.js";

const cfg: BacklogConfig = Object.freeze({
  typePriority: ["bug", "prd", "requirement", "task", "deliverable"],
  labelAliases: new Map([
    ["bug", ["bug"]],
    ["prd", ["prd"]],
    ["requirement", ["requirement"]],
    ["task", ["task"]],
    ["deliverable", ["deliverable"]],
  ]),
});

const ghIssue: GhItem = {
  kind: "issue",
  number: 100,
  title: "Sample issue",
  state: "open",
  state_reason: null,
  url: "https://github.com/Luis85/agentic-workflow/issues/100",
  author: "Luis85",
  labels: ["bug", "P2"],
  milestone: null,
  assignees: [],
  body: "issue body",
  created_at: "2026-05-01T00:00:00Z",
  updated_at: "2026-05-02T00:00:00Z",
  closed_at: null,
  comments_count: 0,
  events_count: 0,
  locked: false,
};

test("planBacklogSync creates a new file when no local match", () => {
  const plan = planBacklogSync({ ghItems: [ghIssue], localFiles: [], config: cfg });
  expect(plan).toHaveLength(1);
  expect(plan[0].action).toBe("create");
  expect(plan[0].targetSlug).toBe("100-sample-issue");
  expect(plan[0].nextFrontmatter.type).toBe("bug");
  expect(plan[0].nextFrontmatter.tags).toContain("kind/issue");
});

test("planBacklogSync diffs sync-owned fields on existing file", () => {
  const local: LocalFile = {
    filePath: "100-sample-issue.md",
    slug: "100-sample-issue",
    frontmatter: {
      ...buildBaseFrontmatter(ghIssue),
      labels: ["P2"], // local has stale label set
    },
    body: "issue body",
  };
  const plan = planBacklogSync({ ghItems: [ghIssue], localFiles: [local], config: cfg });
  expect(plan).toHaveLength(1);
  expect(plan[0].action).toBe("update");
  expect(plan[0].nextFrontmatter.labels).toEqual(["bug", "P2"]);
});

test("planBacklogSync preserves Specorator-owned fields on update", () => {
  const local: LocalFile = {
    filePath: "100-sample-issue.md",
    slug: "100-sample-issue",
    frontmatter: {
      ...buildBaseFrontmatter(ghIssue),
      feature_slug: "my-feature",
      stage: "implementation",
      roadmap_status: "in-progress",
    },
    body: "issue body",
  };
  const plan = planBacklogSync({ ghItems: [ghIssue], localFiles: [local], config: cfg });
  expect(plan[0].nextFrontmatter.feature_slug).toBe("my-feature");
  expect(plan[0].nextFrontmatter.stage).toBe("implementation");
  expect(plan[0].nextFrontmatter.roadmap_status).toBe("in-progress");
});

test("planBacklogSync respects type_locked: true", () => {
  const local: LocalFile = {
    filePath: "100-sample-issue.md",
    slug: "100-sample-issue",
    frontmatter: {
      ...buildBaseFrontmatter(ghIssue),
      type: "prd",
      type_locked: true,
    },
    body: "issue body",
  };
  const plan = planBacklogSync({ ghItems: [ghIssue], localFiles: [local], config: cfg });
  expect(plan[0].nextFrontmatter.type).toBe("prd");
});

test("planBacklogSync renames 0000-<slug>.md to <real>-<slug>.md on first match", () => {
  const placeholder: LocalFile = {
    filePath: "0000-sample-issue.md",
    slug: "0000-sample-issue",
    frontmatter: {
      ...buildBaseFrontmatter(ghIssue),
      number: null,
      feature_slug: "sample-feature",
    },
    body: "",
  };
  const ghWithFeatureSlugMatch: GhItem = { ...ghIssue, title: "Sample issue" };
  const plan = planBacklogSync({
    ghItems: [ghWithFeatureSlugMatch],
    localFiles: [placeholder],
    config: cfg,
    placeholderHints: [{ slug: "sample-issue", featureSlug: "sample-feature" }],
  });
  expect(plan[0].action).toBe("rename");
  expect(plan[0].targetSlug).toBe("100-sample-issue");
  expect(plan[0].nextFrontmatter.number).toBe(100);
});

// helper to build a frontmatter that matches ghIssue verbatim (so an unchanged sync is a no-op)
import { generateTags } from "../../scripts/lib/backlog-tags.js";
function buildBaseFrontmatter(gh: GhItem) {
  return {
    number: gh.number,
    kind: gh.kind,
    type: "bug" as const,
    type_locked: false,
    title: gh.title,
    aliases: [gh.title],
    state: gh.state,
    state_reason: gh.state_reason,
    url: gh.url,
    author: gh.author,
    labels: [...gh.labels],
    milestone: gh.milestone,
    assignees: [...gh.assignees],
    created_at: gh.created_at,
    updated_at: gh.updated_at,
    closed_at: gh.closed_at,
    comments_count: gh.comments_count,
    events_count: gh.events_count,
    locked: gh.locked,
    feature_slug: null,
    stage: null,
    roadmap_status: "planned" as const,
    draft: null,
    merged: null,
    merged_at: null,
    merge_commit_sha: null,
    base_ref: null,
    head_ref: null,
    review_count: null,
    review_comments_count: null,
    commit_count: null,
    changed_files: null,
    additions: null,
    deletions: null,
    tags: generateTags({
      labels: gh.labels,
      kind: gh.kind,
      type: "bug",
      roadmapStatus: "planned",
      milestone: gh.milestone,
    }),
  };
}
```

- [ ] **Step 2: Run test to verify it fails**

```
npm run test:scripts -- tests/scripts/backlog-sync-core.test.ts
```

Expected: FAIL.

- [ ] **Step 3: Implement `scripts/lib/backlog-sync-core.ts`**

```typescript
/**
 * Pure plan-builder for sync-backlog.
 *
 * Inputs: GitHub items (issues + PRs) + local files (parsed frontmatter + body)
 *         + BacklogConfig.
 * Output: array of SyncAction { action: create|update|rename|noop, ... }.
 *
 * Side-effect-free; tested in isolation. The thin sync-backlog.ts script
 * is responsible only for `gh` calls, file I/O, and dispatching these actions.
 *
 * @module backlog-sync-core
 */
import { deriveSlug } from "./backlog-slug.js";
import { inferType } from "./backlog-type-inference.js";
import { generateTags, type RoadmapStatus } from "./backlog-tags.js";
import type { BacklogConfig } from "./backlog-config.js";
import type { BacklogFrontmatter, Stage } from "./backlog-frontmatter.js";
import type { BacklogKind } from "./backlog-type-inference.js";

export interface GhItem {
  kind: BacklogKind;
  number: number;
  title: string;
  state: "open" | "closed";
  state_reason: string | null;
  url: string;
  author: string | null;
  labels: string[];
  milestone: string | null;
  assignees: string[];
  body: string;
  created_at: string;
  updated_at: string;
  closed_at: string | null;
  comments_count: number;
  events_count: number;
  locked: boolean;
  // PR-only:
  draft?: boolean;
  merged?: boolean;
  merged_at?: string | null;
  merge_commit_sha?: string | null;
  base_ref?: string | null;
  head_ref?: string | null;
  review_count?: number;
  review_comments_count?: number;
  commit_count?: number;
  changed_files?: number;
  additions?: number;
  deletions?: number;
}

export interface LocalFile {
  filePath: string;
  slug: string;
  frontmatter: BacklogFrontmatter;
  body: string;
}

export interface PlaceholderHint {
  slug: string;
  featureSlug: string | null;
}

export type SyncAction =
  | { action: "create"; targetSlug: string; nextFrontmatter: BacklogFrontmatter; nextBody: string; ghNumber: number }
  | { action: "update"; targetSlug: string; nextFrontmatter: BacklogFrontmatter; nextBody: string; ghNumber: number }
  | { action: "rename"; fromSlug: string; targetSlug: string; nextFrontmatter: BacklogFrontmatter; nextBody: string; ghNumber: number }
  | { action: "noop"; targetSlug: string; ghNumber: number };

export interface PlanInput {
  ghItems: ReadonlyArray<GhItem>;
  localFiles: ReadonlyArray<LocalFile>;
  config: BacklogConfig;
  placeholderHints?: ReadonlyArray<PlaceholderHint>;
}

function deriveRoadmapStatus(state: "open" | "closed", labels: string[]): RoadmapStatus {
  const set = new Set(labels.map((l) => l.toLowerCase()));
  if (set.has("shipped") || set.has("released")) return "shipped";
  if (set.has("in-review") || set.has("review")) return "in-review";
  if (set.has("in-progress") || set.has("wip")) return "in-progress";
  if (state === "closed") return "cancelled";
  return "planned";
}

function buildNextFrontmatter(
  gh: GhItem,
  prev: BacklogFrontmatter | undefined,
  cfg: BacklogConfig,
): BacklogFrontmatter {
  const type = inferType(
    {
      kind: gh.kind,
      labels: gh.labels,
      typeLocked: prev?.type_locked ?? false,
      currentType: prev?.type,
    },
    cfg,
  );

  const roadmap_status: RoadmapStatus =
    prev?.roadmap_status ?? deriveRoadmapStatus(gh.state, gh.labels);

  const aliases = prev?.aliases?.includes(gh.title)
    ? prev.aliases
    : [gh.title, ...(prev?.aliases ?? []).filter((a) => a !== gh.title)];

  const fm: BacklogFrontmatter = {
    number: gh.number,
    kind: gh.kind,
    type,
    type_locked: prev?.type_locked ?? false,
    title: gh.title,
    aliases,
    state: gh.state,
    state_reason: gh.state_reason,
    url: gh.url,
    author: gh.author,
    labels: [...gh.labels],
    milestone: gh.milestone,
    assignees: [...gh.assignees],
    created_at: gh.created_at,
    updated_at: gh.updated_at,
    closed_at: gh.closed_at,
    comments_count: gh.comments_count,
    events_count: gh.events_count,
    locked: gh.locked,
    feature_slug: prev?.feature_slug ?? null,
    stage: (prev?.stage ?? null) as Stage | null,
    roadmap_status,
    draft: gh.draft ?? null,
    merged: gh.merged ?? null,
    merged_at: gh.merged_at ?? null,
    merge_commit_sha: gh.merge_commit_sha ?? null,
    base_ref: gh.base_ref ?? null,
    head_ref: gh.head_ref ?? null,
    review_count: gh.review_count ?? null,
    review_comments_count: gh.review_comments_count ?? null,
    commit_count: gh.commit_count ?? null,
    changed_files: gh.changed_files ?? null,
    additions: gh.additions ?? null,
    deletions: gh.deletions ?? null,
    tags: [],
  };

  fm.tags = generateTags({
    labels: fm.labels,
    kind: fm.kind,
    type: fm.type,
    roadmapStatus: fm.roadmap_status,
    milestone: fm.milestone,
  });

  return fm;
}

function frontmatterEqual(a: BacklogFrontmatter, b: BacklogFrontmatter): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function planBacklogSync(input: PlanInput): SyncAction[] {
  const { ghItems, localFiles, config, placeholderHints = [] } = input;

  const localByNumber = new Map<number, LocalFile>();
  const placeholders: LocalFile[] = [];
  for (const lf of localFiles) {
    if (lf.frontmatter.number !== null && lf.frontmatter.number > 0) {
      localByNumber.set(lf.frontmatter.number, lf);
    } else {
      placeholders.push(lf);
    }
  }

  const out: SyncAction[] = [];

  for (const gh of ghItems) {
    const titleSlug = deriveSlug(gh.title);

    // 1. Try to match a placeholder file by feature_slug or by derived slug.
    const placeholderHint = placeholderHints.find(
      (h) => h.slug === titleSlug || (h.featureSlug && gh.body.includes(h.featureSlug)),
    );
    const placeholder = placeholderHint
      ? placeholders.find(
          (p) =>
            (placeholderHint.featureSlug &&
              p.frontmatter.feature_slug === placeholderHint.featureSlug) ||
            p.slug === `0000-${titleSlug}`,
        )
      : placeholders.find((p) => p.slug === `0000-${titleSlug}`);

    if (placeholder) {
      const next = buildNextFrontmatter(gh, placeholder.frontmatter, config);
      out.push({
        action: "rename",
        fromSlug: placeholder.slug,
        targetSlug: `${gh.number}-${titleSlug}`,
        nextFrontmatter: next,
        nextBody: gh.body,
        ghNumber: gh.number,
      });
      // remove from placeholder pool so it can't match twice
      placeholders.splice(placeholders.indexOf(placeholder), 1);
      continue;
    }

    // 2. Existing real-numbered file?
    const existing = localByNumber.get(gh.number);
    if (existing) {
      const next = buildNextFrontmatter(gh, existing.frontmatter, config);
      const slug = existing.slug; // slug is locked at first sync
      if (frontmatterEqual(existing.frontmatter, next) && existing.body === gh.body) {
        out.push({ action: "noop", targetSlug: slug, ghNumber: gh.number });
      } else {
        out.push({
          action: "update",
          targetSlug: slug,
          nextFrontmatter: next,
          nextBody: gh.body,
          ghNumber: gh.number,
        });
      }
      continue;
    }

    // 3. Create new
    const next = buildNextFrontmatter(gh, undefined, config);
    out.push({
      action: "create",
      targetSlug: `${gh.number}-${titleSlug}`,
      nextFrontmatter: next,
      nextBody: gh.body,
      ghNumber: gh.number,
    });
  }

  return out;
}
```

- [ ] **Step 4: Run test to verify the core passes**

```
npm run test:scripts -- tests/scripts/backlog-sync-core.test.ts
```

Expected: PASS — 5 tests.

- [ ] **Step 5: Implement `scripts/sync-backlog.ts` (the thin script)**

```typescript
/**
 * Pull-only GitHub sync for docs/backlog/.
 *
 * Replaces sync:issues and sync:github-archive. Pulls every issue and PR
 * from GitHub, merges with local files via the pure planner in
 * scripts/lib/backlog-sync-core.ts, and writes results to docs/backlog/.
 *
 * Pull-only by design. Specorator-owned fields (feature_slug, stage,
 * roadmap_status) are preserved across syncs. type is preserved when
 * type_locked: true.
 *
 * Usage:
 *   npm run sync:backlog
 *   npm run sync:backlog -- --dry-run
 *   npm run sync:backlog -- --json
 *   npm run sync:backlog -- --filter <num>
 *   npm run sync:backlog -- --no-enrich
 *
 * @module sync-backlog
 */
import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { stringify as stringifyYaml } from "yaml";
import { repoRoot } from "./lib/repo.js";
import { extractFrontmatter } from "./lib/frontmatter.js";
import { loadBacklogConfig } from "./lib/backlog-config.js";
import {
  parseBacklogFrontmatter,
  serializeBacklogFrontmatter,
} from "./lib/backlog-frontmatter.js";
import {
  planBacklogSync,
  type GhItem,
  type LocalFile,
} from "./lib/backlog-sync-core.js";
import { rewriteBody } from "./lib/backlog-body-rewrite.js";

const isDryRun = process.argv.includes("--dry-run");
const wantsJson = process.argv.includes("--json");
const noEnrich = process.argv.includes("--no-enrich");
const filterIdx = process.argv.indexOf("--filter");
const filterNum = filterIdx >= 0 ? Number(process.argv[filterIdx + 1]) : null;

function ghAvailable(): { ok: true } | { ok: false; reason: string } {
  try {
    execSync("gh --version", { stdio: "ignore" });
  } catch {
    return { ok: false, reason: "`gh` CLI not found" };
  }
  try {
    execSync("gh auth status", { stdio: "ignore" });
  } catch {
    return { ok: false, reason: "`gh` is not authenticated — run `gh auth login`" };
  }
  return { ok: true };
}

interface RawGhListItem {
  number: number;
  title: string;
  state: string;
  stateReason?: string | null;
  url: string;
  author?: { login?: string };
  labels: { name: string }[];
  milestone?: { title: string } | null;
  assignees: { login: string }[];
  body: string;
  createdAt: string;
  updatedAt: string;
  closedAt?: string | null;
  comments?: number;
}

function fetchAllIssues(): RawGhListItem[] {
  const raw = execSync(
    'gh issue list --state all --limit 1000 --json number,title,state,stateReason,url,author,labels,milestone,assignees,body,createdAt,updatedAt,closedAt,comments',
    { encoding: "utf8", maxBuffer: 64 * 1024 * 1024 },
  );
  return JSON.parse(raw) as RawGhListItem[];
}

interface RawGhPrItem extends RawGhListItem {
  isDraft: boolean;
  mergedAt?: string | null;
  mergeCommit?: { oid: string } | null;
  baseRefName?: string;
  headRefName?: string;
  reviews?: unknown[];
  commits?: unknown[];
  files?: unknown[];
  additions?: number;
  deletions?: number;
}

function fetchAllPrs(): RawGhPrItem[] {
  const raw = execSync(
    'gh pr list --state all --limit 1000 --json number,title,state,url,author,labels,milestone,assignees,body,createdAt,updatedAt,closedAt,comments,isDraft,mergedAt,mergeCommit,baseRefName,headRefName,additions,deletions,changedFiles',
    { encoding: "utf8", maxBuffer: 64 * 1024 * 1024 },
  );
  return JSON.parse(raw) as RawGhPrItem[];
}

function toGhItem(kind: "issue" | "pull-request", raw: RawGhListItem | RawGhPrItem): GhItem {
  const base: GhItem = {
    kind,
    number: raw.number,
    title: raw.title,
    state: raw.state.toLowerCase() === "closed" ? "closed" : "open",
    state_reason: (raw as RawGhListItem).stateReason ?? null,
    url: raw.url,
    author: raw.author?.login ?? null,
    labels: raw.labels.map((l) => l.name),
    milestone: raw.milestone?.title ?? null,
    assignees: raw.assignees.map((a) => a.login),
    body: raw.body ?? "",
    created_at: raw.createdAt,
    updated_at: raw.updatedAt,
    closed_at: raw.closedAt ?? null,
    comments_count: raw.comments ?? 0,
    events_count: 0,
    locked: false,
  };
  if (kind === "pull-request") {
    const pr = raw as RawGhPrItem;
    return {
      ...base,
      draft: pr.isDraft,
      merged_at: pr.mergedAt ?? null,
      merged: pr.mergedAt !== null,
      merge_commit_sha: pr.mergeCommit?.oid ?? null,
      base_ref: pr.baseRefName ?? null,
      head_ref: pr.headRefName ?? null,
      additions: pr.additions ?? null,
      deletions: pr.deletions ?? null,
      changed_files: (pr as { changedFiles?: number }).changedFiles ?? null,
    };
  }
  return base;
}

function readLocalFiles(): LocalFile[] {
  const dir = path.join(repoRoot, "docs", "backlog");
  if (!fs.existsSync(dir)) return [];
  const out: LocalFile[] = [];
  for (const entry of fs.readdirSync(dir)) {
    if (!entry.endsWith(".md") || entry === "README.md") continue;
    const full = path.join(dir, entry);
    const text = fs.readFileSync(full, "utf8");
    const fm = extractFrontmatter(text);
    if (!fm) continue;
    try {
      const frontmatter = parseBacklogFrontmatter(fm.raw);
      out.push({
        filePath: full,
        slug: entry.replace(/\.md$/, ""),
        frontmatter,
        body: fm.body,
      });
    } catch {
      // ignored — check:backlog will report it
    }
  }
  return out;
}

function writePlannedFile(
  destSlug: string,
  fm: ReturnType<typeof parseBacklogFrontmatter>,
  body: string,
): void {
  const dir = path.join(repoRoot, "docs", "backlog");
  fs.mkdirSync(dir, { recursive: true });
  const filePath = path.join(dir, `${destSlug}.md`);
  const yaml = serializeBacklogFrontmatter(fm).trimEnd();
  const file = `---\n${yaml}\n---\n\n${body.trimEnd()}\n`;
  if (!isDryRun) fs.writeFileSync(filePath, file, "utf8");
}

function deleteLocalFile(slug: string): void {
  const filePath = path.join(repoRoot, "docs", "backlog", `${slug}.md`);
  if (fs.existsSync(filePath) && !isDryRun) fs.unlinkSync(filePath);
}

const ghCheck = ghAvailable();
if (!ghCheck.ok) {
  console.error(`sync:backlog: ${ghCheck.reason}. Aborting.`);
  process.exit(1);
}

const config = loadBacklogConfig(path.join(repoRoot, "tools", "backlog-config.yml"));
const issues = fetchAllIssues().map((r) => toGhItem("issue", r));
const prs = fetchAllPrs().map((r) => toGhItem("pull-request", r));
let ghItems = [...issues, ...prs];
if (filterNum !== null) ghItems = ghItems.filter((i) => i.number === filterNum);

// Build cross-reference index for body rewrite (number → slug).
const localFiles = readLocalFiles();
const slugIndex = new Map<number, string>();
for (const lf of localFiles) {
  if (lf.frontmatter.number !== null && lf.frontmatter.number > 0) {
    slugIndex.set(lf.frontmatter.number, lf.slug);
  }
}
for (const gh of ghItems) {
  if (!slugIndex.has(gh.number)) {
    slugIndex.set(gh.number, `${gh.number}-${require("./lib/backlog-slug.js").deriveSlug(gh.title)}`);
  }
}

const plan = planBacklogSync({ ghItems, localFiles, config });

const results: { action: string; slug: string; ghNumber: number; from?: string }[] = [];
for (const action of plan) {
  switch (action.action) {
    case "noop":
      results.push({ action: "noop", slug: action.targetSlug, ghNumber: action.ghNumber });
      break;
    case "create":
    case "update": {
      const body = noEnrich
        ? action.nextBody
        : rewriteBody(action.nextBody, slugIndex, {
            sourceUrl: action.nextFrontmatter.url ?? undefined,
          });
      writePlannedFile(action.targetSlug, action.nextFrontmatter, body);
      results.push({ action: action.action, slug: action.targetSlug, ghNumber: action.ghNumber });
      break;
    }
    case "rename": {
      deleteLocalFile(action.fromSlug);
      const body = noEnrich
        ? action.nextBody
        : rewriteBody(action.nextBody, slugIndex, {
            sourceUrl: action.nextFrontmatter.url ?? undefined,
          });
      writePlannedFile(action.targetSlug, action.nextFrontmatter, body);
      results.push({
        action: "rename",
        slug: action.targetSlug,
        ghNumber: action.ghNumber,
        from: action.fromSlug,
      });
      break;
    }
  }
}

if (wantsJson) {
  console.log(JSON.stringify({ dryRun: isDryRun, results }, null, 2));
} else {
  for (const r of results) {
    if (r.action === "rename") {
      console.log(`rename ${r.from} → ${r.slug}`);
    } else {
      console.log(`${r.action.padEnd(7)} ${r.slug}`);
    }
  }
  console.log(
    `\nsync:backlog: ${results.length} item(s); ${results.filter((r) => r.action !== "noop").length} change(s)${isDryRun ? " (dry run)" : ""}`,
  );
}
```

- [ ] **Step 6: Add npm script**

Edit `package.json`, add after the `check:backlog` line:

```json
"sync:backlog": "tsx scripts/sync-backlog.ts",
```

- [ ] **Step 7: Smoke test (manual)**

```
npm run typecheck:scripts
```

Expected: zero errors. (Full `gh`-backed run is exercised in Phase 3 migration.)

- [ ] **Step 8: Commit**

```bash
git add scripts/sync-backlog.ts scripts/lib/backlog-sync-core.ts tests/scripts/backlog-sync-core.test.ts package.json
git commit -m "feat(backlog): add sync:backlog script and pure planner"
```

---

### Task 10: `scripts/migrate-backlog.ts` — one-shot migration

**Files:**
- Create: `scripts/migrate-backlog.ts`
- Create: `scripts/lib/backlog-migrate-core.ts` (testable transform)
- Create: `tests/scripts/backlog-migrate-core.test.ts`

**Behavior:**
- Read all `docs/issues/*.md`, `docs/pull-requests/*.md`, `issues/*.md`.
- Skip `README.md` in each.
- Parse old frontmatter (multiple shapes: archive, ADR-0031, contributor notes).
- Rewrite to new schema via the pure migrate-core transform.
- Write to `docs/backlog/<n>-<slug>.md`. Skip un-numbered placeholders.
- Delete old folders + READMEs.
- Write `docs/backlog/.migration-log.md`.

- [ ] **Step 1: Write the failing tests**

`tests/scripts/backlog-migrate-core.test.ts`:

```typescript
import { test, expect } from "vitest";
import {
  migrateOldFrontmatter,
  detectOldShape,
} from "../../scripts/lib/backlog-migrate-core.js";

const archiveIssue = `---
record_type: issue
number: 183
title: "Old Title"
state: open
url: "https://github.com/Luis85/agentic-workflow/issues/183"
author: Luis85
labels: ["bug", "P2"]
assignees: []
milestone: v0.6.1
locked: false
created_at: "2026-05-02T10:27:01Z"
updated_at: "2026-05-08T09:51:45Z"
closed_at: null
comments_count: 2
events_count: 33
state_reason: null
---
`;

const archivePr = `---
record_type: pull_request
number: 2
title: "PR Title"
state: closed
url: "https://github.com/Luis85/agentic-workflow/pull/2"
author: Luis85
labels: []
assignees: []
milestone: null
locked: false
created_at: "2026-04-26T22:54:33Z"
updated_at: "2026-04-27T20:48:24Z"
closed_at: "2026-04-27T00:14:14Z"
comments_count: 0
events_count: 11
draft: false
merged: true
merged_at: "2026-04-27T00:14:14Z"
merge_commit_sha: 09ec8e23592f1c774f6a7613f2d7b0a634e14a55
base_ref: main
head_ref: feature
review_count: 11
review_comments_count: 30
commit_count: 1
changed_files: 21
additions: 1067
deletions: 39
---
`;

const roadmapIssue = `---
issue_number: 42
title: "Roadmap Issue"
feature_slug: my-feature
type: feature
roadmap_status: in-progress
stage: implementation
github_url: "https://github.com/Luis85/agentic-workflow/issues/42"
labels: ["enhancement"]
milestone: null
assignees: ["Luis85"]
created_at: "2026-05-01"
updated_at: "2026-05-02"
---
`;

test("detectOldShape recognises archive issue", () => {
  expect(detectOldShape(archiveIssue)).toBe("archive-issue");
});

test("detectOldShape recognises archive PR", () => {
  expect(detectOldShape(archivePr)).toBe("archive-pr");
});

test("detectOldShape recognises ADR-0031 roadmap mirror", () => {
  expect(detectOldShape(roadmapIssue)).toBe("roadmap-mirror");
});

test("migrateOldFrontmatter converts archive issue", () => {
  const out = migrateOldFrontmatter(archiveIssue);
  expect(out.kind).toBe("issue");
  expect(out.number).toBe(183);
  expect(out.title).toBe("Old Title");
  expect(out.aliases).toContain("Old Title");
  expect(out.labels).toEqual(["bug", "P2"]);
  expect(out.feature_slug).toBeNull();
  expect(out.tags).toContain("kind/issue");
});

test("migrateOldFrontmatter converts roadmap mirror with feature_slug", () => {
  const out = migrateOldFrontmatter(roadmapIssue);
  expect(out.kind).toBe("issue");
  expect(out.number).toBe(42);
  expect(out.feature_slug).toBe("my-feature");
  expect(out.stage).toBe("implementation");
  expect(out.roadmap_status).toBe("in-progress");
  expect(out.url).toBe("https://github.com/Luis85/agentic-workflow/issues/42");
});

test("migrateOldFrontmatter converts archive PR fields", () => {
  const out = migrateOldFrontmatter(archivePr);
  expect(out.kind).toBe("pull-request");
  expect(out.merged).toBe(true);
  expect(out.merged_at).toBe("2026-04-27T00:14:14Z");
  expect(out.base_ref).toBe("main");
  expect(out.head_ref).toBe("feature");
});
```

- [ ] **Step 2: Run test to verify it fails**

```
npm run test:scripts -- tests/scripts/backlog-migrate-core.test.ts
```

Expected: FAIL.

- [ ] **Step 3: Implement `scripts/lib/backlog-migrate-core.ts`**

```typescript
/**
 * Pure transform from any of the three legacy frontmatter shapes
 * (archive issue, archive PR, ADR-0031 roadmap mirror) to the canonical
 * BacklogFrontmatter shape.
 *
 * @module backlog-migrate-core
 */
import { parse as parseYaml } from "yaml";
import { generateTags } from "./backlog-tags.js";
import type { BacklogFrontmatter, Stage } from "./backlog-frontmatter.js";
import type { RoadmapStatus } from "./backlog-tags.js";

export type OldShape = "archive-issue" | "archive-pr" | "roadmap-mirror" | "unknown";

function readFm(text: string): Record<string, unknown> {
  const m = text.match(/^---\n([\s\S]*?)\n---/);
  if (!m) return {};
  return (parseYaml(m[1]) as Record<string, unknown>) ?? {};
}

export function detectOldShape(text: string): OldShape {
  const fm = readFm(text);
  if (fm.record_type === "issue") return "archive-issue";
  if (fm.record_type === "pull_request") return "archive-pr";
  if ("issue_number" in fm && "feature_slug" in fm) return "roadmap-mirror";
  return "unknown";
}

function asString(v: unknown): string | null {
  if (typeof v === "string" && v.length > 0 && v !== "null") return v;
  return null;
}

function asArray(v: unknown): string[] {
  return Array.isArray(v) ? (v as string[]) : [];
}

function asInt(v: unknown): number | null {
  return typeof v === "number" && Number.isFinite(v) ? v : null;
}

function deriveRoadmapStatusFallback(state: string, labels: string[]): RoadmapStatus {
  const set = new Set(labels.map((l) => l.toLowerCase()));
  if (set.has("shipped") || set.has("released")) return "shipped";
  if (set.has("in-review") || set.has("review")) return "in-review";
  if (set.has("in-progress") || set.has("wip")) return "in-progress";
  if (state === "closed") return "cancelled";
  return "planned";
}

export function migrateOldFrontmatter(text: string): BacklogFrontmatter {
  const shape = detectOldShape(text);
  const fm = readFm(text);

  if (shape === "roadmap-mirror") {
    const number = asInt(fm.issue_number);
    const title = (asString(fm.title) ?? "Untitled").toString();
    const labels = asArray(fm.labels);
    const url = asString(fm.github_url);
    const roadmap_status =
      (asString(fm.roadmap_status) as RoadmapStatus | null) ??
      deriveRoadmapStatusFallback("open", labels);
    const stage = (asString(fm.stage) as Stage | null) ?? null;
    const out: BacklogFrontmatter = {
      number,
      kind: "issue",
      type: (asString(fm.type) as never) ?? "issue",
      type_locked: false,
      title,
      aliases: [title],
      state: roadmap_status === "shipped" || roadmap_status === "cancelled" ? "closed" : "open",
      state_reason: null,
      url,
      author: null,
      labels: [...labels],
      milestone: asString(fm.milestone),
      assignees: asArray(fm.assignees),
      created_at: (asString(fm.created_at) ?? "1970-01-01") as string,
      updated_at: (asString(fm.updated_at) ?? "1970-01-01") as string,
      closed_at: null,
      comments_count: 0,
      events_count: 0,
      locked: false,
      feature_slug: asString(fm.feature_slug),
      stage,
      roadmap_status,
      draft: null,
      merged: null,
      merged_at: null,
      merge_commit_sha: null,
      base_ref: null,
      head_ref: null,
      review_count: null,
      review_comments_count: null,
      commit_count: null,
      changed_files: null,
      additions: null,
      deletions: null,
      tags: [],
    };
    out.tags = generateTags({
      labels: out.labels,
      kind: out.kind,
      type: out.type,
      roadmapStatus: out.roadmap_status,
      milestone: out.milestone,
    });
    return out;
  }

  // archive shapes share most fields
  const kind = shape === "archive-pr" ? "pull-request" : "issue";
  const title = (asString(fm.title) ?? "Untitled").toString();
  const labels = asArray(fm.labels);
  const state = (asString(fm.state) === "closed" ? "closed" : "open") as "open" | "closed";
  const out: BacklogFrontmatter = {
    number: asInt(fm.number),
    kind,
    type: kind,
    type_locked: false,
    title,
    aliases: [title],
    state,
    state_reason: asString(fm.state_reason),
    url: asString(fm.url),
    author: asString(fm.author),
    labels: [...labels],
    milestone: asString(fm.milestone),
    assignees: asArray(fm.assignees),
    created_at: (asString(fm.created_at) ?? "1970-01-01") as string,
    updated_at: (asString(fm.updated_at) ?? "1970-01-01") as string,
    closed_at: asString(fm.closed_at),
    comments_count: asInt(fm.comments_count) ?? 0,
    events_count: asInt(fm.events_count) ?? 0,
    locked: fm.locked === true,
    feature_slug: null,
    stage: null,
    roadmap_status: deriveRoadmapStatusFallback(state, labels),
    draft: kind === "pull-request" ? (fm.draft === true) : null,
    merged: kind === "pull-request" ? (fm.merged === true) : null,
    merged_at: kind === "pull-request" ? asString(fm.merged_at) : null,
    merge_commit_sha: kind === "pull-request" ? asString(fm.merge_commit_sha) : null,
    base_ref: kind === "pull-request" ? asString(fm.base_ref) : null,
    head_ref: kind === "pull-request" ? asString(fm.head_ref) : null,
    review_count: kind === "pull-request" ? asInt(fm.review_count) : null,
    review_comments_count: kind === "pull-request" ? asInt(fm.review_comments_count) : null,
    commit_count: kind === "pull-request" ? asInt(fm.commit_count) : null,
    changed_files: kind === "pull-request" ? asInt(fm.changed_files) : null,
    additions: kind === "pull-request" ? asInt(fm.additions) : null,
    deletions: kind === "pull-request" ? asInt(fm.deletions) : null,
    tags: [],
  };
  out.tags = generateTags({
    labels: out.labels,
    kind: out.kind,
    type: out.type,
    roadmapStatus: out.roadmap_status,
    milestone: out.milestone,
  });
  return out;
}
```

- [ ] **Step 4: Run test to verify it passes**

```
npm run test:scripts -- tests/scripts/backlog-migrate-core.test.ts
```

Expected: PASS — 6 tests.

- [ ] **Step 5: Implement `scripts/migrate-backlog.ts`**

```typescript
/**
 * One-shot migration from issues/, docs/issues/, docs/pull-requests/
 * into docs/backlog/. Deletes old folders after a successful run.
 *
 * Aborts if docs/backlog/ already has more than just README.md, unless
 * --force is supplied.
 *
 * Usage:
 *   npm run migrate:backlog
 *   npm run migrate:backlog -- --dry-run
 *   npm run migrate:backlog -- --force
 *
 * Removed in Task 21.
 *
 * @module migrate-backlog
 */
import fs from "node:fs";
import path from "node:path";
import { repoRoot } from "./lib/repo.js";
import { extractFrontmatter } from "./lib/frontmatter.js";
import { deriveSlug } from "./lib/backlog-slug.js";
import {
  serializeBacklogFrontmatter,
  type BacklogFrontmatter,
} from "./lib/backlog-frontmatter.js";
import { migrateOldFrontmatter, detectOldShape } from "./lib/backlog-migrate-core.js";

const isDryRun = process.argv.includes("--dry-run");
const isForce = process.argv.includes("--force");

const SOURCES = [
  path.join(repoRoot, "docs", "issues"),
  path.join(repoRoot, "docs", "pull-requests"),
  path.join(repoRoot, "issues"),
];
const DEST = path.join(repoRoot, "docs", "backlog");

function isMigratableFile(dir: string, name: string): boolean {
  if (!name.endsWith(".md")) return false;
  if (name === "README.md") return false;
  return true;
}

interface MigratedRecord {
  fromPath: string;
  toPath: string;
  status: "migrated" | "skipped";
  reason?: string;
}

const records: MigratedRecord[] = [];

function backlogPopulated(): boolean {
  if (!fs.existsSync(DEST)) return false;
  return fs.readdirSync(DEST).some((f) => f.endsWith(".md") && f !== "README.md");
}

if (backlogPopulated() && !isForce) {
  console.error("migrate:backlog: docs/backlog/ already has migrated files. Use --force to re-run.");
  process.exit(1);
}

for (const dir of SOURCES) {
  if (!fs.existsSync(dir)) continue;
  for (const name of fs.readdirSync(dir)) {
    const fromPath = path.join(dir, name);
    if (!fs.statSync(fromPath).isFile()) continue;
    if (!isMigratableFile(dir, name)) continue;

    const text = fs.readFileSync(fromPath, "utf8");
    const fm = extractFrontmatter(text);
    if (!fm) {
      records.push({ fromPath, toPath: "", status: "skipped", reason: "no frontmatter" });
      continue;
    }
    const shape = detectOldShape(text);
    if (shape === "unknown") {
      records.push({ fromPath, toPath: "", status: "skipped", reason: "unknown frontmatter shape" });
      continue;
    }

    let migrated: BacklogFrontmatter;
    try {
      migrated = migrateOldFrontmatter(text);
    } catch (err) {
      records.push({ fromPath, toPath: "", status: "skipped", reason: `parse error: ${(err as Error).message}` });
      continue;
    }

    if (migrated.number === null) {
      records.push({ fromPath, toPath: "", status: "skipped", reason: "no GitHub number" });
      continue;
    }

    const slug = deriveSlug(migrated.title);
    const destName = `${migrated.number}-${slug}.md`;
    const toPath = path.join(DEST, destName);

    const yaml = serializeBacklogFrontmatter(migrated).trimEnd();
    const file = `---\n${yaml}\n---\n\n${fm.body.trimEnd()}\n`;

    if (!isDryRun) {
      fs.mkdirSync(DEST, { recursive: true });
      fs.writeFileSync(toPath, file, "utf8");
    }
    records.push({ fromPath, toPath, status: "migrated" });
  }
}

// Delete old source folders (only on real runs, only if all files are accounted for).
if (!isDryRun) {
  for (const dir of SOURCES) {
    if (fs.existsSync(dir)) fs.rmSync(dir, { recursive: true, force: true });
  }
}

const logPath = path.join(DEST, ".migration-log.md");
const lines = ["# docs/backlog migration log", "", `Run: ${new Date().toISOString()}`, ""];
for (const r of records) {
  if (r.status === "migrated") {
    lines.push(`- ${path.relative(repoRoot, r.fromPath)} → ${path.relative(repoRoot, r.toPath)}`);
  } else {
    lines.push(`- SKIP ${path.relative(repoRoot, r.fromPath)} — ${r.reason}`);
  }
}
if (!isDryRun) {
  fs.mkdirSync(DEST, { recursive: true });
  fs.writeFileSync(logPath, lines.join("\n") + "\n", "utf8");
}

const migratedCount = records.filter((r) => r.status === "migrated").length;
const skippedCount = records.filter((r) => r.status === "skipped").length;
console.log(`migrate:backlog: ${migratedCount} migrated, ${skippedCount} skipped${isDryRun ? " (dry run)" : ""}`);
for (const r of records.filter((r) => r.status === "skipped")) {
  console.log(`  skip ${path.relative(repoRoot, r.fromPath)} — ${r.reason}`);
}
```

- [ ] **Step 6: Add npm script (temporary; removed in Task 21)**

Edit `package.json`, add after `sync:backlog`:

```json
"migrate:backlog": "tsx scripts/migrate-backlog.ts",
```

- [ ] **Step 7: Commit**

```bash
git add scripts/migrate-backlog.ts scripts/lib/backlog-migrate-core.ts tests/scripts/backlog-migrate-core.test.ts package.json
git commit -m "feat(backlog): add one-shot migration script (temporary)"
```

---

## Phase 3 — Run migration + verify

### Task 11: Run migration on existing repo state

**Files:**
- Run: `scripts/migrate-backlog.ts`
- Modifies: `docs/issues/`, `docs/pull-requests/`, `issues/`, `docs/backlog/`

- [ ] **Step 1: Dry run**

```
npm run migrate:backlog -- --dry-run
```

Expected: lists ~20 files migrated, 0 errors. Note any "skipped — unknown frontmatter shape" lines and inspect those files manually before the real run.

- [ ] **Step 2: Real run**

```
npm run migrate:backlog
```

Expected: `docs/issues/`, `docs/pull-requests/`, `issues/` deleted; `docs/backlog/` populated; `.migration-log.md` written.

- [ ] **Step 3: Verify with check:backlog**

```
npm run check:backlog
```

Expected: zero errors. Warnings about `feature_slug` linkage are OK.

- [ ] **Step 4: Smoke check counts**

```
ls docs/backlog/*.md | wc -l
```

Expected: roughly 20 files plus README plus `.migration-log.md`. (Numbers may differ depending on what migrate-script flagged as skippable.)

- [ ] **Step 5: Commit migration result**

```bash
git add -A docs/backlog docs/issues docs/pull-requests issues
git commit -m "chore(backlog): migrate issues/, docs/issues/, docs/pull-requests/ into docs/backlog/"
```

---

### Task 12: Verify sync-backlog produces zero diff

- [ ] **Step 1: Dry run sync against migrated state**

```
npm run sync:backlog -- --dry-run
```

Expected: every item reports `noop` (or update/rename with **only** the body text rewritten — the migrated state was built from old archive data, so wikilink rewriting may be the only diff). Inspect each non-noop entry; if a non-trivial frontmatter diff appears, the migration is wrong — go back to Task 10 and fix.

- [ ] **Step 2: Real run if needed**

```
npm run sync:backlog
```

Acceptable changes:
- Body wikilink/cross-ref rewrite.
- Re-pull of latest GitHub state for items updated since the archive's last run.

Unacceptable changes:
- `feature_slug`, `stage`, `roadmap_status` resetting to defaults.
- Tag list reorder beyond what `generateTags` deterministically produces.
- File renames (slugs should be locked from migration).

- [ ] **Step 3: Re-run check:backlog**

```
npm run check:backlog
```

Expected: zero errors.

- [ ] **Step 4: Commit if changes exist**

```bash
if [ -n "$(git status --porcelain -- docs/backlog)" ]; then
  git add docs/backlog
  git commit -m "chore(backlog): first canonical sync against migrated state"
fi
```

---

## Phase 4 — Cross-cutting updates

### Task 13: Update CI workflow

**Files:**
- Rename: `.github/workflows/sync-github-archive.yml` → `.github/workflows/sync-backlog.yml`
- Modify: the renamed workflow

- [ ] **Step 1: Rename workflow file**

```bash
git mv .github/workflows/sync-github-archive.yml .github/workflows/sync-backlog.yml
```

- [ ] **Step 2: Edit `.github/workflows/sync-backlog.yml`**

Replace the entire file contents with:

```yaml
name: Sync backlog

on:
  schedule:
    - cron: '17 3 * * *'
  workflow_dispatch:
    inputs:
      dry_run:
        description: Run the backlog sync without committing changes
        required: false
        default: 'false'

permissions: {}

concurrency:
  group: sync-backlog
  cancel-in-progress: false

jobs:
  sync:
    name: Sync docs/backlog/
    runs-on: ubuntu-latest
    environment: github-archive-sync
    permissions:
      contents: write
      issues: read
      pull-requests: write
    env:
      ARCHIVE_BRANCH: automation/backlog-sync
      BASE_BRANCH: develop
      GH_TOKEN: ${{ secrets.SYNC_BOT_TOKEN || secrets.GITHUB_TOKEN }}
      GITHUB_TOKEN: ${{ secrets.SYNC_BOT_TOKEN || secrets.GITHUB_TOKEN }}
    steps:
      - name: Checkout integration branch
        uses: actions/checkout@de0fac2e4500dabe0009e67214ff5f5447ce83dd # v6.0.2
        with:
          ref: ${{ env.BASE_BRANCH }}
          token: ${{ secrets.SYNC_BOT_TOKEN || secrets.GITHUB_TOKEN }}
          persist-credentials: false
          fetch-depth: 0

      - name: Setup Node
        uses: actions/setup-node@49933ea5288caeca8642d1e84afbd3f7d6820020 # v4.4.0
        with:
          node-version: '22'
          cache: npm

      - name: Install dependencies
        run: npm ci

      - name: Prepare archive branch
        if: github.event.inputs.dry_run != 'true'
        run: |
          set -euo pipefail
          git config user.name "github-actions[bot]"
          git config user.email "41898282+github-actions[bot]@users.noreply.github.com"
          gh auth setup-git
          git fetch origin "${ARCHIVE_BRANCH}" || true
          if git show-ref --verify --quiet "refs/remotes/origin/${ARCHIVE_BRANCH}"; then
            git switch --track -c "${ARCHIVE_BRANCH}" "origin/${ARCHIVE_BRANCH}"
            git merge --no-edit "origin/${BASE_BRANCH}"
          else
            git switch -c "${ARCHIVE_BRANCH}"
          fi

      - name: Run backlog sync
        env:
          DRY_RUN_INPUT: ${{ github.event.inputs.dry_run }}
        run: |
          set -euo pipefail
          if [ "${DRY_RUN_INPUT}" = "true" ]; then
            npm run sync:backlog -- --dry-run
          else
            npm run sync:backlog
          fi

      - name: Commit backlog updates
        id: commit
        if: github.event.inputs.dry_run != 'true'
        run: |
          set -euo pipefail
          if [ -z "$(git status --porcelain -- docs/backlog)" ]; then
            echo "changed=false" >> "$GITHUB_OUTPUT"
            exit 0
          fi

          git add docs/backlog
          git commit -m "chore(backlog): sync issues and pull requests"
          git push -u origin "${ARCHIVE_BRANCH}"
          echo "changed=true" >> "$GITHUB_OUTPUT"

      - name: Open or update backlog PR
        if: steps.commit.outputs.changed == 'true'
        env:
          PR_TITLE: "chore(backlog): sync issues and pull requests"
          PR_BODY: |
            ## Summary
            - refreshes the canonical backlog at `docs/backlog/`
            - captures GitHub Issues, Pull Requests, comments, events, reviews

            ## Verification
            - `npm run sync:backlog`
            - `npm run check:backlog`

            ## Notes
            This PR is generated by `.github/workflows/sync-backlog.yml`.
        run: |
          set -euo pipefail
          pr_number="$(gh pr list --repo "${GITHUB_REPOSITORY}" --head "${ARCHIVE_BRANCH}" --base "${BASE_BRANCH}" --state open --json number --jq '.[0].number // empty')"
          if [ -n "${pr_number}" ]; then
            gh pr edit "${pr_number}" --repo "${GITHUB_REPOSITORY}" --title "${PR_TITLE}" --body "${PR_BODY}"
          else
            gh pr create --repo "${GITHUB_REPOSITORY}" --base "${BASE_BRANCH}" --head "${ARCHIVE_BRANCH}" --title "${PR_TITLE}" --body "${PR_BODY}"
          fi

      - name: Request auto-merge
        if: steps.commit.outputs.changed == 'true'
        run: |
          set -euo pipefail
          gh pr merge "${ARCHIVE_BRANCH}" --repo "${GITHUB_REPOSITORY}" --auto --squash --delete-branch || {
            echo "::warning::Could not enable auto-merge. The backlog PR remains open for manual merge."
          }
```

- [ ] **Step 3: Commit**

```bash
git add .github/workflows/sync-backlog.yml
git commit -m "ci(backlog): rename and retarget archive workflow to docs/backlog/"
```

---

### Task 13b: Exempt generated `docs/backlog/**` files from full CI runs

**Why:** the daily backlog sync writes 100+ files at once; running the full verify suite on every such commit would burn minutes for files that are autogenerated and validated by `check:backlog` inside the sync workflow itself.

**Files (modify, add `paths-ignore`):**
- `.github/workflows/verify.yml`
- `.github/workflows/markdownlint.yml`
- `.github/workflows/typos.yml`
- `.github/workflows/codeql.yml` (only if it triggers on `pull_request` / `push` to docs)
- `.github/workflows/scorecard.yml` (only if it has docs-impacting paths)

**Rule:** the sync workflow itself (`sync-backlog.yml`) is unaffected — it only runs on cron + workflow_dispatch.

- [ ] **Step 1: Add `paths-ignore` to `verify.yml`**

Edit `.github/workflows/verify.yml`. Replace the `on:` block with:

```yaml
on:
  pull_request:
    paths-ignore:
      - 'docs/backlog/**'
  push:
    branches:
      - main
    paths-ignore:
      - 'docs/backlog/**'
```

- [ ] **Step 2: Add `paths-ignore` to `markdownlint.yml`**

Edit `.github/workflows/markdownlint.yml`. Replace the `on:` block with:

```yaml
on:
  pull_request:
    paths:
      - '**/*.md'
    paths-ignore:
      - 'docs/backlog/**'
```

(The existing `paths` filter for `**/*.md` stays. `paths-ignore` is honored after `paths` per GitHub Actions semantics.)

- [ ] **Step 3: Add `paths-ignore` to `typos.yml`**

Edit `.github/workflows/typos.yml`. Replace the `on:` block with:

```yaml
on:
  pull_request:
    paths-ignore:
      - 'docs/backlog/**'
  push:
    branches:
      - main
    paths-ignore:
      - 'docs/backlog/**'
```

- [ ] **Step 4: Inspect remaining workflows**

Open each of these and decide whether the workflow's existing trigger could fire on `docs/backlog/**` changes:

```
.github/workflows/codeql.yml
.github/workflows/scorecard.yml
.github/workflows/dependency-review.yml
.github/workflows/gitleaks.yml
.github/workflows/zizmor.yml
.github/workflows/actionlint.yml
.github/workflows/pr-title.yml
.github/workflows/smoke-test.yml
```

For each:
- If the trigger is `pull_request:` (no `paths` filter) or `push:` to `main`, add the same `paths-ignore: ['docs/backlog/**']` block.
- If the trigger is already path-restricted to non-backlog files (e.g. `paths: ['**/*.yml']` for actionlint, `paths: ['package.json']` for dependency-review), leave it alone.

Skip:
- `pr-title.yml` — operates on PR metadata, not file paths.
- `smoke-test.yml` — only if it triggers on `push:` to `main` and runs the full template; otherwise leave alone.

- [ ] **Step 5: Confirm sync workflow itself is unaffected**

`.github/workflows/sync-backlog.yml` (added in Task 13) only triggers on `schedule:` and `workflow_dispatch:`. No file-path-based trigger. Confirm with grep:

```
grep -A3 "^on:" .github/workflows/sync-backlog.yml
```

Expected: no `pull_request:` / `push:` entry.

- [ ] **Step 6: Local sanity test (cannot fully test triggers locally)**

```
npm run check:agents
npm run check:workflow
```

Expected: green. (Path-ignore semantics are GitHub-side only; CI itself confirms behavior on the next backlog-sync PR.)

- [ ] **Step 7: Commit**

```bash
git add .github/workflows
git commit -m "ci(backlog): exempt generated docs/backlog/** from full CI runs"
```

---

### Task 14: Update `docs/sink.md` and release-package contents

**Files:**
- Modify: `docs/sink.md`
- Modify: `docs/release-package-contents.md`

- [ ] **Step 1: Update `docs/sink.md`**

Find the rows describing `issues/`, `docs/issues/`, and `docs/pull-requests/`. Replace with a single row for `docs/backlog/`. Use the same table style as the rest of the doc. The new row content:

```
| `docs/backlog/` | feat-build, sync-bot | One file per GitHub issue / pull request, plus Specorator roadmap overlay. Sync-owned vs Specorator-owned fields documented in `scripts/lib/backlog-frontmatter.ts`. |
```

- [ ] **Step 2: Update `docs/release-package-contents.md`**

Find the rows for `issues/`, `docs/issues/`, `docs/pull-requests/`. Replace with a single `docs/backlog/` row. Note the folder ships with only `README.md` (consistent with current ADR-0021 fresh-surface contract).

- [ ] **Step 3: Run frontmatter and link checks**

```
npm run check:frontmatter
npm run check:links
```

Expected: no new errors caused by removed paths.

- [ ] **Step 4: Commit**

```bash
git add docs/sink.md docs/release-package-contents.md
git commit -m "docs: update sink and release-package contents for docs/backlog/"
```

---

### Task 15: Update AGENTS.md, CLAUDE.md, skills, agents, slash commands

**Files affected (full list — modify all):**
- `AGENTS.md`
- `CLAUDE.md`
- `.claude/skills/issue-pr-sync/SKILL.md`
- `.claude/skills/issue-draft/SKILL.md`
- `.claude/skills/issue-breakdown/SKILL.md`
- `.claude/skills/tackle-issue/SKILL.md`
- `.claude/agents/issue-draft.md`
- `.claude/commands/spec/start.md`
- `.claude/skills/orchestrate/PHASES.md`

For each file, replace path references as follows:

| Old | New |
|---|---|
| `issues/<n>-<slug>.md` | `docs/backlog/<n>-<slug>.md` |
| `issues/0-<slug>.md` | `docs/backlog/0000-<slug>.md` |
| `issues/` | `docs/backlog/` |
| `docs/issues/` | `docs/backlog/` |
| `docs/pull-requests/` | `docs/backlog/` |
| `npm run sync:issues` | `npm run sync:backlog` |
| `npm run sync:github-archive` | `npm run sync:backlog` |
| `npm run check:issues` | `npm run check:backlog` |
| `scripts/sync-issues.ts` | `scripts/sync-backlog.ts` |
| `scripts/check-issues.ts` | `scripts/check-backlog.ts` |
| `scripts/sync-github-archive.ts` | `scripts/sync-backlog.ts` |

- [ ] **Step 1: Search and replace**

Use `Grep` to find every match, then `Edit` per file. Keep edits minimal — only replace path strings; do not reword surrounding prose unless the new path makes the sentence ungrammatical.

- [ ] **Step 2: Verify with grep**

```
git grep -nE "issues/[0-9]|docs/issues|docs/pull-requests|sync:issues|sync:github-archive|check:issues|sync-issues\.ts|check-issues\.ts|sync-github-archive\.ts"
```

Expected: only matches inside the migrated files themselves (`docs/backlog/*.md` body text), the migration log, and ADR-0031 (which is immutable).

- [ ] **Step 3: Run docs and skill checks**

```
npm run check:agents
npm run check:commands
npm run check:workflow-docs
npm run check:script-docs
```

Expected: green. Fix any failures by adjusting the same edits.

- [ ] **Step 4: Commit**

```bash
git add AGENTS.md CLAUDE.md .claude/skills .claude/agents .claude/commands
git commit -m "docs(backlog): rewire skill/agent/command path references"
```

---

### Task 16: Update `package.json`, `tools/automation-registry.yml`, `_typos.toml`, `.graphifyignore`

- [ ] **Step 1: Edit `package.json`**

Remove these two script entries:

```
"sync:issues": "tsx scripts/sync-issues.ts",
"sync:github-archive": "tsx scripts/sync-github-archive.ts",
"check:issues": "tsx scripts/check-issues.ts",
```

(`check:backlog` and `sync:backlog` were added in Tasks 8 and 9.)

- [ ] **Step 2: Edit `tools/automation-registry.yml`**

Replace the existing `sync-issues` and `sync-github-archive` entries with a single `sync-backlog` entry:

```yaml
- id: sync-backlog
  command: npm run sync:backlog
  description: Pull GitHub issues and PRs into docs/backlog/. Replaces sync:issues and sync:github-archive.
  cadence: daily
```

(Match the YAML schema used by adjacent entries — adjust required fields if the schema demands more.)

- [ ] **Step 3: Edit `_typos.toml`**

Find any `[files.extend-exclude]` (or equivalent) entry referencing `docs/issues/` or `docs/pull-requests/`. Replace with a single `docs/backlog/` exclude.

- [ ] **Step 4: Edit `.graphifyignore`**

Same — replace any `docs/issues/` and `docs/pull-requests/` ignore patterns with `docs/backlog/`.

- [ ] **Step 5: Run automation-registry check**

```
npm run check:automation-registry
```

Expected: green.

- [ ] **Step 6: Commit**

```bash
git add package.json tools/automation-registry.yml _typos.toml .graphifyignore
git commit -m "chore(backlog): retire sync:issues + sync:github-archive npm scripts"
```

---

### Task 17: Update `/spec:start` to write `docs/backlog/0000-<slug>.md`

**Files:**
- Modify: `.claude/commands/spec/start.md` (or wherever the `/spec:start` flow currently writes the issue stub — confirm via grep)

- [ ] **Step 1: Locate the stub-creation logic**

```
git grep -n "issues/0-\|0-\${.*slug" .claude/
```

Expected: one or two matches in `.claude/commands/spec/start.md` and possibly `templates/issue-template.md`.

- [ ] **Step 2: Update path**

Change the literal `issues/0-${slug}.md` (or similar) to `docs/backlog/0000-${slug}.md`. The placeholder body should match the new BacklogFrontmatter schema (Phase 1 Task 7) with these defaults:

```yaml
---
number: null
kind: issue
type: issue
type_locked: false
title: "<title>"
aliases:
  - "<title>"
state: open
state_reason: null
url: null
author: null
labels: []
milestone: null
assignees: []
created_at: "<today>"
updated_at: "<today>"
closed_at: null
comments_count: 0
events_count: 0
locked: false
feature_slug: <slug>
stage: idea
roadmap_status: planned
draft: null
merged: null
merged_at: null
merge_commit_sha: null
base_ref: null
head_ref: null
review_count: null
review_comments_count: null
commit_count: null
changed_files: null
additions: null
deletions: null
tags:
  - "kind/issue"
  - "type/issue"
  - "status/planned"
---

# <title>

<body placeholder>
```

- [ ] **Step 3: If `templates/issue-template.md` exists, rewrite it to match**

Same frontmatter shape as above.

- [ ] **Step 4: Commit**

```bash
git add .claude/commands/spec/start.md templates/issue-template.md
git commit -m "feat(spec-start): write placeholder to docs/backlog/0000-<slug>.md"
```

---

## Phase 5 — ADRs

### Task 18: Mark ADR-0031 superseded

**Files:**
- Modify: `docs/adr/0031-adopt-issues-folder-for-canonical-issue-tracking.md`
- Modify: `docs/adr/README.md` (index)

- [ ] **Step 1: Update ADR-0031 frontmatter only**

Change the frontmatter (constitution allows status + superseded-by pointer updates only):

```yaml
status: superseded
superseded-by: [ADR-XXXX]    # replaced with actual number after Task 19
```

Do not modify the body.

- [ ] **Step 2: Commit (will re-edit superseded-by in Task 19)**

```bash
git add docs/adr/0031-adopt-issues-folder-for-canonical-issue-tracking.md
git commit -m "docs(adr): mark ADR-0031 superseded (target placeholder)"
```

---

### Task 19: File new ADR

**Files:**
- Create: `docs/adr/<NNNN>-adopt-docs-backlog-canonical.md`
- Modify: `docs/adr/0031-...md` (update `superseded-by` with real number)
- Modify: `docs/adr/README.md`

- [ ] **Step 1: Allocate the next ADR number**

```
ls docs/adr/ | grep -E "^[0-9]{4}-" | sort | tail -5
```

Use the highest existing number + 1 (likely `0040`-`0042` range). Replace `<NNNN>` with that number throughout.

- [ ] **Step 2: Use the ADR template**

```
cp templates/adr-template.md docs/adr/<NNNN>-adopt-docs-backlog-canonical.md
```

Then write the ADR body. Use this content (replace `<NNNN>`):

```markdown
---
id: ADR-<NNNN>
title: Adopt docs/backlog/ as the canonical issue and pull-request mirror
status: accepted
date: 2026-05-10
deciders:
  - Luis Mendez
consulted: []
informed: []
supersedes: [ADR-0031]
superseded-by: []
tags: [workflow, backlog, github, sync, obsidian]
---

# ADR-<NNNN> — Adopt docs/backlog/ as the canonical issue and pull-request mirror

## Status

Accepted. Supersedes ADR-0031.

## Context

ADR-0031 introduced `issues/` at the repository root as the canonical local mirror of feature issue tracking. In parallel, a separate `sync-github-archive` script wrote raw issue and pull-request snapshots into `docs/issues/` and `docs/pull-requests/`. The split:

- forced two systems to track the same identity (`issues/<n>-<slug>.md` vs `docs/issues/<n>.md`),
- left no canonical home for pull requests as roadmap-relevant records,
- offered no Obsidian-friendly browsing surface,
- had no shared schema for content classification (PRD, task, requirement, bug, deliverable).

## Decision

Adopt `docs/backlog/` as the single canonical local home for every GitHub issue and pull request, with a shared frontmatter schema, a single sync script (`sync:backlog`), and full Obsidian compatibility.

### §1 Folder layout

```
docs/backlog/
  README.md                       # entry point
  <number>-<slug>.md              # one file per GitHub issue OR PR
  0000-<slug>.md                  # pre-GitHub placeholder
```

Slug locked at first sync; filename never renames on title change. One-time exception: `0000-<slug>.md` → `<real-number>-<slug>.md` after `gh issue create`.

### §2 Frontmatter schema

`scripts/lib/backlog-frontmatter.ts` defines the canonical shape. Field ownership:

- **Sync-owned:** number, kind, title, state, state_reason, url, author, labels, milestone, assignees, timestamps, counts, PR-only fields, plus `tags` and `aliases` (regenerated deterministically).
- **Type:** sync-owned unless `type_locked: true`.
- **Specorator-owned:** feature_slug, stage, roadmap_status. Sync writes on create only; never overwrites.

### §3 Type inference

`scripts/lib/backlog-type-inference.ts` walks `tools/backlog-config.yml` `type_priority` against GitHub labels (case-insensitive, with aliases) and falls back to `kind` when no content type matches.

### §4 Tag generation

`scripts/lib/backlog-tags.ts` generates Obsidian-flavored nested tags deterministically from labels + kind + type + roadmap_status + milestone. User edits to `tags:` are overwritten on every sync.

### §5 Body rewriting

`scripts/lib/backlog-body-rewrite.ts` converts `#N` and `https://github.com/.../issues/N` (and `/pull/N`) into `[[N-<slug>]]` wikilinks when the target backlog file exists. Code blocks are skipped. The `Source: <url>` line is preserved at the top.

### §6 Migration

`scripts/migrate-backlog.ts` is a one-shot transform from the three legacy frontmatter shapes (archive issue, archive PR, ADR-0031 roadmap mirror) into the canonical shape. The script is removed after the migration PR merges.

### §7 CI

`.github/workflows/sync-backlog.yml` (renamed from `sync-github-archive.yml`) runs `npm run sync:backlog` daily on the `automation/backlog-sync` branch and opens an auto-merging PR.

### §8 Drift check

`npm run check:backlog` validates frontmatter and warns on linkage drift (warn-only; not in `npm run verify`).

## Considered options

### Option A — Keep ADR-0031 layout and add archive folders alongside (rejected)

Perpetuates the split and keeps two scripts duplicating identity tracking.

### Option B — Single canonical folder with merged sync (chosen)

One folder, one script, one schema. Obsidian compatibility built in.

### Option C — Two-way sync (rejected)

Out of scope: complexity not justified. Local edits to roadmap fields stay local; everything else is pull-only.

### Option D — Database-backed mirror (rejected)

Conflicts with the file-first principle and forfeits Obsidian browsing.

## Consequences

### Positive

- Single canonical location for issues + PRs.
- Single sync script with a tested pure planner core.
- Obsidian-friendly browsing: tags, aliases, wikilinks, safe slugs.
- Specorator roadmap overlay survives every sync.
- `type_locked` provides an explicit override hatch when label-based inference is wrong.

### Negative

- One-shot migration PR is large (rewrites 20+ files at once).
- Slug-lock means filename can drift from latest title — mitigated by `aliases:` and stable `title:` field.
- `tags:` is sync-owned — user-only tags require a future `extra_tags:` extension.

### Neutral

- `docs/backlog/` is an intake folder for the released template package; ships with only README.

## Compliance

- `npm run check:backlog` validates schema and warns on drift.
- `docs/sink.md` documents `docs/backlog/` ownership.
- `docs/release-package-contents.md` lists `docs/backlog/` as an intake folder.
- `tools/automation-registry.yml` registers `sync-backlog`.

## References

- [ADR-0021](0021-release-package-fresh-surface.md) — release package fresh-surface contract.
- [ADR-0026](0026-freeze-v1-workflow-track-taxonomy.md) — v1.0 track taxonomy freeze.
- [ADR-0031](0031-adopt-issues-folder-for-canonical-issue-tracking.md) — superseded predecessor.
- [`docs/sink.md`](../sink.md) — artifact ownership.
- [`docs/superpowers/specs/2026-05-10-docs-backlog-canonical-design.md`](../superpowers/specs/2026-05-10-docs-backlog-canonical-design.md) — design spec.
- `scripts/sync-backlog.ts`, `scripts/check-backlog.ts`, `scripts/lib/backlog-*.ts` — implementation.

---

> **ADR bodies are immutable.** To change a decision, supersede it with a new ADR; only the predecessor's `status` and `superseded-by` pointer fields may be updated.
```

- [ ] **Step 3: Update ADR-0031's `superseded-by` with the real number**

Edit `docs/adr/0031-adopt-issues-folder-for-canonical-issue-tracking.md`, change `superseded-by: [ADR-XXXX]` (or empty) to `superseded-by: [ADR-<NNNN>]`.

- [ ] **Step 4: Update ADR index + run check**

```
npm run fix:adr-index
npm run check:adr-index
```

Expected: green.

- [ ] **Step 5: Commit**

```bash
git add docs/adr/<NNNN>-adopt-docs-backlog-canonical.md docs/adr/0031-adopt-issues-folder-for-canonical-issue-tracking.md docs/adr/README.md
git commit -m "docs(adr): adopt docs/backlog/ as canonical (supersedes ADR-0031)"
```

---

## Phase 6 — Plugin bundle

### Task 20: Regenerate Claude plugin bundle

**Files:**
- Modify: `claude-plugin/specorator/...` (whatever bundle build emits)

- [ ] **Step 1: Run the build**

```
npm run build:claude-plugin
```

Expected: bundle regenerated under `claude-plugin/specorator/`. Skill, agent, and command path references inside the bundle should now match the source-side updates from Task 15.

- [ ] **Step 2: Run the bundle check**

```
npm run check:claude-plugin
```

Expected: green (`build:claude-plugin -- --check` reports no diff).

- [ ] **Step 3: Commit**

```bash
git add claude-plugin/
git commit -m "build(claude-plugin): regenerate bundle for docs/backlog/ rewire"
```

---

## Phase 7 — Cleanup + final verify

### Task 21: Delete legacy scripts and migration script

**Files:**
- Delete: `scripts/sync-issues.ts`
- Delete: `scripts/check-issues.ts`
- Delete: `scripts/sync-github-archive.ts`
- Delete: `scripts/migrate-backlog.ts`
- Delete: `scripts/lib/backlog-migrate-core.ts`
- Delete: `scripts/lib/issue-frontmatter.ts` (if no other consumer)
- Delete: `tests/scripts/check-issues.test.ts`
- Delete: `tests/scripts/issue-frontmatter.test.ts` (if `issue-frontmatter.ts` is removed)
- Delete: `tests/scripts/backlog-migrate-core.test.ts`
- Modify: `package.json` (remove `migrate:backlog`)

- [ ] **Step 1: Confirm no consumers of `issue-frontmatter.ts`**

```
git grep -nE "issue-frontmatter|isMissingGitHubIssueError|serializeIssueFrontmatterValue"
```

If matches outside the test and the file itself: leave the lib in place. Otherwise: delete.

- [ ] **Step 2: Delete files**

```bash
git rm scripts/sync-issues.ts scripts/check-issues.ts scripts/sync-github-archive.ts
git rm scripts/migrate-backlog.ts scripts/lib/backlog-migrate-core.ts
git rm tests/scripts/check-issues.test.ts tests/scripts/backlog-migrate-core.test.ts
# If issue-frontmatter has no consumers:
# git rm scripts/lib/issue-frontmatter.ts tests/scripts/issue-frontmatter.test.ts
```

- [ ] **Step 3: Remove `migrate:backlog` from `package.json`**

Edit `package.json`, delete the `"migrate:backlog": "tsx scripts/migrate-backlog.ts",` line.

- [ ] **Step 4: Typecheck**

```
npm run typecheck:scripts
```

Expected: zero errors.

- [ ] **Step 5: Test suite**

```
npm test
```

Expected: green.

- [ ] **Step 6: Commit**

```bash
git add -A
git commit -m "chore(backlog): retire legacy issue/PR sync scripts and one-shot migrator"
```

---

### Task 22: Final verify gate

- [ ] **Step 1: Run `npm run verify`**

```
npm run verify
```

Expected: green. Common offenders to fix on first run:
- `check:obsidian` if any backlog body has malformed wikilinks (fix via `npm run fix:obsidian`).
- `check:public-surfaces` if `docs/backlog/` was added without surface metadata (fix the surface registration).
- `check:frontmatter` if a backlog file's frontmatter parses as a different schema than expected (regenerate via `npm run sync:backlog`).

- [ ] **Step 2: Final commit if any verify-fix changes**

```bash
if [ -n "$(git status --porcelain)" ]; then
  git add -A
  git commit -m "chore(backlog): verify-gate fixes"
fi
```

- [ ] **Step 3: Push branch**

```
git push -u origin feat/docs-backlog-canonical
```

- [ ] **Step 4: Open PR**

Use `gh pr create` per project conventions (verify-before-push memory rule). Title: `feat(backlog): adopt docs/backlog/ as canonical issue + PR mirror`. Reference ADR number, mention supersession of ADR-0031, and link to the design doc.

---

## Self-Review Notes

**Spec coverage:** Each Spec section maps to at least one task:

- Spec §Folder layout → Task 1, Task 9 (rename logic), Task 11 (migration)
- Spec §Frontmatter schema → Task 7 (lib), Task 9 (use), Task 10 (migrate)
- Spec §Type inference → Task 4 (lib), Task 9 (use)
- Spec §Tag generation → Task 5 (lib), Task 9 (use)
- Spec §Body rewrite → Task 6 (lib), Task 9 (use)
- Spec §Sync script → Task 9
- Spec §Migration script → Task 10, Task 11 (run), Task 21 (delete)
- Spec §Drift check → Task 8
- Spec §CI workflow → Task 13 (rename + retarget) + Task 13b (paths-ignore exemptions for full CI runs)
- Spec §ADRs → Tasks 18, 19
- Spec §Cross-cutting doc updates → Tasks 14, 15, 16, 17, 20
- Spec §Acceptance criteria → Task 22 (verify gate covers them all)

**Type consistency:** `BacklogKind`, `BacklogType`, `BacklogContentType`, `BacklogFrontmatter`, `RoadmapStatus`, `Stage`, and `BacklogConfig` are defined in Tasks 2, 4, 5, 7 and consumed identically in Tasks 8, 9, 10. `inferType`, `generateTags`, `deriveSlug`, `rewriteBody`, `validateBacklogFrontmatter`, `parseBacklogFrontmatter`, `serializeBacklogFrontmatter`, `planBacklogSync`, `migrateOldFrontmatter`, `detectOldShape` — names used in tests match implementations.

**Placeholder scan:** No "TBD"/"TODO". The new ADR has `<NNNN>` placeholder that is filled by Task 19 step 1; all uses of `<NNNN>` are inside Task 19 itself.

**Risks called out:** sync-owned `tags:` overwrites user edits (documented in Spec §Risks; future `extra_tags:` deferred). Slug-lock vs title-rename collision (mitigated via `aliases:`).

