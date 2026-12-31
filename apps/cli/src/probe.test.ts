import { execFileSync } from "node:child_process";
import { copyFileSync, mkdirSync, mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { delimiter, join } from "node:path";
import { afterEach, describe, expect, it, vi } from "vitest";
import { probe } from "./probe";

function hasGit(): boolean {
  try {
    execFileSync("git", ["--version"], { stdio: "ignore" });
    return true;
  } catch {
    return false;
  }
}

describe("probe", () => {
  const start = process.cwd();
  afterEach(() => {
    process.chdir(start);
    vi.unstubAllEnvs();
  });

  it("reports no Git signal outside a repository", async () => {
    const dir = mkdtempSync(join(tmpdir(), "cosmos-"));
    const result = await probe(dir);
    expect(result.git).toBeUndefined();
    expect(result.unsafe).toBe(false);
  });

  it.runIf(hasGit())("reads the root commit and normalized remote", async () => {
    const dir = mkdtempSync(join(tmpdir(), "cosmos-"));
    const git = (...args: string[]) =>
      execFileSync("git", ["-C", dir, ...args], { stdio: "ignore" });
    git("init", "-q");
    git("-c", "user.name=t", "-c", "user.email=t@t", "commit", "-q", "--allow-empty", "-m", "root");
    git("remote", "add", "origin", "git@github.com:User/App.git");
    mkdirSync(join(dir, "sub"));

    const result = await probe(join(dir, "sub"));
    expect(result.git?.rootCommit).toMatch(/^[0-9a-f]{40}$/);
    expect(result.git?.remote).toBe("github.com/user/app");
  });

  it.runIf(hasGit())("never runs a git found in the project folder", async () => {
    const dir = mkdtempSync(join(tmpdir(), "cosmos-"));
    execFileSync("git", ["init", "-q", dir]);
    if (process.platform === "win32") {
      copyFileSync(
        join(process.env.SystemRoot ?? "", "System32", "hostname.exe"),
        `${dir}/git.exe`,
      );
    } else {
      writeFileSync(join(dir, "git"), "#!/bin/sh\necho /fake\n", { mode: 0o755 });
      vi.stubEnv("PATH", ["", ".", process.env.PATH].join(delimiter));
    }
    process.chdir(dir);
    expect((await probe(dir)).git?.root).toMatch(/cosmos-\w+$/);
  });

  it("reports no Git signal when git is not installed", async () => {
    vi.stubEnv("PATH", mkdtempSync(join(tmpdir(), "cosmos-")));
    expect((await probe(start)).git).toBeUndefined();
  });
});
