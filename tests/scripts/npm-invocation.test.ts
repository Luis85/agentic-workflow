import { describe, expect, it } from "vitest";
import { npmInvocation } from "../../scripts/lib/npm-invocation.js";

describe("npmInvocation", () => {
  it("uses the active npm CLI when npm_execpath is available", () => {
    const invocation = npmInvocation(["ci"], {
      env: { npm_execpath: "C:\\Users\\dev\\AppData\\Roaming\\npm\\node_modules\\npm\\bin\\npm-cli.js" },
      platform: "win32",
    });

    expect(invocation.command).toBe(process.execPath);
    expect(invocation.args).toEqual([
      "C:\\Users\\dev\\AppData\\Roaming\\npm\\node_modules\\npm\\bin\\npm-cli.js",
      "ci",
    ]);
  });

  it("falls back to npm.cmd on Windows outside npm", () => {
    expect(npmInvocation(["run", "verify"], { env: {}, platform: "win32" })).toEqual({
      command: "npm.cmd",
      args: ["run", "verify"],
    });
  });

  it("falls back to npm on non-Windows platforms outside npm", () => {
    expect(npmInvocation(["run", "verify"], { env: {}, platform: "linux" })).toEqual({
      command: "npm",
      args: ["run", "verify"],
    });
  });
});
