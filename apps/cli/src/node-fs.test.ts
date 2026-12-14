import { mkdtemp, readdir, utimes, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { appendEvent, LockTimeout, readEvents, withProject, writeDoc } from "@cosmos/core";
import { describe, expect, it } from "vitest";
import { NodeVaultFs } from "./node-fs";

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
