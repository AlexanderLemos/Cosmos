/**
 * Markdown notes compatible with Obsidian vaults: YAML frontmatter, `[[wikilinks]]`,
 * `![[embeds]]` and `#tags`. Parsing never rewrites the original text.
 */
import { parse as parseYaml } from "yaml";

export interface WikiLink {
  /** Target note name or path, without `.md`. */
  target: string;
  /** `#heading` or `#^block` part, without the `#`. */
  anchor?: string;
  /** Text after `|`. */
  alias?: string;
  embed: boolean;
}

export interface Note {
  frontmatter: Record<string, unknown>;
  /** Text after the frontmatter. */
  body: string;
  links: WikiLink[];
  tags: string[];
}

const FRONTMATTER = /^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/;
const WIKILINK = /(!?)\[\[([^\]\n]+?)\]\]/g;
const TAG = /(?:^|[\s(])#([\p{L}\p{N}_/-]*\p{L}[\p{L}\p{N}_/-]*)/gu;
const CODE = /```[\s\S]*?(?:```|$)|`[^`\n]*`/g;

export function parseNote(text: string): Note {
  const fm = FRONTMATTER.exec(text);
  let frontmatter: Record<string, unknown> = {};
  if (fm) {
    try {
      const data: unknown = parseYaml(fm[1] ?? "");
      if (data && typeof data === "object" && !Array.isArray(data)) {
        frontmatter = data as Record<string, unknown>;
      }
    } catch {
      // Invalid YAML is kept as text; the note still opens.
    }
  }
  const body = fm ? text.slice(fm[0].length) : text;
  const prose = body.replace(CODE, (m) => " ".repeat(m.length));

  return {
    frontmatter,
    body,
    links: parseLinks(prose),
    tags: [...new Set([...frontmatterTags(frontmatter), ...inlineTags(prose)])],
  };
}

export function parseLinks(text: string): WikiLink[] {
  const links: WikiLink[] = [];
  for (const m of text.matchAll(WIKILINK)) {
    const inner = m[2] ?? "";
    const pipe = inner.indexOf("|");
    const ref = (pipe === -1 ? inner : inner.slice(0, pipe)).trim();
    const alias = pipe === -1 ? undefined : inner.slice(pipe + 1).trim();
    const hash = ref.indexOf("#");
    const target = (hash === -1 ? ref : ref.slice(0, hash)).replace(/\.md$/i, "").trim();
    const anchor = hash === -1 ? undefined : ref.slice(hash + 1).trim();
    links.push({
      target,
      embed: m[1] === "!",
      ...(anchor ? { anchor } : {}),
      ...(alias ? { alias } : {}),
    });
  }
  return links;
}

function inlineTags(text: string): string[] {
  return [...text.matchAll(TAG)].map((m) => m[1] ?? "").filter(Boolean);
}

function frontmatterTags(fm: Record<string, unknown>): string[] {
  const raw = fm.tags ?? fm.tag;
  const list = Array.isArray(raw) ? raw : typeof raw === "string" ? raw.split(/[,\s]+/) : [];
  return list
    .filter((t): t is string => typeof t === "string")
    .map((t) => t.replace(/^#/, ""))
    .filter(Boolean);
}
