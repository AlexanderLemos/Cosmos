/**
 * `VaultFs` on the local disk. Writes go to a temporary file in the same folder, are flushed
 * and renamed over the target; Windows may refuse the rename while an antivirus or editor holds
 * the file, so it is retried. Locks are files created exclusively. New files and folders are
 * readable only by the user, and links that lead out of the root are refused.
 */
import { randomBytes } from "node:crypto";
import { lstat, mkdir, open, readdir, realpath, rename, rm, stat, unlink } from "node:fs/promises";
import { dirname, isAbsolute, join, relative, sep } from "node:path";
import { assertRelative, LockTimeout, type VaultFs } from "@cosmos/core";

const PRIVATE_FILE = 0o600;
const PRIVATE_DIR = { recursive: true, mode: 0o700 };
const RETRY_CODES = new Set(["EPERM", "EACCES", "EBUSY"]);
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

const code = (err: unknown) => (err as NodeJS.ErrnoException | undefined)?.code;
const isRetryable = (err: unknown) => RETRY_CODES.has(code(err) ?? "");

export interface NodeVaultFsOptions {
  /** How long to wait for a lock held by someone else. */
  lockTimeoutMs?: number;
  /** A lock older than this is treated as left behind by a crashed process. */
  staleLockMs?: number;
}

export class NodeVaultFs implements VaultFs {
  private readonly lockTimeoutMs: number;
  private readonly staleLockMs: number;

  constructor(
    readonly root: string,
    options: NodeVaultFsOptions = {},
  ) {
    this.lockTimeoutMs = options.lockTimeoutMs ?? 1_500;
    this.staleLockMs = options.staleLockMs ?? 10_000;
  }

  /**
   * Real location of `path`, links followed, which must be inside the root. With
   * `followLast` off, the last name is not looked at: for files opened with `wx`, which
   * never follows a link.
   * shortcut: a link created between this check and the use is not seen; Node has no `openat`.
   */
  private async locate(path: string, followLast = true): Promise<string> {
    assertRelative(path);
    let current = await realpathOrMissing(this.root);
    if (current === undefined) return join(this.root, ...path.split("/"));
    const root = current;
    const parts = path.split("/");
    for (const [i, part] of parts.entries()) {
      const next = join(current, part);
      if (!followLast && i === parts.length - 1) return next;
      const real = await realpathOrMissing(next);
      if (real === undefined) {
        if (await isLink(next)) throw new Error(`broken link, maybe to outside the root: ${path}`);
        return join(next, ...parts.slice(i + 1));
      }
      const rel = relative(root, real);
      if (isAbsolute(rel) || rel.split(sep)[0] === "..") {
        throw new Error(`link leads outside the root: ${path}`);
      }
      current = real;
    }
    return current;
  }

  async read(path: string): Promise<string | undefined> {
    try {
      const file = await open(await this.locate(path), "r");
      try {
        return await file.readFile("utf8");
      } finally {
        await file.close();
      }
    } catch (err) {
      if (code(err) === "ENOENT") return undefined;
      throw err;
    }
  }

  async write(path: string, text: string): Promise<void> {
    const target = await this.locate(path);
    await mkdir(dirname(target), PRIVATE_DIR);
    const tmp = `${target}.${randomBytes(6).toString("hex")}.tmp`;
    const mode = (await stat(target).catch(() => undefined))?.mode;
    const file = await open(tmp, "wx", PRIVATE_FILE);
    try {
      if (mode !== undefined) await file.chmod(mode & 0o777);
      await file.writeFile(text, "utf8");
      await file.sync();
    } finally {
      await file.close();
    }
    try {
      await renameWithRetry(tmp, target);
    } catch (err) {
      await rm(tmp, { force: true });
      throw err;
    }
  }

  async append(path: string, text: string): Promise<void> {
    const target = await this.locate(path);
    await mkdir(dirname(target), PRIVATE_DIR);
    const file = await open(target, "a", PRIVATE_FILE);
    try {
      await file.appendFile(text, "utf8");
      await file.sync();
    } finally {
      await file.close();
    }
  }

  async readFrom(path: string, offset: number): Promise<{ text: string; end: number } | undefined> {
    let file: Awaited<ReturnType<typeof open>>;
    try {
      file = await open(await this.locate(path), "r");
    } catch (err) {
      if (code(err) === "ENOENT") return undefined;
      throw err;
    }
    try {
      const { size } = await file.stat();
      const length = Math.max(0, size - offset);
      const buffer = Buffer.alloc(length);
      if (length > 0) await file.read(buffer, 0, length, offset);
      return { text: buffer.toString("utf8"), end: size };
    } finally {
      await file.close();
    }
  }

  async list(dir: string): Promise<string[]> {
    try {
      const entries = await readdir(await this.locate(dir), { withFileTypes: true });
      return entries.filter((e) => e.isFile()).map((e) => e.name);
    } catch (err) {
      if (code(err) === "ENOENT") return [];
      throw err;
    }
  }

  async withLock<T>(path: string, fn: () => Promise<T>): Promise<T> {
    const lock = await this.locate(path, false);
    await mkdir(dirname(lock), PRIVATE_DIR);
    const deadline = Date.now() + this.lockTimeoutMs;
    let wait = 5;
    for (;;) {
      try {
        const file = await open(lock, "wx", PRIVATE_FILE);
        await file.writeFile(`${process.pid} ${new Date().toISOString()}\n`);
        await file.close();
        break;
      } catch (err) {
        if (code(err) === "EEXIST") {
          if (await this.removeIfStale(lock)) continue;
          if (Date.now() >= deadline) throw new LockTimeout(path);
        } else if (!isRetryable(err) || Date.now() >= deadline) {
          // Windows answers EPERM while the previous lock is still being deleted: worth waiting.
          throw err;
        }
      }
      await sleep(wait);
      wait = Math.min(wait * 2, 25);
    }
    try {
      return await fn();
    } finally {
      await unlink(lock).catch(() => {});
    }
  }

  /**
   * Move a lock left by a crashed process out of the way. Renaming (not deleting) means only
   * one waiter wins; a fresh lock taken in the narrow window between the check and the rename
   * is still covered by the expected revision on every document write.
   */
  private async removeIfStale(lock: string): Promise<boolean> {
    try {
      const { mtimeMs } = await lstat(lock);
      if (Date.now() - mtimeMs < this.staleLockMs) return false;
      const moved = `${lock}.${randomBytes(6).toString("hex")}.stale`;
      await rename(lock, moved);
      await rm(moved, { force: true });
      return true;
    } catch (err) {
      if (code(err) === "ENOENT") return true;
      if (isRetryable(err)) return false;
      throw err;
    }
  }
}

async function realpathOrMissing(path: string): Promise<string | undefined> {
  try {
    return await realpath(path);
  } catch (err) {
    if (code(err) === "ENOENT") return undefined;
    throw err;
  }
}

const isLink = (path: string) =>
  lstat(path).then(
    (s) => s.isSymbolicLink(),
    () => false,
  );

async function renameWithRetry(from: string, to: string): Promise<void> {
  for (let attempt = 0; ; attempt++) {
    try {
      await rename(from, to);
      return;
    } catch (err) {
      if (!isRetryable(err) || attempt >= 8) throw err;
      await sleep(10 * 2 ** attempt);
    }
  }
}
