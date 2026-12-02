import { type Appearance, applyTheme, BUILT_IN_THEMES, DEFAULT_APPEARANCE, NYX } from "@cosmos/ui";
import { useEffect, useState } from "react";

const KEY = "cosmos.appearance";

function load(): Appearance {
  try {
    const raw = localStorage.getItem(KEY);
    return raw
      ? { ...DEFAULT_APPEARANCE, ...(JSON.parse(raw) as Partial<Appearance>) }
      : DEFAULT_APPEARANCE;
  } catch {
    return DEFAULT_APPEARANCE;
  }
}

function usePrefersReducedMotion(): boolean {
  const query = "(prefers-reduced-motion: reduce)";
  const [reduced, setReduced] = useState(() => matchMedia(query).matches);
  useEffect(() => {
    const mql = matchMedia(query);
    const onChange = () => setReduced(mql.matches);
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, []);
  return reduced;
}

/**
 * Appearance preferences, applied to `:root`. Stored per device for now; the vault-backed
 * settings file arrives with the vault adapters (plan, M1).
 */
export function useAppearance() {
  const [appearance, setAppearance] = useState(load);
  const reducedMotion = usePrefersReducedMotion();
  const theme = BUILT_IN_THEMES.find((t) => t.id === appearance.themeId) ?? NYX;
  const motion = reducedMotion ? 0 : appearance.motion;

  useEffect(() => {
    applyTheme(document.documentElement, theme, appearance, reducedMotion);
    try {
      localStorage.setItem(KEY, JSON.stringify(appearance));
    } catch {
      // Private mode or blocked storage: preferences last for this session only.
    }
  }, [theme, appearance, reducedMotion]);

  const update = (patch: Partial<Appearance>) => setAppearance((a) => ({ ...a, ...patch }));
  return { appearance, theme, motion, reducedMotion, update };
}
