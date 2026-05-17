import { describe, expect, it } from "vitest";
import {
  FORBIDDEN_FIELDS,
  PROMPT_HASH_FIELD,
  validateExtraction,
} from "../src/validate.js";
import type { FlagSchema } from "../src/flag-schema.js";

const schema: FlagSchema = {
  ci_passing: { type: "boolean", description: "ci is green", example: true },
  approvals_count: { type: "number", description: "review approvals", example: 2 },
  current_stage: {
    type: "string",
    description: "lifecycle stage",
    example: "implementation",
    allowed_values: ["idea", "implementation", "review"],
  },
  files_touched: {
    type: "string[]",
    description: "files in the diff",
    example: ["a.ts"],
  },
};

describe("validateExtraction", () => {
  it("accepts a well-formed extraction", () => {
    const r = validateExtraction(
      {
        ci_passing: true,
        approvals_count: 2,
        current_stage: "implementation",
        files_touched: ["a.ts", "b.ts"],
      },
      schema,
    );
    expect(r.ok).toBe(true);
    expect(r.errors).toHaveLength(0);
    expect(r.warnings).toHaveLength(0);
  });

  it("flags forbidden fields as errors", () => {
    const r = validateExtraction({ verdict: "blocked", ci_passing: true }, schema);
    expect(r.ok).toBe(false);
    expect(r.errors[0]!.code).toBe("forbidden-field");
    expect(r.errors[0]!.path).toBe("verdict");
  });

  it("flags every forbidden field name", () => {
    const input: Record<string, unknown> = {};
    for (const f of FORBIDDEN_FIELDS) input[f] = "x";
    const r = validateExtraction(input, schema);
    expect(r.errors).toHaveLength(FORBIDDEN_FIELDS.length);
  });

  it("warns on unknown flags but does not error", () => {
    const r = validateExtraction({ ci_passing: true, bogus: 1 }, schema);
    expect(r.ok).toBe(true);
    expect(r.warnings).toHaveLength(1);
    expect(r.warnings[0]!.code).toBe("unknown-flag");
    expect(r.warnings[0]!.path).toBe("bogus");
  });

  it("errors on type mismatch for booleans", () => {
    const r = validateExtraction({ ci_passing: "yes" }, schema);
    expect(r.ok).toBe(false);
    expect(r.errors[0]!.code).toBe("type-mismatch");
  });

  it("includes the observed string value in the type-mismatch message", () => {
    const r = validateExtraction({ ci_passing: "yes" }, schema);
    expect(r.errors[0]!.message).toContain("got string");
    expect(r.errors[0]!.message).toContain('"yes"');
  });

  it("includes the observed array value in the type-mismatch message", () => {
    const r = validateExtraction({ ci_passing: [1, 2, 3] }, schema);
    expect(r.errors[0]!.code).toBe("type-mismatch");
    expect(r.errors[0]!.message).toContain("[1,2,3]");
  });

  it("truncates very long observed values in the type-mismatch message", () => {
    const long = "x".repeat(500);
    const r = validateExtraction({ ci_passing: long }, schema);
    expect(r.errors[0]!.code).toBe("type-mismatch");
    // 80-char cap on the rendered form; ellipsis indicates truncation.
    expect(r.errors[0]!.message).toContain("…");
    expect(r.errors[0]!.message.length).toBeLessThan(200);
  });

  it("errors on non-finite numbers", () => {
    const r = validateExtraction({ approvals_count: NaN }, schema);
    expect(r.ok).toBe(false);
    expect(r.errors[0]!.code).toBe("type-mismatch");
  });

  it("errors on non-string entries in string[] flags", () => {
    const r = validateExtraction({ files_touched: ["a.ts", 7] as unknown[] }, schema);
    expect(r.ok).toBe(false);
    expect(r.errors[0]!.message).toMatch(/non-string at index 1/);
  });

  it("errors on disallowed enum values", () => {
    const r = validateExtraction({ current_stage: "boozeday" }, schema);
    expect(r.ok).toBe(false);
    expect(r.errors[0]!.code).toBe("disallowed-value");
  });

  it("warns (but does not error) when a flag value is null", () => {
    const r = validateExtraction({ ci_passing: null }, schema);
    expect(r.ok).toBe(true);
    expect(r.warnings).toHaveLength(1);
    expect(r.warnings[0]!.code).toBe("null-value-omit-instead");
    expect(r.warnings[0]!.path).toBe("ci_passing");
  });

  describe("with expectedPromptHash", () => {
    it("errors when extraction omits the hash field", () => {
      const r = validateExtraction({ ci_passing: true }, schema, {
        expectedPromptHash: "abc",
      });
      expect(r.errors[0]!.code).toBe("missing-prompt-hash");
    });

    it("errors when hash mismatches", () => {
      const r = validateExtraction(
        { ci_passing: true, [PROMPT_HASH_FIELD]: "xyz" },
        schema,
        { expectedPromptHash: "abc" },
      );
      expect(r.errors[0]!.code).toBe("stale-extraction");
    });

    it("passes when hash matches", () => {
      const r = validateExtraction(
        { ci_passing: true, [PROMPT_HASH_FIELD]: "abc" },
        schema,
        { expectedPromptHash: "abc" },
      );
      expect(r.ok).toBe(true);
    });
  });
});
