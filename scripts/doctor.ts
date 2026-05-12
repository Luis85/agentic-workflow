import { SpawnSyncReturns, spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import {
  CheckResult,
  branchReadinessCheck,
  dependencyReadinessCheck,
  projectAnchorCheck,
  workflowReadinessChecks,
  worktreeHygieneCheck,
} from "./lib/doctor.js";
import { repoRoot } from "./lib/repo.js";

type Check = {
  run(): CheckResult;
};

type CheckCommandOptions = {
  required?: boolean;
  validate?: (output: string) => Omit<CheckResult, "name"> | null;
};

// Project anchor must exist before git-dependent checks can run meaningfully.
const anchorResult = projectAnchorCheck(repoRoot);
printResult(anchorResult);
if (anchorResult.status === "fail") {
  console.error("doctor: project anchor missing — fix above before running other checks");
  process.exit(1);
}

const checks: Check[] = [
  checkCommand("Node", "node", ["--version"], { required: true, validate: validateNodeVersion }),
  checkCommand("npm", "npm", ["--version"], { required: true }),
  checkCommand("git", "git", ["--version"], { required: true }),
  checkGitBranch(),
  checkGitStatus(),
  checkWorktrees(),
  checkDependencies(),
  ...workflowReadinessChecks(repoRoot).map(checkStaticResult),
  checkTask("ADR index", "npm", ["run", "check:adr-index"]),
  checkTask("command inventories", "npm", ["run", "check:commands"]),
  checkTask("verify gate", "npm", ["run", "verify"]),
];

let failures = 0;
for (const check of checks) {
  const result = check.run();
  printResult(result);
  if (result.status === "fail") failures += 1;
}

if (failures > 0) {
  console.error(`doctor: ${failures} failed check(s)`);
  process.exit(1);
}

console.log("doctor: ok");

function checkCommand(name: string, command: string, args: string[], options: CheckCommandOptions = {}): Check {
  return {
    run() {
      const result = run(command, args);
      if (result.status !== 0) {
        return {
          name,
          status: options.required ? "fail" : "warn",
          detail: `${command} unavailable`,
          hint: installHint(command),
        };
      }

      const output = firstLine(result.stdout);
      const validation = options.validate?.(output);
      if (validation) return { name, ...validation };
      return { name, status: "pass", detail: output };
    },
  };
}

function checkGitBranch(): Check {
  return {
    run() {
      const branch = run("git", ["branch", "--show-current"]);
      const upstream = run("git", ["rev-parse", "--abbrev-ref", "--symbolic-full-name", "@{u}"]);
      if (branch.status !== 0) {
        return { name: "branch", status: "fail", detail: "not in a git checkout" };
      }

      const branchName = firstLine(branch.stdout);
      if (upstream.status !== 0) {
        return { name: "branch", status: "pass", detail: `${branchName} -> no upstream` };
      }

      const upstreamName = firstLine(upstream.stdout);
      const counts = run("git", ["rev-list", "--left-right", "--count", "HEAD...@{u}"]);
      if (counts.status !== 0) {
        return { name: "branch", status: "fail", detail: "could not compare branch with upstream" };
      }

      const [aheadText = "0", behindText = "0"] = firstLine(counts.stdout).split(/\s+/);
      return branchReadinessCheck({
        branchName,
        upstreamName,
        ahead: Number(aheadText),
        behind: Number(behindText),
      });
    },
  };
}

function checkGitStatus(): Check {
  return {
    run() {
      const result = run("git", ["status", "--short"]);
      if (result.status !== 0) return { name: "working tree", status: "fail", detail: "git status failed" };

      const dirtyLines = result.stdout.trim().split(/\r?\n/).filter(Boolean);
      if (dirtyLines.length > 0) {
        return {
          name: "working tree",
          status: "warn",
          detail: `${dirtyLines.length} changed path(s)`,
          hint: "review git status before committing or switching worktrees",
        };
      }
      return { name: "working tree", status: "pass", detail: "clean" };
    },
  };
}

function checkWorktrees(): Check {
  return {
    run() {
      const result = run("git", ["worktree", "list", "--porcelain"]);
      if (result.status !== 0) return { name: "worktrees", status: "fail", detail: "git worktree list failed" };

      const { registeredWorktrees, registeredWorktreeBranches } = parseWorktreePorcelain(result.stdout);
      const worktreeDirectories = worktreeDirectoryNames();
      const mergedBranches = mergedLocalBranches();
      const branch = run("git", ["branch", "--show-current"]);

      return worktreeHygieneCheck({
        registeredWorktrees,
        registeredWorktreeBranches,
        worktreeDirectories,
        mergedBranches,
        currentBranch: branch.status === 0 ? firstLine(branch.stdout) : "",
      });
    },
  };
}

function checkDependencies(): Check {
  return {
    run() {
      return dependencyReadinessCheck(repoRoot);
    },
  };
}

function checkStaticResult(result: CheckResult): Check {
  return {
    run() {
      return result;
    },
  };
}

function checkTask(name: string, command: string, args: string[]): Check {
  return {
    run() {
      const result = run(command, args);
      if (result.status !== 0) {
        return {
          name,
          status: "fail",
          detail: `${command} ${args.join(" ")} failed`,
          hint: failureHint(name),
        };
      }
      return { name, status: "pass", detail: "ok" };
    },
  };
}

function run(command: string, args: string[]): SpawnSyncReturns<string> {
  const resolved = commandInvocation(command, args);
  return spawnSync(resolved.command, resolved.args, {
    cwd: repoRoot,
    encoding: "utf8",
    windowsHide: true,
  });
}

function worktreeDirectoryNames(): string[] {
  const worktreesPath = path.join(repoRoot, ".worktrees");
  if (!fs.existsSync(worktreesPath)) return [];
  return fs
    .readdirSync(worktreesPath, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name);
}

function parseWorktreePorcelain(output: string): {
  registeredWorktrees: string[];
  registeredWorktreeBranches: Record<string, string>;
} {
  const registeredWorktrees: string[] = [];
  const registeredWorktreeBranches: Record<string, string> = {};
  let currentPath = "";

  for (const line of output.split(/\r?\n/)) {
    if (line.startsWith("worktree ")) {
      currentPath = line.slice("worktree ".length);
      registeredWorktrees.push(currentPath);
      continue;
    }
    if (currentPath && line.startsWith("branch ")) {
      registeredWorktreeBranches[currentPath] = line.slice("branch ".length).replace(/^refs\/heads\//, "");
    }
  }

  return { registeredWorktrees, registeredWorktreeBranches };
}

function mergedLocalBranches(): string[] {
  const result = run("git", ["branch", "--merged", "origin/main", "--format=%(refname:short)"]);
  if (result.status !== 0) return [];
  return result.stdout
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
}

function commandInvocation(command: string, args: string[]): { command: string; args: string[] } {
  if (command === "node") return { command: process.execPath, args };
  if (command === "npm" && process.env.npm_execpath) {
    return { command: process.execPath, args: [process.env.npm_execpath, ...args] };
  }
  return { command, args };
}

function printResult(result: CheckResult): void {
  const marker = result.status === "pass" ? "ok" : result.status;
  console.log(`${marker}: ${result.name} - ${result.detail}`);
  if (result.hint) console.log(`hint: ${result.hint}`);
}

function validateNodeVersion(output: string): Omit<CheckResult, "name"> | null {
  const [major = 0, minor = 0] = output
    .replace(/^v/, "")
    .split(".")
    .map((part) => Number(part));
  if (major < 20 || (major === 20 && minor < 6)) {
    return {
      status: "fail",
      detail: `${output} does not satisfy >=20.6`,
      hint: "install Node 20.6 or newer",
    };
  }
  return null;
}

function firstLine(value: unknown): string {
  return String(value || "").trim().split(/\r?\n/)[0] || "(no output)";
}

function installHint(command: string): string | undefined {
  if (command === "node") return "install Node 20.6 or newer";
  if (command === "npm") return "install npm with Node";
  if (command === "git") return "install Git";
  return undefined;
}

function failureHint(name: string): string | undefined {
  if (name === "ADR index") return "run npm run fix:adr-index, review the diff, then run npm run doctor again";
  if (name === "command inventories") return "run npm run fix:commands, review the diff, then run npm run doctor again";
  if (name === "verify gate") return "run npm run verify for the focused failure command";
  return undefined;
}
