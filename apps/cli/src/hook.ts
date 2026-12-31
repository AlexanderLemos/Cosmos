/**
 * Hooks run inside the agent's turn. A failing or slow hook must never block or break the
 * agent, so `runHook` always resolves to exit code 0: errors and timeouts go to a log file.
 */
import { basename, dirname } from "node:path";
import { redactSecrets, redactValue } from "@cosmos/core";
import { NodeVaultFs } from "./node-fs";

export const HOOK_TIMEOUT_MS = 2_000;

export async function runHook(
  task: () => Promise<void>,
  opts: { logFile: string; timeoutMs?: number },
): Promise<0> {
  const timeoutMs = opts.timeoutMs ?? HOOK_TIMEOUT_MS;
  let timer: ReturnType<typeof setTimeout> | undefined;
  const timeout = new Promise<never>((_, reject) => {
    timer = setTimeout(() => reject(new Error(`timed out after ${timeoutMs} ms`)), timeoutMs);
  });
  try {
    await Promise.race([task(), timeout]);
  } catch (err) {
    await log(opts.logFile, err).catch(() => {});
  } finally {
    clearTimeout(timer);
  }
  return 0;
}

/** Payload as formatted JSON without secrets. It is parsed first, so escapes hide nothing. */
export function captureBody(raw: string): string {
  let payload: unknown;
  try {
    payload = JSON.parse(raw);
  } catch {
    payload = { unparsed: raw };
  }
  return JSON.stringify(redactValue(payload), null, 2);
}

async function log(file: string, err: unknown): Promise<void> {
  const message = err instanceof Error ? err.message : String(err);
  const line = `${new Date().toISOString()} ${redactSecrets(message).text}\n`;
  await new NodeVaultFs(dirname(file)).append(basename(file), line);
}

/** `runHook` as the whole process: when it settles, or its time is up, the process ends. */
export async function runHookProcess(
  task: () => Promise<void>,
  opts: { logFile: string; timeoutMs?: number },
): Promise<never> {
  // In case writing the log hangs too.
  setTimeout(killIfStuck, (opts.timeoutMs ?? HOOK_TIMEOUT_MS) + 500);
  let settled = false;
  await runHook(async () => {
    try {
      await task();
    } finally {
      settled = true;
    }
  }, opts);
  if (!settled) killIfStuck();
  process.exit(0);
}

/** `process.exit` waits for file operations, and one on a network folder may never answer. */
function killIfStuck(): void {
  if (process.getActiveResourcesInfo().some((name) => name.startsWith("FSReq"))) {
    process.kill(process.pid, "SIGKILL");
  }
  process.exit(0);
}
