/**
 * SPEC-SITE-008 — `resolveSnapshot(opts)` pure async function.
 *
 * Reads `sites/src/data/issues.json` (or any caller-supplied path), validates
 * it against `SnapshotFileSchema`, and reduces every failure mode to a
 * non-throwing union variant so the feature-tracker loader never aborts the
 * Astro build because of snapshot pathology.
 *
 *   absent           — file missing / unreadable.
 *   invalid (parse)  — file present but JSON parse failed.
 *   invalid (schema) — JSON parsed but failed `SnapshotFileSchema`.
 *   present          — valid file; `stale` flips above the `staleThresholdMs`.
 *
 * `now` is injectable for deterministic tests; the default returns wall-clock
 * time. `staleThresholdMs` defaults to 7 days (NFR-SITE-006). The freshness
 * math uses millisecond deltas, so DST-boundary correctness (EC-020) is free.
 */
import { promises as fs } from "node:fs";
import { SnapshotFileSchema, type SnapshotFile } from "../schemas.ts";

export interface ResolveSnapshotOptions {
  snapshotPath: string;
  /** Injectable clock for tests. Defaults to `() => new Date()`. */
  now?: () => Date;
  /** Threshold in ms above which a snapshot is reported as stale. Defaults to 7 days. */
  staleThresholdMs?: number;
}

export type SnapshotState =
  | { kind: "absent" }
  | { kind: "invalid"; reason: string }
  | { kind: "present"; data: SnapshotFile; ageMs: number; stale: boolean };

const DEFAULT_STALE_THRESHOLD_MS = 7 * 24 * 60 * 60 * 1000;

export async function resolveSnapshot(opts: ResolveSnapshotOptions): Promise<SnapshotState> {
  const now = opts.now ?? (() => new Date());
  const staleThresholdMs = opts.staleThresholdMs ?? DEFAULT_STALE_THRESHOLD_MS;

  let raw: string;
  try {
    raw = await fs.readFile(opts.snapshotPath, "utf8");
  } catch {
    return { kind: "absent" };
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    return { kind: "invalid", reason: `parse: ${message}` };
  }

  const validated = SnapshotFileSchema.safeParse(parsed);
  if (!validated.success) {
    const issuePath = validated.error.issues[0]?.path?.join(".") || "<unknown>";
    return { kind: "invalid", reason: `schema: ${issuePath}` };
  }

  const generatedAtMs = Date.parse(validated.data.generated_at);
  const ageMs = now().getTime() - generatedAtMs;
  const stale = ageMs > staleThresholdMs;

  return { kind: "present", data: validated.data, ageMs, stale };
}
