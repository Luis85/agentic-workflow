import fs from "node:fs";
import path from "node:path";

/**
 * Walk up from `startDir` until a VCS root is found, falling back to the
 * nearest `package.json` only when no `.git` sentinel exists above the start
 * directory. Returns the absolute path to that directory.
 *
 * @param {string} [startDir] - Starting directory (defaults to `process.cwd()`).
 * @returns {string} Absolute path to the project root.
 * @throws {Error} When no sentinel is found before the filesystem root.
 */
export function findRepoRoot(startDir?: string): string {
  let dir = path.resolve(startDir ?? process.cwd());
  let packageRoot: string | undefined;

  while (true) {
    if (fs.existsSync(path.join(dir, ".git"))) {
      return dir;
    }
    if (packageRoot === undefined && fs.existsSync(path.join(dir, "package.json"))) {
      packageRoot = dir;
    }

    const parent = path.dirname(dir);
    if (parent === dir) {
      if (packageRoot !== undefined) return packageRoot;
      throw new Error(
        `specorator: could not locate a project root (no package.json or .git found above ${startDir ?? process.cwd()}). Run from your project root or use --cwd.`,
      );
    }
    dir = parent;
  }
}
