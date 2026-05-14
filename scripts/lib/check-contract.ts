import type { Diagnostic } from "./diagnostics.js";

/**
 * Execution context passed to each Check's run function.
 *
 * @typedef {object} CheckCtx
 * @property {string} repoRoot - Absolute path to the repository root.
 * @property {boolean} [dryRun] - When true, side-effects should be skipped.
 */
export interface CheckCtx {
  repoRoot: string;
  dryRun?: boolean;
}

/**
 * A composable repository check that can match files and run diagnostics.
 *
 * @typedef {object} Check
 * @property {string} id - Unique identifier for this check.
 * @property {(file: string) => boolean} match - Predicate that returns true when a changed file path should trigger this check.
 * @property {(ctx: CheckCtx) => Promise<Diagnostic[]>} run - Execute the check and return any diagnostics found.
 */
export interface Check {
  id: string;
  match: (file: string) => boolean;
  run(ctx: CheckCtx): Promise<Diagnostic[]>;
}
