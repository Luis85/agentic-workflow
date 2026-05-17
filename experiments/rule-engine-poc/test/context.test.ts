import { describe, expect, it } from "vitest";
import { mkdirSync, mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { collectFiles } from "../src/context.js";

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
});
