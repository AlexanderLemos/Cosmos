/**
 * Read-only probing of a working directory for project resolution. Uses the `git`
 * executable and never writes to the repository.
 */
import { execFile } from "node:child_process";
import { access, constants, realpath, stat } from "node:fs/promises";
import { homedir } from "node:os";
import { delimiter, isAbsolute, join } from "node:path";
import { promisify } from "node:util";
import { isUnsafeCwd, normalizeRemote } from "@cosmos/core";

const run = promisify(execFile);
const GIT_TIMEOUT_MS = 1_000;

export interface Probe {
  /** Canonical path: symlinks resolved, lowercased on Windows. */
  cwd: string;
  unsafe: boolean;
  git?: {
    root: string;
    /** First root commit (smallest when there are several): stable across clones. */
    rootCommit?: string;
    /** `origin`, normalized. */
    remote?: string;
  };
}

/**
 * Absolute path of Git, from the absolute folders in `PATH`. Given only a name, Windows would
 * first run a `git.exe` left in the current folder, which is the project.
 */
async function findGit(): Promise<string | undefined> {
  const name = process.platform === "win32" ? "git.exe" : "git";
  for (const entry of (process.env.PATH ?? "").split(delimiter)) {
    const dir = entry.replace(/^"(.*)"$/, "$1");
    if (!isAbsolute(dir)) continue;
    const file = join(dir, name);
    try {
      await access(file, constants.X_OK);
      if ((await stat(file)).isFile()) return file;
    } catch {
      // Not in this folder.
    }
  }
  return undefined;
}

async function git(exe: string, cwd: string, args: string[]): Promise<string | undefined> {
  try {
    const { stdout } = await run(exe, ["-C", cwd, ...args], {
      env: { ...process.env, GIT_TERMINAL_PROMPT: "0" },
      timeout: GIT_TIMEOUT_MS,
      windowsHide: true,
    });
    const out = stdout.trim();
    return out || undefined;
  } catch {
    return undefined;
  }
}

export async function canonical(path: string): Promise<string> {
  const real = await realpath(path);
  return process.platform === "win32" ? real.toLowerCase() : real;
}

export async function probe(dir: string): Promise<Probe> {
  const cwd = await canonical(dir);
  const unsafe = isUnsafeCwd(cwd, await canonical(homedir()).catch(() => undefined));
  const exe = await findGit();
  const root = exe && (await git(exe, cwd, ["rev-parse", "--show-toplevel"]));
  if (!exe || !root) return { cwd, unsafe };

  const [roots, remoteUrl] = await Promise.all([
    git(exe, cwd, ["rev-list", "--max-parents=0", "HEAD"]),
    git(exe, cwd, ["config", "--get", "remote.origin.url"]),
  ]);
  const rootCommit = roots?.split(/\s+/).sort()[0];
  const remote = remoteUrl ? normalizeRemote(remoteUrl) : undefined;
  return {
    cwd,
    unsafe,
    git: { root, ...(rootCommit ? { rootCommit } : {}), ...(remote ? { remote } : {}) },
  };
}
