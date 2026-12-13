/**
 * Secret redaction. Runs before anything from an agent (prompts, tool output, summaries)
 * reaches the vault, logs or an index. Rules are fixed patterns, so the result is the same
 * on every machine; a match becomes `[redacted:<kind>]`.
 *
 * It favors catching too much: a redacted word in a note costs less than a leaked key.
 */

export interface Redaction {
  text: string;
  /** Kinds found, in order of first appearance, without duplicates. */
  found: string[];
}

interface Rule {
  kind: string;
  pattern: RegExp;
  /** Builds the replacement; by default the whole match is replaced. */
  replace?: (match: string, ...groups: string[]) => string;
}

const tag = (kind: string) => `[redacted:${kind}]`;

const RULES: Rule[] = [
  {
    kind: "private-key",
    pattern:
      /-----BEGIN [A-Z0-9 ]*PRIVATE KEY-----[\s\S]*?(?:-----END [A-Z0-9 ]*PRIVATE KEY-----|$)/g,
  },
  { kind: "anthropic", pattern: /\bsk-ant-[A-Za-z0-9_-]{20,}/g },
  { kind: "openai", pattern: /\bsk-(?:proj-|svcacct-|admin-)?[A-Za-z0-9_-]{20,}/g },
  { kind: "github", pattern: /\b(?:gh[pousr]_[A-Za-z0-9]{36,}|github_pat_[A-Za-z0-9_]{22,})/g },
  { kind: "aws", pattern: /\b(?:AKIA|ASIA)[0-9A-Z]{16}\b/g },
  { kind: "google", pattern: /\bAIza[0-9A-Za-z_-]{35}/g },
  { kind: "slack", pattern: /\bxox[abposr]-[A-Za-z0-9-]{10,}/g },
  { kind: "stripe", pattern: /\b[rs]k_(?:live|test)_[A-Za-z0-9]{16,}/g },
  {
    kind: "jwt",
    pattern: /\beyJ[A-Za-z0-9_-]{8,}\.eyJ[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{8,}/g,
  },
  {
    kind: "url-password",
    pattern: /\b([a-z][a-z0-9+.-]*:\/\/[^\s:@/]+):([^\s@/]+)@/gi,
    replace: (_m, prefix) => `${prefix}:${tag("url-password")}@`,
  },
  {
    kind: "bearer",
    pattern: /\b(Bearer\s+)[A-Za-z0-9._~+/-]{20,}=*/g,
    replace: (_m, prefix) => `${prefix}${tag("bearer")}`,
  },
  {
    kind: "assignment",
    pattern:
      /\b([A-Za-z0-9_.-]*(?:secret|token|passwd|password|api[_-]?key|private[_-]?key|access[_-]?key)[A-Za-z0-9_.-]*["']?\s*[:=]\s*)(["']?)([^\s"'`]{8,})\2/gi,
    replace: (_m, prefix, quote) => `${prefix}${quote}${tag("assignment")}${quote}`,
  },
];

export function redactSecrets(input: string): Redaction {
  const found: string[] = [];
  let text = input;
  for (const rule of RULES) {
    text = text.replace(rule.pattern, (match: string, ...groups: unknown[]) => {
      if (match.includes("[redacted:")) return match;
      if (!found.includes(rule.kind)) found.push(rule.kind);
      const strings = groups.filter((g): g is string => typeof g === "string");
      return rule.replace ? rule.replace(match, ...strings) : tag(rule.kind);
    });
  }
  return { text, found };
}
