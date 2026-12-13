import { describe, expect, it } from "vitest";
import { BlockError, getBlock, parseBlocks, setBlock } from "./blocks";

const DOC = `---
cosmos_doc: context
---
# Projeto

<!-- cosmos:begin section=summary -->
**Objetivo:** antigo.
<!-- cosmos:end -->

## Notas do usuário
texto livre
`;

const userPart = (s: string) => s.slice(s.indexOf("## Notas"));

describe("managed blocks", () => {
  it("reads a block", () => {
    expect(getBlock(DOC, "summary")).toBe("**Objetivo:** antigo.\n");
    expect(getBlock(DOC, "tasks")).toBeUndefined();
  });

  it("replaces a block and keeps user text intact", () => {
    const out = setBlock(DOC, "summary", "**Objetivo:** novo.\n**Stack:** TS");
    expect(out).toContain("**Objetivo:** novo.\n**Stack:** TS\n<!-- cosmos:end -->");
    expect(out).not.toContain("antigo");
    expect(userPart(out)).toBe(userPart(DOC));
    expect(out.startsWith("---\ncosmos_doc: context\n---\n# Projeto\n\n")).toBe(true);
  });

  it("is idempotent", () => {
    const once = setBlock(DOC, "summary", "x");
    expect(setBlock(once, "summary", "x")).toBe(once);
  });

  it("appends a missing block", () => {
    const out = setBlock("# T\nlivre", "tasks", "- T-001");
    expect(out).toBe(
      "# T\nlivre\n\n<!-- cosmos:begin section=tasks -->\n- T-001\n<!-- cosmos:end -->\n",
    );
    expect(getBlock(out, "tasks")).toBe("- T-001\n");
  });

  it("keeps CRLF documents CRLF", () => {
    const doc = DOC.replace(/\n/g, "\r\n");
    const out = setBlock(doc, "summary", "a\nb");
    expect(out).toContain("a\r\nb\r\n<!-- cosmos:end -->");
    expect(out.replace(/\r\n/g, "")).not.toContain("\n");
  });

  it("allows an empty body", () => {
    expect(getBlock(setBlock(DOC, "summary", ""), "summary")).toBe("");
  });

  it.each([
    ["<!-- cosmos:begin section=a -->\nx\n", "unclosed"],
    ["<!-- cosmos:begin section=a -->\n<!-- cosmos:begin section=b -->\n", "nested"],
    ["x\n<!-- cosmos:end -->\n", "stray-end"],
    [
      "<!-- cosmos:begin section=a -->\n<!-- cosmos:end -->\n<!-- cosmos:begin section=a -->\n<!-- cosmos:end -->\n",
      "duplicate",
    ],
  ])("rejects malformed documents (%#)", (doc, kind) => {
    expect(() => parseBlocks(doc)).toThrow(BlockError);
    try {
      parseBlocks(doc);
    } catch (e) {
      expect((e as BlockError).kind).toBe(kind);
    }
  });

  it("rejects invalid section names", () => {
    expect(() => setBlock("", "Bad Name", "")).toThrow(/invalid section name/);
  });

  it("ignores markers inside text lines", () => {
    expect(parseBlocks("Use `<!-- cosmos:end -->` to close a block.\n")).toEqual([]);
  });

  it("ignores markers inside fenced code", () => {
    const doc = [
      "# Sintaxe",
      "```md",
      "<!-- cosmos:begin section=example -->",
      "```",
      "~~~",
      "<!-- cosmos:end -->",
      "~~~",
      "<!-- cosmos:begin section=summary -->",
      "real",
      "<!-- cosmos:end -->",
      "",
    ].join("\n");
    expect(parseBlocks(doc).map((b) => b.section)).toEqual(["summary"]);
    expect(getBlock(doc, "summary")).toBe("real\n");
  });

  it("only closes a fence with the same marker", () => {
    const doc = "````\n```\n<!-- cosmos:end -->\n````\n";
    expect(parseBlocks(doc)).toEqual([]);
  });

  it.each([
    "antes\n<!-- cosmos:end -->\ndepois",
    "<!-- cosmos:begin section=other -->",
    "```\nfence aberto",
  ])("rejects a body that breaks the document: %j", (body) => {
    expect(() => setBlock(DOC, "summary", body)).toThrow(BlockError);
    expect(() => setBlock(DOC, "tasks", body)).toThrow(BlockError);
  });

  it("accepts markers in a body when they are inside a closed fence", () => {
    const body = "```\n<!-- cosmos:end -->\n```";
    const out = setBlock(DOC, "summary", body);
    expect(getBlock(out, "summary")).toBe(`${body}\n`);
  });
});
