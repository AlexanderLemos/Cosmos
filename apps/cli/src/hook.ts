/**
 * Hooks run inside the agent's turn. A failing or slow hook must never block or break the
 * agent, so `runHook` always resolves to exit code 0: errors and timeouts go to a log file.
 */
import { appendFile, mkdir } from "node:fs/promises";
import { dirname } from "node:path";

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

async function log(file: string, err: unknown): Promise<void> {
  const message = err instanceof Error ? err.message : String(err);
  await mkdir(dirname(file), { recursive: true });
  await appendFile(file, `${new Date().toISOString()} ${message}\n`);
}
