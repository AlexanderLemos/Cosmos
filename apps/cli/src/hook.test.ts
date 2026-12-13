import { mkdtemp, readFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { runHook } from "./hook";

const logFile = async () => join(await mkdtemp(join(tmpdir(), "cosmos-hook-")), "log", "hooks.log");

describe("runHook", () => {
  it("returns 0 when the task succeeds", async () => {
    const file = await logFile();
    expect(await runHook(async () => {}, { logFile: file })).toBe(0);
    await expect(readFile(file, "utf8")).rejects.toThrow();
  });

  it("returns 0 and logs when the task fails", async () => {
    const file = await logFile();
    const code = await runHook(
      async () => {
        throw new Error("disk full");
      },
      { logFile: file },
    );
    expect(code).toBe(0);
    expect(await readFile(file, "utf8")).toMatch(/disk full\n$/);
  });

  it("returns 0 and logs when the task is too slow", async () => {
    const file = await logFile();
    const code = await runHook(() => new Promise(() => {}), { logFile: file, timeoutMs: 20 });
    expect(code).toBe(0);
    expect(await readFile(file, "utf8")).toMatch(/timed out after 20 ms/);
  });
});
