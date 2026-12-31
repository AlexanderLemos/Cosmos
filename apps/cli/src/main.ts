/**
 * `cosmos`: the bridge between agent harnesses (Claude Code, Codex, Hermes Agent) and the
 * COSMOS vault. Hooks call it with a JSON payload on stdin; it must stay fast and quiet.
 */
import { mkdir, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { captureBody, runHook } from "./hook";
import { probe } from "./probe";

// Injected by build.mjs from package.json.
declare const __COSMOS_VERSION__: string | undefined;
const VERSION = typeof __COSMOS_VERSION__ === "string" ? __COSMOS_VERSION__ : "dev";

const HELP = `cosmos ${VERSION}

Usage:
  cosmos where [dir]                         Show how a directory would be identified
  cosmos spike capture-hook --harness <h> --event <e> [--out <dir>]
                                             Save a hook payload from stdin (spike S2)
  cosmos --version
`;

function flag(args: string[], name: string): string | undefined {
  const i = args.indexOf(`--${name}`);
  return i === -1 ? undefined : args[i + 1];
}

/** Filtering this much takes under a second; real payloads are far smaller. */
const MAX_STDIN_BYTES = 10_000_000;

async function readStdin(): Promise<string> {
  const chunks: Buffer[] = [];
  let size = 0;
  for await (const chunk of process.stdin as AsyncIterable<Buffer>) {
    size += chunk.length;
    if (size > MAX_STDIN_BYTES) throw new Error(`payload larger than ${MAX_STDIN_BYTES} bytes`);
    chunks.push(chunk);
  }
  return Buffer.concat(chunks).toString("utf8");
}

/**
 * Spike S2: store the payload a harness sends to a hook, so adapters are written from real
 * data. Secrets are redacted, since captures may become test fixtures. Prints nothing on
 * stdout, so nothing is injected into the agent, and always exits 0 (errors go to
 * `<out>/errors.log`).
 */
async function captureHook(args: string[]): Promise<number> {
  const out = resolve(flag(args, "out") ?? process.env.COSMOS_SPIKE_DIR ?? "cosmos-spike");
  const code = await runHook(
    async () => {
      const harness = flag(args, "harness");
      const event = flag(args, "event");
      if (!harness || !event || !/^[\w-]+$/.test(harness) || !/^[\w-]+$/.test(event)) {
        throw new Error("--harness and --event are required (letters, digits, -, _)");
      }
      const body = captureBody(await readStdin());
      const dir = join(out, harness);
      await mkdir(dir, { recursive: true });
      const stamp = new Date().toISOString().replace(/[:.]/g, "-");
      await writeFile(join(dir, `${stamp}-${event}.json`), `${body}\n`);
    },
    { logFile: join(out, "errors.log") },
  );
  // A harness that never closes stdin must not keep the process alive.
  process.stdin.destroy();
  return code;
}

export async function main(argv: string[]): Promise<number> {
  const [command, ...rest] = argv;
  switch (command) {
    case "--version":
    case "-V":
      process.stdout.write(`cosmos ${VERSION}\n`);
      return 0;
    case "where": {
      const result = await probe(resolve(rest[0] ?? "."));
      process.stdout.write(`${JSON.stringify(result, null, 2)}\n`);
      return 0;
    }
    case "spike":
      if (rest[0] === "capture-hook") return captureHook(rest.slice(1));
      break;
    case undefined:
    case "help":
    case "--help":
    case "-h":
      process.stdout.write(HELP);
      return 0;
  }
  process.stderr.write(`cosmos: unknown command "${argv.join(" ")}"\n\n${HELP}`);
  return 2;
}

main(process.argv.slice(2)).then(
  (code) => {
    process.exitCode = code;
  },
  (err: unknown) => {
    process.stderr.write(`cosmos: ${err instanceof Error ? err.message : String(err)}\n`);
    process.exitCode = 1;
  },
);
