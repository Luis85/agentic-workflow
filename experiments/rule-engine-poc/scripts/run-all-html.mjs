import { readdirSync, mkdirSync } from "node:fs";
import { join, basename } from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

// fileURLToPath handles percent-decoding and Windows drive paths;
// `.pathname` alone breaks for both (Codex round 15 P2).
const fixturesDir = fileURLToPath(new URL("../fixtures/", import.meta.url));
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
