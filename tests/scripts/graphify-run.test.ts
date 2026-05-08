import { test, expect } from "vitest";
import type { SpawnSyncOptions, SpawnSyncReturns } from "node:child_process";
import {
  MISSING_GRAPHIFY_MESSAGE,
  USAGE,
  graphifyArgs,
  runGraphifyWrapper,
} from "../../scripts/graphify-run.js";

type Call = {
  command: string;
  args: readonly string[];
  options: SpawnSyncOptions;
};

function ok(): SpawnSyncReturns<Buffer> {
  return {
    pid: 1,
    output: [],
    stdout: Buffer.alloc(0),
    stderr: Buffer.alloc(0),
    status: 0,
    signal: null,
  };
}

function failed(status = 1): SpawnSyncReturns<Buffer> {
  return {
    pid: 1,
    output: [],
    stdout: Buffer.alloc(0),
    stderr: Buffer.alloc(0),
    status,
    signal: null,
  };
}

function withError(code: string): SpawnSyncReturns<Buffer> {
  return {
    ...failed(1),
    error: Object.assign(new Error(code), { code }),
  };
}

function spawnSequence(results: SpawnSyncReturns<Buffer>[]) {
  const calls: Call[] = [];
  const spawn = (command: string, args: readonly string[], options: SpawnSyncOptions) => {
    calls.push({ command, args, options });
    return results.shift() ?? ok();
  };
  return { calls, spawn };
}

test("TEST-GRAPH-001: --help is rejected by the wrapper", () => {
  const { calls, spawn } = spawnSequence([ok()]);
  const result = runGraphifyWrapper(["--help"], spawn, "linux");

  expect(result.code).toBe(3);
  expect(result.stderr).toBe(USAGE);
  expect(calls).toEqual([]);
});

test("TEST-GRAPH-002: full graph run dispatches graphify update with force into graph/", () => {
  const { calls, spawn } = spawnSequence([ok(), ok()]);
  const result = runGraphifyWrapper([], spawn, "linux", {});

  expect(result.code).toBe(0);
  expect(calls[0].command).toBe("graphify");
  expect(calls[0].args).toEqual(["--help"]);
  expect(calls[0].options.stdio).toBe("ignore");
  expect(calls[1].command).toBe("graphify");
  expect(calls[1].args).toEqual(["update", ".", "--force"]);
  expect(calls[1].options.stdio).toBe("inherit");
  expect((calls[1].options.env as NodeJS.ProcessEnv).GRAPHIFY_OUT).toBe("graph");
  expect((calls[1].options.env as NodeJS.ProcessEnv).GRAPHIFY_NO_TIPS).toBe("1");
});

test("TEST-GRAPH-003: incremental graph run dispatches graphify update without force", () => {
  const { calls, spawn } = spawnSequence([ok(), ok()]);
  const result = runGraphifyWrapper(["--update"], spawn, "linux", {});

  expect(result.code).toBe(0);
  expect(calls[1].args).toEqual(["update", "."]);
});

test("TEST-GRAPH-004: missing graphify exits 1 with the documented message", () => {
  const { spawn } = spawnSequence([withError("ENOENT")]);
  const result = runGraphifyWrapper([], spawn, "linux");

  expect(result.code).toBe(1);
  expect(result.stderr).toBe(MISSING_GRAPHIFY_MESSAGE);
});

test("TEST-GRAPH-005: unsupported arguments are rejected", () => {
  const { calls, spawn } = spawnSequence([ok()]);
  const result = runGraphifyWrapper(["--bad-arg"], spawn, "linux");

  expect(result.code).toBe(3);
  expect(result.stderr).toBe(USAGE);
  expect(calls).toEqual([]);
});

test("TEST-GRAPH-006: non-zero graphify availability check exits 1", () => {
  const { spawn } = spawnSequence([failed(1)]);
  const result = runGraphifyWrapper([], spawn, "linux");

  expect(result.code).toBe(1);
  expect(result.stderr).toBe(MISSING_GRAPHIFY_MESSAGE);
});

test("TEST-GRAPH-012: graphify failure after availability exits 2", () => {
  const { spawn } = spawnSequence([ok(), failed(7)]);
  const result = runGraphifyWrapper([], spawn, "linux");

  expect(result.code).toBe(2);
});

test("EC-GRAPH-003: Windows runs graphify through the shell for command shims", () => {
  const { calls, spawn } = spawnSequence([ok(), ok()]);
  const result = runGraphifyWrapper([], spawn, "win32");

  expect(result.code).toBe(0);
  expect(calls[0].options.shell).toBe(true);
  expect(calls[1].options.shell).toBe(true);
});

test("graphifyArgs documents full and incremental argv", () => {
  expect(graphifyArgs(false)).toEqual(["update", ".", "--force"]);
  expect(graphifyArgs(true)).toEqual(["update", "."]);
});
