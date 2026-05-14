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
import { execFileSync, execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { z } from "zod";
import { readArtifactOrNull } from "./lib/artifact-reader.js";
import { repoRoot } from "./lib/repo.js";

// Passthrough schema: readArtifact provides frontmatterRaw; backlog parsing
// uses the full YAML library (parseBacklogFrontmatter) rather than parseSimpleYaml.
const BacklogRawSchema = z.object({}).passthrough();
import { loadBacklogConfig } from "./lib/backlog-config.js";
import {
  parseBacklogFrontmatter,
  serializeBacklogFrontmatter,
} from "./lib/backlog-frontmatter.js";
import {
  planBacklogSync,
  type GhItem,
  type LocalFile,
  type PlaceholderHint,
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
  comments?: number | null;
  locked?: boolean;
}

function ghJson<T>(args: string[]): T {
  const raw = execFileSync("gh", args, {
    cwd: repoRoot,
    encoding: "utf8",
    maxBuffer: 256 * 1024 * 1024,
    stdio: ["ignore", "pipe", "pipe"],
    windowsHide: true,
  });
  return JSON.parse(raw) as T;
}

function ghPaginated<T>(repoSlug: string, endpoint: string): T[] {
  const pages = ghJson<T[][]>([
    "api",
    "--paginate",
    "--slurp",
    "--header",
    "Accept: application/vnd.github+json",
    `/repos/${repoSlug}${endpoint}`,
  ]);
  return pages.flat();
}

function githubRepository(): string {
  const fromEnv = process.env["GITHUB_REPOSITORY"];
  if (fromEnv) return fromEnv;
  return ghJson<{ nameWithOwner: string }>(["repo", "view", "--json", "nameWithOwner"]).nameWithOwner;
}

// REST shapes — `/repos/{owner}/{repo}/issues` and `/repos/{owner}/{repo}/pulls`
// list endpoints. Only the fields consumed downstream are typed; everything
// else is dropped on remap. PR-detail-only fields (additions, deletions,
// changed_files) are absent on the list endpoint and remain undefined here.
interface RestIssue {
  number: number;
  title: string;
  state: string;
  state_reason?: string | null;
  html_url: string;
  user?: { login?: string | null } | null;
  labels?: ({ name?: string | null } | string)[];
  milestone?: { title?: string | null } | null;
  assignees?: ({ login?: string | null } | null)[];
  body?: string | null;
  comments?: number;
  locked?: boolean;
  created_at: string;
  updated_at: string;
  closed_at?: string | null;
  pull_request?: unknown; // present on REST `/issues` PR rows
}

interface RestPull {
  number: number;
  title: string;
  state: string;
  html_url: string;
  user?: { login?: string | null } | null;
  labels?: ({ name?: string | null } | string)[];
  milestone?: { title?: string | null } | null;
  assignees?: ({ login?: string | null } | null)[];
  body?: string | null;
  comments?: number;
  locked?: boolean;
  draft?: boolean;
  merged_at?: string | null;
  merge_commit_sha?: string | null;
  base?: { ref?: string | null } | null;
  head?: { ref?: string | null } | null;
  created_at: string;
  updated_at: string;
  closed_at?: string | null;
}

function labelNames(labels: RestIssue["labels"]): { name: string }[] {
  if (!labels) return [];
  const out: { name: string }[] = [];
  for (const l of labels) {
    if (typeof l === "string") out.push({ name: l });
    else if (l && typeof l.name === "string") out.push({ name: l.name });
  }
  return out;
}

function assigneeLogins(assignees: RestIssue["assignees"]): { login: string }[] {
  if (!assignees) return [];
  const out: { login: string }[] = [];
  for (const a of assignees) {
    if (a && typeof a.login === "string") out.push({ login: a.login });
  }
  return out;
}

function fetchAllIssues(repoSlug: string): RawGhListItem[] {
  // REST `/issues` returns issues AND PRs (PR rows carry `pull_request`).
  // Filter to issue-only rows here; PRs come from `/pulls` via fetchAllPrs().
  const items = ghPaginated<RestIssue>(
    repoSlug,
    "/issues?state=all&filter=all&per_page=100",
  );
  const issues: RawGhListItem[] = [];
  for (const it of items) {
    if (it.pull_request) continue;
    issues.push({
      number: it.number,
      title: it.title,
      state: it.state,
      stateReason: it.state_reason ?? null,
      url: it.html_url,
      ...(it.user?.login ? { author: { login: it.user.login } } : {}),
      labels: labelNames(it.labels),
      ...(it.milestone?.title ? { milestone: { title: it.milestone.title } } : {}),
      assignees: assigneeLogins(it.assignees),
      body: it.body ?? "",
      createdAt: it.created_at,
      updatedAt: it.updated_at,
      closedAt: it.closed_at ?? null,
      comments: it.comments ?? null,
      locked: it.locked ?? false,
    });
  }
  return issues;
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

function fetchAllPrs(repoSlug: string): RawGhPrItem[] {
  const items = ghPaginated<RestPull>(
    repoSlug,
    "/pulls?state=all&per_page=100",
  );
  const prs: RawGhPrItem[] = [];
  for (const it of items) {
    prs.push({
      number: it.number,
      title: it.title,
      state: it.state,
      url: it.html_url,
      ...(it.user?.login ? { author: { login: it.user.login } } : {}),
      labels: labelNames(it.labels),
      ...(it.milestone?.title ? { milestone: { title: it.milestone.title } } : {}),
      assignees: assigneeLogins(it.assignees),
      body: it.body ?? "",
      createdAt: it.created_at,
      updatedAt: it.updated_at,
      closedAt: it.closed_at ?? null,
      comments: it.comments ?? null,
      locked: it.locked ?? false,
      isDraft: it.draft ?? false,
      mergedAt: it.merged_at ?? null,
      ...(it.merge_commit_sha ? { mergeCommit: { oid: it.merge_commit_sha } } : {}),
      ...(it.base?.ref ? { baseRefName: it.base.ref } : {}),
      ...(it.head?.ref ? { headRefName: it.head.ref } : {}),
      // REST list endpoint does not return additions/deletions/changedFiles;
      // they remain undefined and `toGhItem` already maps that to undefined.
    });
  }
  return prs;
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
    // Use the count from the REST response when present; emit null (not 0)
    // when absent so buildNextFrontmatter preserves the previously-archived
    // value rather than overwriting it with a spurious zero.
    comments_count: raw.comments != null ? raw.comments : null,
    // 0 signals "not fetched by this sync run" — the archive workflow is
    // the only source of real event totals. buildNextFrontmatter preserves
    // the existing archived value when it sees 0 here.
    events_count: 0,
    locked: raw.locked ?? false,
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
    if (!entry.endsWith(".md") || entry === "README.md" || entry.startsWith(".")) continue;
    const full = path.join(dir, entry);
    const artifact = readArtifactOrNull(full, BacklogRawSchema);
    if (!artifact) continue;
    if (artifact.frontmatterRaw === "") {
      // Empty frontmatter is the same corruption class as a parse error: if we
      // proceed without this record, planBacklogSync treats it as missing and may
      // overwrite it, destroying Specorator-owned fields (feature_slug, stage,
      // roadmap_status). Abort rather than silently drop.
      console.error(`sync:backlog: empty frontmatter block in ${full} — treating as corrupted and aborting`);
      process.exit(1);
    }
    let frontmatter: ReturnType<typeof parseBacklogFrontmatter>;
    try {
      frontmatter = parseBacklogFrontmatter(artifact.frontmatterRaw);
    } catch (err: unknown) {
      // A corrupted local file must abort the sync rather than being silently
      // dropped. If we proceed without it, planBacklogSync treats that record
      // as missing and may overwrite it on the next run, destroying Specorator-
      // owned fields (feature_slug, stage, roadmap_status).
      const msg = err instanceof Error ? err.message : String(err);
      console.error(
        `sync:backlog: failed to parse frontmatter in ${full}: ${msg}`,
      );
      process.exit(1);
    }
    out.push({
      filePath: full,
      slug: entry.replace(/\.md$/, ""),
      frontmatter,
      body: artifact.body,
    });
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
const repoSlug = githubRepository();
const issues = fetchAllIssues(repoSlug).map((r) => toGhItem("issue", r));
const prs = fetchAllPrs(repoSlug).map((r) => toGhItem("pull-request", r));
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

// Collect placeholder hints from local `0000-<slug>.md` files so the planner
// can match a created GitHub issue back to its placeholder by `feature_slug`
// even when the issue title (and therefore the title-derived slug) drifted
// from the placeholder slug. Without these hints, the planner falls back to
// title-slug matching only and emits `create` instead of `rename`, leaving
// the placeholder orphaned and dropping its preserved roadmap fields.
const placeholderHints: PlaceholderHint[] = localFiles
  .filter(
    (lf) => lf.frontmatter.number === null || lf.frontmatter.number === 0,
  )
  .map((lf) => ({
    slug: lf.slug,
    featureSlug: lf.frontmatter.feature_slug ?? null,
  }));

const plan = planBacklogSync({ ghItems, localFiles, config, placeholderHints });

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
