import { mkdtemp, readFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { captureBody, runHook } from "./hook";

const logFile = async () => join(await mkdtemp(join(tmpdir(), "cosmos-hook-")), "log", "hooks.log");

describe("captureBody", () => {
  it("filters a payload and keeps it valid JSON", () => {
    const payload = {
      tool_input: { command: 'DB_PASSWORD="correct horse" npm test', DB_PASSWORD: "abc" },
    };
    expect(JSON.parse(captureBody(JSON.stringify(payload)))).toEqual({
      tool_input: {
        command: 'DB_PASSWORD="[redacted:assignment]" npm test',
        DB_PASSWORD: "[redacted:field]",
      },
    });
  });

  it("filters a payload that is not JSON", () => {
    const body = JSON.parse(captureBody('{"password":"correct horse'));
    expect(Object.keys(body)).toEqual(["unparsed"]);
    expect(body.unparsed).not.toContain("correct");
  });
});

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

  it("filters secrets from the log", async () => {
    const file = await logFile();
    await runHook(() => Promise.reject(new Error("bad line: password=abc")), { logFile: file });
    expect(await readFile(file, "utf8")).toMatch(/password=\[redacted:assignment\]\n$/);
  });

  it("returns 0 and logs when the task is too slow", async () => {
    const file = await logFile();
    const code = await runHook(() => new Promise(() => {}), { logFile: file, timeoutMs: 20 });
    expect(code).toBe(0);
    expect(await readFile(file, "utf8")).toMatch(/timed out after 20 ms/);
  });
});
