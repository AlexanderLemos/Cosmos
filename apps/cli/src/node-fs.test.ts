import {
  chmod,
  mkdir,
  mkdtemp,
  readdir,
  readFile,
  stat,
  symlink,
  utimes,
  writeFile,
} from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { appendEvent, LockTimeout, readEvents, withProject, writeDoc } from "@cosmos/core";
import { afterEach, describe, expect, it, vi } from "vitest";
import { NodeVaultFs } from "./node-fs";

// Errors that the next `open` calls throw, to imitate Windows on every system.
const openErrors = vi.hoisted((): string[] => []);
vi.mock("node:fs/promises", async (original) => {
  const real = await original<typeof import("node:fs/promises")>();
  return {
    ...real,
    open: (async (...args: Parameters<typeof real.open>) => {
      const code = openErrors.shift();
      if (code) throw Object.assign(new Error(`${code}: open`), { code });
      return real.open(...args);
    }) as typeof real.open,
  };
});
afterEach(() => {
  openErrors.length = 0;
});

const root = () => mkdtemp(join(tmpdir(), "cosmos-fs-"));

describe("NodeVaultFs", () => {
  it("writes atomically and leaves no temporary files", async () => {
    const fs = new NodeVaultFs(await root());
    await fs.write("Projetos/a/context.md", "um");
    await fs.write("Projetos/a/context.md", "dois");
    expect(await fs.read("Projetos/a/context.md")).toBe("dois");
    expect(await readdir(join(fs.root, "Projetos", "a"))).toEqual(["context.md"]);
  });

  it("reads from a byte offset", async () => {
    const fs = new NodeVaultFs(await root());
    await fs.append("e.jsonl", "ação\n");
    await fs.append("e.jsonl", "fim\n");
    expect(await fs.readFrom("e.jsonl", 7)).toEqual({ text: "fim\n", end: 11 });
    expect(await fs.readFrom("missing", 0)).toBeUndefined();
  });

  it("serializes concurrent writers with the project lock", async () => {
    const dir = await root();
    const writers = Array.from(
      { length: 20 },
      () => new NodeVaultFs(dir, { lockTimeoutMs: 10_000 }),
    );
    await Promise.all(
      writers.map((fs) =>
        withProject(fs, "a", async () => {
          const n = Number((await fs.read("count")) ?? "0");
          await new Promise((r) => setTimeout(r, 1));
          await fs.write("count", String(n + 1));
        }),
      ),
    );
    expect(await new NodeVaultFs(dir).read("count")).toBe("20");
  });

  it("waits when Windows is still deleting the lock", async () => {
    const fs = new NodeVaultFs(await root());
    openErrors.push("EPERM", "EACCES", "EBUSY");
    expect(await fs.withLock("locks/a.lock", async () => "ok")).toBe("ok");
  });

  it("reports the real error when the lock can never be created", async () => {
    const fs = new NodeVaultFs(await root(), { lockTimeoutMs: 0 });
    openErrors.push("EPERM");
    await expect(fs.withLock("locks/a.lock", async () => "ok")).rejects.toThrow("EPERM");
  });

  it.skipIf(process.platform === "win32")("does not spin on a broken link as lock", async () => {
    const fs = new NodeVaultFs(await root(), { lockTimeoutMs: 50 });
    await symlink("/cosmos-missing", join(fs.root, "a.lock"));
    await expect(fs.withLock("a.lock", async () => "ok")).rejects.toThrow(LockTimeout);
  });

  it("records each event once under concurrent appends", async () => {
    const dir = await root();
    await Promise.all(
      Array.from({ length: 10 }, (_, i) =>
        appendEvent(new NodeVaultFs(dir, { lockTimeoutMs: 10_000 }), "a", {
          key: `k${i % 5}`,
          at: "2026-12-13T10:00:00Z",
          kind: "prompt",
          data: {},
        }),
      ),
    );
    const { events } = await readEvents(new NodeVaultFs(dir), "a");
    expect(events.map((e) => e.key).sort()).toEqual(["k0", "k1", "k2", "k3", "k4"]);
  });

  it("refuses to overwrite a document edited outside COSMOS", async () => {
    const fs = new NodeVaultFs(await root());
    const rev = await writeDoc(fs, "doc.md", "cosmos", null);
    await writeFile(join(fs.root, "doc.md"), "usuário");
    await expect(writeDoc(fs, "doc.md", "cosmos 2", rev)).rejects.toThrow(/changed/);
    expect(await fs.read("doc.md")).toBe("usuário");
  });

  it.skipIf(process.platform === "win32")("creates files only the user can read", async () => {
    const dir = join(await root(), "data");
    const fs = new NodeVaultFs(dir);
    const mode = async (path: string) => (await stat(join(dir, path))).mode & 0o777;
    await appendEvent(fs, "a", { key: "k", at: "2026-12-13T10:00:00Z", kind: "prompt", data: {} });
    expect(await mode(".")).toBe(0o700);
    expect(await mode("projects/a/events")).toBe(0o700);
    expect(await mode("projects/a/events/2026-12.jsonl")).toBe(0o600);
    expect(await mode("projects/a/events/keys.json")).toBe(0o600);
    await fs.withLock("locks/a.lock", async () => {
      expect(await mode("locks/a.lock")).toBe(0o600);
    });
  });

  it.skipIf(process.platform === "win32")("keeps the mode of a file it replaces", async () => {
    const fs = new NodeVaultFs(await root());
    await writeFile(join(fs.root, "nota.md"), "um");
    await chmod(join(fs.root, "nota.md"), 0o664);
    await fs.write("nota.md", "dois");
    expect((await stat(join(fs.root, "nota.md"))).mode & 0o777).toBe(0o664);
  });

  it("refuses to follow a linked folder out of the root", async () => {
    const outside = await root();
    await writeFile(join(outside, "alvo.md"), "de fora");
    const fs = new NodeVaultFs(await root());
    await symlink(outside, join(fs.root, "link"), "junction");
    const work = [
      () => fs.write("link/novo.md", "x"),
      () => fs.write("link/sub/novo.md", "x"),
      () => fs.append("link/alvo.md", "x"),
      () => fs.read("link/alvo.md"),
      () => fs.readFrom("link/alvo.md", 0),
      () => fs.list("link"),
      () => fs.withLock("link/a.lock", async () => {}),
    ];
    for (const run of work) await expect(run()).rejects.toThrow(/outside/);
    expect(await readdir(outside)).toEqual(["alvo.md"]);
    expect(await readFile(join(outside, "alvo.md"), "utf8")).toBe("de fora");
  });

  it.skipIf(process.platform === "win32")("refuses linked files, even broken ones", async () => {
    const outside = await root();
    await writeFile(join(outside, "alvo.md"), "de fora");
    const fs = new NodeVaultFs(await root());
    await symlink(join(outside, "alvo.md"), join(fs.root, "a.md"));
    await symlink(join(outside, "nada.md"), join(fs.root, "b.md"));
    await expect(fs.read("a.md")).rejects.toThrow(/outside/);
    for (const path of ["a.md", "b.md", "b.md/c.md"]) {
      await expect(fs.append(path, "x")).rejects.toThrow(/outside/);
      await expect(fs.write(path, "x")).rejects.toThrow(/outside/);
    }
    expect(await readdir(outside)).toEqual(["alvo.md"]);
    expect(await readFile(join(outside, "alvo.md"), "utf8")).toBe("de fora");
  });

  it("follows links that stay inside, also when the root is a link", async () => {
    const real = await root();
    await mkdir(join(real, "notas"));
    await symlink(join(real, "notas"), join(real, "atalho"), "junction");
    const alias = join(await root(), "vault");
    await symlink(real, alias, "junction");
    const fs = new NodeVaultFs(alias);
    await fs.write("atalho/a.md", "oi");
    expect(await readFile(join(real, "notas", "a.md"), "utf8")).toBe("oi");
    expect(await fs.read("notas/a.md")).toBe("oi");
  });

  it("times out on a held lock and takes over a stale one", async () => {
    const dir = await root();
    const fs = new NodeVaultFs(dir, { lockTimeoutMs: 50, staleLockMs: 60_000 });
    await fs.write("locks/a.lock", "999 held");
    await expect(withProject(fs, "a", async () => {})).rejects.toThrow(LockTimeout);

    const old = new Date(Date.now() - 120_000);
    await utimes(join(dir, "locks", "a.lock"), old, old);
    expect(await withProject(fs, "a", async () => "ok")).toBe("ok");
    expect(await readdir(join(dir, "locks"))).toEqual([]);
  });
});
