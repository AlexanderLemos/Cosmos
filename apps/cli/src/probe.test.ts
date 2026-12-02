import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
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
});
