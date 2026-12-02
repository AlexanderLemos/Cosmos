/**
 * Theme engine. A theme is a set of CSS custom properties; users can ship their own as JSON
 * in the vault (`.cosmos/themes/*.json`). Values are validated so a theme file can change
 * colors and fonts but never inject CSS rules.
 */

export const TOKENS = [
  "bg",
  "surface",
  "surface-raised",
  "text",
  "text-muted",
  "accent",
  "focus",
  "danger",
  "border",
  "glow",
  "font-display",
  "font-label",
  "font-body",
  "font-mono",
  "radius",
] as const;

export type Token = (typeof TOKENS)[number];

export interface Theme {
  id: string;
  name: string;
  scheme: "dark" | "light";
  tokens: Partial<Record<Token, string>>;
}

/** Nyx: night sky, default. Colors come from real emission lines (Hα, [O III], [S II]). */
export const NYX: Theme = {
  id: "nyx",
  name: "Nyx",
  scheme: "dark",
  tokens: {
    bg: "#07060b",
    surface: "#121019",
    "surface-raised": "#1b1824",
    text: "#ede6d6",
    "text-muted": "#a9a294",
    accent: "#b8864b",
    focus: "#3fc1b0",
    danger: "#e2483d",
    border: "color-mix(in srgb, #ede6d6 12%, transparent)",
    glow: "#3fc1b0",
  },
};

/** Hēmérā: parchment and ink, like an old star atlas. */
export const HEMERA: Theme = {
  id: "hemera",
  name: "Hēmérā",
  scheme: "light",
  tokens: {
    bg: "#f4efe3",
    surface: "#ebe4d3",
    "surface-raised": "#e2d9c4",
    text: "#1d1a16",
    "text-muted": "#5c554a",
    accent: "#8a5a22",
    focus: "#1f7f73",
    danger: "#b3261e",
    border: "color-mix(in srgb, #1d1a16 14%, transparent)",
    glow: "#8a5a22",
  },
};

export const BUILT_IN_THEMES: readonly Theme[] = [NYX, HEMERA];

const SAFE_VALUE = /^[\w\s#%.,()'"/+-]{1,200}$/;

export class ThemeError extends Error {
  override name = "ThemeError";
}

/** Validate an untrusted theme (e.g. a JSON file from the vault). */
export function parseTheme(input: unknown): Theme {
  if (!input || typeof input !== "object") throw new ThemeError("theme must be an object");
  const t = input as Record<string, unknown>;
  if (typeof t.id !== "string" || !/^[a-z0-9-]{1,40}$/.test(t.id)) {
    throw new ThemeError("theme id must be 1-40 chars of a-z, 0-9 and -");
  }
  if (typeof t.name !== "string" || !t.name.trim()) throw new ThemeError("theme needs a name");
  if (t.scheme !== "dark" && t.scheme !== "light") {
    throw new ThemeError('scheme must be "dark" or "light"');
  }
  const raw = t.tokens;
  if (!raw || typeof raw !== "object") throw new ThemeError("theme needs tokens");

  const tokens: Partial<Record<Token, string>> = {};
  for (const [key, value] of Object.entries(raw)) {
    if (!(TOKENS as readonly string[]).includes(key)) {
      throw new ThemeError(`unknown token "${key}"`);
    }
    if (typeof value !== "string" || !SAFE_VALUE.test(value)) {
      throw new ThemeError(`invalid value for "${key}"`);
    }
    tokens[key as Token] = value;
  }
  return { id: t.id, name: t.name.trim(), scheme: t.scheme, tokens };
}

/** User preferences that shape the whole interface. */
export interface Appearance {
  themeId: string;
  /** 0 = Ataraxia (no motion), 1 = full motion. */
  motion: number;
  /** Multiplier for the base font size, 0.8–1.4. */
  fontScale: number;
  /** Optional accent override, validated like a theme value. */
  accent?: string;
}

export const DEFAULT_APPEARANCE: Appearance = { themeId: "nyx", motion: 1, fontScale: 1 };

const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n));

/** CSS custom properties for a theme plus appearance, ready to set on `:root`. */
export function themeVariables(
  theme: Theme,
  appearance: Appearance,
  prefersReducedMotion = false,
): Record<string, string> {
  const vars: Record<string, string> = {};
  for (const [k, v] of Object.entries({ ...NYX.tokens, ...theme.tokens })) {
    vars[`--${k}`] = v;
  }
  if (appearance.accent && SAFE_VALUE.test(appearance.accent)) {
    vars["--accent"] = appearance.accent;
  }
  const motion = prefersReducedMotion ? 0 : clamp(appearance.motion, 0, 1);
  vars["--motion"] = String(motion);
  vars["--font-scale"] = String(clamp(appearance.fontScale, 0.8, 1.4));
  return vars;
}

/** Apply a theme to a document root (browser and desktop webview). */
export function applyTheme(
  root: HTMLElement,
  theme: Theme,
  appearance: Appearance,
  prefersReducedMotion = false,
): void {
  for (const [k, v] of Object.entries(themeVariables(theme, appearance, prefersReducedMotion))) {
    root.style.setProperty(k, v);
  }
  root.dataset.theme = theme.id;
  root.style.colorScheme = theme.scheme;
}
