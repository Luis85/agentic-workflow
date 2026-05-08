/**
 * Resolve an npm command invocation that works from both npm scripts and
 * direct node/tsx script execution.
 */
export function npmInvocation(
  args: string[],
  options: { env?: NodeJS.ProcessEnv; platform?: NodeJS.Platform } = {},
): { command: string; args: string[] } {
  const env = options.env ?? process.env;
  const platform = options.platform ?? process.platform;

  if (env.npm_execpath) {
    return { command: process.execPath, args: [env.npm_execpath, ...args] };
  }

  if (platform === "win32") {
    return { command: "npm.cmd", args };
  }

  return { command: "npm", args };
}
