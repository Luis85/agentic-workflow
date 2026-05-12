/**
 * scripts/snapshot.ts — fetch GitHub issues into `sites/src/data/issues.json`.
 *
 * Implements SPEC-SITE-005 (REQ-SITE-012, REQ-SITE-013, NFR-SITE-007, NFR-SITE-009).
 * Only network boundary in the feature. Per the binding contract, this CLI **never
 * exits non-zero on a degradation path** — missing token, missing repo, rate
 * limit, and network failure all log a stable line and exit 0. Existing snapshot
 * files are preserved unless an atomic write completes.
 *
 * Stable log-line contracts (grep-tested by `tests/scripts/sites-snapshot-script.test.ts`):
 *   - `[snapshot] no GITHUB_TOKEN — skipping snapshot generation`               (stderr)
 *   - `[snapshot] no repo (set GITHUB_REPOSITORY or pass --repo) — skipping`    (stderr)
 *   - `[snapshot] rate limit reached (remaining=0, resets at <iso>) — proceeding with no write` (stderr)
 *   - `[snapshot] network error: <message> — proceeding with no write`          (stderr)
 *   - `[snapshot] wrote <out> (issues=<n>, generated_at=<iso>, rate_limit_remaining=<n>)` (stdout)
 *   - `[snapshot] dry-run: would write <out> with <n> issues`                    (stdout)
 *
 * Atomic-write semantics: write to `<out>.tmp`, fsync, rename. Never delete the
 * existing `<out>` before the rename succeeds.
 *
 * Test seam: `SNAPSHOT_TEST_OCTOKIT_MODE` env var swaps the live Octokit client
 * for an in-process mock that emits success / rate-limit / network-fail without
 * hitting the network. Production code paths are unaffected when the var is
 * unset (the lookup happens once at startup).
 */
import fs from "node:fs";
import path from "node:path";
import { repoRoot } from "./lib/repo.js";

const HEADING = "snapshot";
const REPO_PATTERN = /^[\w.-]+\/[\w.-]+$/;
const DEFAULT_OUT_REL = "sites/src/data/issues.json";

function logOut(line: string): void {
  process.stdout.write(line + "\n");
}

function logErr(line: string): void {
  process.stderr.write(line + "\n");
}

interface Argv {
  repo: string | null;
  out: string;
  dryRun: boolean;
}

function parseArgv(rawArgs: string[]): Argv {
  let repo: string | null = null;
  let out: string | null = null;
  let dryRun = false;

  for (let i = 0; i < rawArgs.length; i += 1) {
    const arg = rawArgs[i];
    if (arg === "--dry-run") {
      dryRun = true;
      continue;
    }
    if (arg === "--repo") {
      repo = rawArgs[i + 1] ?? null;
      i += 1;
      continue;
    }
    if (arg?.startsWith("--repo=")) {
      repo = arg.slice("--repo=".length);
      continue;
    }
    if (arg === "--out") {
      out = rawArgs[i + 1] ?? null;
      i += 1;
      continue;
    }
    if (arg?.startsWith("--out=")) {
      out = arg.slice("--out=".length);
      continue;
    }
    // Unknown args are ignored (forward-compat).
  }

  const envOut = process.env["SNAPSHOT_OUT"];
  const resolvedOut = out ?? envOut ?? path.join(repoRoot, DEFAULT_OUT_REL);
  return { repo, out: resolvedOut, dryRun };
}

interface SnapshotIssueOut {
  number: number;
  title: string;
  state: "open" | "closed";
  html_url: string;
  labels: string[];
  milestone: string | null;
  body_excerpt: string | null;
  pull_request_url: string | null;
  comments: number;
  updated_at: string;
}

interface SnapshotFileOut {
  generated_at: string;
  repo: string;
  issues: SnapshotIssueOut[];
  rate_limit: { limit: number; remaining: number; reset: string };
}

interface OctokitIssueLike {
  number: number;
  title: string;
  state: string;
  html_url: string;
  labels: Array<string | { name?: string }>;
  milestone: { title?: string } | null;
  body: string | null;
  pull_request?: unknown;
  comments: number;
  updated_at: string;
}

interface OctokitLike {
  paginate: (
    route: string,
    params: { owner: string; repo: string; state: "all"; per_page: number },
  ) => Promise<OctokitIssueLike[]>;
  rest: {
    rateLimit: { get: () => Promise<{ data: { rate: { limit: number; remaining: number; reset: number } } }> };
  };
}

async function buildOctokit(token: string): Promise<OctokitLike> {
  const mode = process.env["SNAPSHOT_TEST_OCTOKIT_MODE"];
  if (mode) return buildMockOctokit(mode);
  // Lazy ESM import so the test path never resolves the real client.
  const { Octokit } = await import("@octokit/rest");
  const client = new Octokit({ auth: token, userAgent: "specorator-snapshot/1.0" });
  return client as unknown as OctokitLike;
}

function buildMockOctokit(mode: string): OctokitLike {
  if (mode === "success") {
    return {
      async paginate(_route, _params) {
        return [
          {
            number: 335,
            title: "Migrate product page to Astro",
            state: "open",
            html_url: "https://github.com/owner/name/issues/335",
            labels: [{ name: "feature" }, "site"],
            milestone: { title: "v0.6" },
            body: "Hybrid loader pulls from snapshot when present.",
            comments: 3,
            updated_at: "2026-05-07T12:34:56.000Z",
          },
        ];
      },
      rest: {
        rateLimit: {
          async get() {
            return {
              data: { rate: { limit: 5000, remaining: 4999, reset: Math.floor(Date.now() / 1000) + 3600 } },
            };
          },
        },
      },
    };
  }
  if (mode === "rate-limit") {
    return {
      async paginate(_route, _params) {
        const err: Error & { status?: number; response?: { headers?: Record<string, string> } } = Object.assign(
          new Error("API rate limit exceeded"),
          {
            status: 403,
            response: {
              headers: {
                "x-ratelimit-remaining": "0",
                "x-ratelimit-reset": String(Math.floor(Date.now() / 1000) + 3600),
              },
            },
          },
        );
        throw err;
      },
      rest: {
        rateLimit: {
          async get() {
            return {
              data: { rate: { limit: 5000, remaining: 0, reset: Math.floor(Date.now() / 1000) + 3600 } },
            };
          },
        },
      },
    };
  }
  if (mode === "network-fail") {
    return {
      async paginate(_route, _params) {
        const err: Error & { code?: string } = Object.assign(
          new Error("connect ECONNREFUSED 127.0.0.1:443"),
          { code: "ECONNREFUSED" },
        );
        throw err;
      },
      rest: {
        rateLimit: {
          async get() {
            const err: Error & { code?: string } = Object.assign(new Error("ECONNREFUSED"), {
              code: "ECONNREFUSED",
            });
            throw err;
          },
        },
      },
    };
  }
  throw new Error(`unknown SNAPSHOT_TEST_OCTOKIT_MODE: ${mode}`);
}

function isRateLimitError(err: unknown): { reset: string } | null {
  if (!err || typeof err !== "object") return null;
  const e = err as { status?: unknown; response?: { headers?: Record<string, string> }; documentation_url?: string };
  if (e.status !== 403) return null;
  const headers = e.response?.headers ?? {};
  const remaining = headers["x-ratelimit-remaining"];
  const reset = headers["x-ratelimit-reset"];
  if (remaining === "0" && reset) return { reset: new Date(Number(reset) * 1000).toISOString() };
  if (typeof e.documentation_url === "string" && /rate-limit/.test(e.documentation_url)) {
    return { reset: new Date(Date.now() + 3600 * 1000).toISOString() };
  }
  return null;
}

function isNetworkError(err: unknown): boolean {
  if (!err || typeof err !== "object") return false;
  const e = err as { code?: unknown; status?: unknown; message?: string };
  if (typeof e.code === "string" && /^(ECONN|ENOT|ETIMEDOUT|EAI_AGAIN)/.test(e.code)) return true;
  if (typeof e.status === "number" && e.status >= 500) return true;
  return false;
}

function stripMarkdownLinksAndCode(body: string): string {
  // Strip fenced code blocks, inline code, then collapse markdown links to label.
  return body
    .replace(/```[\s\S]*?```/g, "")
    .replace(/`[^`]*`/g, "")
    .replace(/!\[([^\]]*)\]\([^)]+\)/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .trim();
}

function buildBodyExcerpt(body: string | null): string | null {
  if (typeof body !== "string" || body.length === 0) return null;
  const stripped = stripMarkdownLinksAndCode(body);
  return stripped.slice(0, 280);
}

function mapIssue(issue: OctokitIssueLike): SnapshotIssueOut {
  const labels = (issue.labels ?? []).map((l) => (typeof l === "string" ? l : l?.name ?? "")).filter(Boolean);
  return {
    number: issue.number,
    title: issue.title,
    state: issue.state === "closed" ? "closed" : "open",
    html_url: issue.html_url,
    labels,
    milestone: issue.milestone?.title ?? null,
    body_excerpt: buildBodyExcerpt(issue.body),
    pull_request_url: null,
    comments: issue.comments ?? 0,
    updated_at: issue.updated_at,
  };
}

function atomicWriteJson(outPath: string, payload: SnapshotFileOut): void {
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  const tmp = `${outPath}.tmp`;
  const handle = fs.openSync(tmp, "w", 0o644);
  try {
    fs.writeSync(handle, JSON.stringify(payload, null, 2));
    fs.fsyncSync(handle);
  } finally {
    fs.closeSync(handle);
  }
  fs.renameSync(tmp, outPath);
}

async function main(): Promise<number> {
  const argv = parseArgv(process.argv.slice(2));

  // Validate --repo shape if explicitly passed.
  if (argv.repo !== null && !REPO_PATTERN.test(argv.repo)) {
    logErr(`[${HEADING}] invalid --repo value '${argv.repo}' — skipping`);
    return 0;
  }

  const repo = argv.repo ?? process.env["GITHUB_REPOSITORY"] ?? null;
  const token = process.env["GITHUB_TOKEN"];

  if (!token) {
    logErr(`[${HEADING}] no GITHUB_TOKEN — skipping snapshot generation`);
    return 0;
  }

  if (!repo || !REPO_PATTERN.test(repo)) {
    logErr(`[${HEADING}] no repo (set GITHUB_REPOSITORY or pass --repo) — skipping`);
    return 0;
  }

  const [owner, name] = repo.split("/", 2) as [string, string];

  let octokit: OctokitLike;
  try {
    octokit = await buildOctokit(token);
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    logErr(`[${HEADING}] network error: ${message} — proceeding with no write`);
    return 0;
  }

  let issues: OctokitIssueLike[];
  try {
    issues = await octokit.paginate("GET /repos/{owner}/{repo}/issues", {
      owner,
      repo: name,
      state: "all",
      per_page: 100,
    });
  } catch (err) {
    const rl = isRateLimitError(err);
    if (rl) {
      logErr(`[${HEADING}] rate limit reached (remaining=0, resets at ${rl.reset}) — proceeding with no write`);
      return 0;
    }
    if (isNetworkError(err)) {
      const message = err instanceof Error ? err.message : String(err);
      logErr(`[${HEADING}] network error: ${message} — proceeding with no write`);
      return 0;
    }
    // Unknown failure shape: treat as network error per spec degradation envelope.
    const message = err instanceof Error ? err.message : String(err);
    logErr(`[${HEADING}] network error: ${message} — proceeding with no write`);
    return 0;
  }

  // Filter PRs (issues endpoint returns both).
  const issueOnly = issues.filter((i) => !i.pull_request);

  // Read rate-limit info; fall back to defaults if the dedicated endpoint also fails.
  let limit = 5000;
  let remaining = 5000;
  let reset = new Date(Date.now() + 3600 * 1000).toISOString();
  try {
    const rl = await octokit.rest.rateLimit.get();
    limit = rl.data.rate.limit;
    remaining = rl.data.rate.remaining;
    reset = new Date(rl.data.rate.reset * 1000).toISOString();
  } catch {
    /* best-effort; defaults preserve schema validity */
  }

  const payload: SnapshotFileOut = {
    generated_at: new Date().toISOString(),
    repo,
    issues: issueOnly.map(mapIssue),
    rate_limit: { limit, remaining, reset },
  };

  if (argv.dryRun) {
    logOut(`[${HEADING}] dry-run: would write ${argv.out} with ${payload.issues.length} issues`);
    return 0;
  }

  try {
    atomicWriteJson(argv.out, payload);
  } catch (err) {
    // Atomic-write failure (EACCES / ENOSPC) is the only non-zero exit per spec.
    const message = err instanceof Error ? err.message : String(err);
    logErr(`[${HEADING}] write failed: ${message}`);
    return 1;
  }

  logOut(
    `[${HEADING}] wrote ${argv.out} (issues=${payload.issues.length}, generated_at=${payload.generated_at}, rate_limit_remaining=${remaining})`,
  );
  return 0;
}

main()
  .then((code) => process.exit(code))
  .catch((err) => {
    // Last-ditch envelope: fall back to non-zero exit per spec (CI bug surface).
    const message = err instanceof Error ? err.message : String(err);
    process.stderr.write(`[${HEADING}] unexpected error: ${message}\n`);
    process.exit(1);
  });
