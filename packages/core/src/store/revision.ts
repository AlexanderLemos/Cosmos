/**
 * Revision of a document: a hash of its text, used to refuse a write when the file changed
 * since it was read (plan R7). It detects changes; it is not a security hash.
 */
export type Revision = string;

/** 64-bit FNV-1a over the UTF-16 code units, plus the length. */
export function revisionOf(text: string): Revision {
  let h1 = 0x84222325;
  let h2 = 0xcbf29ce4;
  for (let i = 0; i < text.length; i++) {
    h1 = (h1 ^ text.charCodeAt(i)) >>> 0;
    // Multiply the 64-bit value (h2:h1) by the FNV prime 0x100000001b3.
    const lo = h1 * 0x1b3;
    const hi = h2 * 0x1b3 + (h1 << 8) + Math.floor(lo / 0x100000000);
    h1 = lo >>> 0;
    h2 = hi >>> 0;
  }
  return `${text.length.toString(36)}-${h2.toString(16).padStart(8, "0")}${h1.toString(16).padStart(8, "0")}`;
}
