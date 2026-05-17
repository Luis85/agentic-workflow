import { lstatSync, readdirSync, readFileSync } from "node:fs";
import { extname, join, relative, resolve } from "node:path";

const DEFAULT_EXTENSIONS = new Set([
  ".md",
  ".mdx",
  ".yaml",
  ".yml",
  ".json",
  ".txt",
]);

const MAX_FILE_BYTES = 8 * 1024;
const TRUNCATION_NOTE =
  "\n\n... (truncated — file exceeds 8 KB; the rule engine POC bundles the first 8 KB into the prompt)";

export interface CollectedFile {
  absolutePath: string;
  relativePath: string;
  bytes: number;
  truncated: boolean;
  content: string;
}

export interface CollectOptions {
  baseDir: string;
  extensions?: Set<string>;
  maxBytes?: number;
}

export function collectFiles(
  paths: string[],
  options: CollectOptions,
): CollectedFile[] {
  const extensions = options.extensions ?? DEFAULT_EXTENSIONS;
  const maxBytes = options.maxBytes ?? MAX_FILE_BYTES;
  const collected: CollectedFile[] = [];
  for (const raw of paths) {
    const abs = resolve(options.baseDir, raw);
    walk(abs, extensions, collected);
  }
  // Deterministic ordering by relative path.
  collected.sort((a, b) => a.absolutePath.localeCompare(b.absolutePath));
  return collected.map((f) => {
    const truncated = f.bytes > maxBytes;
    const content = truncated
      ? truncateToBytes(f.content, maxBytes) + TRUNCATION_NOTE
      : f.content;
    return {
      ...f,
      truncated,
      content,
      relativePath: relative(options.baseDir, f.absolutePath),
    };
  });
}

// Truncate a string to at most `maxBytes` of its UTF-8 encoding, ending
// on a codepoint boundary. Previously we called `.slice(0, maxBytes)`
// which counts UTF-16 code units, so a CJK / emoji-heavy file could
// emit a prompt block far larger than the advertised cap.
export function truncateToBytes(s: string, maxBytes: number): string {
  const buf = Buffer.from(s, "utf8");
  if (buf.byteLength <= maxBytes) return s;
  // Walk back from `maxBytes` until we land on a codepoint start byte.
  // In UTF-8, continuation bytes have the high two bits 10xxxxxx.
  let cut = maxBytes;
  while (cut > 0 && (buf[cut]! & 0xc0) === 0x80) {
    cut--;
  }
  return buf.subarray(0, cut).toString("utf8");
}

function walk(
  abs: string,
  extensions: Set<string>,
  out: CollectedFile[],
): void {
  let stat;
  try {
    // lstat (not stat) so we see the symlink itself rather than its
    // target. Symlinked directories are then skipped entirely, which
    // sidesteps cycles like a/ -> a/sub/back-to-a.
    stat = lstatSync(abs);
  } catch {
    throw new Error(`Path does not exist: ${abs}`);
  }
  if (stat.isSymbolicLink()) {
    // Deliberate: symlinks are an opt-in surface, not a default
    // recursion target. Skip silently.
    return;
  }
  if (stat.isFile()) {
    if (!extensions.has(extname(abs))) return;
    addFile(abs, out);
    return;
  }
  if (stat.isDirectory()) {
    for (const entry of readdirSync(abs).sort()) {
      // Skip hidden / node_modules / dist by default.
      if (entry.startsWith(".") || entry === "node_modules" || entry === "dist") {
        continue;
      }
      walk(join(abs, entry), extensions, out);
    }
    return;
  }
}

function addFile(abs: string, out: CollectedFile[]): void {
  const content = readFileSync(abs, "utf8");
  out.push({
    absolutePath: abs,
    relativePath: abs,
    bytes: Buffer.byteLength(content, "utf8"),
    truncated: false,
    content,
  });
}
