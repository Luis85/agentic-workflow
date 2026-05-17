import { describe, expect, it } from "vitest";
import { mkdirSync, mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { collectFiles, truncateToBytes } from "../src/context.js";

function setupFixture(): string {
  const dir = mkdtempSync(join(tmpdir(), "rep-poc-ctx-"));
  writeFileSync(join(dir, "a.md"), "# A\n", "utf8");
  writeFileSync(join(dir, "b.md"), "# B\n", "utf8");
  writeFileSync(join(dir, "ignore.bin"), "binary data", "utf8");
  mkdirSync(join(dir, "sub"));
  writeFileSync(join(dir, "sub", "c.md"), "# C\n", "utf8");
  mkdirSync(join(dir, "node_modules"));
  writeFileSync(join(dir, "node_modules", "should-skip.md"), "x", "utf8");
  return dir;
}

describe("collectFiles", () => {
  it("walks directories and skips non-allowed extensions", () => {
    const dir = setupFixture();
    const files = collectFiles([dir], { baseDir: dir });
    const names = files.map((f) => f.relativePath).sort();
    expect(names).toEqual(["a.md", "b.md", "sub/c.md"]);
  });

  it("emits files in deterministic order regardless of input order", () => {
    const dir = setupFixture();
    const a = collectFiles([join(dir, "b.md"), join(dir, "a.md")], { baseDir: dir });
    const b = collectFiles([join(dir, "a.md"), join(dir, "b.md")], { baseDir: dir });
    expect(a.map((f) => f.absolutePath)).toEqual(b.map((f) => f.absolutePath));
  });

  it("truncates files larger than maxBytes", () => {
    const dir = mkdtempSync(join(tmpdir(), "rep-poc-trunc-"));
    writeFileSync(join(dir, "big.md"), "x".repeat(10_000), "utf8");
    const files = collectFiles([dir], { baseDir: dir, maxBytes: 100 });
    expect(files[0]!.truncated).toBe(true);
    expect(files[0]!.content.length).toBeGreaterThan(100);
    expect(files[0]!.content.length).toBeLessThan(10_000);
  });

  it("throws helpfully for missing paths", () => {
    expect(() =>
      collectFiles(["/does/not/exist"], { baseDir: "/" }),
    ).toThrow(/Path does not exist/);
  });

  it("truncates multibyte content by bytes, not code units", () => {
    // Four-byte emoji ("🎯") repeated. JS .length is 2 per emoji (UTF-16
    // surrogate pair). Byte length is 4 per emoji.
    const dir = mkdtempSync(join(tmpdir(), "rep-poc-utf8-"));
    const target = "🎯".repeat(100); // 400 bytes UTF-8, 200 UTF-16 units
    writeFileSync(join(dir, "emoji.md"), target, "utf8");
    const files = collectFiles([dir], { baseDir: dir, maxBytes: 100 });
    expect(files[0]!.truncated).toBe(true);
    const bytesInContent = Buffer.byteLength(
      files[0]!.content.replace(/\n\n\.\.\..*/s, ""), // drop truncation note
      "utf8",
    );
    expect(bytesInContent).toBeLessThanOrEqual(100);
  });
});

describe("truncateToBytes", () => {
  it("returns the string unchanged when under the limit", () => {
    expect(truncateToBytes("hello", 100)).toBe("hello");
  });

  it("never splits a multibyte codepoint", () => {
    // "héllo" = 6 bytes (é = 2 bytes c3 a9). Truncating to 4 bytes
    // would land mid-é if we did naive byte-slice without boundary check.
    const truncated = truncateToBytes("héllo", 4);
    // Either "h" (1) or "hé" (3) — never 4 bytes ending mid-codepoint.
    const bytes = Buffer.byteLength(truncated, "utf8");
    expect(bytes).toBeLessThanOrEqual(4);
    // Decoded string must be valid (no replacement char).
    expect(truncated).not.toContain("�");
  });

  it("truncates ASCII at the exact byte boundary", () => {
    expect(truncateToBytes("hello world", 5)).toBe("hello");
  });
});
