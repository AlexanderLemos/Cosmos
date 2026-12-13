/**
 * Project event log in the internal data directory:
 *
 *   projects/<id>/events/2026-12.jsonl   one JSON event per line, append only, one file a month
 *   projects/<id>/events/keys.json       recent idempotency keys
 *   projects/<id>/checkpoints/<name>.json  how far a reader (the projector) has read
 *
 * Appends are idempotent by key, so a hook that runs twice records once. Readers continue
 * from a checkpoint instead of reading the whole history on every hook. String values pass
 * through the secret filter before they reach the disk.
 */
import { redactSecrets } from "../memory/secrets";
import { assertProjectId, withProject } from "./docs";
import { utf8Length, type VaultFs } from "./fs";

export const EVENT_VERSION = 1;
/** Keys kept for deduplication; a retry arrives within seconds, not thousands of events. */
export const KEPT_KEYS = 2000;

export interface CosmosEvent {
  v: number;
  /** Idempotency key, e.g. `<session>:<turn>:<kind>`. */
  key: string;
  /** ISO 8601 time. */
  at: string;
  kind: string;
  data: Record<string, unknown>;
}

export interface Checkpoint {
  /** Monthly file name, e.g. `2026-12.jsonl`; empty before the first event. */
  file: string;
  /** Byte offset already read in `file`. */
  offset: number;
}

const MONTH_FILE = /^\d{4}-\d{2}\.jsonl$/;
const NAME = /^[a-z0-9_-]+$/;

const eventsDir = (id: string) => `projects/${id}/events`;

function monthFile(at: string): string {
  const d = new Date(at);
  if (Number.isNaN(d.getTime())) throw new Error(`invalid event time "${at}"`);
  return `${d.toISOString().slice(0, 7)}.jsonl`;
}

function redact(value: unknown): unknown {
  if (typeof value === "string") return redactSecrets(value).text;
  if (Array.isArray(value)) return value.map(redact);
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, redact(v)]));
  }
  return value;
}

/** Append an event unless its key was already recorded. */
export async function appendEvent(
  data: VaultFs,
  projectId: string,
  input: Omit<CosmosEvent, "v">,
): Promise<"added" | "duplicate"> {
  assertProjectId(projectId);
  if (!input.key) throw new Error("event key is required");
  const event = redact({ ...input, v: EVENT_VERSION }) as CosmosEvent;
  const dir = eventsDir(projectId);
  const file = `${dir}/${monthFile(event.at)}`;

  return withProject(data, projectId, async () => {
    const keysPath = `${dir}/keys.json`;
    const raw = await data.read(keysPath);
    let keys: string[] = [];
    try {
      const parsed: unknown = raw === undefined ? [] : JSON.parse(raw);
      if (Array.isArray(parsed)) keys = parsed.filter((k): k is string => typeof k === "string");
    } catch {
      // A damaged key index only weakens deduplication; readers still drop repeated keys.
    }
    if (keys.includes(event.key)) return "duplicate";
    await data.append(file, `${JSON.stringify(event)}\n`);
    keys.push(event.key);
    await data.write(keysPath, JSON.stringify(keys.slice(-KEPT_KEYS)));
    return "added";
  });
}

/**
 * Events recorded after `from`, oldest first, and the checkpoint to continue from. A line
 * still being written (no newline yet) is left for the next read; a damaged line is counted
 * in `skipped`. Repeated keys inside one read are dropped.
 */
export async function readEvents(
  data: VaultFs,
  projectId: string,
  from: Checkpoint = { file: "", offset: 0 },
): Promise<{ events: CosmosEvent[]; next: Checkpoint; skipped: number }> {
  assertProjectId(projectId);
  const dir = eventsDir(projectId);
  const files = (await data.list(dir)).filter((f) => MONTH_FILE.test(f) && f >= from.file).sort();
  const events: CosmosEvent[] = [];
  const seen = new Set<string>();
  let next = from;
  let skipped = 0;

  for (const file of files) {
    const start = file === from.file ? from.offset : 0;
    const chunk = await data.readFrom(`${dir}/${file}`, start);
    if (!chunk) continue;
    const complete = chunk.text.slice(0, chunk.text.lastIndexOf("\n") + 1);
    for (const line of complete.split("\n")) {
      if (!line.trim()) continue;
      try {
        const e = JSON.parse(line) as CosmosEvent;
        if (typeof e.key !== "string" || seen.has(e.key)) continue;
        seen.add(e.key);
        events.push(e);
      } catch {
        skipped++;
      }
    }
    next = { file, offset: start + utf8Length(complete) };
  }
  return { events, next, skipped };
}

function checkpointPath(projectId: string, name: string): string {
  assertProjectId(projectId);
  if (!NAME.test(name)) throw new Error(`invalid checkpoint name "${name}"`);
  return `projects/${projectId}/checkpoints/${name}.json`;
}

export async function loadCheckpoint(
  data: VaultFs,
  projectId: string,
  name: string,
): Promise<Checkpoint> {
  const raw = await data.read(checkpointPath(projectId, name));
  try {
    const c = raw === undefined ? undefined : (JSON.parse(raw) as Partial<Checkpoint>);
    if (c && typeof c.file === "string" && typeof c.offset === "number" && c.offset >= 0) {
      return { file: c.file, offset: c.offset };
    }
  } catch {
    // Unreadable checkpoint: start over; readers must tolerate seeing events again.
  }
  return { file: "", offset: 0 };
}

export async function saveCheckpoint(
  data: VaultFs,
  projectId: string,
  name: string,
  checkpoint: Checkpoint,
): Promise<void> {
  await data.write(checkpointPath(projectId, name), JSON.stringify(checkpoint));
}
