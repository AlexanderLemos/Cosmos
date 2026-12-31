import { describe, expect, it } from "vitest";
import { MAX_TEXT, redactSecrets, redactValue } from "./secrets";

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
const NPM = `npm_${rep("e5", 18)}`;
const GITLAB = `glpat-${rep("f6", 10)}`;
const HUGGINGFACE = `hf_${rep("Gh", 17)}`;
const WORD = "correct-horse";
const PHRASE = "correct horse battery";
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
    ["npm", `publica com ${NPM}`],
    ["gitlab", `clone ${GITLAB}`],
    ["huggingface", `modelo ${HUGGINGFACE}`],
    ["private-key", `cola isso:\n${PEM}\nfim`],
  ])("removes a %s secret", (kind, text) => {
    const r = redactSecrets(text);
    expect(r.found).toContain(kind);
    expect(r.text).toContain(`[redacted:${kind}]`);
    expect(r.text).not.toMatch(
      /Q{16}|a1a1a1|B2B2B2|x9x9x9|ZyZyZy|k{35}|c{12}|d{24}|s{16}|M{40}|e5e5|f6f6|GhGh/,
    );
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

  it.each([
    `DB_PASSWORD='${PHRASE}'`,
    `password = "${PHRASE}"`,
    `  password: ${PHRASE}`,
    `senha: ${WORD}`,
    `a senha é ${WORD}1`,
    `chave secreta: ${WORD}`,
    `DB_PASS=${WORD}`,
    `mysql --password ${WORD} app`,
    `mysql --password="${PHRASE}" app`,
    `deploy --api-key ${WORD}`,
    `curl -u ana:${WORD} https://x.dev`,
    `Authorization: Basic ${WORD}`,
    `curl -H 'Cookie: sid=${WORD}; b=${PHRASE}' https://x.dev`,
    `GET https://x.dev/a?token=${WORD}&page=2`,
    `https://${rep("j7", 12)}@x.dev/repo.git`,
    `redis://:${WORD}@db.local`,
    `postgres://ana:p@${WORD}@db.local/app`,
  ])("removes the secret from %s", (text) => {
    const out = redactSecrets(text).text;
    expect(out).toContain("[redacted:");
    expect(out).not.toMatch(/correct|horse|battery|j7j7/);
  });

  it("removes only the secret from a command or URL", () => {
    expect(redactSecrets(`mysql --password ${WORD} app`).text).toBe(
      "mysql --password [redacted:assignment] app",
    );
    expect(redactSecrets(`https://x.dev/a?token=${WORD}&page=2`).text).toBe(
      "https://x.dev/a?token=[redacted:url-token]&page=2",
    );
  });

  it("finds secrets inside escaped JSON at any depth", () => {
    let text = `x\n${GITHUB}\nDB_PASSWORD="${PHRASE}"\nfim`;
    for (let i = 0; i < 3; i++) {
      text = JSON.stringify({ out: text });
      const redacted = redactSecrets(text).text;
      expect(redacted).not.toMatch(/a1a1|correct|horse|battery/);
      expect(() => JSON.parse(redacted)).not.toThrow();
    }
  });

  it("leaves types and code that only mention a secret alone", () => {
    const text = "interface A { password: string; token?: string | null }\nmax_tokens: 100";
    expect(redactSecrets(text)).toEqual({ text, found: [] });
  });

  it("cuts long text without leaving half a secret at the end", () => {
    const text = `${rep("a ", MAX_TEXT / 2 - 10)}${GITHUB}${rep(" b", 500)}`;
    const out = redactSecrets(text).text;
    expect(out).toMatch(/\[truncated:\d+\]$/);
    expect(out).not.toMatch(/ghp_|a1a1/);
    expect(out.length).toBeLessThanOrEqual(MAX_TEXT + 40);
  });

  it.each([
    "a.",
    "password",
    "token-",
    "eyJ-",
    "eyJaaaaaaaa.",
    "a://b:",
    "://",
    "--password",
    'password="',
    "password: ",
    "senha é ",
    "-----BEGIN ",
    "Bearer ",
    "cookie: ",
    "\\",
    " ",
    "\n",
    "?token",
    "-u ",
  ])("stays fast on hostile text made of %j", (piece) => {
    const text = piece.repeat(Math.ceil(MAX_TEXT / piece.length));
    const start = Date.now();
    redactSecrets(text);
    expect(Date.now() - start).toBeLessThan(1_000);
  });
});

describe("redactValue", () => {
  it("uses the field name when the value looks harmless", () => {
    expect(
      redactValue({ DB_PASSWORD: "abc", dbPassword: "abc", senha: "abc", "api-key": 1234 }),
    ).toEqual({
      DB_PASSWORD: "[redacted:field]",
      dbPassword: "[redacted:field]",
      senha: "[redacted:field]",
      "api-key": "[redacted:field]",
    });
  });

  it("covers everything below a sensitive field", () => {
    expect(redactValue({ secrets: { db: "abc", list: ["def"] } })).toEqual({
      secrets: { db: "[redacted:field]", list: ["[redacted:field]"] },
    });
  });

  it("covers name and value pairs and split arguments", () => {
    expect(
      redactValue({
        env: [{ name: "DB_PASSWORD", value: "abc" }],
        args: ["--password", "abc", "--user", "ana"],
      }),
    ).toEqual({
      env: [{ name: "DB_PASSWORD", value: "[redacted:field]" }],
      args: ["--password", "[redacted:field]", "--user", "ana"],
    });
  });

  it("filters field names and nested strings", () => {
    const out = JSON.stringify(redactValue({ [GITHUB]: [{ cmd: `DB_PASSWORD="${PHRASE}"` }] }));
    expect(out).not.toMatch(/a1a1|correct|horse/);
  });

  it("keeps ordinary fields and types", () => {
    const value = {
      session_id: "s-1",
      tokenizer: "bpe",
      input_tokens: 12,
      secretary: "Ana",
      has_password: true,
      token: null,
      ok: [1, "texto", undefined],
    };
    expect(redactValue(value)).toEqual(value);
  });

  it("survives hostile nesting", () => {
    let value: unknown = "x";
    for (let i = 0; i < 50_000; i++) value = [value];
    expect(JSON.stringify(redactValue(value))).toContain("[truncated:");
  });
});
