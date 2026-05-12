import { defineConfig } from "vitest/config";

/**
 * Vitest configuration for the Specorator script test suite.
 *
 * Per SPEC-VITEST-005:
 * - `test.include` matches the migrated suite under `tests/scripts/`.
 * - `test.environment` is `"node"` because every script under test targets Node.
 * - `test.globals` is `false` (D3) so test files use explicit named imports.
 * - `test.isolate` is `true` (Vitest default; stated explicitly per D5) to keep
 *   per-file worker isolation. This protects monkey-patches in `runner.test.ts`
 *   from leaking across files.
 * - `test.coverage` is configured for the opt-in coverage command only. Coverage
 *   is not part of `npm run verify`.
 *
 * Forbidden fields (reporters, watch, setupFiles, testTimeout,
 * poolOptions, concurrent, alias) are deliberately omitted.
 */
export default defineConfig({
  test: {
    include: ["tests/scripts/**/*.test.ts"],
    environment: "node",
    globals: false,
    isolate: true,
    coverage: {
      provider: "v8",
      reporter: ["text", "lcov"],
    },
  },
});
