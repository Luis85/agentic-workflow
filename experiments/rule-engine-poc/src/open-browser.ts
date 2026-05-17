import { spawn } from "node:child_process";
import { platform } from "node:os";

// Best-effort: try to open `path` in the OS default browser.
// Returns a Promise<boolean> that resolves true if the child process
// successfully spawned, false otherwise (no xdg-open installed,
// headless container, etc.).
//
// We wait briefly for either the `spawn` success event or the `error`
// event to fire before resolving, so the caller's status message
// reflects reality. A short timeout caps the worst case.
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
      child.on("spawn", () => {
        child.unref();
        finish(true);
      });
      // Safety net: if neither event fires within 250 ms (some platforms
      // are stingy with the `spawn` event), assume success — the child
      // has been forked, we just don't have positive confirmation.
      setTimeout(() => finish(true), 250);
    } catch {
      finish(false);
    }
  });
}
