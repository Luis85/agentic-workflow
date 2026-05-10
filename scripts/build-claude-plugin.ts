import fs from "node:fs";
import path from "node:path";
import { failIfErrors, readText, relativeToRoot, repoRoot, toPosix, writeText } from "./lib/repo.js";

type CopyPlan = {
  source: string;
  target: string;
  subdir: string;
  remapRel?: (rel: string) => string;
};

type FileCopyPlan = {
  source: string;
  target: string;
  subfile: string;
};

// Strip leading "specorator/" so commands/specorator/init.md → commands/init.md in the plugin,
// preventing the double-namespace /specorator:specorator:init that the plugin prefix would produce.
function commandsRemapRel(rel: string): string {
  const specoPrefix = "specorator" + path.sep;
  return rel.startsWith(specoPrefix) ? rel.slice(specoPrefix.length) : rel;
}

type ParsedArgs = {
  pluginRoot: string;
  checkOnly: boolean;
};

function parseArgs(argv: readonly string[]): ParsedArgs {
  const defaults: ParsedArgs = {
    pluginRoot: path.join(repoRoot, "claude-plugin", "specorator"),
    checkOnly: false,
  };

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--check") {
      defaults.checkOnly = true;
      continue;
    }
    if (arg === "--out") {
      const value = argv[i + 1];
      if (value === undefined || value === "" || value.startsWith("--")) {
        throw new Error("`--out` requires a non-empty directory path");
      }
      defaults.pluginRoot = path.isAbsolute(value) ? value : path.resolve(repoRoot, value);
      i += 1;
      continue;
    }
    if (arg.startsWith("--out=")) {
      const value = arg.slice("--out=".length);
      if (value === "") throw new Error("`--out=` requires a non-empty directory path");
      defaults.pluginRoot = path.isAbsolute(value) ? value : path.resolve(repoRoot, value);
      continue;
    }
  }

  return defaults;
}

let parsedArgs: ParsedArgs;
try {
  parsedArgs = parseArgs(process.argv.slice(2));
} catch (err) {
  console.error(`build:claude-plugin: ${(err as Error).message}`);
  process.exit(1);
}

const { pluginRoot, checkOnly } = parsedArgs;
const manifestPath = path.join(pluginRoot, ".claude-plugin", "plugin.json");
const copyPlans: CopyPlan[] = [
  { source: ".claude/agents", target: "claude-plugin/specorator/agents", subdir: "agents" },
  { source: ".claude/skills", target: "claude-plugin/specorator/skills", subdir: "skills" },
  { source: ".claude/commands", target: "claude-plugin/specorator/commands", subdir: "commands", remapRel: commandsRemapRel },
];

const fileCopyPlans: FileCopyPlan[] = [
  { source: ".mcp.json", target: "claude-plugin/specorator/.mcp.json", subfile: ".mcp.json" },
];

if (checkOnly && !fs.existsSync(pluginRoot)) {
  failIfErrors([`plugin root missing: ${toPosix(path.relative(repoRoot, pluginRoot))}`], "build:claude-plugin");
}

const errors: string[] = [];
for (const plan of copyPlans) {
  if (checkOnly) {
    compareTrees(plan);
  } else {
    copyTree(plan);
  }
}

for (const plan of fileCopyPlans) {
  if (checkOnly) {
    compareFile(plan);
  } else {
    copyFile(plan);
  }
}

if (checkOnly) {
  compareManifest();
} else {
  writeManifest();
}

if (checkOnly) {
  failIfErrors(errors, "build:claude-plugin");
  process.exit(0);
}

console.log(`build:claude-plugin: copied canonical Claude assets into ${toPosix(path.relative(repoRoot, pluginRoot)) || pluginRoot}`);

function buildExpectedManifest(): string {
  const pkgPath = path.join(repoRoot, "package.json");
  const pkg = JSON.parse(readText(pkgPath)) as { version?: unknown };
  if (typeof pkg.version !== "string" || pkg.version.trim() === "") {
    failIfErrors([`package.json#version missing or empty (${toPosix(path.relative(repoRoot, pkgPath))})`], "build:claude-plugin");
  }
  const manifest = {
    name: "specorator",
    version: pkg.version as string,
    description: "Spec-driven agentic software development workflow for Claude Code.",
    author: { name: "Luis Mendez" },
    repository: "https://github.com/Luis85/agentic-workflow",
    license: "MIT",
  };
  return `${JSON.stringify(manifest, null, 2)}\n`;
}

function writeManifest(): void {
  fs.mkdirSync(path.dirname(manifestPath), { recursive: true });
  writeText(manifestPath, buildExpectedManifest());
}

function compareManifest(): void {
  const expected = buildExpectedManifest();
  if (!fs.existsSync(manifestPath)) {
    errors.push(`claude-plugin/specorator/.claude-plugin/plugin.json missing; run npm run build:claude-plugin`);
    return;
  }
  const actual = readText(manifestPath).replace(/\r\n/g, "\n");
  if (actual !== expected) {
    errors.push(
      `claude-plugin/specorator/.claude-plugin/plugin.json is out of date (version drift or shape change); run npm run build:claude-plugin`,
    );
  }
}

function copyFile(plan: FileCopyPlan): void {
  const sourcePath = path.join(repoRoot, plan.source);
  const targetPath = path.join(pluginRoot, plan.subfile);
  if (!fs.existsSync(sourcePath)) {
    failIfErrors([`source file missing: ${plan.source}`], "build:claude-plugin");
  }
  fs.mkdirSync(path.dirname(targetPath), { recursive: true });
  writeText(targetPath, readText(sourcePath).replace(/\r\n/g, "\n"));
}

function compareFile(plan: FileCopyPlan): void {
  const sourcePath = path.join(repoRoot, plan.source);
  const targetPath = path.join(pluginRoot, plan.subfile);
  if (!fs.existsSync(sourcePath)) {
    errors.push(`source file missing: ${plan.source}`);
    return;
  }
  if (!fs.existsSync(targetPath)) {
    errors.push(`${plan.target} missing generated copy from ${plan.source}; run npm run build:claude-plugin`);
    return;
  }
  const sourceText = readText(sourcePath).replace(/\r\n/g, "\n");
  const targetText = readText(targetPath).replace(/\r\n/g, "\n");
  if (sourceText !== targetText) {
    errors.push(`${plan.target} is out of date; run npm run build:claude-plugin`);
  }
}

function copyTree(plan: CopyPlan): void {
  const sourceRoot = path.join(repoRoot, plan.source);
  const targetRoot = path.join(pluginRoot, plan.subdir);
  fs.rmSync(targetRoot, { recursive: true, force: true });
  fs.mkdirSync(targetRoot, { recursive: true });

  for (const sourcePath of walkFiles(sourceRoot)) {
    const rel = path.relative(sourceRoot, sourcePath);
    const targetRel = plan.remapRel ? plan.remapRel(rel) : rel;
    const targetPath = path.join(targetRoot, targetRel);
    fs.mkdirSync(path.dirname(targetPath), { recursive: true });
    writeText(targetPath, pluginTextFor(sourcePath, targetPath));
  }
}

function compareTrees(plan: CopyPlan): void {
  const sourceRoot = path.join(repoRoot, plan.source);
  const targetRoot = path.join(pluginRoot, plan.subdir);
  const sourceFiles = relativeFileSet(sourceRoot);
  const targetFiles = relativeFileSet(targetRoot);

  // Build source-rel → target-rel map, applying any remapping.
  const sourceToTarget = new Map(
    sourceFiles.map((rel) => [rel, plan.remapRel ? plan.remapRel(rel) : rel] as [string, string]),
  );
  const expectedTargetRels = new Set(sourceToTarget.values());

  // Stale: target files with no corresponding source.
  for (const targetRel of targetFiles) {
    if (!expectedTargetRels.has(targetRel)) {
      errors.push(`${plan.target}/${toPosix(targetRel)} has no source file under ${plan.source}`);
    }
  }

  // Missing or out-of-date: check each source → target pair.
  for (const [sourceRel, targetRel] of sourceToTarget) {
    const sourcePath = path.join(sourceRoot, sourceRel);
    const targetPath = path.join(targetRoot, targetRel);
    if (!targetFiles.includes(targetRel)) {
      errors.push(`${plan.target}/${toPosix(targetRel)} missing generated copy from ${plan.source}/${toPosix(sourceRel)}`);
      continue;
    }
    const sourceText = pluginTextFor(sourcePath, targetPath);
    const targetText = readText(targetPath).replace(/\r\n/g, "\n");
    if (sourceText !== targetText) {
      errors.push(`${plan.target}/${toPosix(targetRel)} is out of date; run npm run build:claude-plugin`);
    }
  }
}

function pluginTextFor(sourcePath: string, targetPath: string): string {
  const text = readText(sourcePath).replace(/\r\n/g, "\n");
  if (!sourcePath.endsWith(".md")) return text;
  return text.replace(/\]\(([^)]+)\)/g, (match: string, rawTarget: string) => {
    const rewritten = rewriteMarkdownTarget(rawTarget, sourcePath, targetPath);
    return rewritten ? `](${rewritten})` : match;
  });
}

function rewriteMarkdownTarget(rawTarget: string, sourcePath: string, targetPath: string): string | null {
  if (
    rawTarget.startsWith("#") ||
    rawTarget.startsWith("http://") ||
    rawTarget.startsWith("https://") ||
    rawTarget.startsWith("mailto:") ||
    rawTarget.startsWith("app:") ||
    rawTarget.startsWith("plugin:") ||
    rawTarget.startsWith("/") ||
    rawTarget.includes("$")
  ) {
    return null;
  }

  const [filePart, anchor = ""] = rawTarget.split("#", 2);
  if (!filePart || filePart.startsWith("<")) return null;

  const sourceTarget = path.resolve(path.dirname(sourcePath), filePart);
  const mappedTarget = mapSourceTargetToPlugin(sourceTarget);
  let rel = toPosix(path.relative(path.dirname(targetPath), mappedTarget));
  if (!rel.startsWith(".")) rel = `./${rel}`;
  if (filePart.endsWith("/") && !rel.endsWith("/")) rel = `${rel}/`;
  return anchor ? `${rel}#${anchor}` : rel;
}

function mapSourceTargetToPlugin(sourceTarget: string): string {
  const mappings = [
    { source: path.join(repoRoot, ".claude", "agents"), target: path.join(pluginRoot, "agents"), remapRel: undefined as ((rel: string) => string) | undefined },
    { source: path.join(repoRoot, ".claude", "skills"), target: path.join(pluginRoot, "skills"), remapRel: undefined as ((rel: string) => string) | undefined },
    { source: path.join(repoRoot, ".claude", "commands"), target: path.join(pluginRoot, "commands"), remapRel: commandsRemapRel },
  ];

  for (const mapping of mappings) {
    const relative = path.relative(mapping.source, sourceTarget);
    if (!relative.startsWith("..") && !path.isAbsolute(relative)) {
      const remapped = mapping.remapRel ? mapping.remapRel(relative) : relative;
      return path.join(mapping.target, remapped);
    }
  }

  return sourceTarget;
}

function relativeFileSet(root: string): string[] {
  if (!fs.existsSync(root)) return [];
  return walkFiles(root).map((filePath) => path.relative(root, filePath));
}

function walkFiles(root: string): string[] {
  const results: string[] = [];
  if (!fs.existsSync(root)) return results;

  function walk(current: string): void {
    for (const entry of fs.readdirSync(current, { withFileTypes: true })) {
      const filePath = path.join(current, entry.name);
      if (entry.isDirectory()) {
        walk(filePath);
        continue;
      }
      if (entry.isFile() && entry.name !== "README.md") results.push(filePath);
    }
  }

  walk(root);
  return results.sort((a, b) => relativeToRoot(a).localeCompare(relativeToRoot(b)));
}
