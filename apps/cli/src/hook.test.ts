import { execFile, execFileSync, spawn } from "node:child_process";
import { once } from "node:events";
import { mkdtemp, open, readFile, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { promisify } from "node:util";
import { build } from "esbuild";
import { beforeAll, describe, expect, it } from "vitest";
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

describe("runHookProcess", () => {
  let script: string;
  const env = async () => ({ ...process.env, LOG: await logFile() });

  beforeAll(async () => {
    script = join(await mkdtemp(join(tmpdir(), "cosmos-hook-")), "hook.mjs");
    await build({
      stdin: {
        contents: `
          import { open } from "node:fs/promises";
          import { runHookProcess } from "./hook";
          const tasks = {
            timer: () => new Promise(() => setInterval(() => {}, 1000)),
            stdin: async () => { for await (const _ of process.stdin); },
            file: () => open(process.argv[3], "r"),
          };
          runHookProcess(tasks[process.argv[2]], { logFile: process.env.LOG, timeoutMs: 100 });
        `,
        resolveDir: import.meta.dirname,
        loader: "ts",
      },
      bundle: true,
      platform: "node",
      format: "esm",
      outfile: script,
    });
  });

  it.each(["timer", "stdin"])("ends with 0 when a %s never does", async (task) => {
    const vars = await env();
    const child = spawn(process.execPath, [script, task], { env: vars, timeout: 5_000 });
    expect(await once(child, "exit")).toEqual([0, null]);
    expect(await readFile(vars.LOG, "utf8")).toMatch(/timed out/);
  });

  it("ends with 0 after a payload read from a file", async () => {
    const vars = await env();
    const payload = join(await mkdtemp(join(tmpdir(), "cosmos-hook-")), "payload.json");
    await writeFile(payload, "{}");
    const input = await open(payload);
    const child = spawn(process.execPath, [script, "stdin"], {
      env: vars,
      stdio: [input.fd, "ignore", "ignore"],
      timeout: 5_000,
    });
    expect(await once(child, "exit")).toEqual([0, null]);
    await input.close();
    await expect(readFile(vars.LOG, "utf8")).rejects.toThrow();
  });

  it.skipIf(process.platform === "win32")("ends when a file never answers", async () => {
    const vars = await env();
    const fifo = join(await mkdtemp(join(tmpdir(), "cosmos-fifo-")), "fifo");
    execFileSync("mkfifo", [fifo]);
    const start = Date.now();
    await promisify(execFile)(process.execPath, [script, "file", fifo], {
      env: vars,
      timeout: 5_000,
      killSignal: "SIGTERM",
    }).catch(() => {});
    expect(Date.now() - start).toBeLessThan(3_000);
    expect(await readFile(vars.LOG, "utf8")).toMatch(/timed out/);
  });
});
