/**
 * Secret redaction. Runs before anything from an agent (prompts, tool output, summaries)
 * reaches the vault, logs or an index. Rules are fixed patterns, so the result is the same
 * on every machine; a match becomes `[redacted:<kind>]`.
 *
 * It favors catching too much: a redacted word in a note costs less than a leaked key.
 *
 * Parsed data goes through `redactValue`, which also looks at field names and keeps the
 * structure valid. `redactSecrets` is for plain text.
 *
 * Every pattern must run in linear time on hostile text: repetitions before the secret are
 * bounded, and the text itself is cut at `MAX_TEXT`.
 */

export interface Redaction {
  text: string;
  /** Kinds found, in order of first appearance, without duplicates. */
  found: string[];
}

/** Longer text is cut; the end is replaced by `[truncated:<characters>]`. */
export const MAX_TEXT = 100_000;
/** Dropped before a cut, so that half a secret never stays at the end. */
const CUT_MARGIN = 1_024;
const MAX_DEPTH = 64;

interface Rule {
  kind: string;
  /** The group `pre` is kept; the rest of the match is the secret. */
  pattern: RegExp;
}

const tag = (kind: string) => `[redacted:${kind}]`;

/** Start of a token, also right after an escaped line break such as `\n` in JSON text. */
const START = String.raw`(?:(?<![A-Za-z0-9])|(?<=\\[bfnrt]))`;
/** A quote, escaped any number of times when the text is JSON inside JSON. */
const QUOTE = String.raw`\\{0,7}["'\x60]`;
const BARE = String.raw`(?:(?!\\{1,7}["'\x60])[^\s"'\x60])`;
const NAME = [
  "passw(?:or)?d",
  "passphrase",
  "passcode",
  "[_-]pass(?![a-z])",
  "[_;-]pwd",
  "secret",
  "token",
  "credential",
  "api[ _-]?key",
  "(?:private|access|signing|encryption)[ _-]?key",
  "(?<![a-zà-ú])senha",
  "chave[ _-](?:secreta|privada|(?:d[ae][ _-])?api)",
].join("|");
const KEY = String.raw`(?:${NAME})[\w.-]{0,40}`;
const FLAG = String.raw`(?<![\w-])--?[\w-]{0,40}?(?:${NAME}|pass)[\w-]{0,40}\s{1,10}`;
/** `password: string` in code is a type, not a password. */
const NOT_TYPE = String.raw`(?!(?:string|number|boolean|null|undefined|true|false|any|unknown|none)(?:$|[\s;,|&)\]}]))`;

const quoted = (pre: string) =>
  new RegExp(String.raw`(?<pre>${pre}(?<q>${QUOTE}))(?!\k<q>)[^\n]{1,1000}?(?=(?<!\\)\k<q>)`, "gi");
const bare = (pre: string, min: number) =>
  new RegExp(`(?<pre>${pre}(?:${QUOTE})?)${NOT_TYPE}${BARE}{${min},}`, "gi");

const RULES: Rule[] = [
  {
    kind: "private-key",
    pattern:
      /-----BEGIN [A-Z0-9 ]{0,40}PRIVATE KEY(?: BLOCK)?-----[\s\S]*?(?:-----END [A-Z0-9 ]{0,40}PRIVATE KEY(?: BLOCK)?-----|$)/g,
  },
  ...Object.entries({
    anthropic: "sk-ant-[A-Za-z0-9_-]{20,}",
    openai: "sk-[A-Za-z0-9_-]{20,}",
    github: "(?:gh[pousr]_[A-Za-z0-9]{36,}|github_pat_[A-Za-z0-9_]{22,})",
    gitlab: "gl(?:pat|dt|rt|rtr|cbt|ptt|ft|soat|oas|agent|imt|ffct)-[A-Za-z0-9_.-]{20,}",
    npm: "npm_[A-Za-z0-9]{36,}",
    huggingface: "hf_[A-Za-z0-9]{30,}",
    aws: "(?:AKIA|ASIA)[0-9A-Z]{16}(?![0-9A-Za-z])",
    google: "AIza[0-9A-Za-z_-]{35}",
    slack: "xox[abposr]-[A-Za-z0-9-]{10,}",
    stripe: "[rs]k_(?:live|test)_[A-Za-z0-9]{16,}",
  }).map(([kind, source]) => ({ kind, pattern: new RegExp(START + source, "g") })),
  {
    kind: "jwt",
    pattern:
      /(?:(?<![A-Za-z0-9_-])|(?<=\\[bfnrt]))eyJ[A-Za-z0-9_-]{8,}\.eyJ[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{8,}/g,
  },
  {
    kind: "url-password",
    pattern: /(?<pre>:\/\/[^\s:@/"'`]{0,256}:)[^\s/"'`]{1,512}(?=@)/g,
  },
  { kind: "url-token", pattern: /(?<pre>:\/\/)[^\s:@/"'`]{20,512}(?=@)/g },
  {
    kind: "url-token",
    pattern:
      /(?<pre>[?&][\w.-]{0,40}?(?:token|key|secret|passw(?:or)?d|signature|sig|code|auth)=)[^\s&#"'`<>\\]+/gi,
  },
  { kind: "bearer", pattern: /(?<pre>\bBearer\s{1,10})[A-Za-z0-9._~+/-]{20,}=*/g },
  {
    kind: "authorization",
    pattern: new RegExp(
      String.raw`(?<pre>authorization(?:${QUOTE})?\s{0,10}[:=]\s{0,10}(?:${QUOTE})?(?:(?:basic|bearer|digest|token|apikey|negotiate)[ \t]{1,10})?)${BARE}+`,
      "gi",
    ),
  },
  {
    kind: "cookie",
    pattern: new RegExp(
      String.raw`(?<pre>cookie(?:${QUOTE})?\s{0,10}:\s{0,10}(?:${QUOTE})?)[^\s=;"'\x60]{1,100}=[^\r\n"'\x60\\]*`,
      "gi",
    ),
  },
  {
    kind: "basic-auth",
    pattern: new RegExp(
      String.raw`(?<pre>(?<![\w-])(?:-u|--user|--proxy-user)(?:\s{1,10}|=)(?:${QUOTE})?[^\s:"'\x60]{1,100}:)${BARE}+`,
      "g",
    ),
  },
  { kind: "assignment", pattern: quoted(FLAG) },
  { kind: "assignment", pattern: bare(`${FLAG}(?!-)`, 1) },
  {
    kind: "assignment",
    pattern: quoted(String.raw`${KEY}(?:${QUOTE})?\s{0,10}[:=]{1,3}>?\s{0,10}`),
  },
  {
    // `password: several words` alone on its line, as in YAML or notes.
    kind: "assignment",
    pattern: new RegExp(
      String.raw`(?<pre>^[ \t>*-]{0,20}[\w.-]{0,40}?${KEY}[ \t]{0,10}:[ \t]{1,10})${NOT_TYPE}(?!${QUOTE})\S[^\r\n]{3,500}$`,
      "gim",
    ),
  },
  { kind: "assignment", pattern: bare(String.raw`${KEY}\s{0,10}:?={1,3}>?\s{0,10}`, 1) },
  { kind: "assignment", pattern: bare(String.raw`${KEY}(?:${QUOTE})?\s{0,10}:\s{0,10}`, 4) },
  {
    // "a senha é abc123": only values that do not look like a common word.
    kind: "assignment",
    pattern: new RegExp(
      String.raw`(?<pre>(?:${NAME})\s{1,3}(?:é|eh|is)\s{0,3}:?\s{1,3}(?:${QUOTE})?)(?=\S{0,64}[\d!@#$%&*])${BARE}{4,}`,
      "gi",
    ),
  },
];

/** `max_tokens: 100000` is a count. */
const isCount = (name: string, value: string) =>
  /tokens\W*$/i.test(name) && /^\d[\d.,]*(?![\w-])/.test(value);

export function redactSecrets(input: string): Redaction {
  const found: string[] = [];
  const cut = input.length > MAX_TEXT;
  let text = cut ? input.slice(0, MAX_TEXT) : input;
  for (const { kind, pattern } of RULES) {
    text = text.replace(pattern, (match: string, ...args: unknown[]) => {
      const groups = args.at(-1);
      const pre =
        typeof groups === "object" ? ((groups as { pre?: string } | null)?.pre ?? "") : "";
      const secret = match.slice(pre.length);
      if (secret.startsWith("[redacted:") || isCount(pre, secret)) return match;
      if (!found.includes(kind)) found.push(kind);
      return pre + tag(kind);
    });
  }
  if (cut) {
    const dropped = input.length - MAX_TEXT + CUT_MARGIN;
    text = `${text.slice(0, -CUT_MARGIN)}[truncated:${dropped}]`;
  }
  return { text, found };
}

const SENSITIVE_FIELD = new RegExp(
  String.raw`(?:${NAME}|authorization|(?<![a-z])(?:pass|auth|cookie))s?\d*(?![a-z0-9])`,
  "i",
);

function isSensitiveField(name: string, value: unknown): boolean {
  if (typeof value === "number" && /tokens$/i.test(name)) return false;
  return SENSITIVE_FIELD.test(name.replace(/([a-z0-9])([A-Z])/g, "$1_$2"));
}

/** Redact parsed JSON: strings by content, and anything below a field named like a secret. */
export function redactValue(value: unknown): unknown {
  return redactNode(value, false, 0);
}

function redactNode(value: unknown, sensitive: boolean, depth: number): unknown {
  if (typeof value === "string") {
    return sensitive && value ? tag("field") : redactSecrets(value).text;
  }
  if (typeof value === "number") return sensitive ? tag("field") : value;
  if (!value || typeof value !== "object") return value;
  if (depth >= MAX_DEPTH) return "[truncated:depth]";

  if (Array.isArray(value)) {
    return value.map((item, i) => {
      const flag: unknown = value[i - 1];
      const afterFlag =
        typeof flag === "string" && /^--?[\w-]+$/.test(flag) && isSensitiveField(flag, item);
      return redactNode(item, sensitive || afterFlag, depth + 1);
    });
  }
  const fields = value as Record<string, unknown>;
  const label = fields.name ?? fields.key;
  return Object.fromEntries(
    Object.entries(fields).map(([name, item]) => {
      // `{ "name": "DB_PASSWORD", "value": "..." }`, as in container settings.
      const field = name === "value" && typeof label === "string" ? label : name;
      return [
        redactSecrets(name).text,
        redactNode(item, sensitive || isSensitiveField(field, item), depth + 1),
      ];
    }),
  );
}
