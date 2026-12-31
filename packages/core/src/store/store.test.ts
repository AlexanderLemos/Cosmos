import { describe, expect, it } from "vitest";
import { RevisionConflict, readDoc, withProject, writeDoc } from "./docs";
import { appendEvent, loadCheckpoint, readEvents, saveCheckpoint } from "./events";
import { assertRelative, utf8Length } from "./fs";
import { MemoryVaultFs } from "./memory-fs";
import { revisionOf } from "./revision";

const ev = (key: string, at = "2026-12-13T10:00:00Z", data: Record<string, unknown> = {}) => ({
  key,
  at,
  kind: "prompt",
  data,
});

describe("revisionOf", () => {
  it("matches FNV-1a 64 test vectors", () => {
    expect(revisionOf("")).toBe("0-cbf29ce484222325");
    expect(revisionOf("a")).toBe("1-af63dc4c8601ec8c");
    expect(revisionOf("foobar")).toBe("6-85944171f73967e8");
  });
});

describe("paths", () => {
  it.each(["/etc/passwd", "C:/x", "a/../b", "a//b", "a\\b", "./a"])("rejects %s", (p) => {
    expect(() => assertRelative(p)).toThrow();
  });

  it("counts UTF-8 bytes", () => {
    expect(utf8Length("aé€😀")).toBe(1 + 2 + 3 + 4);
  });
});

describe("writeDoc", () => {
  it("writes only over the revision that was read", async () => {
    const fs = new MemoryVaultFs();
    const r1 = await writeDoc(fs, "Projetos/a/context.md", "v1", null);
    await expect(writeDoc(fs, "Projetos/a/context.md", "x", null)).rejects.toThrow(
      RevisionConflict,
    );

    const doc = await readDoc(fs, "Projetos/a/context.md");
    expect(doc?.revision).toBe(r1);

    fs.files.set("Projetos/a/context.md", "editado pelo usuário");
    await expect(writeDoc(fs, "Projetos/a/context.md", "v2", r1)).rejects.toThrow(RevisionConflict);
    expect(fs.files.get("Projetos/a/context.md")).toBe("editado pelo usuário");
  });

  it("serializes work inside the project lock", async () => {
    const fs = new MemoryVaultFs();
    const order: string[] = [];
    const slow = withProject(fs, "a", async () => {
      order.push("slow:start");
      for (let i = 0; i < 5; i++) await Promise.resolve();
      order.push("slow:end");
    });
    const fast = withProject(fs, "a", async () => {
      order.push("fast");
    });
    await Promise.all([slow, fast]);
    expect(order).toEqual(["slow:start", "slow:end", "fast"]);
  });

  it("rejects project ids that could escape the data directory", async () => {
    await expect(withProject(new MemoryVaultFs(), "../x", async () => {})).rejects.toThrow();
  });
});

describe("events", () => {
  it("records each key once", async () => {
    const fs = new MemoryVaultFs();
    expect(await appendEvent(fs, "a", ev("s1:1"))).toBe("added");
    expect(await appendEvent(fs, "a", ev("s1:1"))).toBe("duplicate");
    expect((await readEvents(fs, "a")).events).toHaveLength(1);
  });

  it("redacts secrets before writing", async () => {
    const fs = new MemoryVaultFs();
    const key = `ghp_${"a1".repeat(18)}`;
    await appendEvent(fs, "a", ev("s1:1", undefined, { prompt: `usa ${key}`, nested: [key] }));
    const text = fs.files.get("projects/a/events/2026-12.jsonl") ?? "";
    expect(text).not.toContain(key);
    expect(text).toContain("[redacted:github]");
  });

  it("redacts by field name before writing", async () => {
    const fs = new MemoryVaultFs();
    await appendEvent(fs, "a", ev("s1:1", undefined, { tool_input: { DB_PASSWORD: "abc-def" } }));
    expect(fs.files.get("projects/a/events/2026-12.jsonl")).not.toContain("abc-def");
  });

  it("rotates monthly and continues from a checkpoint", async () => {
    const fs = new MemoryVaultFs();
    await appendEvent(fs, "a", ev("1", "2026-11-30T23:00:00Z"));
    await appendEvent(fs, "a", ev("2", "2026-12-01T01:00:00Z"));
    const first = await readEvents(fs, "a");
    expect(first.events.map((e) => e.key)).toEqual(["1", "2"]);
    expect(first.next.file).toBe("2026-12.jsonl");

    await saveCheckpoint(fs, "a", "projector", first.next);
    await appendEvent(fs, "a", ev("3", "2026-12-02T00:00:00Z", { nota: "ação" }));
    await appendEvent(fs, "a", ev("4", "2027-01-01T00:00:00Z"));
    const from = await loadCheckpoint(fs, "a", "projector");
    const second = await readEvents(fs, "a", from);
    expect(second.events.map((e) => e.key)).toEqual(["3", "4"]);
    expect((await readEvents(fs, "a", second.next)).events).toEqual([]);
  });

  it("leaves a half-written line for the next read and skips damaged lines", async () => {
    const fs = new MemoryVaultFs();
    await appendEvent(fs, "a", ev("1"));
    await fs.append("projects/a/events/2026-12.jsonl", 'isto não é json\n{"key":"2"');
    const r = await readEvents(fs, "a");
    expect(r.events.map((e) => e.key)).toEqual(["1"]);
    expect(r.skipped).toBe(1);

    await fs.append("projects/a/events/2026-12.jsonl", ',"v":1}\n');
    expect((await readEvents(fs, "a", r.next)).events.map((e) => e.key)).toEqual(["2"]);
  });

  it("starts over when the checkpoint is missing or damaged", async () => {
    const fs = new MemoryVaultFs();
    expect(await loadCheckpoint(fs, "a", "projector")).toEqual({ file: "", offset: 0 });
    fs.files.set("projects/a/checkpoints/projector.json", "{");
    expect(await loadCheckpoint(fs, "a", "projector")).toEqual({ file: "", offset: 0 });
  });
});
