import { describe, expect, it } from "vitest";
import { checkFormat, FORMAT_KEY, FORMAT_VERSION } from "./format";

describe("memory format", () => {
  it("classifies the stored version", () => {
    expect(checkFormat({ [FORMAT_KEY]: FORMAT_VERSION })).toEqual({ kind: "current" });
    expect(checkFormat({})).toEqual({ kind: "older", version: 0 });
    expect(checkFormat({ [FORMAT_KEY]: FORMAT_VERSION + 1 })).toEqual({
      kind: "newer",
      version: FORMAT_VERSION + 1,
    });
  });

  it.each([0, -1, 1.5, "1", null])("rejects %j", (v) => {
    expect(checkFormat({ [FORMAT_KEY]: v })).toEqual({ kind: "invalid" });
  });
});
