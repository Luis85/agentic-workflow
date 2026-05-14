import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { test, expect, afterEach } from "vitest";
import { analyzeArtifact, hasFrontmatter, KNOWN_REQUIRED_FIELDS } from "../../scripts/lib/artifact-analysis.js";

const tmpDirs: string[] = [];

function makeTmp(): string {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "artifact-analysis-test-"));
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

test("analyzeArtifact missing file returns null", () => {
  const dir = makeTmp();
  const filePath = path.join(dir, "nonexistent.md");

  const result = analyzeArtifact(filePath);

  expect(result).toBeNull();
});

test("analyzeArtifact complete artifact returns score 100.0", () => {
  const dir = makeTmp();
  const filePath = path.join(dir, "spec.md");
  fs.writeFileSync(filePath, "---\ntitle: My Spec\nstage: specification\nstatus: complete\n---\n# Body\n", "utf8");

  const result = analyzeArtifact(filePath, ["title", "stage", "status"]);

  expect(result).not.toBeNull();
  expect(result!.completenessScore).toBe(100);
  expect(result!.missingFields).toHaveLength(0);
  expect(result!.requiredFieldsPresent).toEqual(["title", "stage", "status"]);
  expect(result!.stage).toBe("specification");
  expect(result!.status).toBe("complete");
});

test("analyzeArtifact partial artifact returns score < 100 with missingFields", () => {
  const dir = makeTmp();
  const filePath = path.join(dir, "spec.md");
  // Only 'title' present, missing 'stage' and 'status'
  fs.writeFileSync(filePath, "---\ntitle: Partial Spec\n---\n# Body\n", "utf8");

  const result = analyzeArtifact(filePath, ["title", "stage", "status"]);

  expect(result).not.toBeNull();
  expect(result!.completenessScore).toBeLessThan(100);
  expect(result!.missingFields).toContain("stage");
  expect(result!.missingFields).toContain("status");
  expect(result!.requiredFieldsPresent).toContain("title");
  expect(result!.stage).toBe("unknown");
  expect(result!.status).toBe("unknown");
});

test("analyzeArtifact with no frontmatter block returns score 0", () => {
  const dir = makeTmp();
  const filePath = path.join(dir, "bare.md");
  fs.writeFileSync(filePath, "# Just a heading\n\nNo frontmatter here.\n", "utf8");

  const result = analyzeArtifact(filePath, ["title", "stage", "status"]);

  expect(result).not.toBeNull();
  expect(result!.completenessScore).toBe(0);
  expect(result!.missingFields).toEqual(["title", "stage", "status"]);
  expect(result!.stage).toBe("unknown");
  expect(result!.status).toBe("unknown");
});

test("analyzeArtifact with empty requiredFields returns score 100 regardless", () => {
  const dir = makeTmp();
  const filePath = path.join(dir, "empty-fields.md");
  fs.writeFileSync(filePath, "---\nstage: idea\n---\n", "utf8");

  const result = analyzeArtifact(filePath, []);

  expect(result).not.toBeNull();
  expect(result!.completenessScore).toBe(100);
  expect(result!.missingFields).toHaveLength(0);
});

test("analyzeArtifact uses KNOWN_REQUIRED_FIELDS by default", () => {
  const dir = makeTmp();
  const filePath = path.join(dir, "default-fields.md");
  fs.writeFileSync(filePath, "---\ntitle: T\nstage: idea\nstatus: active\n---\n", "utf8");

  const result = analyzeArtifact(filePath);

  expect(result).not.toBeNull();
  // All KNOWN_REQUIRED_FIELDS must be satisfied for a perfect score
  const allPresent = KNOWN_REQUIRED_FIELDS.every((f) => result!.requiredFieldsPresent.includes(f));
  expect(allPresent).toBe(true);
  expect(result!.completenessScore).toBe(100);
});

test("hasFrontmatter returns false for missing file", () => {
  const dir = makeTmp();
  const filePath = path.join(dir, "missing.md");

  expect(hasFrontmatter(filePath)).toBe(false);
});

test("hasFrontmatter returns false when file has no frontmatter block", () => {
  const dir = makeTmp();
  const filePath = path.join(dir, "no-fm.md");
  fs.writeFileSync(filePath, "# Heading\n\nBody only.\n", "utf8");

  expect(hasFrontmatter(filePath)).toBe(false);
});

test("analyzeArtifact treats bare YAML key (empty-object value) as missing", () => {
  const dir = makeTmp();
  const filePath = path.join(dir, "bare-key.md");
  // YAML `status:` with no value parses as {} — must be treated as missing.
  fs.writeFileSync(filePath, "---\ntitle: T\nstage:\nstatus:\n---\n", "utf8");

  const result = analyzeArtifact(filePath, ["title", "stage", "status"]);

  expect(result).not.toBeNull();
  expect(result!.missingFields).toContain("stage");
  expect(result!.missingFields).toContain("status");
  expect(result!.stage).toBe("unknown");
  expect(result!.status).toBe("unknown");
  expect(result!.completenessScore).toBeLessThan(100);
});

test("hasFrontmatter returns true when file has a non-empty frontmatter block", () => {
  const dir = makeTmp();
  const filePath = path.join(dir, "has-fm.md");
  fs.writeFileSync(filePath, "---\ntitle: Present\n---\n# Body\n", "utf8");

  expect(hasFrontmatter(filePath)).toBe(true);
});
