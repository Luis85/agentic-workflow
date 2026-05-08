/**
 * Shared filesystem mutex for `sites/` build tests.
 *
 * Three test files (`sites-build.test.ts`, `sites-axe.test.ts`,
 * `sites-landing-section.test.ts`) each need a fresh `sites/dist/index.html`.
 * Vitest runs test files in parallel workers by default, and concurrent
 * `astro build` invocations race over Astro's `.astro/content-assets.mjs.tmp`
 * rename, producing intermittent EPERM failures on Windows.
 *
 * `acquireSiteBuildLock()` serialises the three by waiting for an exclusive
 * `sites/.build-lock` file. The lock is released in a `finally`, with a
 * stale-lock guard (TTL = 5 min) so a crashed worker cannot deadlock the
 * suite forever.
 */
import fs from "node:fs";
import path from "node:path";
import { spawnSync, type SpawnSyncReturns } from "node:child_process";
import { setTimeout as wait } from "node:timers/promises";

const STALE_LOCK_MS = 5 * 60 * 1000;
const POLL_MS = 200;
const MAX_WAIT_MS = 6 * 60 * 1000;

export interface BuildLock {
  release(): void;
}

export async function acquireSiteBuildLock(sitesDir: string): Promise<BuildLock> {
  const lockPath = path.join(sitesDir, ".build-lock");
  const start = Date.now();

  for (;;) {
    try {
      const handle = fs.openSync(lockPath, "wx");
      fs.writeSync(handle, String(process.pid));
      fs.closeSync(handle);
      return {
        release(): void {
          try {
            fs.rmSync(lockPath, { force: true });
          } catch {
            /* best-effort */
          }
        },
      };
    } catch (err) {
      if ((err as NodeJS.ErrnoException).code !== "EEXIST") throw err;
      // Stale-lock guard: if the existing lock is older than STALE_LOCK_MS,
      // remove it and retry.
      try {
        const stat = fs.statSync(lockPath);
        if (Date.now() - stat.mtimeMs > STALE_LOCK_MS) {
          fs.rmSync(lockPath, { force: true });
          continue;
        }
      } catch {
        /* lock vanished between EEXIST and stat — retry */
      }
      if (Date.now() - start > MAX_WAIT_MS) {
        throw new Error(
          `Timed out after ${MAX_WAIT_MS} ms waiting for sites/ build lock at ${lockPath}`,
        );
      }
      await wait(POLL_MS);
    }
  }
}

export function runAstroBuild(sitesDir: string): SpawnSyncReturns<string> {
  const astroCli = path.join(sitesDir, "node_modules", "astro", "bin", "astro.mjs");
  return spawnSync(process.execPath, [astroCli, "build"], {
    cwd: sitesDir,
    encoding: "utf8",
    windowsHide: true,
    env: { ...process.env, CI: "1" },
  });
}
