/**
 * Project resolution: which project does an agent session in `cwd` belong to?
 *
 * A pure decision over candidates the caller found (bindings in the memory index, the
 * optional repo manifest). Probing Git and the file system lives in platform adapters.
 */

export type Signal =
  | { kind: "explicit" }
  | { kind: "marker" }
  /** A bound path that contains `cwd`; `depth` = number of path segments of the binding. */
  | { kind: "path"; depth: number }
  | { kind: "git-root-commit" }
  | { kind: "git-remote" }
  | { kind: "previous-session" };

export const CONFIDENCE: Record<Signal["kind"], number> = {
  explicit: 1,
  marker: 0.98,
  path: 0.95,
  "git-root-commit": 0.9,
  "git-remote": 0.85,
  "previous-session": 0.8,
};

export interface Candidate {
  project: string;
  signal: Signal;
}

export type Resolution =
  | { kind: "use"; project: string; signal: Signal }
  /** Ask the user; nothing is written until they choose. */
  | { kind: "ambiguous"; projects: string[] }
  /** No binding, and `cwd` is a place where projects are never created implicitly. */
  | { kind: "unsafe-location" }
  /** No binding: the caller may create a provisional project or wait for the next prompt. */
  | { kind: "no-match" };

const rank = (s: Signal) => CONFIDENCE[s.kind] + (s.kind === "path" ? s.depth / 1e6 : 0);

/**
 * Rules, in order:
 * 1. An explicit choice wins.
 * 2. Among path bindings only the deepest counts (monorepo subprojects).
 * 3. A path binding overrides repo-wide signals (root commit, remote) that every
 *    subdirectory shares; a marker that disagrees with it is ambiguous.
 * 4. Strong signals pointing to two or more projects are ambiguous.
 * 5. A previous session counts only when there is no strong signal.
 */
export function decide(candidates: Candidate[], cwdIsUnsafe: boolean): Resolution {
  const explicit = candidates.find((c) => c.signal.kind === "explicit");
  if (explicit) return { kind: "use", project: explicit.project, signal: explicit.signal };

  const depths = candidates.flatMap((c) => (c.signal.kind === "path" ? [c.signal.depth] : []));
  const deepest = depths.length ? Math.max(...depths) : undefined;

  const strong = candidates.filter(({ signal: s }) => {
    switch (s.kind) {
      case "marker":
        return true;
      case "path":
        return s.depth === deepest;
      case "git-root-commit":
      case "git-remote":
        return deepest === undefined;
      default:
        return false;
    }
  });

  return (
    pick(strong) ??
    pick(candidates.filter((c) => c.signal.kind === "previous-session")) ??
    (cwdIsUnsafe ? { kind: "unsafe-location" } : { kind: "no-match" })
  );
}

function pick(candidates: Candidate[]): Resolution | undefined {
  const projects = [...new Set(candidates.map((c) => c.project))].sort();
  if (projects.length === 0) return undefined;
  if (projects.length > 1) return { kind: "ambiguous", projects };
  const best = candidates.reduce((a, b) => (rank(b.signal) > rank(a.signal) ? b : a));
  return { kind: "use", project: best.project, signal: best.signal };
}

/** Split a path into comparable segments (both separators, no empty parts). */
export function segments(path: string): string[] {
  return path.split(/[\\/]+/).filter(Boolean);
}

/**
 * The path signal for a binding that contains `cwd`. Inputs must already be canonical
 * (symlinks resolved; lowercased on case-insensitive file systems).
 */
export function pathSignal(bound: string, cwd: string): Signal | undefined {
  const b = segments(bound);
  const c = segments(cwd);
  if (b.length > c.length || b.some((part, i) => part !== c[i])) return undefined;
  return { kind: "path", depth: b.length };
}

/** Folders under home (or under a OneDrive folder in home) that never become a project. */
const UNSAFE_FOLDERS = new Set([
  "desktop",
  "downloads",
  "documents",
  "documentos",
  "área de trabalho",
]);

/**
 * Places where a project is never created implicitly: the file system or drive root, the
 * home folder, its Desktop, Downloads and Documents (also localized and inside OneDrive).
 * Comparison ignores case, since canonical paths are lowercased on Windows and macOS.
 */
export function isUnsafeCwd(cwd: string, home?: string): boolean {
  const c = segments(cwd).map(fold);
  if (c.length === 0 || (c.length === 1 && /^[a-z]:$/.test(c[0] ?? ""))) return true;
  if (!home) return false;
  const h = segments(home).map(fold);
  if (c.length < h.length || h.some((p, i) => p !== c[i])) return false;
  const rest = c.slice(h.length);
  const oneDrive = (p: string | undefined) => p?.startsWith("onedrive") ?? false;
  const unsafe = (p: string | undefined) => UNSAFE_FOLDERS.has(p ?? "");
  switch (rest.length) {
    case 0:
      return true;
    case 1:
      return unsafe(rest[0]) || oneDrive(rest[0]);
    case 2:
      return oneDrive(rest[0]) && unsafe(rest[1]);
    default:
      return false;
  }
}

function fold(part: string): string {
  return part.normalize("NFC").toLowerCase();
}

/**
 * Normalize a Git remote so SSH and HTTPS forms match:
 * `git@github.com:User/Repo.git` and `https://github.com/User/Repo` → `github.com/user/repo`.
 * Credentials and ports are dropped; local paths return `undefined`.
 */
export function normalizeRemote(url: string): string | undefined {
  const u = url.trim();
  let host: string | undefined;
  let path: string | undefined;

  const scheme = u.indexOf("://");
  if (scheme !== -1) {
    if (u.slice(0, scheme) === "file") return undefined;
    let rest = u.slice(scheme + 3);
    rest = rest.slice(rest.lastIndexOf("@") + 1);
    const slash = rest.indexOf("/");
    if (slash === -1) return undefined;
    host = rest.slice(0, slash).split(":")[0];
    path = rest.slice(slash + 1);
  } else {
    const colon = u.indexOf(":");
    if (colon === -1) return undefined;
    const left = u.slice(0, colon);
    if (left.includes("/") || left.includes("\\") || left.length === 1) return undefined;
    host = left.slice(left.lastIndexOf("@") + 1);
    path = u.slice(colon + 1);
  }

  path = path.replace(/^\/+|\/+$/g, "").replace(/\.git$/, "");
  if (!host || !path) return undefined;
  return `${host.toLowerCase()}/${path.toLowerCase()}`;
}
