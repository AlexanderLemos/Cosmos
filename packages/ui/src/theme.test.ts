import { describe, expect, it } from "vitest";
import { DEFAULT_APPEARANCE, HEMERA, parseTheme, ThemeError, themeVariables } from "./theme";

describe("parseTheme", () => {
  const valid = {
    id: "aurora",
    name: "Aurora",
    scheme: "dark",
    tokens: { accent: "#7cf2a0", "font-body": '"Inter", sans-serif' },
  };

  it("accepts a valid user theme", () => {
    expect(parseTheme(valid).tokens.accent).toBe("#7cf2a0");
  });

  it.each([
    [{ ...valid, id: "Bad Id" }, /id/],
    [{ ...valid, scheme: "dim" }, /scheme/],
    [{ ...valid, tokens: { unknown: "red" } }, /unknown token/],
    [{ ...valid, tokens: { accent: "red; } body { display: none" } }, /invalid value/],
    [{ ...valid, tokens: { accent: "url(javascript:alert(1))" } }, /invalid value/],
  ])("rejects unsafe or malformed themes (%#)", (input, message) => {
    expect(() => parseTheme(input)).toThrow(ThemeError);
    expect(() => parseTheme(input)).toThrow(message);
  });
});

describe("themeVariables", () => {
  it("falls back to Nyx for missing tokens", () => {
    const vars = themeVariables({ ...HEMERA, tokens: { bg: "#fff" } }, DEFAULT_APPEARANCE);
    expect(vars["--bg"]).toBe("#fff");
    expect(vars["--text"]).toBe("#ede6d6");
  });

  it("turns motion off for Ataraxia and reduced-motion users", () => {
    expect(themeVariables(HEMERA, { ...DEFAULT_APPEARANCE, motion: 0 })["--motion"]).toBe("0");
    expect(themeVariables(HEMERA, DEFAULT_APPEARANCE, true)["--motion"]).toBe("0");
    expect(themeVariables(HEMERA, { ...DEFAULT_APPEARANCE, motion: 7 })["--motion"]).toBe("1");
  });

  it("clamps the font scale and validates the accent override", () => {
    const vars = themeVariables(HEMERA, { ...DEFAULT_APPEARANCE, fontScale: 3, accent: "a;b" });
    expect(vars["--font-scale"]).toBe("1.4");
    expect(vars["--accent"]).toBe(HEMERA.tokens.accent);
  });
});
