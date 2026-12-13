import { describe, expect, it } from "vitest";
import { redactSecrets } from "./secrets";

// Fake values are built at run time so the repository never holds a string that looks like
// a real credential.
const rep = (c: string, n: number) => c.repeat(n);
const AWS = `AKIA${rep("Q", 16)}`;
const GITHUB = `ghp_${rep("a1", 18)}`;
const GITHUB_PAT = `github_pat_${rep("B2", 15)}`;
const ANTHROPIC = `sk-ant-api03-${rep("x9", 20)}`;
const OPENAI = `sk-proj-${rep("Zy", 20)}`;
const GOOGLE = `AIza${rep("k", 35)}`;
const SLACK = `xoxb-${rep("1", 12)}-${rep("c", 12)}`;
const STRIPE = `sk_live_${rep("d", 24)}`;
const JWT = `eyJ${rep("h", 12)}.eyJ${rep("p", 12)}.${rep("s", 16)}`;
const PEM = `-----BEGIN RSA PRIVATE KEY-----\n${rep("M", 40)}\n-----END RSA PRIVATE KEY-----`;

describe("redactSecrets", () => {
  it.each([
    ["aws", `chave ${AWS} no prompt`],
    ["github", `token ${GITHUB}`],
    ["github", `token ${GITHUB_PAT}`],
    ["anthropic", `use ${ANTHROPIC}`],
    ["openai", `use ${OPENAI}`],
    ["google", `key=${GOOGLE}`],
    ["slack", `bot ${SLACK}`],
    ["stripe", `stripe ${STRIPE}`],
    ["jwt", `cookie ${JWT}`],
    ["private-key", `cola isso:\n${PEM}\nfim`],
  ])("removes a %s secret", (kind, text) => {
    const r = redactSecrets(text);
    expect(r.found).toContain(kind);
    expect(r.text).toContain(`[redacted:${kind}]`);
    expect(r.text).not.toMatch(/Q{16}|a1a1a1|B2B2B2|x9x9x9|ZyZyZy|k{35}|c{12}|d{24}|s{16}|M{40}/);
  });

  it("keeps the user and host of a URL with a password", () => {
    const r = redactSecrets("postgres://ana:hunter2-very-long@db.local:5432/app");
    expect(r.text).toBe("postgres://ana:[redacted:url-password]@db.local:5432/app");
  });

  it("keeps the name of an assigned secret", () => {
    expect(redactSecrets('DB_PASSWORD="correct-horse-battery"').text).toBe(
      'DB_PASSWORD="[redacted:assignment]"',
    );
    expect(redactSecrets("api_key: abcdef123456").text).toBe("api_key: [redacted:assignment]");
    const json = JSON.stringify({ password: "correct-horse-battery" });
    expect(JSON.parse(redactSecrets(json).text)).toEqual({ password: "[redacted:assignment]" });
  });

  it("removes bearer tokens", () => {
    expect(redactSecrets(`Authorization: Bearer ${rep("t", 30)}`).text).toBe(
      "Authorization: Bearer [redacted:bearer]",
    );
  });

  it("leaves ordinary text alone", () => {
    const text = "Corrigir o token de login e a senha curta no teste; ver task-123.";
    expect(redactSecrets(text)).toEqual({ text, found: [] });
  });

  it("is stable when run twice", () => {
    const once = redactSecrets(`${AWS} e ${GITHUB}`).text;
    expect(redactSecrets(once)).toEqual({ text: once, found: [] });
  });
});
