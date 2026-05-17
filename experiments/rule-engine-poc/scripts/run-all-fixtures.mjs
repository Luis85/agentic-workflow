import { readdirSync } from "node:fs";
import { join } from "node:path";
import { spawnSync } from "node:child_process";

const fixturesDir = new URL("../fixtures/", import.meta.url).pathname;
const rules = "rules/quality-gates.yaml";

const files = readdirSync(fixturesDir)
  .filter((f) => f.endsWith(".json"))
  .sort();

let failures = 0;
for (const f of files) {
  const flags = join("fixtures", f);
  const r = spawnSync("npx", ["tsx", "src/cli.ts", rules, flags], {
    stdio: "inherit",
  });
  if (r.status !== 0 && r.status !== 1) {
    failures += 1;
  }
}

process.exit(failures > 0 ? 2 : 0);
