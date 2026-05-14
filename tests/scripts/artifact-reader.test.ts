import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { test, expect, afterEach } from "vitest";
import { z } from "zod";
import { readArtifact, readArtifactOrNull } from "../../scripts/lib/artifact-reader.js";

const tmpDirs: string[] = [];

function makeTmp(): string {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "artifact-reader-test-"));
  tmpDirs.push(dir);
  return dir;
}

afterEach(() => {
  for (const dir of tmpDirs.splice(0)) {
    try {
      fs.rmSync(dir, { recursive: true, force: true });
    } catch {
      // best-effort cleanup
    }
  }
});

const SimpleSchema = z.object({
  title: z.string(),
  status: z.string().optional(),
});

test("readArtifact returns typed data for valid frontmatter", () => {
  const dir = makeTmp();
  const filePath = path.join(dir, "test.md");
  fs.writeFileSync(filePath, "---\ntitle: Hello World\nstatus: active\n---\n# Body\n", "utf8");

  const result = readArtifact(filePath, SimpleSchema);

  expect(result.data.title).toBe("Hello World");
  expect(result.data.status).toBe("active");
  expect(result.frontmatterRaw).toBe("title: Hello World\nstatus: active");
  expect(result.body).toBe("# Body\n");
  expect(result.path).toBe(filePath);
});

test("readArtifact throws ZodError when required field is missing", () => {
  const dir = makeTmp();
  const filePath = path.join(dir, "test.md");
  // Missing required 'title' field
  fs.writeFileSync(filePath, "---\nstatus: active\n---\n# Body\n", "utf8");

  expect(() => readArtifact(filePath, SimpleSchema)).toThrow();
});

test("readArtifact throws when file does not exist", () => {
  const dir = makeTmp();
  const filePath = path.join(dir, "nonexistent.md");

  expect(() => readArtifact(filePath, SimpleSchema)).toThrow(expect.objectContaining({ code: "ENOENT" }));
});

test("readArtifactOrNull returns null when file does not exist", () => {
  const dir = makeTmp();
  const filePath = path.join(dir, "nonexistent.md");

  const result = readArtifactOrNull(filePath, SimpleSchema);

  expect(result).toBeNull();
});

test("readArtifactOrNull returns typed data when file exists", () => {
  const dir = makeTmp();
  const filePath = path.join(dir, "test.md");
  fs.writeFileSync(filePath, "---\ntitle: Present\n---\n", "utf8");

  const result = readArtifactOrNull(filePath, SimpleSchema);

  expect(result).not.toBeNull();
  expect(result!.data.title).toBe("Present");
});

test("readArtifactOrNull throws ZodError when file exists but frontmatter is invalid", () => {
  const dir = makeTmp();
  const filePath = path.join(dir, "test.md");
  // Missing required 'title' field
  fs.writeFileSync(filePath, "---\nstatus: only\n---\n# Body\n", "utf8");

  expect(() => readArtifactOrNull(filePath, SimpleSchema)).toThrow();
});

test("readArtifact with no frontmatter block calls schema.parse({}) which throws ZodError for required fields", () => {
  const dir = makeTmp();
  const filePath = path.join(dir, "test.md");
  // No frontmatter block at all
  fs.writeFileSync(filePath, "# Just a heading\n\nSome body text.\n", "utf8");

  expect(() => readArtifact(filePath, SimpleSchema)).toThrow();
});

test("readArtifact with no frontmatter block succeeds for all-optional schema", () => {
  const dir = makeTmp();
  const filePath = path.join(dir, "test.md");
  const AllOptionalSchema = z.object({
    title: z.string().optional(),
    status: z.string().optional(),
  });
  fs.writeFileSync(filePath, "# Just a heading\n\nSome body text.\n", "utf8");

  const result = readArtifact(filePath, AllOptionalSchema);

  expect(result.data.title).toBeUndefined();
  expect(result.data.status).toBeUndefined();
  // No frontmatter block → body is the full text
  expect(result.frontmatterRaw).toBe("");
});
