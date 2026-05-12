import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { test, expect } from "vitest";
import { validateAgentArtifacts } from "../../scripts/lib/agent-artifacts.js";

// Repeatable dry-run evidence for operational bots (offline-safe, deterministic).
// These tests verify the documented dry-run contract is present and consistent
// across all bots — satisfying issue #343 AC1 (dry-run evidence) and AC2 (drift).

const operationalBotsDir = path.resolve("agents/operational");

function readPrompt(botName: string): string {
  return fs.readFileSync(path.join(operationalBotsDir, botName, "PROMPT.md"), "utf8");
}

function botNames(): string[] {
  return fs.readdirSync(operationalBotsDir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name);
}

test("every operational bot PROMPT.md documents a dry-run section", () => {
  for (const bot of botNames()) {
    const prompt = readPrompt(bot);
    const hasDryRunSection = /^##\s+Dry[‑-]run/m.test(prompt);
    expect(hasDryRunSection, `${bot}/PROMPT.md is missing ## Dry-run mode section`).toBe(true);
  }
});

test("every operational bot dry-run section names the DRY_RUN environment variable", () => {
  for (const bot of botNames()) {
    const prompt = readPrompt(bot);
    const dryRunSectionMatch = prompt.match(/^##\s+Dry[‑-]run[\s\S]*?(?=^##\s|(?![\s\S]))/m);
    expect(dryRunSectionMatch, `${bot}/PROMPT.md dry-run section not found`).not.toBeNull();
    const sectionText = dryRunSectionMatch![0];
    expect(sectionText, `${bot}/PROMPT.md dry-run section must mention DRY_RUN env var`).toContain("DRY_RUN");
  }
});

test("every operational bot PROMPT.md heading matches its directory name", () => {
  for (const bot of botNames()) {
    const prompt = readPrompt(bot);
    const h1Line = prompt.match(/^#\s+(.+)$/m)?.[1];
    expect(h1Line, `${bot}/PROMPT.md is missing an H1 heading`).toBeTruthy();
    const headingSlug = h1Line!.replace(/\s+[—–-]\s.*$/, "").trim();
    expect(headingSlug, `${bot}/PROMPT.md heading does not match directory name`).toBe(bot);
  }
});

test("every operational bot README references PROMPT.md", () => {
  for (const bot of botNames()) {
    const readme = fs.readFileSync(path.join(operationalBotsDir, bot, "README.md"), "utf8");
    expect(readme, `${bot}/README.md must reference PROMPT.md`).toContain("PROMPT.md");
  }
});

test("OP_AGENT_NAME is not raised for H1 dash variants (en dash, hyphen-minus subtitle)", () => {
  const variants = [
    "# my-bot — system prompt",
    "# my-bot – system prompt",
    "# my-bot - system prompt",
    "# my-bot",
  ];
  const sections = [
    "## Role\n\nDoes things.",
    "## Scope this run\n\nAll.",
    "## Process\n\nSteps.",
    "## Hard rules\n\nNone.",
    "## Output\n\nIssue.",
    "## Idempotency\n\nNo-op.",
    "## Failure handling\n\nExit non-zero.",
    "## Dry-run mode\n\nIf DRY_RUN is set, no writes.",
  ].join("\n\n");
  for (const h1 of variants) {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), "agentic-workflow-bot-dash-variant-test-"));
    try {
      fs.mkdirSync(path.join(root, "agents", "operational", "my-bot"), { recursive: true });
      fs.writeFileSync(
        path.join(root, "agents", "operational", "my-bot", "PROMPT.md"),
        `${h1}\n\n${sections}\n`,
        "utf8",
      );
      fs.writeFileSync(
        path.join(root, "agents", "operational", "my-bot", "README.md"),
        "---\nentry_point: true\n---\n# my-bot\n\nSee [PROMPT.md](./PROMPT.md).\n",
        "utf8",
      );
      const errors = validateAgentArtifacts(root);
      const codes = errors.filter((e) => typeof e !== "string").map((e) => e.code);
      expect(codes, `OP_AGENT_NAME raised for H1 variant: ${h1}`).not.toContain("OP_AGENT_NAME");
    } finally {
      fs.rmSync(root, { recursive: true, force: true });
    }
  }
});

test("OP_AGENT_NAME drift is detected when heading mismatches directory", () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "agentic-workflow-bot-name-drift-test-"));
  try {
    fs.mkdirSync(path.join(root, "agents", "operational", "my-bot"), { recursive: true });
    fs.writeFileSync(
      path.join(root, "agents", "operational", "my-bot", "PROMPT.md"),
      [
        "# different-name — system prompt",
        "",
        "## Role\n\nWrong.",
        "## Scope this run\n\nAll.",
        "## Process\n\nSteps.",
        "## Hard rules\n\nNone.",
        "## Output\n\nIssue.",
        "## Idempotency\n\nNo-op.",
        "## Failure handling\n\nExit non-zero.",
        "## Dry-run mode\n\nIf DRY_RUN is set, no writes.",
      ].join("\n\n"),
      "utf8",
    );
    fs.writeFileSync(
      path.join(root, "agents", "operational", "my-bot", "README.md"),
      "---\nentry_point: true\n---\n# my-bot\n\nSee [PROMPT.md](./PROMPT.md).\n",
      "utf8",
    );

    const errors = validateAgentArtifacts(root);
    const codes = errors.filter((e) => typeof e !== "string").map((e) => e.code);
    expect(codes).toContain("OP_AGENT_NAME");
    expect(codes).not.toContain("OP_AGENT_SECTION");
    expect(codes).not.toContain("OP_AGENT_README_REF");
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test("OP_AGENT_SECTION is reported when section heading has extra text (exact-match enforcement)", () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "agentic-workflow-bot-section-exact-test-"));
  try {
    fs.mkdirSync(path.join(root, "agents", "operational", "my-bot"), { recursive: true });
    fs.writeFileSync(
      path.join(root, "agents", "operational", "my-bot", "PROMPT.md"),
      [
        "# my-bot — system prompt",
        "",
        "## Role\n\nDoes things.",
        "## Scope this run\n\nAll.",
        "## Process per PR\n\nSteps.",
        "## Hard rules for this bot\n\nNone.",
        "## Output\n\nIssue.",
        "## Idempotency\n\nNo-op.",
        "## Failure handling\n\nExit non-zero.",
        "## Dry-run mode\n\nIf DRY_RUN is set, no writes.",
      ].join("\n\n"),
      "utf8",
    );
    fs.writeFileSync(
      path.join(root, "agents", "operational", "my-bot", "README.md"),
      "---\nentry_point: true\n---\n# my-bot\n\nSee [PROMPT.md](./PROMPT.md).\n",
      "utf8",
    );

    const errors = validateAgentArtifacts(root);
    const codes = errors.filter((e) => typeof e !== "string").map((e) => e.code);
    expect(codes.filter((c) => c === "OP_AGENT_SECTION").length).toBeGreaterThanOrEqual(2);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test("OP_AGENT_README_REF is reported when README omits PROMPT.md reference", () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "agentic-workflow-bot-readme-ref-test-"));
  try {
    fs.mkdirSync(path.join(root, "agents", "operational", "my-bot"), { recursive: true });
    fs.writeFileSync(
      path.join(root, "agents", "operational", "my-bot", "PROMPT.md"),
      [
        "# my-bot — system prompt",
        "",
        "## Role\n\nDoes things.",
        "## Scope this run\n\nAll.",
        "## Process\n\nSteps.",
        "## Hard rules\n\nNone.",
        "## Output\n\nIssue.",
        "## Idempotency\n\nNo-op.",
        "## Failure handling\n\nExit non-zero.",
        "## Dry-run mode\n\nIf DRY_RUN is set, no writes.",
      ].join("\n\n"),
      "utf8",
    );
    fs.writeFileSync(
      path.join(root, "agents", "operational", "my-bot", "README.md"),
      "---\nentry_point: true\n---\n# my-bot\n\nNo prompt reference here.\n",
      "utf8",
    );

    const errors = validateAgentArtifacts(root);
    const codes = errors.filter((e) => typeof e !== "string").map((e) => e.code);
    expect(codes).toContain("OP_AGENT_README_REF");
    expect(codes).not.toContain("OP_AGENT_NAME");
    expect(codes).not.toContain("OP_AGENT_SECTION");
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});
