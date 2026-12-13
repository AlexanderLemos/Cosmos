/**
 * Version of the memory documents COSMOS writes, stored in their frontmatter as
 * `cosmos_format: 1`. Change it only together with a migration, since the files are read by
 * people and other tools without COSMOS.
 */
export const FORMAT_KEY = "cosmos_format";
export const FORMAT_VERSION = 1;

export type FormatCheck =
  /** Same version: read and write. */
  | { kind: "current" }
  /** Older version or no key (written before versioning): migrate before writing. */
  | { kind: "older"; version: number }
  /** Written by a newer COSMOS: read only, never rewrite. */
  | { kind: "newer"; version: number }
  /** Key present but not a positive integer: leave the file alone. */
  | { kind: "invalid" };

export function checkFormat(frontmatter: Record<string, unknown>): FormatCheck {
  if (!(FORMAT_KEY in frontmatter)) return { kind: "older", version: 0 };
  const v = frontmatter[FORMAT_KEY];
  if (typeof v !== "number" || !Number.isInteger(v) || v < 1) return { kind: "invalid" };
  if (v === FORMAT_VERSION) return { kind: "current" };
  return v < FORMAT_VERSION ? { kind: "older", version: v } : { kind: "newer", version: v };
}
