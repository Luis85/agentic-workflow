import { spawn } from "node:child_process";
import { platform } from "node:os";

// Best-effort: try to open `path` in the OS default browser.
// Never throws; returns true if a child was spawned, false otherwise.
// Intended for local dev. In containers / CI the spawn typically fails
// silently and the caller falls back to printing the file path.
export function openInBrowser(path: string): boolean {
  const cmd =
    platform() === "darwin"
      ? "open"
      : platform() === "win32"
        ? "start"
        : "xdg-open";
  try {
    const child = spawn(cmd, [path], {
      stdio: "ignore",
      detached: true,
    });
    child.on("error", () => {
      // Swallow — common when the OS has no default browser handler
      // (e.g., headless containers).
    });
    child.unref();
    return true;
  } catch {
    return false;
  }
}
