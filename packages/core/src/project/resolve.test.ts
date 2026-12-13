import { describe, expect, it } from "vitest";
import { type Candidate, decide, isUnsafeCwd, normalizeRemote, pathSignal } from "./resolve";

const c = (project: string, signal: Candidate["signal"]): Candidate => ({ project, signal });

describe("decide", () => {
  it("prefers an explicit choice", () => {
    const r = decide([c("a", { kind: "marker" }), c("b", { kind: "explicit" })], false);
    expect(r).toEqual({ kind: "use", project: "b", signal: { kind: "explicit" } });
  });

  it("uses the strongest signal when all agree", () => {
    const r = decide(
      [
        c("a", { kind: "git-remote" }),
        c("a", { kind: "git-root-commit" }),
        c("a", { kind: "previous-session" }),
      ],
      false,
    );
    expect(r).toEqual({ kind: "use", project: "a", signal: { kind: "git-root-commit" } });
  });

  it("lets a monorepo subdirectory win over repo-wide signals", () => {
    const r = decide(
      [
        c("root", { kind: "path", depth: 3 }),
        c("sub", { kind: "path", depth: 4 }),
        c("root", { kind: "git-root-commit" }),
        c("root", { kind: "git-remote" }),
      ],
      false,
    );
    expect(r).toEqual({ kind: "use", project: "sub", signal: { kind: "path", depth: 4 } });
  });

  it("treats a marker that disagrees with the path as ambiguous", () => {
    const r = decide([c("a", { kind: "marker" }), c("b", { kind: "path", depth: 2 })], false);
    expect(r).toEqual({ kind: "ambiguous", projects: ["a", "b"] });
  });

  it("treats two projects sharing a root commit as ambiguous", () => {
    const r = decide(
      [c("a", { kind: "git-root-commit" }), c("b", { kind: "git-root-commit" })],
      false,
    );
    expect(r.kind).toBe("ambiguous");
  });

  it("uses a previous session only as a fallback", () => {
    expect(
      decide([c("a", { kind: "previous-session" }), c("b", { kind: "git-remote" })], false),
    ).toMatchObject({ kind: "use", project: "b" });
    expect(decide([c("a", { kind: "previous-session" })], true)).toMatchObject({
      kind: "use",
      project: "a",
    });
  });

  it("reports no match and unsafe locations", () => {
    expect(decide([], false)).toEqual({ kind: "no-match" });
    expect(decide([], true)).toEqual({ kind: "unsafe-location" });
  });
});

describe("helpers", () => {
  it("matches path bindings by segment, not by prefix", () => {
    expect(pathSignal("/work/app", "/work/app/src")).toEqual({ kind: "path", depth: 2 });
    expect(pathSignal("/work/app", "/work/application")).toBeUndefined();
    expect(pathSignal("C:\\dev\\app", "C:\\dev\\app\\src")).toEqual({ kind: "path", depth: 3 });
  });

  it("detects unsafe locations", () => {
    const home = "/home/ana";
    expect(isUnsafeCwd("/", home)).toBe(true);
    expect(isUnsafeCwd("C:\\", home)).toBe(true);
    expect(isUnsafeCwd(home, home)).toBe(true);
    expect(isUnsafeCwd(`${home}/Downloads`, home)).toBe(true);
    expect(isUnsafeCwd(`${home}/Downloads/app`, home)).toBe(false);
    expect(isUnsafeCwd(`${home}/dev/app`, home)).toBe(false);
  });

  it("detects unsafe locations on canonical (lowercased) Windows paths", () => {
    const home = "c:\\users\\ana";
    expect(isUnsafeCwd("c:\\users\\ana\\desktop", home)).toBe(true);
    expect(isUnsafeCwd("C:\\Users\\Ana\\Documents", home)).toBe(true);
    expect(isUnsafeCwd("c:\\users\\ana\\onedrive", home)).toBe(true);
    expect(isUnsafeCwd("c:\\users\\ana\\onedrive - contoso\\documents", home)).toBe(true);
    expect(isUnsafeCwd("c:\\users\\ana\\onedrive\\dev\\app", home)).toBe(false);
    expect(isUnsafeCwd("c:\\users\\ana\\dev", home)).toBe(false);
  });

  it("detects localized unsafe folders", () => {
    const home = "/home/ana";
    expect(isUnsafeCwd(`${home}/Área de Trabalho`, home)).toBe(true);
    expect(isUnsafeCwd(`${home}/Documentos`, home)).toBe(true);
    expect(isUnsafeCwd(`${home}/Documentos/app`, home)).toBe(false);
  });

  it.each([
    "git@github.com:User/Repo.git",
    "https://github.com/User/Repo",
    "https://github.com/user/repo.git/",
    "ssh://git@github.com:22/user/repo.git",
    "https://token@github.com/user/repo",
  ])("normalizes %s", (url) => {
    expect(normalizeRemote(url)).toBe("github.com/user/repo");
  });

  it.each(["/srv/git/repo.git", "C:/repos/app", "file:///srv/repo"])(
    "ignores local remote %s",
    (url) => {
      expect(normalizeRemote(url)).toBeUndefined();
    },
  );
});
