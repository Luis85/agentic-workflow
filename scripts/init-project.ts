import path from "node:path";
import { initProject } from "./lib/project-init.js";

type ParsedArgs = {
  targetRoot: string;
  dryRun: boolean;
};

function parseArgs(argv: readonly string[]): ParsedArgs {
  const parsed: ParsedArgs = {
    targetRoot: process.env.SPECORATOR_TARGET_ROOT ?? process.env.SPECORATOR_ROOT ?? process.cwd(),
    dryRun: false,
  };

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--help" || arg === "-h") {
      printHelp();
      process.exit(0);
    }
    if (arg === "--dry-run") {
      parsed.dryRun = true;
      continue;
    }
    if (arg === "--target" || arg === "--cwd") {
      const value = argv[i + 1];
      if (!value || value.startsWith("--")) throw new Error(`${arg} requires a path`);
      parsed.targetRoot = value;
      i += 1;
      continue;
    }
    if (arg.startsWith("--target=")) {
      const value = arg.slice("--target=".length);
      if (!value) throw new Error("--target= requires a path");
      parsed.targetRoot = value;
      continue;
    }
    throw new Error(`unknown argument: ${arg}`);
  }

  parsed.targetRoot = path.resolve(parsed.targetRoot);
  return parsed;
}

function printHelp(): void {
  console.log(`specorator init

Create a safe Specorator project shell in a new or existing project directory.

Usage:
  specorator init [--target <dir>] [--dry-run]

Default behavior is non-destructive: existing files and directories are skipped
and listed in the install report.
`);
}

let args: ParsedArgs;
try {
  args = parseArgs(process.argv.slice(2));
} catch (err) {
  console.error(`specorator init: ${(err as Error).message}`);
  process.exit(1);
}

try {
  const report = initProject({ targetRoot: args.targetRoot, dryRun: args.dryRun });
  console.log(`specorator init: ${args.dryRun ? "dry run complete" : "ok"}`);
  console.log(`  target:  ${report.targetRoot}`);
  console.log(`  created: ${report.created.length}`);
  console.log(`  skipped: ${report.skipped.length}`);
  if (report.reportPath) console.log(`  report:  ${report.reportPath}`);
} catch (err) {
  console.error(`specorator init: ${(err as Error).message}`);
  process.exit(1);
}
