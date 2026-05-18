import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";
import { failIfErrors, parseSimpleYaml, readText, repoRoot, walkFiles } from "./lib/repo.js";

const scriptsDir = path.dirname(fileURLToPath(import.meta.url));

type PluginManifest = {
  $schema?: unknown;
  name?: unknown;
  version?: unknown;
  description?: unknown;
  repository?: unknown;
  license?: unknown;
};

type Marketplace = {
  name?: unknown;
  plugins?: unknown;
};

type MarketplaceSource = {
  source?: unknown;
  url?: unknown;
  path?: unknown;
  ref?: unknown;
};

const pluginRoot = path.join(repoRoot, "claude-plugin", "specorator");
const manifestPath = path.join(pluginRoot, ".claude-plugin", "plugin.json");
const marketplacePath = path.join(repoRoot, ".claude-plugin", "marketplace.json");
const errors: string[] = [];

// Structural checks against canonical/committed sources always run.
checkMarketplace();
checkPluginReadme();
checkPluginHooks();
checkPluginSettings();
warnMissingSkillDescriptions();

// Generated-output checks (per ADR-0043) gate as a single all-or-nothing
// group. The bundle is gitignored on develop/main and produced by the CI
// publish workflow; a clean checkout validates without a prior local
// `npm run build:claude-plugin`. When a contributor has built the bundle
// locally (e.g. for `claude --plugin-dir` smoke-test), the full shape is
// required — partial bundles (e.g. someone deleted `agents/` after a
// build) fail closed instead of silently passing (Codex P2 on PR #478).
const generatedPaths = collectGeneratedPaths();
const presentCount = generatedPaths.filter((p) => fs.existsSync(p.path)).length;
if (presentCount > 0 && presentCount < generatedPaths.length) {
  for (const p of generatedPaths) {
    if (!fs.existsSync(p.path)) {
      errors.push(`${p.label} missing — partial bundle detected; run npm run build:claude-plugin to refresh, or delete the bundle entirely`);
    }
  }
} else if (presentCount === generatedPaths.length) {
  checkPluginManifest();
  checkPluginMcpJson();
  checkGeneratedDirectories();
  // Bundle is fully built — also verify it has not drifted from canonical
  // .claude/{agents,skills,commands}/ + .mcp.json sources. Per ADR-0043 the
  // verify gate does not require a built bundle, so the drift check no
  // longer runs unconditionally from the package.json `check:claude-plugin`
  // script. But when a contributor HAS built the bundle locally (e.g. for
  // `claude --plugin-dir` smoke-test), shape-only validation lets stale or
  // hand-edited bundles pass even though they will diverge from what the CI
  // publish workflow rebuilds (Codex P2 on PR #478). Run the byte-level
  // comparison here only when the full bundle is present.
  checkBundleDrift();
}

failIfErrors(errors, "check:claude-plugin");

function checkBundleDrift(): void {
  // Resolve the build script via the same `repoRoot` the structural checks
  // use (honours `SPECORATOR_ROOT` for the test harness). Leave `cwd`
  // unset so node + tsx resolve against the parent process's cwd — that
  // is the actual install root in both production and the test harness,
  // which is where `node_modules/tsx` lives. `SPECORATOR_ROOT` propagates
  // through `env` so the spawned build-claude-plugin reads sources from
  // the fixture rather than the real repo.
  // Resolve the build script via this file's on-disk location, not via
  // `repoRoot`. `repoRoot` honours `SPECORATOR_ROOT` and points at the
  // test fixture; the actual `build-claude-plugin.ts` always sits next to
  // this file in the real install.
  const buildScript = path.join(scriptsDir, "build-claude-plugin.ts");
  const result = spawnSync(process.execPath, ["--import", "tsx", buildScript, "--check"], {
    encoding: "utf8",
    env: process.env,
    windowsHide: true,
  });
  if (result.status === 0) return;
  const message = (result.stderr || result.stdout || "").trim();
  if (message) {
    errors.push(`claude-plugin/specorator/ has drifted from canonical .claude sources; run npm run build:claude-plugin to refresh:\n${message}`);
  } else {
    errors.push("claude-plugin/specorator/ has drifted from canonical .claude sources; run npm run build:claude-plugin to refresh");
  }
}

function collectGeneratedPaths(): Array<{ path: string; label: string }> {
  return [
    { path: manifestPath, label: "claude-plugin/specorator/.claude-plugin/plugin.json" },
    { path: path.join(pluginRoot, ".mcp.json"), label: "claude-plugin/specorator/.mcp.json" },
    { path: path.join(pluginRoot, "agents"), label: "claude-plugin/specorator/agents/" },
    { path: path.join(pluginRoot, "skills"), label: "claude-plugin/specorator/skills/" },
    { path: path.join(pluginRoot, "commands"), label: "claude-plugin/specorator/commands/" },
  ];
}

function checkPluginManifest(): void {
  const manifest = readJson<PluginManifest>(manifestPath, "plugin manifest");
  if (!manifest) return;

  requireString(manifest.$schema, "claude-plugin/specorator/.claude-plugin/plugin.json $schema");
  requireString(manifest.name, "claude-plugin/specorator/.claude-plugin/plugin.json name");
  requireString(manifest.version, "claude-plugin/specorator/.claude-plugin/plugin.json version");
  requireString(manifest.description, "claude-plugin/specorator/.claude-plugin/plugin.json description");
  requireString(manifest.repository, "claude-plugin/specorator/.claude-plugin/plugin.json repository");
  requireString(manifest.license, "claude-plugin/specorator/.claude-plugin/plugin.json license");

  if (manifest.name !== "specorator") {
    errors.push("claude-plugin/specorator/.claude-plugin/plugin.json name must be specorator");
  }
}

function checkMarketplace(): void {
  const marketplace = readJson<Marketplace>(marketplacePath, "Claude plugin marketplace");
  if (!marketplace) return;
  if (!Array.isArray(marketplace.plugins)) {
    errors.push(".claude-plugin/marketplace.json plugins must be an array");
    return;
  }

  const specorator = marketplace.plugins.find((plugin) => {
    if (!plugin || typeof plugin !== "object") return false;
    return (plugin as Record<string, unknown>)["name"] === "specorator";
  }) as Record<string, unknown> | undefined;

  if (!specorator) {
    errors.push(".claude-plugin/marketplace.json must include a specorator plugin entry");
    return;
  }

  if (typeof specorator["category"] !== "string" || !(specorator["category"] as string).trim()) {
    errors.push(".claude-plugin/marketplace.json specorator entry must have a non-empty category string");
  }

  // ADR-0043 — source must be a git-subdir object pinning ref to dist/claude-plugin.
  const source = specorator["source"];
  if (!source || typeof source !== "object" || Array.isArray(source)) {
    errors.push(".claude-plugin/marketplace.json specorator source must be an object (ADR-0043 git-subdir)");
    return;
  }
  const src = source as MarketplaceSource;
  if (src.source !== "git-subdir") {
    errors.push(".claude-plugin/marketplace.json specorator source.source must be 'git-subdir' (ADR-0043)");
  }
  if (src.url !== "https://github.com/Luis85/agentic-workflow.git") {
    errors.push(".claude-plugin/marketplace.json specorator source.url must be https://github.com/Luis85/agentic-workflow.git");
  }
  if (src.path !== "claude-plugin/specorator") {
    errors.push(".claude-plugin/marketplace.json specorator source.path must be claude-plugin/specorator");
  }
  if (src.ref !== "dist/claude-plugin") {
    errors.push(".claude-plugin/marketplace.json specorator source.ref must be dist/claude-plugin (ADR-0043)");
  }
}

function checkPluginReadme(): void {
  const readmePath = path.join(pluginRoot, "README.md");
  if (!fs.existsSync(readmePath)) {
    errors.push("claude-plugin/specorator/README.md missing");
    return;
  }

  const text = readText(readmePath);
  if (!text.startsWith("---\n")) {
    errors.push("claude-plugin/specorator/README.md missing folder frontmatter");
    return;
  }

  const end = text.indexOf("\n---\n", 4);
  if (end === -1) {
    errors.push("claude-plugin/specorator/README.md has unterminated frontmatter");
    return;
  }

  // @internal: parsing raw text snippet — readArtifact does not apply
  const frontmatter = parseSimpleYaml(text.slice(4, end));
  for (const key of ["title", "folder", "description", "entry_point"]) {
    if (!(key in frontmatter)) errors.push(`claude-plugin/specorator/README.md missing frontmatter key: ${key}`);
  }
}

function checkPluginMcpJson(): void {
  const mcpPath = path.join(pluginRoot, ".mcp.json");
  const parsed = readJson<{ mcpServers?: unknown }>(mcpPath, "plugin .mcp.json");
  if (!parsed) return;
  if (!parsed.mcpServers || typeof parsed.mcpServers !== "object") {
    errors.push("claude-plugin/specorator/.mcp.json must define an mcpServers object");
  }
}

function checkGeneratedDirectories(): void {
  for (const rel of ["agents", "skills", "commands"]) {
    const dir = path.join(pluginRoot, rel);
    if (!fs.statSync(dir).isDirectory()) {
      errors.push(`claude-plugin/specorator/${rel} exists but is not a directory`);
      continue;
    }
    if (countFiles(dir) === 0) errors.push(`claude-plugin/specorator/${rel}/ is empty`);
  }
}

function readJson<T>(filePath: string, label: string): T | null {
  if (!fs.existsSync(filePath)) {
    errors.push(`${label} missing: ${path.relative(repoRoot, filePath)}`);
    return null;
  }

  try {
    return JSON.parse(readText(filePath)) as T;
  } catch (err) {
    errors.push(`${label} is invalid JSON: ${err instanceof Error ? err.message : String(err)}`);
    return null;
  }
}

function requireString(value: unknown, label: string): void {
  if (typeof value !== "string" || value.trim() === "") errors.push(`${label} must be a non-empty string`);
}

function countFiles(root: string): number {
  let count = 0;
  for (const entry of fs.readdirSync(root, { withFileTypes: true })) {
    if (entry.isFile()) count += 1;
    if (entry.isDirectory()) count += countFiles(path.join(root, entry.name));
  }
  return count;
}

function checkPluginHooks(): void {
  const hooksPath = path.join(pluginRoot, "hooks", "hooks.json");
  const hooksJson = readJson<{ hooks?: Record<string, unknown> }>(hooksPath, "claude-plugin/specorator/hooks/hooks.json");
  if (!hooksJson) return;
  if (!hooksJson.hooks?.["PreToolUse"]) {
    errors.push("claude-plugin/specorator/hooks/hooks.json must define PreToolUse (branch guard requires it)");
  }

  // Extract command strings only from Bash-matcher PreToolUse hooks to
  // avoid false positives from non-Bash hooks that happen to mention
  // sys.exit(2) in a non-command field.
  const preToolUseHooks = hooksJson.hooks?.["PreToolUse"];
  const bashCommands: string[] = Array.isArray(preToolUseHooks)
    ? preToolUseHooks
        .filter((h: unknown): h is Record<string, unknown> =>
          !!h && typeof h === "object" && !Array.isArray(h) &&
          (h as Record<string, unknown>)["matcher"] === "Bash"
        )
        .flatMap((h) => {
          const inner = h["hooks"];
          return Array.isArray(inner)
            ? inner
                .filter((ih: unknown): ih is Record<string, unknown> =>
                  !!ih && typeof ih === "object"
                )
                .map((ih) => (typeof ih["command"] === "string" ? ih["command"] : ""))
            : [];
        })
    : [];

  // PreToolUse must use sys.exit(2) for blocking semantics — catches absent,
  // empty, and wrong-exit-code commands in one check.
  if (!bashCommands.some((cmd) => cmd.includes("sys.exit(2)"))) {
    errors.push("hooks/hooks.json: PreToolUse branch guard must use sys.exit(2) for blocking semantics");
  }

  // Verify no swallowed-failure suffix: `|| exit N` after the hook command
  // would neutralise sys.exit(2) blocking semantics and allow commits on
  // protected branches to pass through silently.
  if (bashCommands.some((cmd) => /\|\|\s*exit\s+\d/.test(cmd))) {
    errors.push(
      "claude-plugin/specorator/hooks/hooks.json PreToolUse branch guard must not end with || exit <N> — " +
        "this swallows the blocking exit code and neutralises branch protection"
    );
  }
}

function checkPluginSettings(): void {
  const settingsPath = path.join(pluginRoot, "settings.json");
  const settings = readJson<Record<string, unknown>>(settingsPath, "claude-plugin/specorator/settings.json");
  if (!settings) return;
  if (typeof settings["agent"] !== "string" || !(settings["agent"] as string).trim()) {
    errors.push("claude-plugin/specorator/settings.json must have a non-empty agent string field");
  }
}

function warnMissingSkillDescriptions(): void {
  const skillsDir = path.join(repoRoot, ".claude", "skills");
  if (!fs.existsSync(skillsDir)) return;
  if (!fs.statSync(skillsDir).isDirectory()) return;
  const skillsDirRel = path.relative(repoRoot, skillsDir);
  for (const skillPath of walkFiles(skillsDirRel, (f) => path.basename(f) === "SKILL.md")) {
    const text = readText(skillPath);
    if (!text.startsWith("---\n")) {
      console.warn(`[warn] check:claude-plugin: ${path.relative(repoRoot, skillPath)} missing frontmatter (no description:)`);
      continue;
    }
    const endFm = text.indexOf("\n---\n", 4);
    if (endFm === -1) continue;
    const fm = text.slice(4, endFm);
    if (!fm.includes("description:")) {
      console.warn(`[warn] check:claude-plugin: ${path.relative(repoRoot, skillPath)} missing description: in frontmatter`);
    }
  }
}
