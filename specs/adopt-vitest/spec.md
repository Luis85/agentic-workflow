---
id: SPECDOC-VITEST-001
title: Adopt Vitest as the script test framework — Specification
stage: specification
feature: adopt-vitest
status: complete
owner: architect
inputs:
  - PRD-VITEST-001
  - DESIGN-VITEST-001
  - IDEA-VITEST-001
created: 2026-05-06
updated: 2026-05-06
---

# Specification — Adopt Vitest as the script test framework

Implementation-ready contracts for the Vitest migration. Two independent teams should produce indistinguishable behaviour from this document. All path references are repository-relative.

## Open clarifications surfaced during specify

None. The three CLAR-VITEST-001..003 questions are resolved by D1/D2/D3 in `design.md`. If the dev agent encounters a behaviour gap during implementation (e.g. Vitest path-resolution differs from `tsx` for `.js` re-exports of `.ts` sources, or `assert.throws(/regex/)` semantics under worker isolation), it MUST escalate via a new `CLAR-VITEST-NNN` entry in `workflow-state.md` before changing test semantics.

## Scope

Covered:

- The `scripts/test-scripts.ts` wrapper CLI contract (argv parsing, vitest binary resolution, spawn options, exit-code mapping, signal forwarding).
- The new `vitest.config.ts` schema.
- The mechanical per-test-file import transform.
- `package.json` script + dependency edits.
- `tsconfig.scripts.json` impact (no changes expected; explicitly documented).
- `scripts/lib/tasks.ts` and `scripts/lib/runner.ts` impact (no changes expected; explicitly documented).
- `tools/automation-registry.yml` impact.
- Generated and human-authored documentation updates.
- Edge cases and test scenarios covering REQ-VITEST-001..010.

Not covered (explicit non-goals — see PRD §Non-goals and design §Non-goals):

- Coverage tooling, watch automation, browser/DOM environments.
- Migrating `node:assert/strict` → Vitest `expect`.
- Reorganising the `tests/scripts/` tree or renaming `*.test.ts` → `*.spec.ts`.
- Removing the `scripts/test-scripts.ts` wrapper.
- Touching unrelated registry entries, scripts, or quality gates.

---

## Interfaces

### SPEC-VITEST-001 — `scripts/test-scripts.ts` CLI wrapper

- **Kind:** CLI command, executed via `tsx scripts/test-scripts.ts [args...]`.
- **Signature:**
  ```
  tsx scripts/test-scripts.ts [...vitest-args]

  Inputs:  process.argv.slice(2) — forwarded verbatim to Vitest.
  Outputs: stdio inherited from the spawned Vitest process.
  Exit:    0 on suite pass; non-zero on suite failure, spawn error, or signal termination.
  ```
- **Behaviour:**
  1. Read `process.argv.slice(2)` as `forwardedArgs: string[]`.
  2. Resolve the Vitest binary path (see SPEC-VITEST-002).
  3. Build the spawn argv: `args = ["run", ...forwardedArgs]`. The leading literal `"run"` is mandatory — it forces non-watch mode regardless of caller environment, matches D8, and is independent of any Vitest config default.
  4. Spawn synchronously: `spawnSync(vitestBin, args, { stdio: "inherit", windowsHide: true })`.
  5. Map the spawn outcome to a process exit code (see SPEC-VITEST-004).
  6. Do **not** perform any file discovery, glob walk, or empty-suite guard. Discovery is owned exclusively by `vitest.config.ts` (D8). The wrapper MUST NOT import `walkFiles` or `relativeToRoot` from `./lib/repo.js`.
  7. The wrapper MUST NOT mutate `process.env`, install signal handlers, change `process.cwd()`, write to stdout/stderr before spawn, or pre-validate forwarded args. Vitest is the sole interpreter of CLI args.
- **Pre-conditions:**
  - `node_modules/.bin/vitest` (POSIX) or `node_modules/.bin/vitest.cmd` (Windows) exists in the repo's `node_modules`.
  - `vitest.config.ts` exists at repo root.
  - The CWD when invoked is the repo root (npm scripts guarantee this).
- **Post-conditions:**
  - The wrapper process exit code equals Vitest's exit code, or `1` for spawn-error/signal cases (see SPEC-VITEST-004).
  - Vitest's stdout/stderr have been streamed live to the parent's stdio (no buffering).
- **Side effects:**
  - Spawns one child process (`vitest`).
  - No file writes, no network calls, no environment mutation in the wrapper itself; Vitest's child may write files only if a forwarded arg requests it (out of scope).
- **Errors:** see SPEC-VITEST-004 (Exit-code mapping).
- **Behaviour by invocation form (REQ-VITEST-003, REQ-VITEST-004):**

  | Caller form | `forwardedArgs` | `args` passed to vitest | Vitest interpretation | Wrapper exit |
  |---|---|---|---|---|
  | `npm run test` | `[]` (npm `test` aliases to `npm run test:scripts --`, which forwards no args) | `["run"]` | Run all files matched by `test.include`. | suite status |
  | `npm run test:scripts` | `[]` | `["run"]` | Run all files matched by `test.include`. | suite status |
  | `npm run test:scripts -- tests/scripts/runner.test.ts` | `["tests/scripts/runner.test.ts"]` | `["run", "tests/scripts/runner.test.ts"]` | Run only that file. | suite status (only that file's tests count) |
  | `npm run test:scripts -- tests/scripts/runner.test.ts tests/scripts/diagnostics.test.ts` | two paths | `["run", <path1>, <path2>]` | Run only those two files. | suite status |
  | `npm run test:scripts -- -t "annotations"` | `["-t", "annotations"]` | `["run", "-t", "annotations"]` | Filter test names by substring/regex. | suite status |
  | `npm run test:scripts -- --run` | `["--run"]` | `["run", "--run"]` | Vitest accepts `--run` after `run`; redundant but not an error. | suite status |
  | `npm run test:scripts -- --reporter=verbose` | `["--reporter=verbose"]` | `["run", "--reporter=verbose"]` | Verbose reporter for this invocation only. | suite status |
  | `npm run test:scripts -- --bogus-flag` | `["--bogus-flag"]` | `["run", "--bogus-flag"]` | Vitest emits its own usage error and exits non-zero. | non-zero (Vitest's status) |

- **Satisfies:** REQ-VITEST-003, REQ-VITEST-004.

### SPEC-VITEST-002 — Vitest binary resolution

- **Kind:** internal helper inside `scripts/test-scripts.ts` (not exported).
- **Signature:**
  ```
  resolveVitestBin(): string
  ```
- **Behaviour:**
  - Compute the repo root as the parent of the directory containing the running script (the existing `repo.ts` constant `rootDir` may be used, OR `path.resolve(import.meta.dirname, "..")`; either is acceptable, but the resolution MUST be deterministic and not depend on `process.cwd()`).
  - On `process.platform === "win32"`: return `<root>/node_modules/.bin/vitest.cmd`.
  - On all other platforms: return `<root>/node_modules/.bin/vitest`.
  - Do **not** check existence — the spawn step surfaces missing-binary errors via `result.error` (ENOENT), which SPEC-VITEST-004 maps to exit 1.
- **Rationale:** Mirrors the `commandInvocation` pattern in `scripts/lib/runner.ts` (see lines 191–199 of `scripts/lib/runner.ts`) for `npm` on Windows. Avoids requiring a global Vitest install (D9). The wrapper does NOT call `runner.ts:commandInvocation` — it stays self-contained per RISK-VITEST-005 mitigation.
- **Satisfies:** REQ-VITEST-003, REQ-VITEST-004; D9.

### SPEC-VITEST-003 — Spawn options (`SpawnSyncOptions`)

- **Kind:** internal contract.
- **Required fields:**
  | Option | Value | Rationale |
  |---|---|---|
  | `stdio` | `"inherit"` | Vitest's reporter must reach the user's terminal verbatim; no buffering. |
  | `windowsHide` | `true` | Matches the existing wrapper and the runner pattern. Suppresses console pop-ups on Windows. |
  | `cwd` | (omitted — inherits parent CWD) | npm sets CWD to repo root before invoking the script. |
  | `env` | (omitted — inherits parent env) | Forwards `NO_COLOR`, `FORCE_COLOR`, `CI`, `GITHUB_ACTIONS`, etc. |
  | `shell` | (omitted — must be `false`) | Avoids shell interpretation of forwarded args. On Windows, the explicit `.cmd` extension makes shell unnecessary; `spawnSync` invokes `.cmd` files directly. |
  | `encoding` | (omitted) | stdio is inherited; no string capture needed. |
  | `timeout` | (omitted) | Vitest's own `--testTimeout` governs. |
- **Forbidden:** `detached: true`, custom `signal` controller, post-spawn writes to `child.stdin`.
- **Satisfies:** REQ-VITEST-003, REQ-VITEST-004.

### SPEC-VITEST-004 — Exit-code mapping and signal handling

- **Kind:** internal contract — applies to the wrapper after `spawnSync` returns.
- **Behaviour:**
  Process the `result: SpawnSyncReturns<Buffer>` in this exact order; the first matching branch wins:

  1. **`result.error` is set** (e.g. `ENOENT` because Vitest binary is missing, or an unspawnable command):
     - Print `result.error.message` to `console.error`.
     - Call `process.exit(1)`.
  2. **`result.signal` is a non-null string** (child terminated by signal — typically `"SIGINT"` from Ctrl-C, or `"SIGTERM"`):
     - Print `` `test:scripts terminated by signal ${result.signal}` `` to `console.error`.
     - Call `process.exit(1)`.
  3. **Otherwise:** Call `process.exit(result.status ?? 1)`.
     - Vitest exit codes the wrapper MUST forward unmodified:
       - `0` — all tests passed.
       - `1` — at least one test failed (Vitest's standard failure code).
       - any other non-zero value — Vitest internal error, unhandled rejection, or invalid CLI flag (Vitest may exit with `2` or higher; the wrapper does NOT remap).
     - If `result.status` is `null` AND neither `error` nor `signal` triggered above (theoretical: a process that exits without status), exit `1`.
- **Signal forwarding:** The wrapper itself does NOT install handlers for SIGINT/SIGTERM. Because `stdio: "inherit"` is used, the controlling terminal sends the signal to the entire process group; Vitest receives it, terminates, and `spawnSync` returns with `result.signal` set. The wrapper then exits 1 per branch (2). This matches existing pre-migration behaviour.
- **Differential note (Vitest exit codes):** Vitest exits `1` on test failure regardless of failure count. Vitest may exit with values >1 on internal errors (config load failure, unhandled top-level rejection, snapshot directory write failure); the wrapper preserves these unchanged so CI `result.status` reflects Vitest's true outcome. See EC-008.
- **Satisfies:** REQ-VITEST-003, REQ-VITEST-004; covers EC-006 (Ctrl-C), EC-007 (binary missing), EC-008 (internal-error exit codes).

### SPEC-VITEST-005 — `vitest.config.ts` schema

- **Kind:** Vitest configuration file at repo root (`vitest.config.ts`).
- **Signature:** ESM TypeScript module exporting a `defineConfig({ test: UserConfig["test"] })` object.
- **Required fields:**
  | Path | Value | Type | Rationale (REQ link) |
  |---|---|---|---|
  | `test.include` | `["tests/scripts/**/*.test.ts"]` | `string[]` | REQ-VITEST-002: discover the migrated suite. Matches pre-migration `walkFiles` predicate (`endsWith(".test.ts")` under `tests/scripts/`). |
  | `test.environment` | `"node"` | `"node" \| "jsdom" \| "happy-dom" \| "edge-runtime"` | REQ-VITEST-002: scripts under test target Node, never browser. |
  | `test.globals` | `false` | `boolean` | REQ-VITEST-002, D3, REQ-VITEST-009: tests must use explicit named imports; no global injection. |
  | `test.isolate` | `true` (Vitest default — may be omitted, but state explicitly for clarity) | `boolean` | D5; mitigates RISK-VITEST-001 (per-file env isolation for `runner.test.ts`). |
- **Forbidden fields (explicitly NOT set):**
  - `test.reporters` / `test.reporter` — D4 / D4a: keep Vitest default reporter; no CI-specific override in v1.
  - `test.coverage` — out of scope per PRD NG1.
  - `test.watch` — runtime decision, not config; the wrapper always passes `run` to force non-watch.
  - `test.setupFiles` — no setup file is required by the migrated suite.
  - `test.testTimeout` / `test.hookTimeout` — Vitest defaults are sufficient; no test in the audited suite exceeds 5 s.
  - `test.poolOptions` — Vitest defaults (`pool: "forks"` on Node ≥20.6 or `"threads"`); D5 leaves this implicit. Override only if RISK-VITEST-007 materialises.
  - `test.concurrent` — D6: must remain off (default) so per-file sequential execution preserves the `try/finally` discipline in `runner.test.ts`.
  - `test.alias` / `resolve.alias` — not needed; Vitest's built-in NodeNext resolution handles `.js` import specifiers that map to `.ts` sources (RISK-VITEST-004).
- **Discovery:** Vitest discovers this file by name from CWD (repo root). No additional `vitest --config` flag is required.
- **Satisfies:** REQ-VITEST-002, REQ-VITEST-009; D3, D5, D6, D7.

### SPEC-VITEST-006 — Per-test-file import transform

- **Kind:** mechanical edit applied to every file matching `tests/scripts/**/*.test.ts` (28 files at HEAD).
- **Transform rule:**
  ```diff
  - import test from "node:test";
  + import { test } from "vitest";
  ```
  The `node:assert/strict` import line is left **untouched** (D2).
- **Forbidden post-migration (acceptance check via `rg`/`grep`):**
  - `import test from "node:test"` — MUST NOT appear anywhere under `tests/scripts/`.
  - `from "node:test"` — MUST NOT appear anywhere under `tests/scripts/`.
  - `from 'node:test'` (single quotes) — MUST NOT appear anywhere under `tests/scripts/`.
  - Verification: `rg "from \"node:test\"" tests/scripts` returns no matches; `rg "from 'node:test'" tests/scripts` returns no matches.
- **Required post-migration (every file):**
  - Exactly one of:
    - `import { test } from "vitest";` (sufficient for every file in the audited suite — every file uses only the `test` symbol from `node:test`).
    - `import { test, beforeEach, afterEach, beforeAll, afterAll, describe, vi } from "vitest";` — only if the file uses additional Vitest hooks. **Audit at HEAD: zero files use `before`/`after` hooks or `describe` (the suite is flat). Therefore the dev agent MUST start every file with the minimal `{ test }` form.** Adding hooks during migration is forbidden — that would constitute a test-content rewrite (out of scope per PRD NG3).
- **Allowed unchanged (every file may keep):**
  - `import assert from "node:assert/strict";`
  - Any `node:fs`, `node:os`, `node:path`, `node:child_process`, `node:url`, `node:crypto`, etc.
  - Any project import (`../../scripts/lib/*.js`).
- **Acceptance (REQ-VITEST-005):**
  - File count under `tests/scripts/**/*.test.ts` post-migration ≥ 28.
  - Test-case count reported by `vitest run` ≥ 291.
  - `rg "from \"node:test\"" tests/scripts | wc -l` → `0`.
  - `rg "from \"vitest\"" tests/scripts | wc -l` ≥ `28` (one per file).
- **Out-of-bounds edits forbidden:** No assertion changes (`assert.equal` stays `assert.equal`, not `expect(...).toBe(...)`). No test renames. No file moves. No new `describe` blocks. No `.only` / `.skip` flips relative to HEAD.
- **Satisfies:** REQ-VITEST-005, REQ-VITEST-009; D2; mitigates RISK-VITEST-006.

### SPEC-VITEST-007 — `package.json` changes

- **Kind:** declarative file edit.
- **Before / after — `scripts.test`:**
  ```diff
  - "test": "npm run test:scripts --",
  + "test": "npm run test:scripts --",
  ```
  **No change.** The alias is preserved verbatim (REQ-VITEST-003 acceptance). The trailing `--` ensures any args passed to `npm test` reach the wrapper.
- **Before / after — `scripts.test:scripts`:**
  ```diff
  - "test:scripts": "tsx scripts/test-scripts.ts",
  + "test:scripts": "tsx scripts/test-scripts.ts",
  ```
  **No change.** REQ-VITEST-004 acceptance requires `test:scripts` to keep invoking the wrapper. The wrapper's body changes per SPEC-VITEST-001..004, but the npm script line does not.
- **Before / after — `devDependencies`:**
  ```diff
    "devDependencies": {
      "@types/node": "^25.5.0",
  +   "vitest": "^<latest-stable>",
      "typedoc": "^0.28.19",
      ...
    }
  ```
  - The dev agent pins to the latest stable Vitest minor compatible with Node ≥20.6 (NFR-VITEST-003). The exact version string is selected at install time and locked in `npm-shrinkwrap.json` (REQ-VITEST-001).
  - Insertion order: alphabetical within `devDependencies` (Specorator's `package.json` keeps alphabetical ordering — after `@types/node`, before `typedoc`).
- **Before / after — `npm-shrinkwrap.json`:**
  - Re-generated by `npm install` after the `devDependencies` edit. Committed in the same PR.
- **Forbidden edits:**
  - Removing or renaming any other script.
  - Adding any other devDependency.
  - Changing `engines.node` (must remain `>=20.6`, NFR-VITEST-003).
  - Changing `bin`, `files`, `publishConfig`, `dependencies.tsx`.
- **Satisfies:** REQ-VITEST-001, REQ-VITEST-003, REQ-VITEST-004.

### SPEC-VITEST-008 — `tsconfig.scripts.json` (no change expected)

- **Kind:** TypeScript project config at repo root.
- **Pre-migration (current HEAD):**
  ```json
  {
    "compilerOptions": {
      "allowJs": false,
      "module": "NodeNext",
      "moduleResolution": "NodeNext",
      "target": "ES2022",
      "strict": true,
      "noEmit": true,
      "skipLibCheck": true
    },
    "include": ["scripts/**/*.ts", "tests/scripts/**/*.test.ts"]
  }
  ```
- **Post-migration:** **identical.** No change to `compilerOptions`, `include`, or `exclude`.
- **Why no change is needed:**
  - D3 keeps Vitest globals OFF, so `compilerOptions.types` does NOT need a `"vitest/globals"` entry.
  - `import { test } from "vitest"` resolves through NodeNext via `node_modules/vitest/package.json` exports → bundled `.d.ts`. No additional `types` entry required (the import is explicit).
  - `tsx` is no longer the test runtime, but it is still the runtime for the wrapper (`scripts/test-scripts.ts` is invoked via `tsx`); no `tsx` removal needed.
  - `vitest.config.ts` is at repo root and matches `scripts/**/*.ts` → does NOT match the existing `include`. The dev agent MUST verify the typecheck still covers `vitest.config.ts` separately. **Recommended approach:** add `"vitest.config.ts"` to `include` ONLY IF `npm run typecheck:scripts` would otherwise fail to typecheck the new file. **Decision deferred to dev:** the typecheck behaviour at HEAD is `tsc --project tsconfig.scripts.json --noEmit`; if Vitest's own bundled types resolve via the project's own tsc against `vitest.config.ts`, no include change is needed. If `npm run typecheck:scripts` fails on the migrated branch, append `"vitest.config.ts"` to the `include` array — this is the only sanctioned tsconfig edit.
- **Forbidden edits:**
  - Adding `"vitest/globals"` to `compilerOptions.types` (D3).
  - Removing `tests/scripts/**/*.test.ts` from `include`.
  - Adding `"types": ["vitest"]` (Vitest types come through the `vitest` package's own exports map).
- **Satisfies:** REQ-VITEST-009; D3.

### SPEC-VITEST-009 — `scripts/lib/tasks.ts` (no change expected)

- **Kind:** TypeScript module exporting verify-gate task lists.
- **Required invariants post-migration (REQ-VITEST-006 acceptance):**
  - The `checkTasks` array contains an entry exactly matching:
    ```ts
    {
      name: "test:scripts",
      label: "Script unit tests",
      command: ["npm", "run", "test:scripts"],
    }
    ```
    Its position in the array is unchanged (immediately after `typecheck:scripts`).
  - The `fastCheckTasks` filter list still contains `"test:scripts"`.
  - No other entry is added, removed, or reordered.
- **Forbidden edits:**
  - Replacing the `command` value with `["npx", "vitest", "run"]` or any direct Vitest invocation. The runner must continue to dispatch through the npm script (D1).
  - Changing `label` (Specorator's automation registry asserts label-via-task-name correspondence indirectly through `check:workflow-docs`).
  - Removing `test:scripts` from `fastCheckTasks`.
- **Satisfies:** REQ-VITEST-006; D1.

### SPEC-VITEST-010 — `scripts/lib/runner.ts` (no change expected)

- **Kind:** TypeScript module exporting `runNodeTasks` / `runNodeTasksJson`.
- **Required invariants post-migration:**
  - File is byte-identical to HEAD (no edits in this PR).
  - `commandInvocation` continues to handle `npm` on Windows by mapping to `npm.cmd`.
- **Why no change:** The runner sees `test:scripts` as a generic npm-backed task. It never invokes `vitest` directly. The wrapper owns the Vitest-specific binary resolution (SPEC-VITEST-002) so the runner stays uncoupled (D9, RISK-VITEST-005).
- **Satisfies:** REQ-VITEST-006.

### SPEC-VITEST-011 — `tools/automation-registry.yml` updates

- **Kind:** YAML data file. Two entries are touched.
- **Entry `script:test`:**
  ```diff
    - id: script:test
      kind: check
      command: npm run test
      path: scripts/test-scripts.ts
  -   purpose: Standard npm test idiom alias delegating to test:scripts.
  +   purpose: Standard npm test idiom alias delegating to test:scripts (Vitest-backed).
      read_only: true
      safe_to_run_locally: true
      emits_json: false
      used_by: [human, agent, ci]
      rerun_command: npm run test
  ```
  - **Unchanged fields:** `id`, `kind`, `command`, `path`, `read_only`, `safe_to_run_locally`, `emits_json`, `used_by`, `rerun_command`.
  - **Changed fields:** `purpose` only (cosmetic — adds the `(Vitest-backed)` qualifier so the registry text remains truthful per REQ-VITEST-007 / REQ-VITEST-008).
- **Entry `script:test-scripts`:**
  ```diff
    - id: script:test-scripts
      kind: check
      command: npm run test:scripts
      path: scripts/test-scripts.ts
  -   purpose: Run repository script unit tests.
  +   purpose: Run repository script unit tests via Vitest (file-path or -t name filter forwarded).
      read_only: true
      safe_to_run_locally: true
      emits_json: false
      used_by: [human, agent, ci]
      rerun_command: npm run test:scripts
  ```
  - **Unchanged fields:** `id`, `kind`, `command`, `path`, `read_only`, `safe_to_run_locally`, `emits_json`, `used_by`, `rerun_command`.
  - **Changed fields:** `purpose` only.
- **All other registry entries:** unchanged. `npm run check:automation-registry` MUST continue to exit 0 with no diff after these edits (REQ-VITEST-007 acceptance).
- **Forbidden edits:**
  - Changing `path` from `scripts/test-scripts.ts` (D1, RISK-VITEST-008).
  - Toggling `emits_json` to `true` — Vitest output is still inherited stdio, not structured JSON.
  - Adding any new entry (e.g. a separate `script:vitest` entry).
- **Satisfies:** REQ-VITEST-007.

### SPEC-VITEST-012 — Generated TypeDoc page (`docs/scripts/test-scripts/README.md`)

- **Kind:** Auto-generated Markdown via `npm run fix:script-docs` (which runs `npm run docs:scripts` → `typedoc --options typedoc.json`).
- **Source-of-truth change:** the JSDoc block at the top of `scripts/test-scripts.ts` MUST describe the new Vitest-forwarder behaviour. The dev agent updates the JSDoc, then runs `npm run fix:script-docs`, then commits the regenerated page.
- **Required JSDoc content (in `scripts/test-scripts.ts`):**
  - Module summary: "Forward CLI args to the local Vitest binary; preserve npm script contract for `npm run test` / `npm run test:scripts`."
  - Describe accepted arg forms: full suite, file-path filter, `-t <name>` filter.
  - State that exit code mirrors Vitest, with `1` on spawn error or signal termination.
- **Regeneration command:** `npm run fix:script-docs`
- **Expected diff shape:** the rendered `docs/scripts/test-scripts/README.md` body changes to reflect the new JSDoc summary and signature; frontmatter (`title`, `folder`, `description`, `entry_point: true`) is preserved by typedoc-plugin-markdown.
- **Verification:** `npm run check:script-docs` exits 0 on the migrated branch (it is part of `checkTasks`). RISK-VITEST-008 is mitigated by re-running `fix:script-docs` after the JSDoc edit.
- **Satisfies:** REQ-VITEST-008.

### SPEC-VITEST-013 — Human-authored documentation updates

Each doc receives a small textual edit; section anchors named below.

- **`docs/verify-gate.md`** — section "This template repo" (currently lines 33–42 at HEAD):
  - Append a sentence to the paragraph that describes what `npm run verify` does: "Script tests run via Vitest (`vitest run`); contributors can scope a single file with `npm run test:scripts -- tests/scripts/<file>.test.ts` or filter by name with `-- -t \"<substring>\"`."
  - No table edit; no removal of existing content.
- **`docs/pr-ci-gate.md`** — wherever `npm run test:scripts` is mentioned (search for the literal `test:scripts`):
  - Add a one-line note: "Backed by Vitest as of <PR>; same exit-code contract."
  - Add an example for filter-syntax mirroring `verify-gate.md` above.
- **`scripts/README.md`** — the line/row describing `scripts/test-scripts.ts`:
  - Replace any "wraps `node --test`" wording with "thin forwarder to Vitest's CLI".
  - List the three contributor commands (full / single-file / name-filter).
- **`docs/scripts/README.md`** — index page; no semantic change required, but if it references `node --test` for `test-scripts`, update to "Vitest". Otherwise leave untouched.
- **`tests/scripts/README.md`** (if present at HEAD — the dev agent verifies):
  - Update the import-pattern example from `import test from "node:test"` to `import { test } from "vitest"`.
  - Add the three contributor commands.
- **Contributor commands canonicalised in every doc above:**
  ```bash
  # Full suite (verify-gate equivalent):
  npm run test:scripts

  # Single file:
  npm run test:scripts -- tests/scripts/<file>.test.ts

  # Filter by test-name substring or regex:
  npm run test:scripts -- -t "<pattern>"
  ```
- **Forbidden:**
  - Documenting watch mode, coverage, or browser environment.
  - Removing references to `npm run verify` or `npm run check:fast`.
- **Satisfies:** REQ-VITEST-008.

---

## Data structures

### CLI arg parsing — typed shape (informational)

The wrapper does NOT parse args itself; it forwards them. For typing inside the wrapper:

```ts
type WrapperArgs = string[]; // process.argv.slice(2), opaque to wrapper
type SpawnArgs = ["run", ...string[]]; // first element MUST be the literal "run"
```

No further interface is needed. Argument validation is delegated to Vitest.

### `vitest.config.ts` — `UserConfig["test"]` slice used

```ts
import type { UserConfig } from "vitest/config";

type SpecoratorVitestConfig = {
  test: Pick<NonNullable<UserConfig["test"]>,
    "include" | "environment" | "globals" | "isolate"
  >;
};

// concrete shape:
const config: SpecoratorVitestConfig = {
  test: {
    include: ["tests/scripts/**/*.test.ts"],
    environment: "node",
    globals: false,
    isolate: true,
  },
};
```

No other `UserConfig` keys are touched (no `resolve`, no `define`, no `plugins`, no top-level `mode`).

### Test-file import contract (per file)

```ts
// REQUIRED — exactly one occurrence per *.test.ts file:
import { test } from "vitest";

// ALLOWED — unchanged from pre-migration:
import assert from "node:assert/strict";

// FORBIDDEN — must not appear in any *.test.ts file post-migration:
// import test from "node:test";
// import { test } from "node:test";
```

---

## State transitions

### Wrapper child-process lifecycle (SPEC-VITEST-001..004)

```mermaid
stateDiagram-v2
  [*] --> Resolving: tsx scripts/test-scripts.ts [args]
  Resolving --> Spawning: vitest binary path resolved
  Spawning --> Running: spawnSync inherits stdio
  Running --> ExitStatus: child exits with status code
  Running --> SignalTerm: child terminated by signal
  Running --> SpawnError: spawn returned result.error

  ExitStatus --> [*]: process.exit(result.status ?? 1)
  SignalTerm --> [*]: console.error + process.exit(1)
  SpawnError --> [*]: console.error + process.exit(1)
```

**State invariants:**

- `Resolving` → `Spawning`: pure (no I/O, no env mutation).
- `Spawning` → `Running`: at most one child process exists at a time (synchronous).
- `Running`: stdio is fully inherited; the wrapper's own JS event loop is parked inside `spawnSync`.
- Termination is total: every path leads to `process.exit` with a numeric code. The wrapper never falls off the end of the script.

---

## Validation rules

| Surface | Rule | Enforced by |
|---|---|---|
| `forwardedArgs` | Forwarded verbatim; no validation. | Vitest CLI parser (downstream). |
| `vitest.config.ts.test.include` | MUST equal `["tests/scripts/**/*.test.ts"]` (string-equal). | Code review; dev agent self-check. |
| `vitest.config.ts.test.environment` | MUST equal `"node"`. | Code review. |
| `vitest.config.ts.test.globals` | MUST equal `false`. | Code review; mitigates accidental global pollution. |
| Test-file import | MUST contain `from "vitest"` and MUST NOT contain `from "node:test"`. | `rg` grep audit (Test scenario TEST-VITEST-005). |
| `package.json` `engines.node` | UNCHANGED at `">=20.6"`. | Code review. |
| `package.json` script `test` / `test:scripts` | UNCHANGED command strings. | `npm run check:workflow-docs`; `npm run check:automation-registry`. |
| `tools/automation-registry.yml` `path` for `script:test` and `script:test-scripts` | UNCHANGED at `scripts/test-scripts.ts`. | `npm run check:automation-registry`. |
| `scripts/lib/tasks.ts` `test:scripts` entry | byte-identical to HEAD. | Code review; `npm run verify`. |
| Generated TypeDoc page | regenerated after JSDoc update; no manual edit. | `npm run check:script-docs`. |

---

## Edge cases

| ID | Case | Expected behaviour |
|---|---|---|
| EC-VITEST-001 | `npm run test` with no extra args | Wrapper spawns `vitest run`; full suite executes; exit 0 on pass. |
| EC-VITEST-002 | `npm run test:scripts -- tests/scripts/runner.test.ts` | Only that file's tests run; other 27 files are skipped at discovery, NOT counted as failures. |
| EC-VITEST-003 | `npm run test:scripts -- tests/scripts/does-not-exist.test.ts` | Vitest emits its own "No test files found" error and exits non-zero; wrapper forwards exit code (typically `1`). |
| EC-VITEST-004 | `npm run test:scripts -- -t "no-test-matches-this"` | Vitest exits 1 with `--passWithNoTests` OFF (default). The migration does NOT enable `passWithNoTests`. |
| EC-VITEST-005 | A `*.test.ts` file under `tests/scripts/` contains only `test.skip(...)` calls | Vitest reports the file with all-skipped tests; suite-level exit code is 0 (skips don't fail). NFR-VITEST-002 still tracks "0 net new skips" so this case requires reviewer scrutiny if introduced. |
| EC-VITEST-006 | Contributor sends Ctrl-C (SIGINT) mid-run | Vitest receives SIGINT via terminal process group, terminates; `result.signal === "SIGINT"`; wrapper prints `test:scripts terminated by signal SIGINT` and exits 1. |
| EC-VITEST-007 | Vitest binary missing (e.g. broken `node_modules`) | `spawnSync` returns `result.error` with `ENOENT`; wrapper prints the error message and exits 1. |
| EC-VITEST-008 | Vitest exits with status 2 (internal error, e.g. malformed `vitest.config.ts`) | Wrapper exits 2 (forwards verbatim); CI gate flags it as a failure. Do NOT remap to 1. |
| EC-VITEST-009 | Tests are run on Node 24 (CI matrix) vs minimum Node 20.6 | Vitest declares Node ≥20.6 ABI compatibility; both Node versions in scope must pass. NFR-VITEST-003. |
| EC-VITEST-010 | Test file imports `../../scripts/lib/repo.js` (a `.js` specifier resolving to a `.ts` source) | Vitest's built-in transformer (esbuild) resolves the `.js` specifier to the `.ts` source via NodeNext. RISK-VITEST-004 mitigation. |
| EC-VITEST-011 | `runner.test.ts` monkey-patches `console.log`, `console.error`, `process.exit`, `process.env.GITHUB_ACTIONS` and restores in `finally` | `test.isolate: true` (Vitest default) ensures per-file worker isolation; cross-file leakage impossible. RISK-VITEST-001/002 mitigation. |
| EC-VITEST-012 | A test uses `assert.throws(/exit:1/)` against a function that calls `process.exit` | Vitest catches the thrown Error; assertion matches by regex against `error.message`. Behaviour identical to `node --test`. |
| EC-VITEST-013 | Concurrent CI lane (e.g. `verify` and `check:fast` simultaneously) on the same checkout | Both lanes spawn separate Vitest worker pools; per-file isolation prevents cross-process state collisions because tests use `mkdtempSync` for filesystem state. |
| EC-VITEST-014 | Locale-sensitive test (none currently exist; speculative) | No locale-dependent assertion in the audited suite; documented for completeness. If introduced post-migration, dev agent must `LC_ALL=C` in test setup, not in wrapper. |
| EC-VITEST-015 | Arg containing spaces, e.g. `-- -t "annotations for diagnostics"` | npm forwards each shell-token; Vitest receives `["-t", "annotations for diagnostics"]` as separate argv elements; wrapper does not need shell quoting because `shell: false`. |
| EC-VITEST-016 | Arg starting with `--` after the npm `--` separator, e.g. `npm run test:scripts -- --reporter=json` | npm strips its own `--`; wrapper sees `["--reporter=json"]`; Vitest applies the override for that run only. |
| EC-VITEST-017 | Empty `forwardedArgs` (zero elements) | `args = ["run"]`; Vitest discovers via config and runs the suite. |
| EC-VITEST-018 | `result.status === null` AND `result.error == null` AND `result.signal == null` (theoretical) | Wrapper exits 1 (per SPEC-VITEST-004 branch 3 fallback). |
| EC-VITEST-019 | The repo is checked out without `node_modules` (no `npm install` yet) | `spawnSync` raises `ENOENT` on `vitest` (or `vitest.cmd`); wrapper exits 1 with the error message. Contributor reads "module not found" and runs `npm ci`. |
| EC-VITEST-020 | Time-zone-sensitive assertion (none currently exist) | Documented for completeness; dev must set `TZ=UTC` in CI if introduced. Not in migration scope. |

---

## Test scenarios

The QA agent will turn each row into one or more automated/manual checks. "Verification command" assumes the migrated repo at the PR branch tip. Numbers (28, 291) are the pre-migration baseline; they may be exceeded if any new test file is *legitimately* added during the migration (none planned).

| Test ID | REQ | Scenario | Verification command | Expected outcome |
|---|---|---|---|---|
| TEST-VITEST-001 | REQ-VITEST-001 | Vitest is installed as a dev dependency and resolvable. | (a) Inspect `package.json` → `devDependencies.vitest` is present and pinned. (b) `npx vitest --version` from a clean `npm ci`. | (a) Field exists; (b) prints a semver and exits 0. |
| TEST-VITEST-002 | REQ-VITEST-002 | The Vitest config discovers every script test file with no extra args. | `npx vitest run` from repo root with no further args. | Reporter shows ≥ 28 test files, ≥ 291 tests passing, 0 failing. |
| TEST-VITEST-003 | REQ-VITEST-003 | `npm run test` runs the suite end-to-end via the wrapper. | `npm run test` | Process exits 0; reporter prints "Tests 291 passed" (or higher); no `node --test` text appears. |
| TEST-VITEST-004 | REQ-VITEST-004 | `npm run test:scripts` accepts a positional file path filter. | `npm run test:scripts -- tests/scripts/runner.test.ts` | Only `runner.test.ts` cases execute; reporter shows 1 file; exit 0 on pass. |
| TEST-VITEST-004b | REQ-VITEST-004 | `npm run test:scripts` accepts `-t <name>` filter. | `npm run test:scripts -- -t "annotations"` | Only matching named tests execute; exit 0 on pass; non-matching tests are not in the executed-count. |
| TEST-VITEST-005 | REQ-VITEST-005 | No `node:test` import survives the migration. | `rg "from \"node:test\"" tests/scripts` AND `rg "from 'node:test'" tests/scripts` | Both commands return zero matches. |
| TEST-VITEST-005b | REQ-VITEST-005 | Every test file imports from `vitest`. | `rg -l "from \"vitest\"" tests/scripts \| wc -l` (POSIX) or PowerShell equivalent | Count equals the number of `*.test.ts` files (≥ 28). |
| TEST-VITEST-005c | REQ-VITEST-005 | Suite count is non-regressing. | `npx vitest run --reporter=default` and parse the summary. | "Test Files" ≥ 28, "Tests" ≥ 291, "Failed" = 0, "Skipped" = 0 (no net new skips). |
| TEST-VITEST-006 | REQ-VITEST-006 | Verify gate continues to exercise the test stage. | `npm run verify` (locally and in CI). | Reports "test:scripts (Script unit tests)" line; runs Vitest; contributes pass/fail to the gate. |
| TEST-VITEST-006b | REQ-VITEST-006 | Fast gate continues to include `test:scripts`. | `npm run check:fast` | Reports the same "test:scripts" line and passes. |
| TEST-VITEST-007 | REQ-VITEST-007 | Automation registry validates clean. | `npm run check:automation-registry` | Exits 0 with no diff. |
| TEST-VITEST-007b | REQ-VITEST-007 | Workflow-docs check still recognises `test:scripts`. | `npm run check:workflow-docs` | Exits 0. |
| TEST-VITEST-008 | REQ-VITEST-008 | Generated TypeDoc page is up-to-date with new JSDoc. | `npm run check:script-docs` | Exits 0; no diff against the regenerated page. |
| TEST-VITEST-008b | REQ-VITEST-008 | Human docs reference Vitest. | `rg -i "vitest" docs/verify-gate.md docs/pr-ci-gate.md scripts/README.md` | Each file has at least one match; none of them mention `node --test` for script tests. |
| TEST-VITEST-009 | REQ-VITEST-009 | `tsconfig.scripts.json` typechecks cleanly. | `npm run typecheck:scripts` | Exits 0. |
| TEST-VITEST-010 | REQ-VITEST-010 | Net check count in the verify gate is unchanged. | Diff `scripts/lib/tasks.ts` `checkTasks` length pre vs post. | Length unchanged; no entry removed; no entry's `script` / `command` weakened. |
| TEST-VITEST-NFR-001 | NFR-VITEST-001 | Wall time within budget. | `time npm run test:scripts` pre-migration; same on the migration branch. | Post-migration ≤ baseline + 25 %. Captured in `test-report.md`. |
| TEST-VITEST-NFR-002 | NFR-VITEST-002 | Suite is stable across 10 consecutive runs. | Loop: `for i in 1..10; npm run test:scripts; done` (PowerShell `1..10 \| ForEach-Object { npm run test:scripts }`). | All 10 runs exit 0. |
| TEST-VITEST-NFR-003 | NFR-VITEST-003 | Node version compatibility. | CI matrix runs on Node 20.6 (minimum) and Node 24 (current CI). | Both lanes exit 0. |
| TEST-VITEST-NFR-004 | NFR-VITEST-004 | Single config file. | `find . -name "vitest.config.*" -not -path "./node_modules/*"` (POSIX) or PowerShell equivalent. | Exactly one path: `./vitest.config.ts`. |
| TEST-VITEST-NFR-005 | NFR-VITEST-005 | Filter requires only one CLI invocation. | Covered by TEST-VITEST-004 / 004b. | (delegated). |
| TEST-VITEST-EDGE-006 | EC-VITEST-006 | Ctrl-C mid-run produces the expected wrapper message. | Manually invoke `npm run test:scripts`, send SIGINT, observe stderr. | stderr contains `test:scripts terminated by signal SIGINT`; exit code 1. |
| TEST-VITEST-EDGE-007 | EC-VITEST-007 | Missing Vitest binary produces an actionable error. | Temporarily rename `node_modules/.bin/vitest(.cmd)`, then `npm run test:scripts`. | stderr contains an `ENOENT`-style message; wrapper exits 1. (Manual or scripted; not part of CI.) |

**Total automatable + manual scenarios: 23** (across 10 functional REQs, 5 NFRs, and 2 explicit edge-case verifications).

---

## Observability requirements

This is dev tooling; observability is limited to logs and exit codes. No metrics or traces.

| Surface | Required signal | Level / format |
|---|---|---|
| Wrapper start | (none — no preamble; matches HEAD behaviour) | — |
| Wrapper spawn error | `console.error(result.error.message)` | stderr line |
| Wrapper signal termination | `console.error("test:scripts terminated by signal <name>")` | stderr line |
| Vitest reporter output | inherited stdio (default reporter) | stdout/stderr |
| Verify-gate stage announcement | `runner: test:scripts (Script unit tests)` (existing format from `runNodeTasks`) | stdout, unchanged |
| Verify-gate failure reproduce hint | `reproduce: npm run test:scripts` (existing) | stderr, unchanged |
| CI annotations | None for the test stage. The runner only emits `--json` annotations for `jsonDiagnostics: true` tasks; `test:scripts` does NOT set that flag and MUST NOT in this PR. | — |

No new metrics, no new alert thresholds, no new dashboards. RISK-VITEST-008 mitigation is the only new "observability" — the regenerated TypeDoc page reflects the new behaviour for human readers.

---

## Performance budget

Inherited from PRD NFRs:

- **Wall time:** `npm run test:scripts` MUST complete in ≤ baseline + 25 % (NFR-VITEST-001). Baseline is captured by the dev agent in `tasks.md` before the per-file transform; the post-migration measurement lands in `test-report.md`.
- **Stability:** 10 consecutive runs MUST all pass (NFR-VITEST-002).
- **Per-test latency:** no per-test budget. Vitest's default `testTimeout: 5_000ms` applies (no test in the audited suite approaches this).
- **Startup overhead:** Vitest is heavier to start than `node --test` (config + transformer load); the migration accepts this in exchange for ergonomics. If startup pushes the suite over the 25 % budget, dev agent escalates RISK-VITEST-007 (potentially override `pool` / `poolOptions.threads.maxThreads` in `vitest.config.ts`).

---

## Compatibility

- **Backward compatibility — public CLI surface (npm scripts):** preserved verbatim.
  - `npm run test` — same name, same alias, same exit-code contract.
  - `npm run test:scripts` — same name, same wrapper path, same exit-code contract.
- **Backward compatibility — internal contracts:**
  - `tools/automation-registry.yml` paths (`scripts/test-scripts.ts`) preserved (D1).
  - `scripts/lib/tasks.ts` `checkTasks` shape preserved (REQ-VITEST-006).
  - `scripts/check-workflow-docs.ts` invariants preserved.
- **Forward compatibility:**
  - Coverage, watch automation, and reporter overrides are deliberately unblocked by Vitest's config surface — follow-up PRs add them without re-architecting the wrapper.
  - Future test tiers (e.g. integration tests outside `tests/scripts/`) can adopt Vitest's `projects` feature without disturbing this migration.
- **Migration plan for downstream forks/template adopters:**
  - Adopters who track Specorator main and have local `tests/scripts/*.test.ts` of their own MUST run the same per-file transform from SPEC-VITEST-006. The release notes (Stage 10) MUST call this out explicitly.
  - No deprecation window: this is a one-PR cutover (G5).
- **Versioning:** Specorator's own semver bump for this release is a minor (additive `vitest` dep, internal swap; public CLI contract unchanged). Decision finalised by `release-manager` in Stage 10; not constrained by this spec beyond the "no public CLI break" invariant.

---

## Traceability — REQ → SPEC mapping

| REQ ID | Spec items |
|---|---|
| REQ-VITEST-001 | SPEC-VITEST-007 (`devDependencies` insertion); TEST-VITEST-001. |
| REQ-VITEST-002 | SPEC-VITEST-005 (`vitest.config.ts` schema); TEST-VITEST-002. |
| REQ-VITEST-003 | SPEC-VITEST-001..004 (wrapper CLI); SPEC-VITEST-007 (npm `test` alias unchanged); TEST-VITEST-003. |
| REQ-VITEST-004 | SPEC-VITEST-001 (forwarding table); SPEC-VITEST-007 (`test:scripts` unchanged); TEST-VITEST-004 / 004b. |
| REQ-VITEST-005 | SPEC-VITEST-006 (per-file transform); TEST-VITEST-005 / 005b / 005c. |
| REQ-VITEST-006 | SPEC-VITEST-009 (`tasks.ts` invariants); SPEC-VITEST-010 (`runner.ts` invariants); TEST-VITEST-006 / 006b. |
| REQ-VITEST-007 | SPEC-VITEST-011 (registry edits); TEST-VITEST-007 / 007b. |
| REQ-VITEST-008 | SPEC-VITEST-012 (TypeDoc regen); SPEC-VITEST-013 (human docs); TEST-VITEST-008 / 008b. |
| REQ-VITEST-009 | SPEC-VITEST-008 (tsconfig invariants); SPEC-VITEST-006 (explicit imports satisfy strict types); TEST-VITEST-009. |
| REQ-VITEST-010 | SPEC-VITEST-009 (`checkTasks` invariants); SPEC-VITEST-011 (registry path stability); TEST-VITEST-010. |
| NFR-VITEST-001 | TEST-VITEST-NFR-001. |
| NFR-VITEST-002 | TEST-VITEST-NFR-002; EC-VITEST-011. |
| NFR-VITEST-003 | TEST-VITEST-NFR-003; EC-VITEST-009. |
| NFR-VITEST-004 | SPEC-VITEST-005 (single config); TEST-VITEST-NFR-004. |
| NFR-VITEST-005 | SPEC-VITEST-001 (forwarding); TEST-VITEST-NFR-005 (delegated). |

Every SPEC item links to ≥ 1 REQ; every REQ has ≥ 1 SPEC + ≥ 1 TEST scenario.

---

## Quality gate

- [x] Behaviour unambiguous — wrapper, config, and transform contracts are exact (string-equal values, exit-code branches numbered, arg-forwarding table exhaustive).
- [x] Every interface specifies signature, behaviour, errors, side effects.
- [x] Validation rules explicit (table in §Validation rules + per-interface "forbidden" lists).
- [x] Edge cases enumerated (20 entries; concurrency, signals, locale, time zone, Node-version, missing-binary, empty-suite, all-skipped).
- [x] Test scenarios derivable (23 numbered scenarios).
- [x] Each spec item traces to ≥ 1 requirement ID (matrix in §Traceability).
- [x] Observability requirements specified (no new SLIs; existing log lines preserved; CI annotations explicitly NOT enabled).
