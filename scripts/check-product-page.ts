/**
 * check:product-page — verify the Astro product page contract.
 *
 * Implements SPEC-SITE-006 (REQ-SITE-014, REQ-SITE-020, NFR-SITE-006).
 *
 * Behaviour:
 *   1. Sites-absent skip (REQ-SITE-020) — if `sites/` is missing, log and exit 0.
 *   2. Assert four required artefacts exist:
 *        - sites/src/pages/index.astro
 *        - sites/astro.config.ts
 *        - sites/src/styles/global.css
 *        - .github/workflows/pages.yml
 *      Also assert the public-asset existence check delegated by T-SITE-039:
 *        - sites/public/assets/specorator-mark.svg
 *   3. Astro layout check — `pages.yml` must contain `path: sites/dist`
 *      under an `actions/upload-pages-artifact` step.
 *   4. Build-artefact check — when `CHECK_REQUIRE_BUILT=1`, additionally
 *      assert `sites/dist/index.html` exists and is non-empty.
 *   5. Snapshot-freshness warning (NFR-SITE-006) — if
 *      `sites/src/data/issues.json` exists and `generated_at` is older than
 *      seven days, emit a non-blocking WARNING; do not fail.
 *   6. Token-bridge sanity — assert `sites/src/styles/global.css` contains
 *      an `@import` line resolving to
 *      `.claude/skills/specorator-design/colors_and_type.css`.
 *
 * Stable log-line contracts (grep-tested by `tests/scripts/check-product-page.test.ts`):
 *   - `[check:product-page] sites/ not present, skipping product-page checks` (stdout)
 *   - `[check:product-page] missing required artefact: <path>`                 (stderr)
 *   - `[check:product-page] .github/workflows/pages.yml does not upload from sites/dist` (stderr)
 *   - `[check:product-page] WARNING: snapshot at sites/src/data/issues.json is <n> days old (>7 day threshold)` (stderr)
 *   - `[check:product-page] global.css does not @import canonical brand tokens` (stderr)
 *   - `[check:product-page] OK`                                                (stdout)
 *
 * Exit 0 on all-pass (with optional warnings); exit 1 on any required-artefact
 * miss or pages.yml upload-path mismatch.
 */
import fs from "node:fs";
import path from "node:path";
import { repoRoot } from "./lib/repo.js";

const HEADING = "check:product-page";
const sitesDir = path.join(repoRoot, "sites");
const REQUIRED_ARTEFACTS = [
  "sites/src/pages/index.astro",
  "sites/astro.config.ts",
  "sites/src/styles/global.css",
  ".github/workflows/pages.yml",
  "sites/public/assets/specorator-mark.svg",
] as const;
const SNAPSHOT_REL = "sites/src/data/issues.json";
const STALE_THRESHOLD_MS = 7 * 24 * 60 * 60 * 1000;

function logOut(line: string): void {
  process.stdout.write(line + "\n");
}

function logErr(line: string): void {
  process.stderr.write(line + "\n");
}

function checkPagesUploadPath(yamlText: string): "ok" | "wrong-path" {
  // Scope this check to the Pages artifact upload step. Other workflow steps
  // may legitimately use `path: sites/...` for cache or diagnostic artifacts.
  const PATH_LINE = /^\s*path:\s*(?:"([^"]*)"|'([^']*)'|([^\s#]+))\s*(?:#.*)?$/;
  // Accept all three YAML scalar forms for the action reference: unquoted,
  // double-quoted, or single-quoted. The earlier unquoted-only pattern
  // missed `uses: "actions/upload-pages-artifact@v3"`, so a correct
  // `path: sites/dist` was misreported as missing (Codex P2 follow-up on
  // PR #395).
  const USES_UPLOAD_PAGES_ARTIFACT =
    /^\s*(?:-\s*)?uses:\s*["']?actions\/upload-pages-artifact@/;
  // Match any new YAML step: a list-item dash followed by a key (`name`,
  // `uses`, `run`, `if`, `id`, `env`, `with`, `continue-on-error`, …).
  // The earlier name|uses|run-only pattern leaked `inUploadStep` into the
  // next step when that step started with `- if:` or `- id:`, causing a
  // later unrelated `with.path` to be misread as the Pages upload path
  // (Codex P2 on PR #395).
  const STEP_START = /^\s*-\s+[A-Za-z][A-Za-z0-9_-]*:\s*/;
  let inUploadStep = false;

  for (const line of yamlText.split(/\r?\n/)) {
    if (STEP_START.test(line) && !USES_UPLOAD_PAGES_ARTIFACT.test(line)) {
      inUploadStep = false;
    }
    if (USES_UPLOAD_PAGES_ARTIFACT.test(line)) {
      inUploadStep = true;
      continue;
    }
    if (!inUploadStep) continue;

    const match = line.match(PATH_LINE);
    if (!match) continue;
    const value = match[1] ?? match[2] ?? match[3] ?? "";
    return value === "sites/dist" ? "ok" : "wrong-path";
  }
  return "wrong-path";
}

interface SnapshotShape {
  generated_at?: unknown;
}

function checkSnapshotFreshness(snapshotPath: string): { stale: false } | { stale: true; days: number } | null {
  if (!fs.existsSync(snapshotPath)) return null;
  let parsed: SnapshotShape;
  try {
    parsed = JSON.parse(fs.readFileSync(snapshotPath, "utf8")) as SnapshotShape;
  } catch {
    return null; // unparsable file — owned by snapshot-resolver / Zod path, not this check.
  }
  if (typeof parsed.generated_at !== "string") return null;
  const generatedMs = Date.parse(parsed.generated_at);
  if (Number.isNaN(generatedMs)) return null;
  const ageMs = Date.now() - generatedMs;
  if (ageMs > STALE_THRESHOLD_MS) {
    return { stale: true, days: Math.floor(ageMs / (24 * 60 * 60 * 1000)) };
  }
  return { stale: false };
}

const IMPORT_PATTERN = /@import\s+(?:url\(\s*)?["']([^"']+)["']\s*\)?\s*;?/g;

function checkTokenBridge(globalCssPath: string): boolean {
  if (!fs.existsSync(globalCssPath)) return false;
  const css = fs.readFileSync(globalCssPath, "utf8");
  const canonical = path.normalize(
    path.join(repoRoot, ".claude/skills/specorator-design/colors_and_type.css"),
  );
  const dir = path.dirname(globalCssPath);
  for (const match of css.matchAll(IMPORT_PATTERN)) {
    const argument = match[1];
    if (typeof argument !== "string" || argument.length === 0) continue;
    if (/^[a-z]+:/i.test(argument)) continue;
    if (!argument.startsWith(".") && !path.isAbsolute(argument)) continue;
    const resolved = path.normalize(path.resolve(dir, argument));
    if (resolved === canonical) return true;
  }
  return false;
}

function main(): number {
  // Step 1 — sites/ absent skip path (REQ-SITE-020).
  if (!fs.existsSync(sitesDir)) {
    logOut(`[${HEADING}] sites/ not present, skipping product-page checks`);
    return 0;
  }

  let failed = false;

  // Step 2 — required artefacts.
  for (const rel of REQUIRED_ARTEFACTS) {
    const abs = path.join(repoRoot, rel);
    if (!fs.existsSync(abs)) {
      logErr(`[${HEADING}] missing required artefact: ${rel}`);
      failed = true;
    }
  }

  // Step 3 — pages.yml upload path. Skip when the file itself is missing
  // (that error has already been recorded above).
  const pagesYmlPath = path.join(repoRoot, ".github/workflows/pages.yml");
  if (fs.existsSync(pagesYmlPath)) {
    const yamlText = fs.readFileSync(pagesYmlPath, "utf8");
    if (checkPagesUploadPath(yamlText) !== "ok") {
      logErr(`[${HEADING}] .github/workflows/pages.yml does not upload from sites/dist`);
      failed = true;
    }
  }

  // Step 4 — build-artefact check (gated on CHECK_REQUIRE_BUILT=1).
  if (process.env["CHECK_REQUIRE_BUILT"] === "1") {
    const built = path.join(repoRoot, "sites/dist/index.html");
    if (!fs.existsSync(built) || fs.statSync(built).size === 0) {
      logErr(`[${HEADING}] missing required artefact: sites/dist/index.html`);
      failed = true;
    }
  }

  // Step 6 (before 5 so token-bridge errors surface as exit 1 too) — token bridge.
  const globalCssPath = path.join(repoRoot, "sites/src/styles/global.css");
  if (fs.existsSync(globalCssPath) && !checkTokenBridge(globalCssPath)) {
    logErr(`[${HEADING}] global.css does not @import canonical brand tokens`);
    failed = true;
  }

  // Step 5 — snapshot staleness warning (non-blocking).
  const freshness = checkSnapshotFreshness(path.join(repoRoot, SNAPSHOT_REL));
  if (freshness && freshness.stale) {
    logErr(
      `[${HEADING}] WARNING: snapshot at ${SNAPSHOT_REL} is ${freshness.days} days old (>7 day threshold)`,
    );
  }

  if (failed) return 1;
  logOut(`[${HEADING}] OK`);
  return 0;
}

process.exit(main());
