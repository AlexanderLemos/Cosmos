/**
 * Read-only probing of a working directory for project resolution. Uses the `git`
 * executable and never writes to the repository.
 */
import { execFile } from "node:child_process";
import { realpath } from "node:fs/promises";
import { homedir } from "node:os";
import { promisify } from "node:util";
import { isUnsafeCwd, normalizeRemote } from "@cosmos/core";

const run = promisify(execFile);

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

async function git(cwd: string, args: string[]): Promise<string | undefined> {
  try {
    const { stdout } = await run("git", ["-C", cwd, ...args], {
      env: { ...process.env, GIT_TERMINAL_PROMPT: "0" },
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
  const root = await git(cwd, ["rev-parse", "--show-toplevel"]);
  if (!root) return { cwd, unsafe };

  const [roots, remoteUrl] = await Promise.all([
    git(cwd, ["rev-list", "--max-parents=0", "HEAD"]),
    git(cwd, ["config", "--get", "remote.origin.url"]),
  ]);
  const rootCommit = roots?.split(/\s+/).sort()[0];
  const remote = remoteUrl ? normalizeRemote(remoteUrl) : undefined;
  return {
    cwd,
    unsafe,
    git: { root, ...(rootCommit ? { rootCommit } : {}), ...(remote ? { remote } : {}) },
  };
}
