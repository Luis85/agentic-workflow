import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { toPosix } from "./repo.js";

export type InitMode = "safe";

export type InitProjectOptions = {
  packageRoot?: string;
  targetRoot: string;
  dryRun?: boolean;
};

export type InitProjectReport = {
  targetRoot: string;
  created: string[];
  skipped: string[];
  reportPath: string | null;
};

type CopyEntry = {
  source: string;
  target: string;
};

const PACKAGE_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");

const COPY_FILES: readonly CopyEntry[] = [
  { source: "memory/constitution.md", target: "memory/constitution.md" },
  { source: ".codex/instructions.md", target: ".codex/instructions.md" },
  { source: ".codex/workflows/pr-delivery.md", target: ".codex/workflows/pr-delivery.md" },
  { source: "docs/specorator.md", target: "docs/specorator.md" },
  { source: "docs/quality-framework.md", target: "docs/quality-framework.md" },
  { source: "docs/traceability.md", target: "docs/traceability.md" },
  { source: "docs/ears-notation.md", target: "docs/ears-notation.md" },
  { source: "docs/branching.md", target: "docs/branching.md" },
  { source: "docs/worktrees.md", target: "docs/worktrees.md" },
  { source: "docs/verify-gate.md", target: "docs/verify-gate.md" },
  { source: "docs/inputs-ingestion.md", target: "docs/inputs-ingestion.md" },
  { source: "docs/sink.md", target: "docs/sink.md" },
  {
    source: "docs/specorator-plugin-experience-checklist.md",
    target: "docs/specorator-plugin-experience-checklist.md",
  },
];

const COPY_DIRS: readonly CopyEntry[] = [
  { source: "docs/steering", target: "docs/steering" },
  { source: "templates", target: "templates" },
];

const ENSURE_DIRS: readonly string[] = [
  "inputs",
  "specs",
  "discovery",
  "projects",
  "portfolio",
  "roadmaps",
  "quality",
  "scaffolding",
  "stock-taking",
  "sales",
  "issues",
  "docs/adr",
  "docs/glossary",
];

export function initProject(options: InitProjectOptions): InitProjectReport {
  const packageRoot = options.packageRoot ?? PACKAGE_ROOT;
  const targetRoot = path.resolve(options.targetRoot);
  const created: string[] = [];
  const skipped: string[] = [];

  ensureDirectory(targetRoot, options.dryRun);

  for (const dir of ENSURE_DIRS) {
    createDirectory(path.join(targetRoot, dir), dir, created, skipped, options.dryRun);
  }

  writeRenderedFile("AGENTS.md", renderAgents(), targetRoot, created, skipped, options.dryRun);
  writeRenderedFile("CLAUDE.md", renderClaude(), targetRoot, created, skipped, options.dryRun);

  for (const entry of COPY_FILES) {
    copyFileIfMissing(packageRoot, targetRoot, entry, created, skipped, options.dryRun);
  }
  for (const entry of COPY_DIRS) {
    copyDirectoryIfMissing(packageRoot, targetRoot, entry, created, skipped, options.dryRun);
  }

  const reportText = renderReport({ targetRoot, created, skipped, reportPath: null });
  const reportPath = writeReport(targetRoot, reportText, options.dryRun);
  if (reportPath) created.push(toPosix(path.relative(targetRoot, reportPath)));

  return {
    targetRoot,
    created: created.sort(),
    skipped: skipped.sort(),
    reportPath: reportPath ? toPosix(path.relative(targetRoot, reportPath)) : null,
  };
}

function copyDirectoryIfMissing(
  packageRoot: string,
  targetRoot: string,
  entry: CopyEntry,
  created: string[],
  skipped: string[],
  dryRun = false,
): void {
  const sourceDir = path.join(packageRoot, entry.source);
  if (!fs.existsSync(sourceDir)) throw new Error(`source directory missing: ${entry.source}`);

  for (const sourcePath of walkFiles(sourceDir)) {
    const relFromSource = path.relative(sourceDir, sourcePath);
    const target = toPosix(path.join(entry.target, relFromSource));
    copyFileIfMissing(
      packageRoot,
      targetRoot,
      { source: toPosix(path.join(entry.source, relFromSource)), target },
      created,
      skipped,
      dryRun,
    );
  }
}

function copyFileIfMissing(
  packageRoot: string,
  targetRoot: string,
  entry: CopyEntry,
  created: string[],
  skipped: string[],
  dryRun = false,
): void {
  const source = path.join(packageRoot, entry.source);
  if (!fs.existsSync(source)) throw new Error(`source file missing: ${entry.source}`);
  const target = path.join(targetRoot, entry.target);
  if (fs.existsSync(target)) {
    skipped.push(entry.target);
    return;
  }
  if (!dryRun) {
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.copyFileSync(source, target);
  }
  created.push(entry.target);
}

function writeRenderedFile(
  rel: string,
  text: string,
  targetRoot: string,
  created: string[],
  skipped: string[],
  dryRun = false,
): void {
  const target = path.join(targetRoot, rel);
  if (fs.existsSync(target)) {
    skipped.push(rel);
    return;
  }
  if (!dryRun) {
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, text, "utf8");
  }
  created.push(rel);
}

function createDirectory(
  dir: string,
  rel: string,
  created: string[],
  skipped: string[],
  dryRun = false,
): void {
  if (fs.existsSync(dir)) {
    skipped.push(`${rel}/`);
    return;
  }
  if (!dryRun) fs.mkdirSync(dir, { recursive: true });
  created.push(`${rel}/`);
}

function ensureDirectory(dir: string, dryRun = false): void {
  if (fs.existsSync(dir)) {
    if (!fs.statSync(dir).isDirectory()) throw new Error(`target is not a directory: ${dir}`);
    return;
  }
  if (!dryRun) fs.mkdirSync(dir, { recursive: true });
}

function writeReport(targetRoot: string, text: string, dryRun = false): string | null {
  const stamp = new Date().toISOString().replace(/[-:]/g, "").replace(/\..+$/, "Z");
  const rel = path.join(".specorator", `install-report-${stamp}.md`);
  const target = path.join(targetRoot, rel);
  if (!dryRun) {
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, text, "utf8");
  }
  return target;
}

function renderAgents(): string {
  return `# AGENTS.md

Cross-tool root context for AI coding agents working in this project.

## Project

Replace this section with the product overview, repository purpose, and current operating constraints.

## Specorator

This project uses Specorator for spec-driven, agentic software development. The reusable Claude Code agents, skills, and slash commands come from the installed Specorator plugin. Durable project state lives in this repository.

Read these first for non-trivial work:

1. \`memory/constitution.md\`
2. \`docs/specorator.md\`
3. The relevant steering file under \`docs/steering/\`
4. The active feature state at \`specs/<feature>/workflow-state.md\`

## Safety

- Do not overwrite existing project files without explicit human approval.
- Keep one branch to one concern.
- Update related specs, docs, state files, and PR text in the same branch.
- Run the relevant verification before pushing.
- If implementation reveals a missing requirement, update the spec before changing code.
`;
}

function renderClaude(): string {
  return `# CLAUDE.md

Entry point for Claude Code in this project.

## Primary Context

@AGENTS.md
@memory/constitution.md
@docs/steering/README.md

## Specorator

Use the installed Specorator plugin for slash commands, agents, and skills.

- Start a feature with \`/spec:start <feature-slug>\`.
- Use \`/scaffold:start <slug>\` for source-led onboarding.
- Use \`/stock-taking:start <slug>\` for brownfield inventory.
- Keep workflow state under \`specs/<feature-slug>/workflow-state.md\`.

Do not copy plugin internals into this repository unless the project intentionally vendors them.
`;
}

function renderReport(report: InitProjectReport): string {
  const created = report.created.length ? report.created.map((p) => `- \`${p}\``).join("\n") : "- None";
  const skipped = report.skipped.length ? report.skipped.map((p) => `- \`${p}\``).join("\n") : "- None";
  return `# Specorator Install Report

Target: \`${report.targetRoot}\`

## Created

${created}

## Skipped Existing Paths

${skipped}

Skipped paths were left untouched. Merge Specorator guidance into existing files manually when appropriate.
`;
}

function walkFiles(start: string): string[] {
  const out: string[] = [];
  function walk(current: string): void {
    const entries = fs
      .readdirSync(current, { withFileTypes: true })
      .sort((a, b) => a.name.localeCompare(b.name));
    for (const entry of entries) {
      const full = path.join(current, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (entry.isFile()) out.push(full);
    }
  }
  walk(start);
  return out;
}
