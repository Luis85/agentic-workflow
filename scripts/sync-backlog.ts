/**
 * Pull-only GitHub sync for docs/backlog/.
 *
 * Replaces sync:issues and sync:github-archive. Pulls every issue and PR
 * from GitHub, merges with local files via the pure planner in
 * scripts/lib/backlog-sync-core.ts, and writes results to docs/backlog/.
 *
 * Pull-only by design. Specorator-owned fields (feature_slug, stage,
 * roadmap_status) are preserved across syncs. type is preserved when
 * type_locked: true.
 *
 * Usage:
 *   npm run sync:backlog
 *   npm run sync:backlog -- --dry-run
 *   npm run sync:backlog -- --json
 *   npm run sync:backlog -- --filter <num>
 *   npm run sync:backlog -- --no-enrich
 *
 * @module sync-backlog
 */
import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { repoRoot, extractFrontmatter } from "./lib/repo.js";
import { loadBacklogConfig } from "./lib/backlog-config.js";
import {
  parseBacklogFrontmatter,
  serializeBacklogFrontmatter,
} from "./lib/backlog-frontmatter.js";
import {
  planBacklogSync,
  type GhItem,
  type LocalFile,
} from "./lib/backlog-sync-core.js";
import { rewriteBody } from "./lib/backlog-body-rewrite.js";
import { deriveSlug } from "./lib/backlog-slug.js";

const isDryRun = process.argv.includes("--dry-run");
const wantsJson = process.argv.includes("--json");
const noEnrich = process.argv.includes("--no-enrich");
const filterIdx = process.argv.indexOf("--filter");
const filterNum = filterIdx >= 0 ? Number(process.argv[filterIdx + 1]) : null;

function ghAvailable(): { ok: true } | { ok: false; reason: string } {
  try {
    execSync("gh --version", { stdio: "ignore" });
  } catch {
    return { ok: false, reason: "`gh` CLI not found" };
  }
  try {
    execSync("gh auth status", { stdio: "ignore" });
  } catch {
    return { ok: false, reason: "`gh` is not authenticated — run `gh auth login`" };
  }
  return { ok: true };
}

interface RawGhListItem {
  number: number;
  title: string;
  state: string;
  stateReason?: string | null;
  url: string;
  author?: { login?: string };
  labels: { name: string }[];
  milestone?: { title: string } | null;
  assignees: { login: string }[];
  body: string;
  createdAt: string;
  updatedAt: string;
  closedAt?: string | null;
  comments?: number;
}

function fetchAllIssues(): RawGhListItem[] {
  const raw = execSync(
    'gh issue list --state all --limit 1000 --json number,title,state,stateReason,url,author,labels,milestone,assignees,body,createdAt,updatedAt,closedAt,comments',
    { encoding: "utf8", maxBuffer: 64 * 1024 * 1024 },
  );
  return JSON.parse(raw) as RawGhListItem[];
}

interface RawGhPrItem extends RawGhListItem {
  isDraft: boolean;
  mergedAt?: string | null;
  mergeCommit?: { oid: string } | null;
  baseRefName?: string;
  headRefName?: string;
  additions?: number;
  deletions?: number;
  changedFiles?: number;
}

function fetchAllPrs(): RawGhPrItem[] {
  const raw = execSync(
    'gh pr list --state all --limit 1000 --json number,title,state,url,author,labels,milestone,assignees,body,createdAt,updatedAt,closedAt,comments,isDraft,mergedAt,mergeCommit,baseRefName,headRefName,additions,deletions,changedFiles',
    { encoding: "utf8", maxBuffer: 64 * 1024 * 1024 },
  );
  return JSON.parse(raw) as RawGhPrItem[];
}

function toGhItem(kind: "issue" | "pull-request", raw: RawGhListItem | RawGhPrItem): GhItem {
  const base: GhItem = {
    kind,
    number: raw.number,
    title: raw.title,
    // GitHub returns "OPEN", "CLOSED", or "MERGED" (PRs only).
    // Both "CLOSED" and "MERGED" represent a closed/non-open item.
    state: raw.state.toUpperCase() === "OPEN" ? "open" : "closed",
    state_reason: (raw as RawGhListItem).stateReason ?? null,
    url: raw.url,
    author: raw.author?.login ?? null,
    labels: raw.labels.map((l) => l.name),
    milestone: raw.milestone?.title ?? null,
    assignees: raw.assignees.map((a) => a.login),
    body: raw.body ?? "",
    created_at: raw.createdAt,
    updated_at: raw.updatedAt,
    closed_at: raw.closedAt ?? null,
    // gh list returns `comments` as an array of comment objects, not a count.
    comments_count: Array.isArray(raw.comments)
      ? raw.comments.length
      : (raw.comments ?? 0),
    events_count: 0,
    locked: false,
  };
  if (kind === "pull-request") {
    const pr = raw as RawGhPrItem;
    return {
      ...base,
      draft: pr.isDraft,
      merged_at: pr.mergedAt ?? null,
      merged: pr.mergedAt !== null && pr.mergedAt !== undefined,
      merge_commit_sha: pr.mergeCommit?.oid ?? null,
      base_ref: pr.baseRefName ?? null,
      head_ref: pr.headRefName ?? null,
      additions: pr.additions ?? undefined,
      deletions: pr.deletions ?? undefined,
      changed_files: pr.changedFiles ?? undefined,
    };
  }
  return base;
}

function readLocalFiles(): LocalFile[] {
  const dir = path.join(repoRoot, "docs", "backlog");
  if (!fs.existsSync(dir)) return [];
  const out: LocalFile[] = [];
  for (const entry of fs.readdirSync(dir)) {
    if (!entry.endsWith(".md") || entry === "README.md") continue;
    const full = path.join(dir, entry);
    const text = fs.readFileSync(full, "utf8");
    const fm = extractFrontmatter(text);
    if (!fm) continue;
    try {
      const frontmatter = parseBacklogFrontmatter(fm.raw);
      out.push({
        filePath: full,
        slug: entry.replace(/\.md$/, ""),
        frontmatter,
        body: fm.body,
      });
    } catch {
      // ignored — check:backlog will report it
    }
  }
  return out;
}

function writePlannedFile(
  destSlug: string,
  fm: ReturnType<typeof parseBacklogFrontmatter>,
  body: string,
): void {
  const dir = path.join(repoRoot, "docs", "backlog");
  fs.mkdirSync(dir, { recursive: true });
  const filePath = path.join(dir, `${destSlug}.md`);
  const yaml = serializeBacklogFrontmatter(fm).trimEnd();
  const file = `---\n${yaml}\n---\n\n${body.trimEnd()}\n`;
  if (!isDryRun) fs.writeFileSync(filePath, file, "utf8");
}

function deleteLocalFile(slug: string): void {
  const filePath = path.join(repoRoot, "docs", "backlog", `${slug}.md`);
  if (fs.existsSync(filePath) && !isDryRun) fs.unlinkSync(filePath);
}

const ghCheck = ghAvailable();
if (!ghCheck.ok) {
  console.error(`sync:backlog: ${ghCheck.reason}. Aborting.`);
  process.exit(1);
}

const config = loadBacklogConfig(path.join(repoRoot, "tools", "backlog-config.yml"));
const issues = fetchAllIssues().map((r) => toGhItem("issue", r));
const prs = fetchAllPrs().map((r) => toGhItem("pull-request", r));
let ghItems = [...issues, ...prs];
if (filterNum !== null) ghItems = ghItems.filter((i) => i.number === filterNum);

// Build cross-reference index for body rewrite (number -> slug).
const localFiles = readLocalFiles();
const slugIndex = new Map<number, string>();
for (const lf of localFiles) {
  if (lf.frontmatter.number !== null && lf.frontmatter.number > 0) {
    slugIndex.set(lf.frontmatter.number, lf.slug);
  }
}
for (const gh of ghItems) {
  if (!slugIndex.has(gh.number)) {
    slugIndex.set(gh.number, `${gh.number}-${deriveSlug(gh.title)}`);
  }
}

const plan = planBacklogSync({ ghItems, localFiles, config });

const results: { action: string; slug: string; ghNumber: number; from?: string }[] = [];
for (const action of plan) {
  switch (action.action) {
    case "noop":
      results.push({ action: "noop", slug: action.targetSlug, ghNumber: action.ghNumber });
      break;
    case "create":
    case "update": {
      const body = noEnrich
        ? action.nextBody
        : rewriteBody(action.nextBody, slugIndex, {
            sourceUrl: action.nextFrontmatter.url ?? undefined,
          });
      writePlannedFile(action.targetSlug, action.nextFrontmatter, body);
      results.push({ action: action.action, slug: action.targetSlug, ghNumber: action.ghNumber });
      break;
    }
    case "rename": {
      deleteLocalFile(action.fromSlug);
      const body = noEnrich
        ? action.nextBody
        : rewriteBody(action.nextBody, slugIndex, {
            sourceUrl: action.nextFrontmatter.url ?? undefined,
          });
      writePlannedFile(action.targetSlug, action.nextFrontmatter, body);
      results.push({
        action: "rename",
        slug: action.targetSlug,
        ghNumber: action.ghNumber,
        from: action.fromSlug,
      });
      break;
    }
  }
}

if (wantsJson) {
  console.log(JSON.stringify({ dryRun: isDryRun, results }, null, 2));
} else {
  for (const r of results) {
    if (r.action === "rename") {
      console.log(`rename ${r.from} → ${r.slug}`);
    } else {
      console.log(`${r.action.padEnd(7)} ${r.slug}`);
    }
  }
  console.log(
    `\nsync:backlog: ${results.length} item(s); ${results.filter((r) => r.action !== "noop").length} change(s)${isDryRun ? " (dry run)" : ""}`,
  );
}
