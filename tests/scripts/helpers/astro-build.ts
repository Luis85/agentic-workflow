import { spawnSync, type SpawnSyncReturns } from "node:child_process";
import { npmInvocation } from "../../../scripts/lib/npm-invocation.js";

export function runAstroBuild(sitesDir: string): SpawnSyncReturns<string> {
  const invocation = npmInvocation(["exec", "--no", "--", "astro", "build"]);
  return spawnSync(invocation.command, invocation.args, {
    cwd: sitesDir,
    encoding: "utf8",
    env: { ...process.env, CI: "1" },
    windowsHide: true,
  });
}
