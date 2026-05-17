import { readdirSync, mkdirSync } from "node:fs";
import { join, basename } from "node:path";
import { spawnSync } from "node:child_process";

const fixturesDir = new URL("../fixtures/", import.meta.url).pathname;
const rules = "rules/quality-gates.yaml";
const reportsDir = "reports";

mkdirSync(reportsDir, { recursive: true });

const files = readdirSync(fixturesDir)
  .filter((f) => f.endsWith(".json"))
  .sort();

for (const f of files) {
  const flags = join("fixtures", f);
  const out = join(reportsDir, basename(f, ".json") + ".html");
  const r = spawnSync(
    "npx",
    ["tsx", "src/cli.ts", rules, flags, "--html", out, "--quiet"],
    { stdio: "inherit" },
  );
  // Engine returns exit 1 for blocked verdicts; that's expected.
  if (r.status !== 0 && r.status !== 1) {
    process.exit(r.status ?? 2);
  }
}

console.log(`Wrote ${files.length} HTML reports to ${reportsDir}/`);
