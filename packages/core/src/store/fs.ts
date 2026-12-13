/**
 * File access the memory store needs, so the same rules run on Node (CLI), the Desktop and
 * the Web. Paths are relative to the adapter's root and always use `/`.
 */
export interface VaultFs {
  /** File text, or `undefined` when it does not exist. */
  read(path: string): Promise<string | undefined>;
  /** Replace the file atomically: readers see the old or the new text, never a mix. */
  write(path: string, text: string): Promise<void>;
  /** Append to the file (created when missing) and flush it to disk. */
  append(path: string, text: string): Promise<void>;
  /**
   * Text from byte `offset` to the end, with the byte offset where it ends. `undefined` when
   * the file does not exist.
   */
  readFrom(path: string, offset: number): Promise<{ text: string; end: number } | undefined>;
  /** File names directly inside `dir` (empty when it does not exist). */
  list(dir: string): Promise<string[]>;
  /** Run `fn` while holding the lock at `path`; other processes wait for it. */
  withLock<T>(path: string, fn: () => Promise<T>): Promise<T>;
}

export class LockTimeout extends Error {
  constructor(readonly path: string) {
    super(`lock ${path} is held by another process`);
    this.name = "LockTimeout";
  }
}

/** Reject absolute paths and `..`, so a project id or name never escapes the root. */
export function assertRelative(path: string): void {
  const parts = path.split("/");
  if (path.startsWith("/") || /^[A-Za-z]:/.test(path) || path.includes("\\")) {
    throw new Error(`path must be relative and use "/": ${path}`);
  }
  if (parts.some((p) => p === "" || p === "." || p === "..")) {
    throw new Error(`invalid path: ${path}`);
  }
}

/** Bytes `text` takes in UTF-8 (offsets in `readFrom` are bytes). */
export function utf8Length(text: string): number {
  let n = 0;
  for (const ch of text) {
    const c = ch.codePointAt(0) ?? 0;
    n += c < 0x80 ? 1 : c < 0x800 ? 2 : c < 0x10000 ? 3 : 4;
  }
  return n;
}
