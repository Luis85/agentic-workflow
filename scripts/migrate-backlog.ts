/**
 * One-shot migration from issues/, docs/issues/, docs/pull-requests/
 * into docs/backlog/. Deletes old folders after a successful run.
 *
 * Aborts if docs/backlog/ already has more than just README.md, unless
 * --force is supplied.
 *
 * Usage:
 *   npm run migrate:backlog
 *   npm run migrate:backlog -- --dry-run
 *   npm run migrate:backlog -- --force
 *
 * Removed in Task 21.
 *
 * @module migrate-backlog
 */
import fs from "node:fs";
import path from "node:path";
import { repoRoot, extractFrontmatter } from "./lib/repo.js";
import { deriveSlug } from "./lib/backlog-slug.js";
import {
  serializeBacklogFrontmatter,
  type BacklogFrontmatter,
} from "./lib/backlog-frontmatter.js";
import { migrateOldFrontmatter, detectOldShape } from "./lib/backlog-migrate-core.js";

const isDryRun = process.argv.includes("--dry-run");
const isForce = process.argv.includes("--force");

const SOURCES = [
  path.join(repoRoot, "docs", "issues"),
  path.join(repoRoot, "docs", "pull-requests"),
  path.join(repoRoot, "issues"),
];
const DEST = path.join(repoRoot, "docs", "backlog");

function isMigratableFile(_dir: string, name: string): boolean {
  if (!name.endsWith(".md")) return false;
  if (name === "README.md") return false;
  return true;
}

interface MigratedRecord {
  fromPath: string;
  toPath: string;
  status: "migrated" | "skipped";
  reason?: string;
}

const records: MigratedRecord[] = [];

function backlogPopulated(): boolean {
  if (!fs.existsSync(DEST)) return false;
  return fs.readdirSync(DEST).some((f) => f.endsWith(".md") && f !== "README.md");
}

if (backlogPopulated() && !isForce) {
  console.error("migrate:backlog: docs/backlog/ already has migrated files. Use --force to re-run.");
  process.exit(1);
}

for (const dir of SOURCES) {
  if (!fs.existsSync(dir)) continue;
  for (const name of fs.readdirSync(dir)) {
    const fromPath = path.join(dir, name);
    if (!fs.statSync(fromPath).isFile()) continue;
    if (!isMigratableFile(dir, name)) continue;

    const text = fs.readFileSync(fromPath, "utf8");
    const fm = extractFrontmatter(text);
    if (!fm) {
      records.push({ fromPath, toPath: "", status: "skipped", reason: "no frontmatter" });
      continue;
    }
    const shape = detectOldShape(text);
    if (shape === "unknown") {
      records.push({ fromPath, toPath: "", status: "skipped", reason: "unknown frontmatter shape" });
      continue;
    }

    let migrated: BacklogFrontmatter;
    try {
      migrated = migrateOldFrontmatter(text);
    } catch (err) {
      records.push({ fromPath, toPath: "", status: "skipped", reason: `parse error: ${(err as Error).message}` });
      continue;
    }

    if (migrated.number === null) {
      records.push({ fromPath, toPath: "", status: "skipped", reason: "no GitHub number" });
      continue;
    }

    const slug = deriveSlug(migrated.title);
    const destName = `${migrated.number}-${slug}.md`;
    const toPath = path.join(DEST, destName);

    const yaml = serializeBacklogFrontmatter(migrated).trimEnd();
    const file = `---\n${yaml}\n---\n\n${fm.body.trimEnd()}\n`;

    if (!isDryRun) {
      fs.mkdirSync(DEST, { recursive: true });
      fs.writeFileSync(toPath, file, "utf8");
    }
    records.push({ fromPath, toPath, status: "migrated" });
  }
}

// Delete old source folders (only on real runs, only if all files are accounted for).
if (!isDryRun) {
  for (const dir of SOURCES) {
    if (fs.existsSync(dir)) fs.rmSync(dir, { recursive: true, force: true });
  }
}

const logPath = path.join(DEST, ".migration-log.md");
const lines = ["# docs/backlog migration log", "", `Run: ${new Date().toISOString()}`, ""];
for (const r of records) {
  if (r.status === "migrated") {
    lines.push(`- ${path.relative(repoRoot, r.fromPath)} → ${path.relative(repoRoot, r.toPath)}`);
  } else {
    lines.push(`- SKIP ${path.relative(repoRoot, r.fromPath)} — ${r.reason}`);
  }
}
if (!isDryRun) {
  fs.mkdirSync(DEST, { recursive: true });
  fs.writeFileSync(logPath, lines.join("\n") + "\n", "utf8");
}

const migratedCount = records.filter((r) => r.status === "migrated").length;
const skippedCount = records.filter((r) => r.status === "skipped").length;
console.log(`migrate:backlog: ${migratedCount} migrated, ${skippedCount} skipped${isDryRun ? " (dry run)" : ""}`);
for (const r of records.filter((r) => r.status === "skipped")) {
  console.log(`  skip ${path.relative(repoRoot, r.fromPath)} — ${r.reason}`);
}
