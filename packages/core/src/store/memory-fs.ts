/** In-memory `VaultFs`, for tests and for environments without a file system. */
import { assertRelative, utf8Length, type VaultFs } from "./fs";

export class MemoryVaultFs implements VaultFs {
  readonly files = new Map<string, string>();
  private readonly locks = new Map<string, Promise<unknown>>();

  async read(path: string): Promise<string | undefined> {
    assertRelative(path);
    return this.files.get(path);
  }

  async write(path: string, text: string): Promise<void> {
    assertRelative(path);
    this.files.set(path, text);
  }

  async append(path: string, text: string): Promise<void> {
    assertRelative(path);
    this.files.set(path, (this.files.get(path) ?? "") + text);
  }

  async readFrom(path: string, offset: number): Promise<{ text: string; end: number } | undefined> {
    const text = await this.read(path);
    if (text === undefined) return undefined;
    // Offsets are bytes; walk characters until the byte offset is reached.
    let bytes = 0;
    let i = 0;
    for (const ch of text) {
      if (bytes >= offset) break;
      bytes += utf8Length(ch);
      i += ch.length;
    }
    return { text: text.slice(i), end: utf8Length(text) };
  }

  async list(dir: string): Promise<string[]> {
    assertRelative(dir);
    const prefix = `${dir}/`;
    return [...this.files.keys()]
      .filter((p) => p.startsWith(prefix) && !p.slice(prefix.length).includes("/"))
      .map((p) => p.slice(prefix.length));
  }

  async withLock<T>(path: string, fn: () => Promise<T>): Promise<T> {
    assertRelative(path);
    const previous = this.locks.get(path) ?? Promise.resolve();
    const run = previous.then(fn, fn);
    this.locks.set(
      path,
      run.catch(() => {}),
    );
    return run;
  }
}
