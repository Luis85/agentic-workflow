import { spawn } from "node:child_process";
import { platform } from "node:os";

// Best-effort: try to open `path` in the OS default browser.
// Returns a Promise<boolean> that resolves true only when the opener
// process actually exits cleanly (or stays alive past the safety
// window), false otherwise — including the common headless case
// where xdg-open spawns successfully but then immediately exits
// non-zero because no browser handler is registered.
//
// Codex round 11 P2: spawn alone is not a success signal because
// xdg-open / open / cmd start can all exit non-zero after spawning.
// We now wait for the `exit` event and check the exit code.
export function openInBrowser(path: string): Promise<boolean> {
  return new Promise((resolve) => {
    let settled = false;
    const finish = (ok: boolean): void => {
      if (settled) return;
      settled = true;
      resolve(ok);
    };

    const isWin = platform() === "win32";
    const cmd = isWin ? "cmd" : platform() === "darwin" ? "open" : "xdg-open";
    // On Windows, `start` is a cmd.exe built-in, not a standalone exe;
    // spawning it directly raises ENOENT. The empty "" is the window
    // title — without it, cmd interprets the first quoted arg as the title.
    const args = isWin ? ["/c", "start", "", path] : [path];

    try {
      const child = spawn(cmd, args, {
        stdio: "ignore",
        detached: true,
      });
      child.on("error", () => finish(false));
      child.on("spawn", () => child.unref());
      child.on("exit", (code) => {
        // xdg-open / open / cmd start all exit promptly. Zero (or
        // signal-terminated with null) means the OS handed off
        // successfully; non-zero means no handler / unknown protocol.
        finish(code === 0 || code === null);
      });
      // Safety net: if the opener daemonises and never delivers an
      // `exit` event in our process tree within 1s, assume the
      // hand-off worked. Rare on the three supported platforms.
      setTimeout(() => finish(true), 1000);
    } catch {
      finish(false);
    }
  });
}
