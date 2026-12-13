/**
 * Managed blocks inside memory documents.
 *
 *   <!-- cosmos:begin section=summary -->
 *   (rewritten by COSMOS)
 *   <!-- cosmos:end -->
 *
 * Everything outside a block belongs to the user and is preserved byte for byte. A malformed
 * document is reported as an error instead of "repaired": guessing where a block ends could
 * delete user text. Markers inside fenced code (``` or ~~~) are text, not blocks.
 */

const BEGIN_PREFIX = "<!-- cosmos:begin section=";
const MARKER_SUFFIX = "-->";
const END_MARKER = "<!-- cosmos:end -->";
const NAME = /^[a-z0-9_-]+$/;
const FENCE = /^ {0,3}(`{3,}|~{3,})(.*)$/;

export type BlockErrorKind =
  | "unclosed"
  | "nested"
  | "stray-end"
  | "duplicate"
  | "invalid-name"
  | "invalid-body";

export class BlockError extends Error {
  constructor(
    readonly kind: BlockErrorKind,
    message: string,
    readonly line?: number,
  ) {
    super(message);
    this.name = "BlockError";
  }
}

export interface Block {
  section: string;
  /** Body offsets: from the line after the begin marker up to the end marker line. */
  start: number;
  end: number;
}

function* lines(doc: string): Generator<{ raw: string; offset: number; no: number }> {
  let offset = 0;
  let no = 1;
  while (offset < doc.length) {
    const nl = doc.indexOf("\n", offset);
    const end = nl === -1 ? doc.length : nl + 1;
    yield { raw: doc.slice(offset, end), offset, no };
    offset = end;
    no++;
  }
}

function assertName(name: string): void {
  if (!NAME.test(name)) {
    throw new BlockError("invalid-name", `invalid section name "${name}" (use a-z, 0-9, - and _)`);
  }
}

/** Every managed block, in document order. */
export function parseBlocks(doc: string): Block[] {
  const blocks: Block[] = [];
  let open: { section: string; start: number; line: number } | undefined;
  let fence: string | undefined;

  for (const { raw, offset, no } of lines(doc)) {
    const fenceMatch = FENCE.exec(raw.replace(/\r?\n$/, ""));
    if (fenceMatch) {
      const run = fenceMatch[1] ?? "";
      if (!fence) {
        fence = run;
        continue;
      }
      const closes = run[0] === fence[0] && run.length >= fence.length && !fenceMatch[2]?.trim();
      if (closes) fence = undefined;
      continue;
    }
    if (fence) continue;

    const line = raw.trim();
    if (line.startsWith(BEGIN_PREFIX)) {
      const rest = line.slice(BEGIN_PREFIX.length);
      const name = rest.endsWith(MARKER_SUFFIX)
        ? rest.slice(0, -MARKER_SUFFIX.length).trim()
        : rest;
      assertName(name);
      if (open) {
        throw new BlockError(
          "nested",
          `line ${no}: section "${name}" starts inside "${open.section}"`,
          no,
        );
      }
      if (blocks.some((b) => b.section === name)) {
        throw new BlockError("duplicate", `section "${name}" appears more than once`, no);
      }
      open = { section: name, start: offset + raw.length, line: no };
    } else if (line === END_MARKER) {
      if (!open) {
        throw new BlockError("stray-end", `line ${no}: cosmos:end without a matching begin`, no);
      }
      blocks.push({ section: open.section, start: open.start, end: offset });
      open = undefined;
    }
  }

  if (open) {
    throw new BlockError(
      "unclosed",
      `line ${open.line}: section "${open.section}" is never closed`,
      open.line,
    );
  }
  return blocks;
}

/** Body of `section`, or `undefined` when the document has no such block. */
export function getBlock(doc: string, section: string): string | undefined {
  const block = parseBlocks(doc).find((b) => b.section === section);
  return block ? doc.slice(block.start, block.end) : undefined;
}

/**
 * Replace the body of `section`, or append the block at the end when missing. Text outside
 * the block is never touched. Line endings follow the document. A body that would change the
 * document's blocks (stray markers, an unclosed fence) is rejected.
 */
export function setBlock(doc: string, section: string, body: string): string {
  assertName(section);
  const blocks = parseBlocks(doc);
  const nl = doc.includes("\r\n") ? "\r\n" : "\n";
  const normalized = normalizeBody(body, nl);

  const block = blocks.find((b) => b.section === section);
  let out: string;
  if (block) {
    out = doc.slice(0, block.start) + normalized + doc.slice(block.end);
  } else {
    out = doc;
    if (out && !out.endsWith("\n")) out += nl;
    if (out) out += nl;
    out += `${BEGIN_PREFIX}${section} ${MARKER_SUFFIX}${nl}${normalized}${END_MARKER}${nl}`;
  }

  const expected = block
    ? blocks.map((b) => b.section)
    : [...blocks.map((b) => b.section), section];
  let after: Block[];
  try {
    after = parseBlocks(out);
  } catch {
    after = [];
  }
  const written = after.find((b) => b.section === section);
  const same =
    after.length === expected.length &&
    after.every((b, i) => b.section === expected[i]) &&
    written !== undefined &&
    out.slice(written.start, written.end) === normalized;
  if (!same) {
    throw new BlockError(
      "invalid-body",
      `body for "${section}" would change the document's blocks (markers or an open code fence)`,
    );
  }
  return out;
}

function normalizeBody(body: string, nl: string): string {
  const trimmed = body.replace(/[\r\n]+$/, "");
  if (!trimmed) return "";
  return trimmed.replace(/\r\n/g, "\n").replace(/\n/g, nl) + nl;
}
