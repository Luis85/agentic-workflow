import { findRepoRoot } from "./find-repo-root.js";
export { findRepoRoot };

// NOTE: repoRoot and resolveRepoRoot() stay in repo.ts for CLI contract reasons
// (check-cli-contract.ts scans repo.ts source for the SPECORATOR_ROOT string literal).

/**
 * Convert a platform-specific path to a slash-delimited path for Markdown output.
 *
 * @param {string} filePath - Path using the current operating system separator.
 * @returns {string} The same path using `/` separators.
 */
export function toPosix(filePath: string): string {
  return filePath.replace(/[\\/]+/g, "/");
}
