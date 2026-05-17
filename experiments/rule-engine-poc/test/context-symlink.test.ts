import { describe, expect, it } from "vitest";
import {
  mkdirSync,
  mkdtempSync,
  symlinkSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { collectFiles } from "../src/context.js";

describe("collectFiles symlink handling", () => {
  it("skips symlinks rather than following them (no infinite recursion on cycles)", () => {
    const dir = mkdtempSync(join(tmpdir(), "rep-poc-sym-"));
    writeFileSync(join(dir, "a.md"), "# A\n", "utf8");
    mkdirSync(join(dir, "sub"));
    writeFileSync(join(dir, "sub", "b.md"), "# B\n", "utf8");
    // Create a cycle: dir/sub/loop -> dir
    try {
      symlinkSync(dir, join(dir, "sub", "loop"));
    } catch {
      // Some filesystems (e.g., some CI containers) reject symlinks.
      // In that case the test is a no-op; the implementation is still safe.
      return;
    }
    const files = collectFiles([dir], { baseDir: dir });
    const names = files.map((f) => f.relativePath).sort();
    expect(names).toEqual(["a.md", "sub/b.md"]);
  });
});
