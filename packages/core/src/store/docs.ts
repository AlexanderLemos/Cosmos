/**
 * Memory documents are written only through `writeDoc`, under the project lock, and only if
 * the file still has the revision the caller read. A file edited outside COSMOS is never
 * overwritten in silence (plan R7, ADR 0002).
 */
import { assertRelative, type VaultFs } from "./fs";
import { type Revision, revisionOf } from "./revision";

const PROJECT_ID = /^[a-z0-9][a-z0-9_-]{0,63}$/;

export class RevisionConflict extends Error {
  constructor(
    readonly path: string,
    /** What the caller read; `null` means it expected no file. */
    readonly expected: Revision | null,
    /** What is on disk now; `null` means there is no file. */
    readonly actual: Revision | null,
  ) {
    super(`${path} changed since it was read`);
    this.name = "RevisionConflict";
  }
}

export function assertProjectId(id: string): void {
  if (!PROJECT_ID.test(id)) throw new Error(`invalid project id "${id}"`);
}

/** Lock file of a project, in the internal data directory. */
export function lockPath(projectId: string): string {
  assertProjectId(projectId);
  return `locks/${projectId}.lock`;
}

/** Run `fn` holding the project's lock (`data` is the internal data directory). */
export async function withProject<T>(
  data: VaultFs,
  projectId: string,
  fn: () => Promise<T>,
): Promise<T> {
  return data.withLock(lockPath(projectId), fn);
}

export async function readDoc(
  fs: VaultFs,
  path: string,
): Promise<{ text: string; revision: Revision } | undefined> {
  assertRelative(path);
  const text = await fs.read(path);
  return text === undefined ? undefined : { text, revision: revisionOf(text) };
}

/**
 * Write `text` if the file still has `expected` (`null`: the file must not exist). Call it
 * inside `withProject`. Returns the new revision.
 */
export async function writeDoc(
  fs: VaultFs,
  path: string,
  text: string,
  expected: Revision | null,
): Promise<Revision> {
  assertRelative(path);
  const current = await fs.read(path);
  const actual = current === undefined ? null : revisionOf(current);
  if (actual !== expected) throw new RevisionConflict(path, expected, actual);
  await fs.write(path, text);
  return revisionOf(text);
}
