/**
 * Lifecycle-stage data source — derived from `docs/specorator.md` §3
 * "Stages, artifacts, and quality gates".
 *
 * The stage names + owners parsed from the upstream Markdown table are the
 * single source of truth for the product-tour section (REQ-SITE-003 via
 * T-SITE-019 / TourSection.astro). The lane assignment is derived from the
 * lifecycle-class taxonomy in `AGENTS.md` §"Agent classes" (define / build
 * / ship lanes) and from `docs/specorator.md` §3.0 `roadmap_status` table.
 *
 * The loader is invoked at build time (Astro/Vite SSR) so a future change
 * to `docs/specorator.md` propagates to the deployed page without edits in
 * `sites/src/`. No hardcoded copy lives here — only the lane mapping (which
 * is itself a deterministic function of the stage number).
 */
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { readFile } from "node:fs/promises";

const here = dirname(fileURLToPath(import.meta.url));
const defaultSpecoratorMd = resolve(here, "../../../../docs/specorator.md");

export type Lane = "define" | "build" | "ship";

export interface LifecycleStage {
  number: number;
  name: string;
  owner: string;
  lane: Lane;
}

/**
 * Lane assignment per `AGENTS.md` §"Agent classes" + design.md Part B §B.3
 * lane-token table.
 *
 *   1 idea, 2 research, 3 requirements, 4 design, 5 specification → define
 *   6 tasks, 7 implementation, 8 testing                          → build
 *   9 review, 10 release, 11 learning                             → ship
 */
function laneFor(number: number): Lane {
  if (number <= 5) return "define";
  if (number <= 8) return "build";
  return "ship";
}

/**
 * Parse the stage table out of `docs/specorator.md` §3. The table follows
 * the format:
 *   | # | Stage | Owner | Output (in `specs/<feature>/`) | Template |
 *   |---|---|---|---|---|
 *   | 1 | Idea | Analyst | `idea.md` | … |
 *
 * We tolerate whitespace and Markdown link wrappers in the cells.
 */
function parseStageTable(markdown: string): LifecycleStage[] {
  const lines = markdown.split(/\r?\n/);
  const rowPattern = /^\|\s*(\d{1,2})\s*\|\s*([^|]+?)\s*\|\s*([^|]+?)\s*\|/;
  const stages: LifecycleStage[] = [];
  let inSection = false;

  for (const line of lines) {
    if (line.trim().startsWith("## 3.")) {
      inSection = true;
      continue;
    }
    if (inSection && line.startsWith("## ") && !line.trim().startsWith("## 3.")) {
      break;
    }
    if (!inSection) continue;
    const match = line.match(rowPattern);
    if (!match) continue;
    const number = Number(match[1]);
    const rawName = (match[2] ?? "").trim();
    const rawOwner = (match[3] ?? "").trim();
    if (!Number.isFinite(number) || number < 1 || number > 11) continue;
    // Strip Markdown links / inline-code from the cell text — the upstream
    // table renders most cells as plain text, but defensively unwrap.
    const stripCell = (s: string) =>
      s
        .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
        .replace(/`([^`]+)`/g, "$1")
        .trim();
    const name = stripCell(rawName);
    const owner = stripCell(rawOwner);
    if (!name || !owner) continue;
    stages.push({ number, name, owner, lane: laneFor(number) });
  }

  // Deduplicate by stage number (table may appear twice in some renders);
  // keep the first occurrence.
  const seen = new Set<number>();
  return stages.filter((s) => {
    if (seen.has(s.number)) return false;
    seen.add(s.number);
    return true;
  });
}

export interface LoadLifecycleStagesOptions {
  /** Path override — primarily for tests. */
  specoratorMdPath?: string;
}

/**
 * Read and parse the lifecycle stage table from `docs/specorator.md` at
 * build time. Throws if the table is missing or yields fewer than 11 rows
 * (the canonical lifecycle has exactly 11 stages — anything less indicates
 * an upstream regression that should fail the build per REQ-SITE-007's
 * empty-collection spirit).
 */
export async function loadLifecycleStages(
  opts: LoadLifecycleStagesOptions = {},
): Promise<LifecycleStage[]> {
  const path = opts.specoratorMdPath ?? defaultSpecoratorMd;
  const text = await readFile(path, "utf8");
  const stages = parseStageTable(text);
  if (stages.length < 11) {
    throw new Error(
      `[astro-product-page] tour: parsed ${stages.length} lifecycle stages from ${path}; ` +
        `expected 11 (the canonical lifecycle defined in docs/specorator.md §3). ` +
        `Has the upstream table changed shape?`,
    );
  }
  return stages;
}
