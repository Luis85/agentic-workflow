/**
 * Forward CLI args to the local Vitest binary; preserve npm-script contract
 * for `npm run test` and `npm run test:scripts`.
 *
 * Behaviour:
 * - Resolves the Vitest entry script `node_modules/vitest/vitest.mjs` relative
 *   to the repository root and spawns it via `process.execPath` (Node)
 *   with `["run", ...process.argv.slice(2)]`. The leading `"run"` forces
 *   non-watch mode regardless of caller environment. Spawning the JS entry
 *   directly avoids the Node ≥20 `EINVAL` shim restriction for `.cmd` files
 *   on Windows; the runtime behaviour is identical to invoking
 *   `node_modules/.bin/vitest(.cmd)`, which itself just calls `node`.
 * - Stdio is inherited so the Vitest reporter reaches the user's terminal
 *   verbatim, and the controlling terminal can deliver SIGINT/SIGTERM directly
 *   to the child via the shared process group.
 * - Exit code mirrors Vitest's exit status. On spawn error (e.g. missing
 *   binary) or signal-termination, the wrapper writes one diagnostic line to
 *   stderr and exits 1.
 *
 * Accepted invocations:
 * ```
 *   npm run test:scripts                             # full suite
 *   npm run test:scripts -- tests/scripts/<file>.ts  # single file
 *   npm run test:scripts -- -t "<pattern>"           # filter by test name
 * ```
 *
 * The wrapper does not parse, validate, or mutate forwarded arguments —
 * Vitest is the sole interpreter. See SPEC-VITEST-001..004 and CLAR-VITEST-004.
 *
 * @module test-scripts
 */
import { spawnSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

function resolveVitestEntry(): string {
  const here = path.dirname(fileURLToPath(import.meta.url));
  const root = path.resolve(here, "..");
  return path.join(root, "node_modules", "vitest", "vitest.mjs");
}

const vitestEntry = resolveVitestEntry();
const args = [vitestEntry, "run", ...process.argv.slice(2)];

const result = spawnSync(process.execPath, args, {
  stdio: "inherit",
  windowsHide: true,
});

if (result.error) {
  console.error(result.error.message);
  process.exit(1);
}

if (result.signal) {
  console.error(`test:scripts terminated by signal ${result.signal}`);
  process.exit(1);
}

process.exit(result.status ?? 1);
