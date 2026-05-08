import { spawnSync, type SpawnSyncReturns } from "node:child_process";
import { npmInvocation } from "../../../scripts/lib/npm-invocation.js";

export function runAstroBuild(sitesDir: string): SpawnSyncReturns<string> {
  const invocation = npmInvocation(["exec", "--no", "--", "astro", "build"]);
  const command =
    process.platform === "win32" && invocation.command === "npm.cmd"
      ? { command: "cmd.exe", args: ["/d", "/s", "/c", invocation.command, ...invocation.args] }
      : invocation;

  return spawnSync(command.command, command.args, {
    cwd: sitesDir,
    encoding: "utf8",
    env: { ...process.env, CI: "1" },
    windowsHide: true,
  });
}
