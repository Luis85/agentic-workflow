import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { test, expect } from "vitest";

const repoRoot = process.cwd();
const buildScript = path.join(repoRoot, "scripts", "build-claude-plugin.ts");
const checkScript = path.join(repoRoot, "scripts", "check-claude-plugin.ts");

const mcpFixture = '{\n  "mcpServers": {\n    "github": {\n      "type": "http",\n      "url": "https://api.githubcopilot.com/mcp/"\n    }\n  }\n}\n';

test("build:claude-plugin copies canonical Claude assets into plugin package", () => {
  const root = makeFixtureRoot();
  try {
    write(root, "package.json", JSON.stringify({ name: "fixture", version: "9.9.9" }));
    write(root, ".claude/agents/dev.md", "# Dev\n\nSee [constitution](../../memory/constitution.md).\n");
    write(root, ".claude/skills/verify/SKILL.md", "# Verify\n");
    write(root, ".claude/commands/spec/start.md", "# Start\n");
    write(root, ".mcp.json", mcpFixture);
    write(root, "claude-plugin/specorator/.claude-plugin/plugin.json", "{}\n");
    write(root, "claude-plugin/specorator/README.md", "# Plugin\n");

    const result = runScript(buildScript, root);
    expect(result.status).toBe(0);
    expect(read(root, "claude-plugin/specorator/agents/dev.md")).toBe(
      "# Dev\n\nSee [constitution](../../../memory/constitution.md).\n",
    );
    expect(read(root, "claude-plugin/specorator/skills/verify/SKILL.md")).toBe("# Verify\n");
    expect(read(root, "claude-plugin/specorator/commands/spec/start.md")).toBe("# Start\n");
    expect(read(root, "claude-plugin/specorator/.mcp.json")).toBe(mcpFixture);
    const manifest = JSON.parse(read(root, "claude-plugin/specorator/.claude-plugin/plugin.json"));
    expect(manifest.version).toBe("9.9.9");
    expect(manifest.name).toBe("specorator");
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test("build:claude-plugin --check reports drift for plugin .mcp.json", () => {
  const root = makeFixtureRoot();
  try {
    write(root, "package.json", JSON.stringify({ name: "fixture", version: "9.9.9" }));
    write(root, ".claude/agents/dev.md", "# Dev\n");
    write(root, ".claude/skills/verify/SKILL.md", "# Verify\n");
    write(root, ".claude/commands/spec/start.md", "# Start\n");
    write(root, ".mcp.json", mcpFixture);
    write(root, "claude-plugin/specorator/.claude-plugin/plugin.json", "{}\n");
    write(root, "claude-plugin/specorator/README.md", "# Plugin\n");

    expect(runScript(buildScript, root).status).toBe(0);
    write(root, "claude-plugin/specorator/.mcp.json", '{"mcpServers": {}}\n');

    const result = runScript(buildScript, root, ["--check"]);
    expect(result.status).toBe(1);
    expect(result.stderr).toContain("claude-plugin/specorator/.mcp.json is out of date");
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test("build:claude-plugin --check reports generated package drift", () => {
  const root = makeFixtureRoot();
  try {
    write(root, "package.json", JSON.stringify({ name: "fixture", version: "9.9.9" }));
    write(root, ".claude/agents/dev.md", "# Dev\n");
    write(root, ".claude/skills/verify/SKILL.md", "# Verify\n");
    write(root, ".claude/commands/spec/start.md", "# Start\n");
    write(root, ".mcp.json", mcpFixture);
    write(root, "claude-plugin/specorator/.claude-plugin/plugin.json", "{}\n");
    write(root, "claude-plugin/specorator/README.md", "# Plugin\n");

    expect(runScript(buildScript, root).status).toBe(0);
    write(root, "claude-plugin/specorator/agents/dev.md", "# Drift\n");

    const result = runScript(buildScript, root, ["--check"]);
    expect(result.status).toBe(1);
    expect(result.stderr).toContain("is out of date");
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test("build:claude-plugin --check reports plugin manifest drift when version is stale", () => {
  const root = makeFixtureRoot();
  try {
    write(root, "package.json", JSON.stringify({ name: "fixture", version: "9.9.9" }));
    write(root, ".claude/agents/dev.md", "# Dev\n");
    write(root, ".claude/skills/verify/SKILL.md", "# Verify\n");
    write(root, ".claude/commands/spec/start.md", "# Start\n");
    write(root, ".mcp.json", mcpFixture);
    write(root, "claude-plugin/specorator/.claude-plugin/plugin.json", "{}\n");
    write(root, "claude-plugin/specorator/README.md", "# Plugin\n");

    expect(runScript(buildScript, root).status).toBe(0);
    write(root, "package.json", JSON.stringify({ name: "fixture", version: "9.9.10" }));

    const result = runScript(buildScript, root, ["--check"]);
    expect(result.status).toBe(1);
    expect(result.stderr).toContain("plugin.json is out of date");
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test("check:claude-plugin validates manifest, marketplace, and generated directories", () => {
  const root = makeFixtureRoot();
  try {
    seedCheckFixture(root);
    expect(runScript(buildScript, root).status).toBe(0);

    const result = runScript(checkScript, root);
    expect(result.status, `stdout:\n${result.stdout}\nstderr:\n${result.stderr}`).toBe(0);
    expect(result.stdout).toContain("check:claude-plugin: ok");
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test("check:claude-plugin rejects a drifted bundle (Codex P2 on PR #478)", () => {
  const root = makeFixtureRoot();
  try {
    seedCheckFixture(root);
    expect(runScript(buildScript, root).status).toBe(0);
    // Hand-edit one generated file so the bundle drifts from canonical
    // sources. The all-or-nothing presence gate accepts this (all 5
    // generated paths still present), but the byte-level drift check
    // re-runs build:claude-plugin --check and surfaces the divergence.
    write(root, "claude-plugin/specorator/agents/dev.md", "# Dev (hand-edited)\n");

    const result = runScript(checkScript, root);
    expect(result.status).toBe(1);
    expect(result.stderr).toContain("drifted from canonical .claude sources");
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test("check:claude-plugin passes on a clean checkout with no generated bundle (ADR-0043)", () => {
  const root = makeFixtureRoot();
  try {
    write(root, ".claude-plugin/marketplace.json", JSON.stringify(marketplaceFixture()));
    write(
      root,
      "claude-plugin/specorator/README.md",
      ["---", 'title: "Plugin"', 'folder: "claude-plugin/specorator"', 'description: "Plugin package."', "entry_point: true", "---", "", "# Plugin"].join("\n"),
    );
    write(root, "claude-plugin/specorator/hooks/hooks.json", JSON.stringify(hooksFixture()));
    write(root, "claude-plugin/specorator/settings.json", JSON.stringify({ agent: "orchestrator" }));

    const result = runScript(checkScript, root);
    expect(result.status).toBe(0);
    expect(result.stdout).toContain("check:claude-plugin: ok");
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test("check:claude-plugin rejects a partial bundle (ADR-0043)", () => {
  const root = makeFixtureRoot();
  try {
    write(root, ".claude-plugin/marketplace.json", JSON.stringify(marketplaceFixture()));
    write(
      root,
      "claude-plugin/specorator/README.md",
      ["---", 'title: "Plugin"', 'folder: "claude-plugin/specorator"', 'description: "Plugin package."', "entry_point: true", "---", "", "# Plugin"].join("\n"),
    );
    // Three of five generated artifacts present, two missing — a partial
    // bundle that the conditional-presence gate (Codex P2 on PR #478) must
    // reject rather than silently pass.
    write(
      root,
      "claude-plugin/specorator/.claude-plugin/plugin.json",
      JSON.stringify({
        name: "specorator",
        version: "0.6.0",
        description: "Spec-driven workflow.",
        repository: "https://github.com/Luis85/agentic-workflow",
        license: "MIT",
      }),
    );
    write(root, "claude-plugin/specorator/.mcp.json", mcpFixture);
    write(root, "claude-plugin/specorator/agents/dev.md", "# Dev\n");
    // skills/ and commands/ deliberately omitted.

    const result = runScript(checkScript, root);
    expect(result.status).toBe(1);
    expect(result.stderr).toContain("partial bundle detected");
    expect(result.stderr).toContain("skills");
    expect(result.stderr).toContain("commands");
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test("check:claude-plugin rejects a marketplace source that is not git-subdir (ADR-0043)", () => {
  const root = makeFixtureRoot();
  try {
    write(
      root,
      ".claude-plugin/marketplace.json",
      JSON.stringify({
        name: "specorator-marketplace",
        plugins: [{ name: "specorator", source: "./claude-plugin/specorator" }],
      }),
    );
    write(
      root,
      "claude-plugin/specorator/README.md",
      ["---", 'title: "Plugin"', 'folder: "claude-plugin/specorator"', 'description: "Plugin package."', "entry_point: true", "---", "", "# Plugin"].join("\n"),
    );

    const result = runScript(checkScript, root);
    expect(result.status).toBe(1);
    expect(result.stderr).toContain("git-subdir");
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

function seedCheckFixture(root: string): void {
  // Canonical sources — what build:claude-plugin reads.
  write(root, "package.json", JSON.stringify({ name: "fixture", version: "9.9.9" }));
  write(root, ".claude/agents/dev.md", "# Dev\n");
  write(root, ".claude/skills/verify/SKILL.md", "# Verify\n");
  write(root, ".claude/commands/spec/start.md", "# Start\n");
  write(root, ".mcp.json", mcpFixture);
  // Plugin-shape committed files that build:claude-plugin does NOT touch.
  write(root, ".claude-plugin/marketplace.json", JSON.stringify(marketplaceFixture()));
  write(
    root,
    "claude-plugin/specorator/README.md",
    ["---", 'title: "Plugin"', 'folder: "claude-plugin/specorator"', 'description: "Plugin package."', "entry_point: true", "---", "", "# Plugin"].join("\n"),
  );
  write(root, "claude-plugin/specorator/hooks/hooks.json", JSON.stringify(hooksFixture()));
  write(root, "claude-plugin/specorator/settings.json", JSON.stringify({ agent: "orchestrator" }));
  // Placeholder plugin.json so build:claude-plugin's compareManifest sees the
  // generated tree's parent dir already exists.
  write(root, "claude-plugin/specorator/.claude-plugin/plugin.json", "{}\n");
}

function marketplaceFixture() {
  return {
    name: "specorator-marketplace",
    plugins: [
      {
        name: "specorator",
        category: "development",
        source: {
          source: "git-subdir",
          url: "https://github.com/Luis85/agentic-workflow.git",
          path: "claude-plugin/specorator",
          ref: "dist/claude-plugin",
        },
      },
    ],
  };
}

function hooksFixture() {
  return {
    hooks: {
      SessionStart: [
        {
          matcher: "*",
          hooks: [{ type: "command", command: "echo ok" }],
        },
      ],
      PreToolUse: [
        {
          matcher: "Bash",
          hooks: [{ type: "command", command: "python3 -c 'import sys; sys.exit(2)'" }],
        },
      ],
    },
  };
}

function makeFixtureRoot(): string {
  return fs.mkdtempSync(path.join(os.tmpdir(), "claude-plugin-fixture-"));
}

function write(root: string, rel: string, text: string): void {
  const filePath = path.join(root, rel);
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, text, "utf8");
}

function read(root: string, rel: string): string {
  return fs.readFileSync(path.join(root, rel), "utf8");
}

function runScript(script: string, root: string, args: string[] = []) {
  return spawnSync(process.execPath, ["--import", "tsx", script, ...args], {
    cwd: repoRoot,
    encoding: "utf8",
    env: { ...process.env, SPECORATOR_ROOT: root },
    windowsHide: true,
  });
}
