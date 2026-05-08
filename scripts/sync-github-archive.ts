/**
 * Export GitHub Issues and Pull Requests to Markdown archive files.
 *
 * The archive is intentionally pull-only: GitHub remains the operational issue
 * tracker, while `docs/issues/` and `docs/pull-requests/` hold periodically
 * refreshed repository snapshots for migration and offline recovery.
 *
 * Usage:
 *   npm run sync:github-archive
 *   npm run sync:github-archive -- --dry-run
 *   npm run sync:github-archive -- --json
 */

import { execFileSync, execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { repoRoot, writeText } from "./lib/repo.js";
import { serializeIssueFrontmatterValue } from "./lib/issue-frontmatter.js";

const isDryRun = process.argv.includes("--dry-run");
const wantsJson = process.argv.includes("--json");

type UserRef = {
  login?: string | null;
};

type LabelRef = {
  name?: string | null;
};

type MilestoneRef = {
  title?: string | null;
};

type GitHubIssue = {
  number: number;
  title: string;
  state: string;
  state_reason?: string | null;
  html_url: string;
  user?: UserRef | null;
  assignees?: UserRef[];
  labels?: LabelRef[];
  milestone?: MilestoneRef | null;
  body?: string | null;
  locked?: boolean;
  comments?: number;
  created_at: string;
  updated_at: string;
  closed_at?: string | null;
  pull_request?: unknown;
};

type GitHubPullRequest = {
  number: number;
  title: string;
  state: string;
  html_url: string;
  user?: UserRef | null;
  assignees?: UserRef[];
  labels?: LabelRef[];
  milestone?: MilestoneRef | null;
  body?: string | null;
  locked?: boolean;
  draft?: boolean;
  merged_at?: string | null;
  merge_commit_sha?: string | null;
  comments?: number;
  review_comments?: number;
  commits?: number;
  additions?: number;
  deletions?: number;
  changed_files?: number;
  base?: { ref?: string | null; sha?: string | null; repo?: { full_name?: string | null } | null } | null;
  head?: { ref?: string | null; sha?: string | null; repo?: { full_name?: string | null } | null } | null;
  created_at: string;
  updated_at: string;
  closed_at?: string | null;
};

type PullRequestStats = {
  commits: number;
  changed_files: number;
  additions: number;
  deletions: number;
};

type Comment = {
  id: number;
  html_url?: string | null;
  issue_url?: string | null;
  user?: UserRef | null;
  body?: string | null;
  created_at?: string | null;
  updated_at?: string | null;
};

type Review = Comment & {
  state?: string | null;
  commit_id?: string | null;
  submitted_at?: string | null;
};

type ReviewComment = Comment & {
  pull_request_url?: string | null;
  path?: string | null;
  diff_hunk?: string | null;
  commit_id?: string | null;
  original_commit_id?: string | null;
  line?: number | null;
  original_line?: number | null;
  start_line?: number | null;
  original_start_line?: number | null;
  side?: string | null;
};

type ArchiveResult = {
  file: string;
  status: "created" | "updated" | "unchanged";
};

type ArchivePayload =
  | {
      type: "issue";
      item: GitHubIssue;
      comments: Comment[];
      events: unknown[];
    }
  | {
      type: "pull_request";
      item: GitHubPullRequest;
      comments: Comment[];
      events: unknown[];
      reviews: Review[];
      reviewComments: ReviewComment[];
    };

function ghAvailable(): { ok: true } | { ok: false; reason: string } {
  try {
    execSync("gh --version", { stdio: "ignore" });
  } catch {
    return { ok: false, reason: "`gh` CLI not found" };
  }
  try {
    execSync("gh auth status", { stdio: "ignore" });
  } catch {
    return { ok: false, reason: "`gh` is not authenticated" };
  }
  return { ok: true };
}

function ghJson<T>(args: string[]): T {
  const raw = execFileSync("gh", args, {
    cwd: repoRoot,
    encoding: "utf8",
    maxBuffer: 64 * 1024 * 1024,
    stdio: ["ignore", "pipe", "pipe"],
    windowsHide: true,
  });
  return JSON.parse(raw) as T;
}

function ghPaginated<T>(repo: string, endpoint: string): T[] {
  const pages = ghJson<T[][]>([
    "api",
    "--paginate",
    "--slurp",
    "--header",
    "Accept: application/vnd.github+json",
    `/repos/${repo}${endpoint}`,
  ]);
  return pages.flat();
}

function githubRepository(): string {
  const fromEnv = process.env["GITHUB_REPOSITORY"];
  if (fromEnv) return fromEnv;
  return ghJson<{ nameWithOwner: string }>(["repo", "view", "--json", "nameWithOwner"]).nameWithOwner;
}

function ghPullRequestStatsByNumber(repo: string): Map<number, PullRequestStats> {
  const [owner, name] = repo.split("/");
  const stats = new Map<number, PullRequestStats>();
  let cursor: string | null = null;

  do {
    const args = [
      "api",
      "graphql",
      "-F",
      `owner=${owner}`,
      "-F",
      `name=${name}`,
      "-f",
      "query=query($owner: String!, $name: String!, $cursor: String) { repository(owner: $owner, name: $name) { pullRequests(first: 100, after: $cursor, orderBy: { field: CREATED_AT, direction: ASC }, states: [OPEN, CLOSED, MERGED]) { pageInfo { hasNextPage endCursor } nodes { number additions deletions changedFiles commits { totalCount } } } } }",
    ];
    if (cursor) args.push("-F", `cursor=${cursor}`);

    const response = ghJson<{
      data?: {
        repository?: {
          pullRequests?: {
            pageInfo?: { hasNextPage?: boolean; endCursor?: string | null };
            nodes?: Array<{
              number: number;
              additions: number;
              deletions: number;
              changedFiles: number;
              commits: { totalCount: number };
            } | null>;
          };
        };
      };
    }>(args);

    const pullRequests = response.data?.repository?.pullRequests;
    for (const pull of pullRequests?.nodes ?? []) {
      if (!pull) continue;
      stats.set(pull.number, {
        commits: pull.commits.totalCount,
        changed_files: pull.changedFiles,
        additions: pull.additions,
        deletions: pull.deletions,
      });
    }

    cursor = pullRequests?.pageInfo?.hasNextPage ? pullRequests.pageInfo.endCursor ?? null : null;
  } while (cursor);

  return stats;
}

function archivePath(type: ArchivePayload["type"], number: number): string {
  const dir = type === "issue" ? "issues" : "pull-requests";
  return path.join(repoRoot, "docs", dir, `${String(number).padStart(6, "0")}.md`);
}

function renderArchive(payload: ArchivePayload): string {
  const frontmatter = renderFrontmatter(payload);
  const item = payload.item;
  const body = [
    `# ${item.title}`,
    "",
    `Source: ${item.html_url}`,
    "",
    "## Body",
    "",
    item.body?.trim() ? item.body.trimEnd() : "_No body._",
    "",
    renderComments(payload.comments),
    renderEvents(payload.events),
  ];

  if (payload.type === "pull_request") {
    body.push(renderReviews(payload.reviews), renderReviewComments(payload.reviewComments));
  }

  body.push(renderRawPayload(payload));

  return `---\n${frontmatter}\n---\n${body.join("\n").trimEnd()}\n`;
}

function renderFrontmatter(payload: ArchivePayload): string {
  const item = payload.item;
  const labels = (item.labels ?? []).map((label) => label.name).filter((name): name is string => Boolean(name));
  const assignees = (item.assignees ?? [])
    .map((assignee) => assignee.login)
    .filter((login): login is string => Boolean(login));

  const base: Record<string, unknown> = {
    record_type: payload.type,
    number: item.number,
    title: item.title,
    state: item.state,
    url: item.html_url,
    author: item.user?.login ?? null,
    labels,
    assignees,
    milestone: item.milestone?.title ?? null,
    locked: item.locked ?? false,
    created_at: item.created_at,
    updated_at: item.updated_at,
    closed_at: item.closed_at ?? null,
    comments_count: payload.comments.length,
    events_count: payload.events.length,
  };

  if (payload.type === "issue") {
    base["state_reason"] = payload.item.state_reason ?? null;
  } else {
    base["draft"] = payload.item.draft ?? false;
    base["merged"] = Boolean(payload.item.merged_at);
    base["merged_at"] = payload.item.merged_at ?? null;
    base["merge_commit_sha"] = payload.item.merge_commit_sha ?? null;
    base["base_ref"] = payload.item.base?.ref ?? null;
    base["base_sha"] = payload.item.base?.sha ?? null;
    base["head_ref"] = payload.item.head?.ref ?? null;
    base["head_sha"] = payload.item.head?.sha ?? null;
    base["review_count"] = payload.reviews.length;
    base["review_comments_count"] = payload.reviewComments.length;
    base["commit_count"] = payload.item.commits ?? null;
    base["changed_files"] = payload.item.changed_files ?? null;
    base["additions"] = payload.item.additions ?? null;
    base["deletions"] = payload.item.deletions ?? null;
  }

  return Object.entries(base)
    .map(([key, value]) => `${key}: ${serializeIssueFrontmatterValue(value)}`)
    .join("\n");
}

function renderComments(comments: Comment[]): string {
  const lines = ["## Comments", ""];
  if (comments.length === 0) return `${lines.join("\n")}_No comments._\n`;

  for (const comment of comments) {
    lines.push(
      `### Comment ${comment.id}`,
      "",
      `- Author: ${comment.user?.login ?? "unknown"}`,
      `- Created: ${comment.created_at ?? "unknown"}`,
      `- Updated: ${comment.updated_at ?? "unknown"}`,
      `- URL: ${comment.html_url ?? "unknown"}`,
      "",
      comment.body?.trim() ? comment.body.trimEnd() : "_No body._",
      "",
    );
  }
  return lines.join("\n").trimEnd() + "\n";
}

function renderEvents(events: unknown[]): string {
  return [
    "## Issue Events",
    "",
    events.length === 0 ? "_No issue events._" : fencedJson(events),
    "",
  ].join("\n");
}

function renderReviews(reviews: Review[]): string {
  const lines = ["## Reviews", ""];
  if (reviews.length === 0) return `${lines.join("\n")}_No reviews._\n`;

  for (const review of reviews) {
    lines.push(
      `### Review ${review.id}`,
      "",
      `- Author: ${review.user?.login ?? "unknown"}`,
      `- State: ${review.state ?? "unknown"}`,
      `- Commit: ${review.commit_id ?? "unknown"}`,
      `- Submitted: ${review.submitted_at ?? "unknown"}`,
      `- URL: ${review.html_url ?? "unknown"}`,
      "",
      review.body?.trim() ? review.body.trimEnd() : "_No body._",
      "",
    );
  }
  return lines.join("\n").trimEnd() + "\n";
}

function renderReviewComments(comments: ReviewComment[]): string {
  const lines = ["## Review Comments", ""];
  if (comments.length === 0) return `${lines.join("\n")}_No review comments._\n`;

  for (const comment of comments) {
    lines.push(
      `### Review Comment ${comment.id}`,
      "",
      `- Author: ${comment.user?.login ?? "unknown"}`,
      `- Path: ${comment.path ?? "unknown"}`,
      `- Line: ${comment.line ?? comment.original_line ?? "unknown"}`,
      `- Commit: ${comment.commit_id ?? "unknown"}`,
      `- Created: ${comment.created_at ?? "unknown"}`,
      `- Updated: ${comment.updated_at ?? "unknown"}`,
      `- URL: ${comment.html_url ?? "unknown"}`,
      "",
    );
    if (comment.diff_hunk) {
      lines.push("```diff", comment.diff_hunk.trimEnd(), "```", "");
    }
    lines.push(comment.body?.trim() ? comment.body.trimEnd() : "_No body._", "");
  }
  return lines.join("\n").trimEnd() + "\n";
}

function renderRawPayload(payload: ArchivePayload): string {
  return [
    "## Raw API Payload",
    "",
    "<details>",
    "<summary>JSON snapshot</summary>",
    "",
    fencedJson(payload),
    "",
    "</details>",
    "",
  ].join("\n");
}

function fencedJson(value: unknown): string {
  return `\`\`\`json\n${JSON.stringify(value, null, 2)}\n\`\`\``;
}

function writeArchive(payload: ArchivePayload): ArchiveResult {
  const filePath = archivePath(payload.type, payload.item.number);
  const rel = path.relative(repoRoot, filePath).replace(/[\\/]+/g, "/");
  const next = renderArchive(payload);
  const previous = fs.existsSync(filePath) ? fs.readFileSync(filePath, "utf8") : null;
  const status = previous === null ? "created" : previous === next ? "unchanged" : "updated";
  if (status !== "unchanged" && !isDryRun) {
    fs.mkdirSync(path.dirname(filePath), { recursive: true });
    writeText(filePath, next);
  }
  return { file: rel, status };
}

function groupByIssueNumber<T extends { issue_url?: string | null; pull_request_url?: string | null; issue?: { number?: number } | null }>(
  records: T[],
): Map<number, T[]> {
  const map = new Map<number, T[]>();
  for (const record of records) {
    const number = record.issue?.number ?? numberFromUrl(record.issue_url) ?? numberFromUrl(record.pull_request_url);
    if (typeof number !== "number") continue;
    const existing = map.get(number) ?? [];
    existing.push(record);
    map.set(number, existing);
  }
  return map;
}

function numberFromUrl(url: string | null | undefined): number | null {
  const match = url?.match(/\/(?:issues|pulls)\/(\d+)$/);
  return match ? Number(match[1]) : null;
}

const ghCheck = ghAvailable();
if (!ghCheck.ok) {
  console.error(`sync:github-archive: ${ghCheck.reason}. Aborting.`);
  process.exit(1);
}

let results: ArchiveResult[] = [];
try {
  const repo = githubRepository();
  const issueLike = ghPaginated<GitHubIssue>(repo, "/issues?state=all&per_page=100&sort=created&direction=asc");
  const issues = issueLike.filter((issue) => !issue.pull_request);
  const pullStatsByNumber = ghPullRequestStatsByNumber(repo);
  const pulls = ghPaginated<GitHubPullRequest>(repo, "/pulls?state=all&per_page=100&sort=created&direction=asc")
    .map((pull) => ({ ...pull, ...pullStatsByNumber.get(pull.number) }));
  const commentsByNumber = groupByIssueNumber(
    ghPaginated<Comment>(repo, "/issues/comments?per_page=100&sort=created&direction=asc"),
  );
  const eventsByNumber = groupByIssueNumber(
    ghPaginated<unknown & { issue?: { number?: number } | null }>(repo, "/issues/events?per_page=100"),
  );
  const reviewCommentsByNumber = groupByIssueNumber(
    ghPaginated<ReviewComment>(repo, "/pulls/comments?per_page=100&sort=created&direction=asc"),
  );

  for (const issue of issues) {
    results.push(writeArchive({
      type: "issue",
      item: issue,
      comments: commentsByNumber.get(issue.number) ?? [],
      events: eventsByNumber.get(issue.number) ?? [],
    }));
  }

  for (const pull of pulls) {
    results.push(writeArchive({
      type: "pull_request",
      item: pull,
      comments: commentsByNumber.get(pull.number) ?? [],
      events: eventsByNumber.get(pull.number) ?? [],
      reviews: ghPaginated<Review>(repo, `/pulls/${pull.number}/reviews?per_page=100`),
      reviewComments: reviewCommentsByNumber.get(pull.number) ?? [],
    }));
  }
} catch (err) {
  console.error(`sync:github-archive: ${err instanceof Error ? err.message : err}`);
  process.exit(1);
}

if (wantsJson) {
  console.log(JSON.stringify({ dryRun: isDryRun, results }, null, 2));
} else {
  for (const result of results) {
    const marker = result.status === "unchanged" ? "ok" : result.status;
    console.log(`${marker.padEnd(9)} ${result.file}`);
  }
  const changed = results.filter((result) => result.status !== "unchanged").length;
  console.log(`\nsync:github-archive: ${changed} file(s) changed${isDryRun ? " (dry run)" : ""}`);
}
