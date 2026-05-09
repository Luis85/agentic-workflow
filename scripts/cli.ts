#!/usr/bin/env tsx
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { findRepoRoot } from "./lib/find-repo-root.js";
import { checkTasks, fixTasks } from "./lib/tasks.js";

const PACKAGE_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const require = createRequire(import.meta.url);
const VERSION = ((): string => {
  try {
    const pkg = JSON.parse(fs.readFileSync(path.join(PACKAGE_ROOT, "package.json"), "utf8")) as { version?: unknown };
    if (typeof pkg.version === "string" && pkg.version.trim() !== "") return pkg.version;
  } catch {
    // Fall through to placeholder; readers know the package is malformed
    // because every other CLI invocation will have already failed.
  }
  return "0.0.0";
})();

// Full command registry: tasks + top-level aggregate commands
const COMMANDS: Record<string, { description: string; script?: string; aggregate?: string }> = {
  init: { description: "Create a safe Specorator project shell in the target folder", script: "scripts/init-project.ts" },
  verify: { description: "Run the full verify gate (typecheck → tests → all checks)" },
  "check:fast": { description: "Fast subset: typecheck, tests, automation registry, agents" },
  "check:content": { description: "Content checks: links, ADR index, commands, docs, product page" },
  "check:workflow": { description: "Domain checks: specs, roadmaps, traceability, agents" },
  "self-check": { description: "Quality self-review of the template", script: "scripts/self-check.ts" },
  doctor: { description: "Diagnose common repository setup issues", script: "scripts/doctor.ts" },
  "build:claude-plugin": { description: "Refresh the installable Claude Code plugin package", script: "scripts/build-claude-plugin.ts" },
  "check:claude-plugin": { description: "Verify the Claude Code plugin package is valid and in sync" },
  "quality:metrics": { description: "Emit deterministic quality KPIs", script: "scripts/quality-metrics.ts" },
  "roadmap:digest": { description: "Produce a roadmap digest report", script: "scripts/roadmap-digest.ts" },
  "roadmap:evidence": { description: "Produce roadmap evidence links", script: "scripts/roadmap-evidence.ts" },
  fix: { description: "Run all deterministic generated-content fixers" },
  ...Object.fromEntries(
    fixTasks.map((t) => [t.name, { description: t.label, script: t.script }]),
  ),
  ...Object.fromEntries(
    checkTasks
      .filter((t) => t.script)
      .map((t) => [t.name, { description: t.label, script: t.script }]),
  ),
};

function printHelp(): void {
  console.log(`specorator v${VERSION} — Specorator workflow CLI\n`);
  console.log("Usage:");
  console.log("  specorator <subcommand> [options]");
  console.log("  specorator --help\n");
  console.log("Global flags:");
  console.log("  --cwd <path>    Treat <path> as the target project root\n");
  console.log("Subcommands:");
  const maxLen = Math.max(...Object.keys(COMMANDS).map((k) => k.length));
  for (const [name, meta] of Object.entries(COMMANDS)) {
    console.log(`  ${name.padEnd(maxLen + 2)}${meta.description}`);
  }
  console.log("\nRun `specorator <subcommand> --help` for subcommand-specific options.");
}

function main(): void {
  const argv = process.argv.slice(2);

  // Parse --cwd first so it is stripped before --help / subcommand checks
  let cwd: string | undefined;
  const filteredArgv: string[] = [];
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === "--cwd" && i + 1 < argv.length) {
      cwd = argv[++i];
    } else {
      filteredArgv.push(argv[i]!);
    }
  }

  if (filteredArgv[0] === "--version" || filteredArgv[0] === "-V" || filteredArgv[0] === "-v") {
    console.log(`specorator v${VERSION}`);
    process.exit(0);
  }

  if (filteredArgv.length === 0 || filteredArgv[0] === "--help" || filteredArgv[0] === "-h") {
    printHelp();
    process.exit(0);
  }

  const subcommand = filteredArgv[0];
  const rest = filteredArgv.slice(1);

  if (!subcommand || !(subcommand in COMMANDS)) {
    if (subcommand) {
      console.error(`specorator: unknown subcommand '${subcommand}'\n`);
    }
    printHelp();
    process.exit(1);
  }

  const targetStart = path.resolve(cwd ?? process.cwd());
  let repoRoot = targetStart;
  if (subcommand !== "init") {
    try {
      repoRoot = findRepoRoot(targetStart);
    } catch (err) {
      if (subcommand !== "doctor") {
        console.error(err instanceof Error ? err.message : String(err));
        process.exit(1);
      }
      // doctor: proceed with targetStart; projectAnchorCheck will surface the missing anchor
    }
  }

  const env = { ...process.env, SPECORATOR_ROOT: repoRoot, SPECORATOR_TARGET_ROOT: targetStart };

  // Aggregate commands delegate to npm run so they reuse the existing orchestration
  const aggregates: Record<string, string> = {
    verify: "verify",
    "check:fast": "check:fast",
    "check:content": "check:content",
    "check:workflow": "check:workflow",
    "check:claude-plugin": "check:claude-plugin",
    fix: "fix",
  };

  if (subcommand in aggregates) {
    const npmScript = aggregates[subcommand]!;
    const result = spawnSync("npm", ["run", npmScript, "--", ...rest], {
      stdio: "inherit",
      cwd: PACKAGE_ROOT,
      env,
      windowsHide: true,
    });
    process.exit(result.status ?? 1);
  }

  // Script-backed commands: use this package's tsx dependency via Node's
  // loader hook, so published CLI users do not need a global `tsx` binary.
  const meta = COMMANDS[subcommand]!;
  if (!meta.script) {
    console.error(`specorator: subcommand '${subcommand}' has no script entry`);
    process.exit(1);
  }

  const scriptPath = path.join(PACKAGE_ROOT, meta.script);
  const tsx = resolveTsxArgs();
  const result = spawnSync(tsx.cmd, [...tsx.leading, scriptPath, ...rest], {
    stdio: "inherit",
    cwd: PACKAGE_ROOT,
    env,
    windowsHide: true,
  });
  process.exit(result.status ?? 1);
}

function resolveTsxArgs(): { cmd: string; leading: string[] } {
  try {
    const pkgJsonPath = require.resolve("tsx/package.json");
    const pkg = JSON.parse(fs.readFileSync(pkgJsonPath, "utf8")) as { bin?: string | Record<string, string> };
    const binEntry = typeof pkg.bin === "string" ? pkg.bin : pkg.bin?.tsx;
    if (binEntry) {
      const tsxCli = path.join(path.dirname(pkgJsonPath), binEntry);
      if (fs.existsSync(tsxCli)) return { cmd: process.execPath, leading: [tsxCli] };
    }
  } catch {
    // Fall back to PATH for development shells where tsx is installed globally.
  }
  return { cmd: "tsx", leading: [] };
}

main();
