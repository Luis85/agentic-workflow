/**
 * Typecheck the sites/-coupled test files only when the `sites/` workspace
 * is present. Skips with exit 0 when `sites/` is absent — this is the
 * removability gate (REQ-SITE-019, REQ-SITE-020) for the `npm run verify`
 * pipeline: an adopter who deletes `sites/` to revert the Astro migration
 * must be able to run `npm run verify` without the sites-coupled test
 * imports failing.
 *
 * When `sites/` is present, runs `tsc --project tsconfig.sites-tests.json
 * --noEmit` and forwards the exit code.
 */
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { repoRoot } from "./lib/repo.js";

const sitesDir = path.join(repoRoot, "sites");
const HEADING = "typecheck:sites-tests";

if (!fs.existsSync(sitesDir)) {
  process.stdout.write(`[${HEADING}] sites/ not present, skipping sites-test typecheck\n`);
  process.exit(0);
}

// tsc resolves via process.execPath; use the workspace's local copy.
const tscEntry = path.join(repoRoot, "node_modules", "typescript", "bin", "tsc");
if (!fs.existsSync(tscEntry)) {
  process.stderr.write(
    `[${HEADING}] cannot find local tsc at ${tscEntry} — run \`npm ci\` first\n`,
  );
  process.exit(1);
}

const result = spawnSync(
  process.execPath,
  [tscEntry, "--project", "tsconfig.sites-tests.json", "--noEmit"],
  {
    cwd: repoRoot,
    stdio: "inherit",
    windowsHide: true,
  },
);

if (result.error) {
  process.stderr.write(`[${HEADING}] ${result.error.message}\n`);
  process.exit(1);
}

process.exit(result.status ?? 1);
