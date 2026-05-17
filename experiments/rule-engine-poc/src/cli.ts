#!/usr/bin/env node
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { evaluate } from "./engine.js";
import { renderHtmlReport } from "./html-report.js";
import { loadRulesFromFile } from "./loader.js";
import type { ExtractionFlags, VerdictResult } from "./types.js";

const argv = process.argv.slice(2);

function takeOption(flag: string): string | undefined {
  const i = argv.indexOf(flag);
  if (i === -1) return undefined;
  const value = argv[i + 1];
  // Codex round 13 P2: fail fast when the option has no value (last
  // argv entry) or is followed by another flag. Previously a typo like
  // `rule-engine-poc rules.yaml flags.json --html` would silently
  // proceed with no output, breaking automation that relies on the
  // HTML artifact being present.
  if (value === undefined || value.startsWith("-")) {
    console.error(
      `Missing value for option '${flag}'. Expected: '${flag} <value>'.`,
    );
    process.exit(2);
  }
  argv.splice(i, 2);
  return value;
}

const jsonMode = (() => {
  const i = argv.indexOf("--json");
  if (i === -1) return false;
  argv.splice(i, 1);
  return true;
})();
const quietMode = (() => {
  const i = argv.indexOf("--quiet");
  if (i === -1) return false;
  argv.splice(i, 1);
  return true;
})();
const htmlPath = takeOption("--html");

const [rulesPath, flagsPath] = argv;

if (!rulesPath || !flagsPath) {
  console.error(
    "Usage: rule-engine-poc <rules.yaml> <flags.json> [--json] [--html <path>] [--quiet]",
  );
  process.exit(2);
}

const rules = loadRulesFromFile(rulesPath);
const parsedFlags: unknown = JSON.parse(
  readFileSync(resolve(flagsPath), "utf8"),
);
if (!parsedFlags || typeof parsedFlags !== "object" || Array.isArray(parsedFlags)) {
  const kind =
    parsedFlags === null
      ? "null"
      : Array.isArray(parsedFlags)
        ? "array"
        : typeof parsedFlags;
  console.error(
    `Flags file ${flagsPath} must contain a JSON object (got ${kind})`,
  );
  process.exit(2);
}
const flags = parsedFlags as ExtractionFlags;
const result = evaluate(rules, flags);

if (htmlPath) {
  const abs = resolve(htmlPath);
  mkdirSync(dirname(abs), { recursive: true });
  const html = renderHtmlReport(result, {
    rulesPath,
    flagsPath,
    flags,
    generatedAt: new Date().toISOString(),
  });
  writeFileSync(abs, html, "utf8");
  if (!quietMode) console.error(`HTML report written to ${abs}`);
}

if (jsonMode) {
  console.log(JSON.stringify(result, null, 2));
} else if (!quietMode) {
  printReport(result, rulesPath, flagsPath);
}

// Exit code communicates the verdict to a calling shell / CI.
const exitMap: Record<typeof result.verdict, number> = {
  blocked: 1,
  "needs-attention": 0,
  "ready-to-progress": 0,
  unknown: 0,
};
process.exitCode = exitMap[result.verdict];

function printReport(
  r: VerdictResult,
  rulesPathArg: string,
  flagsPathArg: string,
): void {
  const banner =
    "============================================================";
  console.log("");
  console.log(banner);
  console.log(`  VERDICT: ${r.verdict.toUpperCase()}`);
  console.log(banner);
  console.log("");
  console.log(`  rules:    ${rulesPathArg}`);
  console.log(`  flags:    ${flagsPathArg}`);
  console.log("");

  console.log("  Weighted tally:");
  for (const v of ["blocked", "needs-attention", "ready-to-progress", "unknown"] as const) {
    console.log(`    ${v.padEnd(20)} ${r.weightedTally[v]}`);
  }
  console.log("");

  console.log("  Suggested actions:");
  if (r.actions.length === 0) {
    console.log("    (none)");
  } else {
    for (const a of r.actions) console.log(`    - ${a}`);
  }
  console.log("");

  console.log("  Audit trail (deterministic order: priority desc, id asc):");
  for (const ev of r.evaluations) {
    const mark = ev.matched ? "[+]" : "[ ]";
    console.log(
      `    ${mark} prio=${String(ev.rule.priority).padStart(3)}  ${ev.rule.id}  (hash ${ev.rule.hash.slice(0, 12)})`,
    );
    for (const c of ev.conditions) {
      const cmark = c.matched ? "[+]" : "[-]";
      const op: string[] = [];
      if (c.condition.eq !== undefined) op.push(`eq=${JSON.stringify(c.condition.eq)}`);
      if (c.condition.ne !== undefined) op.push(`ne=${JSON.stringify(c.condition.ne)}`);
      if (c.condition.gt !== undefined) op.push(`gt=${c.condition.gt}`);
      if (c.condition.lt !== undefined) op.push(`lt=${c.condition.lt}`);
      if (c.condition.in !== undefined) op.push(`in=${JSON.stringify(c.condition.in)}`);
      if (c.condition.regex !== undefined) op.push(`regex=${c.condition.regex}`);
      if (c.condition.exists !== undefined) op.push(`exists=${c.condition.exists}`);
      const reason = c.reason ? `  (${c.reason})` : "";
      console.log(
        `        ${cmark} ${c.condition.flag} ${op.join(" ")} -> observed=${JSON.stringify(c.observed)}${reason}`,
      );
    }
    if (ev.contribution) {
      console.log(
        `        => verdict=${ev.contribution.verdict} weight=${ev.contribution.weight} actions=${JSON.stringify(ev.contribution.actions)}`,
      );
    }
  }
  console.log("");

  console.log("  Provenance (for replay):");
  console.log(`    engineVersion: ${r.engineVersion}`);
  console.log(`    rulesetHash:   ${r.rulesetHash}`);
  console.log(`    flagsHash:     ${r.flagsHash}`);
  console.log("");
}
