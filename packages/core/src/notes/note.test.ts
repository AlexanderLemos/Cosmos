import { describe, expect, it } from "vitest";
import { parseLinks, parseNote } from "./note";

describe("parseNote", () => {
  it("reads frontmatter, links and tags", () => {
    const note = parseNote(`---
title: Órion
tags: [astro, "#mito"]
---
Ver [[Betelgeuse]] e [[Rigel|a estrela azul]] em #constelações.
![[orion.png]]
`);
    expect(note.frontmatter.title).toBe("Órion");
    expect(note.body.startsWith("Ver [[Betelgeuse]]")).toBe(true);
    expect(note.links.map((l) => l.target)).toEqual(["Betelgeuse", "Rigel", "orion.png"]);
    expect(note.links[1]?.alias).toBe("a estrela azul");
    expect(note.links[2]?.embed).toBe(true);
    expect(note.tags).toEqual(["astro", "mito", "constelações"]);
  });

  it("keeps notes with invalid YAML readable", () => {
    const note = parseNote("---\n: : :\n---\ntexto");
    expect(note.frontmatter).toEqual({});
    expect(note.body).toBe("texto");
  });

  it("ignores links and tags inside code", () => {
    const note = parseNote("`[[not]]` #real\n```\n[[nope]] #nope\n```\n");
    expect(note.links).toEqual([]);
    expect(note.tags).toEqual(["real"]);
  });

  it("does not treat headings or numbers as tags", () => {
    expect(parseNote("# Título\nissue #123").tags).toEqual([]);
  });
});

describe("parseLinks", () => {
  it("splits anchors and drops .md", () => {
    expect(parseLinks("[[decisions.md#N-003|N-003]] [[tasks#^t7]]")).toEqual([
      { target: "decisions", anchor: "N-003", alias: "N-003", embed: false },
      { target: "tasks", anchor: "^t7", embed: false },
    ]);
  });
});
